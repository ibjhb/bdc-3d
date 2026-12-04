import * as THREE from 'three';
import { IN, PLAN } from '../plan.js';
import { addBoxIn } from './architecture.js';
import { createCoastalRugTexture, createBeachArtTexture } from '../textures.js';

export function buildFurniture(scene) {
  const furnitureGroup = new THREE.Group();
  furnitureGroup.name = 'CoastalFurniture';
  scene.add(furnitureGroup);

  const furnitureColliders = [];
  const fOpts = { colliders: furnitureColliders, colliderTag: 'furniture' };

  const rugTex = createCoastalRugTexture();
  const artTex0 = createBeachArtTexture(0);
  const artTex1 = createBeachArtTexture(1);

  const mats = {
    oakLight: new THREE.MeshStandardMaterial({ color: 0xd9c2a3, roughness: 0.62, metalness: 0.02 }),
    whitewashWood: new THREE.MeshStandardMaterial({ color: 0xf1ece3, roughness: 0.58, metalness: 0.02 }),
    linenWhite: new THREE.MeshStandardMaterial({ color: 0xf8f7f3, roughness: 0.92 }),
    coastalBlue: new THREE.MeshStandardMaterial({ color: 0x5c8fa1, roughness: 0.88 }),
    seafoam: new THREE.MeshStandardMaterial({ color: 0x9ec4c5, roughness: 0.88 }),
    sandFabric: new THREE.MeshStandardMaterial({ color: 0xdccbb5, roughness: 0.9 }),
    rug: new THREE.MeshStandardMaterial({ map: rugTex, roughness: 0.95 }),
    tvScreen: new THREE.MeshStandardMaterial({ color: 0x11151a, roughness: 0.16, metalness: 0.3 }),
    tvFrame: new THREE.MeshStandardMaterial({ color: 0x1d2126, roughness: 0.45, metalness: 0.3 }),
    brass: new THREE.MeshStandardMaterial({ color: 0xcab072, roughness: 0.32, metalness: 0.78 }),
    ceramicLamp: new THREE.MeshStandardMaterial({ color: 0x7daab8, roughness: 0.28 }),
    lampShade: new THREE.MeshStandardMaterial({ color: 0xfffaf0, roughness: 0.85, emissive: 0xffe4b5, emissiveIntensity: 0.18 }),
    pottery: new THREE.MeshStandardMaterial({ color: 0xe7ded2, roughness: 0.78 }),
    foliage: new THREE.MeshStandardMaterial({ color: 0x457d52, roughness: 0.68, side: THREE.DoubleSide }),
    curtainSheer: new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.68, roughness: 0.95, side: THREE.DoubleSide }),
    art0: new THREE.MeshStandardMaterial({ map: artTex0, roughness: 0.6 }),
    art1: new THREE.MeshStandardMaterial({ map: artTex1, roughness: 0.6 }),
  };

  // =========================================================================
  // 1. INTERACTIVE QUEEN MURPHY BED & BUILT-IN CABINET (South Wall Main Room)
  //    NEC panel clearance ends at x = 146.1". Cabinet + nightstands span x = 158..274".
  // =========================================================================
  // Woven coastal area rug in front of Murphy bed
  addBoxIn(furnitureGroup, 162, 272, 0.05, 0.35, 22, 112, mats.rug, {
    name: 'Main_Coastal_Rug',
    castShadow: false,
  });

  // Fixed Murphy Bed Wall Cabinet Surround (x: 181..251, z: 0..17, y: 0..90)
  addBoxIn(furnitureGroup, 181, 251, 0, 88, 0.2, 2.0, mats.whitewashWood, { ...fOpts, name: 'Murphy_BackPanel' });
  addBoxIn(furnitureGroup, 181, 184.5, 0, 88, 0.2, 17.5, mats.whitewashWood, { ...fOpts, name: 'Murphy_SideE' });
  addBoxIn(furnitureGroup, 247.5, 251, 0, 88, 0.2, 17.5, mats.whitewashWood, { ...fOpts, name: 'Murphy_SideW' });
  addBoxIn(furnitureGroup, 180.5, 251.5, 86.5, 90.5, 0.2, 18.2, mats.whitewashWood, { name: 'Murphy_CrownTop' });
  // Lower cabinet base plinth below hinge
  addBoxIn(furnitureGroup, 184.5, 247.5, 0, 9.5, 0.2, 16.5, mats.whitewashWood, { ...fOpts, name: 'Murphy_BasePlinth' });

  // Framed Madeira Beach artwork tucked inside the Murphy alcove (revealed when bed is DOWN!)
  addBoxIn(furnitureGroup, 194, 238, 48, 76, 2.0, 3.0, mats.oakLight, { name: 'Art_Frame_Bed', castShadow: false });
  addBoxIn(furnitureGroup, 195.5, 236.5, 49.5, 74.5, 3.0, 3.2, mats.art0, { castShadow: false });

  // Hinged Folding Queen Murphy Bed Assembly (pivots at x=216", y=11", z=15")
  const murphyPivot = new THREE.Group();
  murphyPivot.name = 'Murphy_Bed_Pivot';
  murphyPivot.position.set(IN(216), IN(11.0), IN(15.0));
  furnitureGroup.add(murphyPivot);

  // Structural bed platform (62" wide x 74" long extending +Z; folds up to y=11+74=85" inside cabinet!)
  const bedPlatform = addBoxIn(murphyPivot, -31.0, 31.0, -1.5, 1.5, 0, 74.0, mats.whitewashWood, { name: 'Murphy_Platform' });

  // Underside decorative 2-panel shaker cabinet doors + brushed brass handles (visible when folded UP!)
  const frontDoorE = addBoxIn(murphyPivot, -29.5, -1.2, -2.1, -1.5, 3.0, 71.0, mats.linenWhite, { name: 'Murphy_FrontDoorE', castShadow: false });
  const frontDoorW = addBoxIn(murphyPivot, 1.2, 29.5, -2.1, -1.5, 3.0, 71.0, mats.linenWhite, { name: 'Murphy_FrontDoorW', castShadow: false });
  // Brass vertical handles on the cabinet facade
  addBoxIn(murphyPivot, -4.5, -3.5, -3.2, -2.0, 32.0, 44.0, mats.brass, { castShadow: false });
  addBoxIn(murphyPivot, 3.5, 4.5, -3.2, -2.0, 32.0, 44.0, mats.brass, { castShadow: false });

  // Fold-out chrome support leg bar at foot of bed (auto-folds flush when raised!)
  const legPivot = new THREE.Group();
  legPivot.position.set(0, IN(-1.5), IN(70.5));
  murphyPivot.add(legPivot);
  addBoxIn(legPivot, -26.0, -24.5, -9.5, 0, -0.7, 0.7, mats.brass, { castShadow: false });
  addBoxIn(legPivot, 24.5, 26.0, -9.5, 0, -0.7, 0.7, mats.brass, { castShadow: false });
  addBoxIn(legPivot, -26.0, 26.0, -9.5, -8.3, -0.7, 0.7, mats.brass, { castShadow: false });

  // Queen Mattress + White Duvet + Coastal Teal Throw + Pillows (all move smoothly with the bed!)
  const bedMattress = addBoxIn(murphyPivot, -29.8, 29.8, 1.5, 11.2, 0.8, 72.8, mats.linenWhite, { name: 'Bed_Mattress' });
  const bedThrow = addBoxIn(murphyPivot, -30.2, 30.2, 11.3, 12.2, 48.0, 73.2, mats.coastalBlue, { name: 'Bed_Throw' });
  addBoxIn(murphyPivot, -27.0, -2.0, 11.2, 15.8, 2.0, 14.0, mats.linenWhite);
  addBoxIn(murphyPivot, 2.0, 27.0, 11.2, 15.8, 2.0, 14.0, mats.linenWhite);
  addBoxIn(murphyPivot, -21.0, -3.0, 11.4, 15.0, 14.0, 20.0, mats.seafoam);
  addBoxIn(murphyPivot, 3.0, 21.0, 11.4, 15.0, 14.0, 20.0, mats.seafoam);
  addBoxIn(murphyPivot, -9.0, 9.0, 11.4, 14.5, 19.0, 24.0, mats.sandFabric);

  // Dynamic floor collider for the bed — automatically disables when folded UP into the wall!
  const murphyDownCollider = {
    xMin: IN(184.5),
    xMax: IN(247.5),
    yMin: 0,
    yMax: IN(26),
    zMin: IN(16.5),
    zMax: IN(89.5),
    active: true,
    tag: 'furniture',
  };
  furnitureColliders.push(murphyDownCollider);

  const murphyBed = {
    id: 'murphy_bed',
    name: 'Queen Murphy Bed',
    isDown: true,      // starts DOWN so room looks staged; click / E / HUD button folds it UP!
    progress: 1.0,     // 1 = down (open bed), 0 = up (folded into cabinet)
    target: 1.0,
    collider: murphyDownCollider,
    hitMeshes: [bedPlatform, bedMattress, bedThrow, frontDoorE, frontDoorW],
    update(dt) {
      this.progress += (this.target - this.progress) * Math.min(1, dt * 5.5);
      // 1 -> 0 deg (flat horizontal bed), 0 -> -90 deg (vertical tucked inside cabinet)
      murphyPivot.rotation.x = -(1 - this.progress) * (Math.PI * 0.5);
      // Support leg stays vertical while down, folds neatly flat against underside when stowed
      legPivot.rotation.x = (1 - this.progress) * (Math.PI * 0.5);
      this.collider.active = this.progress > 0.4;
    },
    toggle() {
      this.isDown = !this.isDown;
      this.target = this.isDown ? 1.0 : 0.0;
    },
  };
  const murphyMeta = {
    type: 'murphy',
    murphy: murphyBed,
    label: () => (murphyBed.isDown ? 'Fold Up Queen Murphy Bed' : 'Pull Down Queen Murphy Bed'),
  };
  for (const m of murphyBed.hitMeshes) {
    m.userData.interactable = murphyMeta;
  }

  // Two Light-Oak Coastal Nightstands + Table Lamps flanking the Murphy Cabinet (x: 159..178 and x: 254..273)
  for (const [nx, name] of [[159, 'Nightstand_East'], [254, 'Nightstand_West']]) {
    addBoxIn(furnitureGroup, nx, nx + 19, 4, 23, 1.5, 18.0, mats.oakLight, { ...fOpts, name });
    addBoxIn(furnitureGroup, nx + 1, nx + 3, 0, 4, 2.5, 4.5, mats.oakLight);
    addBoxIn(furnitureGroup, nx + 16, nx + 18, 0, 4, 2.5, 4.5, mats.oakLight);
    addBoxIn(furnitureGroup, nx + 1, nx + 3, 0, 4, 15.5, 17.5, mats.oakLight);
    addBoxIn(furnitureGroup, nx + 16, nx + 18, 0, 4, 15.5, 17.5, mats.oakLight);
    // Ceramic coastal table lamp
    const lx = IN(nx + 9.5);
    const lz = IN(9.8);
    const lBase = new THREE.Mesh(new THREE.CylinderGeometry(IN(2.2), IN(3.2), IN(9.5), 16), mats.ceramicLamp);
    lBase.position.set(lx, IN(27.8), lz);
    lBase.castShadow = true;
    furnitureGroup.add(lBase);
    const lShade = new THREE.Mesh(new THREE.CylinderGeometry(IN(4.2), IN(5.6), IN(8.0), 20), mats.lampShade);
    lShade.position.set(lx, IN(36.0), lz);
    furnitureGroup.add(lShade);
  }

  // =========================================================================
  // 2. COASTAL MEDIA CONSOLE & WALL-MOUNTED SMART TV (Guest Closet West Wall)
  //    Spans z: 100..144 along x = 134.5..148 (clear of Owner's Closet door z=153..179!)
  // =========================================================================
  addBoxIn(furnitureGroup, 134.6, 148.0, 5, 25, 100, 144, mats.oakLight, { ...fOpts, name: 'Media_Console' });
  for (const [lx, lz] of [[136, 102], [145, 102], [136, 141], [145, 141]]) {
    addBoxIn(furnitureGroup, lx, lx + 1.8, 0, 5, lz, lz + 1.8, mats.oakLight);
  }
  // Wall-mounted 48" Smart TV
  addBoxIn(furnitureGroup, 134.4, 136.2, 40, 65, 102, 142, mats.tvFrame, { name: 'Smart_TV_Frame' });
  addBoxIn(furnitureGroup, 136.2, 136.5, 41.2, 63.8, 103.2, 140.8, mats.tvScreen, { name: 'Smart_TV_Screen', castShadow: false });

  // =========================================================================
  // 3. WINDOW LOUNGE NOOK (Near the 4 West Mulled Gulf Windows!)
  //    Accent Linen Armchair + Driftwood Side Table at x: 244..280, z: 112..156
  // =========================================================================
  const chair = new THREE.Group();
  chair.name = 'Coastal_Accent_Chair';
  chair.position.set(IN(260), 0, IN(132));
  chair.rotation.y = -Math.PI * 0.68; // angled warmly toward room & TV
  // Seat cushion
  addBoxIn(chair, -15, 15, 10, 17, -14, 14, mats.sandFabric);
  // Back cushion
  addBoxIn(chair, -15, 15, 17, 34, -14, -7, mats.sandFabric);
  // Armrests
  addBoxIn(chair, -16.5, -12.5, 12, 24, -13, 13, mats.sandFabric);
  addBoxIn(chair, 12.5, 16.5, 12, 24, -13, 13, mats.sandFabric);
  // Accent pillow
  addBoxIn(chair, -7, 7, 17.5, 27, -6.5, -2.5, mats.coastalBlue);
  // Oak legs
  for (const [lx, lz] of [[-14, -12], [12, -12], [-14, 10], [12, 10]]) {
    addBoxIn(chair, lx, lx + 2.2, 0, 10, lz, lz + 2.2, mats.oakLight);
  }
  furnitureGroup.add(chair);
  furnitureColliders.push({
    xMin: IN(244),
    xMax: IN(276),
    yMin: 0,
    yMax: IN(35),
    zMin: IN(116),
    zMax: IN(148),
    tag: 'furniture',
  });

  // Round Driftwood Side Table beside armchair
  const sideTable = new THREE.Group();
  sideTable.position.set(IN(266), 0, IN(160));
  const stTop = new THREE.Mesh(new THREE.CylinderGeometry(IN(10), IN(10), IN(1.4), 24), mats.oakLight);
  stTop.position.y = IN(21);
  stTop.castShadow = true;
  sideTable.add(stTop);
  const stStem = new THREE.Mesh(new THREE.CylinderGeometry(IN(2.0), IN(5.5), IN(20.5), 16), mats.whitewashWood);
  stStem.position.y = IN(10.25);
  sideTable.add(stStem);
  furnitureGroup.add(sideTable);
  furnitureColliders.push({
    xMin: IN(256),
    xMax: IN(276),
    yMin: 0,
    yMax: IN(22),
    zMin: IN(150),
    zMax: IN(170),
    tag: 'furniture',
  });

  // =========================================================================
  // 4. SHEER COASTAL CURTAINS (West Mulled Windows) & POTTED TROPICAL PLANT
  // =========================================================================
  const ww = PLAN.westWindows;
  // Brushed brass curtain rod above 4 mulled windows
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(IN(0.45), IN(0.45), IN(ww.zEnd - ww.zStart + 16), 12), mats.brass);
  rod.rotation.x = Math.PI * 0.5;
  rod.position.set(IN(PLAN.xWest - 2.6), IN(ww.headIn + 5.5), IN((ww.zStart + ww.zEnd) * 0.5));
  furnitureGroup.add(rod);
  // Sheer linen curtain panels framing North & South sides of window bank
  addBoxIn(furnitureGroup, PLAN.xWest - 3.6, PLAN.xWest - 1.5, 2, ww.headIn + 5.0, ww.zStart - 8, ww.zStart + 10, mats.curtainSheer, { castShadow: false });
  addBoxIn(furnitureGroup, PLAN.xWest - 3.6, PLAN.xWest - 1.5, 2, ww.headIn + 5.0, ww.zEnd - 10, ww.zEnd + 8, mats.curtainSheer, { castShadow: false });

  // Framed coastal sunset art near entry wall (North wall between Owner's Closet & Entry Door)
  addBoxIn(furnitureGroup, 154, 192, 52, 76, PLAN.zNorth - 1.4, PLAN.zNorth - 0.3, mats.oakLight, { name: 'Art_Frame_Entry', castShadow: false });
  addBoxIn(furnitureGroup, 155.5, 190.5, 53.5, 74.5, PLAN.zNorth - 1.6, PLAN.zNorth - 1.4, mats.art1, { castShadow: false });

  // Potted Coastal Palm in NW corner near entry & west windows (x=270", z=172")
  const plant = new THREE.Group();
  plant.name = 'Potted_Palm';
  plant.position.set(IN(272), 0, IN(174));
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(IN(6.8), IN(5.2), IN(14.0), 18), mats.pottery);
  pot.position.y = IN(7.0);
  pot.castShadow = true;
  plant.add(pot);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    const leaf = new THREE.Mesh(new THREE.ConeGeometry(IN(4.5), IN(24), 5), mats.foliage);
    leaf.scale.set(1, 1, 0.16);
    leaf.position.set(Math.cos(ang) * IN(6.5), IN(24 + (i % 3) * 4), Math.sin(ang) * IN(6.5));
    leaf.rotation.z = -0.55;
    leaf.rotation.y = -ang;
    plant.add(leaf);
  }
  furnitureGroup.add(plant);

  return {
    furnitureGroup,
    furnitureColliders,
    murphyBed,
  };
}
