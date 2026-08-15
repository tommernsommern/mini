"use client";

import { useMemo, useState } from "react";
import { Calculator } from "@/components/Calculator";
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

const CARD_COLORS = ["#FF5E3A", "#4e6bff", "#f4d53b"] as const;

function parseGuess(raw: string): number | null {
  const cleaned = raw.trim().replace(/,/g, "").replace(/\s+/g, "");
  if (!cleaned) return null;
  const n = Number(cleaned);
  if (!Number.isFinite(n)) return null;
  return n;
}

/** Format a typed guess with thousands separators, e.g. 1000000 -> 1,000,000 */
function formatGuessTyping(input: string): string {
  const stripped = input.replace(/,/g, "").replace(/\s+/g, "");
  if (!stripped) return "";

  // Keep scientific notation unformatted (from calculator)
  if (/e/i.test(stripped)) {
    const n = Number(stripped);
    return Number.isFinite(n) ? formatGuessNumber(n) : stripped;
  }

  const neg = stripped.startsWith("-");
  let body = neg ? stripped.slice(1) : stripped;
  // digits and at most one dot
  body = body.replace(/[^\d.]/g, "");
  const dot = body.indexOf(".");
  let intPart = dot === -1 ? body : body.slice(0, dot);
  let decPart = dot === -1 ? null : body.slice(dot + 1).replace(/\./g, "");

  intPart = intPart.replace(/\D/g, "");
  if (intPart.length > 1) intPart = intPart.replace(/^0+(?=\d)/, "");

  const withCommas = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  const sign = neg ? "-" : "";
  if (dot !== -1) {
    return `${sign}${withCommas || "0"}.${decPart ?? ""}`;
  }
  return `${sign}${withCommas}`;
}

function formatGuessNumber(n: number): string {
  if (!Number.isFinite(n)) return "";
  const abs = Math.abs(n);
  if (abs >= 1e15 || (abs > 0 && abs < 1e-6)) {
    return String(n);
  }
  if (Number.isInteger(n)) return n.toLocaleString("en-US");
  return n.toLocaleString("en-US", {
    maximumFractionDigits: 10,
    useGrouping: true,
  });
}

