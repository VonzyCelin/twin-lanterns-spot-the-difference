// Scenes 5–6: The Coral Library and Aurora Observatory.
// The two hardest hunts: smaller, sneakier differences.

import {
  PANEL_W, PANEL_H, verticalGradient, fillRect, roundedRect, circle, ring,
  ellipse, triangle, polygon, line, curve, star, lantern, starField, cloud,
  tree, windowPane, bunting, clockFace, sittingCat, bird, label, seededRandom,
} from './drawing-tools.js';

/* ------------------------------------------------------------------ */
/* Scene 5 — The Coral Library (12 differences)                        */
/* ------------------------------------------------------------------ */

export const coralScene = {
  id: 'coral',
  name: 'The Coral Library',
  tagline: 'An underwater reading room. The octopus reshelves.',
  timeLimit: 270,
  differences: [
    { id: 'octopus', x: 452, y: 128, r: 40, label: 'The octopus lost its glasses' },
    { id: 'book', x: 148, y: 166, r: 32, label: 'A book changed colour' },
    { id: 'seahorse', x: 84, y: 262, r: 30, label: 'The seahorse is missing' },
    { id: 'pearl', x: 300, y: 384, r: 32, label: 'The clam lost its pearl' },
    { id: 'fish', x: 262, y: 84, r: 30, label: 'One fish in the school changed' },
    { id: 'lamp', x: 516, y: 300, r: 30, label: 'The jellyfish lamp changed colour' },
    { id: 'globe', x: 196, y: 322, r: 34, label: 'The globe lost a continent' },
    { id: 'crab', x: 420, y: 392, r: 32, label: 'The crab lost a claw' },
    { id: 'bubbles', x: 356, y: 200, r: 28, label: 'A bubble column vanished' },
    { id: 'starfish', x: 96, y: 392, r: 28, label: 'The starfish changed colour' },
    { id: 'sign', x: 300, y: 40, r: 34, label: 'The library sign changed' },
    { id: 'turtle', x: 178, y: 262, r: 32, label: 'The turtle lost its scarf' },
  ],
  paint(ctx, altered) {
    const has = (id) => altered.has(id);
    fillRect(ctx, 0, 0, PANEL_W, PANEL_H, verticalGradient(ctx, '#0b3d5c', '#062338', 0, PANEL_H));
    // Light rays from the surface.
    for (const [x, w] of [[60, 70], [210, 50], [360, 80], [480, 46]]) {
      polygon(ctx, [[x, 0], [x + w, 0], [x + w + 70, 440], [x + 40, 440]], 'rgba(140,220,240,0.07)');
    }
    fillRect(ctx, 0, 396, PANEL_W, 44, '#c2a878');
    const sandRand = seededRandom(21);
    for (let i = 0; i < 70; i += 1) circle(ctx, sandRand() * PANEL_W, 400 + sandRand() * 36, 1.8, 'rgba(120,95,55,0.5)');

    // Arched sign.
    roundedRect(ctx, 196, 18, 208, 42, 14, '#083049');
    ctx.strokeStyle = '#d9ab55';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(196, 18, 208, 42, 14);
    ctx.stroke();
    label(ctx, has('sign') ? 'CORAL LIBRARY · SHH!' : 'CORAL LIBRARY', 300, 40, 20, '#ffe9b8');

    // Bookshelves built into the reef wall.
    const shelf = (x, y, w) => {
      roundedRect(ctx, x - 6, y - 64, w + 12, 76, 8, '#5d4037');
      fillRect(ctx, x, y - 58, w, 58, '#3e2a20');
      const rand = seededRandom(x * 3 + y);
      const colors = ['#e05260', '#ffb74d', '#4db6ac', '#7e57c2', '#64b5f6', '#aed581', '#f48fb1'];
      let bx = x + 4;
      while (bx < x + w - 14) {
        const bw = 10 + rand() * 8;
        const bh = 38 + rand() * 16;
        const isTarget = Math.abs(bx - 142) < 9 && y === 196;
        const color = isTarget && has('book') ? '#ffee58' : colors[Math.floor(rand() * colors.length)];
        roundedRect(ctx, bx, y - bh, bw, bh, 2, color);
        fillRect(ctx, bx + 2, y - bh + 6, bw - 4, 3, 'rgba(255,255,255,0.55)');
        bx += bw + 2.5;
      }
      fillRect(ctx, x - 6, y, w + 12, 8, '#6d4c41');
    };
    shelf(56, 196, 196);
    // One unmistakable book whose spine colour is a difference.
    roundedRect(ctx, 140, 142, 17, 54, 3, has('book') ? '#ffee58' : '#7e57c2');
    fillRect(ctx, 143, 150, 11, 4, 'rgba(255,255,255,0.7)');
    fillRect(ctx, 143, 182, 11, 4, 'rgba(255,255,255,0.7)');
    star(ctx, 148.5, 168, 6, '#fff8e1');
    shelf(56, 286, 150);
    shelf(330, 286, 120);

    // School of fish across the top.
    const fish = (x, y, s, color, dir = 1) => {
      ellipse(ctx, x, y, 16 * s, 8 * s, color);
      triangle(ctx, x - dir * 14 * s, y, x - dir * 26 * s, y - 9 * s, x - dir * 26 * s, y + 9 * s, color);
      circle(ctx, x + dir * 8 * s, y - 2 * s, 2.2 * s, '#062338');
      curve(ctx, x + dir * 2 * s, y - 7 * s, x + dir * 6 * s, y, x + dir * 2 * s, y + 7 * s, 'rgba(6,35,56,0.45)', 2);
    };
    fish(206, 96, 0.9, '#ffb74d');
    fish(262, 84, 1, has('fish') ? '#ba68c8' : '#4fc3f7');
    fish(318, 98, 0.85, '#ffb74d');
    fish(238, 122, 0.7, '#81d4fa');
    fish(296, 124, 0.75, '#ff8a65');

    // Turtle librarian with a scarf.
    ellipse(ctx, 150, 252, 40, 27, '#2e8b66');
    ellipse(ctx, 150, 246, 32, 20, '#43a97c');
    for (const [dx, dy] of [[-16, -6], [2, -12], [18, -4], [-6, 6], [12, 8]]) {
      polygon(ctx, [[150 + dx - 8, 246 + dy], [150 + dx, 246 + dy - 8], [150 + dx + 8, 246 + dy], [150 + dx, 246 + dy + 8]], 'rgba(20,80,55,0.55)');
    }
    circle(ctx, 194, 240, 13, '#7fc98f');
    circle(ctx, 198, 236, 2.6, '#062338');
    curve(ctx, 198, 246, 204, 248, 208, 244, '#2e7d32', 2);
    ellipse(ctx, 122, 276, 14, 7, '#7fc98f', 0.5);
    ellipse(ctx, 178, 276, 14, 7, '#7fc98f', -0.5);
    if (!has('turtle')) {
      roundedRect(ctx, 178, 248, 26, 10, 5, '#e05260');
      polygon(ctx, [[186, 258], [198, 258], [194, 282], [184, 278]], '#c93a4a');
      line(ctx, 186, 272, 195, 274, '#ffd54d', 3);
    }
    // Open book the turtle is reading.
    polygon(ctx, [[150, 300], [118, 290], [118, 314], [150, 322]], '#fff8e1');
    polygon(ctx, [[150, 300], [182, 290], [182, 314], [150, 322]], '#f2e6c8');
    line(ctx, 150, 300, 150, 322, '#d7ccc8', 2.4);
    for (let i = 0; i < 3; i += 1) {
      line(ctx, 126, 298 + i * 6, 144, 303 + i * 6, '#b0a58e', 2);
      line(ctx, 156, 303 + i * 6, 174, 298 + i * 6, '#b0a58e', 2);
    }

    // Octopus librarian, top right, holding a book.
    for (let i = 0; i < 5; i += 1) {
      const tx = 420 + i * 17;
      curve(ctx, tx, 158, tx - 14 + i * 7, 196, tx + (i % 2 ? 16 : -12), 214, '#c65d8f', 11);
      circle(ctx, tx + (i % 2 ? 16 : -12), 214, 6, '#c65d8f');
    }
    ctx.beginPath();
    ctx.arc(452, 128, 38, Math.PI, 0);
    ctx.lineTo(490, 162);
    ctx.quadraticCurveTo(452, 176, 414, 162);
    ctx.closePath();
    ctx.fillStyle = '#e07aa8';
    ctx.fill();
    circle(ctx, 432, 106, 5, '#f2a9c6');
    circle(ctx, 466, 96, 4, '#f2a9c6');
    circle(ctx, 438, 132, 6, '#263238');
    circle(ctx, 466, 132, 6, '#263238');
    circle(ctx, 440, 130, 2, '#ffffff');
    circle(ctx, 468, 130, 2, '#ffffff');
    curve(ctx, 444, 146, 452, 152, 460, 146, '#8e3a63', 2.6);
    circle(ctx, 424, 144, 6, '#f2a9c6');
    circle(ctx, 480, 144, 6, '#f2a9c6');
    if (!has('octopus')) {
      ring(ctx, 438, 132, 12, '#37474f', 3);
      ring(ctx, 466, 132, 12, '#37474f', 3);
      line(ctx, 450, 132, 454, 132, '#37474f', 3);
    }
    roundedRect(ctx, 428, 168, 48, 34, 4, '#4db6ac');
    fillRect(ctx, 449, 168, 5, 34, '#fff8e1');
    label(ctx, 'TIDES', 452, 186, 11, '#083049');

    // Seahorse by the left shelf.
    if (!has('seahorse')) {
      curve(ctx, 84, 228, 66, 252, 80, 272, '#ffb74d', 13);
      curve(ctx, 80, 272, 96, 288, 84, 300, '#ffb74d', 10);
      circle(ctx, 88, 224, 11, '#ffb74d');
      polygon(ctx, [[96, 218], [114, 224], [96, 230]], '#ff9800');
      triangle(ctx, 78, 214, 72, 198, 88, 208, '#ff9800');
      circle(ctx, 90, 222, 2.6, '#062338');
      ellipse(ctx, 70, 248, 12, 6, '#ffcc80', -0.7);
      for (const y of [240, 254, 268]) line(ctx, 74, y, 90, y + 3, 'rgba(160,90,20,0.6)', 2.4);
    }
    // Seaweed and coral clusters.
    const weed = (x, h, color) => {
      curve(ctx, x, 400, x - 14, 400 - h * 0.55, x + 6, 400 - h, color, 7);
      curve(ctx, x + 12, 400, x + 24, 400 - h * 0.5, x + 14, 400 - h * 0.8, color, 6);
    };
    weed(36, 96, '#2e9e6b');
    weed(238, 70, '#27854f');
    weed(486, 84, '#2e9e6b');
    const coral = (x, y, color) => {
      line(ctx, x, y, x, y - 34, color, 9);
      line(ctx, x, y - 20, x - 18, y - 42, color, 7);
      line(ctx, x, y - 26, x + 18, y - 48, color, 7);
      circle(ctx, x, y - 38, 6, color);
      circle(ctx, x - 19, y - 45, 5, color);
      circle(ctx, x + 19, y - 51, 5, color);
    };
    coral(272, 404, '#f48fb1');
    coral(528, 408, '#ff8a65');

    // Bubble column.
    if (!has('bubbles')) {
      for (const [x, y, r] of [[356, 236, 7], [348, 212, 9], [360, 186, 6], [352, 162, 8], [362, 138, 5]]) {
        ring(ctx, x, y, r, 'rgba(200,240,255,0.85)', 2.2);
        circle(ctx, x - r * 0.35, y - r * 0.35, r * 0.28, 'rgba(255,255,255,0.8)');
      }
    }
    for (const [x, y, r] of [[120, 120, 5], [112, 96, 7], [124, 74, 4]]) {
      ring(ctx, x, y, r, 'rgba(200,240,255,0.7)', 2);
    }

    // Jellyfish lamp, right.
    const jelly = has('lamp') ? '#4fc3f7' : '#f48fb1';
    ctx.beginPath();
    ctx.arc(516, 300, 24, Math.PI, 0);
    ctx.closePath();
    ctx.fillStyle = jelly;
    ctx.globalAlpha = 0.88;
    ctx.fill();
    ctx.globalAlpha = 1;
    for (let i = 0; i < 5; i += 1) {
      curve(ctx, 498 + i * 9, 300, 494 + i * 9, 322, 500 + i * 9, 340, jelly, 3.4);
    }
    circle(ctx, 508, 288, 3, '#263238');
    circle(ctx, 524, 288, 3, '#263238');
    curve(ctx, 510, 294, 516, 298, 522, 294, '#263238', 2);

    // Globe on a stand.
    line(ctx, 196, 356, 196, 388, '#8d6e63', 6);
    ellipse(ctx, 196, 392, 26, 6, '#6d4c41');
    circle(ctx, 196, 322, 32, '#4fa8d8');
    ellipse(ctx, 182, 308, 13, 9, '#66bb6a', -0.4);
    if (!has('globe')) ellipse(ctx, 212, 330, 11, 14, '#66bb6a', 0.4);
    ellipse(ctx, 190, 340, 9, 6, '#aed581', 0.2);
    ctx.beginPath();
    ctx.ellipse(196, 322, 32, 32, 0.5, Math.PI * 0.9, Math.PI * 1.9);
    ctx.strokeStyle = '#d9ab55';
    ctx.lineWidth = 3.4;
    ctx.stroke();

    // Clam with (or without) its pearl.
    ctx.beginPath();
    ctx.arc(300, 398, 34, Math.PI, 0);
    ctx.closePath();
    ctx.fillStyle = '#b39ddb';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(300, 402, 36, 0, Math.PI);
    ctx.closePath();
    ctx.fillStyle = '#9575cd';
    ctx.fill();
    for (let i = 0; i < 5; i += 1) {
      const a = Math.PI + (i / 4) * Math.PI;
      line(ctx, 300, 400, 300 + Math.cos(a) * 32, 400 + Math.sin(a) * 30, 'rgba(70,45,110,0.6)', 2.6);
    }
    if (!has('pearl')) {
      const glow = ctx.createRadialGradient(300, 384, 2, 300, 384, 30);
      glow.addColorStop(0, 'rgba(255,255,255,0.85)');
      glow.addColorStop(1, 'rgba(255,255,255,0)');
      fillRect(ctx, 268, 352, 64, 64, glow);
      circle(ctx, 300, 384, 12, '#fdf6ec');
      circle(ctx, 295, 379, 4, '#ffffff');
    }

    // Crab with a book, bottom right.
    ellipse(ctx, 420, 398, 26, 16, '#e05260');
    line(ctx, 412, 384, 408, 372, '#c93a4a', 3.4);
    line(ctx, 428, 384, 432, 372, '#c93a4a', 3.4);
    circle(ctx, 408, 370, 6, '#fff8e1');
    circle(ctx, 432, 370, 6, '#fff8e1');
    circle(ctx, 408, 371, 3, '#263238');
    circle(ctx, 432, 371, 3, '#263238');
    circle(ctx, 388, 384, 12, '#e05260');
    polygon(ctx, [[380, 376], [396, 372], [390, 386]], '#c93a4a');
    if (!has('crab')) {
      circle(ctx, 452, 384, 12, '#e05260');
      polygon(ctx, [[460, 376], [444, 372], [450, 386]], '#c93a4a');
    }
    for (const dx of [-24, -14, 14, 24]) line(ctx, 420 + dx, 408, 420 + dx * 1.5, 420, '#c93a4a', 4);
    curve(ctx, 410, 398, 420, 404, 430, 398, '#8e2434', 2.6);

    // Starfish on the sand.
    star(ctx, 96, 392, 22, has('starfish') ? '#4db6ac' : '#ffb74d', -Math.PI / 2 + 0.3);
    for (const [dx, dy] of [[0, -10], [-9, 4], [9, 4], [0, 2]]) circle(ctx, 96 + dx, 392 + dy, 2.6, 'rgba(120,60,10,0.6)');
    // Shells.
    for (const [x, y] of [[170, 416], [352, 420], [478, 418]]) {
      ctx.beginPath();
      ctx.arc(x, y, 11, Math.PI, 0);
      ctx.closePath();
      ctx.fillStyle = '#f8bbd0';
      ctx.fill();
      line(ctx, x, y, x, y - 11, 'rgba(160,80,110,0.6)', 2);
    }
  },
};

