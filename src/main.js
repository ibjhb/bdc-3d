import * as THREE from 'three';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import { IN, INCH, PLAN, ROOMS } from './plan.js';
import { buildArchitecture } from './scene/architecture.js';
import { buildFixtures } from './scene/fixtures.js';
import { buildFurniture } from './scene/furniture.js';
import { buildOverlays } from './scene/overlays.js';
import { WalkthroughController } from './controls.js';
import { FloorplanMinimap } from './minimap.js';
import { Canvas3DRenderer } from './canvas3d.js';

// =========================================================================
// 1. RENDERER, SCENE, CAMERA & FLORIDA COASTAL LIGHTING
// =========================================================================
const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent) || window.innerWidth <= 820;

// Collapse the controls drawer immediately on mobile before WebGL init
if (window.innerWidth <= 820) {
  const drawerElInit = document.getElementById('control-drawer');
  const collapseBtnInit = document.getElementById('btn-collapse');
  if (drawerElInit && !drawerElInit.classList.contains('collapsed')) {
    drawerElInit.classList.add('collapsed');
    if (collapseBtnInit) collapseBtnInit.textContent = '+';
  }
}

const showErrorBanner = (msg) => {
  let el = document.getElementById('webgl-error-banner');
  if (!el) {
    el = document.createElement('div');
    el.id = 'webgl-error-banner';
    el.style.cssText = 'position:fixed;top:76px;left:12px;right:12px;z-index:999;background:rgba(127,29,29,0.95);color:#fff;padding:12px 14px;border-radius:12px;border:1px solid #f87171;font:500 12.5px/1.45 -apple-system,sans-serif;white-space:pre-line;';
    document.body.appendChild(el);
  }
  el.textContent = msg;
};
window.addEventListener('error', (e) => showErrorBanner(`3D Render Error: ${e.message || 'Unknown error'}`));

const forceSoftware = new URLSearchParams(window.location.search).get('software') === '1';
const canvas = document.getElementById('scene-canvas');

function canUseHealthyWebGL2() {
  try {
    const probe = document.createElement('canvas');
    probe.width = 4;
    probe.height = 4;
    const gl = probe.getContext('webgl2', {
      antialias: false,
      failIfMajorPerformanceCaveat: false,
    });
    if (!gl || gl.isContextLost()) return false;
    // Verify the GPU context can actually execute a draw/clear and read back pixels
    gl.clearColor(0.2, 0.6, 0.8, 1.0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    const px = new Uint8Array(4);
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
    const ok = !gl.isContextLost() && px[3] > 200 && px[2] > 150;
    const loseExt = gl.getExtension('WEBGL_lose_context');
    if (loseExt) loseExt.loseContext();
    return ok;
  } catch {
    return false;
  }
}

function createBestRenderer(targetCanvas) {
  if (!forceSoftware && canUseHealthyWebGL2()) {
    try {
      const r = new THREE.WebGLRenderer({
        canvas: targetCanvas,
        antialias: !isMobile,
        powerPreference: isMobile ? 'default' : 'high-performance',
        failIfMajorPerformanceCaveat: false,
      });
      if (r.getContext() && !r.getContext().isContextLost()) {
        r.shadowMap.enabled = true;
        r.shadowMap.type = THREE.PCFSoftShadowMap;
        r.toneMapping = THREE.ACESFilmicToneMapping;
        r.toneMappingExposure = 1.08;
        return r;
      }
    } catch {
      // Fall straight through to Canvas 2D Software 3D
    }
  }

  // Pure HTML5 Canvas 2D Software 3D Engine (never touches broken WebGL/GPU contexts!)
  const fresh2d = targetCanvas.cloneNode(false);
  targetCanvas.replaceWith(fresh2d);
  return new Canvas3DRenderer(fresh2d);
}

let renderer = createBestRenderer(canvas);
let activeCanvas = renderer.domElement;
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
renderer.setSize(window.innerWidth, window.innerHeight);

function switchToSoftwareRenderer() {
  if (renderer.isSoftware3D) return;
  const fresh2d = activeCanvas.cloneNode(false);
  activeCanvas.replaceWith(fresh2d);
  renderer = new Canvas3DRenderer(fresh2d);
  activeCanvas = renderer.domElement;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setSize(window.innerWidth, window.innerHeight);
  if (typeof controller !== 'undefined' && controller.setDomElement) {
    controller.setDomElement(activeCanvas);
  }
}

if (!renderer.isSoftware3D) {
  activeCanvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    switchToSoftwareRenderer();
  });
}

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9bd0e8); // Bright Florida coastal sky
scene.fog = new THREE.Fog(0x9bd0e8, 28, 125);

const camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.06, 220);

// Warm Florida Gulf sunlight pouring through West mulled windows + soft coastal bounce
const hemiLight = new THREE.HemisphereLight(0xeef8ff, 0xd8cbb8, 0.85);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight(0xfff4e0, 1.55);
sunLight.position.set(16, 12, 4); // Shining from West/Gulf side into the 4 mulled windows
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(isMobile ? 1024 : 2048, isMobile ? 1024 : 2048);
sunLight.shadow.camera.near = 1;
sunLight.shadow.camera.far = 40;
sunLight.shadow.camera.left = -10;
sunLight.shadow.camera.right = 10;
sunLight.shadow.camera.top = 10;
sunLight.shadow.camera.bottom = -10;
sunLight.shadow.bias = -0.0005;
scene.add(sunLight);

const fillLight = new THREE.DirectionalLight(0xd9efff, 0.45);
fillLight.position.set(-10, 8, -5); // Soft East-window daylight fill
scene.add(fillLight);

// =========================================================================
// 2. BUILD ALL SCENE LAYERS (Architecture, Fixtures, Furniture, Overlays)
// =========================================================================
const arch = buildArchitecture(scene);
const fixtures = buildFixtures(scene, arch.ceilingGroup);
const furniture = buildFurniture(scene);
const overlays = buildOverlays(scene);

// Track state
const state = {
  showFurniture: true,
  showFixtures: true,
  whiteboxMode: false,
  showCeiling: true,
  userCeilingPref: true,
  showOverlay: false,
};

// =========================================================================
// 3. ARCHITECTURAL WHITE-BOX MODE (Clean Material Swap + Exact Restore)
// =========================================================================
const originalMaterials = new Map();
const whiteboxMatWall = new THREE.MeshStandardMaterial({ color: 0xf4f5f7, roughness: 0.9, metalness: 0.0 });
const whiteboxMatFloor = new THREE.MeshStandardMaterial({ color: 0xe2e6ec, roughness: 0.92, metalness: 0.0 });
const whiteboxMatAccent = new THREE.MeshStandardMaterial({ color: 0xd5dce5, roughness: 0.85, metalness: 0.0 });
const whiteboxMatGlass = new THREE.MeshStandardMaterial({
  color: 0xcbe8f6,
  transparent: true,
  opacity: 0.22,
  roughness: 0.1,
  depthWrite: false,
});

function setWhiteboxMode(enabled) {
  state.whiteboxMode = enabled;
  const targets = [arch.archGroup, arch.ceilingGroup, fixtures.fixturesGroup, furniture.furnitureGroup];
  for (const root of targets) {
    root.traverse((obj) => {
      if (!obj.isMesh) return;
      if (enabled) {
        if (!originalMaterials.has(obj)) originalMaterials.set(obj, obj.material);
        const orig = originalMaterials.get(obj);
        if (orig && orig.transparent) {
          obj.material = whiteboxMatGlass;
        } else if (obj.name.startsWith('Floor_') || obj.name.startsWith('Shower_Pan')) {
          obj.material = whiteboxMatFloor;
        } else if (root === fixtures.fixturesGroup || root === furniture.furnitureGroup) {
          obj.material = whiteboxMatAccent;
        } else {
          obj.material = whiteboxMatWall;
        }
      } else if (originalMaterials.has(obj)) {
        obj.material = originalMaterials.get(obj);
      }
    });
  }
}

// =========================================================================
// 4. INTERACTABLES, COLLIDERS & WALKTHROUGH CONTROLLER
// =========================================================================
function getActiveColliders() {
  const list = [...arch.wallColliders];
  if (state.showFixtures) list.push(...fixtures.fixtureColliders);
  if (state.showFurniture) list.push(...furniture.furnitureColliders);
  return list;
}

