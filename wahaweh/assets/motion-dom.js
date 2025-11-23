import {
  M as $,
  n as re,
  c as I,
  p as Me,
  m as P,
  v as et,
  s as _,
  b as tt,
  d as st,
  e as Dt,
  f as Ke,
  g as Vt,
  h as Ae,
  j as Pt,
  k as Rt,
  l as Kt,
  o as Ct,
  i as Ot,
  a as Nt,
  S as It,
} from "./motion-utils.js";
const H = [
    "setup",
    "read",
    "resolveKeyframes",
    "preUpdate",
    "update",
    "preRender",
    "render",
    "postRender",
  ],
  Ce = { value: null, addProjectionMetrics: null };
function Lt(e, t) {
  let s = new Set(),
    n = new Set(),
    i = !1,
    r = !1;
  const a = new WeakSet();
  let o = { delta: 0, timestamp: 0, isProcessing: !1 },
    l = 0;
  function c(f) {
    (a.has(f) && (u.schedule(f), e()), l++, f(o));
  }
  const u = {
    schedule: (f, d = !1, g = !1) => {
      const y = g && i ? s : n;
      return (d && a.add(f), y.has(f) || y.add(f), f);
    },
    cancel: (f) => {
      (n.delete(f), a.delete(f));
    },
    process: (f) => {
      if (((o = f), i)) {
        r = !0;
        return;
      }
      ((i = !0),
        ([s, n] = [n, s]),
        s.forEach(c),
        t && Ce.value && Ce.value.frameloop[t].push(l),
        (l = 0),
        s.clear(),
        (i = !1),
        r && ((r = !1), u.process(f)));
    },
  };
  return u;
}
const Bt = 40;
function nt(e, t) {
  let s = !1,
    n = !0;
  const i = { delta: 0, timestamp: 0, isProcessing: !1 },
    r = () => (s = !0),
    a = H.reduce((T, A) => ((T[A] = Lt(r, t ? A : void 0)), T), {}),
    {
      setup: o,
      read: l,
      resolveKeyframes: c,
      preUpdate: u,
      update: f,
      preRender: d,
      render: g,
      postRender: v,
    } = a,
    y = () => {
      const T = $.useManualTiming ? i.timestamp : performance.now();
      ((s = !1),
        $.useManualTiming ||
          (i.delta = n ? 1e3 / 60 : Math.max(Math.min(T - i.timestamp, Bt), 1)),
        (i.timestamp = T),
        (i.isProcessing = !0),
        o.process(i),
        l.process(i),
        c.process(i),
        u.process(i),
        f.process(i),
        d.process(i),
        g.process(i),
        v.process(i),
        (i.isProcessing = !1),
        s && t && ((n = !1), e(y)));
    },
    x = () => {
      ((s = !0), (n = !0), i.isProcessing || e(y));
    };
  return {
    schedule: H.reduce((T, A) => {
      const m = a[A];
      return (
        (T[A] = (w, S = !1, p = !1) => (s || x(), m.schedule(w, S, p))),
        T
      );
    }, {}),
    cancel: (T) => {
      for (let A = 0; A < H.length; A++) a[H[A]].cancel(T);
    },
    state: i,
    steps: a,
  };
}
const {
  schedule: ee,
  cancel: _t,
  state: te,
  steps: Fn,
} = nt(typeof requestAnimationFrame < "u" ? requestAnimationFrame : re, !0);
let Q;
function Wt() {
  Q = void 0;
}
const k = {
    now: () => (
      Q === void 0 &&
        k.set(
          te.isProcessing || $.useManualTiming
            ? te.timestamp
            : performance.now(),
        ),
      Q
    ),
    set: (e) => {
      ((Q = e), queueMicrotask(Wt));
    },
  },
  it = (e) => (t) => typeof t == "string" && t.startsWith(e),
  kn = it("--"),
  Yt = it("var(--"),
  Se = (e) => (Yt(e) ? Xt.test(e.split("/*")[0].trim()) : !1),
  Xt =
    /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu,
  W = {
    test: (e) => typeof e == "number",
    parse: parseFloat,
    transform: (e) => e,
  },
  q = { ...W, transform: (e) => I(0, 1, e) },
  J = { ...W, default: 1 },
  G = (e) => Math.round(e * 1e5) / 1e5,
  Ee = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function Gt(e) {
  return e == null;
}
const Ut =
    /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
  Fe = (e, t) => (s) =>
    !!(
      (typeof s == "string" && Ut.test(s) && s.startsWith(e)) ||
      (t && !Gt(s) && Object.prototype.hasOwnProperty.call(s, t))
    ),
  rt = (e, t, s) => (n) => {
    if (typeof n != "string") return n;
    const [i, r, a, o] = n.match(Ee);
    return {
      [e]: parseFloat(i),
      [t]: parseFloat(r),
      [s]: parseFloat(a),
      alpha: o !== void 0 ? parseFloat(o) : 1,
    };
  },
  $t = (e) => I(0, 255, e),
  oe = { ...W, transform: (e) => Math.round($t(e)) },
  K = {
    test: Fe("rgb", "red"),
    parse: rt("red", "green", "blue"),
    transform: ({ red: e, green: t, blue: s, alpha: n = 1 }) =>
      "rgba(" +
      oe.transform(e) +
      ", " +
      oe.transform(t) +
      ", " +
      oe.transform(s) +
      ", " +
      G(q.transform(n)) +
      ")",
  };
