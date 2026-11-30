import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { afterDraw, detectSoftwareWebGL } from './glUtils';

export type ThemeMode = 'light' | 'dark';

export interface HoneycombController {
  setTheme: (theme: ThemeMode) => void;
  triggerRipple: () => void;
  dispose: () => void;
}

interface HexCell {
  x: number;
  z: number;
  baseY: number;
  heightScale: number;
  baseOffset: number;
  toneJitter: number;
  dist: number;
  edgeFactor: number;
  selectedBias: number;
  phaseOffset: number;
  // Physical spring-damper + ripple light diffusion state
  springY: number;
  velY: number;
  currentY: number;
  hoverAmount: number;
  rippleLight: number;
  nextRippleLight: number;
  neighbors: number[];
  sunNeighbors: number[];
}

interface AccentHex {
  hostIndex: number;
  offsetX: number;
  offsetY: number;
  offsetZ: number;
  scaleXZ: number;
  scaleY: number;
  phase: number;
  selectedGlow: number;
}

interface DeepHex {
  x: number;
  y: number;
  z: number;
  scaleXZ: number;
  scaleY: number;
  phase: number;
  driftSpeed: number;
  toneJitter: number;
}

// Pre-allocated math helpers (zero GC inside animation loop)
const _dummy = new THREE.Object3D();
const _coreDummy = new THREE.Object3D();
const _lipDummy = new THREE.Object3D();
const _accentDummy = new THREE.Object3D();
const _deepDummy = new THREE.Object3D();
const _colorA = new THREE.Color();
const _colorB = new THREE.Color();
const _finalColor = new THREE.Color();
const _coreColor = new THREE.Color();
const _lipColor = new THREE.Color();
const _tempColor = new THREE.Color();
const _pointerNdc = new THREE.Vector2(99, 99);
const _raycaster = new THREE.Raycaster();
const _groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
const _hitPoint = new THREE.Vector3(999, 0, 999);
const _smoothPointer = new THREE.Vector3(999, 0, 999);
const _prevPointer = new THREE.Vector3(999, 0, 999);

// Light Mode Palette: Soft Ivory, Pearl White, Warm Off-White, Light Grey, Champagne & Soft Golden Highlights
const LIGHT_BG = new THREE.Color('#F7F4EC');
const LIGHT_WALL_BASE = new THREE.Color('#DDD7CC');
const LIGHT_WALL_CREST = new THREE.Color('#FBF9F4');
const LIGHT_CORE_BASE = new THREE.Color('#ECE7DD');
const LIGHT_CORE_CREST = new THREE.Color('#F5E8CE');
const LIGHT_LIP_BASE = new THREE.Color('#CFC8BA');
const LIGHT_LIP_GOLD = new THREE.Color('#E3B866');
const LIGHT_DEEP_PLATE = new THREE.Color('#EAE4D8');
const LIGHT_EDGE_GLOW = new THREE.Color('#F2C977');
const LIGHT_CORE_GLOW = new THREE.Color('#F6DFAC');

// Dark Mode Palette: Deep Charcoal, Midnight Black, Dark Graphite, Metallic Surfaces & Glowing Amber / Golden / Electric Orange
const DARK_BG = new THREE.Color('#06070A');
const DARK_WALL_BASE = new THREE.Color('#10131A');
const DARK_WALL_CREST = new THREE.Color('#1E232F');
const DARK_CORE_BASE = new THREE.Color('#090B10');
const DARK_CORE_CREST = new THREE.Color('#171922');
const DARK_LIP_BASE = new THREE.Color('#222735');
const DARK_LIP_AMBER = new THREE.Color('#FF9F2E');
const DARK_DEEP_PLATE = new THREE.Color('#0E1118');
const DARK_EDGE_GLOW = new THREE.Color('#FF7B1C');
const DARK_CORE_GLOW = new THREE.Color('#FF9E30');

// Lighting Palette
const LIGHT_KEY_COLOR = new THREE.Color('#FFFBF2');
const DARK_KEY_COLOR = new THREE.Color('#8FA3C2');
const LIGHT_SKY_COLOR = new THREE.Color('#FFFDF9');
const DARK_SKY_COLOR = new THREE.Color('#1A202E');
const LIGHT_GROUND_COLOR = new THREE.Color('#C4BDB0');
const DARK_GROUND_COLOR = new THREE.Color('#030406');
const LIGHT_RIM_COLOR = new THREE.Color('#F7E0B0');
const DARK_RIM_COLOR = new THREE.Color('#FF8A2B');
const LIGHT_SOFTBOX_A = new THREE.Color('#FFFDF8');
const DARK_SOFTBOX_A = new THREE.Color('#242C3D');
const LIGHT_SOFTBOX_B = new THREE.Color('#F6DCA6');
const DARK_SOFTBOX_B = new THREE.Color('#FF6D1A');

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Generates subtle brushed anodized-metal / frosted-mineral bump & roughness maps
 */
function createMicroSurfaceMaps(maxAnisotropy: number): {
  bumpMap: THREE.DataTexture;
  roughnessMap: THREE.DataTexture;
} {
  const size = 256;
  const bumpData = new Uint8Array(size * size * 4);
  const roughData = new Uint8Array(size * size * 4);

  for (let y = 0; y < size; y++) {
    const streak = seededRandom(y * 1.47) * 24;
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      const microGrain = seededRandom(x * 0.83 + y * 11.73) * 20;
      const fineRipple = Math.sin((x / size) * Math.PI * 14 + streak * 0.08) * 8;

      const bumpVal = THREE.MathUtils.clamp(
        Math.round(120 + streak + microGrain + fineRipple),
        0,
        255
      );
      bumpData[idx] = bumpVal;
      bumpData[idx + 1] = bumpVal;
      bumpData[idx + 2] = bumpVal;
      bumpData[idx + 3] = 255;

      const roughVal = THREE.MathUtils.clamp(
        Math.round(196 + streak * 0.85 + microGrain * 0.9),
        0,
        255
      );
      roughData[idx] = roughVal;
      roughData[idx + 1] = roughVal;
      roughData[idx + 2] = roughVal;
      roughData[idx + 3] = 255;
    }
  }

  const bumpMap = new THREE.DataTexture(bumpData, size, size, THREE.RGBAFormat);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(2, 2);
  bumpMap.anisotropy = maxAnisotropy;
  bumpMap.needsUpdate = true;

  const roughnessMap = new THREE.DataTexture(roughData, size, size, THREE.RGBAFormat);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(2, 2);
  roughnessMap.anisotropy = maxAnisotropy;
  roughnessMap.needsUpdate = true;

  return { bumpMap, roughnessMap };
}

