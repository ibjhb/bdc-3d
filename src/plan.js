// Exact floor plan data for 14141 Gulf Blvd, Unit 21, Madeira Beach, FL 33708
// Source: Brown_Unit21_Scope_of_Work_Floor_Plan_2026-12-03.pdf (Sheet A-1)
//
// Coordinate System (meters, right-handed Three.js):
//   +X = West  (0 at East interior wall  -> 23'-10" [286"] at West interior wall)
//   +Z = North (0 at South interior wall -> 15'-5 1/4" [185.25"] at North interior wall)
//   +Y = Up    (0 at Finished Floor      -> 10'-1" [121"] at Finished Ceiling plane)
//
// Note: Looking straight down from +Y with up=(0,0,-1) matches Sheet A-1 1:1:
//   Top = South (Range / Panel Wall), Bottom = North (Entry Wall),
//   Left = East (Kitchen / Bath / Shower), Right = West (4 Mulled Windows / Main Room).

export const INCH = 0.0254;
export const IN = (inches) => inches * INCH;
export const FT = (feet, inches = 0) => (feet * 12 + inches) * INCH;

export const PLAN = {
  // Overall interior envelope
  widthIn: 286.0,         // 23'-10" E-W
  depthIn: 185.25,        // 15'-5 1/4" N-S
  ceilingIn: 121.0,       // ~10'-1" AFF (existing black-painted ceiling plane)
  extWallIn: 6.0,         // exterior block/masonry wall thickness
  intWallIn: 3.5,         // standard interior partition thickness
  pocketWallIn: 4.5,      // pocket-door partition thickness

  // Key interior X coordinates (inches from East interior wall x=0)
  xEast: 0.0,
  xShowerWest: 58.0,      // 4'-10" shower clear width
  xShowerWallOut: 62.0,   // 4" wall between shower & owner's closet
  xBathWest: 73.25,       // 6'-1 1/4" clear bathroom width (moved 1'-3 1/4" west)
  xGuestEast: 76.75,      // 3.5" partition between bath & guest closet
  xClosetWestIn: 129.5,   // Guest closet clear width = 52.75" = 4'-4 3/4" (matches 10'-9 3/8" VIF)
  xClosetWestOut: 134.0,  // 4.5" closet west wall (contains Owner's Closet pocket door & Post P1)
  xKitchenEnd: 116.1,     // 9'-8 3/32" East wall to end of kitchen (panel edge)
  xWest: 286.0,           // 23'-10" West interior wall

  // Key interior Z coordinates (inches from South interior wall z=0)
  zSouth: 0.0,
  zBathSouthOut: 95.25,   // South exterior face of Bath & Guest Closet south wall
  zBathSouthIn: 99.75,    // North interior face of Bath & Guest Closet south wall (4.5" thick for pocket door)
  zCurbSouth: 142.75,     // Bath clear N-S = 43.0" = 3'-7" (Guest closet also 3'-7"!)
  zCurbNorth: 146.25,     // 3.5" shower curb & Owner's/Guest closet partition
  zNorth: 185.25,         // Shower & Owner's closet N-S = 39.0" = 3'-3"

  // Exterior Openings
  eastWindow: {
    zStart: 18.75,        // 1'-6 3/4" from South wall
    zEnd: 79.25,          // 5'-0 1/2" (60.5") wide double window
    sillIn: 52.0,         // 52" AFF (approx.)
    headIn: 86.0,
  },
  westWindows: {
    zStart: 16.875,       // centered along 185.25" wall
    zEnd: 168.375,        // 12'-7 1/2" (151.5") wide (4 mulled windows)
    sillIn: 30.0,
    headIn: 88.0,
    mullions: 4,
  },
  entryDoor: {
    xStart: 213.75,       // 17'-9 3/4" from East wall to East jamb
    xEnd: 245.75,         // 32" opening (leaving 40.25" = 3'-4 1/4" to West wall)
    heightIn: 80.0,
  },

  // Interior Door Openings
  bathPocketDoor: {
    xStart: 35.0,
    xEnd: 63.0,           // 28" clear pocket door opening, aligned between toilet & vanity
    heightIn: 80.0,
    slideDir: -1,         // slides East (-X) into pocket behind kitchen counter
  },
  guestBifoldDoor: {
    xStart: 85.0,
    xEnd: 121.0,          // 36" bifold opening
    heightIn: 80.0,
  },
  ownerPocketDoor: {
    zStart: 153.0,
    zEnd: 179.0,          // 26" keyed pocket door opening
    heightIn: 80.0,
    slideDir: -1,         // slides South (-Z) into Guest Closet west wall pocket
  },

  // Stack Chase (N16): 10" E-W x 8" N-S in Owner's Closet SE corner
  stackChase: {
    xMin: 62.0,
    xMax: 72.0,
    zMin: 146.25,
    zMax: 154.25,
  },

  // Electrical Panel & NEC 110.26 working space (N6)
  panel: {
    xStart: 116.1,
    xEnd: 130.5,
    yBottom: 42.0,
    yTop: 68.0,
  },
  necClearance: {
    xMin: 116.1,
    xMax: 146.1,          // 30" wide west from east edge of panel
    zMin: 0.0,
    zMax: 36.0,           // 36" deep
    yMax: 78.0,           // 6'-6" high
  },
};