function qt(e) {
  let t = "",
    s = "",
    n = "",
    i = "";
  return (
    e.length > 5
      ? ((t = e.substring(1, 3)),
        (s = e.substring(3, 5)),
        (n = e.substring(5, 7)),
        (i = e.substring(7, 9)))
      : ((t = e.substring(1, 2)),
        (s = e.substring(2, 3)),
        (n = e.substring(3, 4)),
        (i = e.substring(4, 5)),
        (t += t),
        (s += s),
        (n += n),
        (i += i)),
    {
      red: parseInt(t, 16),
      green: parseInt(s, 16),
      blue: parseInt(n, 16),
      alpha: i ? parseInt(i, 16) / 255 : 1,
    }
  );
}
const he = { test: Fe("#"), parse: qt, transform: K.transform },
  j = (e) => ({
    test: (t) =>
      typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
    parse: parseFloat,
    transform: (t) => `${t}${e}`,
  }),
  R = j("deg"),
  B = j("%"),
  h = j("px"),
  zt = j("vh"),
  jt = j("vw"),
  Oe = {
    ...B,
    parse: (e) => B.parse(e) / 100,
    transform: (e) => B.transform(e * 100),
  },
  L = {
    test: Fe("hsl", "hue"),
    parse: rt("hue", "saturation", "lightness"),
    transform: ({ hue: e, saturation: t, lightness: s, alpha: n = 1 }) =>
      "hsla(" +
      Math.round(e) +
      ", " +
      B.transform(G(t)) +
      ", " +
      B.transform(G(s)) +
      ", " +
      G(q.transform(n)) +
      ")",
  },
  E = {
    test: (e) => K.test(e) || he.test(e) || L.test(e),
    parse: (e) =>
      K.test(e) ? K.parse(e) : L.test(e) ? L.parse(e) : he.parse(e),
    transform: (e) =>
      typeof e == "string"
        ? e
        : e.hasOwnProperty("red")
          ? K.transform(e)
          : L.transform(e),
  },
  Zt =
    /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function Ht(e) {
  var t, s;
  return (
    isNaN(e) &&
    typeof e == "string" &&
    (((t = e.match(Ee)) == null ? void 0 : t.length) || 0) +
      (((s = e.match(Zt)) == null ? void 0 : s.length) || 0) >
      0
  );
}
const at = "number",
  ot = "color",
  Jt = "var",
  Qt = "var(",
  Ne = "${}",
  es =
    /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function z(e) {
  const t = e.toString(),
    s = [],
    n = { color: [], number: [], var: [] },
    i = [];
  let r = 0;
  const o = t
    .replace(
      es,
      (l) => (
        E.test(l)
          ? (n.color.push(r), i.push(ot), s.push(E.parse(l)))
          : l.startsWith(Qt)
            ? (n.var.push(r), i.push(Jt), s.push(l))
            : (n.number.push(r), i.push(at), s.push(parseFloat(l))),
        ++r,
        Ne
      ),
    )
    .split(Ne);
  return { values: s, split: o, indexes: n, types: i };
}
function lt(e) {
  return z(e).values;
}
function ct(e) {
  const { split: t, types: s } = z(e),
    n = t.length;
  return (i) => {
    let r = "";
    for (let a = 0; a < n; a++)
      if (((r += t[a]), i[a] !== void 0)) {
        const o = s[a];
        o === at
          ? (r += G(i[a]))
          : o === ot
            ? (r += E.transform(i[a]))
            : (r += i[a]);
      }
    return r;
  };
}
const ts = (e) => (typeof e == "number" ? 0 : e);
function ss(e) {
  const t = lt(e);
  return ct(e)(t.map(ts));
}
const Z = { test: Ht, parse: lt, createTransformer: ct, getAnimatableNone: ss };
function le(e, t, s) {
  return (
    s < 0 && (s += 1),
    s > 1 && (s -= 1),
    s < 1 / 6
      ? e + (t - e) * 6 * s
      : s < 1 / 2
        ? t
        : s < 2 / 3
          ? e + (t - e) * (2 / 3 - s) * 6
          : e
  );
}
function ns({ hue: e, saturation: t, lightness: s, alpha: n }) {
  ((e /= 360), (t /= 100), (s /= 100));
  let i = 0,
    r = 0,
    a = 0;
  if (!t) i = r = a = s;
  else {
    const o = s < 0.5 ? s * (1 + t) : s + t - s * t,
      l = 2 * s - o;
    ((i = le(l, o, e + 1 / 3)), (r = le(l, o, e)), (a = le(l, o, e - 1 / 3)));
  }
  return {
    red: Math.round(i * 255),
    green: Math.round(r * 255),
    blue: Math.round(a * 255),
    alpha: n,
  };
}
function se(e, t) {
  return (s) => (s > 0 ? t : e);
}
const ae = (e, t, s) => e + (t - e) * s,
  ce = (e, t, s) => {
    const n = e * e,
      i = s * (t * t - n) + n;
    return i < 0 ? 0 : Math.sqrt(i);
  },
  is = [he, K, L],
  rs = (e) => is.find((t) => t.test(e));
function Ie(e) {
  const t = rs(e);
  if (!t) return !1;
  let s = t.parse(e);
  return (t === L && (s = ns(s)), s);
}
const Le = (e, t) => {
    const s = Ie(e),
      n = Ie(t);
    if (!s || !n) return se(e, t);
    const i = { ...s };
    return (r) => (
      (i.red = ce(s.red, n.red, r)),
      (i.green = ce(s.green, n.green, r)),
      (i.blue = ce(s.blue, n.blue, r)),
      (i.alpha = ae(s.alpha, n.alpha, r)),
      K.transform(i)
    );
  },
  de = new Set(["none", "hidden"]);
function as(e, t) {
  return de.has(e) ? (s) => (s <= 0 ? e : t) : (s) => (s >= 1 ? t : e);
}
function os(e, t) {
  return (s) => ae(e, t, s);
}
function ke(e) {
  return typeof e == "number"
    ? os
    : typeof e == "string"
      ? Se(e)
        ? se
        : E.test(e)
          ? Le
          : us
      : Array.isArray(e)
        ? ut
        : typeof e == "object"
          ? E.test(e)
            ? Le
            : ls
          : se;
}
function ut(e, t) {
  const s = [...e],
    n = s.length,
    i = e.map((r, a) => ke(r)(r, t[a]));
  return (r) => {
    for (let a = 0; a < n; a++) s[a] = i[a](r);
    return s;
  };
}
function ls(e, t) {
  const s = { ...e, ...t },
    n = {};
  for (const i in s)
    e[i] !== void 0 && t[i] !== void 0 && (n[i] = ke(e[i])(e[i], t[i]));
  return (i) => {
    for (const r in n) s[r] = n[r](i);
    return s;
  };
}
function cs(e, t) {
  const s = [],
    n = { color: 0, var: 0, number: 0 };
  for (let i = 0; i < t.values.length; i++) {
    const r = t.types[i],
      a = e.indexes[r][n[r]],
      o = e.values[a] ?? 0;
    ((s[i] = o), n[r]++);
  }
  return s;
}
const us = (e, t) => {
  const s = Z.createTransformer(t),
    n = z(e),
    i = z(t);
  return n.indexes.var.length === i.indexes.var.length &&
    n.indexes.color.length === i.indexes.color.length &&
    n.indexes.number.length >= i.indexes.number.length
    ? (de.has(e) && !i.values.length) || (de.has(t) && !n.values.length)
      ? as(e, t)
      : Me(ut(cs(n, i), i.values), s)
    : se(e, t);
};
function ft(e, t, s) {
  return typeof e == "number" && typeof t == "number" && typeof s == "number"
    ? ae(e, t, s)
    : ke(e)(e, t);
}
const fs = (e) => {
    const t = ({ timestamp: s }) => e(s);
    return {
      start: () => ee.update(t, !0),
      stop: () => _t(t),
      now: () => (te.isProcessing ? te.timestamp : k.now()),
    };
  },
  ht = (e, t, s = 10) => {
    let n = "";
    const i = Math.max(Math.round(t / s), 2);
    for (let r = 0; r < i; r++) n += e(r / (i - 1)) + ", ";
    return `linear(${n.substring(0, n.length - 2)})`;
  },
  ne = 2e4;
function De(e) {
  let t = 0;
  const s = 50;
  let n = e.next(t);
  for (; !n.done && t < ne; ) ((t += s), (n = e.next(t)));
  return t >= ne ? 1 / 0 : t;
}
function hs(e, t = 100, s) {
  const n = s({ ...e, keyframes: [0, t] }),
    i = Math.min(De(n), ne);
  return {
    type: "keyframes",
    ease: (r) => n.next(i * r).value / t,
    duration: P(i),
  };
}
const ds = 5;
function dt(e, t, s) {
  const n = Math.max(t - ds, 0);
  return et(s - e(n), t - n);
}
const b = {
    stiffness: 100,
    damping: 10,
    mass: 1,
    velocity: 0,
    duration: 800,
    bounce: 0.3,
    visualDuration: 0.3,
    restSpeed: { granular: 0.01, default: 2 },
    restDelta: { granular: 0.005, default: 0.5 },
    minDuration: 0.01,
    maxDuration: 10,
    minDamping: 0.05,
    maxDamping: 1,
  },
  ue = 0.001;
