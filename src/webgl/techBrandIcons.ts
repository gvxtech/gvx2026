import * as THREE from 'three';

export interface TechBrandMeta {
  id: string;
  name: string;
  category: 'language' | 'frontend' | 'backend' | 'cloud-db' | 'devtools';
  brandColor: string;
  isMono?: boolean;
  draw: (ctx: CanvasRenderingContext2D) => void;
}

const ATLAS_COLS = 8;
const ATLAS_ROWS = 8;
const BASE_CELL_SIZE = 256;
const HIGH_RES_CELL_SIZE = 512;

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function drawHexagon(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, flatTop = false) {
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3 + (flatTop ? 0 : Math.PI / 6);
    const px = cx + Math.cos(a) * r;
    const py = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

function drawShield(ctx: CanvasRenderingContext2D, fillLeft: string, fillRight: string) {
  ctx.beginPath();
  ctx.moveTo(46, 36);
  ctx.lineTo(210, 36);
  ctx.lineTo(195, 192);
  ctx.lineTo(128, 224);
  ctx.lineTo(61, 192);
  ctx.closePath();
  ctx.fillStyle = fillLeft;
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(128, 50);
  ctx.lineTo(194, 50);
  ctx.lineTo(182, 181);
  ctx.lineTo(128, 207);
  ctx.closePath();
  ctx.fillStyle = fillRight;
  ctx.fill();
}

export const TECH_BRANDS: TechBrandMeta[] = [
  // ================= PROGRAMMING LANGUAGES (14) =================
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'language',
    brandColor: '#F7DF1E',
    draw: (ctx) => {
      drawRoundedRect(ctx, 32, 32, 192, 192, 24);
      const grad = ctx.createLinearGradient(32, 32, 224, 224);
      grad.addColorStop(0, '#FCE74C');
      grad.addColorStop(0.55, '#F7DF1E');
      grad.addColorStop(1, '#E0B90B');
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.42)';
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.fillStyle = '#111827';
      ctx.font = '900 94px "DM Sans", Arial, sans-serif';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'bottom';
      ctx.fillText('JS', 208, 208);
    },
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'language',
    brandColor: '#3178C6',
    draw: (ctx) => {
      drawRoundedRect(ctx, 32, 32, 192, 192, 24);
      const grad = ctx.createLinearGradient(32, 32, 224, 224);
      grad.addColorStop(0, '#4A90E2');
      grad.addColorStop(0.55, '#3178C6');
      grad.addColorStop(1, '#1E5494');
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = 'rgba(191, 219, 254, 0.45)';
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 90px "DM Sans", Arial, sans-serif';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'bottom';
      ctx.fillText('TS', 208, 208);
    },
  },
  {
    id: 'python',
    name: 'Python',
    category: 'language',
    brandColor: '#3776AB',
    draw: (ctx) => {
      // Official dual interlocking snakes
      ctx.save();
      ctx.translate(18, 18);
      ctx.scale(0.86, 0.86);
      const blue = new Path2D(
        'M127 28c-48 0-45 21-45 21l0 22h46v7H64s-31-3.5-31 45c0 48.5 27 47 27 47h16v-22.5s-.9-27 26.5-27h45.5s25.5.4 25.5-24.6V54s3.8-26-46.5-26zm-25.5 15a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17z'
      );
      const yellow = new Path2D(
        'M129 228c48 0 45-21 45-21l0-22h-46v-7h64s31 3.5 31-45c0-48.5-27-47-27-47h-16v22.5s.9 27-26.5 27h-45.5s-25.5-.4-25.5 24.6V202s-3.8 26 46.5 26zm25.5-15a8.5 8.5 0 1 1 0-17 8.5 8.5 0 0 1 0 17z'
      );
      ctx.fillStyle = '#3776AB';
      ctx.fill(blue);
      ctx.fillStyle = '#FFD43B';
      ctx.fill(yellow);
      ctx.restore();
    },
  },
  {
    id: 'java',
    name: 'Java',
    category: 'language',
    brandColor: '#ED8B00',
    draw: (ctx) => {
      // Steaming cup + saucer with dimensional shading
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      const steamGrad = ctx.createLinearGradient(110, 36, 160, 115);
      steamGrad.addColorStop(0, '#FB923C');
      steamGrad.addColorStop(1, '#EA580C');
      ctx.strokeStyle = steamGrad;
      ctx.lineWidth = 11;
      ctx.beginPath();
      ctx.moveTo(116, 40);
      ctx.bezierCurveTo(148, 66, 94, 88, 126, 114);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(146, 52);
      ctx.bezierCurveTo(170, 74, 128, 92, 148, 110);
      ctx.stroke();

      // Cup body
      const cupGrad = ctx.createLinearGradient(72, 124, 168, 180);
      cupGrad.addColorStop(0, '#73A2C4');
      cupGrad.addColorStop(0.55, '#5382A1');
      cupGrad.addColorStop(1, '#345873');
      ctx.fillStyle = cupGrad;
      drawRoundedRect(ctx, 72, 124, 96, 56, 20);
      ctx.fill();
      // Subtle rim highlight
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(86, 130);
      ctx.lineTo(154, 130);
      ctx.stroke();
      // Handle
      ctx.strokeStyle = '#5382A1';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(172, 150, 18, -Math.PI * 0.45, Math.PI * 0.45);
      ctx.stroke();
      // Saucer waves
      ctx.strokeStyle = '#5382A1';
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.ellipse(120, 196, 62, 11, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#E76F00';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.ellipse(120, 214, 46, 7, 0, 0.15, Math.PI - 0.15);
      ctx.stroke();
    },
  },
  {
    id: 'c',
    name: 'C',
    category: 'language',
    brandColor: '#00599C',
    draw: (ctx) => {
      drawHexagon(ctx, 128, 128, 96);
      ctx.fillStyle = '#00599C';
      ctx.fill();
      ctx.save();
      drawHexagon(ctx, 128, 128, 96);
      ctx.clip();
      ctx.fillStyle = '#004482';
      ctx.beginPath();
      ctx.moveTo(30, 178);
      ctx.lineTo(226, 78);
      ctx.lineTo(226, 236);
      ctx.lineTo(30, 236);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 28;
      ctx.lineCap = 'butt';
      ctx.beginPath();
      ctx.arc(128, 128, 44, 0.55, Math.PI * 2 - 0.55);
      ctx.stroke();
    },
  },
  {
    id: 'cpp',
    name: 'C++',
    category: 'language',
    brandColor: '#00599C',
    draw: (ctx) => {
      drawHexagon(ctx, 128, 128, 96);
      ctx.fillStyle = '#00599C';
      ctx.fill();
      ctx.save();
      drawHexagon(ctx, 128, 128, 96);
      ctx.clip();
      ctx.fillStyle = '#004482';
      ctx.beginPath();
      ctx.moveTo(30, 178);
      ctx.lineTo(226, 78);
      ctx.lineTo(226, 236);
      ctx.lineTo(30, 236);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 24;
      ctx.beginPath();
      ctx.arc(112, 128, 38, 0.58, Math.PI * 2 - 0.58);
      ctx.stroke();

      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(154, 124, 24, 8);
      ctx.fillRect(162, 116, 8, 24);
      ctx.fillRect(184, 124, 24, 8);
      ctx.fillRect(192, 116, 8, 24);
    },
  },
  {
    id: 'csharp',
    name: 'C#',
    category: 'language',
    brandColor: '#68217A',
    draw: (ctx) => {
      drawHexagon(ctx, 128, 128, 96);
      ctx.fillStyle = '#9B4F96';
      ctx.fill();
      ctx.save();
      drawHexagon(ctx, 128, 128, 96);
      ctx.clip();
      ctx.fillStyle = '#68217A';
      ctx.beginPath();
      ctx.moveTo(30, 178);
      ctx.lineTo(226, 78);
      ctx.lineTo(226, 236);
      ctx.lineTo(30, 236);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 24;
      ctx.beginPath();
      ctx.arc(110, 128, 38, 0.58, Math.PI * 2 - 0.58);
      ctx.stroke();

      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(160, 110, 6, 36);
      ctx.fillRect(178, 110, 6, 36);
      ctx.fillRect(152, 119, 40, 6);
      ctx.fillRect(152, 132, 40, 6);
    },
  },
  {
    id: 'php',
    name: 'PHP',
    category: 'language',
    brandColor: '#777BB4',
    draw: (ctx) => {
      ctx.beginPath();
      ctx.ellipse(128, 128, 102, 56, 0, 0, Math.PI * 2);
      const grad = ctx.createRadialGradient(112, 104, 12, 128, 128, 105);
      grad.addColorStop(0, '#969AD3');
      grad.addColorStop(0.6, '#777BB4');
      grad.addColorStop(1, '#4F5388');
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = '#CBD0F0';
      ctx.lineWidth = 6;
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'italic 900 72px "DM Sans", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('php', 126, 132);
    },
  },
  {
    id: 'ruby',
    name: 'Ruby',
    category: 'language',
    brandColor: '#CC342D',
    draw: (ctx) => {
      // Faceted Ruby gem
      ctx.beginPath();
      ctx.moveTo(64, 48);
      ctx.lineTo(192, 48);
      ctx.lineTo(222, 98);
      ctx.lineTo(128, 212);
      ctx.lineTo(34, 98);
      ctx.closePath();
      const grad = ctx.createLinearGradient(44, 48, 200, 210);
      grad.addColorStop(0, '#F87171');
      grad.addColorStop(0.45, '#DC2626');
      grad.addColorStop(1, '#991B1B');
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.strokeStyle = 'rgba(255,255,255,0.65)';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(34, 98);
      ctx.lineTo(222, 98);
      ctx.moveTo(64, 48);
      ctx.lineTo(88, 98);
      ctx.lineTo(128, 212);
      ctx.moveTo(192, 48);
      ctx.lineTo(168, 98);
      ctx.lineTo(128, 212);
      ctx.moveTo(88, 98);
      ctx.lineTo(128, 48);
      ctx.lineTo(168, 98);
      ctx.stroke();
    },
  },
  {
    id: 'go',
    name: 'Go',
    category: 'language',
    brandColor: '#00ADD8',
    draw: (ctx) => {
      const grad = ctx.createLinearGradient(20, 82, 224, 178);
      grad.addColorStop(0, '#38D9F5');
      grad.addColorStop(0.5, '#00ADD8');
      grad.addColorStop(1, '#0284A8');
      ctx.fillStyle = grad;
      drawRoundedRect(ctx, 28, 94, 44, 10, 5);
      ctx.fill();
      drawRoundedRect(ctx, 18, 114, 48, 10, 5);
      ctx.fill();
      drawRoundedRect(ctx, 34, 134, 38, 10, 5);
      ctx.fill();

      ctx.font = 'italic 900 94px "DM Sans", Arial, sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('GO', 76, 132);
    },
  },
  {
    id: 'swift',
    name: 'Swift',
    category: 'language',
    brandColor: '#F05138',
    draw: (ctx) => {
      drawRoundedRect(ctx, 28, 28, 200, 200, 44);
      const grad = ctx.createLinearGradient(28, 28, 228, 228);
      grad.addColorStop(0, '#FA8B3B');
      grad.addColorStop(1, '#EC3A28');
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.moveTo(156, 64);
      ctx.quadraticCurveTo(196, 114, 174, 160);
      ctx.quadraticCurveTo(192, 176, 198, 190);
      ctx.quadraticCurveTo(164, 176, 144, 178);
      ctx.quadraticCurveTo(96, 184, 58, 144);
      ctx.quadraticCurveTo(96, 152, 120, 140);
      ctx.quadraticCurveTo(86, 112, 74, 80);
      ctx.quadraticCurveTo(106, 102, 130, 112);
      ctx.quadraticCurveTo(108, 86, 98, 66);
      ctx.quadraticCurveTo(132, 90, 150, 108);
      ctx.quadraticCurveTo(160, 88, 156, 64);
      ctx.closePath();
      ctx.fill();
    },
  },
  {
    id: 'kotlin',
    name: 'Kotlin',
    category: 'language',
    brandColor: '#7F52FF',
    draw: (ctx) => {
      const grad = ctx.createLinearGradient(44, 212, 212, 44);
      grad.addColorStop(0, '#7F52FF');
      grad.addColorStop(0.55, '#C711E1');
      grad.addColorStop(1, '#E44857');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(44, 44);
      ctx.lineTo(212, 44);
      ctx.lineTo(128, 128);
      ctx.lineTo(212, 212);
      ctx.lineTo(44, 212);
      ctx.closePath();
      ctx.fill();
    },
  },
  {
    id: 'dart',
    name: 'Dart',
    category: 'language',
    brandColor: '#0175C2',
    draw: (ctx) => {
      // Origami folded dart
      ctx.fillStyle = '#00C4B3';
      ctx.beginPath();
      ctx.moveTo(74, 74);
      ctx.lineTo(156, 42);
      ctx.lineTo(212, 98);
      ctx.lineTo(212, 176);
      ctx.lineTo(74, 74);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#0175C2';
      ctx.beginPath();
      ctx.moveTo(74, 74);
      ctx.lineTo(42, 154);
      ctx.lineTo(98, 210);
      ctx.lineTo(182, 210);
      ctx.lineTo(212, 176);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#29B6F6';
      ctx.beginPath();
      ctx.moveTo(74, 74);
      ctx.lineTo(154, 74);
      ctx.lineTo(212, 176);
      ctx.lineTo(128, 176);
      ctx.closePath();
      ctx.fill();
    },
  },
  {
    id: 'rust',
    name: 'Rust',
    category: 'language',
    brandColor: '#F97316',
    isMono: true,
    draw: (ctx) => {
      // Toothed cog ring + bold R
      ctx.fillStyle = '#0F172A';
      ctx.strokeStyle = '#0F172A';
      const teeth = 20;
      ctx.beginPath();
      for (let i = 0; i < teeth * 2; i++) {
        const r = i % 2 === 0 ? 96 : 80;
        const a = (i / (teeth * 2)) * Math.PI * 2;
        const px = 128 + Math.cos(a) * r;
        const py = 128 + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();

      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(128, 128, 62, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalCompositeOperation = 'source-over';

      ctx.fillStyle = '#0F172A';
      ctx.font = '900 106px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('R', 128, 134);
    },
  },

  // ================= FRONTEND TECHNOLOGIES (9) =================
  {
    id: 'react',
    name: 'React',
    category: 'frontend',
    brandColor: '#61DAFB',
    draw: (ctx) => {
      ctx.strokeStyle = '#0299D5';
      ctx.lineWidth = 14;
      for (let i = 0; i < 3; i++) {
        ctx.save();
        ctx.translate(128, 128);
        ctx.rotate((i * Math.PI) / 3);
        ctx.beginPath();
        ctx.ellipse(0, 0, 96, 37, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      ctx.fillStyle = '#0299D5';
      ctx.beginPath();
      ctx.arc(128, 128, 21, 0, Math.PI * 2);
      ctx.fill();
    },
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'frontend',
    brandColor: '#FFFFFF',
    isMono: true,
    draw: (ctx) => {
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.arc(128, 128, 86, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#0F172A';
      ctx.fillRect(88, 80, 18, 96);
      ctx.fillRect(152, 80, 18, 66);
      ctx.beginPath();
      ctx.moveTo(88, 80);
      ctx.lineTo(106, 80);
      ctx.lineTo(182, 192);
      ctx.lineTo(164, 192);
      ctx.closePath();
      ctx.fill();
    },
  },
  {
    id: 'vuejs',
    name: 'Vue.js',
    category: 'frontend',
    brandColor: '#41B883',
    draw: (ctx) => {
      ctx.fillStyle = '#41B883';
      ctx.beginPath();
      ctx.moveTo(28, 46);
      ctx.lineTo(94, 46);
      ctx.lineTo(128, 106);
      ctx.lineTo(162, 46);
      ctx.lineTo(228, 46);
      ctx.lineTo(128, 218);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#35495E';
      ctx.beginPath();
      ctx.moveTo(68, 46);
      ctx.lineTo(104, 46);
      ctx.lineTo(128, 88);
      ctx.lineTo(152, 46);
      ctx.lineTo(188, 46);
      ctx.lineTo(128, 152);
      ctx.closePath();
      ctx.fill();
    },
  },
  {
    id: 'angular',
    name: 'Angular',
    category: 'frontend',
    brandColor: '#DD0031',
    draw: (ctx) => {
      drawShield(ctx, '#DD0031', '#C3002F');
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.moveTo(128, 66);
      ctx.lineTo(74, 182);
      ctx.lineTo(96, 182);
      ctx.lineTo(108, 156);
      ctx.lineTo(148, 156);
      ctx.lineTo(160, 182);
      ctx.lineTo(182, 182);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#DD0031';
      ctx.beginPath();
      ctx.moveTo(128, 98);
      ctx.lineTo(114, 138);
      ctx.lineTo(142, 138);
      ctx.closePath();
      ctx.fill();
    },
  },
  {
    id: 'svelte',
    name: 'Svelte',
    category: 'frontend',
    brandColor: '#FF3E00',
    draw: (ctx) => {
      ctx.fillStyle = '#FF3E00';
      ctx.save();
      ctx.translate(128, 128);
      ctx.rotate(-0.42);
      drawRoundedRect(ctx, -56, -84, 112, 168, 56);
      ctx.fill();
      ctx.restore();

      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 18;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(160, 74);
      ctx.bezierCurveTo(108, 52, 66, 94, 114, 124);
      ctx.bezierCurveTo(176, 156, 134, 206, 86, 178);
      ctx.stroke();
    },
  },
  {
    id: 'html5',
    name: 'HTML5',
    category: 'frontend',
    brandColor: '#E34F26',
    draw: (ctx) => {
      drawShield(ctx, '#E34F26', '#EF652A');
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 106px "DM Sans", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('5', 128, 138);
    },
  },
  {
    id: 'css3',
    name: 'CSS3',
    category: 'frontend',
    brandColor: '#1572B6',
    draw: (ctx) => {
      drawShield(ctx, '#1572B6', '#33A9DC');
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 106px "DM Sans", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('3', 128, 138);
    },
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'frontend',
    brandColor: '#06B6D4',
    draw: (ctx) => {
      const grad = ctx.createLinearGradient(20, 64, 236, 194);
      grad.addColorStop(0, '#0EA5E9');
      grad.addColorStop(1, '#0284C7');
      ctx.fillStyle = grad;
      ctx.save();
      ctx.translate(20, 63);
      ctx.scale(216 / 54, 216 / 54);
      const wave = new Path2D(
        'M27 0c-7.2 0-11.7 3.6-13.5 10.8 2.7-3.6 5.85-4.95 9.45-4.05 2.054.513 3.522 2.004 5.147 3.653C30.744 13.09 33.808 16.2 40.5 16.2c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C36.756 3.11 33.692 0 27 0zM13.5 16.2C6.3 16.2 1.8 19.8 0 27c2.7-3.6 5.85-4.95 9.45-4.05 2.054.514 3.522 2.004 5.147 3.653C17.244 29.29 20.308 32.4 27 32.4c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C23.256 19.31 20.192 16.2 13.5 16.2z'
      );
      ctx.fill(wave);
      ctx.restore();
    },
  },
  {
    id: 'bootstrap',
    name: 'Bootstrap',
    category: 'frontend',
    brandColor: '#7952B3',
    draw: (ctx) => {
      ctx.fillStyle = '#7952B3';
      drawRoundedRect(ctx, 42, 36, 172, 184, 34);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(38, 128, 18, 0, Math.PI * 2);
      ctx.arc(218, 128, 18, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 118px "DM Sans", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('B', 130, 134);
    },
  },

  // ================= BACKEND TECHNOLOGIES (8) =================
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'backend',
    brandColor: '#5FA04E',
    draw: (ctx) => {
      drawHexagon(ctx, 128, 128, 94);
      const grad = ctx.createLinearGradient(44, 44, 212, 212);
      grad.addColorStop(0, '#78C264');
      grad.addColorStop(0.55, '#5FA04E');
      grad.addColorStop(1, '#3D7231');
      ctx.fillStyle = grad;
      ctx.fill();
      drawHexagon(ctx, 128, 128, 74);
      ctx.strokeStyle = 'rgba(255,255,255,0.28)';
      ctx.lineWidth = 4;
      ctx.stroke();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 58px "DM Sans", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('JS', 128, 132);
    },
  },
  {
    id: 'express',
    name: 'Express',
    category: 'backend',
    brandColor: '#94A3B8',
    isMono: true,
    draw: (ctx) => {
      ctx.fillStyle = '#0F172A';
      ctx.font = '600 98px "DM Sans", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('ex', 128, 132);
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(128, 128, 92, 0, Math.PI * 2);
      ctx.stroke();
    },
  },
  {
    id: 'django',
    name: 'Django',
    category: 'backend',
    brandColor: '#44B78B',
    draw: (ctx) => {
      drawRoundedRect(ctx, 32, 32, 192, 192, 28);
      const grad = ctx.createLinearGradient(32, 32, 224, 224);
      grad.addColorStop(0, '#124D36');
      grad.addColorStop(1, '#072217');
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = 'rgba(68, 183, 139, 0.48)';
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.fillStyle = '#52D4A0';
      ctx.font = '800 96px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('dj', 128, 130);
    },
  },
  {
    id: 'laravel',
    name: 'Laravel',
    category: 'backend',
    brandColor: '#FF2D20',
    draw: (ctx) => {
      ctx.strokeStyle = '#FF2D20';
      ctx.lineWidth = 13;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      // Signature isometric Laravel wireframe
      ctx.beginPath();
      ctx.moveTo(42, 66);
      ctx.lineTo(74, 48);
      ctx.lineTo(106, 66);
      ctx.lineTo(106, 152);
      ctx.lineTo(160, 122);
      ctx.lineTo(160, 84);
      ctx.lineTo(192, 66);
      ctx.lineTo(220, 82);
      ctx.lineTo(220, 126);
      ctx.lineTo(166, 156);
      ctx.lineTo(166, 196);
      ctx.lineTo(106, 224);
      ctx.lineTo(42, 188);
      ctx.closePath();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(42, 66);
      ctx.lineTo(74, 84);
      ctx.lineTo(74, 170);
      ctx.lineTo(106, 188);
      ctx.lineTo(166, 156);
      ctx.moveTo(74, 84);
      ctx.lineTo(106, 66);
      ctx.stroke();
    },
  },
  {
    id: 'flask',
    name: 'Flask',
    category: 'backend',
    brandColor: '#94A3B8',
    isMono: true,
    draw: (ctx) => {
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 12;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      // Tilted conical Erlenmeyer flask
      ctx.beginPath();
      ctx.moveTo(102, 44);
      ctx.lineTo(154, 44);
      ctx.moveTo(112, 44);
      ctx.lineTo(112, 98);
      ctx.lineTo(54, 198);
      ctx.quadraticCurveTo(46, 214, 66, 214);
      ctx.lineTo(190, 214);
      ctx.quadraticCurveTo(210, 214, 202, 198);
      ctx.lineTo(144, 98);
      ctx.lineTo(144, 44);
      ctx.stroke();

      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.moveTo(78, 166);
      ctx.quadraticCurveTo(128, 154, 178, 166);
      ctx.lineTo(194, 198);
      ctx.lineTo(62, 198);
      ctx.closePath();
      ctx.fill();
    },
  },
  {
    id: 'fastapi',
    name: 'FastAPI',
    category: 'backend',
    brandColor: '#009688',
    draw: (ctx) => {
      const grad = ctx.createRadialGradient(104, 96, 16, 128, 128, 96);
      grad.addColorStop(0, '#16B5A3');
      grad.addColorStop(0.65, '#009688');
      grad.addColorStop(1, '#006B60');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(128, 128, 92, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.moveTo(138, 62);
      ctx.lineTo(82, 138);
      ctx.lineTo(126, 138);
      ctx.lineTo(114, 196);
      ctx.lineTo(176, 118);
      ctx.lineTo(132, 118);
      ctx.closePath();
      ctx.fill();
    },
  },
  {
    id: 'springboot',
    name: 'Spring Boot',
    category: 'backend',
    brandColor: '#6DB33F',
    draw: (ctx) => {
      drawHexagon(ctx, 128, 128, 94);
      const grad = ctx.createLinearGradient(46, 46, 210, 210);
      grad.addColorStop(0, '#85CE54');
      grad.addColorStop(0.55, '#6DB33F');
      grad.addColorStop(1, '#4C8527');
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.34)';
      ctx.lineWidth = 4;
      ctx.stroke();

      // Power button / leaf emblem
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 14;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(128, 134, 40, -Math.PI * 0.25, Math.PI * 1.25);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(128, 76);
      ctx.lineTo(128, 126);
      ctx.stroke();
    },
  },
  {
    id: 'dotnet',
    name: '.NET',
    category: 'backend',
    brandColor: '#512BD4',
    draw: (ctx) => {
      drawRoundedRect(ctx, 28, 28, 200, 200, 34);
      const grad = ctx.createLinearGradient(28, 28, 228, 228);
      grad.addColorStop(0, '#724CF9');
      grad.addColorStop(0.55, '#512BD4');
      grad.addColorStop(1, '#361999');
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = 'rgba(221, 214, 254, 0.42)';
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 66px "DM Sans", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('.NET', 128, 132);
    },
  },

  // ================= DATABASE & CLOUD (11) =================
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'cloud-db',
    brandColor: '#47A248',
    draw: (ctx) => {
      // Two-tone green leaf
      ctx.beginPath();
      ctx.moveTo(128, 30);
      ctx.bezierCurveTo(180, 82, 184, 152, 128, 206);
      ctx.bezierCurveTo(72, 152, 76, 82, 128, 30);
      ctx.closePath();
      ctx.fillStyle = '#47A248';
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(128, 30);
      ctx.bezierCurveTo(180, 82, 184, 152, 128, 206);
      ctx.closePath();
      ctx.fillStyle = '#58B957';
      ctx.fill();

      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(128, 90);
      ctx.lineTo(128, 226);
      ctx.stroke();
    },
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'cloud-db',
    brandColor: '#00758F',
    draw: (ctx) => {
      // Stylized leaping dolphin silhouette
      ctx.strokeStyle = '#00758F';
      ctx.fillStyle = '#00758F';
      ctx.lineWidth = 12;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(46, 174);
      ctx.bezierCurveTo(56, 78, 146, 52, 198, 96);
      ctx.lineTo(216, 108);
      ctx.quadraticCurveTo(182, 114, 170, 106);
      ctx.bezierCurveTo(132, 86, 84, 112, 78, 170);
      ctx.closePath();
      ctx.fill();

      // Dorsal fin
      ctx.beginPath();
      ctx.moveTo(110, 74);
      ctx.lineTo(134, 44);
      ctx.lineTo(140, 78);
      ctx.closePath();
      ctx.fill();

      // Orange MySQL accent bar
      ctx.fillStyle = '#F29111';
      drawRoundedRect(ctx, 56, 186, 144, 20, 10);
      ctx.fill();
    },
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'cloud-db',
    brandColor: '#336791',
    draw: (ctx) => {
      // Stylized PostgreSQL elephant head + curved trunk
      ctx.fillStyle = '#336791';
      ctx.beginPath();
      ctx.ellipse(84, 108, 42, 54, -0.2, 0, Math.PI * 2);
      ctx.ellipse(172, 108, 42, 54, 0.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(128, 104, 46, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.ellipse(86, 108, 34, 46, -0.2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(170, 108, 34, 46, 0.2, 0, Math.PI * 2);
      ctx.stroke();

      // Trunk
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 14;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(128, 118);
      ctx.lineTo(128, 192);
      ctx.quadraticCurveTo(128, 214, 152, 206);
      ctx.stroke();

      // Eyes
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(110, 98, 6, 0, Math.PI * 2);
      ctx.arc(146, 98, 6, 0, Math.PI * 2);
      ctx.fill();
    },
  },
  {
    id: 'redis',
    name: 'Redis',
    category: 'cloud-db',
    brandColor: '#DC382D',
    draw: (ctx) => {
      const layers = [166, 134, 102];
      layers.forEach((cy, idx) => {
        ctx.beginPath();
        ctx.moveTo(128, cy - 38);
        ctx.lineTo(212, cy);
        ctx.lineTo(128, cy + 38);
        ctx.lineTo(44, cy);
        ctx.closePath();
        ctx.fillStyle = idx === 2 ? '#EF4444' : idx === 1 ? '#DC2626' : '#B91C1C';
        ctx.fill();
        ctx.strokeStyle = '#FCA5A5';
        ctx.lineWidth = 3;
        ctx.stroke();
      });
      // White star/circle highlights on top layer
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(128, 102, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(82, 96, 16, 12);
      ctx.fillRect(158, 96, 16, 12);
    },
  },
  {
    id: 'firebase',
    name: 'Firebase',
    category: 'cloud-db',
    brandColor: '#FFCA28',
    draw: (ctx) => {
      // Three-layered Firebase flame
      ctx.fillStyle = '#FFA000';
      ctx.beginPath();
      ctx.moveTo(64, 174);
      ctx.lineTo(86, 40);
      ctx.lineTo(126, 114);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#F57C00';
      ctx.beginPath();
      ctx.moveTo(64, 174);
      ctx.lineTo(154, 86);
      ctx.lineTo(128, 212);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#FFCA28';
      ctx.beginPath();
      ctx.moveTo(64, 174);
      ctx.lineTo(182, 62);
      ctx.lineTo(194, 174);
      ctx.lineTo(128, 214);
      ctx.closePath();
      ctx.fill();
    },
  },
  {
    id: 'supabase',
    name: 'Supabase',
    category: 'cloud-db',
    brandColor: '#3ECF8E',
    draw: (ctx) => {
      ctx.fillStyle = '#24B47E';
      ctx.beginPath();
      ctx.moveTo(146, 36);
      ctx.lineTo(64, 140);
      ctx.lineTo(132, 140);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#3ECF8E';
      ctx.beginPath();
      ctx.moveTo(112, 220);
      ctx.lineTo(196, 114);
      ctx.lineTo(126, 114);
      ctx.closePath();
      ctx.fill();
    },
  },
  {
    id: 'aws',
    name: 'AWS',
    category: 'cloud-db',
    brandColor: '#FF9900',
    draw: (ctx) => {
      drawRoundedRect(ctx, 28, 42, 200, 172, 28);
      const grad = ctx.createLinearGradient(28, 42, 228, 214);
      grad.addColorStop(0, '#334459');
      grad.addColorStop(1, '#1A2431');
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 153, 0, 0.35)';
      ctx.lineWidth = 4;
      ctx.stroke();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 66px "DM Sans", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('aws', 128, 108);

      // Orange smile + arrowhead
      ctx.strokeStyle = '#FF9900';
      ctx.lineWidth = 10;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(58, 152);
      ctx.quadraticCurveTo(128, 192, 194, 150);
      ctx.stroke();

      ctx.fillStyle = '#FF9900';
      ctx.beginPath();
      ctx.moveTo(176, 144);
      ctx.lineTo(202, 146);
      ctx.lineTo(194, 170);
      ctx.closePath();
      ctx.fill();
    },
  },
  {
    id: 'azure',
    name: 'Azure',
    category: 'cloud-db',
    brandColor: '#0078D4',
    draw: (ctx) => {
      ctx.fillStyle = '#0078D4';
      ctx.beginPath();
      ctx.moveTo(120, 44);
      ctx.lineTo(44, 196);
      ctx.lineTo(98, 196);
      ctx.lineTo(152, 86);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#38BDF8';
      ctx.beginPath();
      ctx.moveTo(126, 44);
      ctx.lineTo(212, 196);
      ctx.lineTo(106, 196);
      ctx.lineTo(148, 162);
      ctx.lineTo(164, 162);
      ctx.closePath();
      ctx.fill();
    },
  },
  {
    id: 'gcp',
    name: 'Google Cloud',
    category: 'cloud-db',
    brandColor: '#4285F4',
    draw: (ctx) => {
      ctx.lineCap = 'round';
      ctx.lineWidth = 26;
      // Red top-left cloud arc
      ctx.strokeStyle = '#EA4335';
      ctx.beginPath();
      ctx.arc(128, 120, 56, Math.PI * 0.95, Math.PI * 1.85);
      ctx.stroke();
      // Blue right cloud lobe
      ctx.strokeStyle = '#4285F4';
      ctx.beginPath();
      ctx.arc(166, 148, 38, -Math.PI * 0.35, Math.PI * 0.5);
      ctx.stroke();
      // Yellow left cloud lobe
      ctx.strokeStyle = '#FBBC05';
      ctx.beginPath();
      ctx.arc(82, 148, 36, Math.PI * 0.5, Math.PI * 1.35);
      ctx.stroke();
      // Green bottom bar
      ctx.strokeStyle = '#34A853';
      ctx.beginPath();
      ctx.moveTo(86, 184);
      ctx.lineTo(168, 184);
      ctx.stroke();
    },
  },
  {
    id: 'docker',
    name: 'Docker',
    category: 'cloud-db',
    brandColor: '#2496ED',
    draw: (ctx) => {
      const grad = ctx.createLinearGradient(40, 68, 224, 210);
      grad.addColorStop(0, '#3BB2FF');
      grad.addColorStop(0.5, '#2496ED');
      grad.addColorStop(1, '#126FB8');
      ctx.fillStyle = grad;
      // Container grid blocks
      const boxes: [number, number][] = [
        [68, 100],
        [98, 100],
        [128, 100],
        [98, 70],
        [128, 70],
        [158, 100],
      ];
      for (const [bx, by] of boxes) {
        drawRoundedRect(ctx, bx, by, 24, 24, 4);
        ctx.fill();
      }
      // Whale hull + tail
      ctx.beginPath();
      ctx.moveTo(40, 132);
      ctx.lineTo(192, 132);
      ctx.bezierCurveTo(202, 118, 220, 106, 224, 96);
      ctx.quadraticCurveTo(234, 116, 222, 134);
      ctx.quadraticCurveTo(240, 142, 232, 154);
      ctx.quadraticCurveTo(212, 152, 200, 148);
      ctx.bezierCurveTo(188, 196, 140, 212, 92, 208);
      ctx.bezierCurveTo(48, 204, 36, 168, 40, 132);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(84, 172, 6, 0, Math.PI * 2);
      ctx.fill();
    },
  },
  {
    id: 'kubernetes',
    name: 'Kubernetes',
    category: 'cloud-db',
    brandColor: '#326CE5',
    draw: (ctx) => {
      // Heptagon + 7-spoke helm wheel
      const grad = ctx.createLinearGradient(48, 36, 208, 220);
      grad.addColorStop(0, '#4F89FF');
      grad.addColorStop(0.55, '#326CE5');
      grad.addColorStop(1, '#1E4BB8');
      ctx.fillStyle = grad;
      ctx.beginPath();
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * Math.PI * 2 - Math.PI / 2;
        const px = 128 + Math.cos(a) * 96;
        const py = 128 + Math.sin(a) * 96;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(128, 128, 46, 0, Math.PI * 2);
      ctx.stroke();

      ctx.lineCap = 'round';
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * Math.PI * 2 - Math.PI / 2;
        ctx.beginPath();
        ctx.moveTo(128, 128);
        ctx.lineTo(128 + Math.cos(a) * 68, 128 + Math.sin(a) * 68);
        ctx.stroke();
      }
      ctx.fillStyle = '#326CE5';
      ctx.beginPath();
      ctx.arc(128, 128, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    },
  },

  // ================= DEVELOPMENT TOOLS (7) =================
  {
    id: 'git',
    name: 'Git',
    category: 'devtools',
    brandColor: '#F05032',
    draw: (ctx) => {
      ctx.save();
      ctx.translate(128, 128);
      ctx.rotate(Math.PI / 4);
      drawRoundedRect(ctx, -74, -74, 148, 148, 22);
      const grad = ctx.createLinearGradient(-74, -74, 74, 74);
      grad.addColorStop(0, '#FF6D52');
      grad.addColorStop(0.55, '#F05032');
      grad.addColorStop(1, '#C9381C');
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.35)';
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.restore();

      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 11;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(92, 68);
      ctx.lineTo(148, 124);
      ctx.moveTo(116, 92);
      ctx.lineTo(116, 172);
      ctx.stroke();

      ctx.fillStyle = '#FFFFFF';
      for (const [cx, cy] of [
        [116, 92],
        [116, 172],
        [152, 128],
      ]) {
        ctx.beginPath();
        ctx.arc(cx, cy, 13, 0, Math.PI * 2);
        ctx.fill();
      }
    },
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'devtools',
    brandColor: '#E2E8F0',
    isMono: true,
    draw: (ctx) => {
      ctx.fillStyle = '#0F172A';
      ctx.save();
      ctx.translate(22, 22);
      ctx.scale(212 / 24, 212 / 24);
      const gh = new Path2D(
        'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12'
      );
      ctx.fill(gh);
      ctx.restore();
    },
  },
  {
    id: 'vscode',
    name: 'VS Code',
    category: 'devtools',
    brandColor: '#007ACC',
    draw: (ctx) => {
      // Folded infinity blue ribbon
      ctx.fillStyle = '#0065A9';
      ctx.beginPath();
      ctx.moveTo(42, 88);
      ctx.lineTo(176, 208);
      ctx.lineTo(208, 192);
      ctx.lineTo(58, 74);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#007ACC';
      ctx.beginPath();
      ctx.moveTo(42, 168);
      ctx.lineTo(176, 48);
      ctx.lineTo(208, 64);
      ctx.lineTo(58, 182);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#1F9CF0';
      ctx.beginPath();
      ctx.moveTo(172, 48);
      ctx.lineTo(212, 66);
      ctx.lineTo(212, 190);
      ctx.lineTo(172, 208);
      ctx.closePath();
      ctx.fill();
    },
  },
  {
    id: 'figma',
    name: 'Figma',
    category: 'devtools',
    brandColor: '#A259FF',
    draw: (ctx) => {
      // Top-left red pill
      ctx.fillStyle = '#F24E1E';
      ctx.beginPath();
      ctx.roundRect(68, 38, 60, 60, [30, 0, 0, 30]);
      ctx.fill();
      // Top-right coral pill
      ctx.fillStyle = '#FF7262';
      ctx.beginPath();
      ctx.roundRect(128, 38, 60, 60, [0, 30, 30, 0]);
      ctx.fill();
      // Mid-left purple pill
      ctx.fillStyle = '#A259FF';
      ctx.beginPath();
      ctx.roundRect(68, 98, 60, 60, [30, 0, 0, 30]);
      ctx.fill();
      // Mid-right cyan circle
      ctx.fillStyle = '#1ABCFE';
      ctx.beginPath();
      ctx.arc(158, 128, 30, 0, Math.PI * 2);
      ctx.fill();
      // Bottom-left green drop
      ctx.fillStyle = '#0ACF83';
      ctx.beginPath();
      ctx.roundRect(68, 158, 60, 60, [30, 0, 30, 30]);
      ctx.fill();
    },
  },
  {
    id: 'postman',
    name: 'Postman',
    category: 'devtools',
    brandColor: '#FF6C37',
    draw: (ctx) => {
      ctx.fillStyle = '#FF6C37';
      ctx.beginPath();
      ctx.arc(128, 128, 92, 0, Math.PI * 2);
      ctx.fill();

      // Stylized orbital helmet + speed jet
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(134, 120, 42, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.moveTo(64, 174);
      ctx.lineTo(132, 118);
      ctx.lineTo(148, 134);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.arc(148, 108, 10, 0, Math.PI * 2);
      ctx.fill();
    },
  },
  {
    id: 'vercel',
    name: 'Vercel',
    category: 'devtools',
    brandColor: '#FFFFFF',
    isMono: true,
    draw: (ctx) => {
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.moveTo(128, 42);
      ctx.lineTo(222, 204);
      ctx.lineTo(34, 204);
      ctx.closePath();
      ctx.fill();
    },
  },
  {
    id: 'netlify',
    name: 'Netlify',
    category: 'devtools',
    brandColor: '#00C7B7',
    draw: (ctx) => {
      ctx.save();
      ctx.translate(128, 128);
      ctx.rotate(Math.PI / 4);
      drawRoundedRect(ctx, -68, -68, 136, 136, 20);
      ctx.fillStyle = '#00C7B7';
      ctx.fill();
      ctx.restore();

      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 11;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(62, 128);
      ctx.lineTo(194, 128);
      ctx.moveTo(128, 62);
      ctx.lineTo(128, 194);
      ctx.moveTo(92, 92);
      ctx.lineTo(164, 164);
      ctx.stroke();
    },
  },
];

export const TECH_ATLAS_GRID = {
  cols: ATLAS_COLS,
  rows: ATLAS_ROWS,
  count: TECH_BRANDS.length,
};

export function createTechIconAtlasTexture(
  maxAnisotropy = 4,
  maxTextureSize = 4096
): THREE.CanvasTexture {
  const cellSize = maxTextureSize >= 4096 ? HIGH_RES_CELL_SIZE : BASE_CELL_SIZE;
  const atlasSize = ATLAS_COLS * cellSize;
  const drawScale = (cellSize / BASE_CELL_SIZE) * 0.88;
  const halfCell = cellSize * 0.5;
  const halfBase = BASE_CELL_SIZE * 0.5;

  const canvas = document.createElement('canvas');
  canvas.width = atlasSize;
  canvas.height = atlasSize;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.clearRect(0, 0, atlasSize, atlasSize);
    for (let i = 0; i < TECH_BRANDS.length; i++) {
      const col = i % ATLAS_COLS;
      const row = Math.floor(i / ATLAS_COLS);
      ctx.save();
      ctx.translate(col * cellSize, row * cellSize);
      ctx.beginPath();
      ctx.rect(0, 0, cellSize, cellSize);
      ctx.clip();
      ctx.translate(halfCell, halfCell);
      ctx.scale(drawScale, drawScale);
      ctx.translate(-halfBase, -halfBase);
      TECH_BRANDS[i].draw(ctx);
      ctx.restore();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.flipY = false;
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.anisotropy = Math.min(16, Math.max(1, maxAnisotropy));
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}
