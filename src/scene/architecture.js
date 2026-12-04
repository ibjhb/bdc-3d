import * as THREE from 'three';
import { IN, PLAN } from '../plan.js';
import {
  createPlankTileTextures,
  createShowerFloorTileTexture,
  createShowerWallTileTexture,
  createDrywallTexture,
} from '../textures.js';

export function addBoxIn(parent, xMin, xMax, yMin, yMax, zMin, zMax, material, opts = {}) {
  const w = IN(xMax - xMin);
  const h = IN(yMax - yMin);
  const d = IN(zMax - zMin);
  if (w <= 0 || h <= 0 || d <= 0) return null;

  const geo = new THREE.BoxGeometry(w, h, d);
  const mesh = new THREE.Mesh(geo, material);
  mesh.position.set(
    IN((xMin + xMax) * 0.5),
    IN((yMin + yMax) * 0.5),
    IN((zMin + zMax) * 0.5),
  );
  mesh.castShadow = opts.castShadow ?? true;
  mesh.receiveShadow = opts.receiveShadow ?? true;
  if (opts.name) mesh.name = opts.name;
  parent.add(mesh);

  if (opts.colliders) {
    opts.colliders.push({
      xMin: IN(xMin),
      xMax: IN(xMax),
      yMin: IN(yMin),
      yMax: IN(yMax),
      zMin: IN(zMin),
      zMax: IN(zMax),
      tag: opts.colliderTag || 'wall',
    });
  }
  return mesh;
}

