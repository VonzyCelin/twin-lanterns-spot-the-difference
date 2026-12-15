// Campaign progress: which scenes are cleared, stars and best scores.
// Kept in localStorage when available; the game plays fine without it.

const STORAGE_KEY = 'twin-lanterns-progress-v1';

export function loadProgress() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // Storage may be unavailable (private mode, file://) — play on.
  }
  return { cleared: {}, bestScore: {}, totalScore: 0 };
}

export function saveProgress(progress) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Non-fatal: progress simply will not persist.
  }
}

/** Record a finished scene; returns true if it was a new best score. */
export function recordResult(progress, sceneId, state) {
  const previousBest = progress.bestScore[sceneId] ?? 0;
  const isBest = state.score > previousBest;
  if (isBest) progress.bestScore[sceneId] = state.score;
  if (state.won) {
    const previousStars = progress.cleared[sceneId] ?? 0;
    progress.cleared[sceneId] = Math.max(previousStars, state.stars());
  }
  progress.totalScore = Object.values(progress.bestScore).reduce((a, b) => a + b, 0);
  saveProgress(progress);
  return isBest;
}

export function clearedCount(progress, scenes) {
  return scenes.filter((scene) => progress.cleared[scene.id]).length;
}
