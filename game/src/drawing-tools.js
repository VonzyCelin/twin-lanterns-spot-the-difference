// Shared canvas paint kit for every Twin Lanterns scene.
// Scenes are painted fresh each frame from code — no image files — so the
// "twin" panel is the same painting with a handful of details changed.

export const PANEL_W = 560;
export const PANEL_H = 440;

/** Deterministic pseudo-random generator so both panels match exactly. */
export function seededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function verticalGradient(ctx, top, bottom, y0 = 0, y1 = PANEL_H) {
  const grad = ctx.createLinearGradient(0, y0, 0, y1);
  grad.addColorStop(0, top);
  grad.addColorStop(1, bottom);
  return grad;
}

export function fillRect(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

export function roundedRect(ctx, x, y, w, h, r, color) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = color;
  ctx.fill();
}

export function circle(ctx, x, y, r, color) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

export function ring(ctx, x, y, r, color, width = 3) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}

export function ellipse(ctx, x, y, rx, ry, color, rotation = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

export function triangle(ctx, x1, y1, x2, y2, x3, y3, color) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineTo(x3, y3);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

export function polygon(ctx, points, color) {
  ctx.beginPath();
  points.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, color, width = 2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function curve(ctx, x1, y1, cx, cy, x2, y2, color, width = 2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo(cx, cy, x2, y2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

/** A five-point star centred on (x, y). */
export function star(ctx, x, y, r, color, rotation = -Math.PI / 2) {
  ctx.beginPath();
  for (let i = 0; i < 10; i += 1) {
    const radius = i % 2 === 0 ? r : r * 0.45;
    const angle = rotation + (i * Math.PI) / 5;
    const px = x + Math.cos(angle) * radius;
    const py = y + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

/** A glowing paper lantern with ribs and a tassel. */
export function lantern(ctx, x, y, r, body, glow = true) {
  if (glow) {
    const halo = ctx.createRadialGradient(x, y, r * 0.2, x, y, r * 2.6);
    halo.addColorStop(0, 'rgba(255,205,110,0.55)');
    halo.addColorStop(1, 'rgba(255,205,110,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(x - r * 2.6, y - r * 2.6, r * 5.2, r * 5.2);
  }
  ellipse(ctx, x, y, r, r * 1.12, body);
  ctx.strokeStyle = 'rgba(90,40,10,0.45)';
  ctx.lineWidth = 1.4;
  for (const f of [-0.62, -0.3, 0, 0.3, 0.62]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(2, r * Math.sqrt(1 - f * f) * 0.98), r * 1.12, 0, 0, Math.PI * 2);
    ctx.save();
    ctx.translate(x * (1 - 1) + f * r * 0.55, 0);
    ctx.stroke();
    ctx.restore();
  }
  roundedRect(ctx, x - r * 0.42, y - r * 1.28, r * 0.84, r * 0.24, 2, '#5c2a0c');
  roundedRect(ctx, x - r * 0.42, y + r * 1.04, r * 0.84, r * 0.24, 2, '#5c2a0c');
  line(ctx, x, y + r * 1.28, x, y + r * 1.75, '#d84315', 2.4);
  circle(ctx, x, y + r * 1.82, r * 0.16, '#ffd54d');
}

/** Scattered deterministic stars in a sky band. */
export function starField(ctx, seed, count, yMax, color = '#fff8e1') {
  const rand = seededRandom(seed);
  for (let i = 0; i < count; i += 1) {
    const x = rand() * PANEL_W;
    const y = rand() * yMax;
    const r = 0.8 + rand() * 1.7;
    ctx.globalAlpha = 0.35 + rand() * 0.65;
    circle(ctx, x, y, r, color);
  }
  ctx.globalAlpha = 1;
}

/** A puffy cartoon cloud made of overlapping circles. */
export function cloud(ctx, x, y, scale, color) {
  ellipse(ctx, x, y, 34 * scale, 15 * scale, color);
  circle(ctx, x - 22 * scale, y + 3 * scale, 15 * scale, color);
  circle(ctx, x + 4 * scale, y - 9 * scale, 19 * scale, color);
  circle(ctx, x + 26 * scale, y + 3 * scale, 14 * scale, color);
}

/** A simple leafy tree: trunk, layered canopy, optional fruit dots. */
export function tree(ctx, x, groundY, h, canopy, trunk = '#5d4037', fruit = null) {
  fillRect(ctx, x - h * 0.045, groundY - h * 0.42, h * 0.09, h * 0.42, trunk);
  line(ctx, x, groundY - h * 0.34, x - h * 0.2, groundY - h * 0.55, trunk, h * 0.05);
  line(ctx, x, groundY - h * 0.38, x + h * 0.22, groundY - h * 0.6, trunk, h * 0.05);
  circle(ctx, x, groundY - h * 0.72, h * 0.3, canopy);
  circle(ctx, x - h * 0.24, groundY - h * 0.58, h * 0.21, canopy);
  circle(ctx, x + h * 0.25, groundY - h * 0.6, h * 0.22, canopy);
  circle(ctx, x - h * 0.08, groundY - h * 0.86, h * 0.19, canopy);
  if (fruit) {
    const rand = seededRandom(Math.round(x * 7 + h));
    for (let i = 0; i < 9; i += 1) {
      circle(ctx, x + (rand() - 0.5) * h * 0.52, groundY - h * (0.52 + rand() * 0.42), h * 0.035, fruit);
    }
  }
}

/** A lit window with frame and cross bars. */
export function windowPane(ctx, x, y, w, h, lit, frame = '#3e2723') {
  roundedRect(ctx, x - 2, y - 2, w + 4, h + 4, 3, frame);
  fillRect(ctx, x, y, w, h, lit ? '#ffe082' : '#26324d');
  if (lit) {
    const grad = ctx.createLinearGradient(x, y, x, y + h);
    grad.addColorStop(0, 'rgba(255,255,255,0.5)');
    grad.addColorStop(0.5, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(x, y, w, h);
  }
  line(ctx, x + w / 2, y, x + w / 2, y + h, frame, 2);
  line(ctx, x, y + h / 2, x + w, y + h / 2, frame, 2);
}

/** Bunting: a sagging string of triangle flags between two points. */
export function bunting(ctx, x1, y1, x2, y2, sag, colors, flagCount = 9) {
  curve(ctx, x1, y1, (x1 + x2) / 2, Math.max(y1, y2) + sag * 2, x2, y2, 'rgba(20,12,40,0.8)', 2);
  for (let i = 0; i < flagCount; i += 1) {
    const t0 = (i + 0.12) / flagCount;
    const t1 = (i + 0.88) / flagCount;
    const point = (t) => {
      const mt = 1 - t;
      return [
        mt * mt * x1 + 2 * mt * t * ((x1 + x2) / 2) + t * t * x2,
        mt * mt * y1 + 2 * mt * t * (Math.max(y1, y2) + sag * 2) + t * t * y2,
      ];
    };
    const [ax, ay] = point(t0);
    const [bx, by] = point(t1);
    triangle(ctx, ax, ay, bx, by, (ax + bx) / 2, Math.max(ay, by) + 17, colors[i % colors.length]);
  }
}

/** A round clock face with hands at the given hour/minute. */
export function clockFace(ctx, x, y, r, hour, minute, face = '#fff8e1', rim = '#37474f') {
  circle(ctx, x, y, r, rim);
  circle(ctx, x, y, r * 0.86, face);
  for (let i = 0; i < 12; i += 1) {
    const a = (i * Math.PI) / 6;
    circle(ctx, x + Math.sin(a) * r * 0.7, y - Math.cos(a) * r * 0.7, r * 0.05, rim);
  }
  const hourAngle = ((hour % 12) + minute / 60) * (Math.PI / 6);
  const minuteAngle = minute * (Math.PI / 30);
  line(ctx, x, y, x + Math.sin(hourAngle) * r * 0.48, y - Math.cos(hourAngle) * r * 0.48, '#263238', r * 0.11);
  line(ctx, x, y, x + Math.sin(minuteAngle) * r * 0.7, y - Math.cos(minuteAngle) * r * 0.7, '#263238', r * 0.07);
  circle(ctx, x, y, r * 0.09, '#c62828');
}

/** A cat silhouette sitting, tail curled. Colour is up to the scene. */
export function sittingCat(ctx, x, y, s, color, eyeColor = '#ffd54d') {
  ellipse(ctx, x, y - s * 0.34, s * 0.34, s * 0.42, color); // body
  circle(ctx, x, y - s * 0.88, s * 0.3, color); // head
  triangle(ctx, x - s * 0.28, y - s * 1.02, x - s * 0.3, y - s * 1.34, x - s * 0.05, y - s * 1.12, color);
  triangle(ctx, x + s * 0.28, y - s * 1.02, x + s * 0.3, y - s * 1.34, x + s * 0.05, y - s * 1.12, color);
  curve(ctx, x + s * 0.3, y - s * 0.08, x + s * 0.78, y - s * 0.02, x + s * 0.72, y - s * 0.5, color, s * 0.13);
  ellipse(ctx, x - s * 0.16, y - s * 0.05, s * 0.17, s * 0.08, color);
  ellipse(ctx, x + s * 0.16, y - s * 0.05, s * 0.17, s * 0.08, color);
  circle(ctx, x - s * 0.11, y - s * 0.9, s * 0.045, eyeColor);
  circle(ctx, x + s * 0.11, y - s * 0.9, s * 0.045, eyeColor);
}

/** A bird in flight: body, wing, beak, tail. dir = 1 faces right. */
export function bird(ctx, x, y, s, body, wing, dir = 1) {
  ellipse(ctx, x, y, s * 0.55, s * 0.36, body, dir * -0.15);
  circle(ctx, x + dir * s * 0.5, y - s * 0.28, s * 0.3, body);
  triangle(ctx, x + dir * s * 0.74, y - s * 0.3, x + dir * s * 1.05, y - s * 0.18, x + dir * s * 0.72, y - s * 0.08, '#ffb300');
  polygon(ctx, [[x - dir * s * 0.45, y], [x - dir * s * 0.95, y - s * 0.28], [x - dir * s * 0.9, y + s * 0.18]], wing);
  ellipse(ctx, x - dir * s * 0.05, y - s * 0.18, s * 0.4, s * 0.2, wing, dir * -0.5);
  circle(ctx, x + dir * s * 0.58, y - s * 0.34, s * 0.06, '#10202e');
}

/** Text with a soft shadow, centred. */
export function label(ctx, text, x, y, size, color, weight = 800) {
  ctx.font = `${weight} ${size}px "Trebuchet MS", Verdana, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(10,6,30,0.55)';
  ctx.fillText(text, x + 1.5, y + 1.5);
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
}