export function buildArchitecture(scene) {
  const archGroup = new THREE.Group();
  archGroup.name = 'Architecture';
  scene.add(archGroup);

  const ceilingGroup = new THREE.Group();
  ceilingGroup.name = 'Ceiling';
  scene.add(ceilingGroup);

  const exteriorGroup = new THREE.Group();
  exteriorGroup.name = 'ExteriorEnvironment';
  scene.add(exteriorGroup);

  const wallColliders = [];
  const interactiveDoors = [];

  // --- Textures & Materials ---
  const plankTex = createPlankTileTextures();
  const drywallTex = createDrywallTexture();
  const showerFloorTex = createShowerFloorTileTexture();
  const showerWallTex = createShowerWallTileTexture();

  const materials = {
    floorPlank: new THREE.MeshStandardMaterial({
      map: plankTex.map,
      bumpMap: plankTex.bumpMap,
      bumpScale: 0.004,
      roughness: 0.42,
      metalness: 0.04,
    }),
    showerFloor: new THREE.MeshStandardMaterial({
      map: showerFloorTex,
      roughness: 0.48,
      metalness: 0.05,
    }),
    showerWallTile: new THREE.MeshStandardMaterial({
      map: showerWallTex,
      roughness: 0.22,
      metalness: 0.06,
    }),
    wallDrywall: new THREE.MeshStandardMaterial({
      map: drywallTex,
      color: 0xf7f7f4,
      roughness: 0.88,
      metalness: 0.0,
    }),
    exteriorStucco: new THREE.MeshStandardMaterial({
      color: 0xe6dfd3,
      roughness: 0.92,
      metalness: 0.0,
    }),
    ceilingBlack: new THREE.MeshStandardMaterial({
      color: 0x1a1c20, // Existing black-painted ceiling plane (~10'-1" AFF, Note N3)
      roughness: 0.86,
      metalness: 0.05,
    }),
    trimWhite: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.42,
      metalness: 0.02,
    }),
    doorWhite: new THREE.MeshStandardMaterial({
      color: 0xfbfbfa,
      roughness: 0.4,
      metalness: 0.03,
    }),
    entryDoorSteel: new THREE.MeshStandardMaterial({
      color: 0xf4f6f8,
      roughness: 0.36,
      metalness: 0.12,
    }),
    hardwareNickel: new THREE.MeshStandardMaterial({
      color: 0xcfd5dc,
      roughness: 0.28,
      metalness: 0.85,
    }),
    windowFrame: new THREE.MeshStandardMaterial({
      color: 0xf2f4f6,
      roughness: 0.35,
      metalness: 0.2,
    }),
    glass: new THREE.MeshStandardMaterial({
      color: 0xdff4ff,
      transparent: true,
      opacity: 0.24,
      roughness: 0.08,
      metalness: 0.12,
      depthWrite: false,
    }),
    concrete: new THREE.MeshStandardMaterial({
      color: 0xc9c4bb,
      roughness: 0.92,
      metalness: 0.02,
    }),
    railing: new THREE.MeshStandardMaterial({
      color: 0xdfe4e8,
      roughness: 0.35,
      metalness: 0.6,
    }),
  };

  const H = PLAN.ceilingIn;
  const EW = PLAN.extWallIn;

  // =========================================================================
  // 1. FLOORS (Porcelain Plank Tile + Shower Pan Mosaic + Curb)
  // =========================================================================
  // Main floor split into two clean rectangles around the shower footprint
  // Rect A: Full width East-West from South wall (0) to shower curb (146.25)
  addBoxIn(archGroup, 0, PLAN.xWest, -4, 0, 0, PLAN.zCurbNorth, materials.floorPlank, {
    name: 'Floor_Plank_South',
    castShadow: false,
  });
  // Rect B: From Shower West wall (58) to West wall (286), North half (146.25..185.25)
  addBoxIn(archGroup, PLAN.xShowerWest, PLAN.xWest, -4, 0, PLAN.zCurbNorth, PLAN.zNorth, materials.floorPlank, {
    name: 'Floor_Plank_NorthWest',
    castShadow: false,
  });

  // Shower pan mosaic floor (4'-10" x 3'-3")
  addBoxIn(archGroup, 0, PLAN.xShowerWest, -4, 0.2, PLAN.zCurbNorth, PLAN.zNorth, materials.showerFloor, {
    name: 'Shower_Pan_Floor',
    castShadow: false,
  });

  // Shower curb on South side of shower (5" high, tiled)
  addBoxIn(archGroup, 0, PLAN.xShowerWest, 0, 5.0, PLAN.zCurbSouth, PLAN.zCurbNorth, materials.showerWallTile, {
    name: 'Shower_Curb',
  });
  // White quartz curb cap
  addBoxIn(archGroup, 0, PLAN.xShowerWest, 5.0, 5.75, PLAN.zCurbSouth - 0.3, PLAN.zCurbNorth + 0.3, materials.trimWhite, {
    name: 'Shower_Curb_Cap',
  });

  // Shower wall tile on 3 walls up to 8 ft (96" AFF, Tag 6)
  const tileThick = 0.45;
  addBoxIn(archGroup, 0, tileThick, 0.2, 96, PLAN.zCurbNorth, PLAN.zNorth, materials.showerWallTile, {
    name: 'Shower_Tile_East',
    castShadow: false,
  });
  addBoxIn(archGroup, 0, PLAN.xShowerWest, 0.2, 96, PLAN.zNorth - tileThick, PLAN.zNorth, materials.showerWallTile, {
    name: 'Shower_Tile_North',
    castShadow: false,
  });
  addBoxIn(archGroup, PLAN.xShowerWest - tileThick, PLAN.xShowerWest, 0.2, 96, PLAN.zCurbNorth, PLAN.zNorth, materials.showerWallTile, {
    name: 'Shower_Tile_West',
    castShadow: false,
  });

  // =========================================================================
  // 2. EXTERIOR WALLS (6" thick)
  // =========================================================================
  const wOpts = { colliders: wallColliders };

  // South Wall (Range / Panel Wall, z: -6 .. 0)
  addBoxIn(archGroup, -EW, PLAN.xWest + EW, 0, H, -EW, 0, materials.wallDrywall, {
    ...wOpts,
    name: 'Wall_South',
  });

  // North Wall (Entry Wall, z: 185.25 .. 191.25) with 32" Entry Door cutout
  const ed = PLAN.entryDoor;
  addBoxIn(archGroup, -EW, ed.xStart, 0, H, PLAN.zNorth, PLAN.zNorth + EW, materials.wallDrywall, {
    ...wOpts,
    name: 'Wall_North_EastSeg',
  });
  addBoxIn(archGroup, ed.xStart, ed.xEnd, ed.heightIn, H, PLAN.zNorth, PLAN.zNorth + EW, materials.wallDrywall, {
    name: 'Wall_North_DoorHeader',
  });
  addBoxIn(archGroup, ed.xEnd, PLAN.xWest + EW, 0, H, PLAN.zNorth, PLAN.zNorth + EW, materials.wallDrywall, {
    ...wOpts,
    name: 'Wall_North_WestSeg',
  });

  // East Wall (x: -6 .. 0) with East Double Window (5'-0 1/2", sill 52" AFF)
  const ew = PLAN.eastWindow;
  addBoxIn(archGroup, -EW, 0, 0, H, 0, ew.zStart, materials.wallDrywall, {
    ...wOpts,
    name: 'Wall_East_SouthSeg',
  });
  addBoxIn(archGroup, -EW, 0, 0, ew.sillIn, ew.zStart, ew.zEnd, materials.wallDrywall, {
    ...wOpts,
    name: 'Wall_East_WindowApron',
  });
  addBoxIn(archGroup, -EW, 0, ew.headIn, H, ew.zStart, ew.zEnd, materials.wallDrywall, {
    name: 'Wall_East_WindowHeader',
  });
  addBoxIn(archGroup, -EW, 0, 0, H, ew.zEnd, PLAN.zNorth, materials.wallDrywall, {
    ...wOpts,
    name: 'Wall_East_NorthSeg',
  });

  // West Wall (x: 286 .. 292) with 4 Mulled Windows (12'-7 1/2" opening)
  const ww = PLAN.westWindows;
  addBoxIn(archGroup, PLAN.xWest, PLAN.xWest + EW, 0, H, 0, ww.zStart, materials.wallDrywall, {
    ...wOpts,
    name: 'Wall_West_SouthSeg',
  });
  addBoxIn(archGroup, PLAN.xWest, PLAN.xWest + EW, 0, ww.sillIn, ww.zStart, ww.zEnd, materials.wallDrywall, {
    ...wOpts,
    name: 'Wall_West_WindowApron',
  });
  addBoxIn(archGroup, PLAN.xWest, PLAN.xWest + EW, ww.headIn, H, ww.zStart, ww.zEnd, materials.wallDrywall, {
    name: 'Wall_West_WindowHeader',
  });
  addBoxIn(archGroup, PLAN.xWest, PLAN.xWest + EW, 0, H, ww.zEnd, PLAN.zNorth, materials.wallDrywall, {
    ...wOpts,
    name: 'Wall_West_NorthSeg',
  });

  // Exterior stucco cladding (thin outer skin on exterior walls)
  const skin = 0.35;
  addBoxIn(exteriorGroup, -EW - skin, PLAN.xWest + EW + skin, -4, H + 6, -EW - skin, -EW, materials.exteriorStucco, {
    name: 'Ext_Stucco_South',
  });
  addBoxIn(exteriorGroup, -EW - skin, ed.xStart, -4, H + 6, PLAN.zNorth + EW, PLAN.zNorth + EW + skin, materials.exteriorStucco, {
    name: 'Ext_Stucco_NorthE',
  });
  addBoxIn(exteriorGroup, ed.xStart, ed.xEnd, ed.heightIn, H + 6, PLAN.zNorth + EW, PLAN.zNorth + EW + skin, materials.exteriorStucco, {
    name: 'Ext_Stucco_NorthHead',
  });
  addBoxIn(exteriorGroup, ed.xEnd, PLAN.xWest + EW + skin, -4, H + 6, PLAN.zNorth + EW, PLAN.zNorth + EW + skin, materials.exteriorStucco, {
    name: 'Ext_Stucco_NorthW',
  });

  // =========================================================================
  // 3. INTERIOR PARTITION WALLS
  // =========================================================================
  // Shower West Wall (separating Shower & Owner's Closet)
  addBoxIn(archGroup, PLAN.xShowerWest, PLAN.xShowerWallOut, 0, H, PLAN.zCurbSouth, PLAN.zNorth, materials.wallDrywall, {
    ...wOpts,
    name: 'Partition_ShowerWest',
  });

  // Partition between Owner's Closet (North) and Bath/Guest Closet (South) — jogged at shower curb!
  addBoxIn(archGroup, PLAN.xShowerWallOut, PLAN.xClosetWestIn, 0, H, PLAN.zCurbSouth, PLAN.zCurbNorth, materials.wallDrywall, {
    ...wOpts,
    name: 'Partition_ClosetDivider',
  });

  // New Bath / Guest Closet Partition (moved 1'-3 1/4" west for 6'-1 1/4" bath clear)
  addBoxIn(archGroup, PLAN.xBathWest, PLAN.xGuestEast, 0, H, PLAN.zBathSouthIn, PLAN.zCurbSouth, materials.wallDrywall, {
    ...wOpts,
    name: 'Partition_BathGuestCloset',
  });

  // Bath & Guest Closet South Wall (z: 95.25 .. 99.75) with Bath Pocket Door & Guest Bifold Door
  const bp = PLAN.bathPocketDoor;
  const gb = PLAN.guestBifoldDoor;
  addBoxIn(archGroup, 0, bp.xStart, 0, H, PLAN.zBathSouthOut, PLAN.zBathSouthIn, materials.wallDrywall, {
    ...wOpts,
    name: 'Partition_BathSouth_East',
  });
  addBoxIn(archGroup, bp.xStart, bp.xEnd, bp.heightIn, H, PLAN.zBathSouthOut, PLAN.zBathSouthIn, materials.wallDrywall, {
    name: 'Partition_BathSouth_DoorHead',
  });
  addBoxIn(archGroup, bp.xEnd, gb.xStart, 0, H, PLAN.zBathSouthOut, PLAN.zBathSouthIn, materials.wallDrywall, {
    ...wOpts,
    name: 'Partition_BathGuest_MidPier',
  });
  addBoxIn(archGroup, gb.xStart, gb.xEnd, gb.heightIn, H, PLAN.zBathSouthOut, PLAN.zBathSouthIn, materials.wallDrywall, {
    name: 'Partition_GuestSouth_DoorHead',
  });
  addBoxIn(archGroup, gb.xEnd, PLAN.xClosetWestOut, 0, H, PLAN.zBathSouthOut, PLAN.zBathSouthIn, materials.wallDrywall, {
    ...wOpts,
    name: 'Partition_GuestSouth_WestPier',
  });

  // Closets West Wall (x: 129.5 .. 134.0) with Owner's Closet Keyed Pocket Door
  const op = PLAN.ownerPocketDoor;
  addBoxIn(archGroup, PLAN.xClosetWestIn, PLAN.xClosetWestOut, 0, H, PLAN.zBathSouthIn, op.zStart, materials.wallDrywall, {
    ...wOpts,
    name: 'Partition_ClosetWest_South',
  });
  addBoxIn(archGroup, PLAN.xClosetWestIn, PLAN.xClosetWestOut, op.heightIn, H, op.zStart, op.zEnd, materials.wallDrywall, {
    name: 'Partition_ClosetWest_DoorHead',
  });
  addBoxIn(archGroup, PLAN.xClosetWestIn, PLAN.xClosetWestOut, 0, H, op.zEnd, PLAN.zNorth, materials.wallDrywall, {
    ...wOpts,
    name: 'Partition_ClosetWest_North',
  });

  // New Framed Chase at Existing Cast-Iron Stack (N16: 10" E-W x 8" N-S inside Owner's Closet)
  const sc = PLAN.stackChase;
  addBoxIn(archGroup, sc.xMin, sc.xMax, 0, H, sc.zMin, sc.zMax, materials.wallDrywall, {
    ...wOpts,
    name: 'Stack_Chase_N16',
  });

  // Structural N-S Beam / Header above Closet West Wall line (N11, painted to match black ceiling)
  addBoxIn(ceilingGroup, PLAN.xClosetWestIn - 0.5, PLAN.xClosetWestOut + 0.5, H - 8.5, H, 0, PLAN.zNorth, materials.ceilingBlack, {
    name: 'Beam_Header_NS',
    castShadow: false,
  });

  // =========================================================================
  // 4. CEILING PLANE (~10'-1" AFF, Existing Black-Painted Ceiling, Note N3)
  // =========================================================================
  addBoxIn(ceilingGroup, -EW, PLAN.xWest + EW, H, H + 5, -EW, PLAN.zNorth + EW, materials.ceilingBlack, {
    name: 'Ceiling_Plane_Black',
    castShadow: false,
    receiveShadow: true,
  });

  // =========================================================================
  // 5. WINDOWS (East Double Window + West 4 Mulled Windows)
  // =========================================================================
  buildWindowAssembly(archGroup, {
    axis: 'east',
    x: -EW * 0.5,
    zStart: ew.zStart,
    zEnd: ew.zEnd,
    sill: ew.sillIn,
    head: ew.headIn,
    panes: 2,
    frameMat: materials.windowFrame,
    glassMat: materials.glass,
    trimMat: materials.trimWhite,
  });

  buildWindowAssembly(archGroup, {
    axis: 'west',
    x: PLAN.xWest + EW * 0.5,
    zStart: ww.zStart,
    zEnd: ww.zEnd,
    sill: ww.sillIn,
    head: ww.headIn,
    panes: 4,
    frameMat: materials.windowFrame,
    glassMat: materials.glass,
    trimMat: materials.trimWhite,
  });

  // =========================================================================
  // 6. BASEBOARDS (135 LF, Tag 1) & DOOR CASINGS
  // =========================================================================
  const bbH = 4.25;
  const bbT = 0.55;
  // South wall baseboard (Main room stretch from kitchen end to west wall)
  addBoxIn(archGroup, PLAN.xKitchenEnd, PLAN.xWest, 0, bbH, 0, bbT, materials.trimWhite, { castShadow: false });
  // West wall baseboard
  addBoxIn(archGroup, PLAN.xWest - bbT, PLAN.xWest, 0, bbH, 0, PLAN.zNorth, materials.trimWhite, { castShadow: false });
  // North wall baseboards (around entry door)
  addBoxIn(archGroup, PLAN.xClosetWestOut, ed.xStart, 0, bbH, PLAN.zNorth - bbT, PLAN.zNorth, materials.trimWhite, { castShadow: false });
  addBoxIn(archGroup, ed.xEnd, PLAN.xWest, 0, bbH, PLAN.zNorth - bbT, PLAN.zNorth, materials.trimWhite, { castShadow: false });
  // Closet West exterior face baseboard (Main Room side)
  addBoxIn(archGroup, PLAN.xClosetWestOut, PLAN.xClosetWestOut + bbT, 0, bbH, PLAN.zBathSouthOut, op.zStart, materials.trimWhite, { castShadow: false });
  // Guest closet interior baseboards
  addBoxIn(archGroup, PLAN.xGuestEast, PLAN.xClosetWestIn, 0, bbH, PLAN.zCurbSouth - bbT, PLAN.zCurbSouth, materials.trimWhite, { castShadow: false });
  addBoxIn(archGroup, PLAN.xGuestEast, PLAN.xGuestEast + bbT, 0, bbH, PLAN.zBathSouthIn, PLAN.zCurbSouth, materials.trimWhite, { castShadow: false });
  addBoxIn(archGroup, PLAN.xClosetWestIn - bbT, PLAN.xClosetWestIn, 0, bbH, PLAN.zBathSouthIn, PLAN.zCurbSouth, materials.trimWhite, { castShadow: false });
  // Bath baseboards (non-shower area)
  addBoxIn(archGroup, 0, bbT, 0, bbH, PLAN.zBathSouthIn, PLAN.zCurbSouth, materials.trimWhite, { castShadow: false });
  addBoxIn(archGroup, PLAN.xBathWest - bbT, PLAN.xBathWest, 0, bbH, PLAN.zBathSouthIn, PLAN.zCurbSouth, materials.trimWhite, { castShadow: false });

  // =========================================================================
  // 7. FOUR INTERACTIVE DOORS (Entry, Bath Pocket, Guest Bifold, Owner Pocket)
  // =========================================================================

  // --- Door 1: 32" Impact 6-Panel Steel In-Swing Entry Door (Tag 8) ---
  buildDoorCasingZ(archGroup, ed.xStart, ed.xEnd, ed.heightIn, PLAN.zNorth, PLAN.zNorth + EW, materials.trimWhite);
  {
    const pivot = new THREE.Group();
    pivot.name = 'Door_Entry_Pivot';
    // Hinged on West jamb (x = ed.xEnd), swings inward (-Z) toward West wall
    pivot.position.set(IN(ed.xEnd), 0, IN(PLAN.zNorth + 1.0));
    archGroup.add(pivot);

    const doorW = IN(ed.xEnd - ed.xStart - 0.5);
    const doorH = IN(ed.heightIn - 0.5);
    const doorT = IN(1.75);

    const leaf = new THREE.Group();
    leaf.position.set(-doorW * 0.5, doorH * 0.5, 0);
    pivot.add(leaf);

    const slab = new THREE.Mesh(new THREE.BoxGeometry(doorW, doorH, doorT), materials.entryDoorSteel);
    slab.castShadow = true;
    slab.receiveShadow = true;
    leaf.add(slab);

    // 6 raised decorative steel panels (both sides)
    for (const side of [-1, 1]) {
      const panelGeo = new THREE.BoxGeometry(doorW * 0.34, doorH * 0.22, IN(0.28));
      const xs = [-doorW * 0.22, doorW * 0.22];
      const ys = [doorH * 0.28, 0.0, -doorH * 0.28];
      for (const px of xs) {
        for (const py of ys) {
          const p = new THREE.Mesh(panelGeo, materials.trimWhite);
          p.position.set(px, py, side * (doorT * 0.5 + IN(0.08)));
          leaf.add(p);
        }
      }
      // Lever handle + deadbolt on East latch side
      const handle = new THREE.Mesh(new THREE.BoxGeometry(IN(4.5), IN(0.8), IN(1.8)), materials.hardwareNickel);
      handle.position.set(-doorW * 0.38, -doorH * 0.05, side * (doorT * 0.5 + IN(1.1)));
      leaf.add(handle);
      const bolt = new THREE.Mesh(new THREE.CylinderGeometry(IN(1.1), IN(1.1), IN(0.7), 16), materials.hardwareNickel);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(-doorW * 0.41, doorH * 0.02, side * (doorT * 0.5 + IN(0.4)));
      leaf.add(bolt);
    }

    const collider = {
      xMin: IN(ed.xStart),
      xMax: IN(ed.xEnd),
      yMin: 0,
      yMax: IN(ed.heightIn),
      zMin: IN(PLAN.zNorth - 0.5),
      zMax: IN(PLAN.zNorth + 3.5),
      active: true,
      tag: 'door',
    };
    wallColliders.push(collider);

    const doorCtrl = {
      id: 'entry',
      name: '32" Impact Entry Door',
      isOpen: false,
      progress: 0,
      target: 0,
      collider,
      hitMeshes: [slab],
      update(dt) {
        this.progress += (this.target - this.progress) * Math.min(1, dt * 7);
        // Positive rotation around Y swings (-X) leaf into (-Z) interior!
        pivot.rotation.y = this.progress * (Math.PI * 0.52);
        this.collider.active = this.progress < 0.45;
      },
      toggle() {
        this.isOpen = !this.isOpen;
        this.target = this.isOpen ? 1 : 0;
      },
    };
    slab.userData.interactable = { type: 'door', door: doorCtrl, label: () => (doorCtrl.isOpen ? 'Close Entry Door' : 'Open Entry Door') };
    interactiveDoors.push(doorCtrl);
  }

  // --- Door 2: Bathroom Privacy Pocket Door ---
  buildDoorCasingZ(archGroup, bp.xStart, bp.xEnd, bp.heightIn, PLAN.zBathSouthOut, PLAN.zBathSouthIn, materials.trimWhite);
  {
    const doorW = IN(bp.xEnd - bp.xStart);
    const doorH = IN(bp.heightIn - 0.5);
    const doorT = IN(1.38);
    const closedX = IN((bp.xStart + bp.xEnd) * 0.5);
    const zCenter = IN((PLAN.zBathSouthOut + PLAN.zBathSouthIn) * 0.5);

    const leaf = new THREE.Group();
    leaf.name = 'Door_Bath_Pocket';
    leaf.position.set(closedX, doorH * 0.5, zCenter);
    archGroup.add(leaf);

    const slab = new THREE.Mesh(new THREE.BoxGeometry(doorW, doorH, doorT), materials.doorWhite);
    slab.castShadow = true;
    slab.receiveShadow = true;
    leaf.add(slab);

    // 2 shaker recessed panel trims + satin nickel pocket pull
    for (const side of [-1, 1]) {
      const pTop = new THREE.Mesh(new THREE.BoxGeometry(doorW * 0.7, doorH * 0.36, IN(0.2)), materials.trimWhite);
      pTop.position.set(0, doorH * 0.22, side * (doorT * 0.5 + IN(0.05)));
      leaf.add(pTop);
      const pBot = new THREE.Mesh(new THREE.BoxGeometry(doorW * 0.7, doorH * 0.36, IN(0.2)), materials.trimWhite);
      pBot.position.set(0, -doorH * 0.22, side * (doorT * 0.5 + IN(0.05)));
      leaf.add(pBot);

      const pull = new THREE.Mesh(new THREE.BoxGeometry(IN(1.8), IN(3.2), IN(0.35)), materials.hardwareNickel);
      pull.position.set(doorW * 0.42, -doorH * 0.04, side * (doorT * 0.5 + IN(0.1)));
      leaf.add(pull);
    }

    const collider = {
      xMin: IN(bp.xStart),
      xMax: IN(bp.xEnd),
      yMin: 0,
      yMax: IN(bp.heightIn),
      zMin: IN(PLAN.zBathSouthOut),
      zMax: IN(PLAN.zBathSouthIn),
      active: true,
      tag: 'door',
    };
    wallColliders.push(collider);

    const doorCtrl = {
      id: 'bath_pocket',
      name: 'Bathroom Privacy Pocket Door',
      isOpen: false,
      progress: 0,
      target: 0,
      collider,
      hitMeshes: [slab],
      update(dt) {
        this.progress += (this.target - this.progress) * Math.min(1, dt * 7);
        leaf.position.x = closedX - this.progress * (doorW - IN(2.5));
        this.collider.active = this.progress < 0.45;
      },
      toggle() {
        this.isOpen = !this.isOpen;
        this.target = this.isOpen ? 1 : 0;
      },
    };
    slab.userData.interactable = { type: 'door', door: doorCtrl, label: () => (doorCtrl.isOpen ? 'Close Bath Pocket Door' : 'Slide Open Bath Pocket Door') };
    interactiveDoors.push(doorCtrl);
  }

  // --- Door 3: Guest Closet 36" Bifold Door (Tag 9) ---
  buildDoorCasingZ(archGroup, gb.xStart, gb.xEnd, gb.heightIn, PLAN.zBathSouthOut, PLAN.zBathSouthIn, materials.trimWhite);
  {
    const totalW = IN(gb.xEnd - gb.xStart);
    const panelW = totalW * 0.5 - IN(0.15);
    const doorH = IN(gb.heightIn - 0.8);
    const doorT = IN(1.2);
    const zTrack = IN((PLAN.zBathSouthOut + PLAN.zBathSouthIn) * 0.5);

    // Panel 1 hinged at East jamb (gb.xStart)
    const pivot1 = new THREE.Group();
    pivot1.name = 'Door_Guest_Bifold_P1';
    pivot1.position.set(IN(gb.xStart), 0, zTrack);
    archGroup.add(pivot1);

    const slab1 = new THREE.Mesh(new THREE.BoxGeometry(panelW, doorH, doorT), materials.doorWhite);
    slab1.position.set(panelW * 0.5, doorH * 0.5, 0);
    slab1.castShadow = true;
    slab1.receiveShadow = true;
    pivot1.add(slab1);

    // Panel 2 hinged at outer edge of Panel 1
    const pivot2 = new THREE.Group();
    pivot2.position.set(panelW, 0, 0);
    pivot1.add(pivot2);

    const slab2 = new THREE.Mesh(new THREE.BoxGeometry(panelW, doorH, doorT), materials.doorWhite);
    slab2.position.set(panelW * 0.5, doorH * 0.5, 0);
    slab2.castShadow = true;
    slab2.receiveShadow = true;
    pivot2.add(slab2);

    // Knob on Panel 2
    const knob = new THREE.Mesh(new THREE.SphereGeometry(IN(0.85), 14, 14), materials.hardwareNickel);
    knob.position.set(panelW * 0.65, doorH * 0.48, -doorT * 0.5 - IN(0.8));
    pivot2.add(knob);

    // Louvered trim lines on both bifold leaves
    for (const sl of [slab1, slab2]) {
      for (const py of [-doorH * 0.24, doorH * 0.24]) {
        const trim = new THREE.Mesh(new THREE.BoxGeometry(panelW * 0.72, doorH * 0.34, doorT + IN(0.2)), materials.trimWhite);
        trim.position.set(0, py, 0);
        sl.add(trim);
      }
    }

    const collider = {
      xMin: IN(gb.xStart),
      xMax: IN(gb.xEnd),
      yMin: 0,
      yMax: IN(gb.heightIn),
      zMin: IN(PLAN.zBathSouthOut),
      zMax: IN(PLAN.zBathSouthIn),
      active: true,
      tag: 'door',
    };
    wallColliders.push(collider);

    const doorCtrl = {
      id: 'guest_bifold',
      name: 'Guest Closet Bifold Door',
      isOpen: false,
      progress: 0,
      target: 0,
      collider,
      hitMeshes: [slab1, slab2],
      update(dt) {
        this.progress += (this.target - this.progress) * Math.min(1, dt * 7);
        const angle = this.progress * (Math.PI * 0.44);
        // Fold outward toward South (-Z)
        pivot1.rotation.y = angle;
        pivot2.rotation.y = -angle * 2;
        this.collider.active = this.progress < 0.45;
      },
      toggle() {
        this.isOpen = !this.isOpen;
        this.target = this.isOpen ? 1 : 0;
      },
    };
    const meta = { type: 'door', door: doorCtrl, label: () => (doorCtrl.isOpen ? 'Close Guest Closet Bifold' : 'Open Guest Closet Bifold') };
    slab1.userData.interactable = meta;
    slab2.userData.interactable = meta;
    interactiveDoors.push(doorCtrl);
  }

  // --- Door 4: Owner's Closet Keyed Pocket Door ---
  buildDoorCasingX(archGroup, op.zStart, op.zEnd, op.heightIn, PLAN.xClosetWestIn, PLAN.xClosetWestOut, materials.trimWhite);
  {
    const doorW = IN(op.zEnd - op.zStart);
    const doorH = IN(op.heightIn - 0.5);
    const doorT = IN(1.38);
    const closedZ = IN((op.zStart + op.zEnd) * 0.5);
    const xCenter = IN((PLAN.xClosetWestIn + PLAN.xClosetWestOut) * 0.5);

    const leaf = new THREE.Group();
    leaf.name = 'Door_Owners_Pocket';
    leaf.position.set(xCenter, doorH * 0.5, closedZ);
    archGroup.add(leaf);

    const slab = new THREE.Mesh(new THREE.BoxGeometry(doorT, doorH, doorW), materials.doorWhite);
    slab.castShadow = true;
    slab.receiveShadow = true;
    leaf.add(slab);

    for (const side of [-1, 1]) {
      const pull = new THREE.Mesh(new THREE.BoxGeometry(IN(0.35), IN(3.2), IN(1.8)), materials.hardwareNickel);
      pull.position.set(side * (doorT * 0.5 + IN(0.1)), -doorH * 0.04, doorW * 0.4);
      leaf.add(pull);
    }

    const collider = {
      xMin: IN(PLAN.xClosetWestIn),
      xMax: IN(PLAN.xClosetWestOut),
      yMin: 0,
      yMax: IN(op.heightIn),
      zMin: IN(op.zStart),
      zMax: IN(op.zEnd),
      active: true,
      tag: 'door',
    };
    wallColliders.push(collider);

    const doorCtrl = {
      id: 'owner_pocket',
      name: "Owner's Closet Keyed Pocket Door",
      isOpen: false,
      progress: 0,
      target: 0,
      collider,
      hitMeshes: [slab],
      update(dt) {
        this.progress += (this.target - this.progress) * Math.min(1, dt * 7);
        leaf.position.z = closedZ - this.progress * (doorW - IN(2.5));
        this.collider.active = this.progress < 0.45;
      },
      toggle() {
        this.isOpen = !this.isOpen;
        this.target = this.isOpen ? 1 : 0;
      },
    };
    slab.userData.interactable = { type: 'door', door: doorCtrl, label: () => (doorCtrl.isOpen ? "Close Owner's Closet Door" : "Slide Open Owner's Closet") };
    interactiveDoors.push(doorCtrl);
  }

  // =========================================================================
  // 8. REAL 14141 GULF BLVD EXTERIOR: TRIPLEX, POOL COURTYARD & STREET
  //    Unit 21 is the North (left-most) unit of 3 connected ground-floor condos:
  //      - South (-Z): 2 connected neighbor condos under continuous brown hip roof
  //      - West  (+X, 4 mulled windows): terracotta pavers, white deck & turquoise pool
  //      - North (+Z, entry + mini-split): terracotta garden walkway & neighbor cottage
  //      - East  (-X, kitchen window): street curb & paved road
  // =========================================================================
  // Exterior white stucco skins for East & West walls of Unit 21 (around window cutouts)
  addBoxIn(exteriorGroup, -EW - skin, -EW, -4, H + 6, 0, ew.zStart, materials.exteriorStucco);
  addBoxIn(exteriorGroup, -EW - skin, -EW, -4, ew.sillIn, ew.zStart, ew.zEnd, materials.exteriorStucco);
  addBoxIn(exteriorGroup, -EW - skin, -EW, ew.headIn, H + 6, ew.zStart, ew.zEnd, materials.exteriorStucco);
  addBoxIn(exteriorGroup, -EW - skin, -EW, -4, H + 6, ew.zEnd, PLAN.zNorth, materials.exteriorStucco);
  addBoxIn(exteriorGroup, PLAN.xWest + EW, PLAN.xWest + EW + skin, -4, H + 6, 0, ww.zStart, materials.exteriorStucco);
  addBoxIn(exteriorGroup, PLAN.xWest + EW, PLAN.xWest + EW + skin, -4, ww.sillIn, ww.zStart, ww.zEnd, materials.exteriorStucco);
  addBoxIn(exteriorGroup, PLAN.xWest + EW, PLAN.xWest + EW + skin, ww.headIn, H + 6, ww.zStart, ww.zEnd, materials.exteriorStucco);
  addBoxIn(exteriorGroup, PLAN.xWest + EW, PLAN.xWest + EW + skin, -4, H + 6, ww.zEnd, PLAN.zNorth, materials.exteriorStucco);

  // Ground-level concrete pad for outdoor mini-split condenser (1/3 from East/left side, centered at x=95")
  addBoxIn(exteriorGroup, 76, 114, -4.0, 1.5, PLAN.zNorth + EW, PLAN.zNorth + EW + 22, materials.concrete, {
    name: 'Condenser_Pad',
  });

  // Walkable ground-level perimeter: walk out the North door, around to the pool deck, and even out to the parking lot!
  wallColliders.push(
    { xMin: IN(-120), xMax: IN(1060), yMin: 0, yMax: IN(80), zMin: IN(285), zMax: IN(290), tag: 'wall' },
    { xMin: IN(-120), xMax: IN(1060), yMin: 0, yMax: IN(80), zMin: IN(-400), zMax: IN(-395), tag: 'wall' },
    { xMin: IN(-120), xMax: IN(-115), yMin: 0, yMax: IN(80), zMin: IN(-400), zMax: IN(290), tag: 'wall' },
    { xMin: IN(1055), xMax: IN(1060), yMin: 0, yMax: IN(80), zMin: IN(-400), zMax: IN(290), tag: 'wall' },
  );

  buildRealMadeiraBeachExterior(exteriorGroup, ceilingGroup, wallColliders, materials);

  return {
    archGroup,
    ceilingGroup,
    exteriorGroup,
    wallColliders,
    interactiveDoors,
    materials,
  };
}

