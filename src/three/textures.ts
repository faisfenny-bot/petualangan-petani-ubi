import * as THREE from 'three';

export interface ProceduralTextureSet {
  grass: THREE.CanvasTexture;
  soilDry: THREE.CanvasTexture;
  soilMoist: THREE.CanvasTexture;
  soilCompost: THREE.CanvasTexture;
  burlap: THREE.CanvasTexture;
  wood: THREE.CanvasTexture;
  bamboo: THREE.CanvasTexture;
  stone: THREE.CanvasTexture;
  contactShadow: THREE.CanvasTexture;
  dispose: () => void;
}

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

function configureTexture(
  canvas: HTMLCanvasElement,
  repeatX: number,
  repeatY: number,
  maxAnisotropy: number,
  isColor = true,
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.anisotropy = Math.min(8, maxAnisotropy);
  tex.needsUpdate = true;
  return tex;
}

// Deterministic pseudo-random so textures look consistent across renders
function seededRand(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

export function createProceduralTextures(maxAnisotropy = 4): ProceduralTextureSet {
  const rand = seededRand(202607);

  // 1. Grass texture
  const [gCan, gCtx] = makeCanvas(256, 256);
  gCtx.fillStyle = '#5c9343';
  gCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1800; i++) {
    const x = rand() * 256;
    const y = rand() * 256;
    const shade = rand();
    gCtx.fillStyle = shade > 0.65 ? '#6ba54f' : shade > 0.3 ? '#4d8237' : '#73ad56';
    gCtx.fillRect(x, y, 2, 5 + rand() * 5);
  }
  const grass = configureTexture(gCan, 14, 14, maxAnisotropy);

  // 2. Soil variants
  const buildSoil = (base: string, specks: string[], seedOffset: number) => {
    const r = seededRand(1000 + seedOffset);
    const [c, ctx] = makeCanvas(256, 256);
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 1400; i++) {
      ctx.fillStyle = specks[Math.floor(r() * specks.length)];
      const sz = 1.5 + r() * 4;
      ctx.beginPath();
      ctx.arc(r() * 256, r() * 256, sz, 0, Math.PI * 2);
      ctx.fill();
    }
    return configureTexture(c, 3, 3, maxAnisotropy);
  };

  const soilDry = buildSoil('#b6926b', ['#c9a982', '#9d7a55', '#d3b896'], 1);
  const soilMoist = buildSoil('#5b3b24', ['#462b19', '#6e492e', '#3b2415'], 2);
  const soilCompost = buildSoil('#4a3322', ['#382416', '#7c6244', '#2e1d12', '#927955'], 3);

  // 3. Burlap sack weave
  const [bCan, bCtx] = makeCanvas(256, 256);
  bCtx.fillStyle = '#c8aa7e';
  bCtx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 8) {
    bCtx.fillStyle = y % 16 === 0 ? 'rgba(90,62,32,0.14)' : 'rgba(255,248,230,0.12)';
    bCtx.fillRect(0, y, 256, 4);
  }
  for (let x = 0; x < 256; x += 8) {
    bCtx.fillStyle = x % 16 === 0 ? 'rgba(90,62,32,0.12)' : 'rgba(255,248,230,0.1)';
    bCtx.fillRect(x, 0, 4, 256);
  }
  // Subtle blue/green agricultural stripe on sack
  bCtx.fillStyle = 'rgba(21, 128, 61, 0.28)';
  bCtx.fillRect(0, 112, 256, 18);
  const burlap = configureTexture(bCan, 2, 2, maxAnisotropy);

  // 4. Wood plank
  const [wCan, wCtx] = makeCanvas(256, 256);
  wCtx.fillStyle = '#926139';
  wCtx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 3) {
    wCtx.fillStyle = rand() > 0.5 ? 'rgba(62,36,16,0.16)' : 'rgba(186,136,88,0.14)';
    wCtx.fillRect(0, y, 256, 2);
  }
  const wood = configureTexture(wCan, 2, 2, maxAnisotropy);

  // 5. Bamboo
  const [bmCan, bmCtx] = makeCanvas(128, 256);
  bmCtx.fillStyle = '#a4b45c';
  bmCtx.fillRect(0, 0, 128, 256);
  for (let x = 0; x < 128; x += 4) {
    bmCtx.fillStyle = rand() > 0.5 ? 'rgba(70,84,30,0.12)' : 'rgba(220,230,160,0.12)';
    bmCtx.fillRect(x, 0, 2, 256);
  }
  bmCtx.fillStyle = '#6c7934';
  bmCtx.fillRect(0, 62, 128, 5);
  bmCtx.fillRect(0, 190, 128, 5);
  const bamboo = configureTexture(bmCan, 1, 2, maxAnisotropy);

  // 6. Stone path
  const [sCan, sCtx] = makeCanvas(256, 256);
  sCtx.fillStyle = '#a8a29e';
  sCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 600; i++) {
    sCtx.fillStyle = rand() > 0.5 ? '#8f8882' : '#c0bab4';
    sCtx.fillRect(rand() * 256, rand() * 256, 3, 3);
  }
  const stone = configureTexture(sCan, 1, 1, maxAnisotropy);

  // 7. Radial contact shadow
  const [csCan, csCtx] = makeCanvas(128, 128);
  const grad = csCtx.createRadialGradient(64, 64, 8, 64, 64, 62);
  grad.addColorStop(0, 'rgba(15, 25, 18, 0.45)');
  grad.addColorStop(0.6, 'rgba(15, 25, 18, 0.18)');
  grad.addColorStop(1, 'rgba(15, 25, 18, 0)');
  csCtx.fillStyle = grad;
  csCtx.fillRect(0, 0, 128, 128);
  const contactShadow = new THREE.CanvasTexture(csCan);
  contactShadow.colorSpace = THREE.SRGBColorSpace;
  contactShadow.needsUpdate = true;

  return {
    grass,
    soilDry,
    soilMoist,
    soilCompost,
    burlap,
    wood,
    bamboo,
    stone,
    contactShadow,
    dispose: () => {
      grass.dispose();
      soilDry.dispose();
      soilMoist.dispose();
      soilCompost.dispose();
      burlap.dispose();
      wood.dispose();
      bamboo.dispose();
      stone.dispose();
      contactShadow.dispose();
    },
  };
}

export function createSignpostPlaqueTexture(posNumber: number, label: string): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 128);
  ctx.fillStyle = '#f5eedc';
  ctx.fillRect(0, 0, 256, 128);

  ctx.strokeStyle = '#5c3c20';
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, 248, 120);

  ctx.fillStyle = '#15803d';
  ctx.fillRect(14, 14, 72, 34);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 20px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`POS ${posNumber}`, 50, 31);

  ctx.fillStyle = '#1c2a21';
  ctx.font = 'bold 24px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(label, 18, 84, 220);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}