/* ------------------------------------------------------------------ */
/* Scene 6 — Aurora Observatory (13 differences)                       */
/* ------------------------------------------------------------------ */

export const observatoryScene = {
  id: 'observatory',
  name: 'Aurora Observatory',
  tagline: 'The final hunt: aurora ribbons and a telescope with secrets.',
  timeLimit: 300,
  differences: [
    { id: 'aurora', x: 300, y: 66, r: 40, label: 'An aurora ribbon changed colour' },
    { id: 'telescope', x: 404, y: 238, r: 38, label: 'The telescope changed colour' },
    { id: 'dome', x: 150, y: 196, r: 36, label: 'The dome slit moved' },
    { id: 'fox', x: 96, y: 368, r: 34, label: 'The fox lost its scarf' },
    { id: 'penguins', x: 470, y: 372, r: 34, label: 'One penguin is missing' },
    { id: 'window', x: 150, y: 300, r: 28, label: 'A cabin window went dark' },
    { id: 'planet', x: 492, y: 70, r: 34, label: 'The ringed planet lost its ring' },
    { id: 'rocket', x: 330, y: 330, r: 32, label: 'The toy rocket changed colour' },
    { id: 'snowman', x: 238, y: 362, r: 34, label: 'The snowman lost its nose' },
    { id: 'lanterns', x: 300, y: 261, r: 30, label: 'A lantern changed colour' },
    { id: 'tree', x: 520, y: 200, r: 34, label: 'The pine lost its star' },
    { id: 'moon', x: 66, y: 64, r: 30, label: 'The moon changed phase' },
    { id: 'sign', x: 372, y: 400, r: 30, label: 'The signpost arrow flipped' },
  ],
  paint(ctx, altered) {
    const has = (id) => altered.has(id);
    fillRect(ctx, 0, 0, PANEL_W, PANEL_H, verticalGradient(ctx, '#0a1230', '#1d2f57', 0, 330));
    starField(ctx, 777, 110, 260);
    // Aurora ribbons.
    const ribbon = (offset, color, alpha) => {
      ctx.beginPath();
      ctx.moveTo(-20, 96 + offset);
      ctx.bezierCurveTo(140, 20 + offset, 320, 130 + offset, 580, 40 + offset);
      ctx.lineTo(580, 92 + offset);
      ctx.bezierCurveTo(320, 182 + offset, 140, 72 + offset, -20, 148 + offset);
      ctx.closePath();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.fill();
      ctx.globalAlpha = 1;
    };
    ribbon(-34, '#2ee6a8', 0.34);
    ribbon(0, has('aurora') ? '#f06292' : '#4dd0e1', 0.3);
    ribbon(34, '#7e57c2', 0.26);
    // Moon and ringed planet.
    if (has('moon')) {
      circle(ctx, 66, 64, 24, '#fff3c4');
      circle(ctx, 58, 56, 5, '#e8d9a0');
    } else {
      circle(ctx, 66, 64, 24, '#fff3c4');
      circle(ctx, 78, 56, 21, '#101a3d');
    }
    circle(ctx, 492, 70, 20, '#f2b879');
    ellipse(ctx, 492, 64, 13, 6, '#e09a52');
    if (!has('planet')) {
      ctx.beginPath();
      ctx.ellipse(492, 70, 38, 11, -0.32, 0, Math.PI * 2);
      ctx.strokeStyle = '#ffe0b2';
      ctx.lineWidth = 5;
      ctx.stroke();
    }
    star(ctx, 196, 52, 8, '#fff8e1');
    star(ctx, 404, 130, 6, '#cfd8dc');

    // Snowy hills and ground.
    polygon(ctx, [[0, 330], [120, 286], [260, 322], [400, 282], [560, 326], [560, 440], [0, 440]], '#dbe9f7');
    fillRect(ctx, 0, 352, PANEL_W, 88, '#eef5fd');
    const sparkle = seededRandom(64);
    for (let i = 0; i < 50; i += 1) circle(ctx, sparkle() * PANEL_W, 330 + sparkle() * 104, 1.7, '#ffffff');

    // Observatory dome and cabin.
    fillRect(ctx, 84, 252, 132, 100, '#8d6e63');
    for (let i = 0; i < 5; i += 1) line(ctx, 84, 272 + i * 18, 216, 272 + i * 18, 'rgba(70,45,30,0.45)', 3);
    ctx.beginPath();
    ctx.arc(150, 252, 66, Math.PI, 0);
    ctx.closePath();
    ctx.fillStyle = '#b0bec5';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(150, 252, 66, Math.PI, 0);
    ctx.strokeStyle = '#78909c';
    ctx.lineWidth = 3;
    ctx.stroke();
    for (const a of [0.35, 0.7, 1.05, 1.4]) {
      line(ctx, 150 + Math.cos(Math.PI + a) * 66, 252 + Math.sin(Math.PI + a) * 66, 150, 252, 'rgba(120,144,156,0.6)', 2.4);
    }
    // Dome slit: right of centre, or left in the twin.
    const slitX = has('dome') ? 116 : 168;
    roundedRect(ctx, slitX, 188, 26, 66, 10, '#263238');
    fillRect(ctx, slitX + 4, 194, 18, 54, '#101a3d');
    star(ctx, slitX + 13, 210, 5, '#fff8e1');
    circle(ctx, 150, 180, 6, '#e05260');
    line(ctx, 150, 186, 150, 196, '#78909c', 3);
    windowPane(ctx, 104, 282, 26, 32, true, '#5d4037');
    windowPane(ctx, 138, 282, 26, 32, !has('window'), '#5d4037');
    roundedRect(ctx, 182, 292, 28, 60, 12, '#5d4037');
    circle(ctx, 204, 324, 3, '#ffd54d');
    // Snow cap on the cabin roofline.
    ellipse(ctx, 150, 254, 70, 8, '#ffffff');

    // Great telescope on a tripod, aimed at the aurora.
    const scopeColor = has('telescope') ? '#7e57c2' : '#c9973f';
    ctx.save();
    ctx.translate(404, 238);
    ctx.rotate(-0.62);
    roundedRect(ctx, -14, -96, 28, 128, 10, scopeColor);
    roundedRect(ctx, -18, -104, 36, 20, 6, '#37474f');
    circle(ctx, 0, -96, 11, '#b3e5fc');
    roundedRect(ctx, -10, 30, 20, 22, 5, '#37474f');
    fillRect(ctx, -14, -40, 28, 8, 'rgba(60,35,10,0.5)');
    fillRect(ctx, -14, 6, 28, 8, 'rgba(60,35,10,0.5)');
    ctx.restore();
    line(ctx, 404, 262, 366, 340, '#37474f', 7);
    line(ctx, 404, 262, 442, 340, '#37474f', 7);
    line(ctx, 404, 262, 404, 344, '#455a64', 7);
    circle(ctx, 404, 262, 12, '#263238');
    circle(ctx, 404, 262, 5, '#ffd54d');

    // Lantern string between dome and pine.
    curve(ctx, 216, 222, 360, 268, 496, 214, 'rgba(230,240,255,0.75)', 2.2);
    const lanternColors = ['#ef5350', '#ffb74d', '#4fc3f7', '#ba68c8'];
    [252, 300, 348, 396, 444].forEach((x, i) => {
      const t = (x - 216) / 280;
      const y = (1 - t) * (1 - t) * 222 + 2 * (1 - t) * t * 268 + t * t * 214;
      line(ctx, x, y, x, y + 8, 'rgba(230,240,255,0.8)', 2);
      const color = i === 1 && has('lanterns') ? '#66bb6a' : lanternColors[i % 4];
      lantern(ctx, x, y + 22, 13, color);
    });

    // Pine trees with snow.
    const pine = (x, groundY, h) => {
      fillRect(ctx, x - 5, groundY - 18, 10, 18, '#5d4037');
      for (let i = 0; i < 3; i += 1) {
        const w = (h * 0.52) * (1 - i * 0.24);
        const top = groundY - 14 - (h * 0.34) * (i + 1);
        triangle(ctx, x - w / 2, groundY - 14 - i * h * 0.26, x + w / 2, groundY - 14 - i * h * 0.26, x, top, '#1e6b4a');
        triangle(ctx, x - w * 0.2, top + h * 0.1, x + w * 0.2, top + h * 0.1, x, top, '#eef5fd');
      }
    };
    pine(46, 356, 120);
    pine(520, 352, 150);
    pine(282, 348, 84);
    if (!has('tree')) star(ctx, 520, 196, 13, '#ffd54d');
    for (const [x, y, c] of [[506, 268, '#e05260'], [534, 292, '#ffb74d'], [514, 316, '#4fc3f7'], [40, 300, '#e05260'], [56, 326, '#ffd54d']]) {
      circle(ctx, x, y, 5, c);
    }

    // Snowman with (or without) carrot nose.
    circle(ctx, 238, 396, 30, '#ffffff');
    circle(ctx, 238, 352, 21, '#ffffff');
    circle(ctx, 238, 322, 15, '#ffffff');
    circle(ctx, 232, 318, 2.6, '#263238');
    circle(ctx, 244, 318, 2.6, '#263238');
    if (!has('snowman')) triangle(ctx, 238, 322, 262, 326, 238, 330, '#fb8c00');
    curve(ctx, 230, 330, 238, 335, 246, 330, '#78909c', 2.2);
    roundedRect(ctx, 220, 302, 36, 7, 3, '#37474f');
    roundedRect(ctx, 227, 282, 22, 22, 3, '#263238');
    fillRect(ctx, 227, 296, 22, 6, '#e05260');
    roundedRect(ctx, 218, 338, 40, 11, 5, '#e05260');
    polygon(ctx, [[248, 349], [260, 349], [258, 372], [247, 368]], '#c93a4a');
    circle(ctx, 238, 362, 3.4, '#37474f');
    circle(ctx, 238, 378, 3.4, '#37474f');
    line(ctx, 216, 356, 188, 336, '#6d4c41', 4.4);
    line(ctx, 260, 356, 288, 340, '#6d4c41', 4.4);

    // Fox in a scarf, bottom left.
    ellipse(ctx, 96, 386, 34, 20, '#e07b2a');
    circle(ctx, 64, 366, 17, '#e07b2a');
    triangle(ctx, 52, 356, 48, 336, 64, 348, '#e07b2a');
    triangle(ctx, 72, 352, 76, 334, 84, 350, '#e07b2a');
    triangle(ctx, 54, 352, 52, 342, 60, 348, '#5d4037');
    polygon(ctx, [[50, 372], [64, 360], [78, 374], [64, 384]], '#fff3e0');
    circle(ctx, 52, 372, 4, '#263238');
    circle(ctx, 66, 362, 3, '#263238');
    curve(ctx, 126, 380, 162, 366, 158, 340, '#e07b2a', 17);
    curve(ctx, 152, 350, 160, 340, 158, 340, '#fff3e0', 15);
    for (const dx of [-20, 16]) {
      fillRect(ctx, 96 + dx - 5, 398, 10, 16, '#c9651f');
      ellipse(ctx, 96 + dx, 416, 9, 5, '#5d4037');
    }
    if (!has('fox')) {
      roundedRect(ctx, 66, 376, 30, 11, 5, '#26a69a');
      polygon(ctx, [[88, 387], [100, 387], [98, 408], [87, 404]], '#1b7f74');
      line(ctx, 88, 398, 99, 400, '#ffd54d', 3);
    }

    // Toy rocket in the snow.
    const rocketColor = has('rocket') ? '#4fc3f7' : '#e05260';
    ctx.save();
    ctx.translate(330, 330);
    ctx.rotate(0.5);
    ellipse(ctx, 0, 0, 15, 34, '#eceff1');
    triangle(ctx, -15, -18, 15, -18, 0, -46, rocketColor);
    circle(ctx, 0, -6, 8, '#81d4fa');
    ring(ctx, 0, -6, 8, '#78909c', 2.6);
    polygon(ctx, [[-13, 16], [-28, 36], [-12, 34]], rocketColor);
    polygon(ctx, [[13, 16], [28, 36], [12, 34]], rocketColor);
    fillRect(ctx, -15, 20, 30, 7, rocketColor);
    ctx.restore();
    ellipse(ctx, 330, 372, 34, 8, '#dbe9f7');

    // Penguins, bottom right — one waddles off in the twin.
    const penguin = (x, y, s, scarf) => {
      ellipse(ctx, x, y, 17 * s, 24 * s, '#263238');
      ellipse(ctx, x, y + 5 * s, 11 * s, 17 * s, '#ffffff');
      circle(ctx, x - 6 * s, y - 14 * s, 2.6 * s, '#ffffff');
      circle(ctx, x + 6 * s, y - 14 * s, 2.6 * s, '#ffffff');
      triangle(ctx, x - 4 * s, y - 9 * s, x + 4 * s, y - 9 * s, x, y - 3 * s, '#fb8c00');
      ellipse(ctx, x - 18 * s, y + 2 * s, 6 * s, 14 * s, '#263238', 0.4);
      ellipse(ctx, x + 18 * s, y + 2 * s, 6 * s, 14 * s, '#263238', -0.4);
      ellipse(ctx, x - 8 * s, y + 25 * s, 8 * s, 4 * s, '#fb8c00');
      ellipse(ctx, x + 8 * s, y + 25 * s, 8 * s, 4 * s, '#fb8c00');
      if (scarf) roundedRect(ctx, x - 13 * s, y - 6 * s, 26 * s, 8 * s, 4, scarf);
    };
    penguin(440, 378, 1, '#e05260');
    if (!has('penguins')) penguin(486, 386, 0.78, '#4fc3f7');
    penguin(522, 392, 0.6, null);

    // Signpost: arrow points right, or left in the twin.
    fillRect(ctx, 368, 376, 8, 48, '#6d4c41');
    if (has('sign')) {
      polygon(ctx, [[372, 384], [332, 384], [320, 394], [332, 404], [372, 404]], '#8d6e63');
      label(ctx, 'NORTH', 350, 395, 11, '#fff3e0');
    } else {
      polygon(ctx, [[372, 384], [412, 384], [424, 394], [412, 404], [372, 404]], '#8d6e63');
      label(ctx, 'NORTH', 394, 395, 11, '#fff3e0');
    }
    circle(ctx, 372, 372, 6, '#ffffff');
  },
};