function getInteractables() {
  const objs = [];
  for (const d of arch.interactiveDoors) objs.push(...d.hitMeshes);
  if (state.showFurniture && furniture.murphyBed) {
    objs.push(...furniture.murphyBed.hitMeshes);
  }
  if (state.showFixtures) {
    for (const sw of fixtures.interactiveSwitches) objs.push(sw.hitbox);
  }
  if (state.showOverlay) {
    objs.push(...overlays.scopePins);
  }
  return objs;
}

const crosshairEl = document.getElementById('crosshair');
const promptEl = document.getElementById('interact-prompt');
const promptTextEl = document.getElementById('interact-text');
const scopeCardEl = document.getElementById('scope-card');
const scopeBadgeEl = document.getElementById('scope-card-badge');
const scopeTitleEl = document.getElementById('scope-card-title');
const scopeBodyEl = document.getElementById('scope-card-body');

function handleInteract(target) {
  if (!target) return;
  if (target.type === 'door') {
    target.door.toggle();
    syncDoorButtons();
    updateHoverUI(target);
  } else if (target.type === 'murphy') {
    target.murphy.toggle();
    syncMurphyButton();
    updateHoverUI(target);
  } else if (target.type === 'switch') {
    target.sw.toggle();
    syncLightButtons();
    updateHoverUI(target);
  } else if (target.type === 'scope') {
    const item = target.scopeItem;
    scopeBadgeEl.textContent = `TAG #${item.tag}`;
    scopeTitleEl.textContent = item.title;
    scopeBodyEl.textContent = item.summary;
    scopeCardEl.classList.remove('hidden');
  }
}

function updateHoverUI(target) {
  if (target) {
    crosshairEl.classList.add('interactive');
    promptTextEl.textContent = typeof target.label === 'function' ? target.label() : 'Interact';
    promptEl.classList.remove('hidden');
  } else {
    crosshairEl.classList.remove('interactive');
    promptEl.classList.add('hidden');
  }
}

const controller = new WalkthroughController({
  camera,
  domElement: activeCanvas,
  getActiveColliders,
  getInteractables,
  onInteract: handleInteract,
  onHoverChange: updateHoverUI,
  onPointerLockChange: () => {},
});

// =========================================================================
// 5. LIVE 2D FLOORPLAN MINIMAP
// =========================================================================
const minimap = new FloorplanMinimap(document.getElementById('minimap-canvas'), (xIn, zIn) => {
  controller.teleportToIn(xIn, zIn);
  setCameraModeUI('walk');
});

// =========================================================================
// 6. HUD WIRING (Modes, Layer Toggles, Rooms, Doors, Lights, .GLB Export)
// =========================================================================
const modeBtns = document.querySelectorAll('.mode-btn');
const toggleFurniture = document.getElementById('toggle-furniture');
const toggleFixtures = document.getElementById('toggle-fixtures');
const toggleWhitebox = document.getElementById('toggle-whitebox');
const toggleCeiling = document.getElementById('toggle-ceiling');
const toggleOverlay = document.getElementById('toggle-overlay');

const joystickEl = document.getElementById('mobile-joystick');
const joystickKnobEl = document.getElementById('mobile-joystick-knob');
const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

function updateJoystickVisibility() {
  if (!joystickEl) return;
  joystickEl.classList.toggle('visible', isTouchDevice && controller.mode === 'walk');
}

if (joystickEl && isTouchDevice) {
  let joyTouchId = null;
  const maxR = 38;
  const updateJoy = (clientX, clientY) => {
    const rect = joystickEl.getBoundingClientRect();
    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top + rect.height * 0.5;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > maxR) {
      dx = (dx / dist) * maxR;
      dy = (dy / dist) * maxR;
    }
    joystickKnobEl.style.transform = `translate(${dx}px, ${dy}px)`;
    controller.touchMove.x = dx / maxR;
    controller.touchMove.y = dy / maxR;
  };
  joystickEl.addEventListener('touchstart', (e) => {
    e.stopPropagation();
    if (joyTouchId === null && e.changedTouches.length > 0) {
      const t = e.changedTouches[0];
      joyTouchId = t.identifier;
      updateJoy(t.clientX, t.clientY);
    }
  }, { passive: true });
  joystickEl.addEventListener('touchmove', (e) => {
    e.stopPropagation();
    for (const t of e.changedTouches) {
      if (t.identifier === joyTouchId) {
        updateJoy(t.clientX, t.clientY);
        break;
      }
    }
  }, { passive: true });
  const resetJoy = (e) => {
    for (const t of e.changedTouches) {
      if (t.identifier === joyTouchId) {
        joyTouchId = null;
        controller.touchMove.x = 0;
        controller.touchMove.y = 0;
        joystickKnobEl.style.transform = 'translate(0px, 0px)';
        break;
      }
    }
  };
  joystickEl.addEventListener('touchend', resetJoy, { passive: true });
  joystickEl.addEventListener('touchcancel', resetJoy, { passive: true });
}

