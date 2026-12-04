import { INCH, PLAN, ROOMS } from './plan.js';

export class FloorplanMinimap {
  constructor(canvas, onTeleportIn) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.onTeleportIn = onTeleportIn;

    this.pad = 14;
    this.scale = (canvas.width - this.pad * 2) / (PLAN.widthIn + 20);
    this.ox = this.pad + 10 * this.scale;
    this.oz = this.pad + 10 * this.scale;

    this.canvas.addEventListener('click', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const sx = ((e.clientX - rect.left) / rect.width) * this.canvas.width;
      const sy = ((e.clientY - rect.top) / rect.height) * this.canvas.height;
      const xIn = (sx - this.ox) / this.scale;
      const zIn = (sy - this.oz) / this.scale;
      if (xIn > 4 && xIn < PLAN.widthIn - 4 && zIn > 4 && zIn < PLAN.depthIn + 46) {
        this.onTeleportIn(xIn, zIn);
      }
    });
  }

  px(xIn) { return this.ox + xIn * this.scale; }
  pz(zIn) { return this.oz + zIn * this.scale; }

  render(playerPosMeters, yawRad, doors) {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Background
    ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
    ctx.fillRect(0, 0, w, h);

    // Room fills
    const fillRectIn = (x1, z1, x2, z2, color) => {
      ctx.fillStyle = color;
      ctx.fillRect(this.px(x1), this.pz(z1), (x2 - x1) * this.scale, (z2 - z1) * this.scale);
    };

    fillRectIn(0, 0, PLAN.widthIn, PLAN.depthIn, 'rgba(30, 41, 59, 0.95)');          // Main Room
    fillRectIn(0, 0, PLAN.xKitchenEnd, PLAN.zBathSouthOut, 'rgba(20, 83, 45, 0.22)'); // Kitchen
    fillRectIn(0, PLAN.zBathSouthIn, PLAN.xBathWest, PLAN.zCurbSouth, 'rgba(14, 116, 144, 0.28)'); // Bath
    fillRectIn(0, PLAN.zCurbNorth, PLAN.xShowerWest, PLAN.zNorth, 'rgba(2, 132, 199, 0.35)');      // Shower
    fillRectIn(PLAN.xGuestEast, PLAN.zBathSouthIn, PLAN.xClosetWestIn, PLAN.zCurbSouth, 'rgba(100, 116, 139, 0.25)'); // Guest Closet
    fillRectIn(PLAN.xShowerWallOut, PLAN.zCurbNorth, PLAN.xClosetWestIn, PLAN.zNorth, 'rgba(100, 116, 139, 0.22)');   // Owner's Closet

    // Subtle kitchen counter & bath vanity footprints
    fillRectIn(0, 0, 24, PLAN.zBathSouthOut, 'rgba(226, 232, 240, 0.2)');
    fillRectIn(0, 0, PLAN.xKitchenEnd, 24, 'rgba(226, 232, 240, 0.2)');
    fillRectIn(52.25, 106.25, 73.25, 136.25, 'rgba(226, 232, 240, 0.28)');

    // Walls
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 2;
    ctx.strokeRect(this.px(0), this.pz(0), PLAN.widthIn * this.scale, PLAN.depthIn * this.scale);

    const drawLineIn = (x1, z1, x2, z2, color = '#cbd5e1', lw = 1.8) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = lw;
      ctx.beginPath();
      ctx.moveTo(this.px(x1), this.pz(z1));
      ctx.lineTo(this.px(x2), this.pz(z2));
      ctx.stroke();
    };

    // Interior partitions
    drawLineIn(0, 97.5, PLAN.xClosetWestOut, 97.5);                         // Bath/Guest South wall
    drawLineIn(PLAN.xBathWest + 1.75, 97.5, PLAN.xBathWest + 1.75, 144.5);  // Bath/Guest divider
    drawLineIn(PLAN.xShowerWest + 2, 144.5, PLAN.xShowerWest + 2, PLAN.zNorth); // Shower West wall
    drawLineIn(0, 144.5, PLAN.xClosetWestIn, 144.5, '#94a3b8', 1.4);        // Curb + Closet divider
    drawLineIn(PLAN.xClosetWestIn + 2, 97.5, PLAN.xClosetWestIn + 2, PLAN.zNorth); // Closets West wall

    // Windows highlighted in cyan
    drawLineIn(0, PLAN.eastWindow.zStart, 0, PLAN.eastWindow.zEnd, '#38bdf8', 3.2);
    drawLineIn(PLAN.xWest, PLAN.westWindows.zStart, PLAN.xWest, PLAN.westWindows.zEnd, '#38bdf8', 3.2);

    // Live Door States (green = open, amber = closed)
    const doorColor = (id) => {
      const d = doors.find((item) => item.id === id);
      return d && d.isOpen ? '#4ade80' : '#f59e0b';
    };
    drawLineIn(PLAN.entryDoor.xStart, PLAN.zNorth, PLAN.entryDoor.xEnd, PLAN.zNorth, doorColor('entry'), 3.4);
    drawLineIn(PLAN.bathPocketDoor.xStart, 97.5, PLAN.bathPocketDoor.xEnd, 97.5, doorColor('bath_pocket'), 3.2);
    drawLineIn(PLAN.guestBifoldDoor.xStart, 97.5, PLAN.guestBifoldDoor.xEnd, 97.5, doorColor('guest_bifold'), 3.2);
    drawLineIn(PLAN.xClosetWestIn + 2, PLAN.ownerPocketDoor.zStart, PLAN.xClosetWestIn + 2, PLAN.ownerPocketDoor.zEnd, doorColor('owner_pocket'), 3.2);

    // Compact room labels
    ctx.fillStyle = 'rgba(226, 232, 240, 0.78)';
    ctx.font = '600 8.5px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('KITCHEN', this.px(62), this.pz(56));
    ctx.fillText('MAIN ROOM', this.px(210), this.pz(94));
    ctx.fillText('BATH', this.px(36), this.pz(124));
    ctx.fillText('SHOWER', this.px(29), this.pz(168));
    ctx.fillText('GUEST', this.px(103), this.pz(124));
    ctx.fillText('OWNER', this.px(98), this.pz(168));

    // Compass markers matching Sheet A-1
    ctx.fillStyle = '#94a3b8';
    ctx.font = '700 8px -apple-system, sans-serif';
    ctx.fillText('S (RANGE)', w * 0.5, 10);
    ctx.fillText('N (ENTRY)', w * 0.5, h - 4);

    // Live Player Position & View Cone
    const px = this.px(playerPosMeters.x / INCH);
    const pz = this.pz(playerPosMeters.z / INCH);
    // In our yaw convention, forward is (-sin(yaw), -cos(yaw))
    const dirX = -Math.sin(yawRad);
    const dirZ = -Math.cos(yawRad);
    const angle = Math.atan2(dirZ, dirX);

    ctx.fillStyle = 'rgba(56, 189, 248, 0.28)';
    ctx.beginPath();
    ctx.moveTo(px, pz);
    ctx.arc(px, pz, 24, angle - 0.55, angle + 0.55);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(px, pz, 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
}
