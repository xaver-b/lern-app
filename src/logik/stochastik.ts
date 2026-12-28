// Binomial- und Normalverteilung
export const pmf = (n: number, p: number, k: number) => { if (k < 0 || k > n) return 0; if (p <= 0) return +(k === 0); if (p >= 1) return +(k === n); let l = 0; for (let i = 1; i <= k; i++) l += Math.log((n - k + i) / i); return Math.exp(l + k * Math.log(p) + (n - k) * Math.log(1 - p)); };
export const cdf = (n: number, p: number, k: number) => { let s = 0; for (let i = 0; i <= Math.min(n, k); i++) s += pmf(n, p, i); return Math.min(1, s); };
/** Verteilungsfunktion der Normalverteilung, Simpson-Regel ab dem Mittelwert */
export const phi = (x: number, mu = 0, s = 1) => { const z = Math.max(-9, Math.min(9, (x - mu) / s)), n = 400, h = z / n; let q = 1 + Math.exp((-z * z) / 2); for (let i = 1; i < n; i++) q += (i % 2 ? 4 : 2) * Math.exp(-((i * h) ** 2) / 2); return 0.5 + (q * h) / 3 / Math.sqrt(2 * Math.PI); };
/** Ablehnungsbereich rechts: kleinstes k mit P(X ≥ k) ≤ a. Links: größtes k mit P(X ≤ k) ≤ a (−1: leer) */
export const rechts = (n: number, p: number, a: number) => { let k = 0; while (k <= n && 1 - cdf(n, p, k - 1) > a) k++; return k; };
export const links = (n: number, p: number, a: number) => { let k = -1; while (k < n && cdf(n, p, k + 1) <= a) k++; return k; };
