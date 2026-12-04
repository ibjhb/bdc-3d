import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { IN, PLAN } from './plan.js';

export class WalkthroughController {
  constructor({
    camera,
    domElement,
    getActiveColliders,
    getInteractables,
    onInteract,
    onHoverChange,
    onPointerLockChange,
  }) {
    this.camera = camera;
    this.domElement = domElement;
    this.getActiveColliders = getActiveColliders;
    this.getInteractables = getInteractables;
    this.onInteract = onInteract;
    this.onHoverChange = onHoverChange;
    this.onPointerLockChange = onPointerLockChange;

    this.mode = 'walk'; // 'walk' | 'dollhouse' | 'plan'
    this.eyeStand = IN(64);  // 5'-4" eye height
    this.eyeCrouch = IN(42); // 3'-6" crouched eye height
    this.currentEye = this.eyeStand;
    this.isCrouching = false;

    this.playerPos = new THREE.Vector3(IN(228), this.eyeStand, IN(154));
    this.playerRadius = IN(10.0); // ~10" shoulder/body radius — fits easily through 26"–32" doors!
    this.yaw = 0.52;   // looking South-East across Main Room, Bed, Kitchen & black ceiling
    this.pitch = -0.02;

    this.keys = new Set();
    this.touchMove = { x: 0, y: 0 }; // virtual joystick normalized [-1..1]
    this.lookTouchId = null;
    this.lookTouchMoved = false;
    this.lastTouch = { x: 0, y: 0 };
    this.isPointerLocked = false;
    this.isDragging = false;
    this.dragMoved = false;
    this.lastMouse = { x: 0, y: 0 };

    this.raycaster = new THREE.Raycaster();
    this.hoveredTarget = null;

    // OrbitControls for Dollhouse & Top-Down Plan views
    this.orbit = new OrbitControls(this.camera, this.domElement);
    this.orbit.enableDamping = true;
    this.orbit.dampingFactor = 0.08;
    this.orbit.maxPolarAngle = Math.PI * 0.49;
    this.orbit.minDistance = 1.5;
    this.orbit.maxDistance = 48;
    this.orbit.target.set(IN(PLAN.widthIn * 0.5), IN(24), IN(PLAN.depthIn * 0.5));
    this.orbit.enabled = false;

    this._bindCanvasEvents();
    this._bindGlobalEvents();
    this._syncWalkCamera();
  }

  setDomElement(newDom) {
    this.domElement = newDom;
    if (this.orbit) this.orbit.dispose();
    this.orbit = new OrbitControls(this.camera, this.domElement);
    this.orbit.enableDamping = true;
    this.orbit.dampingFactor = 0.08;
    this.orbit.maxPolarAngle = Math.PI * 0.49;
    this.orbit.minDistance = 1.5;
    this.orbit.maxDistance = 48;
    this.orbit.target.set(IN(PLAN.widthIn * 0.5), IN(18), IN(PLAN.depthIn * 0.5));
    this.orbit.enabled = this.mode !== 'walk';
    this._bindCanvasEvents();
  }

  _isTextInput(el) {
    if (!el) return false;
    if (el.tagName === 'TEXTAREA' || el.isContentEditable) return true;
    if (el.tagName === 'INPUT') {
      const t = (el.type || '').toLowerCase();
      return t === 'text' || t === 'search' || t === 'email' || t === 'password' || t === 'url' || t === 'number';
    }
    return false;
  }

