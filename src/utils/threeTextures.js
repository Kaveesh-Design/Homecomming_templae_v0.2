import * as THREE from 'three';

function createCanvas(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return { canvas, ctx: canvas.getContext('2d') };
}

/**
 * Generates plush deep red velvet albedo + bump textures
 */
export function createVelvetTextures() {
  const size = 512;
  const { canvas: colorCanvas, ctx } = createCanvas(size, size);
  const { canvas: bumpCanvas, ctx: bCtx } = createCanvas(size, size);

  // Rich crimson red velvet base gradient
  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, '#6a0e23');
  grad.addColorStop(0.35, '#7c122a');
  grad.addColorStop(0.7, '#580a1c');
  grad.addColorStop(1, '#6f0f25');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  // Subtle velvet nap sheen mottling
  for (let i = 0; i < 40; i += 1) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = 45 + Math.random() * 90;
    const cloud = ctx.createRadialGradient(x, y, 0, x, y, r);
    const bright = Math.random() > 0.48;
    cloud.addColorStop(0, bright ? 'rgba(165, 32, 58, 0.14)' : 'rgba(38, 4, 14, 0.18)');
    cloud.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = cloud;
    ctx.fillRect(0, 0, size, size);
  }

  // Fine velvet micro-pile grain
  for (let i = 0; i < 24000; i += 1) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const a = Math.random() * 0.12;
    ctx.fillStyle = Math.random() > 0.5 ? `rgba(255,190,200,${a})` : `rgba(28,2,10,${a})`;
    ctx.fillRect(x, y, 1.5, 1.5);

    const b = 100 + Math.floor(Math.random() * 55);
    bCtx.fillStyle = `rgb(${b},${b},${b})`;
    bCtx.fillRect(x, y, 1.5, 1.5);
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;

  return { map, bumpMap };
}

/**
 * Generates ornate champagne gold filigree & floral engraving for the box lid top
 */
