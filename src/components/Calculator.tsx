"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./Calculator.module.css";

type Props = {
  open: boolean;
  onClose: () => void;
  onUseResult?: (value: number) => void;
};

type Op = "+" | "-" | "×" | "÷" | null;

type CalcState = {
  display: string;
  acc: number | null;
  pending: Op;
  fresh: boolean;
};

function formatDisplay(n: number): string {
  if (!Number.isFinite(n)) return "Error";
  const abs = Math.abs(n);
  if (abs >= 1e12 || (abs > 0 && abs < 1e-6)) return n.toExponential(6);
  return String(Number(n.toPrecision(12)));
}

function apply(a: number, b: number, op: Op): number {
  if (op === "+") return a + b;
  if (op === "-") return a - b;
  if (op === "×") return a * b;
  if (op === "÷") return b === 0 ? NaN : a / b;
  return b;
}

export function Calculator({ open, onClose, onUseResult }: Props) {
  const [state, setState] = useState<CalcState>({
    display: "0",
    acc: null,
    pending: null,
    fresh: true,
  });
  const [notes, setNotes] = useState("");
  const stateRef = useRef(state);
  stateRef.current = state;

  const setDisplayFrom = useCallback((updater: (s: CalcState) => CalcState) => {
    setState((s) => {
      const next = updater(s);
      stateRef.current = next;
      return next;
    });
  }, []);

  const inputDigit = useCallback(
    (d: string) => {
      setDisplayFrom((s) => {
        let display = s.display;
        if (s.fresh || display === "0" || display === "Error") display = d;
        else if (display.replace(".", "").length >= 14) return s;
        else display = display + d;
        return { ...s, display, fresh: false };
      });
    },
    [setDisplayFrom]
  );

  const inputDot = useCallback(() => {
    setDisplayFrom((s) => {
      if (s.fresh || s.display === "Error") {
        return { ...s, display: "0.", fresh: false };
      }
      if (s.display.includes(".")) return s;
      return { ...s, display: `${s.display}.`, fresh: false };
    });
  }, [setDisplayFrom]);

  const clearAll = useCallback(() => {
    setDisplayFrom(() => ({
      display: "0",
      acc: null,
      pending: null,
      fresh: true,
    }));
  }, [setDisplayFrom]);

  const backspace = useCallback(() => {
    setDisplayFrom((s) => {
      if (s.fresh) return s;
      if (s.display === "Error") {
        return { ...s, display: "0", fresh: true };
      }
      const next = s.display.slice(0, -1);
      return {
        ...s,
        display: next === "" || next === "-" ? "0" : next,
      };
    });
  }, [setDisplayFrom]);

  const setOperator = useCallback(
    (op: Op) => {
      setDisplayFrom((s) => {
        const cur = Number(s.display);
        if (s.acc != null && s.pending && !s.fresh) {
          const result = apply(s.acc, cur, s.pending);
          return {
            display: formatDisplay(result),
            acc: result,
            pending: op,
            fresh: true,
          };
        }
        return { ...s, acc: cur, pending: op, fresh: true };
      });
    },
    [setDisplayFrom]
  );

  const equals = useCallback(() => {
    setDisplayFrom((s) => {
      if (s.pending == null || s.acc == null) return s;
      const result = apply(s.acc, Number(s.display), s.pending);
      return {
        display: formatDisplay(result),
        acc: null,
        pending: null,
        fresh: true,
      };
    });
  }, [setDisplayFrom]);

  const percent = useCallback(() => {
    setDisplayFrom((s) => ({
      ...s,
      display: formatDisplay(Number(s.display) / 100),
      fresh: true,
    }));
  }, [setDisplayFrom]);

  const pi = useCallback(() => {
    setDisplayFrom((s) => ({
      ...s,
      display: formatDisplay(Math.PI),
      fresh: true,
    }));
  }, [setDisplayFrom]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest?.("[data-scratchpad]")) {
        if (e.key === "Escape") onClose();
        return;
      }
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (/^[0-9]$/.test(e.key)) {
        e.preventDefault();
        inputDigit(e.key);
        return;
      }
      if (e.key === ".") {
        e.preventDefault();
        inputDot();
        return;
      }
      if (e.key === "Backspace") {
        e.preventDefault();
        backspace();
        return;
      }
      if (e.key === "Enter" || e.key === "=") {
        e.preventDefault();
        equals();
        return;
      }
      if (e.key.toLowerCase() === "c" && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        clearAll();
        return;
      }
      if (e.key === "+") {
        e.preventDefault();
        setOperator("+");
        return;
      }
      if (e.key === "-") {
        e.preventDefault();
        setOperator("-");
        return;
      }
      if (e.key === "*" || e.key.toLowerCase() === "x") {
        e.preventDefault();
        setOperator("×");
        return;
      }
      if (e.key === "/") {
        e.preventDefault();
        setOperator("÷");
        return;
      }
      if (e.key === "%") {
        e.preventDefault();
        percent();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [
    open,
    onClose,
    inputDigit,
    inputDot,
    backspace,
    equals,
    clearAll,
    setOperator,
    percent,
  ]);

  if (!open) return null;

  function useValue() {
    const n = Number(stateRef.current.display);
    if (Number.isFinite(n) && onUseResult) {
      onUseResult(n);
      onClose();
    }
  }

  const keys: { label: string; kind: string; action: () => void }[] = [
    { label: "C", kind: "clear", action: clearAll },
    { label: "⌫", kind: "util", action: backspace },
    { label: "%", kind: "util", action: percent },
    { label: "÷", kind: "divide", action: () => setOperator("÷") },
    { label: "7", kind: "num", action: () => inputDigit("7") },
    { label: "8", kind: "num", action: () => inputDigit("8") },
    { label: "9", kind: "num", action: () => inputDigit("9") },
    { label: "×", kind: "multiply", action: () => setOperator("×") },
    { label: "4", kind: "num", action: () => inputDigit("4") },
    { label: "5", kind: "num", action: () => inputDigit("5") },
    { label: "6", kind: "num", action: () => inputDigit("6") },
    { label: "−", kind: "minus", action: () => setOperator("-") },
    { label: "1", kind: "num", action: () => inputDigit("1") },
    { label: "2", kind: "num", action: () => inputDigit("2") },
    { label: "3", kind: "num", action: () => inputDigit("3") },
    { label: "+", kind: "plus", action: () => setOperator("+") },
    { label: "π", kind: "util", action: pi },
    { label: "0", kind: "num", action: () => inputDigit("0") },
    { label: ".", kind: "num", action: inputDot },
    { label: "=", kind: "equals", action: equals },
  ];

  return (
    <div
      className={styles.backdrop}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={`${styles.shell} fade-up`} role="dialog" aria-modal aria-label="Calculator">
        <div className={styles.pad}>
          <div className={styles.padHead}>
            <span className={styles.padTitle}>Scratch pad</span>
            <button
              type="button"
              className={styles.padClear}
              aria-label="Clear notes"
              onClick={() => setNotes("")}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
          <textarea
            data-scratchpad
            className={styles.padContent}
            placeholder="Jot notes, work things out..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>

        <div className={styles.calc}>
          <input
            className={styles.display}
            value={state.display}
            inputMode="decimal"
            aria-label="Calculator display"
            onChange={(e) => {
              const v = e.target.value.replace(/[^0-9.eE+\-]/g, "");
              setDisplayFrom((s) => ({
                ...s,
                display: v === "" ? "0" : v,
                fresh: false,
              }));
            }}
            onFocus={(e) => e.target.select()}
          />
          <div className={styles.grid}>
            {keys.map((k) => (
              <button
                key={k.label}
                type="button"
                className={`${styles.key} ${styles[k.kind]}`}
                onClick={k.action}
              >
                {k.label}
              </button>
            ))}
          </div>
          <div className={styles.calcFooter}>
            <button type="button" className={styles.useBtn} onClick={useValue}>
              Use result
            </button>
            <button type="button" className={styles.closeBtn} onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