  _bindGlobalEvents() {
    const onKeyDown = (e) => {
      if (this._isTextInput(e.target)) return;
      const k = (e.key || '').toLowerCase();
      this.keys.add(e.code);
      if (k === 'w') this.keys.add('KeyW');
      else if (k === 'a') this.keys.add('KeyA');
      else if (k === 's') this.keys.add('KeyS');
      else if (k === 'd') this.keys.add('KeyD');

      if (e.code === 'ArrowUp' || e.code === 'ArrowDown' || e.code === 'ArrowLeft' || e.code === 'ArrowRight') {
        e.preventDefault();
      }
      if ((e.code === 'KeyC' || k === 'c') && this.mode === 'walk') {
        this.isCrouching = !this.isCrouching;
      }
      if ((e.code === 'KeyE' || k === 'e') && this.hoveredTarget) {
        this.onInteract(this.hoveredTarget);
      }
    };

    const onKeyUp = (e) => {
      const k = (e.key || '').toLowerCase();
      this.keys.delete(e.code);
      if (k === 'w') this.keys.delete('KeyW');
      else if (k === 'a') this.keys.delete('KeyA');
      else if (k === 's') this.keys.delete('KeyS');
      else if (k === 'd') this.keys.delete('KeyD');
    };

    window.addEventListener('keydown', onKeyDown, true);
    window.addEventListener('keyup', onKeyUp, true);
    window.addEventListener('blur', () => {
      this.keys.clear();
      this.isDragging = false;
    });

    document.addEventListener('pointerlockchange', () => {
      this.isPointerLocked = document.pointerLockElement === this.domElement;
      if (this.onPointerLockChange) this.onPointerLockChange(this.isPointerLocked);
    });

    window.addEventListener('mousemove', (e) => {
      if (this.mode !== 'walk') {
        this._updateMouseHover(e);
        return;
      }
      if (this.isPointerLocked) {
        const sens = 0.0022;
        this.yaw -= e.movementX * sens;
        this.pitch = THREE.MathUtils.clamp(this.pitch - e.movementY * sens, -1.38, 1.38);
      } else if (this.isDragging) {
        const dx = e.clientX - this.lastMouse.x;
        const dy = e.clientY - this.lastMouse.y;
        if (Math.abs(dx) + Math.abs(dy) > 3) this.dragMoved = true;
        this.lastMouse = { x: e.clientX, y: e.clientY };
        const sens = 0.0038;
        this.yaw += dx * sens;
        this.pitch = THREE.MathUtils.clamp(this.pitch + dy * sens, -1.38, 1.38);
      } else {
        this._updateMouseHover(e);
      }
    });

    window.addEventListener('mouseup', (e) => {
      if (this.mode === 'walk' && !this.isPointerLocked && this.isDragging) {
        this.isDragging = false;
        if (!this.dragMoved) {
          const hit = this._raycastFromPointer(e);
          if (hit) {
            this.onInteract(hit);
          } else {
            this.requestPointerLock();
          }
        }
      }
    });
  }

  _bindCanvasEvents() {
    this.domElement.setAttribute('tabindex', '0');

    this.domElement.addEventListener('mousedown', (e) => {
      if (document.activeElement && document.activeElement !== this.domElement && document.activeElement.blur) {
        document.activeElement.blur();
      }
      this.domElement.focus({ preventScroll: true });
      if (this.mode !== 'walk') return;
      if (this.isPointerLocked) {
        if (e.button === 0 && this.hoveredTarget) {
          this.onInteract(this.hoveredTarget);
        }
        return;
      }
      if (e.button === 0) {
        this.isDragging = true;
        this.dragMoved = false;
        this.lastMouse = { x: e.clientX, y: e.clientY };
      }
    });

    // Trackpad / mouse wheel gently walks forward/backward in Walkthrough mode
    this.domElement.addEventListener('wheel', (e) => {
      if (this.mode !== 'walk') return;
      e.preventDefault();
      const forward = new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
      const step = THREE.MathUtils.clamp(-e.deltaY * 0.0025, -0.35, 0.35);
      this._moveWithCollision(forward.x * step, forward.z * step);
    }, { passive: false });

    // Click interactables in Dollhouse / Plan modes too
    this.domElement.addEventListener('click', (e) => {
      if (this.mode === 'walk') return;
      const hit = this._raycastFromPointer(e);
      if (hit) this.onInteract(hit);
    });

    // Touch controls for phones/tablets in Walkthrough mode (drag to look, tap to interact)
    this.domElement.addEventListener('touchstart', (e) => {
      if (this.mode !== 'walk') return;
      if (this.lookTouchId === null && e.changedTouches.length > 0) {
        const t = e.changedTouches[0];
        this.lookTouchId = t.identifier;
        this.lookTouchMoved = false;
        this.lastTouch = { x: t.clientX, y: t.clientY };
      }
    }, { passive: true });

    this.domElement.addEventListener('touchmove', (e) => {
      if (this.mode !== 'walk' || this.lookTouchId === null) return;
      for (const t of e.changedTouches) {
        if (t.identifier === this.lookTouchId) {
          const dx = t.clientX - this.lastTouch.x;
          const dy = t.clientY - this.lastTouch.y;
          if (Math.abs(dx) + Math.abs(dy) > 4) this.lookTouchMoved = true;
          this.lastTouch = { x: t.clientX, y: t.clientY };
          const sens = 0.0052;
          this.yaw += dx * sens;
          this.pitch = THREE.MathUtils.clamp(this.pitch - dy * sens, -1.38, 1.38);
          break;
        }
      }
    }, { passive: true });

    const endLookTouch = (e) => {
      if (this.lookTouchId === null) return;
      for (const t of e.changedTouches) {
        if (t.identifier === this.lookTouchId) {
          if (this.mode === 'walk' && !this.lookTouchMoved) {
            const hit = this._raycastFromPointer(t);
            if (hit) this.onInteract(hit);
          }
          this.lookTouchId = null;
          break;
        }
      }
    };
    this.domElement.addEventListener('touchend', endLookTouch, { passive: true });
    this.domElement.addEventListener('touchcancel', endLookTouch, { passive: true });
  }