export function GameRound({ category, onReplay, onChangeCategory }: Props) {
  const questions = useMemo(() => pickRound(category, 3), [category]);
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("guess");
  const [raw, setRaw] = useState("");
  const [guesses, setGuesses] = useState<(number | null)[]>([null, null, null]);
  const [calcOpen, setCalcOpen] = useState(false);
  const [napkinOpen, setNapkinOpen] = useState(false);

  const q = questions[index];
  const card = CARD_COLORS[index] ?? CARD_COLORS[0];
  const darkInk = card === "#f4d53b";
  const scores = guesses.map((g, i) =>
    g == null
      ? Number.POSITIVE_INFINITY
      : scoreMultiplier(g, questions[i].answer)
  );
  const avg = averageMultiplier(scores.filter((_, i) => guesses[i] != null));

  function lockIn() {
    const g = parseGuess(raw);
    if (g == null || g === 0) return;
    const next = [...guesses];
    next[index] = g;
    setGuesses(next);
    setNapkinOpen(false);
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
    setNapkinOpen(false);
  }

  if (!q) {
    return (
      <div className={styles.empty}>
        <p>Not enough questions in this category yet.</p>
        <button type="button" className="pill pill-dark" onClick={onChangeCategory}>
          Pick another
        </button>
      </div>
    );
  }

  if (phase === "summary") {
    return (
      <section
        className={`${styles.card} fade-up`}
        style={{ background: "#f4d53b", color: "#1a1f2b" }}
      >
        <div className={styles.cardTop}>
          <span className={styles.brand}>
            Mini<span className={styles.tld}>.gg</span>
          </span>
          <span className={styles.no}>Round</span>
        </div>
        <p className={styles.caps}>Score</p>
        <h2 className={styles.scoreHero}>{formatMultiplier(avg)}</h2>
        <div className={styles.topPill}>Top {mockTopPercent(avg)}%</div>

        <p className={`${styles.caps} ${styles.capsSpaced}`}>Questions</p>
        <ul className={styles.summaryList}>
          {questions.map((item, i) => {
            const g = guesses[i];
            const m = scores[i];
            const dir =
              g == null ? "" : g > item.answer ? ">" : g < item.answer ? "<" : "=";
            return (
              <li key={item.id}>
                <span>{item.prompt}</span>
                <span className={styles.summaryScore}>
                  {dir} {formatMultiplier(m)}
                </span>
              </li>
            );
          })}
        </ul>

        <div className={styles.footerRow}>
          <button type="button" className={styles.whiteCta} onClick={onReplay}>
            Play again
          </button>
          <button type="button" className={styles.ghostDark} onClick={onChangeCategory}>
            Categories
          </button>
        </div>
      </section>
    );
  }

  const ink = darkInk ? "#1a1f2b" : "#fff";

  if (phase === "reveal") {
    const guess = guesses[index] ?? 0;
    const mult = scores[index];
    return (
      <>
        <section
          className={`${styles.card} fade-up`}
          style={{ background: card, color: ink }}
        >
          <div className={styles.progressTop}>
            <span className={styles.brand}>
              Mini<span className={styles.tld}>.gg</span>
            </span>
            <div className={styles.progress}>
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className={`${styles.progItem} ${i === index ? styles.progActive : ""} ${i < index ? styles.progDone : ""}`}
                >
                  Q{i + 1}
                </span>
              ))}
            </div>
            <span className={styles.no}>
              Q{index + 1} / {questions.length}
            </span>
          </div>

          <div className={styles.revealGrid}>
            <div>
              <p className={styles.caps}>You guessed</p>
              <p className={styles.bigNum}>{formatAnswer(guess)}</p>
            </div>
            <div
              className={styles.answerPanel}
              style={{
                background: darkInk ? "rgba(26,31,43,0.08)" : "#fff",
                color: "#1a1f2b",
              }}
            >
              <p className={styles.capsDark}>Answer</p>
              <p className={styles.bigNumDark}>{formatAnswer(q.answer)}</p>
              {q.unit ? <p className={styles.unitDark}>{q.unit}</p> : null}
            </div>
          </div>

          <div className={styles.landed}>
            <p className={styles.caps}>You landed</p>
            <p className={styles.landedValue}>
              {formatMultiplier(mult)}{" "}
              <em style={{ color: darkInk ? "#c8451f" : "#f4d53b" }}>
                {directionLabel(guess, q.answer)}
              </em>
            </p>
            <p className={styles.closer}>
              closer than {mockPercentCloser(mult)}% of players
            </p>
          </div>

          <div className={styles.footerRow}>
            <button
              type="button"
              className={styles.napkinBtn}
              onClick={() => setNapkinOpen((o) => !o)}
            >
              Napkin math {napkinOpen ? "▾" : "▴"}
            </button>
            <button type="button" className={styles.whiteCta} onClick={nextQuestion}>
              {index >= questions.length - 1 ? "See round score" : "Question next →"}
            </button>
          </div>

          {napkinOpen ? (
            <div className={styles.napkinBody}>
              <p>{q.napkin}</p>
              <p className={styles.source}>Source: {q.source}</p>
            </div>
          ) : null}
        </section>
      </>
    );
  }

  return (
    <>
      <section
        className={`${styles.card} fade-up`}
        style={{ background: card, color: ink }}
      >
        <div className={styles.progressTop}>
          <span className={styles.brand}>
            Mini<span className={styles.tld}>.gg</span>
          </span>
          <div className={styles.progress}>
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className={`${styles.progItem} ${i === index ? styles.progActive : ""}`}
              >
                Q{i + 1}
              </span>
            ))}
          </div>
          <span className={styles.no}>
            Q{index + 1} / {questions.length}
          </span>
        </div>

        <p className={styles.prompt}>{q.prompt}</p>

        <div
          className={styles.inputShell}
          style={{
            background: darkInk ? "rgba(26,31,43,0.08)" : "rgba(255,255,255,0.14)",
          }}
        >
          <input
            className={styles.input}
            style={{ color: ink }}
            placeholder="your guess"
            value={raw}
            enterKeyHint="done"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            onChange={(e) => setRaw(formatGuessTyping(e.target.value))}
            onKeyDown={(e) => {
              if (e.key === "Enter") lockIn();
            }}
          />
          <span className={styles.unit}>{q.unit || ""}</span>
        </div>

        <div className={styles.footerRow}>
          <button
            type="button"
            className={styles.calcBtn}
            aria-label="Open calculator"
            onClick={() => setCalcOpen(true)}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
              <rect
                x="4"
                y="3"
                width="16"
                height="18"
                rx="2.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
              <rect x="7" y="6" width="10" height="3" rx="0.5" fill="currentColor" />
              <circle cx="8.5" cy="13" r="1" fill="currentColor" />
              <circle cx="12" cy="13" r="1" fill="currentColor" />
              <circle cx="15.5" cy="13" r="1" fill="currentColor" />
              <circle cx="8.5" cy="17" r="1" fill="currentColor" />
              <circle cx="12" cy="17" r="1" fill="currentColor" />
              <circle cx="15.5" cy="17" r="1" fill="currentColor" />
            </svg>
          </button>
          <button
            type="button"
            className={styles.lockBtn}
            onClick={lockIn}
            disabled={parseGuess(raw) == null || parseGuess(raw) === 0}
          >
            Lock it in ↵
          </button>
        </div>
      </section>

      <Calculator
        open={calcOpen}
        onClose={() => setCalcOpen(false)}
        onUseResult={(n) => setRaw(formatGuessNumber(n))}
      />
    </>
  );
}
