// Scenes 1–2: Lantern Harbor at Dusk and The Clockwork Bakery.
// Each painter draws the original picture; when `altered` holds a
// difference id, that one detail is painted differently for the twin.

import {
  PANEL_W, PANEL_H, verticalGradient, fillRect, roundedRect, circle, ring,
  ellipse, triangle, polygon, line, curve, star, lantern, starField, cloud,
  tree, windowPane, bunting, clockFace, sittingCat, bird, label, seededRandom,
} from './drawing-tools.js';

/* ------------------------------------------------------------------ */
/* Scene 1 — Lantern Harbor at Dusk (9 differences)                    */
/* ------------------------------------------------------------------ */

export const harborScene = {
  id: 'harbor',
  name: 'Lantern Harbor at Dusk',
  tagline: 'Fishing boats, paper lanterns and one very smug cat.',
  timeLimit: 210,
  differences: [
    { id: 'moon', x: 492, y: 56, r: 34, label: 'The moon changed its shape' },
    { id: 'gull', x: 148, y: 66, r: 30, label: 'A gull flew away' },
    { id: 'lantern', x: 282, y: 127, r: 30, label: 'One lantern changed colour' },
    { id: 'beam', x: 96, y: 128, r: 40, label: 'The lighthouse beam went out' },
    { id: 'flag', x: 336, y: 198, r: 28, label: 'The harbour flag changed colour' },
    { id: 'window', x: 198, y: 242, r: 28, label: 'A window went dark' },
    { id: 'sail', x: 398, y: 312, r: 42, label: 'The big sail changed colour' },
    { id: 'buoy', x: 138, y: 384, r: 30, label: 'The buoy lost its stripes' },
    { id: 'cat', x: 474, y: 380, r: 34, label: 'The dock cat is missing' },
  ],
  paint(ctx, altered) {
    const has = (id) => altered.has(id);
    // Dusk sky and sea.
    fillRect(ctx, 0, 0, PANEL_W, PANEL_H, verticalGradient(ctx, '#2b1b5e', '#c65d7b', 0, 300));
    fillRect(ctx, 0, 296, PANEL_W, PANEL_H - 296, verticalGradient(ctx, '#274b73', '#12283f', 296, PANEL_H));
    starField(ctx, 41, 70, 150);
    // Moon: crescent in the original, full in the twin.
    if (has('moon')) {
      circle(ctx, 492, 56, 27, '#fff3c4');
      circle(ctx, 482, 48, 6, '#e8d9a0');
      circle(ctx, 503, 66, 4.5, '#e8d9a0');
      circle(ctx, 498, 42, 3.5, '#e8d9a0');
    } else {
      circle(ctx, 492, 56, 27, '#fff3c4');
      circle(ctx, 506, 46, 24, '#33206b');
    }
    cloud(ctx, 110, 96, 0.8, 'rgba(90,60,140,0.75)');
    cloud(ctx, 400, 74, 0.65, 'rgba(90,60,140,0.6)');
    if (!has('gull')) bird(ctx, 148, 66, 26, '#f5f0e6', '#b8c4d4');
    bird(ctx, 205, 92, 18, '#e8e2f2', '#a9b4cc');
    bird(ctx, 452, 118, 16, '#e8e2f2', '#a9b4cc', -1);

    // Far headland and lighthouse.
    polygon(ctx, [[0, 296], [0, 210], [70, 176], [150, 226], [210, 296]], '#3a2a63');
    polygon(ctx, [[560, 296], [560, 236], [486, 206], [430, 252], [400, 296]], '#33255a');
    const towerX = 78;
    polygon(ctx, [[towerX - 17, 232], [towerX + 17, 232], [towerX + 12, 132], [towerX - 12, 132]], '#f2ead8');
    polygon(ctx, [[towerX - 15, 204], [towerX + 15, 204], [towerX + 13.5, 178], [towerX - 13.5, 178]], '#d8434f');
    polygon(ctx, [[towerX - 13, 156], [towerX + 13, 156], [towerX + 12, 132], [towerX - 12, 132]], '#d8434f');
    roundedRect(ctx, towerX - 14, 112, 28, 22, 3, '#26324d');
    circle(ctx, towerX, 123, 8, '#ffe082');
    triangle(ctx, towerX - 18, 112, towerX + 18, 112, towerX, 92, '#26324d');
    if (!has('beam')) {
      const beam = ctx.createLinearGradient(towerX, 123, 330, 90);
      beam.addColorStop(0, 'rgba(255,224,130,0.55)');
      beam.addColorStop(1, 'rgba(255,224,130,0)');
      polygon(ctx, [[towerX + 8, 116], [336, 66], [336, 128], [towerX + 8, 131]], beam);
    }

    // Harbour houses along the quay.
    const houses = [
      { x: 150, w: 74, h: 86, wall: '#8e5ea2', roof: '#4a2c6d' },
      { x: 228, w: 82, h: 104, wall: '#c96f4a', roof: '#6d3423' },
      { x: 314, w: 70, h: 78, wall: '#4a7d9b', roof: '#274b63' },
      { x: 388, w: 86, h: 96, wall: '#b8577a', roof: '#5e2a44' },
    ];
    for (const house of houses) {
      const top = 300 - house.h;
      fillRect(ctx, house.x, top, house.w, house.h, house.wall);
      triangle(ctx, house.x - 6, top, house.x + house.w + 6, top, house.x + house.w / 2, top - 30, house.roof);
      windowPane(ctx, house.x + 12, top + 18, 16, 20, true);
      windowPane(ctx, house.x + house.w - 28, top + 18, 16, 20, house.x !== 388);
      if (house.h > 90) windowPane(ctx, house.x + house.w / 2 - 8, top + 48, 16, 20, true);
      roundedRect(ctx, house.x + house.w / 2 - 10, 300 - 34, 20, 34, 8, '#3e2723');
      circle(ctx, house.x + house.w / 2 + 5, 300 - 17, 2.4, '#ffd54d');
    }
    // The one window that goes dark in the twin.
    windowPane(ctx, 190, 232, 16, 20, !has('window'));
    // Harbour flag on the tall house.
    line(ctx, 336, 226, 336, 188, '#26324d', 3);
    polygon(ctx, [[336, 188], [360, 195], [336, 203]], has('flag') ? '#26a69a' : '#ffd54d');

    // Lantern string across the quay.
    curve(ctx, 118, 74, 300, 132, 470, 66, 'rgba(16,10,36,0.85)', 2.4);
    const lanternSpots = [150, 205, 282, 352, 424];
    const lanternColors = ['#ef5350', '#ffb74d', '#ffd54d', '#ba68c8', '#4fc3f7'];
    lanternSpots.forEach((x, i) => {
      const t = (x - 118) / 352;
      const y = (1 - t) * (1 - t) * 74 + 2 * (1 - t) * t * 132 + t * t * 66;
      line(ctx, x, y, x, y + 10, 'rgba(16,10,36,0.85)', 2);
      const color = i === 2 && has('lantern') ? '#66bb6a' : lanternColors[i];
      lantern(ctx, x, y + 26, 15, color);
    });

    // Quay, crates and barrels.
    fillRect(ctx, 0, 296, PANEL_W, 14, '#4e342e');
    fillRect(ctx, 0, 296, PANEL_W, 4, '#6d4c41');
    for (const bx of [128, 156]) {
      roundedRect(ctx, bx, 268, 24, 28, 5, '#8d6e63');
      line(ctx, bx, 277, bx + 24, 277, '#5d4037', 3);
      line(ctx, bx, 288, bx + 24, 288, '#5d4037', 3);
    }
    roundedRect(ctx, 492, 272, 30, 24, 3, '#a1887f');
    line(ctx, 492, 272, 522, 296, '#6d4c41', 3);
    line(ctx, 522, 272, 492, 296, '#6d4c41', 3);

    // Water sparkle and moon path.
    const rand = seededRandom(97);
    for (let i = 0; i < 46; i += 1) {
      const x = rand() * PANEL_W;
      const y = 316 + rand() * 112;
      ctx.globalAlpha = 0.14 + rand() * 0.3;
      line(ctx, x, y, x + 10 + rand() * 22, y, '#b3e5fc', 2);
    }
    ctx.globalAlpha = 1;
    for (let i = 0; i < 7; i += 1) {
      ctx.globalAlpha = 0.35 - i * 0.04;
      ellipse(ctx, 492 + (i % 2 ? 8 : -8), 322 + i * 16, 26 - i * 2, 3.4, '#ffe9a8');
    }
    ctx.globalAlpha = 1;

    // Small boat, left.
    polygon(ctx, [[196, 356], [262, 356], [248, 378], [208, 378]], '#6d4c41');
    line(ctx, 229, 356, 229, 308, '#4e342e', 3.4);
    triangle(ctx, 233, 312, 233, 350, 256, 350, '#fff3e0');
    triangle(ctx, 225, 318, 225, 350, 206, 350, '#ffccbc');
    lantern(ctx, 262, 344, 9, '#ffb74d');

    // Big boat, centre-right — its sail is a difference.
    polygon(ctx, [[338, 368], [462, 368], [440, 396], [356, 396]], '#37474f');
    fillRect(ctx, 338, 362, 124, 8, '#8d6e63');
    line(ctx, 400, 362, 400, 268, '#4e342e', 4);
    triangle(ctx, 406, 274, 406, 356, 452, 356, has('sail') ? '#26a69a' : '#e05260');
    triangle(ctx, 394, 284, 394, 356, 356, 356, '#fff3e0');
    polygon(ctx, [[400, 268], [424, 274], [400, 281]], '#ffd54d');
    circle(ctx, 372, 382, 6, '#ffe082');
    circle(ctx, 400, 384, 6, '#ffe082');
    circle(ctx, 428, 382, 6, '#ffe082');
    ellipse(ctx, 400, 404, 66, 6, 'rgba(179,229,252,0.35)');

    // Buoy: striped in the original, plain in the twin.
    ellipse(ctx, 138, 402, 30, 5, 'rgba(179,229,252,0.4)');
    polygon(ctx, [[122, 396], [154, 396], [146, 368], [130, 368]], has('buoy') ? '#90a4ae' : '#e05260');
    if (!has('buoy')) {
      polygon(ctx, [[126, 388], [150, 388], [147, 378], [129, 378]], '#fff8e1');
    }
    circle(ctx, 138, 362, 6, '#ffd54d');
    line(ctx, 138, 368, 138, 356, '#37474f', 3);

    // Dock planks and the cat.
    fillRect(ctx, 428, 398, 132, 12, '#5d4037');
    for (let i = 0; i < 5; i += 1) line(ctx, 446 + i * 26, 398, 446 + i * 26, 410, '#3e2723', 2.4);
    fillRect(ctx, 440, 410, 10, 26, '#4e342e');
    fillRect(ctx, 534, 410, 10, 26, '#4e342e');
    if (!has('cat')) sittingCat(ctx, 474, 398, 40, '#1d1830');
    lantern(ctx, 532, 372, 13, '#ef5350');
    line(ctx, 532, 398, 532, 388, '#26324d', 3);
  },
};