  requestPointerLock() {
    if (this.mode === 'walk' && this.domElement.requestPointerLock) {
      try {
        this.domElement.requestPointerLock();
      } catch {
        // Ignore browser rejection if triggered without user gesture
      }
    }
  }

  exitPointerLock() {
    if (document.pointerLockElement) {
      document.exitPointerLock();
    }
  }

  setMode(newMode) {
    if (this.mode === newMode) return;
    this.mode = newMode;

    const cx = IN(PLAN.widthIn * 0.5);
    const cz = IN(PLAN.depthIn * 0.5);

    if (newMode === 'walk') {
      this.orbit.enabled = false;
      this.camera.up.set(0, 1, 0);
      this._syncWalkCamera();
    } else if (newMode === 'dollhouse') {
      this.exitPointerLock();
      this.camera.up.set(0, 1, 0);
      this.orbit.enabled = true;
      this.orbit.enableRotate = true;
      this.orbit.target.set(cx + 0.6, IN(18), cz);
      this.camera.position.set(cx + 5.2, 10.8, cz + 7.2);
      this.orbit.update();
    } else if (newMode === 'plan') {
      this.exitPointerLock();
      // Top-down straight overhead matching Sheet A-1 orientation (South top = -Z, North bottom = +Z)
      this.orbit.enabled = true;
      this.orbit.enableRotate = false;
      this.orbit.target.set(cx, 0, cz);
      this.camera.position.set(cx, 11.2, cz + 0.01);
      this.orbit.update();
    }
  }

  teleportToIn(xIn, zIn, yaw = null) {
    this.playerPos.set(IN(xIn), this.currentEye, IN(zIn));
    if (yaw !== null) this.yaw = yaw;
    this.pitch = -0.04;
    if (this.mode !== 'walk') {
      this.setMode('walk');
    } else {
      this._syncWalkCamera();
    }
  }

  _syncWalkCamera() {
    this.camera.position.copy(this.playerPos);
    const euler = new THREE.Euler(this.pitch, this.yaw, 0, 'YXZ');
    this.camera.quaternion.setFromEuler(euler);
  }

  _raycastFromNDC(ndcX, ndcY, maxDist) {
    const objects = this.getInteractables();
    if (!objects.length) return null;
    this.raycaster.setFromCamera(new THREE.Vector2(ndcX, ndcY), this.camera);
    this.raycaster.far = maxDist;
    const hits = this.raycaster.intersectObjects(objects, false);
    for (const h of hits) {
      if (h.object.visible && h.object.userData.interactable) {
        // Check ancestor visibility too
        let curr = h.object;
        let vis = true;
        while (curr) {
          if (!curr.visible) { vis = false; break; }
          curr = curr.parent;
        }
        if (vis) return h.object.userData.interactable;
      }
    }
    return null;
  }

  _raycastFromPointer(e) {
    const rect = this.domElement.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    return this._raycastFromNDC(nx, ny, this.mode === 'walk' ? 3.8 : 30);
  }

  _updateMouseHover(e) {
    const hit = this._raycastFromPointer(e);
    if (hit !== this.hoveredTarget) {
      this.hoveredTarget = hit;
      this.domElement.style.cursor = hit ? 'pointer' : (this.mode === 'walk' ? 'grab' : 'default');
      if (this.onHoverChange) this.onHoverChange(hit);
    }
  }

