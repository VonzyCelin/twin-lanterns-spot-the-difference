// Title, scene-select, pause and results screens, shown in the overlay
// card. Each function fills the card and wires its buttons to callbacks
// supplied by main.js — this file owns layout, not game flow.

import { SCENES, TOTAL_DIFFERENCES, difficultyLabel } from './scene-registry.js';
import { clearedCount } from './progress-store.js';
import { formatTime } from './game-state.js';

function starsHtml(count) {
  let html = '';
  for (let i = 1; i <= 3; i += 1) {
    html += i <= count ? '★' : '<span class="dim">★</span>';
  }
  return html;
}

export function showTitle(card, progress, { onPlay, onScenes }) {
  const cleared = clearedCount(progress, SCENES);
  card.innerHTML = `
    <h2>🏮 Twin Lanterns 🏮</h2>
    <p><b>Spot the difference</b> across six hand-painted scenes —
    a lantern harbour, a clockwork bakery, a moonlit greenhouse,
    a sky-tram station, an underwater library and an aurora observatory.</p>
    <div class="howto">
      <p>👀 Two pictures sit side by side. They look identical… <b>they are not.</b></p>
      <p>🖱️ Click a difference on <b>either</b> picture to ring it on both.</p>
      <p>⏱️ Beat the clock: wrong clicks cost <b>5 seconds</b>, hints cost <b>150 points</b>.</p>
      <p>🔥 Fast finds build a <b>streak multiplier</b> up to ×5. Press <b>Z</b> for the magnifier.</p>
      <p>⌨️ Fully keyboard-playable: arrows move the ring, Enter confirms, Tab swaps picture.</p>
    </div>
    <p class="score-line">${SCENES.length} scenes · ${TOTAL_DIFFERENCES} differences to hunt
    ${cleared ? ` · <b>${cleared}/${SCENES.length} cleared</b>` : ''}</p>
    <div class="buttons">
      <button class="primary" data-action="play">${cleared ? 'Keep hunting' : 'Start hunting'}</button>
      <button data-action="scenes">Choose a scene</button>
    </div>`;
  card.querySelector('[data-action="play"]').addEventListener('click', onPlay);
  card.querySelector('[data-action="scenes"]').addEventListener('click', onScenes);
}

export function showSceneSelect(card, progress, { onPick, onBack }) {
  card.innerHTML = `
    <h2>Choose a scene</h2>
    <p>Later scenes hide more differences, and sneakier ones.</p>
    <div class="scene-grid"></div>
    <div class="buttons"><button data-action="back">Back</button></div>`;
  const grid = card.querySelector('.scene-grid');
  SCENES.forEach((scene, index) => {
    const stars = progress.cleared[scene.id] ?? 0;
    const best = progress.bestScore[scene.id];
    const button = document.createElement('button');
    button.className = 'scene-card';
    button.innerHTML = `
      <canvas width="560" height="440"></canvas>
      <div class="meta">
        <b>${index + 1}. ${scene.name}</b>
        <span>${scene.differences.length} differences · ${difficultyLabel(index)} · ${formatTime(scene.timeLimit)}</span><br>
        <span>${stars ? `<span class="done">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)} cleared</span>` : 'Not cleared yet'}
        ${best ? ` · best ${best.toLocaleString()}` : ''}</span>
      </div>`;
    // Thumbnail: the scene's own original painting, shrunk by CSS.
    scene.paint(button.querySelector('canvas').getContext('2d'), new Set());
    button.addEventListener('click', () => onPick(index));
    grid.appendChild(button);
  });
  card.querySelector('[data-action="back"]').addEventListener('click', onBack);
}

export function showPause(card, state, { onResume, onRestart, onScenes }) {
  card.innerHTML = `
    <h2>Paused</h2>
    <p>${state.scene.name} — ${state.foundCount} of ${state.total} found,
    <b>${state.remaining} still hiding</b>, ${formatTime(state.timeLeft)} on the clock.</p>
    <div class="buttons">
      <button class="primary" data-action="resume">Keep hunting</button>
      <button data-action="restart">Restart scene</button>
      <button data-action="scenes">Scenes</button>
    </div>`;
  card.querySelector('[data-action="resume"]').addEventListener('click', onResume);
  card.querySelector('[data-action="restart"]').addEventListener('click', onRestart);
  card.querySelector('[data-action="scenes"]').addEventListener('click', onScenes);
}

export function showResults(card, state, progress, { onNext, onReplay, onScenes }) {
  const isLastScene = state.sceneIndex >= SCENES.length - 1;
  const cleared = clearedCount(progress, SCENES);
  if (state.won) {
    card.innerHTML = `
      <h2>Scene cleared! 🎉</h2>
      <div class="stars">${starsHtml(state.stars())}</div>
      <p>Every difference in <b>${state.scene.name}</b> found with
      ${formatTime(state.timeLeft)} to spare.</p>
      <p class="score-line">Score <b>${state.score.toLocaleString()}</b>
      · time bonus <b>+${state.timeBonus.toLocaleString()}</b>
      ${state.flawlessBonus ? `· flawless <b>+${state.flawlessBonus}</b>` : ''}
      · best streak <b>×${Math.min(1 + Math.floor(state.bestStreak / 2), 5)}</b></p>
      <p>${cleared}/${SCENES.length} scenes cleared${cleared === SCENES.length ? ' — the whole campaign! 🏆' : ''}</p>
      <div class="buttons">
        ${isLastScene ? '' : '<button class="primary" data-action="next">Next scene →</button>'}
        <button data-action="replay">Replay for stars</button>
        <button data-action="scenes">Scenes</button>
      </div>`;
  } else {
    card.innerHTML = `
      <h2>Out of time! ⏰</h2>
      <p><b>${state.remaining} difference${state.remaining === 1 ? '' : 's'}</b> in
      ${state.scene.name} stayed hidden:</p>
      <h3>${state.scene.differences.filter((d) => !state.foundIds.has(d.id)).map((d) => d.label).join(' · ')}</h3>
      <p class="score-line">Score <b>${state.score.toLocaleString()}</b> · found ${state.foundCount}/${state.total}</p>
      <div class="buttons">
        <button class="primary" data-action="replay">Try again</button>
        <button data-action="scenes">Scenes</button>
      </div>`;
  }
  const next = card.querySelector('[data-action="next"]');
  if (next) next.addEventListener('click', onNext);
  card.querySelector('[data-action="replay"]').addEventListener('click', onReplay);
  card.querySelector('[data-action="scenes"]').addEventListener('click', onScenes);
}