function buildWindowAssembly(parent, { axis, x, zStart, zEnd, sill, head, panes, frameMat, glassMat, trimMat }) {
  const depth = 4.2;
  const frameT = 2.0;

  // Outer perimeter frame
  addBoxIn(parent, x - depth * 0.5, x + depth * 0.5, sill, sill + frameT, zStart, zEnd, frameMat);
  addBoxIn(parent, x - depth * 0.5, x + depth * 0.5, head - frameT, head, zStart, zEnd, frameMat);
  addBoxIn(parent, x - depth * 0.5, x + depth * 0.5, sill, head, zStart, zStart + frameT, frameMat);
  addBoxIn(parent, x - depth * 0.5, x + depth * 0.5, sill, head, zEnd - frameT, zEnd, frameMat);

  // Vertical mullions between mulled panes
  const span = zEnd - zStart;
  for (let i = 1; i < panes; i++) {
    const mz = zStart + (span / panes) * i;
    addBoxIn(parent, x - depth * 0.45, x + depth * 0.45, sill, head, mz - 1.1, mz + 1.1, frameMat);
  }
  // Horizontal transom/meeting rail (single-hung beach window style)
  const midY = sill + (head - sill) * 0.48;
  addBoxIn(parent, x - 1.0, x + 1.0, midY - 0.7, midY + 0.7, zStart + frameT, zEnd - frameT, frameMat, { castShadow: false });

  // Clear Glass pane
  addBoxIn(parent, x - 0.25, x + 0.25, sill + frameT, head - frameT, zStart + frameT, zEnd - frameT, glassMat, {
    castShadow: false,
    receiveShadow: false,
    name: `Window_Glass_${axis}`,
  });

  // Interior windowsill & casing trim
  const innerX = axis === 'east' ? 0 : PLAN.xWest;
  const dir = axis === 'east' ? 1 : -1;
  addBoxIn(
    parent,
    Math.min(innerX, innerX + dir * 1.8),
    Math.max(innerX, innerX + dir * 1.8),
    sill - 1.0,
    sill + 0.4,
    zStart - 2.5,
    zEnd + 2.5,
    trimMat,
    { castShadow: false },
  );
}

