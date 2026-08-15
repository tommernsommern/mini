"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { GameRound } from "@/components/GameRound";
import { getCategoryCount, getQuestionCount } from "@/lib/questions";
import { CATEGORIES, type CategoryId } from "@/lib/types";
import styles from "./play.module.css";

export default function PlayPage() {
  const [category, setCategory] = useState<CategoryId | null>(null);
  const [seed, setSeed] = useState(0);
  const total = useMemo(() => getQuestionCount(), []);

  return (
    <div className="page">
      <header className={styles.topBar}>
        <div className={styles.leftBtns}>
          <Link href="/" className="menu-btn" aria-label="Home">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
              <path
                d="M4 7h16M4 12h16M4 17h16"
                fill="none"
                stroke="#fff"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </Link>
          {category ? (
            <button
              type="button"
              className="icon-btn"
              aria-label="Back to categories"
              onClick={() => setCategory(null)}
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          ) : null}
        </div>
        <button type="button" className="icon-btn" aria-label="Settings">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="3" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </svg>
        </button>
      </header>

      <main className={styles.main}>
        {category ? (
          <GameRound
            key={`${category}-${seed}`}
            category={category}
            onReplay={() => setSeed((s) => s + 1)}
            onChangeCategory={() => setCategory(null)}
          />
        ) : (
          <section className={`${styles.picker} fade-up`}>
            <h1 className={styles.title}>Choose a round</h1>
            <p className={styles.sub}>
              One play is three questions. {total.toLocaleString()} factual
              prompts in the pool.
            </p>
            <div className={styles.grid}>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`${styles.cat} ${cat.id === "allrounder" ? styles.featured : ""}`}
                  onClick={() => {
                    setSeed(0);
                    setCategory(cat.id);
                  }}
                >
                  <span className={styles.catLabel}>{cat.label}</span>
                  <span className={styles.catBlurb}>{cat.blurb}</span>
                  <span className={styles.catMeta}>
                    {getCategoryCount(cat.id).toLocaleString()} · 3 per play
                  </span>
                </button>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
