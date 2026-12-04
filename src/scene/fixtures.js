import * as THREE from 'three';
import { IN, PLAN, RECESSED_LIGHTS } from '../plan.js';
import { addBoxIn } from './architecture.js';
import { createQuartzTexture } from '../textures.js';

export function buildFixtures(scene, ceilingGroup) {
  const fixturesGroup = new THREE.Group();
  fixturesGroup.name = 'FixturesAndAppliances';
  scene.add(fixturesGroup);

  // Separate group for ceiling-mounted cans/fan so they hide with ceiling
  const ceilingFixturesGroup = new THREE.Group();
  ceilingFixturesGroup.name = 'CeilingFixtures';
  ceilingGroup.add(ceilingFixturesGroup);

  const fixtureColliders = [];
  const interactiveSwitches = [];
  const lightCircuits = {
    main: { on: true, name: 'Main Room Cans (MR-1..6)', emitters: [], lights: [] },
    kitchen: { on: true, name: 'Kitchen Cans (KT-1..3)', emitters: [], lights: [] },
    bath: { on: true, name: 'Bath Cans (BA-1, BA-2)', emitters: [], lights: [] },
    fan: { on: false, name: 'Bath Exhaust Fan (EF)', emitters: [], lights: [] },
    guest_closet: { on: true, name: 'Guest Closet (GC-1)', emitters: [], lights: [] },
    owners_closet: { on: true, name: "Owner's Closet (OC-1)", emitters: [], lights: [] },
  };

  const quartzTex = createQuartzTexture();
  const mats = {
    cabinetWhite: new THREE.MeshStandardMaterial({ color: 0xfafaf8, roughness: 0.42, metalness: 0.02 }),
    cabinetInset: new THREE.MeshStandardMaterial({ color: 0xf0f1ee, roughness: 0.5, metalness: 0.02 }),
    quartz: new THREE.MeshStandardMaterial({ map: quartzTex, roughness: 0.22, metalness: 0.05 }),
    stainless: new THREE.MeshStandardMaterial({ color: 0xcbd1d7, roughness: 0.28, metalness: 0.82 }),
    chrome: new THREE.MeshStandardMaterial({ color: 0xe2e7ec, roughness: 0.16, metalness: 0.92 }),
    darkGlass: new THREE.MeshStandardMaterial({ color: 0x16191e, roughness: 0.14, metalness: 0.25 }),
    ceramic: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.16, metalness: 0.04 }),
    panelGray: new THREE.MeshStandardMaterial({ color: 0x8a929b, roughness: 0.48, metalness: 0.5 }),
    switchPlate: new THREE.MeshStandardMaterial({ color: 0xf8f8f6, roughness: 0.45, metalness: 0.05 }),
    mirrorGlass: new THREE.MeshStandardMaterial({ color: 0xdbe9f2, roughness: 0.05, metalness: 0.92 }),
    showerGlass: new THREE.MeshStandardMaterial({
      color: 0xe6f7ff,
      transparent: true,
      opacity: 0.28,
      roughness: 0.08,
      metalness: 0.12,
      depthWrite: false,
    }),
    woodFrame: new THREE.MeshStandardMaterial({ color: 0xcab08d, roughness: 0.6 }),
    condenserGray: new THREE.MeshStandardMaterial({ color: 0x6f777f, roughness: 0.65, metalness: 0.4 }),
    darkGrille: new THREE.MeshStandardMaterial({ color: 0x252a30, roughness: 0.7, metalness: 0.3 }),
    canTrimBlack: new THREE.MeshStandardMaterial({ color: 0x1f2226, roughness: 0.5, metalness: 0.2 }),
  };

  const fOpts = { colliders: fixtureColliders, colliderTag: 'fixture' };

  // =========================================================================
  // 1. KITCHEN CABINETS, QUARTZ COUNTERS & APPLIANCES (Tag 4, Note N6)
  // =========================================================================
  // East run base cabinets (x: 0..24, z: 0..95.25) — split around recessed sink cutout (z: 36..62)
  addBoxIn(fixturesGroup, 0.2, 23.5, 4, 34.5, 0.2, 36.0, mats.cabinetWhite, { ...fOpts, name: 'Kitchen_Base_East_S' });
  addBoxIn(fixturesGroup, 0.2, 23.5, 4, 34.5, 62.0, 95.0, mats.cabinetWhite, { ...fOpts, name: 'Kitchen_Base_East_N' });
  // Under-sink cabinet bay (stops below 8"-deep sink basin so there is zero z-fighting!)
  addBoxIn(fixturesGroup, 0.2, 23.5, 4, 26.2, 36.0, 62.0, mats.cabinetWhite, { ...fOpts, name: 'Kitchen_Base_UnderSink' });
  addBoxIn(fixturesGroup, 21.0, 23.5, 26.2, 34.5, 36.0, 62.0, mats.cabinetWhite, { castShadow: false });
  addBoxIn(fixturesGroup, 0.2, 4.2, 26.2, 34.5, 36.0, 62.0, mats.cabinetWhite, { castShadow: false });
  addBoxIn(fixturesGroup, 0.2, 20.5, 0, 4, 0.2, 95.0, mats.cabinetInset, { castShadow: false });

  // East quartz countertop (clean rectangular cutout around sink z: 36..62, x: 4.2..21.0)
  addBoxIn(fixturesGroup, 0, 24.8, 34.5, 36.0, 0, 36.0, mats.quartz, { name: 'Counter_East_S' });
  addBoxIn(fixturesGroup, 0, 24.8, 34.5, 36.0, 62.0, 95.25, mats.quartz, { name: 'Counter_East_N' });
  addBoxIn(fixturesGroup, 0, 4.2, 34.5, 36.0, 36.0, 62.0, mats.quartz);
  addBoxIn(fixturesGroup, 21.0, 24.8, 34.5, 36.0, 36.0, 62.0, mats.quartz);
  // East backsplash
  addBoxIn(fixturesGroup, 0, 0.8, 36.0, 40.5, 0, 95.25, mats.quartz, { castShadow: false });

  // Deep Recessed 5-Sided Undermount Stainless Steel Kitchen Sink (under East window, center z=49")
  const sinkT = 0.5;
  addBoxIn(fixturesGroup, 4.2, 21.0, 26.3, 26.9, 36.0, 62.0, mats.stainless, { name: 'Kitchen_Sink_Bottom' });
  addBoxIn(fixturesGroup, 4.2, 4.2 + sinkT, 26.9, 34.5, 36.0, 62.0, mats.stainless, { name: 'Kitchen_Sink_WallE' });
  addBoxIn(fixturesGroup, 21.0 - sinkT, 21.0, 26.9, 34.5, 36.0, 62.0, mats.stainless, { name: 'Kitchen_Sink_WallW' });
  addBoxIn(fixturesGroup, 4.2, 21.0, 26.9, 34.5, 36.0, 36.0 + sinkT, mats.stainless, { name: 'Kitchen_Sink_WallS' });
  addBoxIn(fixturesGroup, 4.2, 21.0, 26.9, 34.5, 62.0 - sinkT, 62.0, mats.stainless, { name: 'Kitchen_Sink_WallN' });
  // Stainless drain basket & dark drain center at bottom of basin
  const sinkDrainRing = new THREE.Mesh(new THREE.CylinderGeometry(IN(2.0), IN(2.0), IN(0.12), 20), mats.chrome);
  sinkDrainRing.position.set(IN(12.6), IN(26.95), IN(49.0));
  fixturesGroup.add(sinkDrainRing);
  const sinkDrainHole = new THREE.Mesh(new THREE.CylinderGeometry(IN(1.2), IN(1.2), IN(0.14), 18), mats.darkGrille);
  sinkDrainHole.position.set(IN(12.6), IN(26.96), IN(49.0));
  fixturesGroup.add(sinkDrainHole);

  // Gooseneck kitchen faucet with side lever handle
  const faucetGroup = new THREE.Group();
  faucetGroup.position.set(IN(2.5), IN(36.0), IN(49.0));
  const fBase = new THREE.Mesh(new THREE.CylinderGeometry(IN(1.0), IN(1.1), IN(0.8), 16), mats.chrome);
  fBase.position.y = IN(0.4);
  faucetGroup.add(fBase);
  const fStem = new THREE.Mesh(new THREE.CylinderGeometry(IN(0.42), IN(0.48), IN(11.0), 14), mats.chrome);
  fStem.position.y = IN(5.8);
  faucetGroup.add(fStem);
  const fArc = new THREE.Mesh(new THREE.TorusGeometry(IN(3.8), IN(0.4), 10, 20, Math.PI), mats.chrome);
  fArc.position.set(IN(3.8), IN(11.0), 0);
  faucetGroup.add(fArc);
  const fHandle = new THREE.Mesh(new THREE.CylinderGeometry(IN(0.22), IN(0.22), IN(3.4), 10), mats.chrome);
  fHandle.rotation.x = Math.PI * 0.35;
  fHandle.position.set(IN(0.5), IN(2.8), IN(2.2));
  faucetGroup.add(fHandle);
  fixturesGroup.add(faucetGroup);

  // Shaker cabinet door fronts + pulls on East base
  for (let z = 28; z < 92; z += 18) {
    addBoxIn(fixturesGroup, 23.5, 24.2, 5.5, 33.0, z, Math.min(z + 16.5, 94.0), mats.cabinetInset, { castShadow: false });
    addBoxIn(fixturesGroup, 24.2, 25.0, 27.5, 31.5, z + 2, z + 2.6, mats.chrome, { castShadow: false });
  }

  // South run base cabinets (stops strictly at x=116.1" panel edge!)
  // Prep base cabinet (x: 24..42)
  addBoxIn(fixturesGroup, 24, 42, 4, 34.5, 0.2, 23.5, mats.cabinetWhite, { ...fOpts, name: 'Kitchen_Base_South1' });
  addBoxIn(fixturesGroup, 24, 42, 0, 4, 0.2, 20.5, mats.cabinetInset, { castShadow: false });
  addBoxIn(fixturesGroup, 24, 42, 34.5, 36.0, 0, 24.8, mats.quartz, { name: 'Counter_South1' });
  addBoxIn(fixturesGroup, 24, 42, 36.0, 40.5, 0, 0.8, mats.quartz, { castShadow: false });
  addBoxIn(fixturesGroup, 25, 41, 5.5, 33.0, 23.5, 24.2, mats.cabinetInset, { castShadow: false });

  // 30" Stainless Slide-In Electric Range (x: 42..72, z: 0..26)
  addBoxIn(fixturesGroup, 42.2, 71.8, 0, 35.8, 0.5, 25.8, mats.stainless, { ...fOpts, name: 'Kitchen_Range' });
  addBoxIn(fixturesGroup, 42.2, 71.8, 35.8, 36.4, 0.5, 25.8, mats.darkGlass, { name: 'Range_Cooktop' });
  // 4 Cooktop burner rings
  for (const [bx, bz, rad] of [[49.5, 8.5, 3.6], [64.5, 8.5, 3.0], [49.5, 18.5, 3.0], [64.5, 18.5, 4.0]]) {
    const ring = new THREE.Mesh(new THREE.RingGeometry(IN(rad - 0.35), IN(rad), 24), mats.stainless);
    ring.rotation.x = -Math.PI * 0.5;
    ring.position.set(IN(bx), IN(36.5), IN(bz));
    fixturesGroup.add(ring);
  }
  // Oven glass window & handle
  addBoxIn(fixturesGroup, 46.5, 67.5, 10.0, 25.0, 25.8, 26.2, mats.darkGlass, { castShadow: false });
  addBoxIn(fixturesGroup, 46.0, 68.0, 28.5, 29.6, 26.2, 27.6, mats.chrome, { castShadow: false });

  // Narrow base cabinet between range & fridge (x: 72..84)
  addBoxIn(fixturesGroup, 72, 84, 4, 34.5, 0.2, 23.5, mats.cabinetWhite, { ...fOpts, name: 'Kitchen_Base_South2' });
  addBoxIn(fixturesGroup, 72, 84, 0, 4, 0.2, 20.5, mats.cabinetInset, { castShadow: false });
  addBoxIn(fixturesGroup, 72, 84, 34.5, 36.0, 0, 24.8, mats.quartz, { name: 'Counter_South2' });
  addBoxIn(fixturesGroup, 72, 84, 36.0, 40.5, 0, 0.8, mats.quartz, { castShadow: false });

  // 31" Stainless Refrigerator (x: 84.5..115.5 — strictly west of 116.1" panel clearance!)
  addBoxIn(fixturesGroup, 84.5, 115.5, 0.5, 69.0, 1.0, 29.0, mats.stainless, { ...fOpts, name: 'Kitchen_Refrigerator' });
  // Door seam lines & handles
  addBoxIn(fixturesGroup, 99.7, 100.3, 24.0, 68.8, 29.0, 29.3, mats.darkGrille, { castShadow: false });
  addBoxIn(fixturesGroup, 84.6, 115.4, 23.5, 24.2, 29.0, 29.3, mats.darkGrille, { castShadow: false });
  addBoxIn(fixturesGroup, 97.4, 98.2, 34.0, 56.0, 29.2, 30.8, mats.chrome, { castShadow: false });
  addBoxIn(fixturesGroup, 101.8, 102.6, 34.0, 56.0, 29.2, 30.8, mats.chrome, { castShadow: false });
  addBoxIn(fixturesGroup, 91.0, 109.0, 19.5, 20.3, 29.2, 30.8, mats.chrome, { castShadow: false });

  // Upper Cabinets (y: 54..90)
  addBoxIn(fixturesGroup, 0.2, 12.5, 54, 90, 0.2, 18.0, mats.cabinetWhite, { name: 'Upper_East_S' });
  addBoxIn(fixturesGroup, 0.2, 12.5, 54, 90, 80.0, 95.0, mats.cabinetWhite, { name: 'Upper_East_N' });
  addBoxIn(fixturesGroup, 12.5, 42.0, 54, 90, 0.2, 12.5, mats.cabinetWhite, { name: 'Upper_South_1' });
  addBoxIn(fixturesGroup, 72.0, 84.0, 54, 90, 0.2, 12.5, mats.cabinetWhite, { name: 'Upper_South_2' });
  addBoxIn(fixturesGroup, 84.0, 115.5, 70.5, 90, 0.2, 24.0, mats.cabinetWhite, { name: 'Upper_OverFridge' });
  // Over-the-range stainless microwave / vent hood
  addBoxIn(fixturesGroup, 42.2, 71.8, 54.0, 71.0, 0.2, 15.0, mats.stainless, { name: 'Kitchen_OTR_Microwave' });
  addBoxIn(fixturesGroup, 45.0, 62.5, 56.5, 68.5, 15.0, 15.3, mats.darkGlass, { castShadow: false });
  addBoxIn(fixturesGroup, 42.2, 71.8, 71.0, 90.0, 0.2, 12.5, mats.cabinetWhite, { name: 'Upper_OverRange' });

  // =========================================================================
  // 2. BATHROOM FIXTURES (Tags 5, 6, 12 — Toilet, 30" Vanity, Shower)
  // =========================================================================
  // American Standard Rumson Toilet (East wall x=0, facing West, 30-1/4" projection, centered z=121.25")
  const toiletZ = 121.25;
  const toilet = new THREE.Group();
  toilet.name = 'Bath_Toilet_Rumson';
  toilet.position.set(0, 0, IN(toiletZ));
  // Rear tank (x: 1..9.5, y: 15..30.5)
  addBoxIn(toilet, 1.0, 9.5, 15.0, 30.5, -8.5, 8.5, mats.ceramic);
  addBoxIn(toilet, 0.7, 9.9, 30.5, 31.6, -8.9, 8.9, mats.ceramic);
  // Chrome flush handle
  addBoxIn(toilet, 8.5, 10.0, 27.5, 28.3, 8.5, 10.5, mats.chrome, { castShadow: false });
  // Pedestal base
  const ped = new THREE.Mesh(new THREE.CylinderGeometry(IN(5.5), IN(6.5), IN(14.5), 20), mats.ceramic);
  ped.position.set(IN(16.0), IN(7.25), 0);
  ped.scale.set(1.4, 1, 0.85);
  ped.castShadow = true;
  toilet.add(ped);
  // Elongated bowl + closed lid reaching 30.25" from East wall
  const bowl = new THREE.Mesh(new THREE.CylinderGeometry(IN(8.2), IN(6.0), IN(6.0), 24), mats.ceramic);
  bowl.position.set(IN(19.0), IN(13.5), 0);
  bowl.scale.set(1.37, 1, 0.88);
  bowl.castShadow = true;
  toilet.add(bowl);
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(IN(7.8), IN(7.8), IN(1.1), 24), mats.ceramic);
  lid.position.set(IN(19.4), IN(17.0), 0);
  lid.scale.set(1.36, 1, 0.86);
  toilet.add(lid);
  fixturesGroup.add(toilet);
  fixtureColliders.push({
    xMin: IN(0),
    xMax: IN(30.25),
    yMin: 0,
    yMax: IN(32),
    zMin: IN(toiletZ - 9.5),
    zMax: IN(toiletZ + 9.5),
    tag: 'fixture',
  });

  // 30" Wide × 21" Deep Vanity on new Bath West wall (x: 52.25..73.25, z: 106.25..136.25)
  // Exact 22.0" clear space between toilet front (30.25") and vanity front (52.25")!
  addBoxIn(fixturesGroup, 52.75, 73.2, 4.0, 33.0, 106.25, 136.25, mats.cabinetWhite, { ...fOpts, name: 'Bath_Vanity_30in' });
  addBoxIn(fixturesGroup, 55.0, 73.2, 0, 4.0, 106.5, 136.0, mats.cabinetInset, { castShadow: false });
  // Vanity quartz top & backsplash
  addBoxIn(fixturesGroup, 52.25, 73.25, 33.0, 34.4, 106.0, 136.5, mats.quartz, { name: 'Bath_Vanity_Top' });
  addBoxIn(fixturesGroup, 72.5, 73.25, 34.4, 38.4, 106.0, 136.5, mats.quartz, { castShadow: false });
  // Shaker door panels + pulls on vanity front
  addBoxIn(fixturesGroup, 52.1, 52.75, 6.0, 31.0, 107.5, 120.5, mats.cabinetInset, { castShadow: false });
  addBoxIn(fixturesGroup, 52.1, 52.75, 6.0, 31.0, 122.0, 135.0, mats.cabinetInset, { castShadow: false });
  addBoxIn(fixturesGroup, 51.3, 52.1, 25.0, 29.0, 119.0, 119.6, mats.chrome, { castShadow: false });
  addBoxIn(fixturesGroup, 51.3, 52.1, 25.0, 29.0, 123.0, 123.6, mats.chrome, { castShadow: false });
  // Ceramic oval sink basin & chrome faucet
  const basin = new THREE.Mesh(new THREE.CylinderGeometry(IN(7.2), IN(5.5), IN(1.0), 24), mats.ceramic);
  basin.scale.set(0.78, 1, 1.15);
  basin.position.set(IN(62.2), IN(34.3), IN(121.25));
  fixturesGroup.add(basin);
  const vFaucet = new THREE.Mesh(new THREE.CylinderGeometry(IN(0.45), IN(0.55), IN(5.2), 14), mats.chrome);
  vFaucet.position.set(IN(69.5), IN(37.0), IN(121.25));
  fixturesGroup.add(vFaucet);
  addBoxIn(fixturesGroup, 65.2, 69.8, 38.8, 39.6, 120.8, 121.7, mats.chrome, { castShadow: false });

  // Framed Mirror & Vanity Light Bar above 30" Vanity
  addBoxIn(fixturesGroup, 72.2, 73.1, 44.0, 74.0, 108.5, 134.0, mats.woodFrame, { name: 'Bath_Mirror_Frame', castShadow: false });
  addBoxIn(fixturesGroup, 72.0, 72.3, 45.5, 72.5, 110.0, 132.5, mats.mirrorGlass, { name: 'Bath_Mirror', castShadow: false });
  addBoxIn(fixturesGroup, 71.2, 73.1, 77.0, 80.5, 112.0, 130.5, mats.chrome, { name: 'Bath_Vanity_Sconce', castShadow: false });

  // Walk-In Shower Fixtures (Tag 6, N8, N13)
  // West-wall pressure-balance mixing valve (y=46") & showerhead (y=80") at x=57.5", z=165"
  const valvePlate = new THREE.Mesh(new THREE.CylinderGeometry(IN(3.2), IN(3.2), IN(0.6), 24), mats.chrome);
  valvePlate.rotation.z = Math.PI * 0.5;
  valvePlate.position.set(IN(57.4), IN(46.0), IN(165.0));
  fixturesGroup.add(valvePlate);
  const valveHandle = new THREE.Mesh(new THREE.BoxGeometry(IN(2.6), IN(1.0), IN(4.2)), mats.chrome);
  valveHandle.position.set(IN(56.0), IN(46.0), IN(166.0));
  fixturesGroup.add(valveHandle);
  // Shower arm + rain head on West wall
  addBoxIn(fixturesGroup, 49.0, 57.6, 79.5, 80.3, 164.6, 165.4, mats.chrome, { castShadow: false });
  const showerHead = new THREE.Mesh(new THREE.CylinderGeometry(IN(4.2), IN(3.6), IN(0.8), 24), mats.chrome);
  showerHead.position.set(IN(49.0), IN(78.8), IN(165.0));
  showerHead.rotation.z = 0.25;
  fixturesGroup.add(showerHead);
  // Relocated Shower Drain (10" from West wall = x=48", toward South curb z=158", Note N13)
  const drain = new THREE.Mesh(new THREE.CylinderGeometry(IN(2.2), IN(2.2), IN(0.15), 20), mats.chrome);
  drain.position.set(IN(48.0), IN(0.28), IN(158.0));
  fixturesGroup.add(drain);
  // Recessed shower shampoo niche on North shower wall
  addBoxIn(fixturesGroup, 20.0, 38.0, 44.0, 58.0, 184.2, 184.9, mats.quartz, { name: 'Shower_Niche', castShadow: false });
  // Half-width Frameless Glass Splash Panel (West half of curb, leaving 28" East walk-in entry open!)
  addBoxIn(fixturesGroup, 28.0, 57.6, 5.75, 84.0, 144.2, 144.7, mats.showerGlass, {
    ...fOpts,
    name: 'Shower_Glass_Panel',
    castShadow: false,
    receiveShadow: false,
  });
  addBoxIn(fixturesGroup, 28.0, 57.6, 5.75, 6.8, 143.9, 145.0, mats.chrome, { castShadow: false });
  addBoxIn(fixturesGroup, 56.8, 57.6, 5.75, 84.0, 143.9, 145.0, mats.chrome, { castShadow: false });

  // =========================================================================
  // 3. CLOSET SHELVING & RODS
  // =========================================================================
  // Guest Closet shelf + rod along North wall
  addBoxIn(fixturesGroup, 77.0, 129.2, 68.0, 69.2, 130.0, 142.5, mats.cabinetWhite, { name: 'GuestCloset_Shelf' });
  const gcRod = new THREE.Mesh(new THREE.CylinderGeometry(IN(0.6), IN(0.6), IN(52.0), 12), mats.chrome);
  gcRod.rotation.z = Math.PI * 0.5;
  gcRod.position.set(IN(103.1), IN(64.5), IN(134.5));
  fixturesGroup.add(gcRod);

  // =========================================================================
  // 4. ELECTRICAL PANEL, RECESSED CANS (13), SWITCHES & EXHAUST FAN
  // =========================================================================
  // Existing Recessed Electrical Panel (South wall, x: 116.1..130.5, y: 42..68)
  const pn = PLAN.panel;
  addBoxIn(fixturesGroup, pn.xStart, pn.xEnd, pn.yBottom, pn.yTop, 0, 0.75, mats.panelGray, {
    name: 'Electrical_Panel',
    castShadow: false,
  });
  addBoxIn(fixturesGroup, pn.xStart + 1.2, pn.xEnd - 1.2, pn.yBottom + 1.5, pn.yTop - 1.5, 0.75, 1.0, mats.stainless, {
    castShadow: false,
  });

  // 13 IC-Rated Recessed LED Cans in the 10'-1" ceiling plane
  const H = PLAN.ceilingIn;
  for (const can of RECESSED_LIGHTS) {
    const trim = new THREE.Mesh(new THREE.CylinderGeometry(IN(3.2), IN(3.2), IN(0.6), 20), mats.canTrimBlack);
    trim.position.set(IN(can.x), IN(H - 0.15), IN(can.z));
    ceilingFixturesGroup.add(trim);

    const lensMat = new THREE.MeshStandardMaterial({
      color: 0xfff8eb,
      emissive: new THREE.Color(0xfff1d6),
      emissiveIntensity: 1.5,
      roughness: 0.2,
    });
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(IN(2.3), IN(2.3), IN(0.35), 18), lensMat);
    lens.position.set(IN(can.x), IN(H - 0.35), IN(can.z));
    ceilingFixturesGroup.add(lens);

    lightCircuits[can.circuit].emitters.push(lensMat);
  }

  // Real Three.js Interior PointLights grouped by circuit (smooth, realistic warm-white 3000K glow)
  const addZoneLight = (circuit, xIn, yIn, zIn, intensity, distance) => {
    const pt = new THREE.PointLight(0xfff3de, intensity, distance, 1.4);
    pt.position.set(IN(xIn), IN(yIn), IN(zIn));
    scene.add(pt);
    lightCircuits[circuit].lights.push({ light: pt, baseIntensity: intensity });
  };
  addZoneLight('main', 204, H - 14, 58, 1.6, 8.5);
  addZoneLight('main', 204, H - 14, 134, 1.6, 8.5);
  addZoneLight('kitchen', 64, H - 14, 48, 1.5, 6.5);
  addZoneLight('bath', 36, H - 14, 136, 1.5, 5.0);
  addZoneLight('guest_closet', 103, H - 14, 121, 0.9, 3.2);
  addZoneLight('owners_closet', 98, H - 14, 166, 0.9, 3.2);

  // Bathroom Exhaust Fan (EF, Tag 12) in ceiling
  const fanHousing = addBoxIn(ceilingFixturesGroup, 33, 43, H - 0.7, H, 117, 127, mats.switchPlate, {
    name: 'Bath_Exhaust_Fan',
    castShadow: false,
  });
  const fanBlades = new THREE.Group();
  fanBlades.position.set(IN(38), IN(H - 0.8), IN(122));
  for (let i = 0; i < 4; i++) {
    const blade = new THREE.Mesh(new THREE.BoxGeometry(IN(6.5), IN(0.15), IN(1.4)), mats.panelGray);
    blade.rotation.y = (i * Math.PI) / 4;
    fanBlades.add(blade);
  }
  ceilingFixturesGroup.add(fanBlades);

  // Ceiling Smoke Alarm (SD SM-1, Note N4)
  const smBody = new THREE.Mesh(new THREE.CylinderGeometry(IN(2.6), IN(2.8), IN(1.4), 20), mats.switchPlate);
  smBody.position.set(IN(195), IN(H - 0.7), IN(92));
  ceilingFixturesGroup.add(smBody);
  const smLed = new THREE.Mesh(
    new THREE.SphereGeometry(IN(0.25), 8, 8),
    new THREE.MeshBasicMaterial({ color: 0x22c55e }),
  );
  smLed.position.set(IN(196.2), IN(H - 1.45), IN(92));
  ceilingFixturesGroup.add(smLed);

  // Interactive Wall Switches (48" AFF per Electrical Legend)
  const createWallSwitch = ({ id, name, circuitKey, xIn, yIn = 48, zIn, facing }) => {
    const grp = new THREE.Group();
    grp.name = `Switch_${id}`;
    grp.position.set(IN(xIn), IN(yIn), IN(zIn));

    // Rotate so +Z of switch faces into the room
    if (facing === 'S') grp.rotation.y = Math.PI;     // on North wall facing South (-Z)
    else if (facing === 'N') grp.rotation.y = 0;      // on South wall facing North (+Z)
    else if (facing === 'E') grp.rotation.y = -Math.PI * 0.5; // on West wall facing East (-X)
    else if (facing === 'W') grp.rotation.y = Math.PI * 0.5;  // on East wall facing West (+X)

    const plate = new THREE.Mesh(new THREE.BoxGeometry(IN(3.2), IN(4.8), IN(0.35)), mats.switchPlate);
    grp.add(plate);

    const rocker = new THREE.Mesh(new THREE.BoxGeometry(IN(1.4), IN(2.6), IN(0.55)), mats.ceramic);
    rocker.position.z = IN(0.25);
    grp.add(rocker);

    const indicatorMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const led = new THREE.Mesh(new THREE.BoxGeometry(IN(0.9), IN(0.22), IN(0.15)), indicatorMat);
    led.position.set(0, -IN(1.6), IN(0.28));
    grp.add(led);

    // Larger invisible hit target so clicking switches feels effortless in FPS mode
    const hitbox = new THREE.Mesh(
      new THREE.BoxGeometry(IN(5.5), IN(6.5), IN(2.0)),
      new THREE.MeshBasicMaterial({ visible: false }),
    );
    grp.add(hitbox);

    fixturesGroup.add(grp);

    const ctrl = {
      id,
      name,
      circuitKey,
      rocker,
      indicatorMat,
      hitbox,
      syncVisual() {
        const isOn = lightCircuits[circuitKey].on;
        rocker.rotation.x = isOn ? -0.22 : 0.22;
        indicatorMat.color.setHex(isOn ? 0x38bdf8 : 0x64748b);
      },
      toggle() {
        setCircuitState(circuitKey, !lightCircuits[circuitKey].on);
      },
    };
    hitbox.userData.interactable = {
      type: 'switch',
      sw: ctrl,
      label: () => `${lightCircuits[circuitKey].on ? 'Turn OFF' : 'Turn ON'} ${name}`,
    };
    interactiveSwitches.push(ctrl);
    return ctrl;
  };

  // S-ENT (2-gang at North wall East of entry door): Main Room & Kitchen switches
  createWallSwitch({ id: 'S-ENT-MR', name: 'Main Room Lights (S-ENT)', circuitKey: 'main', xIn: 205.5, zIn: 185.0, facing: 'S' });
  createWallSwitch({ id: 'S-ENT-KT', name: 'Kitchen Lights (S-ENT)', circuitKey: 'kitchen', xIn: 201.5, zIn: 185.0, facing: 'S' });
  // S-BA (2-gang inside Bathroom on West wall near pocket door): Bath Lights & Exhaust Fan
  createWallSwitch({ id: 'S-BA-LT', name: 'Bathroom Lights (S-BA)', circuitKey: 'bath', xIn: 73.1, zIn: 102.5, facing: 'E' });
  createWallSwitch({ id: 'S-BA-FN', name: 'Bath Exhaust Fan (S-BA)', circuitKey: 'fan', xIn: 73.1, zIn: 106.0, facing: 'E' });
  // S-GC (1-gang outside Guest Closet South wall)
  createWallSwitch({ id: 'S-GC', name: 'Guest Closet Light (S-GC)', circuitKey: 'guest_closet', xIn: 124.5, zIn: 95.1, facing: 'S' });
  // S-OC (1-gang outside Owner's Closet West wall)
  createWallSwitch({ id: 'S-OC', name: "Owner's Closet Light (S-OC)", circuitKey: 'owners_closet', xIn: 134.1, zIn: 148.5, facing: 'W' });

  // Subtle wall receptacles per Electrical Legend (18" AFF duplex, 44" kitchen GFCI)
  const addOutlet = (xIn, yIn, zIn, rotY = 0) => {
    const o = new THREE.Mesh(new THREE.BoxGeometry(IN(2.8), IN(4.5), IN(0.3)), mats.switchPlate);
    o.position.set(IN(xIn), IN(yIn), IN(zIn));
    o.rotation.y = rotY;
    fixturesGroup.add(o);
  };
  addOutlet(264, 18, 185.1, Math.PI);        // R-N1
  addOutlet(164, 18, 185.1, Math.PI);        // R-N2
  addOutlet(285.8, 18, 42, -Math.PI * 0.5);  // R-W1
  addOutlet(285.8, 18, 140, -Math.PI * 0.5); // R-W2
  addOutlet(206, 18, 0.2, 0);                // R-S1
  addOutlet(134.2, 18, 122, Math.PI * 0.5);  // R-HALL
  addOutlet(0.3, 44, 24, Math.PI * 0.5);     // K-1 GFCI
  addOutlet(34, 44, 0.3, 0);                 // K-2 GFCI
  addOutlet(78, 44, 0.3, 0);                 // K-3 GFCI
  addOutlet(73.1, 44, 138.5, -Math.PI * 0.5);// R-BA GFCI

  // =========================================================================
  // 5. EXTERIOR MINI-SPLIT CONDENSER UNIT (Ground-level, 1/3 from East/left side)
  //    Centered at x = 95" (286" / 3 ≈ 95.3") against North exterior wall
  // =========================================================================
  const msX1 = 79.0;  // 32" wide slim side-discharge mini-split outdoor unit
  const msX2 = 111.0;
  const msZ1 = PLAN.zNorth + PLAN.extWallIn + 3.5; // 3.5" wall clearance
  const msZ2 = msZ1 + 12.5; // 12.5" slim mini-split depth
  // Rubber vibration riser feet on ground-level concrete pad (y: 1.5..4.0)
  addBoxIn(fixturesGroup, msX1 + 2.5, msX1 + 6.5, 1.5, 4.0, msZ1 + 1.0, msZ2 - 1.0, mats.darkGrille);
  addBoxIn(fixturesGroup, msX2 - 6.5, msX2 - 2.5, 1.5, 4.0, msZ1 + 1.0, msZ2 - 1.0, mats.darkGrille);
  // Off-white powder-coated mini-split cabinet (y: 4.0..30.0)
  addBoxIn(fixturesGroup, msX1, msX2, 4.0, 30.0, msZ1, msZ2, mats.cabinetWhite, {
    ...fOpts,
    name: 'HVAC_MiniSplit_Condenser',
  });
  // Slight top lid overhang
  addBoxIn(fixturesGroup, msX1 - 0.3, msX2 + 0.3, 29.8, 30.8, msZ1 - 0.3, msZ2 + 0.3, mats.cabinetInset, { castShadow: false });
  // Circular front-facing side-discharge fan housing & dark grille (offset left on unit face)
  const fanCx = msX1 + 11.5;
  const fanCy = 17.5;
  const fanRing = new THREE.Mesh(new THREE.CylinderGeometry(IN(8.4), IN(8.4), IN(0.8), 24), mats.darkGrille);
  fanRing.rotation.x = Math.PI * 0.5;
  fanRing.position.set(IN(fanCx), IN(fanCy), IN(msZ2 + 0.25));
  fixturesGroup.add(fanRing);
  // Horizontal louver bars across front fan grille
  for (let dy = -6; dy <= 6; dy += 2.4) {
    const barW = Math.sqrt(Math.max(1, 8.2 * 8.2 - dy * dy)) * 2;
    addBoxIn(fixturesGroup, fanCx - barW * 0.5, fanCx + barW * 0.5, fanCy + dy - 0.2, fanCy + dy + 0.2, msZ2 + 0.55, msZ2 + 0.8, mats.cabinetInset, { castShadow: false });
  }
  // Right-side service valve cover & insulated refrigerant line-set running into white wall channel
  addBoxIn(fixturesGroup, msX2, msX2 + 2.4, 6.0, 14.5, msZ1 + 3.0, msZ2 - 2.5, mats.cabinetInset, { castShadow: false });
  addBoxIn(fixturesGroup, msX2 + 1.0, msX2 + 4.5, 9.0, 11.5, PLAN.zNorth + PLAN.extWallIn, msZ1 + 6.0, mats.darkGrille, { castShadow: false });
  // Vertical white line-set hide-a-line cover up the North stucco wall
  addBoxIn(fixturesGroup, msX2 + 1.5, msX2 + 5.0, 9.0, 86.0, PLAN.zNorth + PLAN.extWallIn, PLAN.zNorth + PLAN.extWallIn + 2.2, mats.cabinetWhite, {
    name: 'HVAC_LineSet_Cover',
    castShadow: false,
  });

  function setCircuitState(circuitKey, isOn) {
    const c = lightCircuits[circuitKey];
    if (!c) return;
    c.on = isOn;
    for (const mat of c.emitters) {
      mat.emissiveIntensity = isOn ? 1.5 : 0.0;
      mat.color.setHex(isOn ? 0xfff8eb : 0x55585e);
    }
    for (const entry of c.lights) {
      entry.light.intensity = isOn ? entry.baseIntensity : 0;
    }
    for (const sw of interactiveSwitches) {
      if (sw.circuitKey === circuitKey) sw.syncVisual();
    }
  }

  // Initialize all switch visuals
  for (const key of Object.keys(lightCircuits)) {
    setCircuitState(key, lightCircuits[key].on);
  }

  function update(dt) {
    if (lightCircuits.fan.on) {
      fanBlades.rotation.y += dt * 11.0;
    }
  }

  return {
    fixturesGroup,
    ceilingFixturesGroup,
    fixtureColliders,
    interactiveSwitches,
    lightCircuits,
    setCircuitState,
    update,
  };
}
