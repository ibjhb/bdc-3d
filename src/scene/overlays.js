import * as THREE from 'three';
import { IN, PLAN, SCOPE_TAGS } from '../plan.js';
import { createLabelSprite, createScopePinSprite } from '../textures.js';

export function buildOverlays(scene) {
  const overlayGroup = new THREE.Group();
  overlayGroup.name = 'MeasurementsAndScopeOverlay';
  overlayGroup.visible = false; // toggled by user via HUD / M key
  scene.add(overlayGroup);

  const scopePins = [];

  // Helper: 3D dimension line with end ticks and floating measurement badge
  const addDimension = (p1In, p2In, labelText, color = 0x38bdf8) => {
    const a = new THREE.Vector3(IN(p1In[0]), IN(p1In[1]), IN(p1In[2]));
    const b = new THREE.Vector3(IN(p2In[0]), IN(p2In[1]), IN(p2In[2]));

    const lineMat = new THREE.LineBasicMaterial({ color, depthTest: false, transparent: true, opacity: 0.92 });
    const geo = new THREE.BufferGeometry().setFromPoints([a, b]);
    const line = new THREE.Line(geo, lineMat);
    line.renderOrder = 18;
    overlayGroup.add(line);

    // End ticks
    const dir = new THREE.Vector3().subVectors(b, a).normalize();
    const perp = Math.abs(dir.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(-dir.z, 0, dir.x).normalize();
    const tickLen = IN(3.2);
    for (const pt of [a, b]) {
      const tGeo = new THREE.BufferGeometry().setFromPoints([
        pt.clone().addScaledVector(perp, -tickLen),
        pt.clone().addScaledVector(perp, tickLen),
      ]);
      const tick = new THREE.Line(tGeo, lineMat);
      tick.renderOrder = 18;
      overlayGroup.add(tick);
    }

    const mid = a.clone().add(b).multiplyScalar(0.5);
    mid.y += IN(4.5);
    const sprite = createLabelSprite(labelText, {
      border: `#${color.toString(16).padStart(6, '0')}`,
      fontSize: 30,
      scaleFactor: 0.0024,
    });
    sprite.position.copy(mid);
    overlayGroup.add(sprite);
  };

  // Helper: translucent highlighted clearance volume + wireframe outline
  const addZoneVolume = (xMin, xMax, yMin, yMax, zMin, zMax, color, labelText) => {
    const w = IN(xMax - xMin);
    const h = IN(yMax - yMin);
    const d = IN(zMax - zMin);
    const geo = new THREE.BoxGeometry(w, h, d);
    const mat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.18,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(IN((xMin + xMax) * 0.5), IN((yMin + yMax) * 0.5), IN((zMin + zMax) * 0.5));
    mesh.renderOrder = 15;
    overlayGroup.add(mesh);

    const edges = new THREE.EdgesGeometry(geo);
    const wire = new THREE.LineSegments(
      edges,
      new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.9 }),
    );
    wire.position.copy(mesh.position);
    wire.renderOrder = 16;
    overlayGroup.add(wire);

    if (labelText) {
      const sp = createLabelSprite(labelText, {
        border: `#${color.toString(16).padStart(6, '0')}`,
        fontSize: 28,
        scaleFactor: 0.0023,
      });
      sp.position.set(IN((xMin + xMax) * 0.5), IN(yMax + 6), IN((zMin + zMax) * 0.5));
      overlayGroup.add(sp);
    }
  };

  // =========================================================================
  // 1. KEY FLOOR PLAN DIMENSIONS (Sheet A-1)
  // =========================================================================
  // Overall interior envelope
  addDimension([0, 128, -14], [PLAN.xWest, 128, -14], '23\'-10" INSIDE (E–W, VIF)', 0x38bdf8);
  addDimension([PLAN.xWest + 16, 128, 0], [PLAN.xWest + 16, 128, PLAN.zNorth], '15\'-5 1/4" INSIDE (N–S, VIF)', 0x38bdf8);
  // Kitchen run to panel edge
  addDimension([0, 102, 8], [PLAN.xKitchenEnd, 102, 8], '9\'-8 3/32" TO PANEL EDGE', 0x34d399);
  // Bathroom clear E–W (expanded by 1'-3 1/4")
  addDimension([0, 92, 114], [PLAN.xBathWest, 92, 114], '6\'-1 1/4" BATH CLEAR', 0x22d3ee);
  // Guest Closet interior E–W & N–S (cleanly spaced apart)
  addDimension([PLAN.xGuestEast, 98, 128], [PLAN.xClosetWestIn, 98, 128], '4\'-4 3/4" × 3\'-7" GUEST CLOSET', 0xa78bfa);
  // Shower dimensions
  addDimension([0, 96, 170], [PLAN.xShowerWest, 96, 170], '4\'-10" × 3\'-3" SHOWER', 0x38bdf8);
  // Ceiling height vertical reference
  addDimension([156, 0, 180], [156, PLAN.ceilingIn, 180], '~10\'-1" CEILING (N3)', 0xfbbf24);
  // Entry door width
  addDimension([PLAN.entryDoor.xStart, 92, PLAN.zNorth + 6], [PLAN.entryDoor.xEnd, 92, PLAN.zNorth + 6], '32" ENTRY', 0xf472b6);

  // =========================================================================
  // 2. CODE CLEARANCE & STRUCTURAL HIGHLIGHT ZONES
  // =========================================================================
  // NEC 110.26 Electrical Panel Working Space (30" W × 36" D × 6'-6" H)
  const nec = PLAN.necClearance;
  addZoneVolume(nec.xMin, nec.xMax, 0.5, nec.yMax, nec.zMin, nec.zMax, 0xf59e0b, 'NEC 110.26 • 30"×36" CLEAR');

  // Bathroom Toilet-to-Vanity 22" Clear Zone (21" min required, Note N14)
  addZoneVolume(30.25, 52.25, 0.5, 34.0, 108.0, 134.0, 0x06b6d4, '22" CLEAR (21" MIN)');

  // Existing Wood Post P1 & N-S Overhead Beam/Header (Note N11)
  addZoneVolume(129.5, 134.0, 0.5, PLAN.ceilingIn, 95.5, 99.75, 0xe879f9, 'POST P1 (N11)');
  addZoneVolume(129.0, 134.5, PLAN.ceilingIn - 9, PLAN.ceilingIn, 0, PLAN.zNorth, 0xc084fc, null);

  // Relocated Shower Drain marker (10" from West wall, Note N13)
  const drainRing = new THREE.Mesh(
    new THREE.RingGeometry(IN(2.8), IN(4.2), 24),
    new THREE.MeshBasicMaterial({ color: 0xf97316, side: THREE.DoubleSide, depthTest: false }),
  );
  drainRing.rotation.x = -Math.PI * 0.5;
  drainRing.position.set(IN(48), IN(1.0), IN(158));
  drainRing.renderOrder = 22;
  overlayGroup.add(drainRing);
  const drainLbl = createLabelSprite('RELOCATED DRAIN (10" FROM W)', {
    border: '#f97316',
    fontSize: 24,
    scaleFactor: 0.002,
  });
  drainLbl.position.set(IN(42), IN(12), IN(158));
  overlayGroup.add(drainLbl);

  // =========================================================================
  // 3. INTERACTIVE NUMBERED SCOPE-OF-WORK PINS (Tags 1–12)
  // =========================================================================
  for (const item of SCOPE_TAGS) {
    const sprite = createScopePinSprite(item.tag);
    sprite.position.set(IN(item.posIn.x), IN(item.posIn.y), IN(item.posIn.z));
    sprite.userData.interactable = {
      type: 'scope',
      scopeItem: item,
      label: () => `Inspect Tag #${item.tag}: ${item.title}`,
    };
    overlayGroup.add(sprite);
    scopePins.push(sprite);
  }

  return {
    overlayGroup,
    scopePins,
  };
}