function setCameraModeUI(mode) {
  controller.setMode(mode);
  modeBtns.forEach((b) => b.classList.toggle('active', b.dataset.mode === mode));
  crosshairEl.classList.toggle('hidden', mode !== 'walk');
  updateJoystickVisibility();

  // Auto-hide ceiling in Dollhouse / Top-Down Plan views so interiors are wide open
  if (mode === 'walk') {
    state.showCeiling = state.userCeilingPref;
  } else {
    state.showCeiling = false;
  }
  arch.ceilingGroup.visible = state.showCeiling;
  toggleCeiling.checked = state.showCeiling;
}

modeBtns.forEach((btn) => {
  btn.addEventListener('click', () => setCameraModeUI(btn.dataset.mode));
});

// Layer Toggles
toggleFurniture.addEventListener('change', () => {
  state.showFurniture = toggleFurniture.checked;
  furniture.furnitureGroup.visible = state.showFurniture;
});

toggleFixtures.addEventListener('change', () => {
  state.showFixtures = toggleFixtures.checked;
  fixtures.fixturesGroup.visible = state.showFixtures;
  fixtures.ceilingFixturesGroup.visible = state.showFixtures;
});

toggleWhitebox.addEventListener('change', () => {
  setWhiteboxMode(toggleWhitebox.checked);
});

toggleCeiling.addEventListener('change', () => {
  state.showCeiling = toggleCeiling.checked;
  if (controller.mode === 'walk') state.userCeilingPref = state.showCeiling;
  arch.ceilingGroup.visible = state.showCeiling;
});

toggleOverlay.addEventListener('change', () => {
  state.showOverlay = toggleOverlay.checked;
  overlays.overlayGroup.visible = state.showOverlay;
  if (!state.showOverlay) scopeCardEl.classList.add('hidden');
});

document.getElementById('scope-card-close').addEventListener('click', () => {
  scopeCardEl.classList.add('hidden');
});

// Collapsible Right Drawer
const drawerEl = document.getElementById('control-drawer');
const collapseBtn = document.getElementById('btn-collapse');
function toggleDrawer() {
  drawerEl.classList.toggle('collapsed');
  collapseBtn.textContent = drawerEl.classList.contains('collapsed') ? '+' : '−';
}
collapseBtn.addEventListener('click', toggleDrawer);
updateJoystickVisibility();

// Room Teleport Chips
const roomButtonsEl = document.getElementById('room-buttons');
for (const room of ROOMS) {
  const btn = document.createElement('button');
  btn.className = 'chip-btn';
  btn.textContent = room.name;
  btn.addEventListener('click', () => {
    // Open corresponding door automatically so user can walk right back out!
    if (room.id === 'bath') {
      const d = arch.interactiveDoors.find((x) => x.id === 'bath_pocket');
      if (d && !d.isOpen) d.toggle();
    } else if (room.id === 'guest_closet') {
      const d = arch.interactiveDoors.find((x) => x.id === 'guest_bifold');
      if (d && !d.isOpen) d.toggle();
    } else if (room.id === 'owners_closet') {
      const d = arch.interactiveDoors.find((x) => x.id === 'owner_pocket');
      if (d && !d.isOpen) d.toggle();
    } else if (room.id === 'entry_outside') {
      const d = arch.interactiveDoors.find((x) => x.id === 'entry');
      if (d && !d.isOpen) d.toggle();
    }
    syncDoorButtons();
    controller.teleportToIn(room.spawnIn.x, room.spawnIn.z, room.spawnIn.yaw);
    setCameraModeUI('walk');
  });
  roomButtonsEl.appendChild(btn);
}

