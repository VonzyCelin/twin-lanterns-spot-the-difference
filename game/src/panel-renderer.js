// Painting the two panels and everything drawn over them: found rings,
// hint pulses, wrong-click crosses, the keyboard ring and floating points.

import { PANEL_W, PANEL_H } from './drawing-tools.js';

export class PanelRenderer {
  constructor(leftCanvas, rightCanvas, leftOverlay, rightOverlay) {
    this.left = leftCanvas.getContext('2d');
    this.right = rightCanvas.getContext('2d');
    this.overlays = [leftOverlay.getContext('2d'), rightOverlay.getContext('2d')];
    this.scene = null;
    this.effects = []; // { kind, x, y, startedAt, text? }
    this.hintTarget = null;
    this.hintStartedAt = 0;
    this.keyboardRing = null; // { panel, x, y }
  }

  /** Paint a scene: original on the left, altered twin on the right. */
  paintScene(scene) {
    this.scene = scene;
    this.effects = [];
    this.hintTarget = null;
    const altered = new Set(scene.differences.map((d) => d.id));
    scene.paint(this.left, new Set());
    scene.paint(this.right, altered);
  }

  addEffect(kind, x, y, text = null) {
    this.effects.push({ kind, x, y, text, startedAt: performance.now() });
  }

  showHint(difference) {
    this.hintTarget = difference;
    this.hintStartedAt = performance.now();
  }

  clearHint() {
    this.hintTarget = null;
  }

  /**
   * Redraw both overlays for this animation frame. Found differences get
   * a glowing ring and tick on BOTH pictures, so progress is unmistakable
   * at a glance — including in a screenshot.
   */
  drawOverlays(state, now = performance.now()) {
    for (let panel = 0; panel < 2; panel += 1) {
      const ctx = this.overlays[panel];
      ctx.clearRect(0, 0, PANEL_W, PANEL_H);
      if (!this.scene) continue;

      for (const difference of this.scene.differences) {
        if (!state.foundIds.has(difference.id)) continue;
        this.drawFoundRing(ctx, difference, now);
      }

      if (this.hintTarget && !state.foundIds.has(this.hintTarget.id)) {
        this.drawHintPulse(ctx, this.hintTarget, now);
      }

      for (const effect of this.effects) {
        if (effect.panel !== undefined && effect.panel !== panel) continue;
        this.drawEffect(ctx, effect, now);
      }

      if (this.keyboardRing && this.keyboardRing.panel === panel) {
        this.drawKeyboardRing(ctx, this.keyboardRing, now);
      }
    }
    this.effects = this.effects.filter((e) => now - e.startedAt < 1400);
    if (this.hintTarget && now - this.hintStartedAt > 5200) this.hintTarget = null;
  }

  drawFoundRing(ctx, difference, now) {
    const pulse = 1 + Math.sin(now / 320 + difference.x) * 0.05;
    const r = (difference.r - 2) * pulse;
    ctx.beginPath();
    ctx.arc(difference.x, difference.y, r + 5, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,183,77,0.45)';
    ctx.lineWidth = 9;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(difference.x, difference.y, r, 0, Math.PI * 2);
    ctx.strokeStyle = '#ffb74d';
    ctx.lineWidth = 4.5;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(difference.x, difference.y, r, 0, Math.PI * 2);
    ctx.strokeStyle = '#fff3e0';
    ctx.lineWidth = 1.8;
    ctx.stroke();
    // Tick badge at the ring's top-right.
    const bx = difference.x + r * 0.72;
    const by = difference.y - r * 0.72;
    ctx.beginPath();
    ctx.arc(bx, by, 11, 0, Math.PI * 2);
    ctx.fillStyle = '#43a047';
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.4;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(bx - 5, by);
    ctx.lineTo(bx - 1.5, by + 4.5);
    ctx.lineTo(bx + 5.5, by - 4.5);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.stroke();
  }