function buildDoorCasingZ(parent, xStart, xEnd, heightIn, zMin, zMax, trimMat) {
  const cW = 2.6;
  const cT = 0.65;
  for (const zFace of [zMin - cT, zMax]) {
    addBoxIn(parent, xStart - cW, xStart, 0, heightIn + cW, zFace, zFace + cT, trimMat, { castShadow: false });
    addBoxIn(parent, xEnd, xEnd + cW, 0, heightIn + cW, zFace, zFace + cT, trimMat, { castShadow: false });
    addBoxIn(parent, xStart - cW, xEnd + cW, heightIn, heightIn + cW, zFace, zFace + cT, trimMat, { castShadow: false });
  }
}

function buildDoorCasingX(parent, zStart, zEnd, heightIn, xMin, xMax, trimMat) {
  const cW = 2.6;
  const cT = 0.65;
  for (const xFace of [xMin - cT, xMax]) {
    addBoxIn(parent, xFace, xFace + cT, 0, heightIn + cW, zStart - cW, zStart, trimMat, { castShadow: false });
    addBoxIn(parent, xFace, xFace + cT, 0, heightIn + cW, zEnd, zEnd + cW, trimMat, { castShadow: false });
    addBoxIn(parent, xFace, xFace + cT, heightIn, heightIn + cW, zStart - cW, zEnd + cW, trimMat, { castShadow: false });
  }
}

