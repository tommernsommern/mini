"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "./page.module.css";

export default function HomePage() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <main className={`shell ${styles.page} ${ready ? styles.ready : ""}`}>
      <header className={styles.top}>
        <p className={styles.eyebrow}>Estimation rounds</p>
        <nav className={styles.nav}>
          <a href="#how">How to play</a>
          <Link href="/play">Play</Link>
        </nav>
      </header>

      <section className={styles.hero}>
        <h1 className={`brand ${styles.logo}`}>Mini</h1>
        <div className={styles.heroLine} aria-hidden />
        <p className={styles.tagline}>
          Three questions. Napkin math. No Googling. Pick a category — or go
          allrounder.
        </p>
        <div className={styles.ctaRow}>
          <Link className="btn btn-lime" href="/play">
            Play a round
          </Link>
          <a className="btn btn-ghost" href="#how">
            How scoring works
          </a>
        </div>
      </section>

      <section id="how" className={styles.how}>
        <h2>How to play</h2>
        <ol className={styles.steps}>
          <li>
            <span>01</span>
            <div>
              <h3>Make your best guess</h3>
              <p>
                Gut instinct and rough arithmetic. A built-in calculator is
                fine — looking up the answer is not.
              </p>
            </div>
          </li>
          <li>
            <span>02</span>
            <div>
              <h3>See how close you were</h3>
              <p>
                We score you as a multiple of the real answer. Exact is 1×.
                Twice as high or low is 2×. Farther is worse.
              </p>
            </div>
          </li>
          <li>
            <span>03</span>
            <div>
              <h3>Average three and share</h3>
              <p>
                Your round score is the average of your three multipliers. Lower
                is better.
              </p>
            </div>
          </li>
        </ol>
      </section>

      <section className={styles.about}>
        <h2>What is a Mini question?</h2>
        <p>
          Mini is built like a Fermi estimation game: hard-to-know quantities
          you can still approach with assumptions. Every answer is drawn from
          documented public facts — populations, heights, science constants,
          sports rules, and more — with a short napkin-math hint after you lock
          in.
        </p>
      </section>

      <footer className={styles.footer}>
        <span className="brand">Mini</span>
        <span>3 questions · factual answers · play anytime</span>
      </footer>
    </main>
  );
}
