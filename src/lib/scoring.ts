/** Score is how many times too high/low you were: max(guess/answer, answer/guess). Perfect = 1× */

export function scoreMultiplier(guess: number, answer: number): number {
  if (!Number.isFinite(guess) || guess <= 0) return Number.POSITIVE_INFINITY;
  if (!Number.isFinite(answer) || answer === 0) return Number.POSITIVE_INFINITY;
  const g = Math.abs(guess);
  const a = Math.abs(answer);
  return Math.max(g / a, a / g);
}

export function averageMultiplier(scores: number[]): number {
  if (scores.length === 0) return Number.POSITIVE_INFINITY;
  const finite = scores.filter((s) => Number.isFinite(s));
  if (finite.length === 0) return Number.POSITIVE_INFINITY;
  return finite.reduce((sum, s) => sum + s, 0) / finite.length;
}

export function formatMultiplier(m: number): string {
  if (!Number.isFinite(m)) return "∞×";
  if (m < 10) return `${m.toFixed(2)}×`;
  if (m < 100) return `${m.toFixed(1)}×`;
  if (m < 1000) return `${Math.round(m)}×`;
  return `${m.toExponential(1)}×`;
}

export function formatAnswer(n: number): string {
  if (!Number.isFinite(n)) return "—";
  const abs = Math.abs(n);
  if (abs !== 0 && (abs >= 1e9 || abs < 0.01)) {
    return n.toLocaleString("en-US", {
      maximumFractionDigits: 2,
      notation: "scientific",
    });
  }
  if (Number.isInteger(n) || Math.abs(n - Math.round(n)) < 1e-9) {
    return Math.round(n).toLocaleString("en-US");
  }
  if (abs >= 100) return n.toLocaleString("en-US", { maximumFractionDigits: 1 });
  if (abs >= 1) return n.toLocaleString("en-US", { maximumFractionDigits: 2 });
  return n.toLocaleString("en-US", { maximumFractionDigits: 4 });
}

export function directionLabel(guess: number, answer: number): string {
  if (!Number.isFinite(guess) || guess <= 0) return "No guess";
  if (guess === answer) return "Exact";
  return guess > answer ? "Too High" : "Too Low";
}

/** Simulated percentile: closer multipliers rank better (local only, no server). */
export function mockPercentCloser(multiplier: number): number {
  if (!Number.isFinite(multiplier)) return 0;
  // Log-normal-ish crowd: median ~3×, so map multiplier → percentile
  const log = Math.log10(Math.max(multiplier, 1));
  const closer = Math.max(0, Math.min(99, Math.round(100 * Math.exp(-log * 1.4))));
  return closer;
}

export function mockTopPercent(avg: number): number {
  if (!Number.isFinite(avg)) return 99;
  const log = Math.log10(Math.max(avg, 1));
  return Math.max(1, Math.min(99, Math.round(5 + log * 28)));
}