/**
 * Creates a rounded-corner hexagonal shape path so bevels and edges feel ultra-refined
 */
function buildHexPath(path: THREE.Path | THREE.Shape, radius: number, cornerSmooth = 0.045): void {
  const pts: THREE.Vector2[] = [];
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i + Math.PI / 6;
    pts.push(new THREE.Vector2(Math.cos(angle) * radius, Math.sin(angle) * radius));
  }

  for (let i = 0; i < 6; i++) {
    const prev = pts[(i + 5) % 6];
    const curr = pts[i];
    const next = pts[(i + 1) % 6];

    const vIn = new THREE.Vector2().subVectors(curr, prev).normalize();
    const vOut = new THREE.Vector2().subVectors(next, curr).normalize();
    const r = radius * cornerSmooth;

    const pStart = new THREE.Vector2().copy(curr).addScaledVector(vIn, -r);
    const pEnd = new THREE.Vector2().copy(curr).addScaledVector(vOut, r);

    if (i === 0) {
      path.moveTo(pStart.x, pStart.y);
    } else {
      path.lineTo(pStart.x, pStart.y);
    }
    path.quadraticCurveTo(curr.x, curr.y, pEnd.x, pEnd.y);
  }
  path.closePath();
}

function createHollowHexWallGeometry(
  outerR: number,
  innerR: number,
  depth: number
): THREE.ExtrudeGeometry {
  const outer = new THREE.Shape();
  const hole = new THREE.Path();
  buildHexPath(outer, outerR, 0.055);
  buildHexPath(hole, innerR, 0.055);
  outer.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(outer, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.036,
    bevelSize: 0.024,
    bevelSegments: 3,
    curveSegments: 4,
  });

  geo.rotateX(Math.PI / 2);
  geo.computeVertexNormals();

  // Bake smooth vertical & interior crevice ambient occlusion into vertex colors
  const posAttr = geo.attributes.position;
  const colors = new Float32Array(posAttr.count * 3);
  for (let i = 0; i < posAttr.count; i++) {
    const y = posAttr.getY(i);
    const x = posAttr.getX(i);
    const z = posAttr.getZ(i);
    const depthFactor = THREE.MathUtils.clamp((y + depth * 0.82) / (depth * 0.82), 0.36, 1.0);
    const r = Math.sqrt(x * x + z * z);
    const innerRimShadow = r < (outerR + innerR) * 0.5 && y < -0.01 ? 0.78 : 1.0;
    const shade = depthFactor * innerRimShadow;
    colors[i * 3] = shade;
    colors[i * 3 + 1] = shade;
    colors[i * 3 + 2] = shade;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return geo;
}

function createHexCorePlateGeometry(radius: number, depth: number): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  buildHexPath(shape, radius, 0.05);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.022,
    bevelSize: 0.016,
    bevelSegments: 2,
    curveSegments: 4,
  });

  geo.rotateX(Math.PI / 2);
  geo.computeVertexNormals();
  return geo;
}

