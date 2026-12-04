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

  // Walkable ground-level perimeter: player can walk out the North entry door & around the West corner to the pool deck!
  wallColliders.push(
    { xMin: IN(-120), xMax: IN(520), yMin: 0, yMax: IN(80), zMin: IN(285), zMax: IN(290), tag: 'wall' },
    { xMin: IN(-120), xMax: IN(520), yMin: 0, yMax: IN(80), zMin: IN(-400), zMax: IN(-395), tag: 'wall' },
    { xMin: IN(-120), xMax: IN(-115), yMin: 0, yMax: IN(80), zMin: IN(-400), zMax: IN(290), tag: 'wall' },
    { xMin: IN(515), xMax: IN(520), yMin: 0, yMax: IN(80), zMin: IN(-400), zMax: IN(290), tag: 'wall' },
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
    poolDeckWhite: new THREE.MeshStandardMaterial({ color: 0xe9e8e4, roughness: 0.82 }),
    poolWater: new THREE.MeshStandardMaterial({ color: 0x3ec5df, roughness: 0.16, metalness: 0.12 }),
    poolWall: new THREE.MeshStandardMaterial({ color: 0x9be4f0, roughness: 0.5 }),
    asphaltRoad: new THREE.MeshStandardMaterial({ color: 0x8e9296, roughness: 0.94 }),
    sidewalk: new THREE.MeshStandardMaterial({ color: 0xcbc7bf, roughness: 0.9 }),
    grass: new THREE.MeshStandardMaterial({ color: 0x628a4f, roughness: 0.94 }),
    foliageDark: new THREE.MeshStandardMaterial({ color: 0x376632, roughness: 0.8 }),
    foliageLight: new THREE.MeshStandardMaterial({ color: 0x4f8341, roughness: 0.78 }),
    trunk: new THREE.MeshStandardMaterial({ color: 0x826a53, roughness: 0.92 }),
    umbrellaRed: new THREE.MeshStandardMaterial({ color: 0xb8403c, roughness: 0.72, side: THREE.DoubleSide }),
    loungerWhite: new THREE.MeshStandardMaterial({ color: 0xf4f4f2, roughness: 0.55 }),
    windowDark: new THREE.MeshStandardMaterial({ color: 0x354756, roughness: 0.2, metalness: 0.4 }),
  };

  // =========================================================================
  // 1. GROUND PLANE, TERRACOTTA COURTYARD, WHITE POOL DECK & EAST ROAD
  // =========================================================================
  // Base earth/grass ground plane
  const earth = new THREE.Mesh(new THREE.PlaneGeometry(140, 140), mats.grass);
  earth.rotation.x = -Math.PI * 0.5;
  earth.position.set(IN(180), IN(groundY - 0.5), IN(0));
  earth.receiveShadow = true;
  group.add(earth);

  // East paved street / road (running N-S outside the Kitchen East window, x: -290..-46)
  addBoxIn(group, -290, -46, groundY - 0.4, groundY + 0.1, -600, 600, mats.asphaltRoad, {
    name: 'East_Street_Road',
    castShadow: false,
  });
  // Concrete road curb & narrow grass/walkway verge along East wall
  addBoxIn(group, -46, -34, groundY, groundY + 1.4, -440, 340, mats.sidewalk, { castShadow: false });

  // Terracotta-red courtyard pavers around North entry & West poolside border (matches satellite imagery!)
  addBoxIn(group, -34, 348, groundY, -0.4, PLAN.zNorth + EW, 290, mats.terracotta, {
    name: 'North_Terracotta_Walkway',
    castShadow: false,
  });
  addBoxIn(group, PLAN.xWest + EW, 348, groundY, -0.4, -395, PLAN.zNorth + EW, mats.terracotta, {
    name: 'West_Terracotta_Apron',
    castShadow: false,
  });
  // Clean white concrete entry step pad right outside the 32" entry door
  addBoxIn(group, 200, 260, -3.5, -0.2, PLAN.zNorth + EW, PLAN.zNorth + EW + 36, mats.poolDeckWhite, {
    castShadow: false,
  });

  // =========================================================================
  // 2. SIGNATURE TURQUOISE SWIMMING POOL & WHITE POOL DECK (West of Triplex!)
  // =========================================================================
  // White concrete pool deck surrounding the pool (x: 348..650, z: -380..210)
  addBoxIn(group, 348, 650, groundY, -0.3, -380, 210, mats.poolDeckWhite, {
    name: 'Pool_Deck_White',
    castShadow: false,
  });
  // Terracotta brick coping frame around pool perimeter
  addBoxIn(group, 396, 566, -0.3, 0.3, -308, 128, mats.terracotta, { name: 'Pool_Coping_Main', castShadow: false });
  // Deep turquoise pool water (main rectangular basin + angled West bay matching satellite shape!)
  addBoxIn(group, 404, 558, -0.2, 0.5, -300, 120, mats.poolWater, { name: 'Pool_Water_Main', castShadow: false });
  addBoxIn(group, 540, 608, -0.3, 0.3, -150, 92, mats.terracotta, { castShadow: false });
  addBoxIn(group, 548, 600, -0.2, 0.5, -142, 84, mats.poolWater, { name: 'Pool_Water_Bay', castShadow: false });
  // Prevent player from walking into deep water
  wallColliders.push({
    xMin: IN(400),
    xMax: IN(602),
    yMin: 0,
    yMax: IN(40),
    zMin: IN(-304),
    zMax: IN(124),
    tag: 'wall',
  });

  // Red poolside patio umbrella + lounge chairs (right where Image 2 shows them near North-West of pool!)
  const umbX = 485;
  const umbZ = 162;
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(IN(1.1), IN(1.1), IN(92), 12), mats.loungerWhite);
  pole.position.set(IN(umbX), IN(46), IN(umbZ));
  pole.castShadow = true;
  group.add(pole);
  const canopy = new THREE.Mesh(new THREE.ConeGeometry(IN(48), IN(18), 8), mats.umbrellaRed);
  canopy.position.set(IN(umbX), IN(90), IN(umbZ));
  canopy.castShadow = true;
  group.add(canopy);

  // Poolside white lounge chairs facing the pool
  for (const lz of [136, 168, 200]) {
    addBoxIn(group, 395, 452, 8, 12, lz - 11, lz + 11, mats.loungerWhite);
    addBoxIn(group, 395, 412, 12, 24, lz - 11, lz + 11, mats.loungerWhite);
    addBoxIn(group, 398, 402, 0, 8, lz - 10, lz + 10, mats.loungerWhite, { castShadow: false });
    addBoxIn(group, 446, 450, 0, 8, lz - 10, lz + 10, mats.loungerWhite, { castShadow: false });
  }

  // =========================================================================
  // 3. TWO CONNECTED NEIGHBOR CONDOS SOUTH OF UNIT 21 + SHARED BROWN HIP ROOF
  //    Unit 21: z = 0..185.25" (North / left-most unit)
  //    Unit 22 (middle) & Unit 23 (south): z = -376..-6"
  // =========================================================================
  // Connected neighboring condos body (matches exact 23'-10" width x:-6..292, height 121")
  addBoxIn(group, -EW, PLAN.xWest + EW, groundY, H + 5, -376, -EW, mats.stuccoWhite, {
    colliders: wallColliders,
    name: 'Connected_Neighbor_Condos',
  });
  // Terracotta fascia trim stripe along eaves: neighbor condos in exteriorGroup, Unit 21 cap in ceilingGroup (so Dollhouse cuts away cleanly!)
  addBoxIn(group, -EW - 4, PLAN.xWest + EW + 4, H + 2, H + 8, -382, 0, mats.terracotta, {
    name: 'Triplex_Eave_Fascia_Neighbors',
    castShadow: false,
  });
  addBoxIn(ceilingGroup, -EW - 4, PLAN.xWest + EW + 4, H + 2, H + 8, 0, PLAN.zNorth + EW + 4, mats.terracotta, {
    name: 'Triplex_Eave_Fascia_Unit21',
    castShadow: false,
  });
  // Neighboring condos' poolside windows on West facade (+X) so exterior looks authentic!
  for (const [z1, z2] of [[-168, -28], [-352, -212]]) {
    addBoxIn(group, PLAN.xWest + EW - 0.5, PLAN.xWest + EW + 1.2, 30, 88, z1, z2, mats.windowDark, { castShadow: false });
    addBoxIn(group, PLAN.xWest + EW - 0.8, PLAN.xWest + EW + 1.8, 28, 32, z1 - 3, z2 + 3, baseMats.trimWhite, { castShadow: false });
    addBoxIn(group, PLAN.xWest + EW - 0.8, PLAN.xWest + EW + 1.8, 86, 90, z1 - 3, z2 + 3, baseMats.trimWhite, { castShadow: false });
  }

  // Warm Brown-Shingle Hipped Roof over Neighbor Condos (always visible) + Unit 21 Roof Section (in ceilingGroup so Dollhouse cuts it cleanly!)
  // Neighbor roof body (z: -386 .. 0, pitched ridge running N-S at x = 143")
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
  // Unit 21 roof hip cap (lives in ceilingGroup so it shows outside in Walkthrough & lifts off in Dollhouse/Top-Down!)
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
  // 4. NEIGHBORING BEACH COTTAGES (North across courtyard & East across road)
  // =========================================================================
  // North neighboring cottage across the terracotta courtyard walkway (left of triplex in Image 2)
  addBoxIn(group, 10, 290, groundY, 118, 305, 470, mats.stuccoWhite, { name: 'North_Neighbor_Cottage' });
  buildHipRoofSection(group, {
    xMin: -2,
    xMax: 302,
    zMin: 295,
    zMax: 480,
    eaveY: 118,
    ridgeY: 192,
    hipSouth: true,
    hipNorth: true,
    roofMat: mats.roofBrown,
    ridgeMat: mats.roofRidge,
  });
  // Neighbor building across the East road (visible faintly through kitchen window)
  addBoxIn(group, -520, -330, groundY, 126, -240, 240, mats.stuccoWhite, { name: 'Across_Street_Building' });
  addBoxIn(group, -530, -320, 126, 170, -250, 250, mats.roofBrown);

  // =========================================================================
  // 5. CLEAN COASTAL TROPICAL SHRUBS & PALM TREES (Framed cleanly — never blocking view!)
  // =========================================================================
  const addPalm = (xIn, zIn, heightFt = 15) => {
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

  // Tropical foliage placed per satellite photo (framing the pool & courtyard nicely without blocking windows!)
  addPalm(332, -8, 17);    // Between Unit 21 & Unit 22 poolside
  addPalm(335, -185, 19);  // Between Unit 22 & Unit 23 poolside
  addPalm(362, 232, 16);   // North-West courtyard corner
  addPalm(-36, -24, 15);   // Street-side tropical palm
  addShrub(320, -18, 22, 36);
  addShrub(322, -55, 24, 42);
  addShrub(320, 178, 18, 28);
  addShrub(36, 260, 22, 34);
  addShrub(165, 272, 20, 32);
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