export function createLidEngravingTexture(monogram = 'K & D') {
  const w = 1024;
  const h = 1024;
  const { canvas, ctx } = createCanvas(w, h);

  // Plush red velvet surface with subtle darker vignette
  const bg = ctx.createRadialGradient(w / 2, h / 2, 120, w / 2, h / 2, w * 0.72);
  bg.addColorStop(0, '#851630');
  bg.addColorStop(0.65, '#660e22');
  bg.addColorStop(1, '#3e0714');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Fine velvet grain
  for (let i = 0; i < 16000; i += 1) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,210,215,0.04)' : 'rgba(20,0,6,0.08)';
    ctx.fillRect(x, y, 1.8, 1.8);
  }

  // Metallic gold stroke gradient
  const goldGrad = ctx.createLinearGradient(0, 0, w, h);
  goldGrad.addColorStop(0, '#b58d38');
  goldGrad.addColorStop(0.28, '#f0d890');
  goldGrad.addColorStop(0.55, '#c99f34');
  goldGrad.addColorStop(0.8, '#f5e2a8');
  goldGrad.addColorStop(1, '#9e7828');

  ctx.strokeStyle = goldGrad;
  ctx.fillStyle = goldGrad;

  // Outer double gold frame
  ctx.lineWidth = 6;
  ctx.strokeRect(48, 48, w - 96, h - 96);
  ctx.lineWidth = 2.5;
  ctx.strokeRect(72, 72, w - 144, h - 144);

  // Delicate corner floral scrollwork
  const drawCornerScroll = (cx, cy, sx, sy) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(sx, sy);
    ctx.lineWidth = 3;

    ctx.beginPath();
    ctx.moveTo(0, 150);
    ctx.quadraticCurveTo(10, 40, 42, 42);
    ctx.quadraticCurveTo(42, 10, 150, 0);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(14, 110);
    ctx.bezierCurveTo(32, 70, 70, 32, 110, 14);
    ctx.stroke();

    // Small engraved lotus petals
    for (let i = 0; i < 3; i += 1) {
      ctx.save();
      ctx.translate(42, 42);
      ctx.rotate((i - 1) * 0.68 + Math.PI / 4);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(-9, -18, 0, -32);
      ctx.quadraticCurveTo(9, -18, 0, 0);
      ctx.stroke();
      ctx.restore();
    }
    ctx.beginPath();
    ctx.arc(42, 42, 5, 0, Math.PI * 2);
    ctx.fill();

    // Small leaves
    ctx.beginPath();
    ctx.ellipse(92, 18, 12, 4, -0.3, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(18, 92, 4, 12, -0.3, 0, Math.PI * 2);
    ctx.stroke();

    ctx.restore();
  };

  drawCornerScroll(84, 84, 1, 1);
  drawCornerScroll(w - 84, 84, -1, 1);
  drawCornerScroll(84, h - 84, 1, -1);
  drawCornerScroll(w - 84, h - 84, -1, -1);

  // Subtle ornamental circle crest in center
  ctx.save();
  ctx.translate(w / 2, h / 2);
  ctx.lineWidth = 2;
  ctx.globalAlpha = 0.52;
  ctx.beginPath();
  ctx.arc(0, 0, 235, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, 215, 0, Math.PI * 2);
  ctx.stroke();

  // Subtle engraved petals around the circle
  for (let i = 0; i < 24; i += 1) {
    ctx.save();
    ctx.rotate((Math.PI * 2 * i) / 24);
    ctx.beginPath();
    ctx.arc(0, -225, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();

  // Soft gold foil monogram visible above/around ribbon
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = goldGrad;
  ctx.font = 'italic 400 72px "Cormorant Garamond", Georgia, serif';
  ctx.globalAlpha = 0.85;
  ctx.fillText(monogram, w / 2, 195);
  ctx.font = '500 22px "Montserrat", sans-serif';
  ctx.globalAlpha = 0.72;
  ctx.fillText('HOMECOMING INVITATION', w / 2, h - 165);
  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

/**
 * Generates crisp Silk White & Champagne Gold wedding invitation card inside the box
 */
export function createInvitationCardTexture({ brideName, groomName, dateDisplay, venueName }) {
  const w = 1024;
  const h = 1408;
  const { canvas, ctx } = createCanvas(w, h);

  // Pure silk white / warm pearl paper
  const bg = ctx.createRadialGradient(w / 2, h * 0.42, 60, w / 2, h / 2, h * 0.72);
  bg.addColorStop(0, '#ffffff');
  bg.addColorStop(0.65, '#fcf8f2');
  bg.addColorStop(1, '#f3e7d6');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle cotton paper grain
  for (let i = 0; i < 14000; i += 1) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(180,145,95,0.035)' : 'rgba(255,255,255,0.22)';
    ctx.fillRect(x, y, 2, 2);
  }

  // Champagne gold gradient
  const goldGrad = ctx.createLinearGradient(0, 0, w, h);
  goldGrad.addColorStop(0, '#a07a2c');
  goldGrad.addColorStop(0.32, '#d4af37');
  goldGrad.addColorStop(0.55, '#eed792');
  goldGrad.addColorStop(0.8, '#c59b2e');
  goldGrad.addColorStop(1, '#8c6922');

  // Double engraved borders (gold outer + red velvet inner hairline)
  ctx.strokeStyle = goldGrad;
  ctx.lineWidth = 8;
  ctx.strokeRect(48, 48, w - 96, h - 96);

  ctx.strokeStyle = 'rgba(110, 15, 36, 0.55)';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(72, 72, w - 144, h - 144);

  // Small velvet diamond corners
  const corners = [
    [72, 72],
    [w - 72, 72],
    [72, h - 72],
    [w - 72, h - 72],
  ];
  corners.forEach(([cx, cy]) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = '#6e0f24';
    ctx.fillRect(-10, -10, 20, 20);
    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 2;
    ctx.strokeRect(-10, -10, 20, 20);
    ctx.restore();
  });

  // Top ornamental floral arch accent
  ctx.save();
  ctx.translate(w / 2, 200);
  ctx.strokeStyle = goldGrad;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(-220, 0);
  ctx.lineTo(220, 0);
  ctx.stroke();

  ctx.fillStyle = '#6e0f24';
  ctx.beginPath();
  ctx.arc(0, 0, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#d4af37';
  ctx.stroke();
  ctx.restore();

  // Invitation Typography
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  ctx.fillStyle = '#6e0f24';
  ctx.font = '500 24px "Montserrat", sans-serif';
  ctx.fillText('TOGETHER WITH THEIR FAMILIES', w / 2, 285);

  // Bride & Groom in royal crimson & gold
  ctx.fillStyle = '#5c0c1f';
  ctx.font = '400 108px "Great Vibes", cursive';
  ctx.fillText(brideName, w / 2, 470);

  ctx.fillStyle = '#c2992e';
  ctx.font = 'italic 400 64px "Cormorant Garamond", serif';
  ctx.fillText('&', w / 2, 585);

  ctx.fillStyle = '#5c0c1f';
  ctx.font = '400 108px "Great Vibes", cursive';
  ctx.fillText(groomName, w / 2, 700);

  // Divider line
  ctx.strokeStyle = goldGrad;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(w / 2 - 190, 815);
  ctx.lineTo(w / 2 + 190, 815);
  ctx.stroke();

  ctx.fillStyle = '#3b1021';
  ctx.font = '600 26px "Montserrat", sans-serif';
  ctx.fillText('CORDIALLY INVITE YOU TO', w / 2, 895);
  ctx.fillText('CELEBRATE THEIR HOMECOMING', w / 2, 940);

  ctx.fillStyle = '#b08d57';
  ctx.font = 'italic 500 44px "Cormorant Garamond", serif';
  ctx.fillText(dateDisplay, w / 2, 1065);

  ctx.fillStyle = '#5c0c1f';
  ctx.font = '500 32px "Playfair Display", serif';
  ctx.fillText(venueName, w / 2, 1140);

  // Bottom filigree
  ctx.fillStyle = '#b08d57';
  ctx.font = '500 20px "Montserrat", sans-serif';
  ctx.fillText('K & D  MOMENTS', w / 2, 1260);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

/**
 * Generates embossed wax seal crest texture
 */
export function createWaxSealTexture(monogram = 'K&D') {
  const size = 512;
  const { canvas, ctx } = createCanvas(size, size);

  const grad = ctx.createRadialGradient(size * 0.38, size * 0.35, 30, size / 2, size / 2, size / 2);
  grad.addColorStop(0, '#a3223b');
  grad.addColorStop(0.55, '#6e0f24');
  grad.addColorStop(1, '#3b0713');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Outer raised rim highlight
  ctx.strokeStyle = 'rgba(241, 220, 160, 0.72)';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, 185, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(212, 175, 55, 0.45)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, 160, 0, Math.PI * 2);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#f2dca0';
  ctx.font = 'italic 600 94px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(monogram, size / 2, size / 2 + 6);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Generates soft circular glow particle sprite
 */
export function createGlowParticleTexture() {
  const size = 64;
  const { canvas, ctx } = createCanvas(size, size);
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255, 246, 210, 1)');
  grad.addColorStop(0.32, 'rgba(212, 175, 55, 0.75)');
  grad.addColorStop(1, 'rgba(212, 175, 55, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

/**
 * Generates soft velvet rose petal texture
 */
export function createPetalTexture() {
  const size = 128;
  const { canvas, ctx } = createCanvas(size, size);
  ctx.clearRect(0, 0, size, size);

  ctx.save();
  ctx.translate(size / 2, size / 2);
  const grad = ctx.createRadialGradient(-8, -14, 6, 0, 0, 56);
  grad.addColorStop(0, '#be2847');
  grad.addColorStop(0.55, '#7e1229');
  grad.addColorStop(1, '#440715');
  ctx.fillStyle = grad;

  ctx.beginPath();
  ctx.moveTo(0, 48);
  ctx.bezierCurveTo(-48, 22, -46, -34, -8, -46);
  ctx.quadraticCurveTo(0, -34, 8, -46);
  ctx.bezierCurveTo(46, -34, 48, 22, 0, 48);
  ctx.fill();
  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}
