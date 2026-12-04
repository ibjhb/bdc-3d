import * as THREE from 'three';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function finalizeTexture(canvas, repeatX = 1, repeatY = 1, isColor = true) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

// Light coastal wood-look porcelain plank tile (Tag 7)
export function createPlankTileTextures() {
  const w = 1024;
  const h = 1024;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  const b = makeCanvas(w, h);
  const bctx = b.getContext('2d');

  // Grout base
  ctx.fillStyle = '#cfc7bc';
  ctx.fillRect(0, 0, w, h);
  bctx.fillStyle = '#505050';
  bctx.fillRect(0, 0, w, h);

  const rows = 8;
  const plankH = h / rows;
  const grout = 3;

  // Deterministic pseudo-random helper
  let seed = 42;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  for (let r = 0; r < rows; r++) {
    const y = r * plankH;
    const offset = ((r * 317) % w);
    const segs = [
      { x: 0, width: offset },
      { x: offset, width: w - offset },
    ];
    for (const seg of segs) {
      if (seg.width <= 4) continue;
      const baseL = 216 + (rand() - 0.5) * 18;
      const baseR = Math.min(242, baseL + 8);
      const baseG = Math.min(234, baseL - 2);
      const baseB = Math.min(220, baseL - 16);

      ctx.fillStyle = `rgb(${baseR | 0}, ${baseG | 0}, ${baseB | 0})`;
      ctx.fillRect(seg.x + grout * 0.5, y + grout * 0.5, seg.width - grout, plankH - grout);

      bctx.fillStyle = '#dcdcdc';
      bctx.fillRect(seg.x + grout * 0.5, y + grout * 0.5, seg.width - grout, plankH - grout);

      // Fine wood grain streaks
      for (let g = 0; g < 26; g++) {
        const gy = y + grout + rand() * (plankH - grout * 2);
        const alpha = 0.04 + rand() * 0.09;
        const dark = rand() > 0.35;
        ctx.strokeStyle = dark ? `rgba(135, 112, 86, ${alpha})` : `rgba(255, 250, 242, ${alpha * 1.2})`;
        ctx.lineWidth = 1 + rand() * 2.5;
        ctx.beginPath();
        ctx.moveTo(seg.x + grout, gy);
        const cpY = gy + (rand() - 0.5) * 8;
        ctx.quadraticCurveTo(seg.x + seg.width * 0.5, cpY, seg.x + seg.width - grout, gy + (rand() - 0.5) * 4);
        ctx.stroke();

        bctx.strokeStyle = dark ? `rgba(180,180,180,${alpha})` : `rgba(240,240,240,${alpha})`;
        bctx.lineWidth = 1;
        bctx.beginPath();
        bctx.moveTo(seg.x + grout, gy);
        bctx.lineTo(seg.x + seg.width - grout, gy);
        bctx.stroke();
      }
    }
  }

  const map = finalizeTexture(c, 3.6, 2.4, true);
  map.name = 'plank';
  return {
    map,
    bumpMap: finalizeTexture(b, 3.6, 2.4, false),
  };
}

