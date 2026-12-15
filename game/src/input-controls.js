// Mouse and keyboard input: clicking either panel, the keyboard ring,
// and the magnifier lens that zooms whichever picture is under it.

import { PANEL_W, PANEL_H } from './drawing-tools.js';

const LENS_SIZE = 180;
const LENS_ZOOM = 2.1;

export class InputControls {
  /**
   * callbacks: onGuess(panel, x, y), onHint(), onPause(), onToggleZoom(),
   * onAnyKey() — main.js decides what they mean in each game phase.
   */
  constructor({ wraps, canvases, overlays, lens, lensCanvas, renderer, callbacks }) {
    this.wraps = wraps;
    this.canvases = canvases;
    this.overlays = overlays;
    this.lens = lens;
    this.lensCtx = lensCanvas.getContext('2d');
    this.renderer = renderer;
    this.callbacks = callbacks;
    this.zoomOn = false;
    this.keyboard = { panel: 0, x: PANEL_W / 2, y: PANEL_H / 2, active: false };
    this.bindMouse();
    this.bindKeyboard();
  }

  panelPoint(event, wrap) {
    const rect = wrap.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * PANEL_W,
      y: ((event.clientY - rect.top) / rect.height) * PANEL_H,
    };
  }

  bindMouse() {
    this.wraps.forEach((wrap, panel) => {
      wrap.addEventListener('click', (event) => {
        const { x, y } = this.panelPoint(event, wrap);
        this.keyboard.panel = panel;
        this.keyboard.x = x;
        this.keyboard.y = y;
        this.callbacks.onGuess(panel, x, y);
      });
      wrap.addEventListener('mousemove', (event) => {
        if (this.zoomOn) this.moveLens(panel, event);
      });
      wrap.addEventListener('mouseleave', () => {
        this.lens.hidden = true;
      });
    });
  }

  setZoom(on) {
    this.zoomOn = on;
    if (!on) this.lens.hidden = true;
  }

  /** Draw the zoomed crop of the panel (picture + markers) into the lens. */
  moveLens(panel, event) {
    const wrap = this.wraps[panel];
    const { x, y } = this.panelPoint(event, wrap);
    const stage = wrap.closest('#stage').getBoundingClientRect();
    const wrapRect = wrap.getBoundingClientRect();
    this.lens.hidden = false;
    this.lens.style.left = `${wrapRect.left - stage.left + (x / PANEL_W) * wrapRect.width - LENS_SIZE / 2}px`;
    this.lens.style.top = `${wrapRect.top - stage.top + (y / PANEL_H) * wrapRect.height - LENS_SIZE / 2}px`;
    const view = LENS_SIZE / LENS_ZOOM;
    const ctx = this.lensCtx;
    ctx.fillStyle = '#10102a';
    ctx.fillRect(0, 0, LENS_SIZE, LENS_SIZE);
    for (const source of [this.canvases[panel], this.overlays[panel]]) {
      ctx.drawImage(source, x - view / 2, y - view / 2, view, view, 0, 0, LENS_SIZE, LENS_SIZE);
    }
  }

  bindKeyboard() {
    window.addEventListener('keydown', (event) => {
      const key = event.key.toLowerCase();
      const step = event.shiftKey ? 34 : 14;
      const moves = {
        arrowleft: [-step, 0], a: [-step, 0],
        arrowright: [step, 0], d: [step, 0],
        arrowup: [0, -step], w: [0, -step],
        arrowdown: [0, step], s: [0, step],
      };
      if (moves[key]) {
        event.preventDefault();
        this.keyboard.active = true;
        this.keyboard.x = clamp(this.keyboard.x + moves[key][0], 8, PANEL_W - 8);
        this.keyboard.y = clamp(this.keyboard.y + moves[key][1], 8, PANEL_H - 8);
        this.syncKeyboardRing();
        this.callbacks.onAnyKey();
      } else if (key === 'tab') {
        event.preventDefault();
        this.keyboard.active = true;
        this.keyboard.panel = 1 - this.keyboard.panel;
        this.syncKeyboardRing();
        this.callbacks.onAnyKey();
      } else if (key === 'enter' || key === ' ') {
        if (event.target.tagName === 'BUTTON') return; // let buttons work
        event.preventDefault();
        this.keyboard.active = true;
        this.syncKeyboardRing();
        this.callbacks.onGuess(this.keyboard.panel, this.keyboard.x, this.keyboard.y);
      } else if (key === 'h') {
        this.callbacks.onHint();
      } else if (key === 'p' || key === 'escape') {
        this.callbacks.onPause();
      } else if (key === 'z') {
        this.callbacks.onToggleZoom();
      } else if (key >= '1' && key <= '6') {
        this.callbacks.onPickScene(Number(key) - 1);
      }
    });
  }

  syncKeyboardRing() {
    this.renderer.keyboardRing = this.keyboard.active
      ? { panel: this.keyboard.panel, x: this.keyboard.x, y: this.keyboard.y }
      : null;
  }

  hideKeyboardRing() {
    this.keyboard.active = false;
    this.syncKeyboardRing();
  }
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}