function ms({
  duration: e = b.duration,
  bounce: t = b.bounce,
  velocity: s = b.velocity,
  mass: n = b.mass,
}) {
  let i,
    r,
    a = 1 - t;
  ((a = I(b.minDamping, b.maxDamping, a)),
    (e = I(b.minDuration, b.maxDuration, P(e))),
    a < 1
      ? ((i = (c) => {
          const u = c * a,
            f = u * e,
            d = u - s,
            g = me(c, a),
            v = Math.exp(-f);
          return ue - (d / g) * v;
        }),
        (r = (c) => {
          const f = c * a * e,
            d = f * s + s,
            g = Math.pow(a, 2) * Math.pow(c, 2) * e,
            v = Math.exp(-f),
            y = me(Math.pow(c, 2), a);
          return ((-i(c) + ue > 0 ? -1 : 1) * ((d - g) * v)) / y;
        }))
      : ((i = (c) => {
          const u = Math.exp(-c * e),
            f = (c - s) * e + 1;
          return -ue + u * f;
        }),
        (r = (c) => {
          const u = Math.exp(-c * e),
            f = (s - c) * (e * e);
          return u * f;
        })));
  const o = 5 / e,
    l = gs(i, r, o);
  if (((e = _(e)), isNaN(l)))
    return { stiffness: b.stiffness, damping: b.damping, duration: e };
  {
    const c = Math.pow(l, 2) * n;
    return { stiffness: c, damping: a * 2 * Math.sqrt(n * c), duration: e };
  }
}
const ps = 12;
function gs(e, t, s) {
  let n = s;
  for (let i = 1; i < ps; i++) n = n - e(n) / t(n);
  return n;
}
function me(e, t) {
  return e * Math.sqrt(1 - t * t);
}
const ys = ["duration", "bounce"],
  Ts = ["stiffness", "damping", "mass"];