function createHexTopLipGeometry(outerR: number, innerR: number): THREE.ExtrudeGeometry {
  const outer = new THREE.Shape();
  const hole = new THREE.Path();
  buildHexPath(outer, outerR, 0.055);
  buildHexPath(hole, innerR, 0.055);
  outer.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(outer, {
    depth: 0.016,
    bevelEnabled: true,
    bevelThickness: 0.014,
    bevelSize: 0.011,
    bevelSegments: 2,
    curveSegments: 4,
  });

  geo.rotateX(Math.PI / 2);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Extends MeshPhysicalMaterial with a per-instance HDR emissive glow attribute (`aGlow`)
 * so selected cells & hover/ripple highlights illuminate cleanly without extra draw calls.
 */
function attachInstanceGlowShader(
  material: THREE.MeshPhysicalMaterial,
  cacheKey: string,
  uniforms: { uGlowColor: { value: THREE.Color }; uGlowStrength: { value: number } }
): void {
  material.customProgramCacheKey = () => cacheKey;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uGlowColor = uniforms.uGlowColor;
    shader.uniforms.uGlowStrength = uniforms.uGlowStrength;

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        attribute float aGlow;
        varying float vGlow;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vGlow = aGlow;`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform vec3 uGlowColor;
        uniform float uGlowStrength;
        varying float vGlow;`
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
        totalEmissiveRadiance += uGlowColor * (vGlow * uGlowStrength);`
      );
  };
}

export function initHoneycombScene(
  container: HTMLElement,
  initialTheme: ThemeMode,
  onContextLossChange?: (lost: boolean) => void
): HoneycombController {
  const isSoftwareGl = detectSoftwareWebGL();
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let targetThemeMix = initialTheme === 'dark' ? 1 : 0;
  let currentThemeMix = targetThemeMix;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color().copy(LIGHT_BG).lerp(DARK_BG, currentThemeMix);
  const fog = new THREE.FogExp2(scene.background.getHex(), 0.036);
  scene.fog = fog;

  const width = Math.max(container.clientWidth, 320);
  const height = Math.max(container.clientHeight, 320);

  const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 90);
  camera.position.set(0, 6.2, 13.6);
  camera.lookAt(0, -0.35, -1.0);

  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    powerPreference: 'high-performance',
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.04;
  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = !isSoftwareGl;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setSize(width, height);
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  container.appendChild(renderer.domElement);

  const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

  // Studio environment reflections for glassmorphism & brushed metallic bevels
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  pmremGenerator.dispose();

  // GPU Soft Bloom Composer (skipped cleanly on Software WebGL or GPUs without float renderbuffer support)
  let renderTarget: THREE.WebGLRenderTarget | null = null;
  let composer: EffectComposer | null = null;
  let bloomPass: UnrealBloomPass | null = null;
  let outputPass: OutputPass | null = null;
  const gl = renderer.getContext();
  const supportsFloatRT =
    renderer.capabilities.isWebGL2 && Boolean(gl.getExtension('EXT_color_buffer_float'));

  if (!isSoftwareGl && supportsFloatRT) {
    const samples = Math.min(4, renderer.capabilities.maxSamples || 0);
    renderTarget = new THREE.WebGLRenderTarget(width, height, {
      type: THREE.HalfFloatType,
      samples,
    });
    composer = new EffectComposer(renderer, renderTarget);
    composer.addPass(new RenderPass(scene, camera));

    bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      currentThemeMix > 0.5 ? 0.36 : 0.12,
      0.62,
      0.84
    );
    composer.addPass(bloomPass);

    outputPass = new OutputPass();
    composer.addPass(outputPass);
    composer.setSize(width, height);
  }

  const { bumpMap, roughnessMap } = createMicroSurfaceMaps(maxAnisotropy);

  // Adaptive Studio & Atmospheric Lighting Rig
  const hemiLight = new THREE.HemisphereLight(0xfffdf9, 0xc4bdb0, 0.58);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfffbf2, 2.2);
  keyLight.position.set(11.5, 8.2, 6.2);
  if (!isSoftwareGl) {
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 45;
    const d = 16;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.00035;
    keyLight.shadow.normalBias = 0.02;
    keyLight.shadow.radius = 2.8;
  }
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xf7e0b0, 0.72);
  rimLight.position.set(-10.0, 5.8, -8.5);
  scene.add(rimLight);

  // Dynamic Warm Amber / Champagne Accent Point Lights gliding along edges & corners
  const warmAccentLightA = new THREE.PointLight(0xff8a1f, 8.0, 32, 1.5);
  warmAccentLightA.position.set(-6.5, 3.6, 2.5);
  scene.add(warmAccentLightA);

  const warmAccentLightB = new THREE.PointLight(0xff5b14, 7.5, 30, 1.5);
  warmAccentLightB.position.set(6.8, 3.4, -3.2);
  scene.add(warmAccentLightB);

  let softboxA: THREE.RectAreaLight | null = null;
  let softboxB: THREE.RectAreaLight | null = null;
  if (!isSoftwareGl) {
    RectAreaLightUniformsLib.init();
    softboxA = new THREE.RectAreaLight(0xfffdf8, 1.25, 13, 4.5);
    softboxA.position.set(-5.5, 7.5, 5.5);
    softboxA.lookAt(0, 0, 0);
    scene.add(softboxA);

    softboxB = new THREE.RectAreaLight(0xf6dca6, 1.0, 11, 3.5);
    softboxB.position.set(7.8, 5.2, -5.8);
    softboxB.lookAt(0, 0, 0);
    scene.add(softboxB);
  }

  // 1. Primary Interlocking Honeycomb Lattice (center kept calmer, edges/corners richly sculpted)
  const hexRadius = 0.72;
  const seamTolerance = 0.012;
  const horizSpacing = Math.sqrt(3) * (hexRadius + seamTolerance);
  const vertSpacing = 1.5 * (hexRadius + seamTolerance);
  const cols = 21;
  const rows = 19;
  const cells: HexCell[] = [];
  const accentCells: AccentHex[] = [];

  let cellSeed = 1;
  for (let r = -Math.floor(rows / 2); r <= Math.floor(rows / 2); r++) {
    for (let c = -Math.floor(cols / 2); c <= Math.floor(cols / 2); c++) {
      const xOffset = (Math.abs(r) % 2) * (horizSpacing * 0.5);
      const x = c * horizSpacing + xOffset;
      const z = r * vertSpacing;

      if (x * x * 0.36 + z * z < 235) {
        const randA = seededRandom(cellSeed++);
        const randB = seededRandom(cellSeed++);
        const randC = seededRandom(cellSeed++);

        // Keep center viewport cleaner & calmer while increasing sculptural depth toward edges & corners
        const centerCalm = Math.exp(-(x * x * 0.08 + (z + 0.6) * (z + 0.6) * 0.15));
        const edgeFactor = THREE.MathUtils.clamp(1 - centerCalm, 0, 1);

        const baseY = -0.24 * centerCalm + (randA - 0.38) * (0.14 + edgeFactor * 0.68);
        const heightScale = 0.76 + edgeFactor * (0.28 + randB * 0.38);

        // Curated selected cells concentrated softly along outer perimeter & corners
        const selectedBias =
          edgeFactor > 0.42 && randC > 0.74
            ? 0.55 + (randC - 0.74) * 1.7
            : edgeFactor > 0.25 && randC > 0.91
              ? 0.45
              : 0.0;

        const cellIdx = cells.length;
        cells.push({
          x,
          z,
          baseY,
          heightScale,
          baseOffset: baseY,
          toneJitter: (randB - 0.5) * 0.04,
          dist: Math.sqrt(x * x + z * z),
          edgeFactor,
          selectedBias,
          phaseOffset: randA * Math.PI * 2,
          springY: 0,
          velY: 0,
          currentY: baseY,
          hoverAmount: 0,
          rippleLight: 0,
          nextRippleLight: 0,
          neighbors: [],
          sunNeighbors: [],
        });

        // Add nested smaller hexagons around the perimeter & corners
        if (edgeFactor > 0.52 && randB > 0.64 && Math.abs(z) < 9.5) {
          accentCells.push({
            hostIndex: cellIdx,
            offsetX: (randA - 0.5) * 0.1,
            offsetY: 0.088 + randC * 0.075,
            offsetZ: (randC - 0.5) * 0.1,
            scaleXZ: 0.38 + randB * 0.22,
            scaleY: 0.48 + randA * 0.36,
            phase: randC * Math.PI * 2,
            selectedGlow: randC > 0.76 ? 0.75 : 0.22,
          });
        }
      }
    }
  }

  // Pre-compute neighbors & directional shadow caster neighbors along keyLight (11.5, 6.2)
  const sunDirX = 11.5 / Math.hypot(11.5, 6.2);
  const sunDirZ = 6.2 / Math.hypot(11.5, 6.2);
  const maxNeighborDistSq = (horizSpacing * 1.18) ** 2;

  for (let i = 0; i < cells.length; i++) {
    for (let j = i + 1; j < cells.length; j++) {
      const dx = cells[j].x - cells[i].x;
      const dz = cells[j].z - cells[i].z;
      const dSq = dx * dx + dz * dz;
      if (dSq <= maxNeighborDistSq) {
        cells[i].neighbors.push(j);
        cells[j].neighbors.push(i);

        const len = Math.sqrt(dSq);
        const dotI = (dx / len) * sunDirX + (dz / len) * sunDirZ;
        if (dotI > 0.35) {
          cells[i].sunNeighbors.push(j);
        } else if (dotI < -0.35) {
          cells[j].sunNeighbors.push(i);
        }
      }
    }
  }

  // 2. Deep Background Atmospheric Hex Layer (larger floating depth-of-field plates)
  const deepCells: DeepHex[] = [];
  for (let i = 0; i < 64; i++) {
    const r1 = seededRandom(400 + i * 3.17);
    const r2 = seededRandom(500 + i * 5.43);
    const r3 = seededRandom(600 + i * 7.89);
    const x = (r1 - 0.5) * 32;
    const z = (r2 - 0.5) * 24 - 2.5;
    const centerPenalty = Math.exp(-(x * x * 0.06 + z * z * 0.1));
    if (centerPenalty > 0.68 && r3 < 0.7) continue;
    deepCells.push({
      x,
      y: -2.85 - r3 * 1.35,
      z,
      scaleXZ: 1.25 + r2 * 0.75,
      scaleY: 0.45 + r1 * 0.35,
      phase: r1 * Math.PI * 2,
      driftSpeed: 0.18 + r3 * 0.16,
      toneJitter: (r2 - 0.5) * 0.05,
    });
  }

  // Instanced Geometries & Custom Glow Attributes
  const wallGeo = createHollowHexWallGeometry(hexRadius * 0.96, hexRadius * 0.72, 1.85);
  const wallMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    vertexColors: true,
    roughness: 0.42,
    metalness: 0.14,
    anisotropy: 0.65,
    anisotropyRotation: 0.35,
    bumpMap,
    bumpScale: 0.005,
    roughnessMap,
    envMapIntensity: 0.75,
  });

  const wallMesh = new THREE.InstancedMesh(wallGeo, wallMat, cells.length);
  wallMesh.castShadow = !isSoftwareGl;
  wallMesh.receiveShadow = !isSoftwareGl;
  wallMesh.frustumCulled = false;

  const coreGlowUniforms = {
    uGlowColor: { value: LIGHT_CORE_GLOW.clone() },
    uGlowStrength: { value: 0.35 },
  };
  const coreGeo = createHexCorePlateGeometry(hexRadius * 0.66, 1.45);
  const coreGlowAttr = new THREE.InstancedBufferAttribute(new Float32Array(cells.length), 1);
  coreGeo.setAttribute('aGlow', coreGlowAttr);

  const coreMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.14,
    metalness: 0.12,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    iridescence: 0.22,
    iridescenceIOR: 1.38,
    transparent: true,
    opacity: 0.9,
    envMapIntensity: 1.05,
  });
  attachInstanceGlowShader(coreMat, 'honeycomb-core-glow-v1', coreGlowUniforms);

  const coreMesh = new THREE.InstancedMesh(coreGeo, coreMat, cells.length);
  coreMesh.castShadow = !isSoftwareGl;
  coreMesh.receiveShadow = !isSoftwareGl;
  coreMesh.frustumCulled = false;

  const lipGlowUniforms = {
    uGlowColor: { value: LIGHT_EDGE_GLOW.clone() },
    uGlowStrength: { value: 0.55 },
  };
  const lipGeo = createHexTopLipGeometry(hexRadius * 0.955, hexRadius * 0.75);
  const lipGlowAttr = new THREE.InstancedBufferAttribute(new Float32Array(cells.length), 1);
  lipGeo.setAttribute('aGlow', lipGlowAttr);

  const lipMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.2,
    metalness: 0.45,
    clearcoat: 0.65,
    clearcoatRoughness: 0.12,
    anisotropy: 0.75,
    bumpMap,
    bumpScale: 0.0025,
    envMapIntensity: 1.15,
  });
  attachInstanceGlowShader(lipMat, 'honeycomb-lip-glow-v1', lipGlowUniforms);

  const lipMesh = new THREE.InstancedMesh(lipGeo, lipMat, cells.length);
  lipMesh.castShadow = !isSoftwareGl;
  lipMesh.receiveShadow = !isSoftwareGl;
  lipMesh.frustumCulled = false;

  // Secondary Nested Smaller Hex Edge Rings (mixed scale detail near perimeter & corners)
  const accentCount = Math.max(accentCells.length, 1);
  const accentGlowUniforms = {
    uGlowColor: { value: LIGHT_EDGE_GLOW.clone() },
    uGlowStrength: { value: 0.65 },
  };
  const accentGeo = createHexTopLipGeometry(hexRadius * 0.88, hexRadius * 0.64);
  const accentGlowAttr = new THREE.InstancedBufferAttribute(new Float32Array(accentCount), 1);
  accentGeo.setAttribute('aGlow', accentGlowAttr);

  const accentMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.18,
    metalness: 0.55,
    clearcoat: 0.8,
    clearcoatRoughness: 0.1,
    envMapIntensity: 1.1,
  });
  attachInstanceGlowShader(accentMat, 'honeycomb-accent-glow-v1', accentGlowUniforms);

  const accentMesh = new THREE.InstancedMesh(accentGeo, accentMat, accentCount);
  accentMesh.castShadow = !isSoftwareGl;
  accentMesh.receiveShadow = !isSoftwareGl;
  accentMesh.frustumCulled = false;
  if (accentCells.length === 0) accentMesh.visible = false;

  // Deep Background Translucent Hex Plates
  const deepCount = Math.max(deepCells.length, 1);
  const deepGeo = createHexCorePlateGeometry(hexRadius * 0.95, 0.35);
  const deepMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.35,
    metalness: 0.18,
    clearcoat: 0.5,
    transparent: true,
    opacity: 0.45,
    depthWrite: false,
    envMapIntensity: 0.5,
  });
  const deepMesh = new THREE.InstancedMesh(deepGeo, deepMat, deepCount);
  deepMesh.frustumCulled = false;
  if (deepCells.length === 0) deepMesh.visible = false;

  wallMesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(cells.length * 3), 3);
  coreMesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(cells.length * 3), 3);
  lipMesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(cells.length * 3), 3);
  accentMesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(accentCount * 3), 3);
  deepMesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(deepCount * 3), 3);

  scene.add(deepMesh);
  scene.add(wallMesh);
  scene.add(coreMesh);
  scene.add(lipMesh);
  scene.add(accentMesh);

  const injectImpulse = (
    originX: number,
    originZ: number,
    strength: number,
    radiusSq: number,
    lightStrength = 0.85
  ) => {
    if (prefersReduced) return;
    for (let i = 0; i < cells.length; i++) {
      const dx = cells[i].x - originX;
      const dz = cells[i].z - originZ;
      const dSq = dx * dx + dz * dz;
      if (dSq < radiusSq) {
        const falloff = Math.exp(-dSq / (radiusSq * 0.32));
        cells[i].velY += strength * falloff;
        cells[i].rippleLight = Math.min(cells[i].rippleLight + lightStrength * falloff, 1.45);
      }
    }
  };

  let hasPointer = false;
  let scrollProgress = 0;
  let smoothScrollProgress = 0;

  const onPointerMove = (e: PointerEvent) => {
    const rect = renderer.domElement.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    _pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    _pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    hasPointer = true;
  };

  const onPointerDown = (e: PointerEvent) => {
    if (prefersReduced) return;
    const rect = renderer.domElement.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    _pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    _pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    _raycaster.setFromCamera(_pointerNdc, camera);
    if (_raycaster.ray.intersectPlane(_groundPlane, _hitPoint)) {
      injectImpulse(_hitPoint.x, _hitPoint.z, -2.1, 16, 1.2);
    }
  };

  const onPointerLeave = () => {
    hasPointer = false;
  };

  const onScroll = () => {
    const docHeight = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    scrollProgress = THREE.MathUtils.clamp(window.scrollY / docHeight, 0, 1);
  };

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerdown', onPointerDown, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  document.addEventListener('mouseleave', onPointerLeave);
  onScroll();

  const onContextLost = (e: Event) => {
    e.preventDefault();
    onContextLossChange?.(true);
  };
  const onContextRestored = () => {
    onContextLossChange?.(false);
  };
  renderer.domElement.addEventListener('webglcontextlost', onContextLost);
  renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

  const resizeObserver = new ResizeObserver((entries) => {
    for (const entry of entries) {
      const w = Math.max(entry.contentRect.width, 1);
      const h = Math.max(entry.contentRect.height, 1);
      camera.aspect = w / h;
      // Gently widen FOV on narrower viewports so perimeter/corner hex details stay visible on mobile/tablet
      camera.fov = w < 680 ? 44 : 38;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (composer) {
        composer.setSize(w, h);
      }
    }
  });
  resizeObserver.observe(container);

  if (!isSoftwareGl) {
    renderer.compile(scene, camera);
  }

  let frameId = 0;
  let timerId = 0;
  let disposed = false;
  const clock = new THREE.Clock();
  let smoothDelta = 1 / 60;
  let smoothElapsed = 0;

  const registerTimer = (id: number) => {
    timerId = id;
  };

  function updateHoneycombScene(elapsed: number, delta: number) {
    currentThemeMix = THREE.MathUtils.damp(currentThemeMix, targetThemeMix, 4.4, delta);
    smoothScrollProgress = THREE.MathUtils.damp(smoothScrollProgress, scrollProgress, 3.6, delta);

    if (scene.background instanceof THREE.Color) {
      scene.background.copy(LIGHT_BG).lerp(DARK_BG, currentThemeMix);
      fog.color.copy(scene.background);
    }
    fog.density = THREE.MathUtils.lerp(0.032, 0.044, currentThemeMix);

    // Light Mode: airy pearl-ivory daylight with soft shadows; Dark Mode: cinematic charcoal with amber rim lights
    hemiLight.color.copy(LIGHT_SKY_COLOR).lerp(DARK_SKY_COLOR, currentThemeMix);
    hemiLight.groundColor.copy(LIGHT_GROUND_COLOR).lerp(DARK_GROUND_COLOR, currentThemeMix);
    hemiLight.intensity = THREE.MathUtils.lerp(0.62, 0.24, currentThemeMix);

    keyLight.color.copy(LIGHT_KEY_COLOR).lerp(DARK_KEY_COLOR, currentThemeMix);
    keyLight.intensity = THREE.MathUtils.lerp(2.15, 0.78, currentThemeMix);

    rimLight.color.copy(LIGHT_RIM_COLOR).lerp(DARK_RIM_COLOR, currentThemeMix);
    rimLight.intensity = THREE.MathUtils.lerp(0.68, 1.05, currentThemeMix);

    warmAccentLightA.intensity = THREE.MathUtils.lerp(1.4, 9.5, currentThemeMix);
    warmAccentLightB.intensity = THREE.MathUtils.lerp(1.0, 8.0, currentThemeMix);

    const lightDrift = prefersReduced ? 0 : elapsed * 0.18;
    warmAccentLightA.position.x = -6.4 + Math.sin(lightDrift) * 2.2;
    warmAccentLightA.position.z = 2.6 + Math.cos(lightDrift * 0.85) * 1.9;
    warmAccentLightB.position.x = 6.6 + Math.cos(lightDrift * 0.75) * 2.2;
    warmAccentLightB.position.z = -3.0 + Math.sin(lightDrift * 0.9) * 1.8;

    if (softboxA) {
      softboxA.color.copy(LIGHT_SOFTBOX_A).lerp(DARK_SOFTBOX_A, currentThemeMix);
      softboxA.intensity = THREE.MathUtils.lerp(1.15, 0.7, currentThemeMix);
    }
    if (softboxB) {
      softboxB.color.copy(LIGHT_SOFTBOX_B).lerp(DARK_SOFTBOX_B, currentThemeMix);
      softboxB.intensity = THREE.MathUtils.lerp(0.85, 1.35, currentThemeMix);
    }

    if (bloomPass) {
      bloomPass.strength = THREE.MathUtils.lerp(0.11, 0.36, currentThemeMix);
      bloomPass.radius = THREE.MathUtils.lerp(0.45, 0.68, currentThemeMix);
      bloomPass.threshold = THREE.MathUtils.lerp(0.88, 0.8, currentThemeMix);
    }

    // Adaptive PBR materials
    wallMat.metalness = THREE.MathUtils.lerp(0.1, 0.58, currentThemeMix);
    wallMat.roughness = THREE.MathUtils.lerp(0.44, 0.36, currentThemeMix);
    wallMat.envMapIntensity = THREE.MathUtils.lerp(0.68, 0.38, currentThemeMix);

    coreMat.metalness = THREE.MathUtils.lerp(0.08, 0.35, currentThemeMix);
    coreMat.roughness = THREE.MathUtils.lerp(0.12, 0.16, currentThemeMix);
    coreMat.opacity = THREE.MathUtils.lerp(0.88, 0.92, currentThemeMix);
    coreMat.iridescence = THREE.MathUtils.lerp(0.18, 0.24, currentThemeMix);
    coreMat.envMapIntensity = THREE.MathUtils.lerp(0.95, 0.52, currentThemeMix);

    lipMat.metalness = THREE.MathUtils.lerp(0.32, 0.82, currentThemeMix);
    lipMat.roughness = THREE.MathUtils.lerp(0.22, 0.2, currentThemeMix);
    lipMat.envMapIntensity = THREE.MathUtils.lerp(0.92, 0.62, currentThemeMix);

    accentMat.metalness = THREE.MathUtils.lerp(0.38, 0.86, currentThemeMix);
    accentMat.roughness = THREE.MathUtils.lerp(0.2, 0.18, currentThemeMix);
    accentMat.envMapIntensity = THREE.MathUtils.lerp(0.95, 0.65, currentThemeMix);

    deepMat.opacity = THREE.MathUtils.lerp(0.42, 0.55, currentThemeMix);

    // Custom HDR glow uniforms (soft golden highlights in Light mode -> glowing amber/electric orange in Dark mode)
    coreGlowUniforms.uGlowColor.value.copy(LIGHT_CORE_GLOW).lerp(DARK_CORE_GLOW, currentThemeMix);
    coreGlowUniforms.uGlowStrength.value = THREE.MathUtils.lerp(0.28, 1.35, currentThemeMix);
    lipGlowUniforms.uGlowColor.value.copy(LIGHT_EDGE_GLOW).lerp(DARK_EDGE_GLOW, currentThemeMix);
    lipGlowUniforms.uGlowStrength.value = THREE.MathUtils.lerp(0.48, 2.25, currentThemeMix);
    accentGlowUniforms.uGlowColor.value.copy(LIGHT_EDGE_GLOW).lerp(DARK_EDGE_GLOW, currentThemeMix);
    accentGlowUniforms.uGlowStrength.value = THREE.MathUtils.lerp(0.42, 1.95, currentThemeMix);

    // Pointer tracking & smooth parallax
    _prevPointer.copy(_smoothPointer);
    let pointerSpeed = 0;
    let closestCellIdx = -1;
    let closestDistSq = Infinity;

    if (hasPointer) {
      _raycaster.setFromCamera(_pointerNdc, camera);
      if (_raycaster.ray.intersectPlane(_groundPlane, _hitPoint)) {
        _smoothPointer.x = THREE.MathUtils.damp(_smoothPointer.x, _hitPoint.x, 7.0, delta);
        _smoothPointer.z = THREE.MathUtils.damp(_smoothPointer.z, _hitPoint.z, 7.0, delta);
        const moveDx = _smoothPointer.x - _prevPointer.x;
        const moveDz = _smoothPointer.z - _prevPointer.z;
        pointerSpeed = Math.min(
          Math.sqrt(moveDx * moveDx + moveDz * moveDz) / Math.max(delta, 0.008),
          14
        );

        for (let i = 0; i < cells.length; i++) {
          const dx = cells[i].x - _smoothPointer.x;
          const dz = cells[i].z - _smoothPointer.z;
          const dSq = dx * dx + dz * dz;
          if (dSq < closestDistSq) {
            closestDistSq = dSq;
            closestCellIdx = i;
          }
        }
      }
    } else {
      _smoothPointer.x = THREE.MathUtils.damp(_smoothPointer.x, 999, 2.5, delta);
      _smoothPointer.z = THREE.MathUtils.damp(_smoothPointer.z, 999, 2.5, delta);
    }

    const t = prefersReduced ? 1.8 : elapsed;
    const camBreathX = prefersReduced ? 0 : Math.sin(t * 0.22) * 0.16;
    const camBreathY = prefersReduced ? 0 : Math.cos(t * 0.3) * 0.08;
    const camOffsetX = (hasPointer && !prefersReduced ? _pointerNdc.x * 0.58 : 0) + camBreathX;
    const camOffsetY =
      (hasPointer && !prefersReduced ? _pointerNdc.y * 0.28 : 0) +
      camBreathY -
      smoothScrollProgress * 0.85;
    const camOffsetZ = 13.6 - smoothScrollProgress * 1.15;

    camera.position.x = THREE.MathUtils.damp(camera.position.x, camOffsetX, 2.8, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, 6.2 + camOffsetY, 2.8, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, camOffsetZ, 2.8, delta);
    camera.lookAt(
      hasPointer && !prefersReduced ? _pointerNdc.x * 0.18 : 0,
      -0.35 - smoothScrollProgress * 0.22,
      -1.0
    );

    // Coupled spring-damper physics + slow ripple light diffusion across neighboring cells
    const simDelta = Math.min(delta, 0.032);
    const springStiffness = 18.0;
    const neighborCoupling = 11.5;
    const springDamping = 4.4;

    if (!prefersReduced) {
      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];

        let neighborSum = 0;
        let neighborLightSum = 0;
        const nList = cell.neighbors;
        for (let n = 0; n < nList.length; n++) {
          const nb = cells[nList[n]];
          neighborSum += nb.springY;
          neighborLightSum += nb.rippleLight;
        }
        const nCount = Math.max(nList.length, 1);
        const neighborAvg = nList.length > 0 ? neighborSum / nCount : 0;
        const neighborLightAvg = nList.length > 0 ? neighborLightSum / nCount : 0;

        // Soft hover elevation + neighbor light ripple around hovered hexagon
        const isHovered = i === closestCellIdx && closestDistSq < 1.35;
        cell.hoverAmount = THREE.MathUtils.damp(cell.hoverAmount, isHovered ? 1 : 0, 7.5, delta);

        let wakeForce = 0;
        if (hasPointer) {
          const dx = cell.x - _smoothPointer.x;
          const dz = cell.z - _smoothPointer.z;
          const dSq = dx * dx + dz * dz;
          if (dSq < 9.5) {
            const proximity = Math.exp(-dSq * 0.42);
            wakeForce = -proximity * (0.45 + pointerSpeed * 0.18);
          }
        }

        const accel =
          -springStiffness * cell.springY +
          neighborCoupling * (neighborAvg - cell.springY) -
          springDamping * cell.velY +
          wakeForce +
          cell.hoverAmount * 1.1;

        cell.velY += accel * simDelta;

        // Diffuse ripple illumination organically across neighboring cells
        const diffused = THREE.MathUtils.lerp(cell.rippleLight, neighborLightAvg, simDelta * 4.2);
        const hoverInject = isHovered ? 0.92 * simDelta * 5.0 : 0;
        cell.nextRippleLight = THREE.MathUtils.clamp(
          diffused * Math.exp(-simDelta * 1.65) + hoverInject,
          0,
          1.45
        );
      }

      for (let i = 0; i < cells.length; i++) {
        cells[i].springY = THREE.MathUtils.clamp(
          cells[i].springY + cells[i].velY * simDelta,
          -0.65,
          0.65
        );
        cells[i].rippleLight = cells[i].nextRippleLight;
      }
    }

    const scrollPhase = smoothScrollProgress * 1.5;

    // Pass 1: Organic floating transforms across primary lattice & secondary nested hex clusters
    for (let i = 0; i < cells.length; i++) {
      const cell = cells[i];

      const phase1 = cell.x * 0.22 + cell.z * 0.17 - t * 0.46 + scrollPhase;
      const phase2 = cell.x * 0.14 - cell.z * 0.24 + t * 0.34 - scrollPhase * 0.45;
      const phase3 = cell.dist * 0.26 - t * 0.28 + cell.phaseOffset * 0.35;

      // Calm in center, gently richer organic wave & depth along perimeter & corners
      const ampScale = 0.55 + cell.edgeFactor * 0.65;
      const wave1 = Math.sin(phase1) * 0.22 * ampScale;
      const wave2 = Math.cos(phase2) * 0.12 * ampScale;
      const wave3 = Math.sin(phase3) * 0.08 * ampScale;

      const y = wave1 + wave2 + wave3 + cell.baseOffset + cell.springY;
      cell.currentY = y;

      const dydx =
        (0.22 * 0.22 * Math.cos(phase1) - 0.14 * 0.12 * Math.sin(phase2)) * ampScale;
      const dydz =
        (0.17 * 0.22 * Math.cos(phase1) + 0.24 * 0.12 * Math.sin(phase2)) * ampScale;

      const rotX = dydz * 0.16;
      const rotZ = -dydx * 0.16;

      _dummy.position.set(cell.x, y, cell.z);
      _dummy.rotation.set(rotX, 0, rotZ);
      _dummy.scale.set(1, cell.heightScale, 1);
      _dummy.updateMatrix();
      wallMesh.setMatrixAt(i, _dummy.matrix);

      const coreParallax = -0.135 + cell.hoverAmount * 0.032;
      _coreDummy.position.set(cell.x, y + coreParallax, cell.z);
      _coreDummy.rotation.set(rotX, 0, rotZ);
      _coreDummy.scale.set(1, cell.heightScale * 0.92, 1);
      _coreDummy.updateMatrix();
      coreMesh.setMatrixAt(i, _coreDummy.matrix);

      _lipDummy.position.set(cell.x, y + 0.038, cell.z);
      _lipDummy.rotation.set(rotX, 0, rotZ);
      _lipDummy.scale.set(1, 1, 1);
      _lipDummy.updateMatrix();
      lipMesh.setMatrixAt(i, _lipDummy.matrix);
    }

    // Secondary nested smaller hexagons hovering subtly near outer edges & corners
    for (let i = 0; i < accentCells.length; i++) {
      const acc = accentCells[i];
      const host = cells[acc.hostIndex];
      const floatBob = Math.sin(t * 0.6 + acc.phase) * 0.045;
      _accentDummy.position.set(
        host.x + acc.offsetX,
        host.currentY + acc.offsetY + floatBob + host.hoverAmount * 0.05,
        host.z + acc.offsetZ
      );
      _accentDummy.rotation.set(
        Math.sin(t * 0.35 + acc.phase) * 0.035,
        0,
        Math.cos(t * 0.32 + acc.phase) * 0.035
      );
      _accentDummy.scale.set(acc.scaleXZ, acc.scaleY, acc.scaleXZ);
      _accentDummy.updateMatrix();
      accentMesh.setMatrixAt(i, _accentDummy.matrix);

      const breath = 0.55 + 0.45 * Math.sin(t * 0.85 + acc.phase);
      const totalAccGlow = acc.selectedGlow * breath + host.hoverAmount * 0.95 + host.rippleLight * 0.6;
      accentGlowAttr.setX(i, totalAccGlow);

      _tempColor
        .copy(LIGHT_LIP_BASE)
        .lerp(DARK_LIP_BASE, currentThemeMix)
        .lerp(currentThemeMix > 0.5 ? DARK_LIP_AMBER : LIGHT_LIP_GOLD, Math.min(totalAccGlow * 0.75, 1));
      accentMesh.setColorAt(i, _tempColor);
    }

    // Deep background floating depth-of-field plates
    _tempColor.copy(LIGHT_DEEP_PLATE).lerp(DARK_DEEP_PLATE, currentThemeMix);
    for (let i = 0; i < deepCells.length; i++) {
      const dc = deepCells[i];
      const floatY = Math.sin(t * dc.driftSpeed + dc.phase) * 0.22;
      _deepDummy.position.set(dc.x, dc.y + floatY, dc.z);
      _deepDummy.rotation.set(0, 0, 0);
      _deepDummy.scale.set(dc.scaleXZ, dc.scaleY, dc.scaleXZ);
      _deepDummy.updateMatrix();
      deepMesh.setMatrixAt(i, _deepDummy.matrix);

      _finalColor.copy(_tempColor).offsetHSL(0, 0, dc.toneJitter);
      deepMesh.setColorAt(i, _finalColor);
    }

    // Pass 2: Cast-shadow occlusion, subtle center calm, golden Light highlights & glowing amber Dark outlines
    _colorA.copy(LIGHT_WALL_BASE).lerp(DARK_WALL_BASE, currentThemeMix);
    _colorB.copy(LIGHT_WALL_CREST).lerp(DARK_WALL_CREST, currentThemeMix);

    for (let i = 0; i < cells.length; i++) {
      const cell = cells[i];
      const crestFactor = THREE.MathUtils.clamp((cell.currentY + 0.55) / 1.25, 0, 1);

      let occlusion = 0;
      const sunList = cell.sunNeighbors;
      for (let s = 0; s < sunList.length; s++) {
        const heightDiff = cells[sunList[s]].currentY - cell.currentY;
        if (heightDiff > 0) {
          occlusion = Math.max(occlusion, Math.min(heightDiff * 1.45, 0.48));
        }
      }
      const shadowScale = 1.0 - occlusion * THREE.MathUtils.lerp(0.82, 0.52, currentThemeMix);

      _finalColor.copy(_colorA).lerp(_colorB, Math.pow(crestFactor, 1.2));
      _finalColor.offsetHSL(0, 0, cell.toneJitter);
      _finalColor.multiplyScalar(shadowScale);
      wallMesh.setColorAt(i, _finalColor);

      // Slow organic cell selection breath + hover + neighbor ripple illumination
      const breath = 0.55 + 0.45 * Math.sin(t * 0.72 + cell.phaseOffset);
      const selectedGlow = cell.selectedBias * breath;
      const interactiveGlow = cell.hoverAmount * 1.05 + cell.rippleLight * 0.85;
      const edgeGlowVal = Math.min(selectedGlow * 0.9 + interactiveGlow, 1.65);
      const coreGlowVal = Math.min(selectedGlow * 0.45 + cell.hoverAmount * 0.75 + cell.rippleLight * 0.45, 1.2);

      lipGlowAttr.setX(i, edgeGlowVal);
      coreGlowAttr.setX(i, coreGlowVal);

      _coreColor
        .copy(LIGHT_CORE_BASE)
        .lerp(DARK_CORE_BASE, currentThemeMix)
        .lerp(
          currentThemeMix > 0.5 ? DARK_CORE_CREST : LIGHT_CORE_CREST,
          Math.pow(crestFactor, 1.3) * 0.72 + cell.edgeFactor * 0.25
        )
        .multiplyScalar(1.0 - occlusion * THREE.MathUtils.lerp(0.85, 0.55, currentThemeMix));
      coreMesh.setColorAt(i, _coreColor);

      _lipColor
        .copy(LIGHT_LIP_BASE)
        .lerp(DARK_LIP_BASE, currentThemeMix)
        .lerp(
          currentThemeMix > 0.5 ? DARK_LIP_AMBER : LIGHT_LIP_GOLD,
          Math.min(edgeGlowVal * (currentThemeMix > 0.5 ? 0.85 : 0.72), 1.0)
        )
        .multiplyScalar(shadowScale);
      lipMesh.setColorAt(i, _lipColor);
    }

    wallMesh.instanceMatrix.needsUpdate = true;
    coreMesh.instanceMatrix.needsUpdate = true;
    lipMesh.instanceMatrix.needsUpdate = true;
    accentMesh.instanceMatrix.needsUpdate = true;
    deepMesh.instanceMatrix.needsUpdate = true;
    coreGlowAttr.needsUpdate = true;
    lipGlowAttr.needsUpdate = true;
    accentGlowAttr.needsUpdate = true;
    if (wallMesh.instanceColor) wallMesh.instanceColor.needsUpdate = true;
    if (coreMesh.instanceColor) coreMesh.instanceColor.needsUpdate = true;
    if (lipMesh.instanceColor) lipMesh.instanceColor.needsUpdate = true;
    if (accentMesh.instanceColor) accentMesh.instanceColor.needsUpdate = true;
    if (deepMesh.instanceColor) deepMesh.instanceColor.needsUpdate = true;
  }

  function tick() {
    if (disposed) return;
    const rawDelta = Math.min(clock.getDelta(), 0.05);
    smoothDelta = THREE.MathUtils.lerp(smoothDelta, rawDelta, 0.25);
    smoothElapsed += smoothDelta;

    updateHoneycombScene(smoothElapsed, smoothDelta);
    if (composer && !isSoftwareGl) {
      composer.render();
    } else {
      renderer.render(scene, camera);
    }

    if (prefersReduced && Math.abs(currentThemeMix - targetThemeMix) < 0.005) {
      return;
    }

    if (isSoftwareGl) {
      afterDraw(renderer, tick, registerTimer);
    } else {
      frameId = requestAnimationFrame(tick);
    }
  }

  updateHoneycombScene(0, 0.016);
  tick();

  return {
    setTheme: (theme: ThemeMode) => {
      targetThemeMix = theme === 'dark' ? 1 : 0;
      if (prefersReduced) {
        currentThemeMix = targetThemeMix;
        updateHoneycombScene(0, 0.016);
        if (composer && !isSoftwareGl) composer.render();
        else renderer.render(scene, camera);
      } else {
        injectImpulse(0, -0.8, 1.35, 38, 0.95);
      }
    },
    triggerRipple: () => {
      injectImpulse(0, -1.0, 1.55, 42, 1.05);
    },
    dispose: () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(timerId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('mouseleave', onPointerLeave);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      wallGeo.dispose();
      wallMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      lipGeo.dispose();
      lipMat.dispose();
      accentGeo.dispose();
      accentMat.dispose();
      deepGeo.dispose();
      deepMat.dispose();
      bumpMap.dispose();
      roughnessMap.dispose();
      envTex.dispose();
      bloomPass?.dispose();
      outputPass?.dispose();
      composer?.dispose();
      renderTarget?.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    },
  };
}