// Door Quick Controls
const doorButtonsEl = document.getElementById('door-buttons');
const doorChipMap = new Map();
const shortDoorNames = {
  entry: 'Entry Door',
  bath_pocket: 'Bath Pocket',
  guest_bifold: 'Guest Bifold',
  owner_pocket: "Owner's Pocket",
};
for (const d of arch.interactiveDoors) {
  const btn = document.createElement('button');
  btn.className = 'chip-btn';
  btn.innerHTML = `<span>${shortDoorNames[d.id] || d.name}</span><span class="status-dot"></span>`;
  btn.addEventListener('click', () => {
    d.toggle();
    syncDoorButtons();
  });
  doorButtonsEl.appendChild(btn);
  doorChipMap.set(d.id, btn);
}

const allDoorsBtn = document.getElementById('btn-all-doors');
function syncDoorButtons() {
  let allOpen = true;
  for (const d of arch.interactiveDoors) {
    doorChipMap.get(d.id).classList.toggle('is-on', d.isOpen);
    if (!d.isOpen) allOpen = false;
  }
  allDoorsBtn.textContent = allOpen ? 'Close All' : 'Open All';
}
allDoorsBtn.addEventListener('click', () => {
  const anyClosed = arch.interactiveDoors.some((d) => !d.isOpen);
  for (const d of arch.interactiveDoors) {
    if (d.isOpen !== anyClosed) d.toggle();
  }
  syncDoorButtons();
});
syncDoorButtons();

// Queen Murphy Bed Quick Control (Right inside Doors & Interactive section)
const murphyBtn = document.createElement('button');
murphyBtn.className = 'chip-btn';
murphyBtn.style.gridColumn = '1 / -1';
murphyBtn.innerHTML = '<span>Murphy Bed: Down (Fold Up)</span><span class="status-dot"></span>';
function syncMurphyButton() {
  if (!furniture.murphyBed) return;
  const down = furniture.murphyBed.isDown;
  murphyBtn.querySelector('span').textContent = down ? 'Murphy Bed: Down (Fold Up)' : 'Murphy Bed: Up (Pull Down)';
  murphyBtn.classList.toggle('is-on', down);
}
murphyBtn.addEventListener('click', () => {
  if (!furniture.murphyBed) return;
  furniture.murphyBed.toggle();
  syncMurphyButton();
});
doorButtonsEl.appendChild(murphyBtn);
syncMurphyButton();

// Light & Fan Circuit Quick Controls (synced with real 3D wall switches!)
const lightButtonsEl = document.getElementById('light-buttons');
const lightChipMap = new Map();
const circuitLabels = {
  main: 'Main Cans',
  kitchen: 'Kitchen Cans',
  bath: 'Bath Cans',
  fan: 'Exhaust Fan',
  guest_closet: 'Guest Closet',
  owners_closet: "Owner's Closet",
};
for (const [key, label] of Object.entries(circuitLabels)) {
  const btn = document.createElement('button');
  btn.className = 'chip-btn';
  btn.innerHTML = `<span>${label}</span><span class="status-dot"></span>`;
  btn.addEventListener('click', () => {
    fixtures.setCircuitState(key, !fixtures.lightCircuits[key].on);
    syncLightButtons();
  });
  lightButtonsEl.appendChild(btn);
  lightChipMap.set(key, btn);
}

const allLightsBtn = document.getElementById('btn-all-lights');
function syncLightButtons() {
  const keys = Object.keys(circuitLabels).filter((k) => k !== 'fan');
  let anyOn = false;
  for (const key of Object.keys(circuitLabels)) {
    const isOn = fixtures.lightCircuits[key].on;
    lightChipMap.get(key).classList.toggle('is-on', isOn);
    if (key !== 'fan' && isOn) anyOn = true;
  }
  allLightsBtn.textContent = anyOn ? 'All Off' : 'All On';
}
allLightsBtn.addEventListener('click', () => {
  const keys = Object.keys(circuitLabels).filter((k) => k !== 'fan');
  const anyOn = keys.some((k) => fixtures.lightCircuits[k].on);
  for (const k of keys) fixtures.setCircuitState(k, !anyOn);
  syncLightButtons();
});
syncLightButtons();

