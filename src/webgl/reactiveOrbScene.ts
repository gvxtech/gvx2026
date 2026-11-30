import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { afterDraw, detectSoftwareWebGL } from './glUtils';
import {
  TECH_ATLAS_GRID,
  TECH_BRANDS,
  createTechIconAtlasTexture,
} from './techBrandIcons';

export type ThemeMode = 'light' | 'dark';

export interface ReactiveOrbController {
  setTheme: (theme: ThemeMode) => void;
  setFocusMode: (isHero: boolean) => void;
  triggerPulse: () => void;
  dispose: () => void;
}

interface TechBadgeInstance {
  brandIndex: number;
  nx: number;
  ny: number;
  nz: number;
  baseOrbitRadius: number;
  baseSize: number;
  phase: number;
  tiltX: number;
  tiltY: number;
  tiltZ: number;
  rockX: number;
  rockY: number;
  rockZ: number;
  springDisp: number;
  velDisp: number;
  scaleValue: number;
  glowValue: number;
  colorSeed: number;
  layerSeed: number;
  isSatellite: boolean;
}

// Pre-allocated math helpers (zero GC inside animation loop)
const _dummy = new THREE.Object3D();
const _baseColor = new THREE.Color();
const _activeColorA = new THREE.Color();
const _activeColorB = new THREE.Color();
const _blueBright = new THREE.Color();
const _violetBright = new THREE.Color();
const _amethystGlow = new THREE.Color();
const _brandTint = new THREE.Color();
const _finalColor = new THREE.Color();
const _pointerNdc = new THREE.Vector2(99, 99);
const _raycaster = new THREE.Raycaster();
const _orbCenter = new THREE.Vector3();
const _orbSphere = new THREE.Sphere(new THREE.Vector3(), 2.55);
const _hitPoint = new THREE.Vector3();
const _closestPoint = new THREE.Vector3();
const _localHitDir = new THREE.Vector3(0, 0, 1);
const _smoothHitDir = new THREE.Vector3(0, 0, 1);
const _invQuat = new THREE.Quaternion();
const _tempVec = new THREE.Vector3();
const _upRefVec = new THREE.Vector3(0, 1, 0);
const _altUpVec = new THREE.Vector3(0, 0, 1);
const _radialDir = new THREE.Vector3(0, 0, 1);
const _basisRight = new THREE.Vector3(1, 0, 0);
const _basisUp = new THREE.Vector3(0, 1, 0);
const _basisMat = new THREE.Matrix4();
const _radialQuat = new THREE.Quaternion();
const _badgeQuat = new THREE.Quaternion();
const _badgeEuler = new THREE.Euler();
const _lookTarget = new THREE.Vector3();
const _camLocalPos = new THREE.Vector3();

// Dark Mode Palette (Brushed Silver + GVX Azure + Rich Royal Violet & Amethyst Shades)
const DARK_BG = new THREE.Color('#05070B');
const DARK_BASE_BLUE = new THREE.Color('#0369D5');
const DARK_SILVER_MID = new THREE.Color('#9CA0A6');
const DARK_VIOLET_DEEP = new THREE.Color('#6D28D9');
const DARK_VIOLET_BRIGHT = new THREE.Color('#8B5CF6');
const DARK_AMETHYST_GLOW = new THREE.Color('#A855F7');

// Light Mode Palette (GVX Logo Navy & Azure + Rich Jewel Violet Shades on Pure White)
const LIGHT_BG = new THREE.Color('#FFFFFF');
const LIGHT_BASE_BLUE = new THREE.Color('#014FA1');
const LIGHT_AZURE_BRIGHT = new THREE.Color('#0369D5');
const LIGHT_VIOLET_DEEP = new THREE.Color('#5B21B6');
const LIGHT_VIOLET_BRIGHT = new THREE.Color('#7C3AED');
const LIGHT_AMETHYST_GLOW = new THREE.Color('#9333EA');
const LIGHT_PARTICLE_COLOR = new THREE.Color('#5B21B6');
const DARK_PARTICLE_COLOR = new THREE.Color('#FFFFFF');

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function createTechBadgeGeometry(lowDetail = false): THREE.BufferGeometry {
  const half = 0.5;
  const r = 0.19;
  const shape = new THREE.Shape();

  shape.moveTo(-half + r, -half);
  shape.lineTo(half - r, -half);
  shape.quadraticCurveTo(half, -half, half, -half + r);
  shape.lineTo(half, half - r);
  shape.quadraticCurveTo(half, half, half - r, half);
  shape.lineTo(-half + r, half);
  shape.quadraticCurveTo(-half, half, -half, half - r);
  shape.lineTo(-half, -half + r);
  shape.quadraticCurveTo(-half, -half, -half + r, -half);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.074,
    bevelEnabled: true,
    bevelThickness: 0.026,
    bevelSize: 0.024,
    bevelSegments: lowDetail ? 2 : 4,
    curveSegments: lowDetail ? 8 : 14,
  });

  geo.center();
  geo.computeVertexNormals();

  const posAttr = geo.getAttribute('position');
  const normAttr = geo.getAttribute('normal');
  const count = posAttr.count;
  const tileUv = new Float32Array(count * 2);
  const faceMask = new Float32Array(count);

  // Measure flat face XY span after bevel/centering so UV maps edge-to-edge cleanly
  let maxSpan = 0.5;
  for (let i = 0; i < count; i++) {
    if (Math.abs(normAttr.getZ(i)) > 0.9) {
      maxSpan = Math.max(maxSpan, Math.abs(posAttr.getX(i)), Math.abs(posAttr.getY(i)));
    }
  }
  const invSpan = 1 / (maxSpan * 2);

  for (let i = 0; i < count; i++) {
    const nz = normAttr.getZ(i);
    if (Math.abs(nz) > 0.9) {
      const px = posAttr.getX(i);
      const py = posAttr.getY(i);
      // Upright tile UV: front (+Z) reads left-to-right, back (-Z) also reads upright from behind
      tileUv[i * 2] = nz > 0 ? px * invSpan + 0.5 : 0.5 - px * invSpan;
      tileUv[i * 2 + 1] = 0.5 - py * invSpan;
      faceMask[i] = 1.0;
    } else {
      tileUv[i * 2] = 0.5;
      tileUv[i * 2 + 1] = 0.5;
      faceMask[i] = 0.0;
    }
  }

  geo.setAttribute('aTileUv', new THREE.BufferAttribute(tileUv, 2));
  geo.setAttribute('aFaceMask', new THREE.BufferAttribute(faceMask, 1));
  return geo;
}

function createCrystalDustTexture(): THREE.DataTexture {
  const size = 32;
  const data = new Uint8Array(size * size * 4);
  const half = (size - 1) * 0.5;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (x - half) / half;
      const dy = (y - half) / half;
      const r = Math.min(Math.hypot(dx, dy), 1);

      let alpha = 0;
      let cr = 255;
      let cg = 255;
      let cb = 255;

      if (r < 0.18) {
        alpha = 1;
      } else if (r < 0.44) {
        const k = (r - 0.18) / 0.26;
        alpha = 1 - k * 0.54;
        cr = Math.round(255 - k * 34);
        cg = Math.round(255 - k * 25);
        cb = 255;
      } else {
        const k = (r - 0.44) / 0.56;
        alpha = Math.max(0, 0.46 * Math.pow(1 - k, 2.2));
        cr = Math.round(221 - k * 97);
        cg = Math.round(230 - k * 172);
        cb = Math.round(255 - k * 18);
      }

      const idx = (y * size + x) * 4;
      data[idx] = cr;
      data[idx + 1] = cg;
      data[idx + 2] = cb;
      data[idx + 3] = Math.round(alpha * 255);
    }
  }

  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.needsUpdate = true;
  return tex;
}