export const ROOMS = [
  {
    id: 'main',
    name: 'Main Room',
    subtitle: 'Living & Sleeping',
    boundsIn: { xMin: 134, xMax: 286, zMin: 0, zMax: 185.25 },
    spawnIn: { x: 228, z: 154, yaw: 0.52 },
  },
  {
    id: 'kitchen',
    name: 'Kitchen',
    subtitle: 'L-Shaped • Quartz Counters',
    boundsIn: { xMin: 0, xMax: 134, zMin: 0, zMax: 95.25 },
    spawnIn: { x: 84, z: 76, yaw: 0.72 },
  },
  {
    id: 'bath',
    name: 'Bathroom',
    subtitle: '6\'-1 1/4" Clear • Walk-In Shower',
    boundsIn: { xMin: 0, xMax: 73.25, zMin: 99.75, zMax: 185.25 },
    spawnIn: { x: 42, z: 108, yaw: 3.08 },
  },
  {
    id: 'guest_closet',
    name: 'Guest Closet',
    subtitle: '4\'-4 3/4" × 3\'-7" Storage',
    boundsIn: { xMin: 76.75, xMax: 129.5, zMin: 99.75, zMax: 142.75 },
    spawnIn: { x: 103, z: 108, yaw: Math.PI },
  },
  {
    id: 'owners_closet',
    name: "Owner's Closet",
    subtitle: 'Keyed Pocket Door • Stack Chase',
    boundsIn: { xMin: 62, xMax: 129.5, zMin: 146.25, zMax: 185.25 },
    spawnIn: { x: 114, z: 166, yaw: 1.57 },
  },
  {
    id: 'entry_outside',
    name: 'Entry Walkway',
    subtitle: 'Outside North Entry Door',
    boundsIn: { xMin: 180, xMax: 286, zMin: 192, zMax: 240 },
    spawnIn: { x: 230, z: 224, yaw: 0.0 },
  },
];

// Lighting circuits mapped to Sheet A-1 Electrical Legend
export const RECESSED_LIGHTS = [
  // Main Room (MR-1 .. MR-6) — switched at S-ENT
  { id: 'MR-1', circuit: 'main', x: 166, z: 42 },
  { id: 'MR-2', circuit: 'main', x: 242, z: 42 },
  { id: 'MR-3', circuit: 'main', x: 166, z: 93 },
  { id: 'MR-4', circuit: 'main', x: 242, z: 93 },
  { id: 'MR-5', circuit: 'main', x: 166, z: 144 },
  { id: 'MR-6', circuit: 'main', x: 242, z: 144 },
  // Kitchen (KT-1 .. KT-3) — switched at S-ENT
  { id: 'KT-1', circuit: 'kitchen', x: 34, z: 54 },
  { id: 'KT-2', circuit: 'kitchen', x: 64, z: 34 },
  { id: 'KT-3', circuit: 'kitchen', x: 102, z: 56 },
  // Bathroom (BA-1, BA-2 wet-rated) — switched at S-BA
  { id: 'BA-1', circuit: 'bath', x: 38, z: 121 },
  { id: 'BA-2', circuit: 'bath', x: 29, z: 166, wet: true },
  // Closets — switched at S-GC and S-OC
  { id: 'GC-1', circuit: 'guest_closet', x: 103, z: 121 },
  { id: 'OC-1', circuit: 'owners_closet', x: 98, z: 166 },
];

