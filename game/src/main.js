// Twin Lanterns — entry point. Wires the HUD, panels, input, sound and
// overlay screens together and runs the animation/countdown loop.
// Rules live in game-state.js; painting in the scenes-* files.

import { SCENES } from './scene-registry.js';
import { GameState, formatTime, WRONG_CLICK_SECONDS, HINT_COST } from './game-state.js';
import { PanelRenderer, Confetti } from './panel-renderer.js';
import { InputControls } from './input-controls.js';
import { loadProgress, recordResult, clearedCount } from './progress-store.js';
import { showTitle, showSceneSelect, showPause, showResults } from './overlay-screens.js';
import { SHOT_PLANS, stageShot } from './screenshot-staging.js';
import * as sound from './sound-effects.js';

const $ = (id) => document.getElementById(id);
const els = {
  sceneName: $('scene-name'),
  remain: $('remain-count'),
  remainStat: $('remain-stat'),
  found: $('found-count'),
  timer: $('timer'),
  timerStat: $('timer').closest('.stat'),
  score: $('score'),
  streak: $('streak'),
  pips: $('pips'),
  timebar: $('timebar'),
  message: $('message'),
  hintButton: $('btn-hint'),
  hintCount: $('hint-count'),
  zoomButton: $('btn-zoom'),
  pauseButton: $('btn-pause'),
  levelsButton: $('btn-levels'),
  soundButton: $('btn-sound'),
  overlay: $('overlay-screen'),
  card: $('overlay-card'),
  panels: [$('panel-left'), $('panel-right')],
};

const renderer = new PanelRenderer(
  $('canvas-left'), $('canvas-right'), $('overlay-left'), $('overlay-right'),
);
const confetti = new Confetti($('confetti'));
const progress = loadProgress();

let phase = 'title'; // title | playing | paused | results
let state = null;
let lastTickSecond = null;

const input = new InputControls({
  wraps: document.querySelectorAll('.canvas-wrap'),
  canvases: [$('canvas-left'), $('canvas-right')],
  overlays: [$('overlay-left'), $('overlay-right')],
  lens: $('lens'),
  lensCanvas: $('lens-canvas'),
  renderer,
  callbacks: {
    onGuess: (panel, x, y) => guess(panel, x, y),
    onHint: () => useHint(),
    onPause: () => togglePause(),
    onToggleZoom: () => toggleZoom(),
    onPickScene: (index) => { if (phase !== 'playing') startScene(index); },
    onAnyKey: () => {},
  },
});

/* ---------------- scene flow ---------------- */

function startScene(index) {
  const scene = SCENES[index];
  state = new GameState(scene, index);
  renderer.paintScene(scene);
  input.hideKeyboardRing();
  phase = 'playing';
  els.overlay.hidden = true;
  els.sceneName.textContent = `${index + 1}. ${scene.name} — ${scene.tagline}`;
  setMessage(`Find all ${state.total} differences. Click either picture!`);
  buildPips();
  updateHud();
}

function firstUnclearedScene() {
  const index = SCENES.findIndex((scene) => !progress.cleared[scene.id]);
  return index === -1 ? 0 : index;
}

function showOverlay() {
  els.overlay.hidden = false;
}

function openTitle() {
  phase = 'title';
  showOverlay();
  showTitle(els.card, progress, {
    onPlay: () => { sound.playClick(); startScene(firstUnclearedScene()); },
    onScenes: () => { sound.playClick(); openSceneSelect(); },
  });
}

function openSceneSelect() {
  phase = 'title';
  showOverlay();
  showSceneSelect(els.card, progress, {
    onPick: (index) => { sound.playClick(); startScene(index); },
    onBack: () => { sound.playClick(); openTitle(); },
  });
}

function togglePause() {
  if (phase === 'playing') {
    phase = 'paused';
    showOverlay();
    showPause(els.card, state, {
      onResume: () => { phase = 'playing'; els.overlay.hidden = true; },
      onRestart: () => startScene(state.sceneIndex),
      onScenes: () => openSceneSelect(),
    });
  } else if (phase === 'paused') {
    phase = 'playing';
    els.overlay.hidden = true;
  }
}

function finishScene() {
  phase = 'results';
  recordResult(progress, state.scene.id, state);
  if (state.won) {
    sound.playWin();
    confetti.burst();
    setMessage(`All ${state.total} differences found — scene cleared!`);
  } else {
    sound.playLose();
    setMessage(`Time! ${state.remaining} difference${state.remaining === 1 ? '' : 's'} stayed hidden.`);
  }
  updateHud();
  // Let the confetti and final rings breathe before the card appears.
  window.setTimeout(() => {
    if (phase !== 'results') return;
    showOverlay();
    showResults(els.card, state, progress, {
      onNext: () => startScene(Math.min(state.sceneIndex + 1, SCENES.length - 1)),
      onReplay: () => startScene(state.sceneIndex),
      onScenes: () => openSceneSelect(),
    });
  }, state.won ? 1500 : 700);
}

/* ---------------- gameplay actions ---------------- */