// White quartz countertop with subtle coastal gray veining (Tag 4 & 5)
export function createQuartzTexture() {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f6f6f3';
  ctx.fillRect(0, 0, 512, 512);

  let seed = 108;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  // Soft mineral clouds
  for (let i = 0; i < 45; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const rad = 20 + rand() * 60;
    const grad = ctx.createRadialGradient(x, y, 2, x, y, rad);
    grad.addColorStop(0, 'rgba(210, 214, 218, 0.14)');
    grad.addColorStop(1, 'rgba(246, 246, 243, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }

  // Delicate quartz veins
  for (let i = 0; i < 14; i++) {
    ctx.strokeStyle = `rgba(175, 180, 188, ${0.18 + rand() * 0.18})`;
    ctx.lineWidth = 0.8 + rand() * 1.6;
    ctx.beginPath();
    let x = rand() * 512;
    let y = rand() * 512;
    ctx.moveTo(x, y);
    for (let s = 0; s < 6; s++) {
      x += (rand() - 0.35) * 90;
      y += (rand() - 0.35) * 60;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  const tex = finalizeTexture(c, 2, 2, true);
  tex.name = 'quartz';
  return tex;
}

// Shower large-format coastal subway wall tile (Tag 6 — 3 walls to 8 ft)
export function createShowerWallTileTexture() {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#dde2e5';
  ctx.fillRect(0, 0, 512, 512);

  const rows = 8;
  const cols = 4;
  const tileW = 512 / cols;
  const tileH = 512 / rows;
  const grout = 3;

  for (let r = 0; r < rows; r++) {
    const stagger = (r % 2) * (tileW * 0.5);
    for (let col = -1; col <= cols; col++) {
      const x = col * tileW + stagger;
      const y = r * tileH;
      const shade = 247 + ((r * 7 + col * 13) % 6);
      ctx.fillStyle = `rgb(${shade}, ${shade + 1}, ${Math.min(255, shade + 2)})`;
      ctx.fillRect(x + grout * 0.5, y + grout * 0.5, tileW - grout, tileH - grout);
    }
  }
  const tex = finalizeTexture(c, 2.2, 3.2, true);
  tex.name = 'shower_wall';
  return tex;
}

// Shower floor mosaic tile (Tag 6)
export function createShowerFloorTileTexture() {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#c8cfd4';
  ctx.fillRect(0, 0, 512, 512);

  const grid = 16;
  const cell = 512 / grid;
  for (let r = 0; r < grid; r++) {
    for (let col = 0; col < grid; col++) {
      const v = 228 + ((r * 11 + col * 17) % 18);
      ctx.fillStyle = `rgb(${v}, ${v + 2}, ${Math.min(255, v + 4)})`;
      ctx.fillRect(col * cell + 2, r * cell + 2, cell - 4, cell - 4);
    }
  }
  const tex = finalizeTexture(c, 2.5, 1.8, true);
  tex.name = 'shower_floor';
  return tex;
}

// Coastal woven jute & seafoam area rug texture
export function createCoastalRugTexture() {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#e5dccb';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle woven lines
  for (let y = 0; y < 512; y += 4) {
    ctx.fillStyle = y % 8 === 0 ? 'rgba(182, 165, 140, 0.35)' : 'rgba(255, 250, 240, 0.25)';
    ctx.fillRect(0, y, 512, 2);
  }
  for (let x = 0; x < 512; x += 6) {
    ctx.fillStyle = 'rgba(160, 145, 122, 0.16)';
    ctx.fillRect(x, 0, 2, 512);
  }

  // Coastal muted teal/blue border stripes
  ctx.strokeStyle = '#6c95a3';
  ctx.lineWidth = 18;
  ctx.strokeRect(24, 24, 464, 464);
  ctx.strokeStyle = '#d4c8b3';
  ctx.lineWidth = 6;
  ctx.strokeRect(42, 42, 428, 428);

  const tex = finalizeTexture(c, 1, 1, true);
  tex.name = 'rug';
  return tex;
}

// Subtle matte painted drywall texture
export function createDrywallTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f4f4f1';
  ctx.fillRect(0, 0, 256, 256);
  const img = ctx.getImageData(0, 0, 256, 256);
  let s = 7;
  for (let i = 0; i < img.data.length; i += 4) {
    s = (s * 1664525 + 1013904223) % 4294967296;
    const n = ((s / 4294967296) - 0.5) * 6;
    img.data[i] = Math.min(255, Math.max(0, 245 + n));
    img.data[i + 1] = Math.min(255, Math.max(0, 245 + n));
    img.data[i + 2] = Math.min(255, Math.max(0, 242 + n));
  }
  ctx.putImageData(img, 0, 0);
  const tex = finalizeTexture(c, 4, 3, true);
  tex.name = 'drywall';
  return tex;
}

// Framed Madeira Beach Gulf Coast artwork canvas
export function createBeachArtTexture(variant = 0) {
  const c = makeCanvas(512, 340);
  const ctx = c.getContext('2d');
  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 190);
  if (variant === 0) {
    sky.addColorStop(0, '#8cc4de');
    sky.addColorStop(1, '#e6f2f6');
  } else {
    sky.addColorStop(0, '#f3b78b');
    sky.addColorStop(0.6, '#f9dfc2');
    sky.addColorStop(1, '#a9d3e2');
  }
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 195);

  // Gulf turquoise water
  const sea = ctx.createLinearGradient(0, 195, 0, 275);
  sea.addColorStop(0, '#2c7e96');
  sea.addColorStop(0.5, '#4daab5');
  sea.addColorStop(1, '#9fd4d4');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 195, 512, 82);

  // White surf foam
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.beginPath();
  ctx.moveTo(0, 274);
  for (let x = 0; x <= 512; x += 32) {
    ctx.lineTo(x, 271 + Math.sin(x * 0.04 + variant) * 4);
  }
  ctx.lineTo(512, 282);
  ctx.lineTo(0, 282);
  ctx.closePath();
  ctx.fill();

  // Madeira Beach white sand
  const sand = ctx.createLinearGradient(0, 278, 0, 340);
  sand.addColorStop(0, '#ede3cf');
  sand.addColorStop(1, '#dfd1b6');
  ctx.fillStyle = sand;
  ctx.fillRect(0, 278, 512, 62);

  const tex = finalizeTexture(c, 1, 1, true);
  tex.name = variant === 0 ? 'art0' : 'art1';
  return tex;
}

// Create a crisp text sprite for 3D dimension labels & scope pins
export function createLabelSprite(text, {
  bg = 'rgba(15, 23, 42, 0.88)',
  border = '#38bdf8',
  color = '#f8fafc',
  fontSize = 36,
  paddingX = 22,
  paddingY = 12,
  scaleFactor = 0.0028,
} = {}) {
  const c = makeCanvas(512, 128);
  const ctx = c.getContext('2d');
  ctx.font = `600 ${fontSize}px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
  const metrics = ctx.measureText(text);
  const w = Math.min(1024, Math.ceil(metrics.width + paddingX * 2));
  const h = Math.ceil(fontSize + paddingY * 2);
  c.width = w;
  c.height = h;

  ctx.font = `600 ${fontSize}px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
  ctx.fillStyle = bg;
  const r = 14;
  ctx.beginPath();
  ctx.moveTo(r, 0);
  ctx.lineTo(w - r, 0);
  ctx.quadraticCurveTo(w, 0, w, r);
  ctx.lineTo(w, h - r);
  ctx.quadraticCurveTo(w, h, w - r, h);
  ctx.lineTo(r, h);
  ctx.quadraticCurveTo(0, h, 0, h - r);
  ctx.lineTo(0, r);
  ctx.quadraticCurveTo(0, 0, r, 0);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = border;
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, w / 2, h / 2 + 1);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(w * scaleFactor, h * scaleFactor, 1);
  sprite.renderOrder = 20;
  return sprite;
}

export function createScopePinSprite(tagNumber) {
  const c = makeCanvas(128, 128);
  const ctx = c.getContext('2d');

  ctx.beginPath();
  ctx.arc(64, 64, 52, 0, Math.PI * 2);
  ctx.fillStyle = '#0f172a';
  ctx.fill();
  ctx.lineWidth = 8;
  ctx.strokeStyle = '#f59e0b';
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 56px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(tagNumber), 64, 67);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(0.28, 0.28, 1);
  sprite.renderOrder = 25;
  return sprite;
}
