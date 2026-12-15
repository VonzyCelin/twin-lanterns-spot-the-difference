// The six Twin Lanterns scenes, easiest first. Each scene paints the
// original picture and, given a set of difference ids, its near-twin.

import { harborScene, bakeryScene } from './scenes-harbor-bakery.js';
import { greenhouseScene, tramScene } from './scenes-greenhouse-tram.js';
import { coralScene, observatoryScene } from './scenes-coral-observatory.js';

export const SCENES = [
  harborScene,
  bakeryScene,
  greenhouseScene,
  tramScene,
  coralScene,
  observatoryScene,
];

export const TOTAL_DIFFERENCES = SCENES.reduce(
  (sum, scene) => sum + scene.differences.length,
  0,
);

/** Difficulty label shown on the scene-select cards. */
export function difficultyLabel(index) {
  return ['Gentle', 'Cosy', 'Tricky', 'Tricky+', 'Sneaky', 'Final hunt'][index] ?? 'Tricky';
}
