function I(s, n) {
  s.indexOf(n) === -1 && s.push(n);
}
function M(s, n) {
  const t = s.indexOf(n);
  t > -1 && s.splice(t, 1);
}
const V = (s, n, t) => (t > n ? n : t < s ? s : t);
let l = () => {};
const $ = {},
  j = (s) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(s),
  q = (s) => /^0[^.\s]+$/u.test(s);
function C(s) {
  let n;
  return () => (n === void 0 && (n = s()), n);
}
const b = (s) => s,
  S = (s, n) => (t) => n(s(t)),
  G = (...s) => s.reduce(S),
  L = (s, n, t) => {
    const e = n - s;
    return e === 0 ? 1 : (t - s) / e;
  };
class N {
  constructor() {
    this.subscriptions = [];
  }
  add(n) {
    return (I(this.subscriptions, n), () => M(this.subscriptions, n));
  }
  notify(n, t, e) {
    const c = this.subscriptions.length;
    if (c)
      if (c === 1) this.subscriptions[0](n, t, e);
      else
        for (let i = 0; i < c; i++) {
          const r = this.subscriptions[i];
          r && r(n, t, e);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
const U = (s) => s * 1e3,
  Z = (s) => s / 1e3;
function w(s, n) {
  return n ? s * (1e3 / n) : 0;
}
const h = (s, n, t) =>
    (((1 - 3 * t + 3 * n) * s + (3 * t - 6 * n)) * s + 3 * n) * s,
  O = 1e-7,
  m = 12;
function v(s, n, t, e, c) {
  let i,
    r,
    y = 0;
  do ((r = n + (t - n) / 2), (i = h(r, e, c) - s), i > 0 ? (t = r) : (n = r));
  while (Math.abs(i) > O && ++y < m);
  return r;
}
function o(s, n, t, e) {
  if (s === n && t === e) return b;
  const c = (i) => v(i, 0, 1, s, t);
  return (i) => (i === 0 || i === 1 ? i : h(c(i), n, e));
}
const p = (s) => (n) => (n <= 0.5 ? s(2 * n) / 2 : (2 - s(2 * (1 - n))) / 2),
  d = (s) => (n) => 1 - s(1 - n),
  g = o(0.33, 1.53, 0.69, 0.99),
  u = d(g),
  x = p(u),
  k = (s) =>
    (s *= 2) < 1 ? 0.5 * u(s) : 0.5 * (2 - Math.pow(2, -10 * (s - 1))),
  a = (s) => 1 - Math.sin(Math.acos(s)),
  A = d(a),
  T = p(a),
  z = o(0.42, 0, 1, 1),
  E = o(0, 0, 0.58, 1),
  F = o(0.42, 0, 0.58, 1),
  B = (s) => Array.isArray(s) && typeof s[0] != "number",
  D = (s) => Array.isArray(s) && typeof s[0] == "number",
  f = {
    linear: b,
    easeIn: z,
    easeInOut: F,
    easeOut: E,
    circIn: a,
    circInOut: T,
    circOut: A,
    backIn: u,
    backInOut: x,
    backOut: g,
    anticipate: k,
  },
  P = (s) => typeof s == "string",
  H = (s) => {
    if (D(s)) {
      l(s.length === 4);
      const [n, t, e, c] = s;
      return o(n, t, e, c);
    } else if (P(s)) return (l(f[s] !== void 0), f[s]);
    return s;
  };
export {
  $ as M,
  N as S,
  q as a,
  l as b,
  V as c,
  L as d,
  B as e,
  H as f,
  F as g,
  C as h,
  j as i,
  D as j,
  k,
  x as l,
  Z as m,
  b as n,
  T as o,
  G as p,
  U as s,
  w as v,
};
