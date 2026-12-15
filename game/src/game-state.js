// Core rules for Twin Lanterns: finding differences, scoring, streaks,
// hints and the countdown. Rendering and input live in their own files;
// this module only knows numbers, so the rules are easy to test.

export const WRONG_CLICK_SECONDS = 5;
export const HINT_COST = 150;
export const HINTS_PER_SCENE = 3;
export const BASE_FIND_POINTS = 100;

export class GameState {
  constructor(scene, sceneIndex) {
    this.scene = scene;
    this.sceneIndex = sceneIndex;
    this.foundIds = new Set();
    this.score = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.mistakes = 0;
    this.hintsLeft = HINTS_PER_SCENE;
    this.hintsUsed = 0;
    this.timeLeft = scene.timeLimit;
    this.elapsed = 0;
    this.finished = false;
    this.won = false;
    this.lastFindAt = 0;
  }

  get total() {
    return this.scene.differences.length;
  }

  get foundCount() {
    return this.foundIds.size;
  }

  get remaining() {
    return this.total - this.foundCount;
  }

  /** Multiplier grows with consecutive finds, capped at ×5. */
  get multiplier() {
    return Math.min(1 + Math.floor(this.streak / 2), 5);
  }

  /**
   * Try a point (in panel coordinates) against the unfound differences.
   * Returns { kind: 'found', difference, points } | { kind: 'already' } |
   * { kind: 'wrong' }.
   */
  guess(x, y) {
    if (this.finished) return { kind: 'wrong' };
    let nearest = null;
    let nearestDistance = Infinity;
    for (const difference of this.scene.differences) {
      const distance = Math.hypot(x - difference.x, y - difference.y);
      if (distance <= difference.r && distance < nearestDistance) {
        nearest = difference;
        nearestDistance = distance;
      }
    }
    if (!nearest) {
      this.mistakes += 1;
      this.streak = 0;
      this.timeLeft = Math.max(0, this.timeLeft - WRONG_CLICK_SECONDS);
      if (this.timeLeft <= 0) this.finish(false);
      return { kind: 'wrong' };
    }
    if (this.foundIds.has(nearest.id)) return { kind: 'already', difference: nearest };

    // A find within six seconds of the previous one extends the streak.
    if (this.elapsed - this.lastFindAt <= 6 && this.foundCount > 0) {
      this.streak += 1;
    } else {
      this.streak = 1;
    }
    this.bestStreak = Math.max(this.bestStreak, this.streak);
    this.lastFindAt = this.elapsed;
    const points = BASE_FIND_POINTS * this.multiplier;
    this.score += points;
    this.foundIds.add(nearest.id);
    if (this.remaining === 0) this.finish(true);
    return { kind: 'found', difference: nearest, points };
  }

  /**
   * Spend a hint: returns the unfound difference nearest the panel centre
   * of the least-searched area — in practice the one with the largest
   * radius, so hints feel helpful without giving away the sneakiest last
   * find. Returns null when no hints remain.
   */
  useHint() {
    if (this.finished || this.hintsLeft <= 0 || this.remaining === 0) return null;
    const candidates = this.scene.differences
      .filter((d) => !this.foundIds.has(d.id))
      .sort((a, b) => b.r - a.r);
    this.hintsLeft -= 1;
    this.hintsUsed += 1;
    this.score = Math.max(0, this.score - HINT_COST);
    this.streak = 0;
    return candidates[0];
  }

  /** Advance the countdown; returns true on the tick time runs out. */
  tick(seconds) {
    if (this.finished) return false;
    this.elapsed += seconds;
    this.timeLeft -= seconds;
    if (this.timeLeft <= 0) {
      this.timeLeft = 0;
      this.finish(false);
      return true;
    }
    return false;
  }

  finish(won) {
    this.finished = true;
    this.won = won;
    if (won) {
      // Time bonus: ten points per second left, plus a flawless bonus.
      this.timeBonus = Math.round(this.timeLeft) * 10;
      this.flawlessBonus = this.mistakes === 0 ? 500 : 0;
      this.score += this.timeBonus + this.flawlessBonus;
    } else {
      this.timeBonus = 0;
      this.flawlessBonus = 0;
    }
  }

  /** 1–3 stars for a cleared scene, based on mistakes, hints and time. */
  stars() {
    if (!this.won) return 0;
    let stars = 3;
    if (this.mistakes >= 3 || this.hintsUsed >= 2) stars -= 1;
    if (this.mistakes >= 6 || this.hintsUsed >= 3 || this.timeLeft < this.scene.timeLimit * 0.12) stars -= 1;
    return Math.max(1, stars);
  }
}

/** mm:ss for the HUD timer. */
export function formatTime(seconds) {
  const whole = Math.max(0, Math.ceil(seconds));
  const minutes = Math.floor(whole / 60);
  const rest = whole % 60;
  return `${minutes}:${String(rest).padStart(2, '0')}`;
}
