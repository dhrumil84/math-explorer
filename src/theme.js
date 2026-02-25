// ─── Colors ─────────────────────────────────────────────
export const C = {
  bg: "#0f0e17", surface: "#1a1932", surfaceLight: "#232147",
  r: "#ff6b6b", y: "#ffd93d", g: "#6bcb77", b: "#4d96ff",
  p: "#c084fc", pk: "#f472b6", o: "#ff9f43", cyan: "#22d3ee",
  text: "#fffffe", muted: "#a7a9be", border: "#2a2860",
  evenCell: "#2a2950",
};

// ─── Math Helpers ───────────────────────────────────────
export const binomial = (n, k) => {
  if (k < 0 || k > n) return 0;
  if (k === 0 || k === n) return 1;
  let res = 1;
  for (let i = 0; i < Math.min(k, n - k); i++) {
    res = res * (n - i) / (i + 1);
  }
  return Math.round(res);
};

export const isPrime = (n) => {
  if (n < 2) return false;
  if (n < 4) return true;
  if (n % 2 === 0 || n % 3 === 0) return false;
  for (let i = 5; i * i <= n; i += 6)
    if (n % i === 0 || n % (i + 2) === 0) return false;
  return true;
};