// Export .GLB for Blender / Unity
const exportBtn = document.getElementById('btn-export-glb');
exportBtn.addEventListener('click', () => {
  exportBtn.textContent = 'Exporting .GLB...';
  exportBtn.disabled = true;

  const exportRoot = new THREE.Group();
  exportRoot.name = 'Unit21_MadeiraBeach';
  // Temporarily export visible geometry only (excludes sky/sprites)
  const exporter = new GLTFExporter();
  const prevExtVis = arch.exteriorGroup.visible;
  const prevOverlayVis = overlays.overlayGroup.visible;
  arch.exteriorGroup.visible = false;
  overlays.overlayGroup.visible = false;

  exporter.parse(
    scene,
    (result) => {
      arch.exteriorGroup.visible = prevExtVis;
      overlays.overlayGroup.visible = prevOverlayVis;

      const blob = new Blob([result], { type: 'model/gltf-binary' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Unit21_MadeiraBeach_3D.glb';
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);

      exportBtn.textContent = 'Exported .GLB!';
      setTimeout(() => {
        exportBtn.textContent = 'Export .GLB (Blender / Unity)';
        exportBtn.disabled = false;
      }, 1800);
    },
    (err) => {
      console.error('GLB export failed:', err);
      arch.exteriorGroup.visible = prevExtVis;
      overlays.overlayGroup.visible = prevOverlayVis;
      exportBtn.textContent = 'Export Failed — Retry';
      exportBtn.disabled = false;
    },
    { binary: true, onlyVisible: true },
  );
});

// Keyboard shortcuts (1/2/3 camera modes, M measurements, H drawer)
// Blur checkboxes & buttons after clicks so WASD keyboard controls stay active immediately
document.addEventListener('click', (e) => {
  const interactive = e.target && e.target.closest && e.target.closest('button, input[type="checkbox"], label');
  if (interactive && document.activeElement && document.activeElement.blur) {
    document.activeElement.blur();
  }
});

window.addEventListener('keydown', (e) => {
  if (e.target && (e.target.tagName === 'TEXTAREA' || (e.target.tagName === 'INPUT' && e.target.type !== 'checkbox'))) return;
  if (e.code === 'Digit1') setCameraModeUI('walk');
  else if (e.code === 'Digit2') setCameraModeUI('dollhouse');
  else if (e.code === 'Digit3') setCameraModeUI('plan');
  else if (e.code === 'KeyM') {
    toggleOverlay.checked = !toggleOverlay.checked;
    toggleOverlay.dispatchEvent(new Event('change'));
  } else if (e.code === 'KeyH') {
    toggleDrawer();
  }
});

// Current Room Detector for HUD Badge
const roomNameEl = document.getElementById('current-room-name');
const roomSubEl = document.getElementById('current-room-sub');
let lastRoomId = '';
function updateRoomIndicator() {
  const xIn = controller.playerPos.x / INCH;
  const zIn = controller.playerPos.z / INCH;
  let found = ROOMS[0];
  for (const r of ROOMS) {
    const b = r.boundsIn;
    if (xIn >= b.xMin && xIn <= b.xMax && zIn >= b.zMin && zIn <= b.zMax) {
      found = r;
      break;
    }
  }
  if (found.id !== lastRoomId) {
    lastRoomId = found.id;
    roomNameEl.textContent = found.name;
    roomSubEl.textContent = found.subtitle;
  }
}

// =========================================================================
// 7. ANIMATION LOOP & RESIZE
// =========================================================================
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);

  for (const d of arch.interactiveDoors) d.update(dt);
  if (furniture.murphyBed) furniture.murphyBed.update(dt);
  fixtures.update(dt);
  controller.update(dt);
  updateRoomIndicator();
  minimap.render(controller.playerPos, controller.yaw, arch.interactiveDoors);

  if (!renderer.isSoftware3D && renderer.getContext && renderer.getContext().isContextLost()) {
    switchToSoftwareRenderer();
  }
  renderer.render(scene, camera);
}

animate();
