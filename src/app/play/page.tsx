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

  if (category) {
    return (
      <main className={`shell ${styles.wrap}`}>
        <header className={styles.bar}>
          <Link href="/" className={`brand ${styles.miniBrand}`}>
            Mini
          </Link>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => setCategory(null)}
          >
            Categories
          </button>
        </header>
        <GameRound
          key={`${category}-${seed}`}
          category={category}
          onReplay={() => setSeed((s) => s + 1)}
          onChangeCategory={() => setCategory(null)}
        />
      </main>
    );
  }

  return (
    <main className={`shell ${styles.wrap}`}>
      <header className={styles.bar}>
        <Link href="/" className={`brand ${styles.miniBrand}`}>
          Mini
        </Link>
        <p className={styles.count}>{total.toLocaleString()} factual questions</p>
      </header>

      <section className={`${styles.picker} fade-up`}>
        <h1 className={styles.title}>Choose a round</h1>
        <p className={styles.sub}>
          One play is three questions. Allrounder mixes every category.
        </p>

        <div className={styles.grid}>
          {CATEGORIES.map((cat, i) => (
            <button
              key={cat.id}
              type="button"
              className={`${styles.card} ${cat.id === "allrounder" ? styles.featured : ""}`}
              style={{ animationDelay: `${i * 40}ms` }}
              onClick={() => {
                setSeed(0);
                setCategory(cat.id);
              }}
            >
              <span className={styles.cardLabel}>{cat.label}</span>
              <span className={styles.cardBlurb}>{cat.blurb}</span>
              <span className={styles.cardMeta}>
                {getCategoryCount(cat.id).toLocaleString()} in pool · 3 per play
              </span>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
