# Mini

Fermi-style estimation game: **3 questions per round**, category pick or **Allrounder**.

## Play

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy on Vercel

1. Import this GitHub repo in [Vercel](https://vercel.com/new)
2. Framework preset: **Next.js**
3. Deploy

## Questions

~2,000 factual estimation prompts live in `src/data/questions.json`.

Regenerate / extend:

```bash
node scripts/generate-questions.mjs
```

Answers cite public statistics (UN, NASA, Census, governing bodies, etc.). Large-scale figures are intentionally rounded for estimation play.

## Scoring

Score = how many times too high or too low you were:

`max(guess/answer, answer/guess)`

Perfect = **1×**. Round score = average of three multipliers (lower is better).
