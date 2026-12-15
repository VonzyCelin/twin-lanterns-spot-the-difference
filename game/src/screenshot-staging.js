// Screenshot staging behind ?shot=cover|hint|aurora|scenes.
// Each shot plays the real rules forward — guessing actual difference
// locations through GameState — so the frame is exactly what a player
// mid-hunt sees: rings on found differences, several still unfound,
// and the remaining counter doing its job.

export const SHOT_PLANS = {
  // Cover: harbour mid-hunt, 4 rings showing, 5 still hiding.
  cover: { sceneIndex: 0, find: ['moon', 'lantern', 'window', 'sail'], secondsIn: 52 },
  // Bakery with a hint pulse guiding the eye, 3 found, 7 to go.
  hint: { sceneIndex: 1, find: ['sign', 'awning', 'loaves'], hint: true, secondsIn: 74 },
  // Final scene under the aurora, 7 found, 6 sneaky ones left.
  aurora: {
    sceneIndex: 5,
    find: ['aurora', 'planet', 'dome', 'lanterns', 'snowman', 'tree', 'sign'],
    secondsIn: 128,
  },
  // Scene select: all six paintings at a glance.
  scenes: { sceneIndex: 2, find: ['moon', 'rose', 'owl'], screen: 'scenes', secondsIn: 40 },
};

/** Apply a shot plan to a fresh state via the real guess() rules. */
export function stageShot(plan, state, renderer) {
  state.tick(plan.secondsIn);
  for (const id of plan.find) {
    const difference = state.scene.differences.find((d) => d.id === id);
    if (difference) {
      state.lastFindAt = state.elapsed - 2; // keep the streak alive
      state.guess(difference.x, difference.y);
    }
  }
  if (plan.hint) {
    const target = state.useHint();
    if (target) renderer.showHint(target);
  }
  return state;
}
