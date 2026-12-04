import * as THREE from 'three';

// True Per-Pixel Z-Buffered & Textured Software 3D Rasterizer for Three.js Scenes.
// Zero WebGL required — eliminates all Painter's algorithm overlap glitches and renders
// real textures (wood plank floors, quartz, shower tile, coastal art) at smooth mobile FPS.
export class Canvas3DRenderer {
  constructor(canvas) {
    this.domElement = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false });
    this.isSoftware3D = true;

    // Offscreen low-overhead framebuffer scaled cleanly to full viewport
    this._fbCanvas = document.createElement('canvas');
    this._fbCtx = this._fbCanvas.getContext('2d', { alpha: false });
    this._imgData = null;
    this._colorBuf = null; // Uint32Array (little-endian ABGR)
    this._zBuf = null;     // Float32Array (stores invZ = 1 / -z; larger = closer)
    this._fbW = 1;
    this._fbH = 1;

    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.pixelRatio = 1;

    // Reusable math temporaries
    this._viewMat = new THREE.Matrix4();
    this._projMat = new THREE.Matrix4();
    this._mvMat = new THREE.Matrix4();
    this._vA = new THREE.Vector3();
    this._vB = new THREE.Vector3();
    this._vC = new THREE.Vector3();
    this._wA = new THREE.Vector3();
    this._wB = new THREE.Vector3();
    this._wC = new THREE.Vector3();
    this._e1 = new THREE.Vector3();
    this._e2 = new THREE.Vector3();
    this._n = new THREE.Vector3();
    this._sunDir = new THREE.Vector3(0.66, 0.64, 0.39).normalize();
    this._fillDir = new THREE.Vector3(-0.55, 0.52, -0.45).normalize();

    this._texCache = new WeakMap();
    this._skyRowCache = null;
  }

  setPixelRatio(pr) {
    this.pixelRatio = Math.min(pr || 1, 1.5);
  }

  setSize(w, h) {
    this.width = Math.max(1, w);
    this.height = Math.max(1, h);
    this.domElement.width = Math.max(1, Math.floor(this.width * this.pixelRatio));
    this.domElement.height = Math.max(1, Math.floor(this.height * this.pixelRatio));
    this.domElement.style.width = `${this.width}px`;
    this.domElement.style.height = `${this.height}px`;

    // Target crisp ~620px internal resolution on the longer axis for sharp mobile edges
    const maxDim = Math.max(this.width, this.height);
    const scale = Math.min(1, 620 / maxDim);
    this._fbW = Math.max(120, Math.floor(this.width * scale));
    this._fbH = Math.max(120, Math.floor(this.height * scale));
    this._fbCanvas.width = this._fbW;
    this._fbCanvas.height = this._fbH;
    this._imgData = this._fbCtx.createImageData(this._fbW, this._fbH);
    this._colorBuf = new Uint32Array(this._imgData.data.buffer);
    this._zBuf = new Float32Array(this._fbW * this._fbH);
    this._buildSkyCache();
  }

  _buildSkyCache() {
    this._skyRowCache = new Uint32Array(this._fbH);
    for (let y = 0; y < this._fbH; y++) {
      const t = y / Math.max(1, this._fbH - 1);
      const r = Math.round(126 + t * 88);
      const g = Math.round(188 + t * 48);
      const b = Math.round(224 + t * 20);
      this._skyRowCache[y] = (255 << 24) | (b << 16) | (g << 8) | r;
    }
  }

  _getTextureData(tex) {
    if (!tex) return null;
    if (this._texCache.has(tex)) return this._texCache.get(tex);

    // Pure-CPU procedural pixel buffers (ZERO canvas getImageData GPU readback —
    // immune to Android Chrome's broken GPU canvas readback returning all-black pixels!)
    const info = this._buildCpuTexture(tex.name || '', tex.repeat ? tex.repeat.x : 1, tex.repeat ? tex.repeat.y : 1);
    this._texCache.set(tex, info);
    return info;
  }

  _buildCpuTexture(name, repX, repY) {
    const w = 128;
    const h = 128;
    const data = new Uint8ClampedArray(w * h * 4);
    const setPx = (x, y, r, g, b) => {
      const i = (y * w + x) << 2;
      data[i] = r;
      data[i + 1] = g;
      data[i + 2] = b;
      data[i + 3] = 255;
    };

    if (name === 'drywall') {
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const n = ((x * 37 + y * 17) & 7) - 3;
          setPx(x, y, 244 + n, 243 + n, 239 + n);
        }
      }
      return { w, h, data, repX, repY };
    }

    if (name === 'plank') {
      const plankH = 16; // 8 planks per tile
      for (let y = 0; y < h; y++) {
        const row = (y / plankH) | 0;
        const py = y % plankH;
        const seamX = (row * 47) % w;
        for (let x = 0; x < w; x++) {
          if (py === 0 || x === seamX) {
            setPx(x, y, 186, 174, 158);
          } else {
            const plankTone = ((row * 13 + (x >= seamX ? 5 : 0)) % 14) - 7;
            const grain = Math.sin(y * 1.9 + x * 0.14 + row) * 6 + Math.cos(x * 0.08 + y * 0.7) * 4;
            const r = Math.min(245, Math.max(170, (224 + plankTone + grain) | 0));
            const g = Math.min(238, Math.max(162, (211 + plankTone + grain) | 0));
            const b = Math.min(225, Math.max(145, (192 + plankTone + grain) | 0));
            setPx(x, y, r, g, b);
          }
        }
      }
      return { w, h, data, repX, repY };
    }

    if (name === 'quartz') {
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const vein = Math.abs(Math.sin(x * 0.09 + y * 0.06 + Math.sin(y * 0.05) * 2.5));
          const dip = vein < 0.08 ? 22 : 0;
          setPx(x, y, 246 - dip, 246 - dip, 243 - dip);
        }
      }
      return { w, h, data, repX, repY };
    }

    if (name === 'shower_wall') {
      const th = 16;
      const tw = 32;
      for (let y = 0; y < h; y++) {
        const row = (y / th) | 0;
        const py = y % th;
        const stag = (row & 1) * (tw >> 1);
        for (let x = 0; x < w; x++) {
          const px = (x + stag) % tw;
          if (py === 0 || px === 0) {
            setPx(x, y, 204, 210, 216);
          } else {
            const s = 245 + ((row * 3 + ((x + stag) / tw | 0)) % 6);
            setPx(x, y, s, s + 2, Math.min(255, s + 4));
          }
        }
      }
      return { w, h, data, repX, repY };
    }

    if (name === 'shower_floor') {
      const cell = 8;
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          if (x % cell === 0 || y % cell === 0) {
            setPx(x, y, 185, 194, 200);
          } else {
            const v = 226 + (((x / cell | 0) * 7 + (y / cell | 0) * 11) % 16);
            setPx(x, y, v, v + 3, Math.min(255, v + 5));
          }
        }
      }
      return { w, h, data, repX, repY };
    }

    if (name === 'rug') {
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const dEdge = Math.min(x, y, w - 1 - x, h - 1 - y);
          if (dEdge >= 5 && dEdge <= 10) {
            setPx(x, y, 108, 149, 163); // coastal teal border
          } else {
            const weave = ((x + y) & 1) ? 6 : -6;
            setPx(x, y, 224 + weave, 214 + weave, 196 + weave);
          }
        }
      }
      return { w, h, data, repX, repY };
    }

    if (name === 'art0' || name === 'art1') {
      for (let y = 0; y < h; y++) {
        const ny = y / h;
        for (let x = 0; x < w; x++) {
          if (ny < 0.56) {
            const t = ny / 0.56;
            if (name === 'art0') {
              setPx(x, y, (140 + t * 90) | 0, (196 + t * 46) | 0, (224 + t * 22) | 0);
            } else {
              setPx(x, y, (242 - t * 20) | 0, (184 + t * 38) | 0, (142 + t * 68) | 0);
            }
          } else if (ny < 0.80) {
            const t = (ny - 0.56) / 0.24;
            setPx(x, y, (44 + t * 110) | 0, (128 + t * 84) | 0, (152 + t * 62) | 0);
          } else if (ny < 0.84) {
            setPx(x, y, 248, 250, 252); // surf foam
          } else {
            setPx(x, y, 232, 220, 198); // Madeira Beach white sand
          }
        }
      }
      return { w, h, data, repX, repY };
    }

    // Neutral light fallback if any unknown texture appears
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) setPx(x, y, 236, 236, 234);
    }
    return { w, h, data, repX, repY };
  }

  _clipNear(verts, near) {
    const out = [];
    const len = verts.length;
    if (len < 3) return out;
    const zNear = -near;
    let prev = verts[len - 1];
    let prevIn = prev.z <= zNear;

    for (let i = 0; i < len; i++) {
      const curr = verts[i];
      const currIn = curr.z <= zNear;
      if (currIn !== prevIn) {
        const t = (zNear - prev.z) / (curr.z - prev.z);
        out.push({
          x: prev.x + (curr.x - prev.x) * t,
          y: prev.y + (curr.y - prev.y) * t,
          z: zNear,
          u: prev.u + (curr.u - prev.u) * t,
          v: prev.v + (curr.v - prev.v) * t,
        });
      }
      if (currIn) out.push(curr);
      prev = curr;
      prevIn = currIn;
    }
    return out;
  }

  render(scene, camera) {
    const fw = this._fbW;
    const fh = this._fbH;
    const colorBuf = this._colorBuf;
    const zBuf = this._zBuf;

    // 1. Clear Z-buffer & fill sky gradient
    zBuf.fill(0);
    for (let y = 0; y < fh; y++) {
      colorBuf.fill(this._skyRowCache[y], y * fw, (y + 1) * fw);
    }

    scene.updateMatrixWorld(false);
    camera.updateMatrixWorld(false);
    this._viewMat.copy(camera.matrixWorldInverse);
    this._projMat.copy(camera.projectionMatrix);
    const near = Math.max(camera.near || 0.06, 0.06);
    const p = this._projMat.elements;
    const halfW = fw * 0.5;
    const halfH = fh * 0.5;

    // Indoor light switch responsiveness
    let litCount = 0;
    let totalLights = 0;
    scene.traverse((obj) => {
      if (obj.isPointLight) {
        totalLights++;
        if (obj.intensity > 0.05) litCount++;
      }
    });
    const indoorBoost = totalLights > 0 ? 0.68 + 0.32 * (litCount / totalLights) : 1.0;

    const transparentMeshes = [];
    const overlayLines = [];
    const overlaySprites = [];

    // 2. Pass 1: Render all OPAQUE meshes with exact per-pixel Z-buffer
    const visit = (obj) => {
      if (!obj.visible) return;
      if (obj.isMesh && obj.geometry && obj.material && obj.material.visible !== false) {
        const mat = Array.isArray(obj.material) ? obj.material[0] : obj.material;
        if (mat.transparent && mat.opacity < 0.96) {
          transparentMeshes.push(obj);
        } else {
          this._rasterizeMesh(obj, mat, false, near, halfW, halfH, p, indoorBoost);
        }
      } else if ((obj.isLine || obj.isLineSegments) && obj.geometry && obj.material) {
        overlayLines.push(obj);
      } else if (obj.isSprite && obj.material && obj.material.map) {
        overlaySprites.push(obj);
      }
      const kids = obj.children;
      for (let i = 0; i < kids.length; i++) visit(kids[i]);
    };
    visit(scene);

    // 2.5. Fast Z-Buffer Architectural Crease / Ambient-Occlusion Edge Pass
    // Gently darkens depth discontinuities so white cabinets, walls, baseboards & furniture pop cleanly!
    for (let y = 1; y < fh - 1; y++) {
      const row = y * fw;
      for (let x = 1; x < fw - 1; x++) {
        const idx = row + x;
        const zc = zBuf[idx];
        if (zc <= 0) continue;
        const dx = Math.abs(zc - zBuf[idx + 1]) + Math.abs(zc - zBuf[idx - 1]);
        const dy = Math.abs(zc - zBuf[idx + fw]) + Math.abs(zc - zBuf[idx - fw]);
        const edge = (dx + dy) / zc;
        if (edge > 0.055) {
          const factor = edge > 0.14 ? 0.78 : 0.88;
          const px = colorBuf[idx];
          const r = ((px & 255) * factor) | 0;
          const g = (((px >> 8) & 255) * factor) | 0;
          const b = (((px >> 16) & 255) * factor) | 0;
          colorBuf[idx] = (255 << 24) | (b << 16) | (g << 8) | r;
        }
      }
    }

    // 3. Pass 2: Render TRANSPARENT meshes (glass windows, shower panel, NEC clearance box) testing Z-buffer!
    for (let i = 0; i < transparentMeshes.length; i++) {
      const m = transparentMeshes[i];
      const mat = Array.isArray(m.material) ? m.material[0] : m.material;
      this._rasterizeMesh(m, mat, true, near, halfW, halfH, p, indoorBoost);
    }

    // 4. Blit framebuffer smoothly onto full-resolution screen canvas
    this._fbCtx.putImageData(this._imgData, 0, 0);
    const ctx = this.ctx;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(this._fbCanvas, 0, 0, this.domElement.width, this.domElement.height);

    // 5. Draw crisp vector overlay lines & labels/scope pins on top at full screen resolution
    if (overlayLines.length || overlaySprites.length) {
      const shW = this.domElement.width * 0.5;
      const shH = this.domElement.height * 0.5;
      for (let i = 0; i < overlayLines.length; i++) {
        this._drawLine2D(ctx, overlayLines[i], near, shW, shH, p);
      }
      for (let i = 0; i < overlaySprites.length; i++) {
        this._drawSprite2D(ctx, overlaySprites[i], near, shW, shH, p);
      }
    }
  }

  _rasterizeMesh(mesh, mat, isTransparent, near, halfW, halfH, p, indoorBoost) {
    const geo = mesh.geometry;
    const posAttr = geo.attributes.position;
    if (!posAttr) return;
    const uvAttr = geo.attributes.uv;

    const worldMat = mesh.matrixWorld;
    this._mvMat.multiplyMatrices(this._viewMat, worldMat);

    // Quick view-space bounding-sphere behind-camera cull
    if (!geo.boundingSphere) geo.computeBoundingSphere();
    const bs = geo.boundingSphere;
    if (bs) {
      const mv = this._mvMat.elements;
      const cx = bs.center.x, cy = bs.center.y, cz = bs.center.z;
      const vz = mv[2] * cx + mv[6] * cy + mv[10] * cz + mv[14];
      const maxS = Math.max(mesh.scale.x, mesh.scale.y, mesh.scale.z);
      if (vz - bs.radius * maxS * 1.4 > -near) return;
    }

    const baseCol = mat.color || new THREE.Color(0xffffff);
    const texInfo = mat.map ? this._getTextureData(mat.map) : null;
    const doubleSided = mat.side === THREE.DoubleSide || isTransparent;
    const isEmissive = !!(
      mat.emissive &&
      (mat.emissive.r + mat.emissive.g + mat.emissive.b) > 0.05 &&
      mat.emissiveIntensity > 0.3
    );
    const isExterior = !!(mesh.parent && mesh.parent.name === 'ExteriorEnvironment');
    const alpha = isTransparent ? mat.opacity : 1.0;

    const index = geo.index;
    const triCount = index ? index.count / 3 : posAttr.count / 3;
    const vA = this._vA, vB = this._vB, vC = this._vC;
    const wA = this._wA, wB = this._wB, wC = this._wC;
    const e1 = this._e1, e2 = this._e2, n = this._n;

    for (let t = 0; t < triCount; t++) {
      const i0 = index ? index.getX(t * 3) : t * 3;
      const i1 = index ? index.getX(t * 3 + 1) : t * 3 + 1;
      const i2 = index ? index.getX(t * 3 + 2) : t * 3 + 2;

      vA.fromBufferAttribute(posAttr, i0).applyMatrix4(this._mvMat);
      vB.fromBufferAttribute(posAttr, i1).applyMatrix4(this._mvMat);
      vC.fromBufferAttribute(posAttr, i2).applyMatrix4(this._mvMat);

      if (vA.z > -near && vB.z > -near && vC.z > -near) continue;

      // View-space backface culling
      e1.subVectors(vB, vA);
      e2.subVectors(vC, vA);
      n.crossVectors(e1, e2);
      if (!doubleSided && n.dot(vA) >= 0) continue;

      // World-space face normal for clean directional + ambient shading
      wA.fromBufferAttribute(posAttr, i0).applyMatrix4(worldMat);
      wB.fromBufferAttribute(posAttr, i1).applyMatrix4(worldMat);
      wC.fromBufferAttribute(posAttr, i2).applyMatrix4(worldMat);
      e1.subVectors(wB, wA);
      e2.subVectors(wC, wA);
      n.crossVectors(e1, e2).normalize();

      let shade;
      if (isEmissive) {
        shade = 1.25;
      } else {
        const sunDot = Math.max(0, n.dot(this._sunDir));
        const fillDot = Math.max(0, n.dot(this._fillDir));
        // Rich architectural face contrast (SketchUp/Enscape style) — never clips white walls to #FFFFFF
        const dirBias = 0.08 * n.y + 0.07 * n.x - 0.06 * n.z;
        const raw = 0.56 + dirBias + sunDot * 0.24 + fillDot * 0.10;
        const wallCap = mesh.name.startsWith('Wall_') || mesh.name.startsWith('Partition_') ? 0.84 : 0.90;
        shade = Math.min(wallCap, Math.max(0.32, raw) * (isExterior ? 1.0 : indoorBoost));
      }

      const u0 = uvAttr ? uvAttr.getX(i0) : 0;
      const v0 = uvAttr ? uvAttr.getY(i0) : 0;
      const u1 = uvAttr ? uvAttr.getX(i1) : 0;
      const v1 = uvAttr ? uvAttr.getY(i1) : 0;
      const u2 = uvAttr ? uvAttr.getX(i2) : 0;
      const v2 = uvAttr ? uvAttr.getY(i2) : 0;

      const rawVerts = [
        { x: vA.x, y: vA.y, z: vA.z, u: u0, v: v0 },
        { x: vB.x, y: vB.y, z: vB.z, u: u1, v: v1 },
        { x: vC.x, y: vC.y, z: vC.z, u: u2, v: v2 },
      ];

      const poly = (vA.z > -near || vB.z > -near || vC.z > -near)
        ? this._clipNear(rawVerts, near)
        : rawVerts;

      if (poly.length < 3) continue;

      // Project polygon vertices to screen space with perspective-correct 1/z, u/z, v/z
      const proj = new Array(poly.length);
      for (let k = 0; k < poly.length; k++) {
        const v = poly[k];
        const invZ = 1 / (-v.z);
        proj[k] = {
          sx: ((p[0] * v.x + p[8] * v.z) * invZ + 1) * halfW,
          sy: (1 - (p[5] * v.y + p[9] * v.z) * invZ) * halfH,
          invZ,
          uoz: v.u * invZ,
          voz: v.v * invZ,
        };
      }

      // Fan-triangulate clipped polygon (3 or 4 verts) and rasterize each triangle
      for (let k = 1; k < proj.length - 1; k++) {
        this._drawTriZ(
          proj[0], proj[k], proj[k + 1],
          baseCol, shade, texInfo, isTransparent, alpha,
        );
      }
    }
  }

  _drawTriZ(p0, p1, p2, baseCol, shade, texInfo, isTransparent, alpha) {
    const fw = this._fbW;
    const fh = this._fbH;

    // 2D signed area (twice triangle area)
    const area = (p1.sx - p0.sx) * (p2.sy - p0.sy) - (p2.sx - p0.sx) * (p1.sy - p0.sy);
    if (Math.abs(area) < 0.05) return;

    // Ensure consistent winding for barycentric edge tests
    let a = p0, b = p1, c = p2;
    let invArea = 1 / area;
    if (area < 0) {
      b = p2;
      c = p1;
      invArea = -invArea;
    }

    const minX = Math.max(0, Math.floor(Math.min(a.sx, b.sx, c.sx)));
    const maxX = Math.min(fw - 1, Math.ceil(Math.max(a.sx, b.sx, c.sx)));
    const minY = Math.max(0, Math.floor(Math.min(a.sy, b.sy, c.sy)));
    const maxY = Math.min(fh - 1, Math.ceil(Math.max(a.sy, b.sy, c.sy)));
    if (minX > maxX || minY > maxY) return;

    const colorBuf = this._colorBuf;
    const zBuf = this._zBuf;

    // Edge equation increments
    const a12 = b.sy - c.sy, b12 = c.sx - b.sx;
    const a20 = c.sy - a.sy, b20 = a.sx - c.sx;
    const a01 = a.sy - b.sy, b01 = b.sx - a.sx;

    const startX = minX + 0.5;
    const startY = minY + 0.5;
    let w0Row = (c.sx - b.sx) * (startY - b.sy) - (c.sy - b.sy) * (startX - b.sx);
    let w1Row = (a.sx - c.sx) * (startY - c.sy) - (a.sy - c.sy) * (startX - c.sx);
    let w2Row = (b.sx - a.sx) * (startY - a.sy) - (b.sy - a.sy) * (startX - a.sx);

    const cr = baseCol.r * shade;
    const cg = baseCol.g * shade;
    const cb = baseCol.b * shade;

    // Precompute solid RGBA packed Uint32 when untextured
    const solidR = Math.min(255, Math.max(0, (cr * 255) | 0));
    const solidG = Math.min(255, Math.max(0, (cg * 255) | 0));
    const solidB = Math.min(255, Math.max(0, (cb * 255) | 0));
    const solidPacked = (255 << 24) | (solidB << 16) | (solidG << 8) | solidR;

    const invAlpha = 1 - alpha;

    for (let y = minY; y <= maxY; y++) {
      let w0 = w0Row;
      let w1 = w1Row;
      let w2 = w2Row;
      let idx = y * fw + minX;

      for (let x = minX; x <= maxX; x++, idx++) {
        if (w0 >= 0 && w1 >= 0 && w2 >= 0) {
          const l0 = w0 * invArea;
          const l1 = w1 * invArea;
          const l2 = 1 - l0 - l1;
          const invZ = l0 * a.invZ + l1 * b.invZ + l2 * c.invZ;

          if (invZ > zBuf[idx]) {
            if (!isTransparent) {
              zBuf[idx] = invZ;
              if (texInfo) {
                const z = 1 / invZ;
                const u = (l0 * a.uoz + l1 * b.uoz + l2 * c.uoz) * z * texInfo.repX;
                const v = (1 - (l0 * a.voz + l1 * b.voz + l2 * c.voz) * z) * texInfo.repY;
                const tx = (((u % 1) + 1) % 1 * texInfo.w) | 0;
                const ty = (((v % 1) + 1) % 1 * texInfo.h) | 0;
                const ti = (ty * texInfo.w + tx) << 2;
                const td = texInfo.data;
                const tr = Math.min(255, (td[ti] * cr) | 0);
                const tg = Math.min(255, (td[ti + 1] * cg) | 0);
                const tb = Math.min(255, (td[ti + 2] * cb) | 0);
                colorBuf[idx] = (255 << 24) | (tb << 16) | (tg << 8) | tr;
              } else {
                colorBuf[idx] = solidPacked;
              }
            } else {
              // Alpha blend transparent glass/overlay over existing opaque pixel
              const dst = colorBuf[idx];
              const dr = dst & 255;
              const dg = (dst >> 8) & 255;
              const db = (dst >> 16) & 255;
              const rr = (solidR * alpha + dr * invAlpha) | 0;
              const rg = (solidG * alpha + dg * invAlpha) | 0;
              const rb = (solidB * alpha + db * invAlpha) | 0;
              colorBuf[idx] = (255 << 24) | (rb << 16) | (rg << 8) | rr;
            }
          }
        }
        w0 += a12;
        w1 += a20;
        w2 += a01;
      }
      w0Row += b12;
      w1Row += b20;
      w2Row += b01;
    }
  }

  _drawLine2D(ctx, line, near, halfW, halfH, p) {
    const pos = line.geometry.attributes.position;
    if (!pos || pos.count < 2) return;
    this._mvMat.multiplyMatrices(this._viewMat, line.matrixWorld);
    ctx.strokeStyle = line.material.color ? `#${line.material.color.getHexString()}` : '#38bdf8';
    ctx.lineWidth = 1.8 * this.pixelRatio;
    const step = line.isLineSegments ? 2 : 1;

    for (let i = 0; i < pos.count - 1; i += step) {
      this._vA.fromBufferAttribute(pos, i).applyMatrix4(this._mvMat);
      this._vB.fromBufferAttribute(pos, i + 1).applyMatrix4(this._mvMat);
      if (this._vA.z > -near && this._vB.z > -near) continue;

      let a = { x: this._vA.x, y: this._vA.y, z: this._vA.z };
      let b = { x: this._vB.x, y: this._vB.y, z: this._vB.z };
      if (a.z > -near) {
        const t = (-near - b.z) / (a.z - b.z);
        a = { x: b.x + (a.x - b.x) * t, y: b.y + (a.y - b.y) * t, z: -near };
      } else if (b.z > -near) {
        const t = (-near - a.z) / (b.z - a.z);
        b = { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, z: -near };
      }
      const x1 = ((p[0] * a.x) / -a.z + 1) * halfW;
      const y1 = (1 - (p[5] * a.y) / -a.z) * halfH;
      const x2 = ((p[0] * b.x) / -b.z + 1) * halfW;
      const y2 = (1 - (p[5] * b.y) / -b.z) * halfH;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }
  }

  _drawSprite2D(ctx, sprite, near, halfW, halfH, p) {
    const img = sprite.material.map.image;
    if (!img) return;
    this._vA.set(0, 0, 0).applyMatrix4(sprite.matrixWorld).applyMatrix4(this._viewMat);
    if (this._vA.z > -near) return;
    const invZ = 1 / (-this._vA.z);
    const sx = (p[0] * this._vA.x * invZ + 1) * halfW;
    const sy = (1 - p[5] * this._vA.y * invZ) * halfH;
    const w = Math.min(260 * this.pixelRatio, sprite.scale.x * p[0] * invZ * halfW);
    const h = Math.min(120 * this.pixelRatio, sprite.scale.y * p[5] * invZ * halfH);
    if (w < 4 || h < 4) return;
    ctx.drawImage(img, sx - w * 0.5, sy - h * 0.5, w, h);
  }
}