function createFastStudioEnvTexture(): THREE.DataTexture {
  const w = 16;
  const h = 8;
  const data = new Uint8Array(w * h * 4);

  for (let y = 0; y < h; y++) {
    const v = y / (h - 1);
    for (let x = 0; x < w; x++) {
      const u = x / (w - 1);
      // Lightweight studio softbox + azure/violet rim reflection bands for immediate frame-1 optics
      const topBox = Math.exp(-Math.pow((v - 0.8) / 0.22, 2));
      const azureBand = Math.exp(-Math.pow((u - 0.24) / 0.16, 2)) * (0.4 + 0.6 * v);
      const violetBand = Math.exp(-Math.pow((u - 0.76) / 0.16, 2)) * (0.4 + 0.6 * (1 - v));

      const r = Math.min(255, Math.round(28 + topBox * 195 + azureBand * 35 + violetBand * 125));
      const g = Math.min(255, Math.round(34 + topBox * 200 + azureBand * 115 + violetBand * 65));
      const b = Math.min(255, Math.round(52 + topBox * 203 + azureBand * 185 + violetBand * 190));

      const idx = (y * w + x) * 4;
      data[idx] = r;
      data[idx + 1] = g;
      data[idx + 2] = b;
      data[idx + 3] = 255;
    }
  }

  const tex = new THREE.DataTexture(data, w, h, THREE.RGBAFormat);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

function createOrbHaloTexture(): THREE.DataTexture {
  const size = 64;
  const data = new Uint8Array(size * size * 4);
  const half = (size - 1) * 0.5;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (x - half) / half;
      const dy = (y - half) / half;
      const r = Math.min(Math.hypot(dx, dy), 1);
      const falloff = Math.pow(Math.max(0, 1 - r), 2.4);
      const coreMix = Math.exp(-r * r * 5.5);

      const cr = Math.round(THREE.MathUtils.lerp(56, 139, 1 - coreMix));
      const cg = Math.round(THREE.MathUtils.lerp(189, 92, 1 - coreMix));
      const cb = Math.round(THREE.MathUtils.lerp(248, 246, 1 - coreMix));

      const idx = (y * size + x) * 4;
      data[idx] = cr;
      data[idx + 1] = cg;
      data[idx + 2] = cb;
      data[idx + 3] = Math.round(falloff * 255);
    }
  }

  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

