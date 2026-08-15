import questionsData from "@/data/questions.json";
import type { CategoryId, Question } from "@/lib/types";

const ALL = questionsData as Question[];

export function getAllQuestions(): Question[] {
  return ALL;
}

export function getQuestionCount(): number {
  return ALL.length;
}

export function getCategoryCount(category: CategoryId): number {
  if (category === "allrounder") return ALL.length;
  return ALL.filter((q) => q.category === category).length;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function pickRound(category: CategoryId, count = 3): Question[] {
  const pool =
    category === "allrounder"
      ? ALL
      : ALL.filter((q) => q.category === category);
  if (pool.length <= count) return shuffle(pool);
  return shuffle(pool).slice(0, count);
}