function Be(e, t) {
  return t.some((s) => e[s] !== void 0);
}
function bs(e) {
  let t = {
    velocity: b.velocity,
    stiffness: b.stiffness,
    damping: b.damping,
    mass: b.mass,
    isResolvedFromDuration: !1,
    ...e,
  };
  if (!Be(e, Ts) && Be(e, ys))
    if (e.visualDuration) {
      const s = e.visualDuration,
        n = (2 * Math.PI) / (s * 1.2),
        i = n * n,
        r = 2 * I(0.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(i);
      t = { ...t, mass: b.mass, stiffness: i, damping: r };
    } else {
      const s = ms(e);
      ((t = { ...t, ...s, mass: b.mass }), (t.isResolvedFromDuration = !0));
    }
  return t;
}
function ie(e = b.visualDuration, t = b.bounce) {
  const s =
    typeof e != "object"
      ? { visualDuration: e, keyframes: [0, 1], bounce: t }
      : e;
  let { restSpeed: n, restDelta: i } = s;
  const r = s.keyframes[0],
    a = s.keyframes[s.keyframes.length - 1],
    o = { done: !1, value: r },
    {
      stiffness: l,
      damping: c,
      mass: u,
      duration: f,
      velocity: d,
      isResolvedFromDuration: g,
    } = bs({ ...s, velocity: -P(s.velocity || 0) }),
    v = d || 0,
    y = c / (2 * Math.sqrt(l * u)),
    x = a - r,
    M = P(Math.sqrt(l / u)),
    D = Math.abs(x) < 5;
  (n || (n = D ? b.restSpeed.granular : b.restSpeed.default),
    i || (i = D ? b.restDelta.granular : b.restDelta.default));
  let T;
  if (y < 1) {
    const m = me(M, y);
    T = (w) => {
      const S = Math.exp(-y * M * w);
      return (
        a - S * (((v + y * M * x) / m) * Math.sin(m * w) + x * Math.cos(m * w))
      );
    };
  } else if (y === 1) T = (m) => a - Math.exp(-M * m) * (x + (v + M * x) * m);
  else {
    const m = M * Math.sqrt(y * y - 1);
    T = (w) => {
      const S = Math.exp(-y * M * w),
        p = Math.min(m * w, 300);
      return (
        a - (S * ((v + y * M * x) * Math.sinh(p) + m * x * Math.cosh(p))) / m
      );
    };
  }
  const A = {
    calculatedDuration: (g && f) || null,
    next: (m) => {
      const w = T(m);
      if (g) o.done = m >= f;
      else {
        let S = m === 0 ? v : 0;
        y < 1 && (S = m === 0 ? _(v) : dt(T, m, w));
        const p = Math.abs(S) <= n,
          F = Math.abs(a - w) <= i;
        o.done = p && F;
      }
      return ((o.value = o.done ? a : w), o);
    },
    toString: () => {
      const m = Math.min(De(A), ne),
        w = ht((S) => A.next(m * S).value, m, 30);
      return m + "ms " + w;
    },
    toTransition: () => {},
  };
  return A;
}
ie.applyToOptions = (e) => {
  const t = hs(e, 100, ie);
  return (
    (e.ease = t.ease),
    (e.duration = _(t.duration)),
    (e.type = "keyframes"),
    e
  );
};
function pe({
  keyframes: e,
  velocity: t = 0,
  power: s = 0.8,
  timeConstant: n = 325,
  bounceDamping: i = 10,
  bounceStiffness: r = 500,
  modifyTarget: a,
  min: o,
  max: l,
  restDelta: c = 0.5,
  restSpeed: u,
}) {
  const f = e[0],
    d = { done: !1, value: f },
    g = (p) => (o !== void 0 && p < o) || (l !== void 0 && p > l),
    v = (p) =>
      o === void 0
        ? l
        : l === void 0 || Math.abs(o - p) < Math.abs(l - p)
          ? o
          : l;
  let y = s * t;
  const x = f + y,
    M = a === void 0 ? x : a(x);
  M !== x && (y = M - f);
  const D = (p) => -y * Math.exp(-p / n),
    T = (p) => M + D(p),
    A = (p) => {
      const F = D(p),
        V = T(p);
      ((d.done = Math.abs(F) <= c), (d.value = d.done ? M : V));
    };
  let m, w;
  const S = (p) => {
    g(d.value) &&
      ((m = p),
      (w = ie({
        keyframes: [d.value, v(d.value)],
        velocity: dt(T, p, d.value),
        damping: i,
        stiffness: r,
        restDelta: c,
        restSpeed: u,
      })));
  };
  return (
    S(0),
    {
      calculatedDuration: null,
      next: (p) => {
        let F = !1;
        return (
          !w && m === void 0 && ((F = !0), A(p), S(p)),
          m !== void 0 && p >= m ? w.next(p - m) : (!F && A(p), d)
        );
      },
    }
  );
}
function vs(e, t, s) {
  const n = [],
    i = s || $.mix || ft,
    r = e.length - 1;
  for (let a = 0; a < r; a++) {
    let o = i(e[a], e[a + 1]);
    if (t) {
      const l = Array.isArray(t) ? t[a] || re : t;
      o = Me(l, o);
    }
    n.push(o);
  }
  return n;
}
function xs(e, t, { clamp: s = !0, ease: n, mixer: i } = {}) {
  const r = e.length;
  if ((tt(r === t.length), r === 1)) return () => t[0];
  if (r === 2 && t[0] === t[1]) return () => t[1];
  const a = e[0] === e[1];
  e[0] > e[r - 1] && ((e = [...e].reverse()), (t = [...t].reverse()));
  const o = vs(t, n, i),
    l = o.length,
    c = (u) => {
      if (a && u < e[0]) return t[0];
      let f = 0;
      if (l > 1) for (; f < e.length - 2 && !(u < e[f + 1]); f++);
      const d = st(e[f], e[f + 1], u);
      return o[f](d);
    };
  return s ? (u) => c(I(e[0], e[r - 1], u)) : c;
}
function ws(e, t) {
  const s = e[e.length - 1];
  for (let n = 1; n <= t; n++) {
    const i = st(0, t, n);
    e.push(ae(s, 1, i));
  }
}
function Ms(e) {
  const t = [0];
  return (ws(t, e.length - 1), t);
}
function As(e, t) {
  return e.map((s) => s * t);
}
function Ss(e, t) {
  return e.map(() => t || Vt).splice(0, e.length - 1);
}
function U({
  duration: e = 300,
  keyframes: t,
  times: s,
  ease: n = "easeInOut",
}) {
  const i = Dt(n) ? n.map(Ke) : Ke(n),
    r = { done: !1, value: t[0] },
    a = As(s && s.length === t.length ? s : Ms(t), e),
    o = xs(a, t, { ease: Array.isArray(i) ? i : Ss(t, i) });
  return {
    calculatedDuration: e,
    next: (l) => ((r.value = o(l)), (r.done = l >= e), r),
  };
}
const Es = (e) => e !== null;
function Ve(e, { repeat: t, repeatType: s = "loop" }, n, i = 1) {
  const r = e.filter(Es),
    o = i < 0 || (t && s !== "loop" && t % 2 === 1) ? 0 : r.length - 1;
  return !o || n === void 0 ? r[o] : n;
}
const Fs = { decay: pe, inertia: pe, tween: U, keyframes: U, spring: ie };
function mt(e) {
  typeof e.type == "string" && (e.type = Fs[e.type]);
}
class Pe {
  constructor() {
    ((this.count = 0), this.updateFinished());
  }
  get finished() {
    return this._finished;
  }
  updateFinished() {
    (this.count++,
      (this._finished = new Promise((t) => {
        this.resolve = t;
      })));
  }
  notifyFinished() {
    this.resolve();
  }
  then(t, s) {
    return this.finished.then(t, s);
  }
}
const ks = (e) => e / 100;
class pt extends Pe {
  constructor(t) {
    (super(),
      (this.state = "idle"),
      (this.startTime = null),
      (this.isStopped = !1),
      (this.currentTime = 0),
      (this.holdTime = null),
      (this.playbackSpeed = 1),
      (this.stop = () => {
        const { motionValue: s } = this.options;
        if (
          (s && s.updatedAt !== k.now() && this.tick(k.now()),
          (this.isStopped = !0),
          this.state === "idle")
        )
          return;
        this.teardown();
        const { onStop: n } = this.options;
        n && n();
      }),
      (this.options = t),
      this.initAnimation(),
      this.play(),
      t.autoplay === !1 && this.pause());
  }
  initAnimation() {
    const { options: t } = this;
    mt(t);
    const {
      type: s = U,
      repeat: n = 0,
      repeatDelay: i = 0,
      repeatType: r,
      velocity: a = 0,
    } = t;
    let { keyframes: o } = t;
    const l = s || U;
    l !== U &&
      typeof o[0] != "number" &&
      ((this.mixKeyframes = Me(ks, ft(o[0], o[1]))), (o = [0, 100]));
    const c = l({ ...t, keyframes: o });
    (r === "mirror" &&
      (this.mirroredGenerator = l({
        ...t,
        keyframes: [...o].reverse(),
        velocity: -a,
      })),
      c.calculatedDuration === null && (c.calculatedDuration = De(c)));
    const { calculatedDuration: u } = c;
    ((this.calculatedDuration = u),
      (this.resolvedDuration = u + i),
      (this.totalDuration = this.resolvedDuration * (n + 1) - i),
      (this.generator = c));
  }
  updateTime(t) {
    const s = Math.round(t - this.startTime) * this.playbackSpeed;
    this.holdTime !== null
      ? (this.currentTime = this.holdTime)
      : (this.currentTime = s);
  }
  tick(t, s = !1) {
    const {
      generator: n,
      totalDuration: i,
      mixKeyframes: r,
      mirroredGenerator: a,
      resolvedDuration: o,
      calculatedDuration: l,
    } = this;
    if (this.startTime === null) return n.next(0);
    const {
      delay: c = 0,
      keyframes: u,
      repeat: f,
      repeatType: d,
      repeatDelay: g,
      type: v,
      onUpdate: y,
      finalKeyframe: x,
    } = this.options;
    (this.speed > 0
      ? (this.startTime = Math.min(this.startTime, t))
      : this.speed < 0 &&
        (this.startTime = Math.min(t - i / this.speed, this.startTime)),
      s ? (this.currentTime = t) : this.updateTime(t));
    const M = this.currentTime - c * (this.playbackSpeed >= 0 ? 1 : -1),
      D = this.playbackSpeed >= 0 ? M < 0 : M > i;
    ((this.currentTime = Math.max(M, 0)),
      this.state === "finished" &&
        this.holdTime === null &&
        (this.currentTime = i));
    let T = this.currentTime,
      A = n;
    if (f) {
      const p = Math.min(this.currentTime, i) / o;
      let F = Math.floor(p),
        V = p % 1;
      (!V && p >= 1 && (V = 1),
        V === 1 && F--,
        (F = Math.min(F, f + 1)),
        !!(F % 2) &&
          (d === "reverse"
            ? ((V = 1 - V), g && (V -= g / o))
            : d === "mirror" && (A = a)),
        (T = I(0, 1, V) * o));
    }
    const m = D ? { done: !1, value: u[0] } : A.next(T);
    r && (m.value = r(m.value));
    let { done: w } = m;
    !D &&
      l !== null &&
      (w =
        this.playbackSpeed >= 0
          ? this.currentTime >= i
          : this.currentTime <= 0);
    const S =
      this.holdTime === null &&
      (this.state === "finished" || (this.state === "running" && w));
    return (
      S && v !== pe && (m.value = Ve(u, this.options, x, this.speed)),
      y && y(m.value),
      S && this.finish(),
      m
    );
  }
  then(t, s) {
    return this.finished.then(t, s);
  }
  get duration() {
    return P(this.calculatedDuration);
  }
  get time() {
    return P(this.currentTime);
  }
  set time(t) {
    ((t = _(t)),
      (this.currentTime = t),
      this.startTime === null ||
      this.holdTime !== null ||
      this.playbackSpeed === 0
        ? (this.holdTime = t)
        : this.driver &&
          (this.startTime = this.driver.now() - t / this.playbackSpeed));
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(t) {
    this.updateTime(k.now());
    const s = this.playbackSpeed !== t;
    ((this.playbackSpeed = t), s && (this.time = P(this.currentTime)));
  }
  play() {
    if (this.isStopped) return;
    const { driver: t = fs, onPlay: s, startTime: n } = this.options;
    (this.driver || (this.driver = t((r) => this.tick(r))), s && s());
    const i = this.driver.now();
    (this.state === "finished"
      ? (this.updateFinished(), (this.startTime = i))
      : this.holdTime !== null
        ? (this.startTime = i - this.holdTime)
        : this.startTime || (this.startTime = n ?? i),
      this.state === "finished" &&
        this.speed < 0 &&
        (this.startTime += this.calculatedDuration),
      (this.holdTime = null),
      (this.state = "running"),
      this.driver.start());
  }
  pause() {
    ((this.state = "paused"),
      this.updateTime(k.now()),
      (this.holdTime = this.currentTime));
  }
  complete() {
    (this.state !== "running" && this.play(),
      (this.state = "finished"),
      (this.holdTime = null));
  }
  finish() {
    (this.teardown(), (this.state = "finished"));
    const { onComplete: t } = this.options;
    t && t();
  }
  cancel() {
    ((this.holdTime = null),
      (this.startTime = 0),
      this.tick(0),
      this.teardown());
  }
  teardown() {
    (this.notifyFinished(),
      (this.state = "idle"),
      this.stopDriver(),
      (this.startTime = this.holdTime = null));
  }
  stopDriver() {
    this.driver && (this.driver.stop(), (this.driver = void 0));
  }
  sample(t) {
    return ((this.startTime = 0), this.tick(t, !0));
  }
  attachTimeline(t) {
    return (
      this.options.allowFlatten &&
        ((this.options.type = "keyframes"),
        (this.options.ease = "linear"),
        this.initAnimation()),
      t.observe(this)
    );
  }
}
function Ds(e) {
  for (let t = 1; t < e.length; t++) e[t] ?? (e[t] = e[t - 1]);
}
const C = (e) => (e * 180) / Math.PI,
  ge = (e) => {
    const t = C(Math.atan2(e[1], e[0]));
    return ye(t);
  },
  Vs = {
    x: 4,
    y: 5,
    translateX: 4,
    translateY: 5,
    scaleX: 0,
    scaleY: 3,
    scale: (e) => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
    rotate: ge,
    rotateZ: ge,
    skewX: (e) => C(Math.atan(e[1])),
    skewY: (e) => C(Math.atan(e[2])),
    skew: (e) => (Math.abs(e[1]) + Math.abs(e[2])) / 2,
  },
  ye = (e) => ((e = e % 360), e < 0 && (e += 360), e),
  _e = ge,
  We = (e) => Math.sqrt(e[0] * e[0] + e[1] * e[1]),
  Ye = (e) => Math.sqrt(e[4] * e[4] + e[5] * e[5]),
  Ps = {
    x: 12,
    y: 13,
    z: 14,
    translateX: 12,
    translateY: 13,
    translateZ: 14,
    scaleX: We,
    scaleY: Ye,
    scale: (e) => (We(e) + Ye(e)) / 2,
    rotateX: (e) => ye(C(Math.atan2(e[6], e[5]))),
    rotateY: (e) => ye(C(Math.atan2(-e[2], e[0]))),
    rotateZ: _e,
    rotate: _e,
    skewX: (e) => C(Math.atan(e[4])),
    skewY: (e) => C(Math.atan(e[1])),
    skew: (e) => (Math.abs(e[1]) + Math.abs(e[4])) / 2,
  };
function Xe(e) {
  return e.includes("scale") ? 1 : 0;
}
function Te(e, t) {
  if (!e || e === "none") return Xe(t);
  const s = e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let n, i;
  if (s) ((n = Ps), (i = s));
  else {
    const o = e.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    ((n = Vs), (i = o));
  }
  if (!i) return Xe(t);
  const r = n[t],
    a = i[1].split(",").map(Rs);
  return typeof r == "function" ? r(a) : a[r];
}
const Dn = (e, t) => {
  const { transform: s = "none" } = getComputedStyle(e);
  return Te(s, t);
};
function Rs(e) {
  return parseFloat(e.trim());
}
const Re = [
    "transformPerspective",
    "x",
    "y",
    "z",
    "translateX",
    "translateY",
    "translateZ",
    "scale",
    "scaleX",
    "scaleY",
    "rotate",
    "rotateX",
    "rotateY",
    "rotateZ",
    "skew",
    "skewX",
    "skewY",
  ],
  Vn = new Set(Re),
  Ge = (e) => e === W || e === h,
  Ks = new Set(["x", "y", "z"]),
  Cs = Re.filter((e) => !Ks.has(e));
function Os(e) {
  const t = [];
  return (
    Cs.forEach((s) => {
      const n = e.getValue(s);
      n !== void 0 &&
        (t.push([s, n.get()]), n.set(s.startsWith("scale") ? 1 : 0));
    }),
    t
  );
}
const O = {
  width: ({ x: e }, { paddingLeft: t = "0", paddingRight: s = "0" }) =>
    e.max - e.min - parseFloat(t) - parseFloat(s),
  height: ({ y: e }, { paddingTop: t = "0", paddingBottom: s = "0" }) =>
    e.max - e.min - parseFloat(t) - parseFloat(s),
  top: (e, { top: t }) => parseFloat(t),
  left: (e, { left: t }) => parseFloat(t),
  bottom: ({ y: e }, { top: t }) => parseFloat(t) + (e.max - e.min),
  right: ({ x: e }, { left: t }) => parseFloat(t) + (e.max - e.min),
  x: (e, { transform: t }) => Te(t, "x"),
  y: (e, { transform: t }) => Te(t, "y"),
};
O.translateX = O.x;
O.translateY = O.y;
const N = new Set();
let be = !1,
  ve = !1,
  xe = !1;
function gt() {
  if (ve) {
    const e = Array.from(N).filter((n) => n.needsMeasurement),
      t = new Set(e.map((n) => n.element)),
      s = new Map();
    (t.forEach((n) => {
      const i = Os(n);
      i.length && (s.set(n, i), n.render());
    }),
      e.forEach((n) => n.measureInitialState()),
      t.forEach((n) => {
        n.render();
        const i = s.get(n);
        i &&
          i.forEach(([r, a]) => {
            var o;
            (o = n.getValue(r)) == null || o.set(a);
          });
      }),
      e.forEach((n) => n.measureEndState()),
      e.forEach((n) => {
        n.suspendedScrollY !== void 0 && window.scrollTo(0, n.suspendedScrollY);
      }));
  }
  ((ve = !1), (be = !1), N.forEach((e) => e.complete(xe)), N.clear());
}
function yt() {
  N.forEach((e) => {
    (e.readKeyframes(), e.needsMeasurement && (ve = !0));
  });
}
function Ns() {
  ((xe = !0), yt(), gt(), (xe = !1));
}
class Tt {
  constructor(t, s, n, i, r, a = !1) {
    ((this.isComplete = !1),
      (this.isAsync = !1),
      (this.needsMeasurement = !1),
      (this.isScheduled = !1),
      (this.unresolvedKeyframes = [...t]),
      (this.onComplete = s),
      (this.name = n),
      (this.motionValue = i),
      (this.element = r),
      (this.isAsync = a));
  }
  scheduleResolve() {
    ((this.isScheduled = !0),
      this.isAsync
        ? (N.add(this), be || ((be = !0), ee.read(yt), ee.resolveKeyframes(gt)))
        : (this.readKeyframes(), this.complete()));
  }
  readKeyframes() {
    const {
      unresolvedKeyframes: t,
      name: s,
      element: n,
      motionValue: i,
    } = this;
    if (t[0] === null) {
      const r = i == null ? void 0 : i.get(),
        a = t[t.length - 1];
      if (r !== void 0) t[0] = r;
      else if (n && s) {
        const o = n.readValue(s, a);
        o != null && (t[0] = o);
      }
      (t[0] === void 0 && (t[0] = a), i && r === void 0 && i.set(t[0]));
    }
    Ds(t);
  }
  setFinalKeyframe() {}
  measureInitialState() {}
  renderEndStyles() {}
  measureEndState() {}
  complete(t = !1) {
    ((this.isComplete = !0),
      this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, t),
      N.delete(this));
  }
  cancel() {
    this.isComplete || ((this.isScheduled = !1), N.delete(this));
  }
  resume() {
    this.isComplete || this.scheduleResolve();
  }
}
const Is = (e) => e.startsWith("--");
function Ls(e, t, s) {
  Is(t) ? e.style.setProperty(t, s) : (e.style[t] = s);
}
const Bs = Ae(() => window.ScrollTimeline !== void 0),
  _s = {};
function Ws(e, t) {
  const s = Ae(e);
  return () => _s[t] ?? s();
}
const bt = Ws(() => {
    try {
      document
        .createElement("div")
        .animate({ opacity: 0 }, { easing: "linear(0, 1)" });
    } catch {
      return !1;
    }
    return !0;
  }, "linearEasing"),
  Y = ([e, t, s, n]) => `cubic-bezier(${e}, ${t}, ${s}, ${n})`,
  Ue = {
    linear: "linear",
    ease: "ease",
    easeIn: "ease-in",
    easeOut: "ease-out",
    easeInOut: "ease-in-out",
    circIn: Y([0, 0.65, 0.55, 1]),
    circOut: Y([0.55, 0, 1, 0.45]),
    backIn: Y([0.31, 0.01, 0.66, -0.59]),
    backOut: Y([0.33, 1.53, 0.69, 0.99]),
  };
function vt(e, t) {
  if (e)
    return typeof e == "function"
      ? bt()
        ? ht(e, t)
        : "ease-out"
      : Pt(e)
        ? Y(e)
        : Array.isArray(e)
          ? e.map((s) => vt(s, t) || Ue.easeOut)
          : Ue[e];
}
function Ys(
  e,
  t,
  s,
  {
    delay: n = 0,
    duration: i = 300,
    repeat: r = 0,
    repeatType: a = "loop",
    ease: o = "easeOut",
    times: l,
  } = {},
  c = void 0,
) {
  const u = { [t]: s };
  l && (u.offset = l);
  const f = vt(o, i);
  Array.isArray(f) && (u.easing = f);
  const d = {
    delay: n,
    duration: i,
    easing: Array.isArray(f) ? "linear" : f,
    fill: "both",
    iterations: r + 1,
    direction: a === "reverse" ? "alternate" : "normal",
  };
  return (c && (d.pseudoElement = c), e.animate(u, d));
}
function xt(e) {
  return typeof e == "function" && "applyToOptions" in e;
}
function Xs({ type: e, ...t }) {
  return xt(e) && bt()
    ? e.applyToOptions(t)
    : (t.duration ?? (t.duration = 300), t.ease ?? (t.ease = "easeOut"), t);
}
class Gs extends Pe {
  constructor(t) {
    if ((super(), (this.finishedTime = null), (this.isStopped = !1), !t))
      return;
    const {
      element: s,
      name: n,
      keyframes: i,
      pseudoElement: r,
      allowFlatten: a = !1,
      finalKeyframe: o,
      onComplete: l,
    } = t;
    ((this.isPseudoElement = !!r),
      (this.allowFlatten = a),
      (this.options = t),
      tt(typeof t.type != "string"));
    const c = Xs(t);
    ((this.animation = Ys(s, n, i, c, r)),
      c.autoplay === !1 && this.animation.pause(),
      (this.animation.onfinish = () => {
        if (((this.finishedTime = this.time), !r)) {
          const u = Ve(i, this.options, o, this.speed);
          (this.updateMotionValue ? this.updateMotionValue(u) : Ls(s, n, u),
            this.animation.cancel());
        }
        (l == null || l(), this.notifyFinished());
      }),
      (this.animation.oncancel = () => this.notifyFinished()));
  }
  play() {
    this.isStopped ||
      (this.animation.play(),
      this.state === "finished" && this.updateFinished());
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    var t, s;
    (s = (t = this.animation).finish) == null || s.call(t);
  }
  cancel() {
    try {
      this.animation.cancel();
    } catch {}
  }
  stop() {
    if (this.isStopped) return;
    this.isStopped = !0;
    const { state: t } = this;
    t === "idle" ||
      t === "finished" ||
      (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(),
      this.isPseudoElement || this.cancel());
  }
  commitStyles() {
    var t, s;
    this.isPseudoElement ||
      (s = (t = this.animation).commitStyles) == null ||
      s.call(t);
  }
  get duration() {
    var s, n;
    const t =
      ((n =
        (s = this.animation.effect) == null ? void 0 : s.getComputedTiming) ==
      null
        ? void 0
        : n.call(s).duration) || 0;
    return P(Number(t));
  }
  get time() {
    return P(Number(this.animation.currentTime) || 0);
  }
  set time(t) {
    ((this.finishedTime = null), (this.animation.currentTime = _(t)));
  }
  get speed() {
    return this.animation.playbackRate;
  }
  set speed(t) {
    (t < 0 && (this.finishedTime = null), (this.animation.playbackRate = t));
  }
  get state() {
    return this.finishedTime !== null ? "finished" : this.animation.playState;
  }
  get startTime() {
    return Number(this.animation.startTime);
  }
  set startTime(t) {
    this.animation.startTime = t;
  }
  attachTimeline({ timeline: t, observe: s }) {
    var n;
    return (
      this.allowFlatten &&
        ((n = this.animation.effect) == null ||
          n.updateTiming({ easing: "linear" })),
      (this.animation.onfinish = null),
      t && Bs() ? ((this.animation.timeline = t), re) : s(this)
    );
  }
}
const wt = { anticipate: Rt, backInOut: Kt, circInOut: Ct };
function Us(e) {
  return e in wt;
}
function $s(e) {
  typeof e.ease == "string" && Us(e.ease) && (e.ease = wt[e.ease]);
}
const $e = 10;
class qs extends Gs {
  constructor(t) {
    ($s(t),
      mt(t),
      super(t),
      t.startTime && (this.startTime = t.startTime),
      (this.options = t));
  }
  updateMotionValue(t) {
    const {
      motionValue: s,
      onUpdate: n,
      onComplete: i,
      element: r,
      ...a
    } = this.options;
    if (!s) return;
    if (t !== void 0) {
      s.set(t);
      return;
    }
    const o = new pt({ ...a, autoplay: !1 }),
      l = _(this.finishedTime ?? this.time);
    (s.setWithVelocity(o.sample(l - $e).value, o.sample(l).value, $e),
      o.stop());
  }
}
const qe = (e, t) =>
  t === "zIndex"
    ? !1
    : !!(
        typeof e == "number" ||
        Array.isArray(e) ||
        (typeof e == "string" &&
          (Z.test(e) || e === "0") &&
          !e.startsWith("url("))
      );
function zs(e) {
  const t = e[0];
  if (e.length === 1) return !0;
  for (let s = 0; s < e.length; s++) if (e[s] !== t) return !0;
}
function js(e, t, s, n) {
  const i = e[0];
  if (i === null) return !1;
  if (t === "display" || t === "visibility") return !0;
  const r = e[e.length - 1],
    a = qe(i, t),
    o = qe(r, t);
  return !a || !o ? !1 : zs(e) || ((s === "spring" || xt(s)) && n);
}
const Zs = new Set(["opacity", "clipPath", "filter", "transform"]),
  Hs = Ae(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function Js(e) {
  const {
    motionValue: t,
    name: s,
    repeatDelay: n,
    repeatType: i,
    damping: r,
    type: a,
  } = e;
  if (!t || !t.owner || !(t.owner.current instanceof HTMLElement)) return !1;
  const { onUpdate: o, transformTemplate: l } = t.owner.getProps();
  return (
    Hs() &&
    s &&
    Zs.has(s) &&
    (s !== "transform" || !l) &&
    !o &&
    !n &&
    i !== "mirror" &&
    r !== 0 &&
    a !== "inertia"
  );
}
const Qs = 40;
class Pn extends Pe {
  constructor({
    autoplay: t = !0,
    delay: s = 0,
    type: n = "keyframes",
    repeat: i = 0,
    repeatDelay: r = 0,
    repeatType: a = "loop",
    keyframes: o,
    name: l,
    motionValue: c,
    element: u,
    ...f
  }) {
    var v;
    (super(),
      (this.stop = () => {
        var y, x;
        this._animation
          ? (this._animation.stop(),
            (y = this.stopTimeline) == null || y.call(this))
          : (x = this.keyframeResolver) == null || x.cancel();
      }),
      (this.createdAt = k.now()));
    const d = {
        autoplay: t,
        delay: s,
        type: n,
        repeat: i,
        repeatDelay: r,
        repeatType: a,
        name: l,
        motionValue: c,
        element: u,
        ...f,
      },
      g = (u == null ? void 0 : u.KeyframeResolver) || Tt;
    ((this.keyframeResolver = new g(
      o,
      (y, x, M) => this.onKeyframesResolved(y, x, d, !M),
      l,
      c,
      u,
    )),
      (v = this.keyframeResolver) == null || v.scheduleResolve());
  }
  onKeyframesResolved(t, s, n, i) {
    this.keyframeResolver = void 0;
    const {
      name: r,
      type: a,
      velocity: o,
      delay: l,
      isHandoff: c,
      onUpdate: u,
    } = n;
    ((this.resolvedAt = k.now()),
      js(t, r, a, o) ||
        (($.instantAnimations || !l) && (u == null || u(Ve(t, n, s))),
        (t[0] = t[t.length - 1]),
        (n.duration = 0),
        (n.repeat = 0)));
    const d = {
        startTime: i
          ? this.resolvedAt
            ? this.resolvedAt - this.createdAt > Qs
              ? this.resolvedAt
              : this.createdAt
            : this.createdAt
          : void 0,
        finalKeyframe: s,
        ...n,
        keyframes: t,
      },
      g =
        !c && Js(d)
          ? new qs({ ...d, element: d.motionValue.owner.current })
          : new pt(d);
    (g.finished.then(() => this.notifyFinished()).catch(re),
      this.pendingTimeline &&
        ((this.stopTimeline = g.attachTimeline(this.pendingTimeline)),
        (this.pendingTimeline = void 0)),
      (this._animation = g));
  }
  get finished() {
    return this._animation ? this.animation.finished : this._finished;
  }
  then(t, s) {
    return this.finished.finally(t).then(() => {});
  }
  get animation() {
    return (this._animation || Ns(), this._animation);
  }
  get duration() {
    return this.animation.duration;
  }
  get time() {
    return this.animation.time;
  }
  set time(t) {
    this.animation.time = t;
  }
  get speed() {
    return this.animation.speed;
  }
  get state() {
    return this.animation.state;
  }
  set speed(t) {
    this.animation.speed = t;
  }
  get startTime() {
    return this.animation.startTime;
  }
  attachTimeline(t) {
    return (
      this._animation
        ? (this.stopTimeline = this.animation.attachTimeline(t))
        : (this.pendingTimeline = t),
      () => this.stop()
    );
  }
  play() {
    this.animation.play();
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.complete();
  }
  cancel() {
    this.animation.cancel();
  }
}
const en = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function tn(e) {
  const t = en.exec(e);
  if (!t) return [,];
  const [, s, n, i] = t;
  return [`--${s ?? n}`, i];
}
function Mt(e, t, s = 1) {
  const [n, i] = tn(e);
  if (!n) return;
  const r = window.getComputedStyle(t).getPropertyValue(n);
  if (r) {
    const a = r.trim();
    return Ot(a) ? parseFloat(a) : a;
  }
  return Se(i) ? Mt(i, t, s + 1) : i;
}
function Rn(e, t) {
  return (e == null ? void 0 : e[t]) ?? (e == null ? void 0 : e.default) ?? e;
}
const sn = new Set([
    "width",
    "height",
    "top",
    "left",
    "right",
    "bottom",
    ...Re,
  ]),
  nn = { test: (e) => e === "auto", parse: (e) => e },
  At = (e) => (t) => t.test(e),
  St = [W, h, B, R, jt, zt, nn],
  ze = (e) => St.find(At(e));
function rn(e) {
  return typeof e == "number"
    ? e === 0
    : e !== null
      ? e === "none" || e === "0" || Nt(e)
      : !0;
}
const an = new Set(["brightness", "contrast", "saturate", "opacity"]);
function on(e) {
  const [t, s] = e.slice(0, -1).split("(");
  if (t === "drop-shadow") return e;
  const [n] = s.match(Ee) || [];
  if (!n) return e;
  const i = s.replace(n, "");
  let r = an.has(t) ? 1 : 0;
  return (n !== s && (r *= 100), t + "(" + r + i + ")");
}
const ln = /\b([a-z-]*)\(.*?\)/gu,
  we = {
    ...Z,
    getAnimatableNone: (e) => {
      const t = e.match(ln);
      return t ? t.map(on).join(" ") : e;
    },
  },
  je = { ...W, transform: Math.round },
  cn = {
    rotate: R,
    rotateX: R,
    rotateY: R,
    rotateZ: R,
    scale: J,
    scaleX: J,
    scaleY: J,
    scaleZ: J,
    skew: R,
    skewX: R,
    skewY: R,
    distance: h,
    translateX: h,
    translateY: h,
    translateZ: h,
    x: h,
    y: h,
    z: h,
    perspective: h,
    transformPerspective: h,
    opacity: q,
    originX: Oe,
    originY: Oe,
    originZ: h,
  },
  un = {
    borderWidth: h,
    borderTopWidth: h,
    borderRightWidth: h,
    borderBottomWidth: h,
    borderLeftWidth: h,
    borderRadius: h,
    radius: h,
    borderTopLeftRadius: h,
    borderTopRightRadius: h,
    borderBottomRightRadius: h,
    borderBottomLeftRadius: h,
    width: h,
    maxWidth: h,
    height: h,
    maxHeight: h,
    top: h,
    right: h,
    bottom: h,
    left: h,
    padding: h,
    paddingTop: h,
    paddingRight: h,
    paddingBottom: h,
    paddingLeft: h,
    margin: h,
    marginTop: h,
    marginRight: h,
    marginBottom: h,
    marginLeft: h,
    backgroundPositionX: h,
    backgroundPositionY: h,
    ...cn,
    zIndex: je,
    fillOpacity: q,
    strokeOpacity: q,
    numOctaves: je,
  },
  fn = {
    ...un,
    color: E,
    backgroundColor: E,
    outlineColor: E,
    fill: E,
    stroke: E,
    borderColor: E,
    borderTopColor: E,
    borderRightColor: E,
    borderBottomColor: E,
    borderLeftColor: E,
    filter: we,
    WebkitFilter: we,
  },
  hn = (e) => fn[e];
function dn(e, t) {
  let s = hn(e);
  return (
    s !== we && (s = Z),
    s.getAnimatableNone ? s.getAnimatableNone(t) : void 0
  );
}
const mn = new Set(["auto", "none", "0"]);
function pn(e, t, s) {
  let n = 0,
    i;
  for (; n < e.length && !i; ) {
    const r = e[n];
    (typeof r == "string" && !mn.has(r) && z(r).values.length && (i = e[n]),
      n++);
  }
  if (i && s) for (const r of t) e[r] = dn(s, i);
}
class Kn extends Tt {
  constructor(t, s, n, i, r) {
    super(t, s, n, i, r, !0);
  }
  readKeyframes() {
    const { unresolvedKeyframes: t, element: s, name: n } = this;
    if (!s || !s.current) return;
    super.readKeyframes();
    for (let l = 0; l < t.length; l++) {
      let c = t[l];
      if (typeof c == "string" && ((c = c.trim()), Se(c))) {
        const u = Mt(c, s.current);
        (u !== void 0 && (t[l] = u),
          l === t.length - 1 && (this.finalKeyframe = c));
      }
    }
    if ((this.resolveNoneKeyframes(), !sn.has(n) || t.length !== 2)) return;
    const [i, r] = t,
      a = ze(i),
      o = ze(r);
    if (a !== o)
      if (Ge(a) && Ge(o))
        for (let l = 0; l < t.length; l++) {
          const c = t[l];
          typeof c == "string" && (t[l] = parseFloat(c));
        }
      else O[n] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: t, name: s } = this,
      n = [];
    for (let i = 0; i < t.length; i++) (t[i] === null || rn(t[i])) && n.push(i);
    n.length && pn(t, n, s);
  }
  measureInitialState() {
    const { element: t, unresolvedKeyframes: s, name: n } = this;
    if (!t || !t.current) return;
    (n === "height" && (this.suspendedScrollY = window.pageYOffset),
      (this.measuredOrigin = O[n](
        t.measureViewportBox(),
        window.getComputedStyle(t.current),
      )),
      (s[0] = this.measuredOrigin));
    const i = s[s.length - 1];
    i !== void 0 && t.getValue(n, i).jump(i, !1);
  }
  measureEndState() {
    var o;
    const { element: t, name: s, unresolvedKeyframes: n } = this;
    if (!t || !t.current) return;
    const i = t.getValue(s);
    i && i.jump(this.measuredOrigin, !1);
    const r = n.length - 1,
      a = n[r];
    ((n[r] = O[s](t.measureViewportBox(), window.getComputedStyle(t.current))),
      a !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = a),
      (o = this.removedTransforms) != null &&
        o.length &&
        this.removedTransforms.forEach(([l, c]) => {
          t.getValue(l).set(c);
        }),
      this.resolveNoneKeyframes());
  }
}
function gn(e, t, s) {
  if (e instanceof EventTarget) return [e];
  if (typeof e == "string") {
    const i = document.querySelectorAll(e);
    return i ? Array.from(i) : [];
  }
  return Array.from(e);
}
const { schedule: Cn, cancel: On } = nt(queueMicrotask, !1),
  yn = { x: !1, y: !1 };