  drawHintPulse(ctx, difference, now) {
    const phase = ((now - this.hintStartedAt) % 1100) / 1100;
    for (const offset of [0, 0.5]) {
      const p = (phase + offset) % 1;
      ctx.beginPath();
      ctx.arc(difference.x, difference.y, 14 + p * (difference.r + 26), 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(79,195,247,${0.85 * (1 - p)})`;
      ctx.lineWidth = 4;
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(difference.x, difference.y, difference.r, 0, Math.PI * 2);
    ctx.setLineDash([7, 6]);
    ctx.strokeStyle = '#4fc3f7';
    ctx.lineWidth = 3.4;
    ctx.stroke();
    ctx.setLineDash([]);
  }

  drawEffect(ctx, effect, now) {
    const age = (now - effect.startedAt) / 1000;
    if (effect.kind === 'wrong') {
      const alpha = Math.max(0, 1 - age / 0.9);
      const s = 15;
      ctx.strokeStyle = `rgba(229,57,53,${alpha})`;
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(effect.x - s, effect.y - s);
      ctx.lineTo(effect.x + s, effect.y + s);
      ctx.moveTo(effect.x + s, effect.y - s);
      ctx.lineTo(effect.x - s, effect.y + s);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(effect.x, effect.y, 24 + age * 22, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(229,57,53,${alpha * 0.6})`;
      ctx.lineWidth = 3;
      ctx.stroke();
    } else if (effect.kind === 'burst') {
      // Sparkle burst on a find.
      for (let i = 0; i < 12; i += 1) {
        const angle = (i / 12) * Math.PI * 2;
        const distance = 12 + age * 74;
        const x = effect.x + Math.cos(angle) * distance;
        const y = effect.y + Math.sin(angle) * distance - age * 16;
        ctx.beginPath();
        ctx.arc(x, y, Math.max(0.5, 4.4 - age * 4), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,213,79,${Math.max(0, 1 - age / 0.85)})`;
        ctx.fill();
      }
    } else if (effect.kind === 'points' && effect.text) {
      const rise = age * 46;
      ctx.font = '800 25px "Trebuchet MS", Verdana, sans-serif';
      ctx.textAlign = 'center';
      ctx.globalAlpha = Math.max(0, 1 - age / 1.25);
      ctx.fillStyle = 'rgba(20,10,40,0.75)';
      ctx.fillText(effect.text, effect.x + 2, effect.y - 30 - rise + 2);
      ctx.fillStyle = '#ffe082';
      ctx.fillText(effect.text, effect.x, effect.y - 30 - rise);
      ctx.globalAlpha = 1;
    }
  }

  drawKeyboardRing(ctx, ringState, now) {
    const { x, y } = ringState;
    const pulse = 1 + Math.sin(now / 200) * 0.08;
    ctx.beginPath();
    ctx.arc(x, y, 24 * pulse, 0, Math.PI * 2);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, y, 24 * pulse, 0, Math.PI * 2);
    ctx.strokeStyle = '#e05260';
    ctx.lineWidth = 2.6;
    ctx.setLineDash([8, 6]);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.arc(x, y, 3.4, 0, Math.PI * 2);
    ctx.fillStyle = '#e05260';
    ctx.fill();
  }
}

/** Confetti cannon for clearing a scene, drawn over the whole stage. */
export class Confetti {
  constructor(canvas) {
    this.ctx = canvas.getContext('2d');
    this.canvas = canvas;
    this.pieces = [];
    this.until = 0;
  }

  burst(now = performance.now()) {
    const colors = ['#ffb74d', '#4fc3f7', '#e05260', '#aed581', '#ba68c8', '#ffd54d'];
    for (let i = 0; i < 170; i += 1) {
      this.pieces.push({
        x: this.canvas.width / 2 + (Math.random() - 0.5) * 700,
        y: -30 - Math.random() * 190,
        vx: (Math.random() - 0.5) * 130,
        vy: 150 + Math.random() * 210,
        size: 6 + Math.random() * 8,
        rotation: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 9,
        color: colors[i % colors.length],
      });
    }
    this.until = now + 3400;
    this.lastAt = now;
  }

  get active() {
    return this.pieces.length > 0;
  }

  draw(now = performance.now()) {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    if (!this.pieces.length) return;
    const dt = Math.min(0.05, (now - (this.lastAt ?? now)) / 1000);
    this.lastAt = now;
    for (const piece of this.pieces) {
      piece.x += piece.vx * dt;
      piece.y += piece.vy * dt;
      piece.vy += 190 * dt;
      piece.rotation += piece.spin * dt;
      ctx.save();
      ctx.translate(piece.x, piece.y);
      ctx.rotate(piece.rotation);
      ctx.fillStyle = piece.color;
      ctx.fillRect(-piece.size / 2, -piece.size / 4, piece.size, piece.size / 2);
      ctx.restore();
    }
    this.pieces = this.pieces.filter((p) => p.y < this.canvas.height + 40);
    if (now > this.until) this.pieces = [];
  }
}
