// Scenes 3–4: The Moonlit Greenhouse and Sky Tram Station.
// Same contract as the other scene files: paint(ctx, alteredIds).

import {
  PANEL_W, PANEL_H, verticalGradient, fillRect, roundedRect, circle, ring,
  ellipse, triangle, polygon, line, curve, star, lantern, starField, cloud,
  tree, windowPane, bunting, clockFace, sittingCat, bird, label, seededRandom,
} from './drawing-tools.js';

/* ------------------------------------------------------------------ */
/* Scene 3 — The Moonlit Greenhouse (11 differences)                   */
/* ------------------------------------------------------------------ */

export const greenhouseScene = {
  id: 'greenhouse',
  name: 'The Moonlit Greenhouse',
  tagline: 'Glass, moonlight, fireflies — and something rustling.',
  timeLimit: 240,
  differences: [
    { id: 'moon', x: 84, y: 62, r: 34, label: 'The moon lost its crater face' },
    { id: 'owl', x: 452, y: 96, r: 32, label: 'The owl closed its eyes' },
    { id: 'rose', x: 128, y: 262, r: 32, label: 'A rose changed colour' },
    { id: 'sunflower', x: 478, y: 238, r: 36, label: 'The sunflower lost petals' },
    { id: 'can', x: 322, y: 368, r: 34, label: 'The watering can changed colour' },
    { id: 'butterfly', x: 262, y: 168, r: 30, label: 'A butterfly vanished' },
    { id: 'mushrooms', x: 196, y: 384, r: 32, label: 'One mushroom is missing' },
    { id: 'lantern', x: 392, y: 150, r: 30, label: 'A hanging lantern went out' },
    { id: 'frog', x: 96, y: 372, r: 30, label: 'The frog lost its crown' },
    { id: 'vine', x: 516, y: 330, r: 30, label: 'The vine grew a berry' },
    { id: 'stars', x: 300, y: 58, r: 32, label: 'A bright star appeared' },
  ],
  paint(ctx, altered) {
    const has = (id) => altered.has(id);
    fillRect(ctx, 0, 0, PANEL_W, PANEL_H, verticalGradient(ctx, '#0d2b33', '#1c4a3a', 0, PANEL_H));
    starField(ctx, 123, 80, 200);
    if (has('stars')) star(ctx, 300, 58, 15, '#fff59d');
    else star(ctx, 300, 58, 6, '#cfd8dc');
    star(ctx, 196, 40, 7, '#fff8e1');
    star(ctx, 402, 36, 6, '#fff8e1');
    // Moon with a sleepy crater face (plain in the twin).
    const halo = ctx.createRadialGradient(84, 62, 10, 84, 62, 90);
    halo.addColorStop(0, 'rgba(255,243,196,0.5)');
    halo.addColorStop(1, 'rgba(255,243,196,0)');
    fillRect(ctx, 0, 0, 190, 170, halo);
    circle(ctx, 84, 62, 34, '#fff3c4');
    if (!has('moon')) {
      curve(ctx, 66, 56, 72, 62, 78, 56, '#cbb877', 3);
      curve(ctx, 90, 56, 96, 62, 102, 56, '#cbb877', 3);
      curve(ctx, 76, 76, 84, 82, 92, 76, '#cbb877', 3);
      circle(ctx, 62, 70, 5, '#f2d492');
      circle(ctx, 106, 70, 5, '#f2d492');
    } else {
      circle(ctx, 70, 50, 7, '#e8d9a0');
      circle(ctx, 98, 76, 5, '#e8d9a0');
    }
    cloud(ctx, 470, 52, 0.7, 'rgba(24,60,66,0.8)');

    // Glass dome ribs.
    ctx.strokeStyle = 'rgba(178,235,242,0.5)';
    ctx.lineWidth = 3;
    for (const cx of [70, 170, 280, 390, 490]) {
      ctx.beginPath();
      ctx.moveTo(cx - 130, 440);
      ctx.quadraticCurveTo(280, -120, cx + 130, 440);
      ctx.stroke();
    }
    for (const [y, inset] of [[70, 120], [150, 60], [240, 24], [330, 6]]) {
      ctx.beginPath();
      ctx.moveTo(inset, y + 40);
      ctx.quadraticCurveTo(280, y - 46, PANEL_W - inset, y + 40);
      ctx.stroke();
    }
    fillRect(ctx, 0, 0, PANEL_W, PANEL_H, 'rgba(120,200,210,0.05)');

    // Soil beds and path.
    fillRect(ctx, 0, 356, PANEL_W, 84, '#2e4a2f');
    polygon(ctx, [[238, 440], [322, 440], [302, 356], [258, 356]], '#8d7a5c');
    for (let i = 0; i < 4; i += 1) ellipse(ctx, 280, 428 - i * 20, 30 - i * 4, 6, '#a08a68');
    const rand = seededRandom(55);
    for (let i = 0; i < 60; i += 1) {
      const x = rand() * PANEL_W;
      if (x > 232 && x < 328) continue;
      line(ctx, x, 440 - rand() * 70, x + (rand() - 0.5) * 8, 428 - rand() * 70, '#43a047', 2.2);
    }

    // Big leafy plants, left and right.
    const monstera = (x, y, s, color) => {
      for (const [dx, dy, rot] of [[-30, -46, -0.7], [0, -66, 0], [30, -46, 0.7], [-16, -26, -0.35], [16, -26, 0.35]]) {
        line(ctx, x, y, x + dx * s, y + dy * s, '#2e7d32', 3.4);
        ellipse(ctx, x + dx * s, y + dy * s - 12 * s, 17 * s, 26 * s, color, rot);
        line(ctx, x + dx * s, y + dy * s - 34 * s, x + dx * s, y + dy * s + 8 * s, 'rgba(20,60,30,0.6)', 2);
      }
    };
    monstera(66, 356, 1.05, '#2f9e5f');
    monstera(516, 366, 0.9, '#27854f');

    // Rose bush with the colour-changing rose.
    circle(ctx, 128, 292, 44, '#256b3c');
    circle(ctx, 96, 306, 30, '#2e7d46');
    circle(ctx, 162, 308, 30, '#2e7d46');
    const rose = (x, y, r, color) => {
      circle(ctx, x, y, r, color);
      ring(ctx, x, y, r * 0.62, 'rgba(90,10,30,0.55)', 2.4);
      ring(ctx, x, y, r * 0.32, 'rgba(90,10,30,0.55)', 2);
    };
    rose(104, 278, 13, '#e05260');
    rose(150, 288, 12, '#f48fb1');
    rose(128, 262, 15, has('rose') ? '#7e57c2' : '#e05260');
    rose(92, 308, 10, '#f48fb1');
    rose(166, 314, 10, '#e05260');

    // Sunflower, right — petals missing in the twin.
    line(ctx, 478, 356, 478, 262, '#2e7d32', 6);
    ellipse(ctx, 456, 318, 20, 9, '#43a047', -0.5);
    ellipse(ctx, 500, 300, 20, 9, '#43a047', 0.5);
    const petalCount = has('sunflower') ? 7 : 14;
    for (let i = 0; i < petalCount; i += 1) {
      const a = (i / 14) * Math.PI * 2;
      ellipse(ctx, 478 + Math.cos(a) * 30, 238 + Math.sin(a) * 30, 10, 17, '#ffd54d', a + Math.PI / 2);
    }
    circle(ctx, 478, 238, 24, '#6d4c41');
    const seedRand = seededRandom(9);
    for (let i = 0; i < 22; i += 1) {
      const a = seedRand() * Math.PI * 2;
      const d = seedRand() * 18;
      circle(ctx, 478 + Math.cos(a) * d, 238 + Math.sin(a) * d, 2.2, '#4e342e');
    }

    // Hanging lanterns from the dome.
    const hangLantern = (x, y, lit, color) => {
      line(ctx, x, y - 64, x, y - 16, 'rgba(200,230,235,0.7)', 2);
      lantern(ctx, x, y, 15, lit ? color : '#546e7a', lit);
    };
    hangLantern(176, 138, true, '#ffb74d');
    hangLantern(392, 150, !has('lantern'), '#ef9a9a');

    // Owl on a branch, top right.
    curve(ctx, 408, 128, 470, 112, 540, 124, '#4e342e', 9);
    ellipse(ctx, 452, 96, 21, 27, '#8d6e63');
    ellipse(ctx, 452, 104, 13, 18, '#d7ccc8');
    triangle(ctx, 436, 76, 432, 58, 446, 70, '#8d6e63');
    triangle(ctx, 468, 76, 472, 58, 458, 70, '#8d6e63');
    if (has('owl')) {
      curve(ctx, 438, 90, 444, 95, 450, 90, '#3e2723', 3);
      curve(ctx, 454, 90, 460, 95, 466, 90, '#3e2723', 3);
    } else {
      circle(ctx, 444, 90, 7.5, '#fff8e1');
      circle(ctx, 460, 90, 7.5, '#fff8e1');
      circle(ctx, 444, 90, 3.6, '#263238');
      circle(ctx, 460, 90, 3.6, '#263238');
    }
    triangle(ctx, 448, 98, 456, 98, 452, 104, '#ffb300');
    line(ctx, 444, 122, 444, 128, '#ffb300', 3);
    line(ctx, 460, 122, 460, 128, '#ffb300', 3);

    // Butterflies.
    const butterfly = (x, y, color) => {
      ellipse(ctx, x - 11, y - 6, 12, 8, color, -0.6);
      ellipse(ctx, x + 11, y - 6, 12, 8, color, 0.6);
      ellipse(ctx, x - 9, y + 7, 9, 6, color, 0.5);
      ellipse(ctx, x + 9, y + 7, 9, 6, color, -0.5);
      ellipse(ctx, x, y, 3.4, 11, '#263238');
      curve(ctx, x, y - 10, x - 8, y - 20, x - 13, y - 21, '#263238', 1.8);
      curve(ctx, x, y - 10, x + 8, y - 20, x + 13, y - 21, '#263238', 1.8);
    };
    if (!has('butterfly')) butterfly(262, 168, '#ba68c8');
    butterfly(340, 216, '#4fc3f7');

    // Fireflies.
    const fireRand = seededRandom(31);
    for (let i = 0; i < 18; i += 1) {
      const x = 30 + fireRand() * 500;
      const y = 180 + fireRand() * 200;
      const glow = ctx.createRadialGradient(x, y, 0, x, y, 12);
      glow.addColorStop(0, 'rgba(255,241,118,0.85)');
      glow.addColorStop(1, 'rgba(255,241,118,0)');
      fillRect(ctx, x - 12, y - 12, 24, 24, glow);
      circle(ctx, x, y, 2, '#fff59d');
    }

    // Mushrooms by the path.
    const mushroom = (x, y, s) => {
      roundedRect(ctx, x - 5 * s, y - 16 * s, 10 * s, 16 * s, 4, '#f2e6d0');
      ctx.beginPath();
      ctx.arc(x, y - 14 * s, 16 * s, Math.PI, 0);
      ctx.closePath();
      ctx.fillStyle = '#d8434f';
      ctx.fill();
      circle(ctx, x - 7 * s, y - 22 * s, 3 * s, '#fff8e1');
      circle(ctx, x + 5 * s, y - 26 * s, 2.4 * s, '#fff8e1');
    };
    mushroom(178, 398, 1);
    if (!has('mushrooms')) mushroom(210, 402, 0.75);
    mushroom(196, 384, 0.6);

    // Frog prince on a lily pad, bottom left.
    ellipse(ctx, 96, 402, 52, 15, '#1d5c46');
    ellipse(ctx, 96, 398, 46, 12, '#2e8b66');
    circle(ctx, 66, 394, 7, '#f48fb1');
    circle(ctx, 66, 394, 3, '#ffd54d');
    ellipse(ctx, 96, 380, 24, 18, '#66bb6a');
    circle(ctx, 84, 362, 9, '#66bb6a');
    circle(ctx, 108, 362, 9, '#66bb6a');
    circle(ctx, 84, 361, 4.6, '#fff8e1');
    circle(ctx, 108, 361, 4.6, '#fff8e1');
    circle(ctx, 84, 362, 2.4, '#263238');
    circle(ctx, 108, 362, 2.4, '#263238');
    curve(ctx, 86, 380, 96, 387, 106, 380, '#2e7d32', 2.6);
    ellipse(ctx, 74, 394, 11, 6, '#57a75b');
    ellipse(ctx, 118, 394, 11, 6, '#57a75b');
    if (!has('frog')) {
      polygon(ctx, [[84, 350], [88, 338], [94, 348], [99, 336], [104, 348], [109, 338], [110, 350]], '#ffd54d');
      circle(ctx, 97, 344, 3, '#e05260');
    }

    // Watering can on the path.
    const canColor = has('can') ? '#7e57c2' : '#26a69a';
    roundedRect(ctx, 300, 352, 46, 36, 8, canColor);
    polygon(ctx, [[300, 360], [272, 340], [280, 332], [304, 348]], canColor);
    circle(ctx, 276, 336, 8, canColor);
    ctx.beginPath();
    ctx.arc(352, 362, 15, -Math.PI / 2, Math.PI / 2);
    ctx.strokeStyle = canColor;
    ctx.lineWidth = 6;
    ctx.stroke();
    curve(ctx, 308, 352, 322, 330, 340, 352, canColor, 6);
    for (const [dx, dy] of [[-8, 16], [2, 24], [12, 14]]) circle(ctx, 268 + dx, 348 + dy, 2.6, '#81d4fa');

    // Vine with (in the twin) one red berry, right edge.
    curve(ctx, 540, 440, 500, 360, 532, 272, '#2e7d32', 5);
    for (const [x, y, rot] of [[522, 392, -0.7], [512, 348, 0.6], [524, 306, -0.5], [530, 272, 0.4]]) {
      ellipse(ctx, x, y, 9, 16, '#43a047', rot);
    }
    if (has('vine')) {
      circle(ctx, 516, 330, 9, '#e05260');
      circle(ctx, 512, 326, 3, '#ffcdd2');
    }
    // Potted seedlings along the bed.
    for (const x of [356, 398, 440]) {
      polygon(ctx, [[x - 14, 392], [x + 14, 392], [x + 10, 416], [x - 10, 416]], '#b8573f');
      ellipse(ctx, x - 7, 380, 6, 13, '#66bb6a', -0.5);
      ellipse(ctx, x + 7, 380, 6, 13, '#43a047', 0.5);
    }
  },
};