function Et() {
  return yn.y;
}
function Ft(e, t) {
  const s = gn(e),
    n = new AbortController(),
    i = { passive: !0, ...t, signal: n.signal };
  return [s, i, () => n.abort()];
}
function Ze(e) {
  return !(e.pointerType === "touch" || Et());
}
function Nn(e, t, s = {}) {
  const [n, i, r] = Ft(e, s),
    a = (o) => {
      if (!Ze(o)) return;
      const { target: l } = o,
        c = t(l, o);
      if (typeof c != "function" || !l) return;
      const u = (f) => {
        Ze(f) && (c(f), l.removeEventListener("pointerleave", u));
      };
      l.addEventListener("pointerleave", u, i);
    };
  return (
    n.forEach((o) => {
      o.addEventListener("pointerenter", a, i);
    }),
    r
  );
}
const kt = (e, t) => (t ? (e === t ? !0 : kt(e, t.parentElement)) : !1),
  Tn = (e) =>
    e.pointerType === "mouse"
      ? typeof e.button != "number" || e.button <= 0
      : e.isPrimary !== !1,
  bn = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]);
function vn(e) {
  return bn.has(e.tagName) || e.tabIndex !== -1;
}
const X = new WeakSet();
function He(e) {
  return (t) => {
    t.key === "Enter" && e(t);
  };
}
function fe(e, t) {
  e.dispatchEvent(
    new PointerEvent("pointer" + t, { isPrimary: !0, bubbles: !0 }),
  );
}
const xn = (e, t) => {
  const s = e.currentTarget;
  if (!s) return;
  const n = He(() => {
    if (X.has(s)) return;
    fe(s, "down");
    const i = He(() => {
        fe(s, "up");
      }),
      r = () => fe(s, "cancel");
    (s.addEventListener("keyup", i, t), s.addEventListener("blur", r, t));
  });
  (s.addEventListener("keydown", n, t),
    s.addEventListener("blur", () => s.removeEventListener("keydown", n), t));
};
function Je(e) {
  return Tn(e) && !Et();
}
function In(e, t, s = {}) {
  const [n, i, r] = Ft(e, s),
    a = (o) => {
      const l = o.currentTarget;
      if (!Je(o) || X.has(l)) return;
      X.add(l);
      const c = t(l, o),
        u = (g, v) => {
          (window.removeEventListener("pointerup", f),
            window.removeEventListener("pointercancel", d),
            !(!Je(g) || !X.has(l)) &&
              (X.delete(l), typeof c == "function" && c(g, { success: v })));
        },
        f = (g) => {
          u(
            g,
            l === window ||
              l === document ||
              s.useGlobalTarget ||
              kt(l, g.target),
          );
        },
        d = (g) => {
          u(g, !1);
        };
      (window.addEventListener("pointerup", f, i),
        window.addEventListener("pointercancel", d, i));
    };
  return (
    n.forEach((o) => {
      ((s.useGlobalTarget ? window : o).addEventListener("pointerdown", a, i),
        o instanceof HTMLElement &&
          (o.addEventListener("focus", (c) => xn(c, i)),
          !vn(o) && !o.hasAttribute("tabindex") && (o.tabIndex = 0)));
    }),
    r
  );
}
const Qe = 30,
  wn = (e) => !isNaN(parseFloat(e));
