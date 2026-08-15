"use client";

import Link from "next/link";
import { useState } from "react";
import styles from "./page.module.css";

const FAQ = [
  {
    q: "What is Mini?",
    a: "An estimation puzzle game. You get three questions and one guess each, aiming to land as close to the real answer as possible. You're scored on how close you get, as a multiple.",
  },
  {
    q: "Can I use a calculator?",
    a: "Yep — tap the calculator icon while guessing. You can type or click the keys.",
  },
  {
    q: "How does scoring work?",
    a: "You're scored on how far off you were, as a multiple of the real answer. Nail it and you're at 1×. Off by double, 2×. Lower is better. Your round score is the average of your three.",
  },
  {
    q: "Can I pick categories?",
    a: "Yes. Choose Geography, Nature, Space, Tech, Sports, Food, Science, Money, History, Everyday — or Allrounder for a mix.",
  },
];

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="page">
      <header className={styles.topBar}>
        <button type="button" className="menu-btn" aria-label="Menu">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
            <path
              d="M4 7h16M4 12h16M4 17h16"
              fill="none"
              stroke="#fff"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
        <button type="button" className="icon-btn" aria-label="Settings">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="3" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </svg>
        </button>
      </header>

      <main className={styles.main}>
        <section className={`${styles.heroCard} fade-up`}>
          <div className={styles.heroTop}>
            <span className={styles.brand}>
              Mini<span className={styles.tld}>.gg</span>
            </span>
            <span className={styles.puzzleNo}>Play anytime</span>
          </div>

          <div className={styles.heroBody}>
            <h1 className={styles.heroTitle}>
              Make a{" "}
              <span className={styles.guessWrap}>
                guess
                <span className="hand">educated</span>
              </span>
              .
            </h1>
            <p className={styles.heroMeta}>3 questions · factual answers · categories or allrounder</p>
            <div className={styles.qIcons}>
              <span>
                <em>Q1</em>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 3c-3 5-6 8-6 11a6 6 0 0012 0c0-3-3-6-6-11z" />
                </svg>
              </span>
              <span>
                <em>Q2</em>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M9.5 9.5a2.5 2.5 0 114 2c-.7.7-1.5 1.2-1.5 2.5M12 17h.01" />
                </svg>
              </span>
              <span>
                <em>Q3</em>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M19.5 12.6L12 20l-7.5-7.4a5 5 0 117.5-6.6 5 5 0 017.5 6.6z" />
                </svg>
              </span>
            </div>
            <Link href="/play" className="pill pill-solid">
              Play a round →
            </Link>
          </div>
        </section>

        <section className={styles.homeContent}>
          <h2 className={styles.sectionTitle}>
            <span className="highlight">How to Play</span>
          </h2>

          <div className={styles.stepRow}>
            <div className={styles.stepText}>
              <h3>
                <span className="highlight">01. Make your best guess</span>
              </h3>
              <p>
                No Googling. Just napkin math, gut instinct, and a built-in
                calculator when you need it.
              </p>
            </div>
            <div className={`${styles.mockCard} ${styles.mockCoral}`}>
              <div className={styles.mockHead}>
                <span>Q1 / 3</span>
                <span>
                  Mini<span className={styles.tld}>.gg</span>
                </span>
              </div>
              <p className={styles.mockPrompt}>
                How many iPhones have been produced since the launch in 2007?
              </p>
              <div className={styles.mockInput}>
                <span>your guess</span>
                <span>iPhones</span>
              </div>
              <div className={styles.mockActions}>
                <span className={styles.mockCalc}>▦</span>
                <span className={styles.mockCta}>Lock it in ↵</span>
              </div>
            </div>
          </div>

          <div className={`${styles.stepRow} ${styles.reversed}`}>
            <div className={`${styles.mockCard} ${styles.mockBlue}`}>
              <div className={styles.mockHead}>
                <span>Q1 / 3</span>
                <span>
                  Mini<span className={styles.tld}>.gg</span>
                </span>
              </div>
              <div className={styles.mockScoreboard}>
                <div>
                  <div className={styles.miniLabel}>You guessed</div>
                  <div className={styles.mockNum}>1,245</div>
                </div>
                <div className={styles.answerBox}>
                  <div className={styles.miniLabelDark}>Answer</div>
                  <div className={styles.mockNumDark}>1,800</div>
                  <div className={styles.unitDark}>Oreos</div>
                </div>
              </div>
              <div className={styles.mockStat}>
                <div className={styles.miniLabel}>You landed</div>
                <div className={styles.mockFactor}>
                  1.45× <span>Too Low</span>
                </div>
                <div className={styles.mockCloser}>closer than 62% of players</div>
              </div>
            </div>
            <div className={styles.stepText}>
              <h3>
                <span className="highlight">02. See how close you were</span>
              </h3>
              <p>
                We reveal the answer and score you based on how far off you are
                (as a multiple of the real answer). We also give you some
                example math you could&apos;ve used.
              </p>
            </div>
          </div>

          <div className={styles.stepRow}>
            <div className={styles.stepText}>
              <h3>
                <span className="highlight">03. Compare &amp; replay</span>
              </h3>
              <p>
                Get your round score, see how you did across three questions,
                then play again in any category — or go allrounder.
              </p>
            </div>
            <div className={`${styles.mockCard} ${styles.mockYellow}`}>
              <div className={styles.mockHeadDark}>Mini · Round score</div>
              <div className={styles.miniLabelDark}>Score</div>
              <div className={styles.mockBigScore}>1.98×</div>
              <div className={styles.topPill}>Top 8%</div>
            </div>
          </div>

          <section className={styles.about}>
            <h2 className={styles.sectionTitle}>What is a Mini question?</h2>
            <div className={styles.aboutCard}>
              <p>
                Mini is built like a Fermi estimation game: hard-to-know
                quantities you can still approach with assumptions. Every answer
                is drawn from documented public facts — populations, heights,
                science constants, sports rules, and more — with napkin-math
                hints after you lock in.
              </p>
            </div>
          </section>

          <section className={styles.faq}>
            <h2 className={styles.sectionTitle}>FAQs</h2>
            <div className={styles.faqList}>
              {FAQ.map((item, i) => {
                const open = openFaq === i;
                return (
                  <div key={item.q} className={styles.faqItem}>
                    <button
                      type="button"
                      className={styles.faqQ}
                      aria-expanded={open}
                      onClick={() => setOpenFaq(open ? null : i)}
                    >
                      <span>{item.q}</span>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        style={{
                          transform: open ? "rotate(180deg)" : undefined,
                          transition: "transform .16s ease",
                        }}
                      >
                        <path
                          d="M6 9l6 6 6-6"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </button>
                    {open ? <div className={styles.faqA}>{item.a}</div> : null}
                  </div>
                );
              })}
            </div>
          </section>

          <div className={styles.finalCta}>
            <Link href="/play" className="pill pill-dark">
              Play today →
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