/* ------------------------------------------------------------------ */
/* Scene 2 — The Clockwork Bakery (10 differences)                     */
/* ------------------------------------------------------------------ */

export const bakeryScene = {
  id: 'bakery',
  name: 'The Clockwork Bakery',
  tagline: 'Warm bread, brass gears and a cat asleep in the flour.',
  timeLimit: 225,
  differences: [
    { id: 'clock', x: 452, y: 82, r: 40, label: 'The clock tells a different time' },
    { id: 'sign', x: 168, y: 64, r: 36, label: 'The shop sign lost its pretzel' },
    { id: 'awning', x: 300, y: 138, r: 38, label: 'The awning stripes changed' },
    { id: 'gear', x: 84, y: 150, r: 32, label: 'A brass gear is missing' },
    { id: 'loaves', x: 150, y: 252, r: 34, label: 'One loaf vanished from the shelf' },
    { id: 'cake', x: 330, y: 246, r: 34, label: 'The cake lost its cherry' },
    { id: 'cat', x: 452, y: 300, r: 36, label: 'The flour cat changed colour' },
    { id: 'bunting', x: 252, y: 140, r: 30, label: 'A bunting flag changed colour' },
    { id: 'plant', x: 516, y: 356, r: 32, label: 'The plant pot lost its flower' },
    { id: 'chalk', x: 74, y: 344, r: 36, label: 'The chalkboard menu changed' },
  ],
  paint(ctx, altered) {
    const has = (id) => altered.has(id);
    fillRect(ctx, 0, 0, PANEL_W, PANEL_H, verticalGradient(ctx, '#f7e3c3', '#eecfa5', 0, 340));
    fillRect(ctx, 0, 340, PANEL_W, 100, '#a9744f');
    for (let i = 0; i < 8; i += 1) line(ctx, 0, 352 + i * 12, PANEL_W, 352 + i * 12, 'rgba(90,55,30,0.35)', 2);
    // Wallpaper dots.
    const rand = seededRandom(7);
    for (let i = 0; i < 90; i += 1) circle(ctx, rand() * PANEL_W, rand() * 330, 2.2, 'rgba(180,120,70,0.25)');

    // Hanging sign with a pretzel.
    line(ctx, 120, 0, 120, 34, '#5d4037', 3);
    line(ctx, 216, 0, 216, 34, '#5d4037', 3);
    roundedRect(ctx, 96, 34, 144, 58, 12, '#6d3423');
    roundedRect(ctx, 103, 41, 130, 44, 9, '#8a4a2e');
    if (!has('sign')) {
      ring(ctx, 136, 63, 13, '#e8a558', 7);
      ring(ctx, 158, 63, 13, '#e8a558', 7);
      circle(ctx, 132, 56, 2, '#fff3e0');
      circle(ctx, 162, 70, 2, '#fff3e0');
      label(ctx, 'BAKERY', 202, 64, 17, '#ffe9b8');
    } else {
      label(ctx, 'BAKERY', 168, 64, 20, '#ffe9b8');
    }

    // Wall clock: 4:00 in the original, 7:25 in the twin.
    clockFace(ctx, 452, 82, 38, has('clock') ? 7 : 4, has('clock') ? 25 : 0);
    circle(ctx, 452, 34, 5, '#8d6e63');

    // Bunting under the sign.
    const flags = ['#e05260', '#ffb74d', '#4db6ac', '#ba68c8', '#64b5f6'];
    if (has('bunting')) flags[5] = '#ffee58';
    bunting(ctx, 30, 92, 470, 116, 26, flags, 11);

    // Brass gears on the left wall.
    const gear = (x, y, r, color) => {
      for (let i = 0; i < 8; i += 1) {
        const a = (i * Math.PI) / 4;
        roundedRect(ctx, x + Math.cos(a) * r - 5, y + Math.sin(a) * r - 5, 10, 10, 2, color);
      }
      circle(ctx, x, y, r, color);
      circle(ctx, x, y, r * 0.45, '#f2ddba');
      circle(ctx, x, y, r * 0.2, '#8d6e63');
    };
    if (!has('gear')) gear(84, 150, 24, '#c9973f');
    gear(128, 186, 16, '#b07f2e');
    gear(56, 200, 13, '#d9ab55');

    // Shop window with striped awning.
    roundedRect(ctx, 196, 150, 208, 150, 8, '#5d4037');
    fillRect(ctx, 206, 160, 188, 130, '#bfe3ea');
    const glass = ctx.createLinearGradient(206, 160, 394, 290);
    glass.addColorStop(0, 'rgba(255,255,255,0.55)');
    glass.addColorStop(0.45, 'rgba(255,255,255,0.05)');
    glass.addColorStop(1, 'rgba(255,255,255,0.3)');
    fillRect(ctx, 206, 160, 188, 130, glass);
    line(ctx, 300, 160, 300, 290, '#5d4037', 5);
    // Awning.
    for (let i = 0; i < 8; i += 1) {
      const stripe = i % 2 === 0 ? (has('awning') ? '#4db6ac' : '#e05260') : '#fff3e0';
      polygon(ctx, [[192 + i * 27, 150], [219 + i * 27, 150], [225 + i * 27, 118], [198 + i * 27, 118]], stripe);
      circle(ctx, 205 + i * 27, 150, 13, stripe);
    }
    // Shelves inside the window: jars and a cake stand.
    fillRect(ctx, 214, 214, 80, 6, '#8d6e63');
    const jarColors = ['#ef9a9a', '#a5d6a7', '#90caf9'];
    jarColors.forEach((color, i) => {
      roundedRect(ctx, 222 + i * 26, 188, 20, 26, 4, color);
      fillRect(ctx, 222 + i * 26, 184, 20, 6, '#5d4037');
    });
    // Cake with (or without) its cherry.
    ellipse(ctx, 330, 272, 40, 7, '#eceff1');
    fillRect(ctx, 324, 272, 12, 14, '#b0bec5');
    roundedRect(ctx, 296, 238, 68, 34, 6, '#f8bbd0');
    roundedRect(ctx, 306, 218, 48, 24, 6, '#fff3e0');
    for (let i = 0; i < 5; i += 1) circle(ctx, 306 + i * 12, 240, 5, '#f48fb1');
    if (!has('cake')) {
      circle(ctx, 330, 210, 9, '#c62828');
      curve(ctx, 330, 202, 338, 192, 346, 194, '#33691e', 2.4);
      circle(ctx, 326, 206, 3, '#ff8a80');
    }
    label(ctx, 'OPEN', 248, 262, 16, '#6d3423');

    // Bread shelf on the left.
    fillRect(ctx, 84, 276, 132, 8, '#8d6e63');
    line(ctx, 96, 284, 96, 300, '#5d4037', 4);
    line(ctx, 204, 284, 204, 300, '#5d4037', 4);
    const loaf = (x, y, s, color) => {
      ellipse(ctx, x, y, 26 * s, 15 * s, color);
      for (const dx of [-12, 0, 12]) line(ctx, x + dx * s - 4, y - 9 * s, x + dx * s + 4, y - 3 * s, 'rgba(120,70,30,0.7)', 2.4);
    };
    loaf(116, 260, 1, '#d99a4e');
    if (!has('loaves')) loaf(158, 260, 1, '#c9853c');
    loaf(198, 262, 0.85, '#e5aa5e');
    loaf(136, 240, 0.8, '#e5aa5e');
    loaf(178, 240, 0.8, '#d99a4e');
    // Croissants on a plate below.
    ellipse(ctx, 150, 322, 44, 8, '#eceff1');
    for (const dx of [-26, 0, 26]) {
      ctx.beginPath();
      ctx.arc(150 + dx, 316, 13, Math.PI * 0.15, Math.PI * 0.85);
      ctx.strokeStyle = '#c9853c';
      ctx.lineWidth = 9;
      ctx.stroke();
    }

    // Counter with till and bell.
    roundedRect(ctx, 236, 316, 210, 74, 8, '#7a4a2e');
    fillRect(ctx, 228, 308, 226, 14, '#a9744f');
    for (let i = 0; i < 4; i += 1) roundedRect(ctx, 252 + i * 48, 332, 36, 44, 5, '#8a5a38');
    roundedRect(ctx, 258, 262, 52, 46, 6, '#37474f');
    roundedRect(ctx, 266, 270, 36, 16, 3, '#c8e6c9');
    label(ctx, '$ 12', 284, 279, 13, '#2e7d32');
    for (let r = 0; r < 2; r += 1) for (let c = 0; c < 4; c += 1) circle(ctx, 268 + c * 11, 294 + r * 9, 3.4, '#eceff1');
    ellipse(ctx, 402, 304, 14, 8, '#ffd54d');
    circle(ctx, 402, 295, 4, '#c9973f');

    // Flour sacks and the cat asleep on them.
    ellipse(ctx, 452, 344, 52, 30, '#e8dcc4');
    ellipse(ctx, 492, 358, 42, 26, '#dccdaa');
    label(ctx, 'FLOUR', 452, 348, 14, '#8d6e63');
    sittingCat(ctx, 452, 322, 44, has('cat') ? '#ef8f4c' : '#8d8fa8');

    // Chalkboard menu.
    roundedRect(ctx, 34, 306, 80, 96, 6, '#5d4037');
    fillRect(ctx, 41, 313, 66, 82, '#2f3e46');
    label(ctx, 'MENU', 74, 328, 14, '#fff8e1');
    line(ctx, 52, 338, 96, 338, 'rgba(255,248,225,0.7)', 2);
    const menuLines = has('chalk') ? ['soup', 'pie', 'tea'] : ['sourdough', 'pretzel', 'cake'];
    menuLines.forEach((item, i) => label(ctx, item, 74, 352 + i * 16, 11.5, '#e0f2f1', 600));

    // Plant pot by the counter.
    polygon(ctx, [[496, 372], [536, 372], [528, 406], [504, 406]], '#b8573f');
    fillRect(ctx, 493, 362, 46, 12, '#c96a4a');
    for (const [dx, dy, rot] of [[-14, -26, -0.6], [0, -36, 0], [14, -26, 0.6], [-7, -18, -0.3], [8, -18, 0.3]]) {
      ellipse(ctx, 516 + dx, 362 + dy, 7, 17, '#43a047', rot);
    }
    if (!has('plant')) {
      for (let i = 0; i < 5; i += 1) {
        const a = (i * Math.PI * 2) / 5;
        circle(ctx, 516 + Math.cos(a) * 8, 318 + Math.sin(a) * 8, 6.5, '#f48fb1');
      }
      circle(ctx, 516, 318, 5, '#ffd54d');
    }
    // Hanging lamp.
    line(ctx, 520, 0, 520, 44, '#5d4037', 3);
    triangle(ctx, 496, 70, 544, 70, 520, 42, '#37474f');
    circle(ctx, 520, 74, 9, '#ffe082');
  },
};
