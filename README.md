# Math Magic Explorer ✨

An interactive math learning site for kids (and curious adults!) that explores the hidden connections between mathematical concepts.

## Topics

- **Exponent Rules** — Visual chains showing why you add, subtract, and multiply exponents
- **Scientific Notation** — Build numbers, explore cosmic scales, and convert between formats
- **Pascal's Triangle** — Interactive triangle with odd/even coloring and row sums
- **Sierpinski's Triangle** — Fractal visualization with chaos game animation
- **Mersenne Primes** — Explore 2ᵖ − 1 and perfect numbers
- **Connections** — See how all five topics link through powers and exponents
- **0.999… = 1** — Five simple arguments (thirds, ninths pattern, algebra, zooming into the gap, squeezing a number in between) plus answers to common doubts

## Adding a New Topic

1. Create a new file: `src/tabs/YourTopicTab.jsx`
2. Import shared components from `../components.jsx` and colors from `../theme.js`
3. Add an entry to the `TABS` array in `src/App.jsx`

That's it — the tab will appear in the navigation automatically.

## Development

```bash
npm install
npm run dev
```

## Deployment

This project auto-deploys to GitHub Pages via the included GitHub Actions workflow.
Just push to `main` and the site will update at `https://yourusername.github.io/math-explorer/`.

> **Important:** If your repo name is different from `math-explorer`, update the `base` value in `vite.config.js` to match.
