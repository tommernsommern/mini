"use client";

import { useMemo, useState } from "react";
import { pickRound } from "@/lib/questions";
import {
  averageMultiplier,
  directionLabel,
  formatAnswer,
  formatMultiplier,
  mockPercentCloser,
  mockTopPercent,
  scoreMultiplier,
} from "@/lib/scoring";
import type { CategoryId } from "@/lib/types";
import styles from "./GameRound.module.css";

type Props = {
  category: CategoryId;
  onReplay: () => void;
  onChangeCategory: () => void;
};

type Phase = "guess" | "reveal" | "summary";

function parseGuess(raw: string): number | null {
  const cleaned = raw.trim().replace(/,/g, "").replace(/\s+/g, "");
  if (!cleaned) return null;
  // support 1.2e6 / 1.2E6 and plain decimals
  const n = Number(cleaned);
  if (!Number.isFinite(n)) return null;
  return n;
}

/** Safe arithmetic: numbers, + - * / % ** ( ), scientific notation */
function evalArithmetic(expr: string): number | null {
  const cleaned = expr.replace(/\s+/g, "");
  if (!cleaned || !/^[0-9eE+.\-*/%()]+$/.test(cleaned)) return null;
  if (/[eE]{2,}|[+\-]{3,}/.test(cleaned)) return null;
  try {
    const val = new Function(`"use strict"; return (${cleaned});`)();
    return typeof val === "number" && Number.isFinite(val) ? val : null;
  } catch {
    return null;
  }
}

export function GameRound({ category, onReplay, onChangeCategory }: Props) {
  const questions = useMemo(() => pickRound(category, 3), [category]);
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("guess");
  const [raw, setRaw] = useState("");
  const [guesses, setGuesses] = useState<(number | null)[]>([null, null, null]);
  const [calcOpen, setCalcOpen] = useState(false);
  const [calcExpr, setCalcExpr] = useState("");

  const q = questions[index];
  const scores = guesses.map((g, i) =>
    g == null ? Number.POSITIVE_INFINITY : scoreMultiplier(g, questions[i].answer)
  );
  const avg = averageMultiplier(scores.filter((_, i) => guesses[i] != null));

  function lockIn() {
    const g = parseGuess(raw);
    if (g == null || g === 0) return;
    const next = [...guesses];
    next[index] = g;
    setGuesses(next);
    setPhase("reveal");
  }

  function nextQuestion() {
    if (index >= questions.length - 1) {
      setPhase("summary");
      return;
    }
    setIndex((i) => i + 1);
    setRaw("");
    setPhase("guess");
  }

  if (!q) {
    return (
      <div className={styles.empty}>
        <p>Not enough questions in this category yet.</p>
        <button type="button" className="btn" onClick={onChangeCategory}>
          Pick another
        </button>
      </div>
    );
  }

  if (phase === "summary") {
    return (
      <section className={`${styles.panel} fade-up`}>
        <p className={styles.kicker}>Round complete</p>
        <h2 className={styles.scoreHero}>{formatMultiplier(avg)}</h2>
        <p className={styles.subline}>
          average multiplier · top {mockTopPercent(avg)}% (local estimate)
        </p>

        <ul className={styles.summaryList}>
          {questions.map((item, i) => {
            const g = guesses[i];
            const m = scores[i];
            const dir =
              g == null ? "" : g > item.answer ? ">" : g < item.answer ? "<" : "=";
            return (
              <li key={item.id}>
                <span className={styles.summaryPrompt}>{item.prompt}</span>
                <span className={styles.summaryScore}>
                  {dir} {formatMultiplier(m)}
                </span>
              </li>
            );
          })}
        </ul>

        <div className={styles.actions}>
          <button type="button" className="btn btn-lime" onClick={onReplay}>
            Play again
          </button>
          <button type="button" className="btn btn-ghost" onClick={onChangeCategory}>
            Change category
          </button>
        </div>
      </section>
    );
  }

  if (phase === "reveal") {
    const guess = guesses[index] ?? 0;
    const mult = scores[index];
    return (
      <section className={`${styles.panel} fade-up`}>
        <div className={styles.meta}>
          <span>
            Q{index + 1} / {questions.length}
          </span>
          <span className="brand">Mini</span>
        </div>

        <p className={styles.prompt}>{q.prompt}</p>

        <div className={styles.revealGrid}>
          <div>
            <p className={styles.label}>You guessed</p>
            <p className={styles.bigNum}>{formatAnswer(guess)}</p>
          </div>
          <div>
            <p className={styles.label}>Answer</p>
            <p className={styles.bigNum}>{formatAnswer(q.answer)}</p>
            {q.unit ? <p className={styles.unit}>{q.unit}</p> : null}
          </div>
        </div>

        <div className={styles.landed}>
          <p className={styles.label}>You landed</p>
          <p className={styles.landedValue}>
            {formatMultiplier(mult)}{" "}
            <em>{directionLabel(guess, q.answer)}</em>
          </p>
          <p className={styles.closer}>
            closer than {mockPercentCloser(mult)}% of players (simulated)
          </p>
        </div>

        <div className={styles.napkin}>
          <p className={styles.label}>Napkin math</p>
          <p>{q.napkin}</p>
          <p className={styles.source}>Source: {q.source}</p>
        </div>

        <div className={styles.actions}>
          <button type="button" className="btn btn-lime" onClick={nextQuestion}>
            {index >= questions.length - 1 ? "See round score" : "Question next →"}
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className={`${styles.panel} fade-up`}>
      <div className={styles.meta}>
        <span>
          Q{index + 1} / {questions.length}
        </span>
        <span className="brand">Mini</span>
      </div>

      <p className={styles.prompt}>{q.prompt}</p>

      <label className={styles.inputWrap}>
        <span className={styles.label}>Your guess {q.unit ? `· ${q.unit}` : ""}</span>
        <div className={styles.inputRow}>
          <input
            className={styles.input}
            inputMode="decimal"
            placeholder="e.g. 1500000 or 1.5e6"
            value={raw}
            onChange={(e) => setRaw(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") lockIn();
            }}
            autoFocus
          />
          <button
            type="button"
            className="btn btn-lime"
            onClick={lockIn}
            disabled={parseGuess(raw) == null || parseGuess(raw) === 0}
          >
            Lock it in ↵
          </button>
        </div>
      </label>

      <button
        type="button"
        className={styles.calcToggle}
        onClick={() => setCalcOpen((o) => !o)}
      >
        {calcOpen ? "Hide calculator" : "Show calculator"}
      </button>

      {calcOpen ? (
        <div className={styles.calc}>
          <input
            className={styles.input}
            value={calcExpr}
            placeholder="e.g. 8e9 * 70 / 60"
            onChange={(e) => setCalcExpr(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                const val = evalArithmetic(calcExpr);
                if (val != null) setRaw(String(val));
              }
            }}
          />
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {
              const val = evalArithmetic(calcExpr);
              if (val != null) setRaw(String(val));
            }}
          >
            Use result
          </button>
        </div>
      ) : null}
    </section>
  );
}