// Scope of Work Tags (1–12) directly from Sheet A-1
export const SCOPE_TAGS = [
  {
    tag: 1,
    title: 'Entire Unit — Interior Repairs',
    posIn: { x: 210, y: 74, z: 68 },
    summary: 'Flood damage interior repairs: 1,500 SF new drywall, sound batt & ceiling insulation (N3), 195 LF wood trim, 135 LF baseboard, prime & paint. Existing black ceiling plane ~10\'-1" AFF.',
  },
  {
    tag: 2,
    title: 'Electrical & Panel (NEC 110.26)',
    posIn: { x: 124, y: 60, z: 16 },
    summary: 'Existing recessed panel remains. 30" × 36" × 6\'-6" clear working space maintained (N6). 13 proposed IC-rated LED cans (BA-2 wet-rated), GFCI/AFCI/TR devices, branch rewire.',
  },
  {
    tag: 3,
    title: 'Plumbing Supply & Drains',
    posIn: { x: 20, y: 44, z: 50 },
    summary: 'Water supply piping replaced/rerouted as needed (N12). Kitchen sink waste, toilet flange & cast-iron stack remain; shower drain & lavatory waste relocated (N13).',
  },
  {
    tag: 4,
    title: 'Kitchen Remodel',
    posIn: { x: 60, y: 52, z: 22 },
    summary: 'New cabinets, hardware & quartz countertops. Sink stays in existing location under East double window (52" sill). Kitchen run pulled back ~2" at panel edge (9\'-8 3/32").',
  },
  {
    tag: 5,
    title: 'Expanded Bathroom',
    posIn: { x: 54, y: 56, z: 121 },
    summary: 'Guest-closet east wall moved 1\'-3 1/4" west (jogged at shower curb) for 6\'-1 1/4" clear bath width. Rumson toilet on existing flange + 21"-deep vanity with 22" drawn clear (21" min.).',
  },
  {
    tag: 6,
    title: 'Walk-In Shower (4\'-10" × 3\'-3")',
    posIn: { x: 34, y: 54, z: 164 },
    summary: 'New waterproofed shower pan (N9), wall tile on 3 walls to 8 ft. Relocated drain 10" from west wall; pressure-balance/thermostatic valve & head moved to west wall (N8).',
  },
  {
    tag: 7,
    title: 'Porcelain Plank Tile Flooring',
    posIn: { x: 235, y: 12, z: 120 },
    summary: 'New porcelain plank tile installed over existing floor finish throughout unit (except shower pan). Slab saw-cut & patched at relocated bath drains.',
  },
  {
    tag: 8,
    title: '32" Impact Entry Door',
    posIn: { x: 230, y: 56, z: 180 },
    summary: 'New 32" in-swing impact-rated 6-panel steel prehung door, no glass (FL22513.6 DP +70/-70). Damaged door header & framing repaired.',
  },
  {
    tag: 9,
    title: 'Interior Closet & Bath Doors',
    posIn: { x: 112, y: 56, z: 98 },
    summary: '1 new interior door / bifold (Guest Closet), 2 door & casing installs, 2 hardware sets at existing closet openings + privacy/keyed pocket doors.',
  },
  {
    tag: 10,
    title: 'Rough Carpentry & Post P1',
    posIn: { x: 132, y: 66, z: 102 },
    summary: 'Damaged studs, plates & headers replaced in kind (incl. near panel). Existing wood post P1 (6\'-11 21/32" from N, 10\'-9 3/8" from E) shored before replacing under N-S beam (N11).',
  },
  {
    tag: 11,
    title: 'HVAC Mini-Split & Condenser Pad',
    posIn: { x: 95, y: 38, z: 202 },
    summary: 'Existing ducted attic air handler reused if serviceable (N2) or replaced with a mini-split system. Old wall unit removed; outdoor mini-split condenser on ground-level pad along north wall.',
  },
  {
    tag: 12,
    title: 'Bathroom Exhaust Fan (N1)',
    posIn: { x: 38, y: 108, z: 122 },
    summary: 'New ceiling exhaust fan (50 cfm intermittent / 25 cfm continuous) ducted outdoors ≥3 ft from building openings.',
  },
];