  update(dt) {
    if (this.mode !== 'walk') {
      // Allow WASD & Up/Down arrows to pan; Left/Right arrows to rotate horizontally in Dollhouse
      const panSpeed = 3.2 * dt;
      const forward = new THREE.Vector3();
      this.camera.getWorldDirection(forward);
      forward.y = 0;
      if (forward.lengthSq() < 0.0001) forward.set(0, 0, -1);
      forward.normalize();
      const right = new THREE.Vector3(-forward.z, 0, forward.x);
      const pan = new THREE.Vector3();
      if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) pan.add(forward);
      if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) pan.sub(forward);
      if (this.keys.has('KeyD')) pan.add(right);
      if (this.keys.has('KeyA')) pan.sub(right);
      if (pan.lengthSq() > 0) {
        pan.normalize().multiplyScalar(panSpeed);
        this.camera.position.add(pan);
        this.orbit.target.add(pan);
      }
      if (this.mode === 'dollhouse' && (this.keys.has('ArrowLeft') || this.keys.has('ArrowRight'))) {
        const turnAngle = (this.keys.has('ArrowLeft') ? 1 : -1) * 1.6 * dt;
        const offset = this.camera.position.clone().sub(this.orbit.target);
        offset.applyAxisAngle(new THREE.Vector3(0, 1, 0), turnAngle);
        this.camera.position.copy(this.orbit.target).add(offset);
      }
      this.orbit.update();
      return;
    }

    // Smooth eye height (stand / crouch + slight step-up inside shower pan)
    const inShower =
      this.playerPos.x >= 0 &&
      this.playerPos.x <= IN(PLAN.xShowerWest) &&
      this.playerPos.z >= IN(PLAN.zCurbNorth) &&
      this.playerPos.z <= IN(PLAN.zNorth);
    const floorLift = inShower ? IN(0.5) : 0;
    const targetEye = (this.isCrouching ? this.eyeCrouch : this.eyeStand) + floorLift;
    this.currentEye += (targetEye - this.currentEye) * Math.min(1, dt * 10);

    // Left/Right Arrow keys smoothly rotate camera yaw (A/D strafe side-to-side)
    const turnSpeed = (this.keys.has('ShiftLeft') || this.keys.has('ShiftRight')) ? 2.6 : 1.75;
    if (this.keys.has('ArrowLeft')) this.yaw += turnSpeed * dt;
    if (this.keys.has('ArrowRight')) this.yaw -= turnSpeed * dt;

    // Movement vector relative to camera yaw
    const forward = new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
    const right = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
    const move = new THREE.Vector3();

    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) move.add(forward);
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) move.sub(forward);
    if (this.keys.has('KeyD')) move.add(right);
    if (this.keys.has('KeyA')) move.sub(right);
    if (Math.abs(this.touchMove.x) > 0.05 || Math.abs(this.touchMove.y) > 0.05) {
      move.addScaledVector(forward, -this.touchMove.y);
      move.addScaledVector(right, this.touchMove.x);
    }

    if (move.lengthSq() > 0) {
      if (move.lengthSq() > 1) move.normalize();
      const speed = (this.keys.has('ShiftLeft') || this.keys.has('ShiftRight')) ? 3.1 : 1.75;
      const step = move.multiplyScalar(speed * dt);
      this._moveWithCollision(step.x, step.z);
    }

    this.playerPos.y = this.currentEye;
    this._syncWalkCamera();

    // In pointer-lock mode, raycast from center crosshair every frame
    if (this.isPointerLocked) {
      const hit = this._raycastFromNDC(0, 0, 3.4);
      if (hit !== this.hoveredTarget) {
        this.hoveredTarget = hit;
        if (this.onHoverChange) this.onHoverChange(hit);
      }
    }
  }

  _moveWithCollision(dx, dz) {
    const colliders = this.getActiveColliders();
    const r = this.playerRadius;

    // Resolve X axis then Z axis for smooth wall sliding
    let nextX = this.playerPos.x + dx;
    if (!this._collidesAt(nextX, this.playerPos.z, r, colliders)) {
      this.playerPos.x = nextX;
    }

    let nextZ = this.playerPos.z + dz;
    if (!this._collidesAt(this.playerPos.x, nextZ, r, colliders)) {
      this.playerPos.z = nextZ;
    }
  }

  _collidesAt(x, z, r, colliders) {
    for (const box of colliders) {
      if (box.active === false) continue;
      // Ignore overhead items above head or low curbs <= 6"
      if (box.yMax < IN(7)) continue;
      if (box.yMin > IN(74)) continue;

      const closestX = Math.max(box.xMin, Math.min(x, box.xMax));
      const closestZ = Math.max(box.zMin, Math.min(z, box.zMax));
      const distX = x - closestX;
      const distZ = z - closestZ;
      if (distX * distX + distZ * distZ < r * r) {
        return true;
      }
    }
    return false;
  }
}