function guess(panel, x, y) {
  if (phase !== 'playing' || !state || state.finished) return;
  const result = state.guess(x, y);
  if (result.kind === 'found') {
    const d = result.difference;
    renderer.clearHint();
    renderer.addEffect('burst', d.x, d.y);
    renderer.addEffect('points', d.x, d.y, `+${result.points}`);
    sound.playFound(state.streak);
    setMessage(state.remaining === 0
      ? 'That was the last one!'
      : `${d.label}. ${state.remaining} to go!`);
    markPip(state.foundCount - 1);
  } else if (result.kind === 'already') {
    setMessage('Already ringed — keep hunting!');
    sound.playClick();
  } else {
    const effect = { kind: 'wrong', x, y, panel, startedAt: performance.now() };
    renderer.effects.push(effect);
    sound.playWrong();
    els.panels[panel].classList.remove('shake');
    void els.panels[panel].offsetWidth; // restart the shake animation
    els.panels[panel].classList.add('shake');
    setMessage(`Not a difference — minus ${WRONG_CLICK_SECONDS} seconds!`);
  }
  updateHud();
  if (state.finished) finishScene();
}

function useHint() {
  if (phase !== 'playing' || !state) return;
  const target = state.useHint();
  if (!target) {
    setMessage(state.hintsLeft <= 0 ? 'No hints left in this scene!' : 'Nothing left to hint at!');
    return;
  }
  renderer.showHint(target);
  sound.playHint();
  setMessage(`Hint (−${HINT_COST} pts): look where the blue rings pulse…`);
  updateHud();
}

function toggleZoom() {
  const on = !input.zoomOn;
  input.setZoom(on);
  els.zoomButton.setAttribute('aria-pressed', String(on));
  els.zoomButton.textContent = on ? 'Magnifier on' : 'Magnifier';
  if (phase === 'playing') {
    setMessage(on ? 'Magnifier on — hover either picture to zoom in.' : 'Magnifier off.');
  }
}

/* ---------------- HUD ---------------- */

function setMessage(text) {
  els.message.textContent = text;
}

function buildPips() {
  els.pips.innerHTML = '';
  for (let i = 0; i < state.total; i += 1) {
    const pip = document.createElement('span');
    pip.className = 'pip';
    pip.textContent = i + 1;
    els.pips.appendChild(pip);
  }
}

function markPip(index) {
  const pip = els.pips.children[index];
  if (pip) {
    pip.classList.add('found');
    pip.textContent = '✓';
  }
}

function refreshPips() {
  [...els.pips.children].forEach((pip, i) => {
    const found = i < state.foundCount;
    pip.classList.toggle('found', found);
    pip.textContent = found ? '✓' : String(i + 1);
  });
}

function updateHud() {
  if (!state) return;
  els.remain.textContent = state.remaining;
  els.found.textContent = `${state.foundCount} / ${state.total}`;
  els.timer.textContent = formatTime(state.timeLeft);
  els.score.textContent = state.score.toLocaleString();
  els.streak.textContent = `×${state.multiplier}${state.streak >= 3 ? ' 🔥' : ''}`;
  els.hintCount.textContent = `(${state.hintsLeft})`;
  els.hintButton.disabled = state.hintsLeft <= 0 || state.finished;
  const fraction = Math.max(0, state.timeLeft / state.scene.timeLimit);
  els.timebar.style.width = `${fraction * 100}%`;
  els.timebar.classList.toggle('low', fraction < 0.18);
  els.timerStat.classList.toggle('danger', state.timeLeft <= 15 && !state.finished);
}

/* ---------------- buttons ---------------- */

els.hintButton.addEventListener('click', useHint);
els.zoomButton.addEventListener('click', () => { sound.playClick(); toggleZoom(); });
els.pauseButton.addEventListener('click', () => { sound.playClick(); togglePause(); });
els.levelsButton.addEventListener('click', () => { sound.playClick(); openSceneSelect(); });
els.soundButton.addEventListener('click', () => {
  const muted = !sound.isMuted();
  sound.setMuted(muted);
  els.soundButton.textContent = muted ? 'Sound off' : 'Sound on';
  els.soundButton.setAttribute('aria-pressed', String(!muted));
  if (!muted) sound.playClick();
});

/* ---------------- main loop ---------------- */

let previousFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - previousFrame) / 1000);
  previousFrame = now;
  if (phase === 'playing' && state && !state.finished) {
    const ranOut = state.tick(dt);
    const wholeSecond = Math.ceil(state.timeLeft);
    if (wholeSecond !== lastTickSecond) {
      lastTickSecond = wholeSecond;
      if (wholeSecond <= 10 && wholeSecond > 0) sound.playTick();
      updateHud();
    }
    if (ranOut) finishScene();
  }
  if (state) renderer.drawOverlays(state, now);
  if (confetti.active) confetti.draw(now);
  requestAnimationFrame(frame);
}

/* ---------------- boot (and screenshot staging) ---------------- */

const shotName = new URLSearchParams(window.location.search).get('shot');
if (shotName && SHOT_PLANS[shotName]) {
  const plan = SHOT_PLANS[shotName];
  startScene(plan.sceneIndex);
  stageShot(plan, state, renderer);
  refreshPips();
  updateHud();
  if (plan.hint) {
    setMessage('Hint: look where the blue rings pulse — 7 differences remain!');
  } else if (plan.screen !== 'scenes') {
    setMessage(`${state.foundCount} ringed, ${state.remaining} still hiding. Click either picture!`);
  }
  if (plan.screen === 'scenes') {
    // Pretend the first scenes are cleared so stars show on the cards.
    progress.cleared[SCENES[0].id] = 3;
    progress.cleared[SCENES[1].id] = 2;
    progress.bestScore[SCENES[0].id] = 2840;
    progress.bestScore[SCENES[1].id] = 2310;
    openSceneSelect();
  }
  phase = plan.screen === 'scenes' ? 'title' : 'paused'; // freeze the clock for the shot
  if (plan.screen !== 'scenes') els.overlay.hidden = true;
} else {
  startScene(firstUnclearedScene());
  openTitle();
}
requestAnimationFrame(frame);