function buildRealMadeiraBeachExterior(group, ceilingGroup, wallColliders, baseMats) {
  const groundY = -4.5; // inches below finished floor
  const EW = PLAN.extWallIn;
  const H = PLAN.ceilingIn;

  const mats = {
    stuccoWhite: new THREE.MeshStandardMaterial({ color: 0xeeebe5, roughness: 0.88 }),
    roofBrown: new THREE.MeshStandardMaterial({ color: 0x9b775d, roughness: 0.92 }),
    roofRidge: new THREE.MeshStandardMaterial({ color: 0x7e5f49, roughness: 0.92 }),
    terracotta: new THREE.MeshStandardMaterial({ color: 0x9c463d, roughness: 0.88 }),
    poolDeckWhite: new THREE.MeshStandardMaterial({ color: 0xecebe7, roughness: 0.82 }),
    poolWater: new THREE.MeshStandardMaterial({ color: 0x3ec5df, roughness: 0.14, metalness: 0.14 }),
    asphaltLot: new THREE.MeshStandardMaterial({ color: 0x3d4248, roughness: 0.94 }),
    asphaltRoad: new THREE.MeshStandardMaterial({ color: 0x7e8388, roughness: 0.94 }),
    gulfBlvdRoad: new THREE.MeshStandardMaterial({ color: 0x4b5056, roughness: 0.92 }),
    stripeYellow: new THREE.MeshStandardMaterial({ color: 0xe6c86e, roughness: 0.8 }),
    stripeWhite: new THREE.MeshStandardMaterial({ color: 0xf1f3f5, roughness: 0.8 }),
    sidewalk: new THREE.MeshStandardMaterial({ color: 0xcfcac2, roughness: 0.9 }),
    grass: new THREE.MeshStandardMaterial({ color: 0x628a4f, roughness: 0.94 }),
    foliageDark: new THREE.MeshStandardMaterial({ color: 0x356430, roughness: 0.82 }),
    foliageLight: new THREE.MeshStandardMaterial({ color: 0x4f8341, roughness: 0.78 }),
    trunk: new THREE.MeshStandardMaterial({ color: 0x826a53, roughness: 0.92 }),
    umbrellaRed: new THREE.MeshStandardMaterial({ color: 0xb8403c, roughness: 0.72, side: THREE.DoubleSide }),
    umbrellaCoastal: new THREE.MeshStandardMaterial({ color: 0x5c8ca3, roughness: 0.72, side: THREE.DoubleSide }),
    loungerWhite: new THREE.MeshStandardMaterial({ color: 0xf4f4f2, roughness: 0.55 }),
    loungerPad: new THREE.MeshStandardMaterial({ color: 0x4c89a8, roughness: 0.75 }),
    windowDark: new THREE.MeshStandardMaterial({ color: 0x354756, roughness: 0.2, metalness: 0.4 }),
    neighborOlive: new THREE.MeshStandardMaterial({ color: 0x5f6e59, roughness: 0.88 }),
    neighborFlatRoof: new THREE.MeshStandardMaterial({ color: 0xb8b8b2, roughness: 0.9 }),
    neighborTeal: new THREE.MeshStandardMaterial({ color: 0x3c86a8, roughness: 0.85 }),
    neighborSlateRoof: new THREE.MeshStandardMaterial({ color: 0x6e7b85, roughness: 0.88 }),
    carRed: new THREE.MeshStandardMaterial({ color: 0xa62c34, roughness: 0.32, metalness: 0.35 }),
    carWhite: new THREE.MeshStandardMaterial({ color: 0xebeef2, roughness: 0.35, metalness: 0.25 }),
    carSilver: new THREE.MeshStandardMaterial({ color: 0x9aa3ad, roughness: 0.35, metalness: 0.45 }),
    carDark: new THREE.MeshStandardMaterial({ color: 0x2a313a, roughness: 0.35, metalness: 0.35 }),
    carYellow: new THREE.MeshStandardMaterial({ color: 0xd9a838, roughness: 0.35, metalness: 0.3 }),
    carTire: new THREE.MeshStandardMaterial({ color: 0x1e2024, roughness: 0.9 }),
    fenceWhite: new THREE.MeshStandardMaterial({ color: 0xf2f2ee, roughness: 0.6 }),
  };

  // =========================================================================
  // 1. GROUND PLANE, STREETS, TERRACOTTA COURTYARD & PARKING LOT
  // =========================================================================
  const earth = new THREE.Mesh(new THREE.PlaneGeometry(240, 240), mats.grass);
  earth.rotation.x = -Math.PI * 0.5;
  earth.position.set(IN(450), IN(groundY - 0.8), IN(0));
  earth.receiveShadow = true;
  group.add(earth);

  // East back street (running N-S behind the triplex kitchen window, x: -290..-46)
  addBoxIn(group, -290, -46, groundY - 0.4, groundY + 0.1, -900, 900, mats.asphaltRoad, {
    name: 'East_Street_Road',
    castShadow: false,
  });
  addBoxIn(group, -46, -34, groundY, groundY + 1.4, -520, 560, mats.sidewalk, { castShadow: false });

  // Terracotta-red courtyard pavers around North entry & West poolside border
  addBoxIn(group, -34, 348, groundY, -0.4, PLAN.zNorth + EW, 290, mats.terracotta, {
    name: 'North_Terracotta_Walkway',
    castShadow: false,
  });
  addBoxIn(group, PLAN.xWest + EW, 348, groundY, -0.4, -395, PLAN.zNorth + EW, mats.terracotta, {
    name: 'West_Terracotta_Apron',
    castShadow: false,
  });
  // Clean white concrete entry step pad right outside Unit 21's 32" entry door
  addBoxIn(group, 200, 260, -3.5, -0.2, PLAN.zNorth + EW, PLAN.zNorth + EW + 36, mats.poolDeckWhite, {
    castShadow: false,
  });

  // =========================================================================
  // 2. ICONIC CURVED / CRESCENT TURQUOISE SWIMMING POOL & WHITE POOL DECK
  //    Matches the exact curved shape from the aerial photos!
  // =========================================================================
  // White concrete pool deck (x: 348..630, z: -360..265)
  addBoxIn(group, 348, 630, groundY, -0.3, -360, 265, mats.poolDeckWhite, {
    name: 'Pool_Deck_White',
    castShadow: false,
  });
  // Low white pool-area perimeter fence separating pool deck from North walkway & West parking lot
  addBoxIn(group, 348, 628, 0, 36, 260, 264, mats.fenceWhite, { castShadow: false });
  addBoxIn(group, 624, 628, 0, 36, -180, 264, mats.fenceWhite, { castShadow: false });

  // Custom curved crescent/fan-shaped turquoise pool using THREE.ShapeGeometry!
  const makePoolShape = (inset = 0) => {
    const s = new THREE.Shape();
    // Shape coords map (x -> world +X, y -> world -Z via rotation.x = -PI/2)
    // So +y in shape = South (-Z), -y in shape = North (+Z)
    const i = inset;
    // Start at North-East tip near Unit 21 (x=392, z=+112 -> y=-112)
    s.moveTo(IN(392 + i), IN(-112 + i));
    // Smooth concave North arc curving inward around the sun-lounger patio toward North-West tip (x=590, z=+76)
    s.quadraticCurveTo(IN(498), IN(-35 + i * 1.4), IN(590 - i), IN(-76 + i));
    // Curved West-South edge curving cleanly back toward South-West corner (x=548, z=-252)
    s.quadraticCurveTo(IN(572 - i), IN(95), IN(548 - i), IN(252 - i));
    // Straight South edge (x=548 -> x=424 at z=-252)
    s.lineTo(IN(424 + i), IN(252 - i));
    // Straight East edge running parallel to triplex back to NE corner
    s.lineTo(IN(392 + i), IN(-112 + i));
    return s;
  };

  // Terracotta brick pool coping border
  const copingGeo = new THREE.ShapeGeometry(makePoolShape(0), 28);
  const copingMesh = new THREE.Mesh(copingGeo, mats.terracotta);
  copingMesh.rotation.x = -Math.PI * 0.5;
  copingMesh.position.y = IN(0.15);
  copingMesh.receiveShadow = true;
  copingMesh.name = 'Pool_Coping_Curved';
  group.add(copingMesh);

  // Shimmering turquoise pool water slightly inset inside terracotta coping
  const waterGeo = new THREE.ShapeGeometry(makePoolShape(9), 28);
  const waterMesh = new THREE.Mesh(waterGeo, mats.poolWater);
  waterMesh.rotation.x = -Math.PI * 0.5;
  waterMesh.position.y = IN(0.45);
  waterMesh.name = 'Pool_Water_Curved';
  group.add(waterMesh);

  // Prevent player from walking into the swimming pool
  wallColliders.push({
    xMin: IN(394),
    xMax: IN(582),
    yMin: 0,
    yMax: IN(40),
    zMin: IN(-250),
    zMax: IN(96),
    tag: 'wall',
  });

  // Poolside Beach Umbrellas (matching Image 1 & 2: coastal & red umbrellas around North/South deck)
  const addUmbrella = (ux, uz, mat) => {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(IN(1.0), IN(1.0), IN(88), 10), mats.loungerWhite);
    pole.position.set(IN(ux), IN(44), IN(uz));
    pole.castShadow = true;
    group.add(pole);
    const canopy = new THREE.Mesh(new THREE.ConeGeometry(IN(44), IN(16), 8), mat);
    canopy.position.set(IN(ux), IN(86), IN(uz));
    canopy.castShadow = true;
    group.add(canopy);
  };
  addUmbrella(486, 152, mats.umbrellaRed);
  addUmbrella(404, 212, mats.umbrellaCoastal);
  addUmbrella(568, 206, mats.umbrellaCoastal);
  addUmbrella(444, -310, mats.umbrellaCoastal);

  // Poolside white lounge chairs with blue cushions along North patio arc
  for (const [lx, lz] of [[420, 140], [452, 168], [516, 178], [552, 156]]) {
    addBoxIn(group, lx - 11, lx + 11, 8, 12, lz - 28, lz + 28, mats.loungerWhite);
    addBoxIn(group, lx - 10, lx + 10, 12, 14, lz - 26, lz + 26, mats.loungerPad, { castShadow: false });
    addBoxIn(group, lx - 11, lx + 11, 12, 24, lz + 12, lz + 28, mats.loungerWhite);
  }

  // =========================================================================
  // 3. CENTRAL ASPHALT PARKING LOT, ANGLED STRIPES, PARKED CARS & GULF BLVD
  // =========================================================================
  // Dark asphalt parking lot West of the pool deck (x: 630..1195, z: -265..265)
  addBoxIn(group, 630, 1195, groundY - 0.3, -0.35, -265, 265, mats.asphaltLot, {
    name: 'Central_Parking_Lot',
    castShadow: false,
  });
  // Terracotta border walkways lining North & South edges of parking lot
  addBoxIn(group, 630, 1185, groundY, 0.2, 265, 290, mats.terracotta, { castShadow: false });
  addBoxIn(group, 630, 1185, groundY, 0.2, -290, -265, mats.terracotta, { castShadow: false });

  // Yellow angled parking stall lines along North (+Z) & South (-Z) sides of lot
  for (let px = 685; px <= 1110; px += 92) {
    // North row stripes
    const sN = new THREE.Mesh(new THREE.BoxGeometry(IN(5), IN(0.5), IN(145)), mats.stripeYellow);
    sN.position.set(IN(px), IN(0.05), IN(188));
    sN.rotation.y = 0.28;
    group.add(sN);
    // South row stripes
    const sS = new THREE.Mesh(new THREE.BoxGeometry(IN(5), IN(0.5), IN(145)), mats.stripeYellow);
    sS.position.set(IN(px), IN(0.05), IN(-188));
    sS.rotation.y = -0.28;
    group.add(sS);
  }

  // Stylized parked cars in the lot (matching the aerial views!)
  const addCar = (cx, cz, yaw, bodyMat) => {
    const car = new THREE.Group();
    car.position.set(IN(cx), IN(0), IN(cz));
    car.rotation.y = yaw;
    // Lower chassis
    addBoxIn(car, -35, 35, 9, 28, -82, 82, bodyMat);
    // Cabin greenhouse
    addBoxIn(car, -31, 31, 28, 49, -40, 32, bodyMat);
    addBoxIn(car, -31.5, 31.5, 30, 46, -34, 26, mats.windowDark, { castShadow: false });
    // 4 tires
    for (const [wx, wz] of [[-33, -52], [33, -52], [-33, 52], [33, 52]]) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(IN(11), IN(11), IN(7), 12), mats.carTire);
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(IN(wx), IN(11), IN(wz));
      car.add(wheel);
    }
    group.add(car);
  };
  addCar(710, 175, 0.28, mats.carYellow);
  addCar(802, 175, 0.28, mats.carDark);
  addCar(894, 175, 0.28, mats.carWhite);
  addCar(986, 175, 0.28, mats.carSilver);
  addCar(712, -165, -0.35, mats.carRed);
  addCar(805, -172, -0.35, mats.carSilver);
  addCar(992, -175, -0.32, mats.carWhite);

  // Gulf Blvd sidewalk + 4-lane coastal boulevard along the far West edge (x: 1195..1560)
  addBoxIn(group, 1195, 1255, groundY, 1.2, -900, 900, mats.sidewalk, { castShadow: false });
  addBoxIn(group, 1255, 1560, groundY - 0.4, groundY + 0.2, -900, 900, mats.gulfBlvdRoad, {
    name: 'Gulf_Blvd_Road',
    castShadow: false,
  });
  // Solid edge line & dashed lane markings on Gulf Blvd
  addBoxIn(group, 1272, 1278, groundY + 0.25, groundY + 0.45, -900, 900, mats.stripeWhite, { castShadow: false });
  for (let dz = -800; dz <= 800; dz += 140) {
    addBoxIn(group, 1385, 1392, groundY + 0.25, groundY + 0.45, dz, dz + 55, mats.stripeWhite, { castShadow: false });
  }

  // =========================================================================
  // 4. TWO CONNECTED NEIGHBOR CONDOS SOUTH OF UNIT 21 + SHARED BROWN HIP ROOF
  // =========================================================================
  addBoxIn(group, -EW, PLAN.xWest + EW, groundY, H + 5, -376, -EW, mats.stuccoWhite, {
    colliders: wallColliders,
    name: 'Connected_Neighbor_Condos',
  });
  // Terracotta fascia trim stripe along eaves: neighbor condos in exteriorGroup, Unit 21 cap in ceilingGroup
  addBoxIn(group, -EW - 4, PLAN.xWest + EW + 4, H + 2, H + 8, -382, 0, mats.terracotta, {
    name: 'Triplex_Eave_Fascia_Neighbors',
    castShadow: false,
  });
  addBoxIn(ceilingGroup, -EW - 4, PLAN.xWest + EW + 4, H + 2, H + 8, 0, PLAN.zNorth + EW + 4, mats.terracotta, {
    name: 'Triplex_Eave_Fascia_Unit21',
    castShadow: false,
  });
  // Neighboring condos' poolside windows on West facade (+X)
  for (const [z1, z2] of [[-168, -28], [-352, -212]]) {
    addBoxIn(group, PLAN.xWest + EW - 0.5, PLAN.xWest + EW + 1.2, 30, 88, z1, z2, mats.windowDark, { castShadow: false });
    addBoxIn(group, PLAN.xWest + EW - 0.8, PLAN.xWest + EW + 1.8, 28, 32, z1 - 3, z2 + 3, baseMats.trimWhite, { castShadow: false });
    addBoxIn(group, PLAN.xWest + EW - 0.8, PLAN.xWest + EW + 1.8, 86, 90, z1 - 3, z2 + 3, baseMats.trimWhite, { castShadow: false });
  }

  buildHipRoofSection(group, {
    xMin: -EW - 12,
    xMax: PLAN.xWest + EW + 12,
    zMin: -388,
    zMax: 0,
    eaveY: H + 7,
    ridgeY: H + 86,
    hipSouth: true,
    hipNorth: false,
    roofMat: mats.roofBrown,
    ridgeMat: mats.roofRidge,
  });
  buildHipRoofSection(ceilingGroup, {
    xMin: -EW - 12,
    xMax: PLAN.xWest + EW + 12,
    zMin: 0,
    zMax: PLAN.zNorth + EW + 12,
    eaveY: H + 7,
    ridgeY: H + 86,
    hipSouth: false,
    hipNorth: true,
    roofMat: mats.roofBrown,
    ridgeMat: mats.roofRidge,
  });

  // =========================================================================
  // 5. FULL SURROUNDING RESORT COTTAGES & NEIGHBORING BUILDINGS (from aerials!)
  // =========================================================================
  const addCottage = (x1, x2, z1, z2, heightIn, roofPeakIn, name) => {
    addBoxIn(group, x1, x2, groundY, heightIn, z1, z2, mats.stuccoWhite, { name });
    buildHipRoofSection(group, {
      xMin: x1 - 10,
      xMax: x2 + 10,
      zMin: z1 - 10,
      zMax: z2 + 10,
      eaveY: heightIn,
      ridgeY: heightIn + roofPeakIn,
      hipSouth: true,
      hipNorth: true,
      roofMat: mats.roofBrown,
      ridgeMat: mats.roofRidge,
    });
    // Subtle front/side windows
    const zm = (z1 + z2) * 0.5;
    addBoxIn(group, x1 + 30, x2 - 30, 38, 78, z1 - 1, z1 + 1, mats.windowDark, { castShadow: false });
    if (heightIn > 155) {
      addBoxIn(group, x1 + 30, x2 - 30, 118, 152, z1 - 1, z1 + 1, mats.windowDark, { castShadow: false });
    }
    addBoxIn(group, x1 - 1, x1 + 1, 38, 78, zm - 36, zm + 36, mats.windowDark, { castShadow: false });
  };

  // NORTH ROW: 4 charming 2-story white-stucco brown-roofed beach cottages (14134, pool cottage, 14141, 14151)
  addCottage(0, 260, 305, 490, 175, 76, 'North_Cottage_14134');
  addCottage(295, 585, 305, 495, 180, 78, 'North_Cottage_Poolside');
  addCottage(625, 925, 305, 500, 180, 78, 'North_Cottage_14141');
  addCottage(965, 1180, 305, 505, 150, 68, 'North_Cottage_14151');

  // SOUTH ROW: Poolside wing + parking-lot row + Gulf Blvd front cottage
  addCottage(510, 650, -490, -295, 126, 56, 'South_Poolside_Cabana');
  addCottage(660, 965, -485, -295, 142, 64, 'South_Row_Condos');
  addCottage(1000, 1180, -490, -295, 134, 62, 'South_GulfBlvd_Office');

  // Adjacent South-East olive-green 2-story flat-roof apartment building (top-right in Image 2)
  addBoxIn(group, 25, 390, groundY, 198, -760, -445, mats.neighborOlive, { name: 'Neighbor_SE_Building' });
  addBoxIn(group, 18, 398, 196, 206, -768, -438, mats.neighborFlatRoof);
  // Adjacent South-West coastal teal beach house (bottom-right in Image 2)
  addBoxIn(group, 500, 880, groundY, 215, -780, -535, mats.neighborTeal, { name: 'Neighbor_SW_TealHouse' });
  buildHipRoofSection(group, {
    xMin: 486,
    xMax: 894,
    zMin: -794,
    zMax: -522,
    eaveY: 215,
    ridgeY: 295,
    hipSouth: true,
    hipNorth: true,
    roofMat: mats.neighborSlateRoof,
    ridgeMat: mats.neighborSlateRoof,
  });

  // Neighbor building across the East road (visible faintly through kitchen window)
  addBoxIn(group, -520, -330, groundY, 126, -240, 240, mats.stuccoWhite, { name: 'Across_Street_Building' });
  addBoxIn(group, -530, -320, 126, 170, -250, 250, mats.roofBrown);

  // =========================================================================
  // 6. TROPICAL PALMS, CYPRESS & COURTYARD SHRUBS (Positioned per aerial photos)
  // =========================================================================
  const addPalm = (xIn, zIn, heightFt = 16) => {
    const palm = new THREE.Group();
    palm.position.set(IN(xIn), IN(groundY), IN(zIn));
    const hM = IN(heightFt * 12);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.2, hM, 9), mats.trunk);
    trunk.position.y = hM * 0.5;
    trunk.castShadow = true;
    palm.add(trunk);
    for (let f = 0; f < 7; f++) {
      const ang = (f / 7) * Math.PI * 2;
      const frond = new THREE.Mesh(new THREE.ConeGeometry(0.36, 1.85, 5), mats.foliageLight);
      frond.scale.set(1, 1, 0.16);
      frond.position.set(Math.cos(ang) * 0.72, hM - 0.1, Math.sin(ang) * 0.72);
      frond.rotation.z = -Math.PI * 0.36;
      frond.rotation.y = -ang;
      palm.add(frond);
    }
    group.add(palm);
  };

  const addShrub = (xIn, zIn, radiusIn = 20, heightIn = 34) => {
    const s = new THREE.Mesh(new THREE.DodecahedronGeometry(IN(radiusIn), 1), mats.foliageDark);
    s.scale.set(1.15, heightIn / (radiusIn * 1.6), 1.0);
    s.position.set(IN(xIn), IN(groundY + heightIn * 0.45), IN(zIn));
    s.castShadow = true;
    group.add(s);
  };

  // Tall cypress accent near South parking lot corner (visible in Image 1 & 2!)
  const cypress = new THREE.Mesh(new THREE.ConeGeometry(IN(36), IN(240), 9), mats.foliageDark);
  cypress.position.set(IN(965), IN(groundY + 120), IN(-310));
  cypress.castShadow = true;
  group.add(cypress);

  addPalm(332, -8, 17);
  addPalm(335, -185, 19);
  addPalm(362, 232, 16);
  addPalm(605, 228, 16);
  addPalm(615, -248, 17);
  addPalm(-36, -24, 15);
  addShrub(320, -18, 22, 36);
  addShrub(322, -55, 24, 42);
  addShrub(320, 178, 18, 28);
  addShrub(36, 260, 22, 34);
  addShrub(165, 272, 20, 32);
  addShrub(608, 18, 22, 34);
}