class Mn {
  constructor(t, s = {}) {
    ((this.version = "__VERSION__"),
      (this.canTrackVelocity = null),
      (this.events = {}),
      (this.updateAndNotify = (n, i = !0) => {
        var a, o;
        const r = k.now();
        (this.updatedAt !== r && this.setPrevFrameValue(),
          (this.prev = this.current),
          this.setCurrent(n),
          this.current !== this.prev &&
            ((a = this.events.change) == null || a.notify(this.current)),
          i &&
            ((o = this.events.renderRequest) == null ||
              o.notify(this.current)));
      }),
      (this.hasAnimated = !1),
      this.setCurrent(t),
      (this.owner = s.owner));
  }
  setCurrent(t) {
    ((this.current = t),
      (this.updatedAt = k.now()),
      this.canTrackVelocity === null &&
        t !== void 0 &&
        (this.canTrackVelocity = wn(this.current)));
  }
  setPrevFrameValue(t = this.current) {
    ((this.prevFrameValue = t), (this.prevUpdatedAt = this.updatedAt));
  }
  onChange(t) {
    return this.on("change", t);
  }
  on(t, s) {
    this.events[t] || (this.events[t] = new It());
    const n = this.events[t].add(s);
    return t === "change"
      ? () => {
          (n(),
            ee.read(() => {
              this.events.change.getSize() || this.stop();
            }));
        }
      : n;
  }
  clearListeners() {
    for (const t in this.events) this.events[t].clear();
  }
  attach(t, s) {
    ((this.passiveEffect = t), (this.stopPassiveEffect = s));
  }
  set(t, s = !0) {
    !s || !this.passiveEffect
      ? this.updateAndNotify(t, s)
      : this.passiveEffect(t, this.updateAndNotify);
  }
  setWithVelocity(t, s, n) {
    (this.set(s),
      (this.prev = void 0),
      (this.prevFrameValue = t),
      (this.prevUpdatedAt = this.updatedAt - n));
  }
  jump(t, s = !0) {
    (this.updateAndNotify(t),
      (this.prev = t),
      (this.prevUpdatedAt = this.prevFrameValue = void 0),
      s && this.stop(),
      this.stopPassiveEffect && this.stopPassiveEffect());
  }
  get() {
    return this.current;
  }
  getPrevious() {
    return this.prev;
  }
  getVelocity() {
    const t = k.now();
    if (
      !this.canTrackVelocity ||
      this.prevFrameValue === void 0 ||
      t - this.updatedAt > Qe
    )
      return 0;
    const s = Math.min(this.updatedAt - this.prevUpdatedAt, Qe);
    return et(parseFloat(this.current) - parseFloat(this.prevFrameValue), s);
  }
  start(t) {
    return (
      this.stop(),
      new Promise((s) => {
        ((this.hasAnimated = !0),
          (this.animation = t(s)),
          this.events.animationStart && this.events.animationStart.notify());
      }).then(() => {
        (this.events.animationComplete &&
          this.events.animationComplete.notify(),
          this.clearAnimation());
      })
    );
  }
  stop() {
    (this.animation &&
      (this.animation.stop(),
      this.events.animationCancel && this.events.animationCancel.notify()),
      this.clearAnimation());
  }
  isAnimating() {
    return !!this.animation;
  }
  clearAnimation() {
    delete this.animation;
  }
  destroy() {
    var t;
    ((t = this.events.destroy) == null || t.notify(),
      this.clearListeners(),
      this.stop(),
      this.stopPassiveEffect && this.stopPassiveEffect());
  }
}
function Ln(e, t) {
  return new Mn(e, t);
}
const An = [...St, E, Z],
  Bn = (e) => An.find(At(e)),
  _n = (e, t) => (t && typeof e == "number" ? t.transform(e) : e);
export {
  Pn as A,
  Kn as D,
  Tt as K,
  Re as a,
  Ln as b,
  Rn as c,
  sn as d,
  In as e,
  ee as f,
  _n as g,
  Nn as h,
  kn as i,
  k as j,
  _t as k,
  Bn as l,
  Cn as m,
  un as n,
  Z as o,
  h as p,
  dn as q,
  Dn as r,
  hn as s,
  Vn as t,
  gn as u,
};