/* ------------------------------------------------------------------ */
/* Scene 4 — Sky Tram Station (11 differences)                         */
/* ------------------------------------------------------------------ */

export const tramScene = {
  id: 'tram',
  name: 'Sky Tram Station',
  tagline: 'Balloon trams, rooftop gardens and a very punctual pigeon.',
  timeLimit: 240,
  differences: [
    { id: 'balloon', x: 150, y: 92, r: 42, label: 'The balloon changed its stripes' },
    { id: 'pigeon', x: 430, y: 150, r: 30, label: 'The pigeon lost its letter' },
    { id: 'sign', x: 300, y: 196, r: 38, label: 'The station sign changed' },
    { id: 'tramwindow', x: 238, y: 292, r: 30, label: 'A tram window went dark' },
    { id: 'cat', x: 96, y: 330, r: 32, label: 'The platform cat is missing' },
    { id: 'clock', x: 486, y: 232, r: 34, label: 'The platform clock changed' },
    { id: 'kite', x: 356, y: 70, r: 32, label: 'The kite changed colour' },
    { id: 'flowers', x: 470, y: 356, r: 32, label: 'The flower box lost its blooms' },
    { id: 'lamp', x: 52, y: 216, r: 30, label: 'A platform lamp went out' },
    { id: 'suitcase', x: 360, y: 368, r: 32, label: 'The suitcase changed colour' },
    { id: 'cloud', x: 512, y: 84, r: 34, label: 'A cloud drifted away' },
  ],
  paint(ctx, altered) {
    const has = (id) => altered.has(id);
    fillRect(ctx, 0, 0, PANEL_W, PANEL_H, verticalGradient(ctx, '#8ec9e8', '#dff2fb', 0, 330));
    circle(ctx, 52, 48, 26, '#fff59d');
    circle(ctx, 52, 48, 34, 'rgba(255,245,157,0.35)');
    cloud(ctx, 268, 52, 0.85, '#ffffff');
    if (!has('cloud')) cloud(ctx, 512, 84, 0.95, '#ffffff');
    cloud(ctx, 96, 168, 0.6, 'rgba(255,255,255,0.85)');

    // Distant rooftops and towers.
    const skyline = [[0, 250, 60, '#7d9dbd'], [54, 216, 52, '#8fb0cc'], [470, 226, 46, '#7d9dbd'], [512, 262, 48, '#8fb0cc']];
    for (const [x, top, w, color] of skyline) {
      fillRect(ctx, x, top, w, 340 - top, color);
      const winRand = seededRandom(x + 3);
      for (let r = 0; r < 4; r += 1) {
        for (let c = 0; c < 3; c += 1) {
          fillRect(ctx, x + 8 + c * (w / 3), top + 12 + r * 26, 9, 12, winRand() > 0.4 ? '#fff9c4' : '#5b7d9e');
        }
      }
    }
    // Cable lines sweeping across.
    curve(ctx, -10, 120, 280, 196, 570, 96, 'rgba(38,50,56,0.75)', 3);
    curve(ctx, -10, 142, 280, 218, 570, 118, 'rgba(38,50,56,0.5)', 2.4);

    // Balloon tram, top left.
    const balloonColors = has('balloon')
      ? ['#26a69a', '#fff3e0', '#26a69a', '#fff3e0', '#26a69a']
      : ['#e05260', '#fff3e0', '#ffb74d', '#fff3e0', '#e05260'];
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(150, 92, 52, 60, 0, 0, Math.PI * 2);
    ctx.clip();
    balloonColors.forEach((color, i) => fillRect(ctx, 98 + i * 21, 30, 21, 126, color));
    ellipse(ctx, 132, 66, 16, 26, 'rgba(255,255,255,0.35)', -0.3);
    ctx.restore();
    ring(ctx, 150, 92, 52, 'rgba(60,30,40,0.35)', 2);
    line(ctx, 122, 140, 134, 168, '#5d4037', 2.4);
    line(ctx, 178, 140, 166, 168, '#5d4037', 2.4);
    roundedRect(ctx, 128, 168, 44, 30, 5, '#8d6e63');
    fillRect(ctx, 128, 176, 44, 5, '#6d4c41');
    circle(ctx, 150, 162, 9, '#f2c29b');
    triangle(ctx, 138, 158, 162, 158, 150, 144, '#37474f');

    // Kite, top centre-right.
    const kiteColor = has('kite') ? '#7e57c2' : '#ffb300';
    polygon(ctx, [[356, 38], [384, 70], [356, 104], [328, 70]], kiteColor);
    polygon(ctx, [[356, 38], [384, 70], [356, 70]], 'rgba(255,255,255,0.35)');
    line(ctx, 356, 104, 338, 150, 'rgba(38,50,56,0.6)', 1.8);
    for (const [x, y] of [[350, 120], [344, 136]]) {
      triangle(ctx, x - 7, y, x + 7, y, x, y + 9, '#e05260');
    }

    // Pigeon postman on the cable.
    bird(ctx, 430, 150, 30, '#90a4ae', '#607d8b');
    circle(ctx, 448, 138, 8, '#4db6ac');
    if (!has('pigeon')) {
      roundedRect(ctx, 452, 150, 24, 16, 2, '#fff8e1');
      line(ctx, 452, 150, 464, 160, '#d7ccc8', 2);
      line(ctx, 476, 150, 464, 160, '#d7ccc8', 2);
      circle(ctx, 464, 161, 3.4, '#e05260');
    }
    line(ctx, 424, 162, 424, 172, '#e07b2a', 3);
    line(ctx, 438, 162, 438, 170, '#e07b2a', 3);

    // Station building and sign.
    fillRect(ctx, 150, 226, 300, 114, '#f2ddba');
    polygon(ctx, [[138, 226], [462, 226], [430, 192], [170, 192]], '#b8573f');
    for (let i = 0; i < 9; i += 1) line(ctx, 176 + i * 32, 196, 164 + i * 32, 224, 'rgba(90,40,25,0.4)', 3);
    roundedRect(ctx, 214, 170, 172, 40, 10, '#37474f');
    label(ctx, has('sign') ? 'SKY TRAM · PIER 9' : 'SKY TRAM · PIER 3', 300, 191, 19, '#ffe082');
    circle(ctx, 228, 190, 4, '#ffd54d');
    circle(ctx, 372, 190, 4, '#ffd54d');
    windowPane(ctx, 172, 248, 30, 40, true, '#6d4c41');
    windowPane(ctx, 398, 248, 30, 40, true, '#6d4c41');
    roundedRect(ctx, 282, 262, 36, 78, 14, '#6d3423');
    circle(ctx, 310, 302, 3.4, '#ffd54d');
    // Platform clock on a post.
    fillRect(ctx, 482, 262, 8, 78, '#37474f');
    clockFace(ctx, 486, 232, 30, has('clock') ? 11 : 9, has('clock') ? 45 : 5);

    // Platform.
    fillRect(ctx, 0, 340, PANEL_W, 100, '#9c8b78');
    fillRect(ctx, 0, 340, PANEL_W, 10, '#b7a58e');
    for (let i = 0; i < 14; i += 1) fillRect(ctx, 8 + i * 40, 356, 24, 6, '#ffd54d');
    line(ctx, 0, 396, PANEL_W, 396, 'rgba(70,55,40,0.5)', 3);
    for (let i = 0; i < 12; i += 1) line(ctx, 20 + i * 48, 400, 20 + i * 48, 440, 'rgba(70,55,40,0.35)', 3);

    // The tram itself, waiting at the platform.
    roundedRect(ctx, 158, 262, 196, 74, 16, '#26a69a');
    roundedRect(ctx, 158, 262, 196, 20, 10, '#1b7f74');
    fillRect(ctx, 158, 316, 196, 8, '#ffd54d');
    for (let i = 0; i < 4; i += 1) {
      const lit = !(i === 1 && has('tramwindow'));
      windowPane(ctx, 176 + i * 44, 274, 32, 34, lit, '#14524b');
    }
    circle(ctx, 192, 291, 8, '#f2c29b');
    circle(ctx, 280, 291, 8, '#c68642');
    circle(ctx, 324, 291, 8, '#f2c29b');
    line(ctx, 256, 262, 236, 238, '#37474f', 4);
    line(ctx, 256, 262, 276, 238, '#37474f', 4);
    circle(ctx, 196, 342, 13, '#263238');
    circle(ctx, 196, 342, 6, '#90a4ae');
    circle(ctx, 316, 342, 13, '#263238');
    circle(ctx, 316, 342, 6, '#90a4ae');
    label(ctx, '3', 168, 300, 20, '#ffffff');

    // Platform lamp, left.
    fillRect(ctx, 48, 238, 7, 104, '#37474f');
    curve(ctx, 51, 240, 51, 214, 66, 208, '#37474f', 5);
    if (has('lamp')) {
      circle(ctx, 70, 212, 11, '#78909c');
    } else {
      const glow = ctx.createRadialGradient(70, 212, 2, 70, 212, 34);
      glow.addColorStop(0, 'rgba(255,224,130,0.9)');
      glow.addColorStop(1, 'rgba(255,224,130,0)');
      fillRect(ctx, 34, 176, 72, 72, glow);
      circle(ctx, 70, 212, 11, '#ffe082');
    }
    triangle(ctx, 56, 204, 84, 204, 70, 192, '#37474f');

    // Bench, suitcase and cat.
    fillRect(ctx, 66, 352, 96, 9, '#8d6e63');
    fillRect(ctx, 66, 332, 96, 8, '#a1887f');
    fillRect(ctx, 74, 361, 8, 26, '#5d4037');
    fillRect(ctx, 146, 361, 8, 26, '#5d4037');
    if (!has('cat')) sittingCat(ctx, 96, 352, 38, '#37474f');
    const caseColor = has('suitcase') ? '#7e57c2' : '#c96a2e';
    roundedRect(ctx, 336, 348, 52, 40, 7, caseColor);
    line(ctx, 336, 368, 388, 368, 'rgba(60,30,10,0.55)', 3);
    curve(ctx, 350, 348, 362, 334, 374, 348, '#5d4037', 4);
    roundedRect(ctx, 344, 356, 16, 12, 2, '#fff3e0');
    star(ctx, 352, 362, 5, '#e05260');
    roundedRect(ctx, 366, 372, 14, 10, 2, '#c8e6c9');

    // Flower box, right.
    roundedRect(ctx, 430, 366, 84, 26, 5, '#6d4c41');
    for (let i = 0; i < 6; i += 1) {
      const x = 442 + i * 13;
      line(ctx, x, 366, x, 348, '#2e7d32', 3);
      ellipse(ctx, x - 5, 358, 6, 4, '#43a047', -0.6);
      if (!has('flowers')) {
        const colors = ['#e05260', '#ffb74d', '#f48fb1'];
        for (let p = 0; p < 5; p += 1) {
          const a = (p * Math.PI * 2) / 5;
          circle(ctx, x + Math.cos(a) * 5, 344 + Math.sin(a) * 5, 4.4, colors[i % 3]);
        }
        circle(ctx, x, 344, 3.2, '#fff59d');
      }
    }
    // Timetable board.
    roundedRect(ctx, 392, 268, 44, 58, 5, '#37474f');
    fillRect(ctx, 398, 276, 32, 42, '#eceff1');
    for (let i = 0; i < 4; i += 1) line(ctx, 402, 284 + i * 9, 426, 284 + i * 9, '#90a4ae', 3);
  },
};