// Helper: Clean brown-shingle pitched / hip roof geometry from custom BufferGeometry
function buildHipRoofSection(parent, { xMin, xMax, zMin, zMax, eaveY, ridgeY, hipSouth, hipNorth, roofMat, ridgeMat }) {
  const x0 = IN(xMin), x1 = IN(xMax), xm = (x0 + x1) * 0.5;
  const z0 = IN(zMin), z1 = IN(zMax);
  const y0 = IN(eaveY), y1 = IN(ridgeY);
  const hipInset = Math.min((x1 - x0) * 0.45, (z1 - z0) * 0.45);
  const rz0 = hipSouth ? z0 + hipInset : z0;
  const rz1 = hipNorth ? z1 - hipInset : z1;

  // Build outward-facing roof slope triangles
  const verts = [
    // East slope (x0 -> xm)
    x0, y0, z0,  x0, y0, z1,  xm, y1, rz1,
    x0, y0, z0,  xm, y1, rz1, xm, y1, rz0,
    // West slope (x1 -> xm)
    x1, y0, z1,  x1, y0, z0,  xm, y1, rz0,
    x1, y0, z1,  xm, y1, rz0, xm, y1, rz1,
  ];
  if (hipNorth) {
    verts.push(x0, y0, z1,  x1, y0, z1,  xm, y1, rz1);
  }
  if (hipSouth) {
    verts.push(x1, y0, z0,  x0, y0, z0,  xm, y1, rz0);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, roofMat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.name = 'Triplex_Hip_Roof';
  parent.add(mesh);

  // Subtle ridge cap beam along top peak
  const ridgeLen = Math.max(0.1, rz1 - rz0);
  const cap = new THREE.Mesh(new THREE.BoxGeometry(IN(8), IN(5), ridgeLen), ridgeMat);
  cap.position.set(xm, y1, (rz0 + rz1) * 0.5);
  parent.add(cap);
}