function attachTechBadgeShader(
  material: THREE.MeshPhysicalMaterial,
  uniforms: {
    uTechAtlas: { value: THREE.Texture };
    uAtlasCols: { value: number };
    uAtlasRows: { value: number };
    uGlowStrength: { value: number };
    uThemeMix: { value: number };
    uTime: { value: number };
  }
): void {
  material.customProgramCacheKey = () => 'reactive-tech-badges-v3';
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTechAtlas = uniforms.uTechAtlas;
    shader.uniforms.uAtlasCols = uniforms.uAtlasCols;
    shader.uniforms.uAtlasRows = uniforms.uAtlasRows;
    shader.uniforms.uGlowStrength = uniforms.uGlowStrength;
    shader.uniforms.uThemeMix = uniforms.uThemeMix;
    shader.uniforms.uTime = uniforms.uTime;

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        attribute float aGlow;
        attribute float aPhase;
        attribute float aIconIndex;
        attribute float aMono;
        attribute vec2 aTileUv;
        attribute float aFaceMask;
        varying float vGlow;
        varying float vPhase;
        varying float vIconIndex;
        varying float vMono;
        varying vec2 vTileUv;
        varying float vFaceMask;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vGlow = aGlow;
        vPhase = aPhase;
        vIconIndex = aIconIndex;
        vMono = aMono;
        vTileUv = aTileUv;
        vFaceMask = aFaceMask;`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform sampler2D uTechAtlas;
        uniform float uAtlasCols;
        uniform float uAtlasRows;
        uniform float uGlowStrength;
        uniform float uThemeMix;
        uniform float uTime;
        varying float vGlow;
        varying float vPhase;
        varying float vIconIndex;
        varying float vMono;
        varying vec2 vTileUv;
        varying float vFaceMask;

        vec4 sampleBadgeAtlas(sampler2D atlas, float idx, float cols, float rows, vec2 tileUv) {
          vec2 padded = tileUv * 1.06 - 0.03;
          float inBox =
            step(0.01, padded.x) *
            step(padded.x, 0.99) *
            step(0.01, padded.y) *
            step(padded.y, 0.99);
          vec2 safeUv = clamp(padded, vec2(0.012), vec2(0.988));
          float col = mod(idx, cols);
          float row = floor(idx / cols);
          vec2 aUv = vec2((col + safeUv.x) / cols, (row + safeUv.y) / rows);
          vec4 t = texture2D(atlas, aUv, -0.65);
          t.a = smoothstep(0.08, 0.92, t.a) * inBox;
          return t;
        }`
      )
      .replace(
        '#include <normal_fragment_maps>',
        `#include <normal_fragment_maps>
        float gIsFace = step(0.5, vFaceMask);
        float gEdgeDist = min(min(vTileUv.x, 1.0 - vTileUv.x), min(vTileUv.y, 1.0 - vTileUv.y));
        float gInnerRim = (1.0 - smoothstep(0.022, 0.068, gEdgeDist)) * gIsFace;
        float gGrooveBand = exp(-pow((gEdgeDist - 0.078) / 0.014, 2.0)) * gIsFace;
        float gIconIdx = floor(vIconIndex + 0.5);

        vec3 gViewDir = normalize(vViewPosition);
        vec2 gParallaxOffset = vec2(0.0);

        if (gIsFace > 0.5) {
          vec3 dPosX = dFdx(-vViewPosition);
          vec3 dPosY = dFdy(-vViewPosition);
          vec2 dUvX = dFdx(vTileUv);
          vec2 dUvY = dFdy(vTileUv);
          float jacDet = dUvX.x * dUvY.y - dUvX.y * dUvY.x;

          if (abs(jacDet) > 1e-7) {
            float sDet = jacDet >= 0.0 ? 1.0 : -1.0;
            vec3 rawTu = (dPosX * dUvY.y - dPosY * dUvX.y) * sDet;
            vec3 rawTv = (dPosY * dUvX.x - dPosX * dUvY.x) * sDet;
            float lenU = length(rawTu);
            float lenV = length(rawTv);
            if (lenU > 1e-5 && lenV > 1e-5) {
              vec3 gTanU = rawTu / lenU;
              vec3 gTanV = rawTv / lenV;

              gParallaxOffset = vec2(dot(gViewDir, gTanU), dot(gViewDir, gTanV)) * 0.008;
              vec2 pUv = vTileUv - gParallaxOffset;
              float eps = 0.0035;

              vec4 tL = sampleBadgeAtlas(uTechAtlas, gIconIdx, uAtlasCols, uAtlasRows, pUv - vec2(eps, 0.0));
              vec4 tR = sampleBadgeAtlas(uTechAtlas, gIconIdx, uAtlasCols, uAtlasRows, pUv + vec2(eps, 0.0));
              vec4 tU = sampleBadgeAtlas(uTechAtlas, gIconIdx, uAtlasCols, uAtlasRows, pUv - vec2(0.0, eps));
              vec4 tD = sampleBadgeAtlas(uTechAtlas, gIconIdx, uAtlasCols, uAtlasRows, pUv + vec2(0.0, eps));

              float hL = tL.a * (0.76 + 0.24 * dot(tL.rgb, vec3(0.299, 0.587, 0.114)));
              float hR = tR.a * (0.76 + 0.24 * dot(tR.rgb, vec3(0.299, 0.587, 0.114)));
              float hU = tU.a * (0.76 + 0.24 * dot(tU.rgb, vec3(0.299, 0.587, 0.114)));
              float hD = tD.a * (0.76 + 0.24 * dot(tD.rgb, vec3(0.299, 0.587, 0.114)));

              vec2 centered = vTileUv - 0.5;
              vec2 edgeAxis = abs(centered.x) > abs(centered.y)
                ? vec2(sign(centered.x), 0.0)
                : vec2(0.0, sign(centered.y));
              float grooveSlope = (gEdgeDist - 0.078) / 0.014;
              float grooveGrad = -grooveSlope * exp(-grooveSlope * grooveSlope) * 0.34;

              float dHdU = (hR - hL) * 0.26 + edgeAxis.x * grooveGrad;
              float dHdV = (hD - hU) * 0.26 + edgeAxis.y * grooveGrad;

              normal = normalize(normal - gTanU * dHdU - gTanV * dHdV);
            }
          }
        }`
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
        float gNdotV = clamp(abs(dot(normalize(normal), gViewDir)), 0.0, 1.0);
        float gFresnel = pow(1.0 - gNdotV, 2.15);

        float prismWave = 0.5 + 0.5 * sin(gNdotV * 5.2 + vPhase + uTime * 0.6);
        vec3 fireCyanViolet = mix(vec3(0.14, 0.64, 0.98), vec3(0.62, 0.34, 0.97), prismWave);

        // Crisp high-contrast porcelain plaque (Light) vs deep sapphire-obsidian card (Dark)
        float microGrain = (sin(vTileUv.x * 165.0 + vTileUv.y * 18.0) * 0.5 + 0.5) * 0.02 * gIsFace;
        vec3 lightCard = mix(vec3(0.968, 0.98, 0.996), diffuseColor.rgb, 0.06) - microGrain * 0.2;
        vec3 darkCard = mix(vec3(0.042, 0.056, 0.102), diffuseColor.rgb, 0.08) + microGrain * 0.35;
        vec3 cardBase = mix(lightCard, darkCard, uThemeMix);

        // Sharp raised logo + subtle subsurface contact shadow
        vec4 texel = sampleBadgeAtlas(uTechAtlas, gIconIdx, uAtlasCols, uAtlasRows, vTileUv - gParallaxOffset);
        vec4 shadowTexel = sampleBadgeAtlas(
          uTechAtlas,
          gIconIdx,
          uAtlasCols,
          uAtlasRows,
          vTileUv + gParallaxOffset * 1.15 + vec2(-0.009, -0.011)
        );
        float iconAlpha = texel.a * gIsFace;
        float shadowAlpha = shadowTexel.a * gIsFace * (1.0 - iconAlpha);

        // Swap monochrome dark-ink marks (Rust, Next.js, Express, Flask, GitHub, Vercel) to crisp light ink in Dark Mode
        vec3 monoLight = texel.rgb;
        vec3 monoDark = mix(vec3(0.965, 0.982, 1.0), fireCyanViolet, 0.05);
        vec3 iconRgb = mix(texel.rgb, mix(monoLight, monoDark, uThemeMix), step(0.5, vMono));

        vec3 bevelColor = mix(
          mix(diffuseColor.rgb * 0.62, fireCyanViolet * 0.88, 0.42),
          mix(diffuseColor.rgb * 1.12, fireCyanViolet, 0.55),
          uThemeMix
        );
        vec3 faceColor = mix(cardBase, mix(diffuseColor.rgb * 0.78, fireCyanViolet, 0.45), gInnerRim * 0.45);
        faceColor = mix(faceColor, mix(vec3(0.76, 0.84, 0.95), vec3(0.01, 0.015, 0.03), uThemeMix), shadowAlpha * mix(0.14, 0.32, uThemeMix));
        faceColor = mix(faceColor, mix(vec3(0.52, 0.72, 0.98), fireCyanViolet, 0.58), gGrooveBand * (0.24 + 0.32 * vGlow));
        faceColor = mix(faceColor, iconRgb, iconAlpha);

        diffuseColor.rgb = mix(bevelColor, faceColor, gIsFace);
        roughnessFactor = mix(roughnessFactor, 0.36, iconAlpha);

        float nonIconMask = 1.0 - iconAlpha * 0.86;
        vec3 rimGlow = mix(diffuseColor.rgb, fireCyanViolet, 0.54) * nonIconMask * (
          gFresnel * mix(0.16, 0.34, uThemeMix) +
          (1.0 - gIsFace) * (0.16 + 0.32 * vGlow) +
          gInnerRim * (0.1 + 0.24 * vGlow) +
          gGrooveBand * (0.12 + 0.26 * vGlow) +
          vGlow * uGlowStrength * 0.22
        );
        vec3 iconGlow = iconRgb * iconAlpha * mix(0.06, 0.44, uThemeMix) * (0.9 + 0.24 * vGlow);
        totalEmissiveRadiance += rimGlow + iconGlow;`
      );
  };
}

export function initReactiveOrbScene(
  container: HTMLElement,
  initialTheme: ThemeMode,
  initialIsHero = true,
  onContextLossChange?: (lost: boolean) => void
): ReactiveOrbController {
  const isSoftwareGl = detectSoftwareWebGL();
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let targetThemeMix = initialTheme === 'dark' ? 1 : 0;
  let currentThemeMix = targetThemeMix;
  let targetHeroMix = initialIsHero ? 1 : 0;
  let currentHeroMix = targetHeroMix;

  const scene = new THREE.Scene();
  scene.background = null;
  const fogColor = new THREE.Color().copy(LIGHT_BG).lerp(DARK_BG, currentThemeMix);
  const fog = new THREE.FogExp2(fogColor.getHex(), 0.042);
  scene.fog = fog;

  let viewportWidth = Math.max(container.clientWidth, 320);
  const width = viewportWidth;
  const height = Math.max(container.clientHeight, 320);
  const isCompactViewport = viewportWidth < 768;
  const isLowPowerDevice =
    isSoftwareGl ||
    isCompactViewport ||
    (typeof navigator !== 'undefined' && (navigator.hardwareConcurrency || 4) <= 4);
  let baseFov = isCompactViewport ? 48 : viewportWidth < 1024 ? 44 : 40;

  const camera = new THREE.PerspectiveCamera(baseFov, width / height, 0.1, 60);
  camera.position.set(0, 0.15, 9.6);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setClearColor(DARK_BG, currentThemeMix);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.setPixelRatio(
    isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, viewportWidth < 768 ? 1.5 : 2)
  );
  renderer.setSize(width, height);
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  container.appendChild(renderer.domElement);

  // Instant lightweight DataTexture environment map for immediate frame-1 diamond reflections
  let envTex: THREE.Texture = createFastStudioEnvTexture();
  let deferredEnvTex: THREE.Texture | null = null;
  scene.environment = envTex;

  // Three-point Cinematic Lighting Rig (GVX Azure Blue + Royal Violet Dual-Tone Specular Reflections)
  const hemiLight = new THREE.HemisphereLight(0xe0e7ff, 0x1e1b4b, 0.85);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
  keyLight.position.set(5.5, 6.5, 6.0);
  scene.add(keyLight);

  const cobaltRimLight = new THREE.PointLight(0x0369d5, 20, 24, 1.4);
  cobaltRimLight.position.set(-4.2, 3.2, 3.4);
  scene.add(cobaltRimLight);

  const violetRimLight = new THREE.PointLight(0x8b5cf6, 22, 24, 1.4);
  violetRimLight.position.set(4.5, -2.8, 2.8);
  scene.add(violetRimLight);

  // Main Reactive Tech-Icon Cluster Group
  const orbGroup = new THREE.Group();
  scene.add(orbGroup);

  // 98–147 Bevelled Tech-Logo Plaques (all 49 official brands preserved across adaptive device tiers)
  const brandCount = TECH_BRANDS.length;
  const coreBadgeCount = brandCount * (isCompactViewport ? 1 : 2);
  const satelliteCount = brandCount;
  const totalBadges = coreBadgeCount + satelliteCount;
  const badges: TechBadgeInstance[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < coreBadgeCount; i++) {
    const y = 1 - (i / (coreBadgeCount - 1)) * 2;
    const r = Math.sqrt(Math.max(1 - y * y, 0));
    const theta = goldenAngle * i;
    const nx = Math.cos(theta) * r;
    const nz = Math.sin(theta) * r;
    const rndA = seededRandom(i * 3.17 + 1);
    const rndB = seededRandom(i * 7.53 + 2);
    const rndC = seededRandom(i * 11.41 + 5);
    const rndD = seededRandom(i * 17.89 + 8);

    const isInnerLayer = rndC < 0.28;
    const baseOrbitRadius = isInnerLayer
      ? 1.56 + rndB * 0.34
      : 2.12 + rndC * 0.32;
    const baseSize = isInnerLayer
      ? 0.38 + rndA * 0.08
      : 0.45 + rndA * 0.1;

    badges.push({
      brandIndex: i % brandCount,
      nx,
      ny: y,
      nz,
      baseOrbitRadius,
      baseSize,
      phase: rndB * Math.PI * 2,
      tiltX: (rndA - 0.5) * 0.24,
      tiltY: (rndB - 0.5) * 0.28,
      tiltZ: (rndC - 0.5) * 0.22,
      rockX: (rndB - 0.5) * 0.18,
      rockY: (rndC - 0.5) * 0.22,
      rockZ: (rndD - 0.5) * 0.14,
      springDisp: 0,
      velDisp: 0,
      scaleValue: 1,
      glowValue: 0,
      colorSeed: rndA,
      layerSeed: rndC,
      isSatellite: false,
    });
  }

  for (let i = 0; i < satelliteCount; i++) {
    const rndA = seededRandom(i * 6.13 + 41);
    const rndB = seededRandom(i * 9.71 + 19);
    const rndC = seededRandom(i * 13.37 + 29);
    const rndD = seededRandom(i * 19.23 + 37);
    const y = 1 - ((i + 0.5) / satelliteCount) * 2;
    const r = Math.sqrt(Math.max(1 - y * y, 0));
    const theta = goldenAngle * i * 1.7 + rndB * 1.4;
    const nx = Math.cos(theta) * r;
    const nz = Math.sin(theta) * r;

    badges.push({
      brandIndex: i % brandCount,
      nx,
      ny: y,
      nz,
      baseOrbitRadius: 2.86 + rndC * 1.12,
      baseSize: 0.26 + rndA * 0.09,
      phase: rndB * Math.PI * 2,
      tiltX: (rndA - 0.5) * 0.3,
      tiltY: (rndC - 0.5) * 0.34,
      tiltZ: (rndB - 0.5) * 0.28,
      rockX: (rndA - 0.5) * 0.24,
      rockY: (rndB - 0.5) * 0.28,
      rockZ: (rndD - 0.5) * 0.2,
      springDisp: 0,
      velDisp: 0,
      scaleValue: 1,
      glowValue: 0,
      colorSeed: rndA,
      layerSeed: rndC,
      isSatellite: true,
    });
  }

  const techAtlasTex = createTechIconAtlasTexture(
    renderer.capabilities.getMaxAnisotropy(),
    renderer.capabilities.maxTextureSize
  );
  const glassUniforms = {
    uTechAtlas: { value: techAtlasTex },
    uAtlasCols: { value: TECH_ATLAS_GRID.cols },
    uAtlasRows: { value: TECH_ATLAS_GRID.rows },
    uGlowStrength: { value: 0.85 },
    uThemeMix: { value: currentThemeMix },
    uTime: { value: 0 },
  };

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.06,
    metalness: 0.1,
    flatShading: false,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    ior: 1.54,
    reflectivity: 0.9,
    specularIntensity: 0.85,
    specularColor: new THREE.Color('#E0F2FE'),
    iridescence: isLowPowerDevice ? 0 : 0.36,
    iridescenceIOR: 1.38,
    iridescenceThicknessMinimum: 140,
    iridescenceThicknessMaximum: 480,
    envMapIntensity: 1.25,
  });
  attachTechBadgeShader(glassMat, glassUniforms);

  const badgeGeo = createTechBadgeGeometry(isLowPowerDevice);
  const glowAttr = new THREE.InstancedBufferAttribute(new Float32Array(totalBadges), 1);
  const phaseArray = new Float32Array(totalBadges);
  const iconIndexArray = new Float32Array(totalBadges);
  const monoArray = new Float32Array(totalBadges);
  for (let i = 0; i < totalBadges; i++) {
    const b = badges[i];
    phaseArray[i] = b.phase;
    iconIndexArray[i] = b.brandIndex;
    monoArray[i] = TECH_BRANDS[b.brandIndex].isMono ? 1 : 0;
  }
  const phaseAttr = new THREE.InstancedBufferAttribute(phaseArray, 1);
  const iconIndexAttr = new THREE.InstancedBufferAttribute(iconIndexArray, 1);
  const monoAttr = new THREE.InstancedBufferAttribute(monoArray, 1);
  badgeGeo.setAttribute('aGlow', glowAttr);
  badgeGeo.setAttribute('aPhase', phaseAttr);
  badgeGeo.setAttribute('aIconIndex', iconIndexAttr);
  badgeGeo.setAttribute('aMono', monoAttr);

  const badgeMesh = new THREE.InstancedMesh(badgeGeo, glassMat, totalBadges);
  badgeMesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(totalBadges * 3), 3);
  badgeMesh.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 5.2);
  badgeMesh.frustumCulled = false;
  orbGroup.add(badgeMesh);

  // Ambient orbiting crystalline dust particles (silver, GVX azure, and violet)
  const particleCount = isLowPowerDevice ? 85 : 155;
  const particlePositions = new Float32Array(particleCount * 3);
  const particleColors = new Float32Array(particleCount * 3);
  const pSilver = new THREE.Color('#E2E8F0');
  const pAzure = new THREE.Color('#38BDF8');
  const pViolet = new THREE.Color('#C084FC');
  const pColor = new THREE.Color();

  for (let i = 0; i < particleCount; i++) {
    const rad = 2.68 + seededRandom(i * 4.11 + 9) * 2.45;
    const theta = seededRandom(i * 9.37 + 3) * Math.PI * 2;
    const phi = Math.acos(2 * seededRandom(i * 5.23 + 7) - 1);
    particlePositions[i * 3] = rad * Math.sin(phi) * Math.cos(theta);
    particlePositions[i * 3 + 1] = rad * Math.cos(phi);
    particlePositions[i * 3 + 2] = rad * Math.sin(phi) * Math.sin(theta);

    const toneRoll = seededRandom(i * 15.17 + 4);
    if (toneRoll < 0.3) {
      pColor.copy(pSilver);
    } else if (toneRoll < 0.62) {
      pColor.copy(pAzure);
    } else {
      pColor.copy(pViolet);
    }
    particleColors[i * 3] = pColor.r;
    particleColors[i * 3 + 1] = pColor.g;
    particleColors[i * 3 + 2] = pColor.b;
  }
  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
  particleGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));
  const particleTex = createCrystalDustTexture();
  const particleMat = new THREE.PointsMaterial({
    map: particleTex,
    color: 0xffffff,
    vertexColors: true,
    size: 0.14,
    transparent: true,
    opacity: 0.68,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const particlePoints = new THREE.Points(particleGeo, particleMat);
  orbGroup.add(particlePoints);

  // Deep-field ambient crystalline dust layer across foreground & background depth planes
  const deepDustCount = isLowPowerDevice ? 48 : 96;
  const deepDustPos = new Float32Array(deepDustCount * 3);
  const deepDustCol = new Float32Array(deepDustCount * 3);
  for (let i = 0; i < deepDustCount; i++) {
    const theta = seededRandom(i * 7.13 + 11) * Math.PI * 2;
    const spreadX = Math.cos(theta) * (2.6 + seededRandom(i * 3.71 + 2) * 5.8);
    const spreadY = (seededRandom(i * 5.87 + 9) - 0.5) * 7.2;
    const spreadZ = (seededRandom(i * 11.13 + 6) - 0.42) * 8.4;
    deepDustPos[i * 3] = spreadX;
    deepDustPos[i * 3 + 1] = spreadY;
    deepDustPos[i * 3 + 2] = spreadZ;

    const toneRoll = seededRandom(i * 19.31 + 3);
    if (toneRoll < 0.35) pColor.copy(pSilver);
    else if (toneRoll < 0.68) pColor.copy(pAzure);
    else pColor.copy(pViolet);
    deepDustCol[i * 3] = pColor.r;
    deepDustCol[i * 3 + 1] = pColor.g;
    deepDustCol[i * 3 + 2] = pColor.b;
  }
  const deepDustGeo = new THREE.BufferGeometry();
  deepDustGeo.setAttribute('position', new THREE.BufferAttribute(deepDustPos, 3));
  deepDustGeo.setAttribute('color', new THREE.BufferAttribute(deepDustCol, 3));
  const deepDustMat = new THREE.PointsMaterial({
    map: particleTex,
    color: 0xffffff,
    vertexColors: true,
    size: 0.11,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const deepDustPoints = new THREE.Points(deepDustGeo, deepDustMat);
  scene.add(deepDustPoints);

  // Single-quad atmospheric glow sprite replacing multi-pass dark-mode bloom for 60fps performance
  const orbHaloTex = createOrbHaloTexture();
  const orbHaloMat = new THREE.SpriteMaterial({
    map: orbHaloTex,
    color: 0xffffff,
    transparent: true,
    opacity: currentThemeMix * 0.2,
    depthWrite: false,
    depthTest: false,
    blending: THREE.AdditiveBlending,
  });
  const orbHaloSprite = new THREE.Sprite(orbHaloMat);
  orbHaloSprite.scale.set(6.8, 6.8, 1);
  orbHaloSprite.renderOrder = -1;
  orbGroup.add(orbHaloSprite);

  // Interactive Pointer, Drag-to-Orbit Momentum & Shockwave State
  let hasPointer = false;
  let pointerHoverStrength = 0;
  let scrollProgress = 0;
  let smoothScrollProgress = 0;
  let pulseAge = 99;
  const _pulseOrigin = new THREE.Vector3(0, 0, 1);

  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let lastDragX = 0;
  let lastDragY = 0;
  let dragMovedDist = 0;
  let dragYawOffset = 0;
  let dragPitchOffset = 0;
  let dragVelYaw = 0;
  let dragVelPitch = 0;

  const triggerSpherePulse = (originDir?: THREE.Vector3) => {
    if (prefersReduced) return;
    if (originDir) {
      _pulseOrigin.copy(originDir).normalize();
    } else {
      _pulseOrigin.set(0.3, 0.25, 0.92).normalize();
    }
    pulseAge = 0;
  };

  const onPointerMove = (e: PointerEvent) => {
    if (e.pointerType === 'touch') return;
    const rect = renderer.domElement.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    _pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    _pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    hasPointer = true;

    if (isDragging && !prefersReduced) {
      const dx = e.clientX - lastDragX;
      const dy = e.clientY - lastDragY;
      dragMovedDist += Math.hypot(dx, dy);
      dragVelYaw = dx * 0.0085;
      dragVelPitch = dy * 0.0065;
      dragYawOffset += dragVelYaw;
      dragPitchOffset = THREE.MathUtils.clamp(dragPitchOffset + dragVelPitch, -0.75, 0.75);
      lastDragX = e.clientX;
      lastDragY = e.clientY;
    }
  };

  const onPointerDown = (e: PointerEvent) => {
    if (prefersReduced) return;
    const targetEl = e.target instanceof Element ? e.target : null;
    const onInteractiveUi = Boolean(
      targetEl?.closest('a, button, input, textarea, select, [role="button"], [role="dialog"]')
    );
    if (!onInteractiveUi && e.pointerType !== 'touch') {
      isDragging = true;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      lastDragX = e.clientX;
      lastDragY = e.clientY;
      dragMovedDist = 0;
    }

    const rect = renderer.domElement.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    _pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    _pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    _raycaster.setFromCamera(_pointerNdc, camera);
    _orbSphere.center.copy(orbGroup.position);
    if (_raycaster.ray.intersectSphere(_orbSphere, _hitPoint)) {
      _invQuat.copy(orbGroup.quaternion).invert();
      _tempVec.copy(_hitPoint).sub(orbGroup.position).applyQuaternion(_invQuat).normalize();
      triggerSpherePulse(_tempVec);
    } else {
      triggerSpherePulse();
    }
  };

  const onPointerUp = (e: PointerEvent) => {
    if (e.pointerType === 'touch') {
      hasPointer = false;
      hoveredBadgeIdx = -1;
    }
    if (isDragging && dragMovedDist < 6) {
      // Short click release near start keeps shockwave pulse snappy
      void dragStartX;
      void dragStartY;
      void e;
    }
    isDragging = false;
  };

  const onPointerLeave = () => {
    hasPointer = false;
    isDragging = false;
    hoveredBadgeIdx = -1;
  };

  let cachedDocMaxScroll = 1;
  const updateScrollBounds = () => {
    cachedDocMaxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
  };

  const onScroll = () => {
    scrollProgress = THREE.MathUtils.clamp(window.scrollY / cachedDocMaxScroll, 0, 1);
  };

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerdown', onPointerDown, { passive: true });
  window.addEventListener('pointerup', onPointerUp, { passive: true });
  window.addEventListener('pointercancel', onPointerUp, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', updateScrollBounds, { passive: true });
  document.addEventListener('mouseleave', onPointerLeave);
  updateScrollBounds();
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
      if (entry.target === document.documentElement) {
        updateScrollBounds();
        onScroll();
        continue;
      }
      const w = Math.max(entry.contentRect.width, 1);
      const h = Math.max(entry.contentRect.height, 1);
      viewportWidth = w;
      baseFov = w < 768 ? 48 : w < 1024 ? 44 : 40;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(
        isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, w < 768 ? 1.5 : 2)
      );
      renderer.setSize(w, h);
      updateScrollBounds();
      onScroll();
    }
  });
  resizeObserver.observe(container);
  resizeObserver.observe(document.documentElement);

  let frameId = 0;
  let timerId = 0;
  let deferredSetupId = 0;
  let disposed = false;
  const timer = new THREE.Timer();
  timer.connect(document);
  let smoothDelta = 1 / 60;
  let smoothElapsed = 0;
  let smoothTiltY = 0;
  let hoveredBadgeIdx = -1;
  let lastBadgeRaycastAt = 0;

  if (!isSoftwareGl) {
    renderer.compile(scene, camera);
  }

  // Stage-2 deferred studio PMREM environment (avoids main-thread stall on initial load)
  const runDeferredTextureUpgrade = () => {
    deferredSetupId = 0;
    if (disposed) return;

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const studioTex = pmremGenerator.fromScene(roomEnv, 0.04).texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    if (disposed) {
      studioTex.dispose();
      return;
    }

    const oldEnv = envTex;
    deferredEnvTex = studioTex;
    envTex = studioTex;
    scene.environment = studioTex;
    oldEnv.dispose();

    if (prefersReduced && !disposed) {
      renderer.render(scene, camera);
    }
  };

  let usingIdleCallback = false;
  const reqIdle =
    typeof window !== 'undefined' && typeof window.requestIdleCallback === 'function'
      ? window.requestIdleCallback.bind(window)
      : null;
  if (reqIdle) {
    usingIdleCallback = true;
    deferredSetupId = reqIdle(runDeferredTextureUpgrade, { timeout: 220 });
  } else if (typeof window !== 'undefined') {
    deferredSetupId = window.setTimeout(runDeferredTextureUpgrade, 48);
  }

  const registerTimer = (id: number) => {
    timerId = id;
  };

  function updateReactiveOrb(elapsed: number, delta: number) {
    currentThemeMix = THREE.MathUtils.damp(currentThemeMix, targetThemeMix, 4.8, delta);
    currentHeroMix = THREE.MathUtils.damp(currentHeroMix, targetHeroMix, 3.6, delta);
    scrollProgress = THREE.MathUtils.clamp(window.scrollY / cachedDocMaxScroll, 0, 1);
    smoothScrollProgress = THREE.MathUtils.damp(smoothScrollProgress, scrollProgress, 4.2, delta);
    const diveMix = THREE.MathUtils.smoothstep(smoothScrollProgress, 0.02, 0.94);

    fog.color.copy(LIGHT_BG).lerp(DARK_BG, currentThemeMix);
    fog.density = THREE.MathUtils.lerp(0.004, 0.013, currentThemeMix) * (1 - diveMix * 0.25);

    renderer.setClearColor(DARK_BG, currentThemeMix);

    // Responsive spatial framing: portrait phone, tablet, and split desktop
    const isDesktop = camera.aspect >= 1.18 && viewportWidth >= 1024;
    const isTablet = !isDesktop && viewportWidth >= 640;
    const heroX = isDesktop ? 2.15 : 0.0;
    const heroY = isDesktop ? 0.05 : isTablet ? -0.45 : -0.35;
    const heroZ = isDesktop ? 0.0 : isTablet ? -0.6 : -1.1;

    const scrollCurveX = Math.sin(smoothScrollProgress * Math.PI * 1.15) * (isDesktop ? -0.32 : 0) * (1 - diveMix);
    const targetPosX = heroX * currentHeroMix * (1 - diveMix) + scrollCurveX;
    const targetPosY = heroY * currentHeroMix * (1 - diveMix);
    const targetPosZ = heroZ * currentHeroMix * (1 - diveMix);

    orbGroup.position.x = THREE.MathUtils.damp(orbGroup.position.x, targetPosX, 4.2, delta);
    orbGroup.position.y = THREE.MathUtils.damp(orbGroup.position.y, targetPosY, 4.2, delta);
    orbGroup.position.z = THREE.MathUtils.damp(orbGroup.position.z, targetPosZ, 4.2, delta);

    // Rhythmic double-peak heartbeat (lub-DUB ... rest) + continuous wave timing
    const t = prefersReduced ? 1.4 : elapsed;
    const beatCycle = 1.18;
    const beatPhase = prefersReduced ? 0 : ((t % beatCycle) + beatCycle) % beatCycle / beatCycle;
    const lubPulse = prefersReduced ? 0 : Math.exp(-Math.pow((beatPhase - 0.11) / 0.044, 2));
    const dubPulse = prefersReduced ? 0 : Math.exp(-Math.pow((beatPhase - 0.27) / 0.052, 2));
    const heartBeat = lubPulse * 0.62 + dubPulse * 1.0;

    // Scroll-driven zoom-in trajectory: dives from outside (z ~ 9.6) straight into the crystal heart (z ~ 0.25)
    const entryZ = THREE.MathUtils.lerp(8.2, 9.6, currentHeroMix);
    const insideZ = 0.25;
    const camTargetX =
      (hasPointer && !prefersReduced ? _pointerNdc.x * THREE.MathUtils.lerp(0.62, 0.92, diveMix) : 0) +
      Math.sin(diveMix * Math.PI) * 0.22;
    const camTargetY =
      0.15 * (1 - diveMix) +
      (hasPointer && !prefersReduced ? _pointerNdc.y * THREE.MathUtils.lerp(0.36, 0.56, diveMix) : 0);
    const camTargetZ = THREE.MathUtils.lerp(entryZ, insideZ, diveMix) - heartBeat * 0.14;

    camera.position.x = THREE.MathUtils.damp(camera.position.x, camTargetX, 3.6, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, camTargetY, 3.6, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, camTargetZ, 4.0, delta);

    // Dynamic perspective FOV expansion while travelling inside the orb for peripheral speed & depth
    const targetFov = baseFov + (prefersReduced ? 0 : diveMix * 16.0 + heartBeat * 0.65);
    if (Math.abs(camera.fov - targetFov) > 0.02) {
      camera.fov = THREE.MathUtils.damp(camera.fov, targetFov, 4.5, delta);
      camera.updateProjectionMatrix();
    }

    // Look ahead cleanly into the orb interior (never crosses 0 so view direction never flips)
    _lookTarget.set(
      orbGroup.position.x * 0.15 * (1 - diveMix) + camTargetX * 0.25 * diveMix,
      orbGroup.position.y * 0.15 * (1 - diveMix) + camTargetY * 0.2 * diveMix,
      THREE.MathUtils.lerp(orbGroup.position.z, camera.position.z - 4.5, diveMix)
    );
    camera.lookAt(_lookTarget);
    if (!prefersReduced && diveMix > 0.01) {
      camera.rotation.z += Math.sin(diveMix * Math.PI) * 0.045;
    }

    const targetScale =
      (isDesktop ? 1.05 : isTablet ? 0.92 : 0.8) *
      (1 + diveMix * 0.16) *
      (0.92 + currentHeroMix * 0.08) *
      (1 + heartBeat * 0.068);
    const curScale = THREE.MathUtils.damp(orbGroup.scale.x, targetScale, 12.0, delta);
    orbGroup.scale.setScalar(curScale);

    // Drag-to-orbit inertia + smooth pointer parallax rotation + continuous orbital spin
    if (!isDragging && !prefersReduced) {
      dragYawOffset += dragVelYaw;
      dragPitchOffset = THREE.MathUtils.clamp(dragPitchOffset + dragVelPitch, -0.75, 0.75);
      const dragDamp = Math.exp(-3.4 * delta);
      dragVelYaw *= dragDamp;
      dragVelPitch *= dragDamp;
      dragPitchOffset = THREE.MathUtils.damp(dragPitchOffset, 0, 1.1, delta);
    }

    const pointerTiltX = hasPointer && !prefersReduced ? _pointerNdc.y * 0.24 : 0;
    const pointerTiltY = hasPointer && !prefersReduced ? _pointerNdc.x * 0.32 : 0;

    smoothTiltY = THREE.MathUtils.damp(smoothTiltY, pointerTiltY, 3.2, delta);
    orbGroup.rotation.y = t * 0.13 + smoothTiltY + dragYawOffset + smoothScrollProgress * 1.15;
    orbGroup.rotation.x = THREE.MathUtils.damp(
      orbGroup.rotation.x,
      0.12 - pointerTiltX + dragPitchOffset,
      3.4,
      delta
    );

    particlePoints.rotation.y = -t * 0.075;
    particlePoints.rotation.z = Math.sin(t * 0.22) * 0.08;
    particlePoints.scale.setScalar(1 + heartBeat * 0.055);

    deepDustPoints.rotation.y = t * 0.025 + smoothTiltY * 0.25;
    deepDustPoints.position.y = -smoothScrollProgress * 0.9;
    deepDustPoints.position.z = diveMix * 4.4;

    // Adaptive Lighting & Heartbeat-Synced Rim Luminance (toned down in dark theme for sleeker contrast)
    hemiLight.intensity = THREE.MathUtils.lerp(0.72, 0.64, currentThemeMix);
    keyLight.intensity = THREE.MathUtils.lerp(1.9, 1.18, currentThemeMix) + heartBeat * THREE.MathUtils.lerp(0.18, 0.12, currentThemeMix);
    cobaltRimLight.intensity = THREE.MathUtils.lerp(12.0, 9.2, currentThemeMix) + heartBeat * THREE.MathUtils.lerp(3.8, 2.4, currentThemeMix);
    violetRimLight.intensity = THREE.MathUtils.lerp(15.0, 11.2, currentThemeMix) + heartBeat * THREE.MathUtils.lerp(4.6, 3.0, currentThemeMix);

    cobaltRimLight.position.x = -4.0 + Math.sin(t * 0.45) * 1.5;
    cobaltRimLight.position.y = 3.0 + Math.cos(t * 0.35) * 0.9;
    violetRimLight.position.x = 4.2 + Math.cos(t * 0.4) * 1.3;
    violetRimLight.position.y = -2.6 + Math.sin(t * 0.38) * 1.3;

    glassMat.metalness = THREE.MathUtils.lerp(0.1, 0.14, currentThemeMix);
    glassMat.roughness = THREE.MathUtils.lerp(0.08, 0.13, currentThemeMix);
    glassMat.clearcoat = THREE.MathUtils.lerp(0.62, 0.52, currentThemeMix);
    glassMat.clearcoatRoughness = THREE.MathUtils.lerp(0.06, 0.1, currentThemeMix);
    glassMat.iridescence = isLowPowerDevice ? 0 : THREE.MathUtils.lerp(0.32, 0.2, currentThemeMix);
    glassMat.envMapIntensity = THREE.MathUtils.lerp(0.92, 0.62, currentThemeMix);

    glassUniforms.uGlowStrength.value = THREE.MathUtils.lerp(0.24, 0.46, currentThemeMix);
    glassUniforms.uThemeMix.value = currentThemeMix;
    glassUniforms.uTime.value = t;

    particleMat.color.copy(LIGHT_PARTICLE_COLOR).lerp(DARK_PARTICLE_COLOR, currentThemeMix);
    particleMat.size = THREE.MathUtils.lerp(0.1, 0.135, currentThemeMix);
    particleMat.opacity = THREE.MathUtils.lerp(0.42, 0.38, currentThemeMix);
    particleMat.blending = currentThemeMix > 0.5 ? THREE.AdditiveBlending : THREE.NormalBlending;

    deepDustMat.color.copy(LIGHT_PARTICLE_COLOR).lerp(DARK_PARTICLE_COLOR, currentThemeMix);
    deepDustMat.opacity = THREE.MathUtils.lerp(0.28, 0.28, currentThemeMix);
    deepDustMat.blending = currentThemeMix > 0.5 ? THREE.AdditiveBlending : THREE.NormalBlending;

    const haloStrength = currentThemeMix * (0.19 + heartBeat * 0.055) * (1 - diveMix * 0.5);
    orbHaloSprite.visible = haloStrength > 0.005;
    if (orbHaloSprite.visible) {
      orbHaloMat.opacity = haloStrength;
      const haloScale = 6.4 + heartBeat * 0.45;
      orbHaloSprite.scale.set(haloScale, haloScale, 1);
    }

    // Raycast against shatter cluster sphere + throttled direct per-instance plaque picking
    let targetHover = 0;
    if (hasPointer && !prefersReduced) {
      _raycaster.setFromCamera(_pointerNdc, camera);
      _orbCenter.copy(orbGroup.position);
      _orbSphere.center.copy(_orbCenter);
      _orbSphere.radius = 2.68 * curScale;

      if (_raycaster.ray.intersectSphere(_orbSphere, _hitPoint)) {
        _invQuat.copy(orbGroup.quaternion).invert();
        _localHitDir.copy(_hitPoint).sub(_orbCenter).applyQuaternion(_invQuat).normalize();
        targetHover = 1;
      } else {
        _raycaster.ray.closestPointToPoint(_orbCenter, _closestPoint);
        const missDist = _closestPoint.distanceTo(_orbCenter) / Math.max(curScale, 0.2);
        if (missDist < 4.3) {
          _invQuat.copy(orbGroup.quaternion).invert();
          _localHitDir.copy(_closestPoint).sub(_orbCenter).applyQuaternion(_invQuat).normalize();
          targetHover = Math.exp(-Math.pow((missDist - 2.4) * 0.85, 2));
        }
      }

      if (isDragging) {
        hoveredBadgeIdx = -1;
      } else if (elapsed - lastBadgeRaycastAt > 0.032) {
        lastBadgeRaycastAt = elapsed;
        const badgeHits = _raycaster.intersectObject(badgeMesh, false);
        hoveredBadgeIdx =
          badgeHits.length > 0 && typeof badgeHits[0].instanceId === 'number'
            ? badgeHits[0].instanceId
            : -1;
      }
    } else {
      hoveredBadgeIdx = -1;
    }

    pointerHoverStrength = THREE.MathUtils.damp(pointerHoverStrength, targetHover, 6.5, delta);
    _smoothHitDir.lerp(_localHitDir, 1 - Math.exp(-9.0 * delta)).normalize();

    if (pulseAge < 8) {
      pulseAge += delta;
    }

    // Update all 147 tech-icon plaques with propagating heartbeat waves & upright radial framing
    const simDelta = Math.min(delta, 0.032);
    const lubFront = -1.25 + ((beatPhase - 0.08 + 1) % 1) * 3.1;
    const dubFront = -1.25 + ((beatPhase - 0.24 + 1) % 1) * 2.95;

    _baseColor.copy(LIGHT_BASE_BLUE).lerp(DARK_BASE_BLUE, currentThemeMix);
    _blueBright.copy(LIGHT_AZURE_BRIGHT).lerp(DARK_SILVER_MID, currentThemeMix);
    _activeColorB.copy(LIGHT_VIOLET_DEEP).lerp(DARK_VIOLET_DEEP, currentThemeMix);
    _violetBright.copy(LIGHT_VIOLET_BRIGHT).lerp(DARK_VIOLET_BRIGHT, currentThemeMix);
    _amethystGlow.copy(LIGHT_AMETHYST_GLOW).lerp(DARK_AMETHYST_GLOW, currentThemeMix);
    const ambientActivityBoost = THREE.MathUtils.lerp(0.54, 0.45, currentThemeMix);

    // Transform camera into orb-local space once per frame so nearby plaques part smoothly around the lens
    _invQuat.copy(orbGroup.quaternion).invert();
    _camLocalPos
      .copy(camera.position)
      .sub(orbGroup.position)
      .applyQuaternion(_invQuat)
      .divideScalar(Math.max(curScale, 0.2));

    for (let i = 0; i < totalBadges; i++) {
      const badge = badges[i];

      const waveCoord = badge.ny * 0.85 + badge.nx * 0.36 + badge.nz * 0.38;
      const lubWave = prefersReduced ? 0 : Math.exp(-Math.pow((waveCoord - lubFront) * 2.35, 2)) * 0.58;
      const dubWave = prefersReduced ? 0 : Math.exp(-Math.pow((waveCoord - dubFront) * 2.15, 2)) * 1.0;
      const beatWave = Math.min(lubWave + dubWave, 1.15);

      const waveA = Math.sin(badge.ny * 4.0 - t * 3.0 + Math.atan2(badge.nz, badge.nx) * 2.0);
      const waveB = Math.cos(badge.nx * 2.8 + badge.nz * 2.4 - t * 1.6);
      const ambientWave = THREE.MathUtils.clamp((waveA * 0.6 + waveB * 0.4) * 0.5 + 0.5, 0, 1);

      const dotCursor = badge.nx * _smoothHitDir.x + badge.ny * _smoothHitDir.y + badge.nz * _smoothHitDir.z;
      const directFocus = i === hoveredBadgeIdx ? 1.0 : 0.0;
      const hoverFactor = Math.max(
        pointerHoverStrength * THREE.MathUtils.smoothstep(dotCursor, 0.36, 0.96),
        directFocus * 0.96
      );

      const dotPulse = badge.nx * _pulseOrigin.x + badge.ny * _pulseOrigin.y + badge.nz * _pulseOrigin.z;
      const pulseAngle = Math.acos(THREE.MathUtils.clamp(dotPulse, -1, 1));
      const waveFront = pulseAge * 4.5;
      const pulseFactor =
        pulseAge < 3.5
          ? Math.exp(-Math.pow((pulseAngle - waveFront) * 2.3, 2)) * Math.exp(-pulseAge * 1.15)
          : 0;

      const activity = THREE.MathUtils.clamp(
        hoverFactor * 1.18 +
          directFocus * 0.28 +
          pulseFactor * 0.98 +
          beatWave * 0.82 +
          heartBeat * 0.28 +
          Math.pow(ambientWave, 1.85) * ambientActivityBoost,
        0,
        1.35
      );

      const targetDisp =
        heartBeat * 0.14 +
        beatWave * 0.24 +
        (ambientWave - 0.5) * 0.11 +
        Math.sin(t * 1.2 + badge.phase) * 0.035 +
        hoverFactor * 0.54 +
        directFocus * 0.24 +
        pulseFactor * 0.46;

      if (!prefersReduced) {
        const accel = (targetDisp - badge.springDisp) * 48.0 - badge.velDisp * 6.8;
        badge.velDisp += accel * simDelta;
        badge.springDisp = THREE.MathUtils.clamp(badge.springDisp + badge.velDisp * simDelta, -0.3, 0.95);
      } else {
        badge.springDisp = targetDisp;
      }

      const targetBadgeScale =
        1.0 +
        heartBeat * 0.11 +
        beatWave * 0.24 +
        (ambientWave - 0.35) * 0.14 +
        hoverFactor * 0.42 +
        directFocus * 0.16 +
        pulseFactor * 0.36;
      badge.scaleValue = THREE.MathUtils.damp(badge.scaleValue, targetBadgeScale, 11.5, delta);
      badge.glowValue = THREE.MathUtils.damp(
        badge.glowValue,
        hoverFactor * 1.2 +
          directFocus * 0.45 +
          pulseFactor * 1.0 +
          beatWave * 0.78 +
          heartBeat * 0.28 +
          Math.pow(ambientWave, 2.1) * 0.32,
        10.5,
        delta
      );

      const swirl = prefersReduced
        ? 0
        : badge.isSatellite
          ? t * 0.085 * (badge.layerSeed > 0.5 ? 1 : -1) + Math.sin(t * 0.5 + badge.phase) * 0.14
          : Math.sin(t * 0.65 + badge.phase) * 0.055;
      const cosS = Math.cos(swirl);
      const sinS = Math.sin(swirl);
      const sx = badge.nx * cosS - badge.nz * sinS;
      const sz = badge.nx * sinS + badge.nz * cosS;

      const radialPos = badge.baseOrbitRadius + badge.springDisp;
      let posX = sx * radialPos;
      let posY = badge.ny * radialPos;
      let posZ = sz * radialPos;

      // Gently part & soften plaques passing immediately through the camera lens during scroll travel
      let lensScaleMul = 1.0;
      if (diveMix > 0.04) {
        const dx = posX - _camLocalPos.x;
        const dy = posY - _camLocalPos.y;
        const dz = posZ - _camLocalPos.z;
        const distSq = dx * dx + dy * dy + dz * dz;
        const corridorRadius = 1.48;
        if (distSq < corridorRadius * corridorRadius) {
          const dist = Math.sqrt(Math.max(distSq, 0.0001));
          const push = (corridorRadius - dist) * 0.78 * diveMix;
          const invDist = 1 / dist;
          posX += dx * invDist * push;
          posY += dy * invDist * push;
          posZ += dz * invDist * push;
          lensScaleMul = THREE.MathUtils.lerp(1.0, THREE.MathUtils.smoothstep(dist, 0.36, 1.12), diveMix);
        }
      }

      // Build upright tangent basis with +Z pointing radially outward so every brand mark stays readable
      _radialDir.set(sx, badge.ny, sz).normalize();
      const upRef = Math.abs(_radialDir.y) > 0.96 ? _altUpVec : _upRefVec;
      _basisRight.crossVectors(upRef, _radialDir).normalize();
      _basisUp.crossVectors(_radialDir, _basisRight).normalize();
      _basisMat.makeBasis(_basisRight, _basisUp, _radialDir);
      _radialQuat.setFromRotationMatrix(_basisMat);

      const activeTiltBoost = prefersReduced
        ? 0
        : hoverFactor * 0.22 + pulseFactor * 0.25 + beatWave * 0.14;
      _badgeEuler.set(
        badge.tiltX + (prefersReduced ? 0 : Math.sin(t * 0.85 + badge.phase) * badge.rockX + activeTiltBoost),
        badge.tiltY + (prefersReduced ? 0 : Math.cos(t * 0.75 + badge.phase) * badge.rockY),
        badge.tiltZ + (prefersReduced ? 0 : Math.sin(t * 0.65 + badge.phase) * badge.rockZ)
      );
      _badgeQuat.setFromEuler(_badgeEuler);

      _dummy.position.set(posX, posY, posZ);
      _dummy.quaternion.copy(_radialQuat).multiply(_badgeQuat);

      const s = badge.baseSize * badge.scaleValue * lensScaleMul;
      _dummy.scale.setScalar(s);
      _dummy.updateMatrix();
      badgeMesh.setMatrixAt(i, _dummy.matrix);

      // Subtle brand tint harmonized with GVX Azure/Silver -> Royal Violet -> Amethyst waves
      const bandRaw =
        0.5 +
        0.34 * sx +
        0.26 * badge.ny +
        0.22 * Math.sin(t * 0.65 + badge.nx * 2.1 - badge.ny * 1.7) +
        (badge.colorSeed - 0.5) * 0.24;
      const violetBand = THREE.MathUtils.smoothstep(bandRaw, 0.22, 0.72);
      const shadeTone = THREE.MathUtils.clamp(ambientWave * 0.55 + badge.colorSeed * 0.45, 0, 1);

      _finalColor.copy(_baseColor).lerp(_blueBright, shadeTone * 0.74);
      _activeColorA.copy(_activeColorB).lerp(_violetBright, shadeTone * 0.82);
      _finalColor.lerp(_activeColorA, violetBand);
      _brandTint.set(TECH_BRANDS[badge.brandIndex].brandColor);
      _finalColor.lerp(_brandTint, 0.35);

      if (activity > 0.02) {
        const neonMix = Math.min(activity * 0.9, 1.0);
        const targetHighlight = violetBand > 0.35 ? _amethystGlow : _blueBright;
        _finalColor.lerp(targetHighlight, neonMix * (0.4 + hoverFactor * 0.42));
      }

      badgeMesh.setColorAt(i, _finalColor);
      const satelliteVisibilityBoost = badge.isSatellite ? 0.28 * currentThemeMix : 0;
      glowAttr.setX(
        i,
        (badge.glowValue + satelliteVisibilityBoost) * (0.5 + currentHeroMix * 0.5)
      );
    }

    badgeMesh.instanceMatrix.needsUpdate = true;
    glowAttr.needsUpdate = true;
    if (badgeMesh.instanceColor) badgeMesh.instanceColor.needsUpdate = true;
  }

  let isTabHidden = typeof document !== 'undefined' ? document.hidden : false;

  const scheduleNextFrame = () => {
    if (disposed || isTabHidden) return;
    if (prefersReduced && Math.abs(currentThemeMix - targetThemeMix) < 0.005) {
      return;
    }
    if (isSoftwareGl) {
      afterDraw(renderer, tick, registerTimer);
    } else {
      frameId = requestAnimationFrame(tick);
    }
  };

  function tick() {
    if (disposed || isTabHidden) return;
    timer.update();
    const rawDelta = Math.min(timer.getDelta(), 0.05);
    smoothDelta = THREE.MathUtils.lerp(smoothDelta, rawDelta, 0.25);
    smoothElapsed += smoothDelta;

    updateReactiveOrb(smoothElapsed, smoothDelta);
    renderer.render(scene, camera);

    scheduleNextFrame();
  }

  const onVisibilityChange = () => {
    isTabHidden = document.hidden;
    if (isTabHidden) {
      cancelAnimationFrame(frameId);
      clearTimeout(timerId);
    } else if (!disposed) {
      timer.reset();
      scheduleNextFrame();
    }
  };
  const onPageHide = () => {
    isTabHidden = true;
    cancelAnimationFrame(frameId);
    clearTimeout(timerId);
  };
  const onPageShow = () => {
    isTabHidden = typeof document !== 'undefined' ? document.hidden : false;
    if (!isTabHidden && !disposed) {
      timer.reset();
      scheduleNextFrame();
    }
  };
  document.addEventListener('visibilitychange', onVisibilityChange);
  window.addEventListener('pagehide', onPageHide);
  window.addEventListener('pageshow', onPageShow);

  updateReactiveOrb(0, 0.016);
  tick();

  return {
    setTheme: (theme: ThemeMode) => {
      targetThemeMix = theme === 'dark' ? 1 : 0;
      if (prefersReduced) {
        currentThemeMix = targetThemeMix;
        updateReactiveOrb(0, 0.016);
        renderer.render(scene, camera);
      } else {
        triggerSpherePulse();
      }
    },
    setFocusMode: (isHero: boolean) => {
      targetHeroMix = isHero ? 1 : 0;
    },
    triggerPulse: () => {
      triggerSpherePulse();
    },
    dispose: () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(timerId);
      if (deferredSetupId) {
        const cancelIdle =
          usingIdleCallback &&
          typeof window !== 'undefined' &&
          typeof window.cancelIdleCallback === 'function'
            ? window.cancelIdleCallback.bind(window)
            : null;
        if (cancelIdle) {
          cancelIdle(deferredSetupId);
        } else {
          clearTimeout(deferredSetupId);
        }
        deferredSetupId = 0;
      }
      resizeObserver.disconnect();
      timer.dispose();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pagehide', onPageHide);
      window.removeEventListener('pageshow', onPageShow);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateScrollBounds);
      document.removeEventListener('mouseleave', onPointerLeave);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      badgeGeo.dispose();
      badgeMesh.dispose();
      glassMat.dispose();
      techAtlasTex.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      deepDustGeo.dispose();
      deepDustMat.dispose();
      particleTex.dispose();
      orbHaloMat.dispose();
      orbHaloTex.dispose();
      envTex.dispose();
      if (deferredEnvTex && deferredEnvTex !== envTex) {
        deferredEnvTex.dispose();
      }
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    },
  };
}
