import { r as h, j as T } from "./react.js";
import {
  m as ue,
  t as L,
  g as Dt,
  n as Bt,
  a as at,
  i as jt,
  p as Y,
  b as k,
  c as Ht,
  f as R,
  A as ce,
  d as le,
  h as fe,
  e as de,
  K as he,
  j as pe,
  k as xt,
  l as me,
  o as ge,
  q as ye,
  D as Ve,
  r as Ce,
  s as ve,
  u as we,
} from "./motion-dom.js";
import {
  M as $,
  s as J,
  p as Se,
  i as xe,
  a as be,
  S as Ae,
} from "./motion-utils.js";
const Nt = h.createContext({});
function G(e) {
  const t = h.useRef(null);
  return (t.current === null && (t.current = e()), t.current);
}
const ut = typeof window < "u",
  ct = ut ? h.useLayoutEffect : h.useEffect,
  U = h.createContext(null),
  lt = h.createContext({
    transformPagePoint: (e) => e,
    isStatic: !1,
    reducedMotion: "never",
  });
class Me extends h.Component {
  getSnapshotBeforeUpdate(t) {
    const n = this.props.childRef.current;
    if (n && t.isPresent && !this.props.isPresent) {
      const s = n.offsetParent,
        i = (s instanceof HTMLElement && s.offsetWidth) || 0,
        r = this.props.sizeRef.current;
      ((r.height = n.offsetHeight || 0),
        (r.width = n.offsetWidth || 0),
        (r.top = n.offsetTop),
        (r.left = n.offsetLeft),
        (r.right = i - r.width - r.left));
    }
    return null;
  }
  componentDidUpdate() {}
  render() {
    return this.props.children;
  }
}
function Pe({ children: e, isPresent: t, anchorX: n }) {
  const s = h.useId(),
    i = h.useRef(null),
    r = h.useRef({ width: 0, height: 0, top: 0, left: 0, right: 0 }),
    { nonce: a } = h.useContext(lt);
  return (
    h.useInsertionEffect(() => {
      const { width: f, height: c, top: u, left: o, right: d } = r.current;
      if (t || !i.current || !f || !c) return;
      const l = n === "left" ? `left: ${o}` : `right: ${d}`;
      i.current.dataset.motionPopId = s;
      const p = document.createElement("style");
      return (
        a && (p.nonce = a),
        document.head.appendChild(p),
        p.sheet &&
          p.sheet.insertRule(`
          [data-motion-pop-id="${s}"] {
            position: absolute !important;
            width: ${f}px !important;
            height: ${c}px !important;
            ${l}px !important;
            top: ${u}px !important;
          }
        `),
        () => {
          document.head.contains(p) && document.head.removeChild(p);
        }
      );
    }, [t]),
    T.jsx(Me, {
      isPresent: t,
      childRef: i,
      sizeRef: r,
      children: h.cloneElement(e, { ref: i }),
    })
  );
}
const Te = ({
  children: e,
  initial: t,
  isPresent: n,
  onExitComplete: s,
  custom: i,
  presenceAffectsLayout: r,
  mode: a,
  anchorX: f,
}) => {
  const c = G(Ie),
    u = h.useId();
  let o = !0,
    d = h.useMemo(
      () => (
        (o = !1),
        {
          id: u,
          initial: t,
          isPresent: n,
          custom: i,
          onExitComplete: (l) => {
            c.set(l, !0);
            for (const p of c.values()) if (!p) return;
            s && s();
          },
          register: (l) => (c.set(l, !1), () => c.delete(l)),
        }
      ),
      [n, c, s],
    );
  return (
    r && o && (d = { ...d }),
    h.useMemo(() => {
      c.forEach((l, p) => c.set(p, !1));
    }, [n]),
    h.useEffect(() => {
      !n && !c.size && s && s();
    }, [n]),
    a === "popLayout" &&
      (e = T.jsx(Pe, { isPresent: n, anchorX: f, children: e })),
    T.jsx(U.Provider, { value: d, children: e })
  );
};
function Ie() {
  return new Map();
}
function Fe(e = !0) {
  const t = h.useContext(U);
  if (t === null) return [!0, null];
  const { isPresent: n, onExitComplete: s, register: i } = t,
    r = h.useId();
  h.useEffect(() => {
    if (e) return i(r);
  }, [e]);
  const a = h.useCallback(() => e && s && s(r), [r, s, e]);
  return !n && s ? [!1, a] : [!0];
}
const W = (e) => e.key || "";
function bt(e) {
  const t = [];
  return (
    h.Children.forEach(e, (n) => {
      h.isValidElement(n) && t.push(n);
    }),
    t
  );
}
const ws = ({
    children: e,
    custom: t,
    initial: n = !0,
    onExitComplete: s,
    presenceAffectsLayout: i = !0,
    mode: r = "sync",
    propagate: a = !1,
    anchorX: f = "left",
  }) => {
    const [c, u] = Fe(a),
      o = h.useMemo(() => bt(e), [e]),
      d = a && !c ? [] : o.map(W),
      l = h.useRef(!0),
      p = h.useRef(o),
      y = G(() => new Map()),
      [w, v] = h.useState(o),
      [m, g] = h.useState(o);
    ct(() => {
      ((l.current = !1), (p.current = o));
      for (let b = 0; b < m.length; b++) {
        const C = W(m[b]);
        d.includes(C) ? y.delete(C) : y.get(C) !== !0 && y.set(C, !1);
      }
    }, [m, d.length, d.join("-")]);
    const V = [];
    if (o !== w) {
      let b = [...o];
      for (let C = 0; C < m.length; C++) {
        const M = m[C],
          I = W(M);
        d.includes(I) || (b.splice(C, 0, M), V.push(M));
      }
      return (r === "wait" && V.length && (b = V), g(bt(b)), v(o), null);
    }
    const { forceRender: A } = h.useContext(Nt);
    return T.jsx(T.Fragment, {
      children: m.map((b) => {
        const C = W(b),
          M = a && !c ? !1 : o === m || d.includes(C),
          I = () => {
            if (y.has(C)) y.set(C, !0);
            else return;
            let B = !0;
            (y.forEach((E) => {
              E || (B = !1);
            }),
              B &&
                (A == null || A(),
                g(p.current),
                a && (u == null || u()),
                s && s()));
          };
        return T.jsx(
          Te,
          {
            isPresent: M,
            initial: !l.current || n ? void 0 : !1,
            custom: t,
            presenceAffectsLayout: i,
            mode: r,
            onExitComplete: M ? void 0 : I,
            anchorX: f,
            children: b,
          },
          C,
        );
      }),
    });
  },
  ft = h.createContext({ strict: !1 }),
  At = {
    animation: [
      "animate",
      "variants",
      "whileHover",
      "whileTap",
      "exit",
      "whileInView",
      "whileFocus",
      "whileDrag",
    ],
    exit: ["exit"],
    drag: ["drag", "dragControls"],
    focus: ["whileFocus"],
    hover: ["whileHover", "onHoverStart", "onHoverEnd"],
    tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
    pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
    inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
    layout: ["layout", "layoutId"],
  },
  O = {};
for (const e in At) O[e] = { isEnabled: (t) => At[e].some((n) => !!t[n]) };
function et(e) {
  for (const t in e) O[t] = { ...O[t], ...e[t] };
}
function Ss({ children: e, features: t, strict: n = !1 }) {
  const [, s] = h.useState(!Q(t)),
    i = h.useRef(void 0);
  if (!Q(t)) {
    const { renderer: r, ...a } = t;
    ((i.current = r), et(a));
  }
  return (
    h.useEffect(() => {
      Q(t) &&
        t().then(({ renderer: r, ...a }) => {
          (et(a), (i.current = r), s(!0));
        });
    }, []),
    T.jsx(ft.Provider, {
      value: { renderer: i.current, strict: n },
      children: e,
    })
  );
}
function Q(e) {
  return typeof e == "function";
}
const Re = new Set([
  "animate",
  "exit",
  "variants",
  "initial",
  "style",
  "values",
  "variants",
  "transition",
  "transformTemplate",
  "custom",
  "inherit",
  "onBeforeLayoutMeasure",
  "onAnimationStart",
  "onAnimationComplete",
  "onUpdate",
  "onDragStart",
  "onDrag",
  "onDragEnd",
  "onMeasureDragConstraints",
  "onDirectionLock",
  "onDragTransitionEnd",
  "_dragX",
  "_dragY",
  "onHoverStart",
  "onHoverEnd",
  "onViewportEnter",
  "onViewportLeave",
  "globalTapTarget",
  "ignoreStrict",
  "viewport",
]);
function K(e) {
  return (
    e.startsWith("while") ||
    (e.startsWith("drag") && e !== "draggable") ||
    e.startsWith("layout") ||
    e.startsWith("onTap") ||
    e.startsWith("onPan") ||
    e.startsWith("onLayout") ||
    Re.has(e)
  );
}
let Et = (e) => !K(e);
function Oe(e) {
  e && (Et = (t) => (t.startsWith("on") ? !K(t) : e(t)));
}
try {
  Oe(require("@emotion/is-prop-valid").default);
} catch {}
function Le(e, t, n) {
  const s = {};
  for (const i in e)
    (i === "values" && typeof e.values == "object") ||
      ((Et(i) ||
        (n === !0 && K(i)) ||
        (!t && !K(i)) ||
        (e.draggable && i.startsWith("onDrag"))) &&
        (s[i] = e[i]));
  return s;
}
function De(e) {
  if (typeof Proxy > "u") return e;
  const t = new Map(),
    n = (...s) => e(...s);
  return new Proxy(n, {
    get: (s, i) =>
      i === "create" ? e : (t.has(i) || t.set(i, e(i)), t.get(i)),
  });
}
const z = h.createContext({});
function _(e) {
  return e !== null && typeof e == "object" && typeof e.start == "function";
}
function H(e) {
  return typeof e == "string" || Array.isArray(e);
}
const dt = [
    "animate",
    "whileInView",
    "whileFocus",
    "whileHover",
    "whileTap",
    "whileDrag",
    "exit",
  ],
  ht = ["initial", ...dt];
function q(e) {
  return _(e.animate) || ht.some((t) => H(e[t]));
}
function Wt(e) {
  return !!(q(e) || e.variants);
}
function Be(e, t) {
  if (q(e)) {
    const { initial: n, animate: s } = e;
    return {
      initial: n === !1 || H(n) ? n : void 0,
      animate: H(s) ? s : void 0,
    };
  }
  return e.inherit !== !1 ? t : {};
}
function je(e) {
  const { initial: t, animate: n } = Be(e, h.useContext(z));
  return h.useMemo(() => ({ initial: t, animate: n }), [Mt(t), Mt(n)]);
}
function Mt(e) {
  return Array.isArray(e) ? e.join(" ") : e;
}
const He = Symbol.for("motionComponentSymbol");
function kt(e) {
  return (
    e &&
    typeof e == "object" &&
    Object.prototype.hasOwnProperty.call(e, "current")
  );
}
function Ne(e, t, n) {
  return h.useCallback(
    (s) => {
      (s && e.onMount && e.onMount(s),
        t && (s ? t.mount(s) : t.unmount()),
        n && (typeof n == "function" ? n(s) : kt(n) && (n.current = s)));
    },
    [t],
  );
}
const pt = (e) => e.replace(/([a-z])([A-Z])/gu, "$1-$2").toLowerCase(),
  Ee = "framerAppearId",
  $t = "data-" + pt(Ee),
  We = h.createContext({});
function ke(e, t, n, s, i) {
  var w, v;
  const { visualElement: r } = h.useContext(z),
    a = h.useContext(ft),
    f = h.useContext(U),
    c = h.useContext(lt).reducedMotion,
    u = h.useRef(null);
  ((s = s || a.renderer),
    !u.current &&
      s &&
      (u.current = s(e, {
        visualState: t,
        parent: r,
        props: n,
        presenceContext: f,
        blockInitialAnimation: f ? f.initial === !1 : !1,
        reducedMotionConfig: c,
      })));
  const o = u.current,
    d = h.useContext(We);
  o &&
    !o.projection &&
    i &&
    (o.type === "html" || o.type === "svg") &&
    $e(u.current, n, i, d);
  const l = h.useRef(!1);
  h.useInsertionEffect(() => {
    o && l.current && o.update(n, f);
  });
  const p = n[$t],
    y = h.useRef(
      !!p &&
        !((w = window.MotionHandoffIsComplete) != null && w.call(window, p)) &&
        ((v = window.MotionHasOptimisedAnimation) == null
          ? void 0
          : v.call(window, p)),
    );
  return (
    ct(() => {
      o &&
        ((l.current = !0),
        (window.MotionIsMounted = !0),
        o.updateFeatures(),
        ue.render(o.render),
        y.current && o.animationState && o.animationState.animateChanges());
    }),
    h.useEffect(() => {
      o &&
        (!y.current && o.animationState && o.animationState.animateChanges(),
        y.current &&
          (queueMicrotask(() => {
            var m;
            (m = window.MotionHandoffMarkAsComplete) == null ||
              m.call(window, p);
          }),
          (y.current = !1)));
    }),
    o
  );
}
function $e(e, t, n, s) {
  const {
    layoutId: i,
    layout: r,
    drag: a,
    dragConstraints: f,
    layoutScroll: c,
    layoutRoot: u,
    layoutCrossfade: o,
  } = t;
  ((e.projection = new n(
    e.latestValues,
    t["data-framer-portal-id"] ? void 0 : Kt(e.parent),
  )),
    e.projection.setOptions({
      layoutId: i,
      layout: r,
      alwaysMeasureLayout: !!a || (f && kt(f)),
      visualElement: e,
      animationType: typeof r == "string" ? r : "both",
      initialPromotionConfig: s,
      crossfade: o,
      layoutScroll: c,
      layoutRoot: u,
    }));
}
function Kt(e) {
  if (e) return e.options.allowProjection !== !1 ? e.projection : Kt(e.parent);
}
function Ke({
  preloadedFeatures: e,
  createVisualElement: t,
  useRender: n,
  useVisualState: s,
  Component: i,
}) {
  e && et(e);
  function r(f, c) {
    let u;
    const o = { ...h.useContext(lt), ...f, layoutId: Ge(f) },
      { isStatic: d } = o,
      l = je(f),
      p = s(f, d);
    if (!d && ut) {
      Ue();
      const y = ze(o);
      ((u = y.MeasureLayout),
        (l.visualElement = ke(i, p, o, t, y.ProjectionNode)));
    }
    return T.jsxs(z.Provider, {
      value: l,
      children: [
        u && l.visualElement
          ? T.jsx(u, { visualElement: l.visualElement, ...o })
          : null,
        n(i, f, Ne(p, l.visualElement, c), p, d, l.visualElement),
      ],
    });
  }
  r.displayName = `motion.${typeof i == "string" ? i : `create(${i.displayName ?? i.name ?? ""})`}`;
  const a = h.forwardRef(r);
  return ((a[He] = i), a);
}
function Ge({ layoutId: e }) {
  const t = h.useContext(Nt).id;
  return t && e !== void 0 ? t + "-" + e : e;
}
function Ue(e, t) {
  h.useContext(ft).strict;
}
function ze(e) {
  const { drag: t, layout: n } = O;
  if (!t && !n) return {};
  const s = { ...t, ...n };
  return {
    MeasureLayout:
      (t != null && t.isEnabled(e)) || (n != null && n.isEnabled(e))
        ? s.MeasureLayout
        : void 0,
    ProjectionNode: s.ProjectionNode,
  };
}
const _e = {};
function Gt(e, { layout: t, layoutId: n }) {
  return (
    L.has(e) ||
    e.startsWith("origin") ||
    ((t || n !== void 0) && (!!_e[e] || e === "opacity"))
  );
}
const x = (e) => !!(e && e.getVelocity),
  qe = {
    x: "translateX",
    y: "translateY",
    z: "translateZ",
    transformPerspective: "perspective",
  },
  Xe = at.length;
function Ze(e, t, n) {
  let s = "",
    i = !0;
  for (let r = 0; r < Xe; r++) {
    const a = at[r],
      f = e[a];
    if (f === void 0) continue;
    let c = !0;
    if (
      (typeof f == "number"
        ? (c = f === (a.startsWith("scale") ? 1 : 0))
        : (c = parseFloat(f) === 0),
      !c || n)
    ) {
      const u = Dt(f, Bt[a]);
      if (!c) {
        i = !1;
        const o = qe[a] || a;
        s += `${o}(${u}) `;
      }
      n && (t[a] = u);
    }
  }
  return ((s = s.trim()), n ? (s = n(t, i ? "" : s)) : i && (s = "none"), s);
}
function mt(e, t, n) {
  const { style: s, vars: i, transformOrigin: r } = e;
  let a = !1,
    f = !1;
  for (const c in t) {
    const u = t[c];
    if (L.has(c)) {
      a = !0;
      continue;
    } else if (jt(c)) {
      i[c] = u;
      continue;
    } else {
      const o = Dt(u, Bt[c]);
      c.startsWith("origin") ? ((f = !0), (r[c] = o)) : (s[c] = o);
    }
  }
  if (
    (t.transform ||
      (a || n
        ? (s.transform = Ze(t, e.transform, n))
        : s.transform && (s.transform = "none")),
    f)
  ) {
    const { originX: c = "50%", originY: u = "50%", originZ: o = 0 } = r;
    s.transformOrigin = `${c} ${u} ${o}`;
  }
}
const gt = () => ({ style: {}, transform: {}, transformOrigin: {}, vars: {} });
function Ut(e, t, n) {
  for (const s in t) !x(t[s]) && !Gt(s, n) && (e[s] = t[s]);
}
function Ye({ transformTemplate: e }, t) {
  return h.useMemo(() => {
    const n = gt();
    return (mt(n, t, e), Object.assign({}, n.vars, n.style));
  }, [t]);
}
function Je(e, t) {
  const n = e.style || {},
    s = {};
  return (Ut(s, n, e), Object.assign(s, Ye(e, t)), s);
}
function Qe(e, t) {
  const n = {},
    s = Je(e, t);
  return (
    e.drag &&
      e.dragListener !== !1 &&
      ((n.draggable = !1),
      (s.userSelect = s.WebkitUserSelect = s.WebkitTouchCallout = "none"),
      (s.touchAction =
        e.drag === !0 ? "none" : `pan-${e.drag === "x" ? "y" : "x"}`)),
    e.tabIndex === void 0 &&
      (e.onTap || e.onTapStart || e.whileTap) &&
      (n.tabIndex = 0),
    (n.style = s),
    n
  );
}
const tn = [
  "animate",
  "circle",
  "defs",
  "desc",
  "ellipse",
  "g",
  "image",
  "line",
  "filter",
  "marker",
  "mask",
  "metadata",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "rect",
  "stop",
  "switch",
  "symbol",
  "svg",
  "text",
  "tspan",
  "use",
  "view",
];
function yt(e) {
  return typeof e != "string" || e.includes("-")
    ? !1
    : !!(tn.indexOf(e) > -1 || /[A-Z]/u.test(e));
}
const en = { offset: "stroke-dashoffset", array: "stroke-dasharray" },
  nn = { offset: "strokeDashoffset", array: "strokeDasharray" };
function sn(e, t, n = 1, s = 0, i = !0) {
  e.pathLength = 1;
  const r = i ? en : nn;
  e[r.offset] = Y.transform(-s);
  const a = Y.transform(t),
    f = Y.transform(n);
  e[r.array] = `${a} ${f}`;
}
function zt(
  e,
  {
    attrX: t,
    attrY: n,
    attrScale: s,
    pathLength: i,
    pathSpacing: r = 1,
    pathOffset: a = 0,
    ...f
  },
  c,
  u,
  o,
) {
  if ((mt(e, f, u), c)) {
    e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
    return;
  }
  ((e.attrs = e.style), (e.style = {}));
  const { attrs: d, style: l } = e;
  (d.transform && ((l.transform = d.transform), delete d.transform),
    (l.transform || d.transformOrigin) &&
      ((l.transformOrigin = d.transformOrigin ?? "50% 50%"),
      delete d.transformOrigin),
    l.transform &&
      ((l.transformBox = (o == null ? void 0 : o.transformBox) ?? "fill-box"),
      delete d.transformBox),
    t !== void 0 && (d.x = t),
    n !== void 0 && (d.y = n),
    s !== void 0 && (d.scale = s),
    i !== void 0 && sn(d, i, r, a, !1));
}
const _t = () => ({ ...gt(), attrs: {} }),
  qt = (e) => typeof e == "string" && e.toLowerCase() === "svg";
function rn(e, t, n, s) {
  const i = h.useMemo(() => {
    const r = _t();
    return (
      zt(r, t, qt(s), e.transformTemplate, e.style),
      { ...r.attrs, style: { ...r.style } }
    );
  }, [t]);
  if (e.style) {
    const r = {};
    (Ut(r, e.style, e), (i.style = { ...r, ...i.style }));
  }
  return i;
}
function on(e = !1) {
  return (n, s, i, { latestValues: r }, a) => {
    const c = (yt(n) ? rn : Qe)(s, r, a, n),
      u = Le(s, typeof n == "string", e),
      o = n !== h.Fragment ? { ...u, ...c, ref: i } : {},
      { children: d } = s,
      l = h.useMemo(() => (x(d) ? d.get() : d), [d]);
    return h.createElement(n, { ...o, children: l });
  };
}
function Pt(e) {
  const t = [{}, {}];
  return (
    e == null ||
      e.values.forEach((n, s) => {
        ((t[0][s] = n.get()), (t[1][s] = n.getVelocity()));
      }),
    t
  );
}
function Vt(e, t, n, s) {
  if (typeof t == "function") {
    const [i, r] = Pt(s);
    t = t(n !== void 0 ? n : e.custom, i, r);
  }
  if (
    (typeof t == "string" && (t = e.variants && e.variants[t]),
    typeof t == "function")
  ) {
    const [i, r] = Pt(s);
    t = t(n !== void 0 ? n : e.custom, i, r);
  }
  return t;
}
function an(e) {
  return x(e) ? e.get() : e;
}
function un({ scrapeMotionValuesFromProps: e, createRenderState: t }, n, s, i) {
  return { latestValues: cn(n, s, i, e), renderState: t() };
}
const Xt = (e) => (t, n) => {
  const s = h.useContext(z),
    i = h.useContext(U),
    r = () => un(e, t, s, i);
  return n ? r() : G(r);
};
function cn(e, t, n, s) {
  const i = {},
    r = s(e, {});
  for (const l in r) i[l] = an(r[l]);
  let { initial: a, animate: f } = e;
  const c = q(e),
    u = Wt(e);
  t &&
    u &&
    !c &&
    e.inherit !== !1 &&
    (a === void 0 && (a = t.initial), f === void 0 && (f = t.animate));
  let o = n ? n.initial === !1 : !1;
  o = o || a === !1;
  const d = o ? f : a;
  if (d && typeof d != "boolean" && !_(d)) {
    const l = Array.isArray(d) ? d : [d];
    for (let p = 0; p < l.length; p++) {
      const y = Vt(e, l[p]);
      if (y) {
        const { transitionEnd: w, transition: v, ...m } = y;
        for (const g in m) {
          let V = m[g];
          if (Array.isArray(V)) {
            const A = o ? V.length - 1 : 0;
            V = V[A];
          }
          V !== null && (i[g] = V);
        }
        for (const g in w) i[g] = w[g];
      }
    }
  }
  return i;
}
function Ct(e, t, n) {
  var r;
  const { style: s } = e,
    i = {};
  for (const a in s)
    (x(s[a]) ||
      (t.style && x(t.style[a])) ||
      Gt(a, e) ||
      ((r = n == null ? void 0 : n.getValue(a)) == null
        ? void 0
        : r.liveStyle) !== void 0) &&
      (i[a] = s[a]);
  return i;
}
const ln = {
  useVisualState: Xt({
    scrapeMotionValuesFromProps: Ct,
    createRenderState: gt,
  }),
};
function Zt(e, t, n) {
  const s = Ct(e, t, n);
  for (const i in e)
    if (x(e[i]) || x(t[i])) {
      const r =
        at.indexOf(i) !== -1
          ? "attr" + i.charAt(0).toUpperCase() + i.substring(1)
          : i;
      s[r] = e[i];
    }
  return s;
}
const fn = {
  useVisualState: Xt({
    scrapeMotionValuesFromProps: Zt,
    createRenderState: _t,
  }),
};
function dn(e, t) {
  return function (s, { forwardMotionProps: i } = { forwardMotionProps: !1 }) {
    const a = {
      ...(yt(s) ? fn : ln),
      preloadedFeatures: e,
      useRender: on(i),
      createVisualElement: t,
      Component: s,
    };
    return Ke(a);
  };
}
const hn = dn(),
  xs = De(hn);
function N(e, t, n) {
  const s = e.getProps();
  return Vt(s, t, n !== void 0 ? n : s.custom, e);
}
const nt = (e) => Array.isArray(e);
function pn(e, t, n) {
  e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, k(n));
}
function mn(e) {
  return nt(e) ? e[e.length - 1] || 0 : e;
}
function vt(e, t) {
  const n = N(e, t);
  let { transitionEnd: s = {}, transition: i = {}, ...r } = n || {};
  r = { ...r, ...s };
  for (const a in r) {
    const f = mn(r[a]);
    pn(e, a, f);
  }
}
function gn(e) {
  return !!(x(e) && e.add);
}
function yn(e, t) {
  const n = e.getValue("willChange");
  if (gn(n)) return n.add(t);
  if (!n && $.WillChange) {
    const s = new $.WillChange("auto");
    (e.addValue("willChange", s), s.add(t));
  }
}
function Vn(e) {
  return e.props[$t];
}
const Cn = (e) => e !== null;
function vn(e, { repeat: t, repeatType: n = "loop" }, s) {
  const i = e.filter(Cn),
    r = t && n !== "loop" && t % 2 === 1 ? 0 : i.length - 1;
  return !r || s === void 0 ? i[r] : s;
}
const wn = { type: "spring", stiffness: 500, damping: 25, restSpeed: 10 },
  Sn = (e) => ({
    type: "spring",
    stiffness: 550,
    damping: e === 0 ? 2 * Math.sqrt(550) : 30,
    restSpeed: 10,
  }),
  xn = { type: "keyframes", duration: 0.8 },
  bn = { type: "keyframes", ease: [0.25, 0.1, 0.35, 1], duration: 0.3 },
  An = (e, { keyframes: t }) =>
    t.length > 2 ? xn : L.has(e) ? (e.startsWith("scale") ? Sn(t[1]) : wn) : bn;
function Mn({
  when: e,
  delay: t,
  delayChildren: n,
  staggerChildren: s,
  staggerDirection: i,
  repeat: r,
  repeatType: a,
  repeatDelay: f,
  from: c,
  elapsed: u,
  ...o
}) {
  return !!Object.keys(o).length;
}
const Pn =
  (e, t, n, s = {}, i, r) =>
  (a) => {
    const f = Ht(s, e) || {},
      c = f.delay || s.delay || 0;
    let { elapsed: u = 0 } = s;
    u = u - J(c);
    const o = {
      keyframes: Array.isArray(n) ? n : [null, n],
      ease: "easeOut",
      velocity: t.getVelocity(),
      ...f,
      delay: -u,
      onUpdate: (l) => {
        (t.set(l), f.onUpdate && f.onUpdate(l));
      },
      onComplete: () => {
        (a(), f.onComplete && f.onComplete());
      },
      name: e,
      motionValue: t,
      element: r ? void 0 : i,
    };
    (Mn(f) || Object.assign(o, An(e, o)),
      o.duration && (o.duration = J(o.duration)),
      o.repeatDelay && (o.repeatDelay = J(o.repeatDelay)),
      o.from !== void 0 && (o.keyframes[0] = o.from));
    let d = !1;
    if (
      ((o.type === !1 || (o.duration === 0 && !o.repeatDelay)) &&
        ((o.duration = 0), o.delay === 0 && (d = !0)),
      ($.instantAnimations || $.skipAnimations) &&
        ((d = !0), (o.duration = 0), (o.delay = 0)),
      (o.allowFlatten = !f.type && !f.ease),
      d && !r && t.get() !== void 0)
    ) {
      const l = vn(o.keyframes, f);
      if (l !== void 0) {
        R.update(() => {
          (o.onUpdate(l), o.onComplete());
        });
        return;
      }
    }
    return new ce(o);
  };
function Tn({ protectedKeys: e, needsAnimating: t }, n) {
  const s = e.hasOwnProperty(n) && t[n] !== !0;
  return ((t[n] = !1), s);
}
function Yt(e, t, { delay: n = 0, transitionOverride: s, type: i } = {}) {
  let { transition: r = e.getDefaultTransition(), transitionEnd: a, ...f } = t;
  s && (r = s);
  const c = [],
    u = i && e.animationState && e.animationState.getState()[i];
  for (const o in f) {
    const d = e.getValue(o, e.latestValues[o] ?? null),
      l = f[o];
    if (l === void 0 || (u && Tn(u, o))) continue;
    const p = { delay: n, ...Ht(r || {}, o) },
      y = d.get();
    if (
      y !== void 0 &&
      !d.isAnimating &&
      !Array.isArray(l) &&
      l === y &&
      !p.velocity
    )
      continue;
    let w = !1;
    if (window.MotionHandoffAnimation) {
      const m = Vn(e);
      if (m) {
        const g = window.MotionHandoffAnimation(m, o, R);
        g !== null && ((p.startTime = g), (w = !0));
      }
    }
    (yn(e, o),
      d.start(
        Pn(o, d, l, e.shouldReduceMotion && le.has(o) ? { type: !1 } : p, e, w),
      ));
    const v = d.animation;
    v && c.push(v);
  }
  return (
    a &&
      Promise.all(c).then(() => {
        R.update(() => {
          a && vt(e, a);
        });
      }),
    c
  );
}
function st(e, t, n = {}) {
  var c;
  const s = N(
    e,
    t,
    n.type === "exit"
      ? (c = e.presenceContext) == null
        ? void 0
        : c.custom
      : void 0,
  );
  let { transition: i = e.getDefaultTransition() || {} } = s || {};
  n.transitionOverride && (i = n.transitionOverride);
  const r = s ? () => Promise.all(Yt(e, s, n)) : () => Promise.resolve(),
    a =
      e.variantChildren && e.variantChildren.size
        ? (u = 0) => {
            const {
              delayChildren: o = 0,
              staggerChildren: d,
              staggerDirection: l,
            } = i;
            return In(e, t, o + u, d, l, n);
          }
        : () => Promise.resolve(),
    { when: f } = i;
  if (f) {
    const [u, o] = f === "beforeChildren" ? [r, a] : [a, r];
    return u().then(() => o());
  } else return Promise.all([r(), a(n.delay)]);
}
function In(e, t, n = 0, s = 0, i = 1, r) {
  const a = [],
    f = (e.variantChildren.size - 1) * s,
    c = i === 1 ? (u = 0) => u * s : (u = 0) => f - u * s;
  return (
    Array.from(e.variantChildren)
      .sort(Fn)
      .forEach((u, o) => {
        (u.notify("AnimationStart", t),
          a.push(
            st(u, t, { ...r, delay: n + c(o) }).then(() =>
              u.notify("AnimationComplete", t),
            ),
          ));
      }),
    Promise.all(a)
  );
}
function Fn(e, t) {
  return e.sortNodePosition(t);
}
function Jt(e, t, n = {}) {
  e.notify("AnimationStart", t);
  let s;
  if (Array.isArray(t)) {
    const i = t.map((r) => st(e, r, n));
    s = Promise.all(i);
  } else if (typeof t == "string") s = st(e, t, n);
  else {
    const i = typeof t == "function" ? N(e, t, n.custom) : t;
    s = Promise.all(Yt(e, i, n));
  }
  return s.then(() => {
    e.notify("AnimationComplete", t);
  });
}
function Qt(e, t) {
  if (!Array.isArray(t)) return !1;
  const n = t.length;
  if (n !== e.length) return !1;
  for (let s = 0; s < n; s++) if (t[s] !== e[s]) return !1;
  return !0;
}
const Rn = ht.length;
function te(e) {
  if (!e) return;
  if (!e.isControllingVariants) {
    const n = e.parent ? te(e.parent) || {} : {};
    return (e.props.initial !== void 0 && (n.initial = e.props.initial), n);
  }
  const t = {};
  for (let n = 0; n < Rn; n++) {
    const s = ht[n],
      i = e.props[s];
    (H(i) || i === !1) && (t[s] = i);
  }
  return t;
}
const On = [...dt].reverse(),
  Ln = dt.length;
function Dn(e) {
  return (t) =>
    Promise.all(t.map(({ animation: n, options: s }) => Jt(e, n, s)));
}
function Bn(e) {
  let t = Dn(e),
    n = Tt(),
    s = !0;
  const i = (c) => (u, o) => {
    var l;
    const d = N(
      e,
      o,
      c === "exit"
        ? (l = e.presenceContext) == null
          ? void 0
          : l.custom
        : void 0,
    );
    if (d) {
      const { transition: p, transitionEnd: y, ...w } = d;
      u = { ...u, ...w, ...y };
    }
    return u;
  };
  function r(c) {
    t = c(e);
  }
  function a(c) {
    const { props: u } = e,
      o = te(e.parent) || {},
      d = [],
      l = new Set();
    let p = {},
      y = 1 / 0;
    for (let v = 0; v < Ln; v++) {
      const m = On[v],
        g = n[m],
        V = u[m] !== void 0 ? u[m] : o[m],
        A = H(V),
        b = m === c ? g.isActive : null;
      b === !1 && (y = v);
      let C = V === o[m] && V !== u[m] && A;
      if (
        (C && s && e.manuallyAnimateOnMount && (C = !1),
        (g.protectedKeys = { ...p }),
        (!g.isActive && b === null) ||
          (!V && !g.prevProp) ||
          _(V) ||
          typeof V == "boolean")
      )
        continue;
      const M = jn(g.prevProp, V);
      let I = M || (m === c && g.isActive && !C && A) || (v > y && A),
        B = !1;
      const E = Array.isArray(V) ? V : [V];
      let j = E.reduce(i(m), {});
      b === !1 && (j = {});
      const { prevResolvedValues: wt = {} } = g,
        ae = { ...wt, ...j },
        St = (S) => {
          ((I = !0),
            l.has(S) && ((B = !0), l.delete(S)),
            (g.needsAnimating[S] = !0));
          const P = e.getValue(S);
          P && (P.liveStyle = !1);
        };
      for (const S in ae) {
        const P = j[S],
          X = wt[S];
        if (p.hasOwnProperty(S)) continue;
        let Z = !1;
        (nt(P) && nt(X) ? (Z = !Qt(P, X)) : (Z = P !== X),
          Z
            ? P != null
              ? St(S)
              : l.add(S)
            : P !== void 0 && l.has(S)
              ? St(S)
              : (g.protectedKeys[S] = !0));
      }
      ((g.prevProp = V),
        (g.prevResolvedValues = j),
        g.isActive && (p = { ...p, ...j }),
        s && e.blockInitialAnimation && (I = !1),
        I &&
          (!(C && M) || B) &&
          d.push(...E.map((S) => ({ animation: S, options: { type: m } }))));
    }
    if (l.size) {
      const v = {};
      if (typeof u.initial != "boolean") {
        const m = N(e, Array.isArray(u.initial) ? u.initial[0] : u.initial);
        m && m.transition && (v.transition = m.transition);
      }
      (l.forEach((m) => {
        const g = e.getBaseTarget(m),
          V = e.getValue(m);
        (V && (V.liveStyle = !0), (v[m] = g ?? null));
      }),
        d.push({ animation: v }));
    }
    let w = !!d.length;
    return (
      s &&
        (u.initial === !1 || u.initial === u.animate) &&
        !e.manuallyAnimateOnMount &&
        (w = !1),
      (s = !1),
      w ? t(d) : Promise.resolve()
    );
  }
  function f(c, u) {
    var d;
    if (n[c].isActive === u) return Promise.resolve();
    ((d = e.variantChildren) == null ||
      d.forEach((l) => {
        var p;
        return (p = l.animationState) == null ? void 0 : p.setActive(c, u);
      }),
      (n[c].isActive = u));
    const o = a(c);
    for (const l in n) n[l].protectedKeys = {};
    return o;
  }
  return {
    animateChanges: a,
    setActive: f,
    setAnimateFunction: r,
    getState: () => n,
    reset: () => {
      ((n = Tt()), (s = !0));
    },
  };
}
function jn(e, t) {
  return typeof t == "string" ? t !== e : Array.isArray(t) ? !Qt(t, e) : !1;
}
function F(e = !1) {
  return {
    isActive: e,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {},
  };
}
function Tt() {
  return {
    animate: F(!0),
    whileInView: F(),
    whileHover: F(),
    whileTap: F(),
    whileDrag: F(),
    whileFocus: F(),
    exit: F(),
  };
}
class D {
  constructor(t) {
    ((this.isMounted = !1), (this.node = t));
  }
  update() {}
}
class Hn extends D {
  constructor(t) {
    (super(t), t.animationState || (t.animationState = Bn(t)));
  }
  updateAnimationControlsSubscription() {
    const { animate: t } = this.node.getProps();
    _(t) && (this.unmountControls = t.subscribe(this.node));
  }
  mount() {
    this.updateAnimationControlsSubscription();
  }
  update() {
    const { animate: t } = this.node.getProps(),
      { animate: n } = this.node.prevProps || {};
    t !== n && this.updateAnimationControlsSubscription();
  }
  unmount() {
    var t;
    (this.node.animationState.reset(),
      (t = this.unmountControls) == null || t.call(this));
  }
}
let Nn = 0;
class En extends D {
  constructor() {
    (super(...arguments), (this.id = Nn++));
  }
  update() {
    if (!this.node.presenceContext) return;
    const { isPresent: t, onExitComplete: n } = this.node.presenceContext,
      { isPresent: s } = this.node.prevPresenceContext || {};
    if (!this.node.animationState || t === s) return;
    const i = this.node.animationState.setActive("exit", !t);
    n &&
      !t &&
      i.then(() => {
        n(this.id);
      });
  }
  mount() {
    const { register: t, onExitComplete: n } = this.node.presenceContext || {};
    (n && n(this.id), t && (this.unmount = t(this.id)));
  }
  unmount() {}
}
const Wn = { animation: { Feature: Hn }, exit: { Feature: En } };
function It(e, t, n, s = { passive: !0 }) {
  return (e.addEventListener(t, n, s), () => e.removeEventListener(t, n));
}
function ee(e) {
  return { point: { x: e.pageX, y: e.pageY } };
}
function kn({ top: e, left: t, right: n, bottom: s }) {
  return { x: { min: t, max: n }, y: { min: e, max: s } };
}
function $n(e, t) {
  if (!t) return e;
  const n = t({ x: e.left, y: e.top }),
    s = t({ x: e.right, y: e.bottom });
  return { top: n.y, left: n.x, bottom: s.y, right: s.x };
}
const Ft = () => ({ min: 0, max: 0 }),
  ne = () => ({ x: Ft(), y: Ft() });
function Kn(e, t) {
  return kn($n(e.getBoundingClientRect(), t));
}
function Rt(e, t, n) {
  const { props: s } = e;
  e.animationState &&
    s.whileHover &&
    e.animationState.setActive("whileHover", n === "Start");
  const i = "onHover" + n,
    r = s[i];
  r && R.postRender(() => r(t, ee(t)));
}
class Gn extends D {
  mount() {
    const { current: t } = this.node;
    t &&
      (this.unmount = fe(
        t,
        (n, s) => (Rt(this.node, s, "Start"), (i) => Rt(this.node, i, "End")),
      ));
  }
  unmount() {}
}
class Un extends D {
  constructor() {
    (super(...arguments), (this.isActive = !1));
  }
  onFocus() {
    let t = !1;
    try {
      t = this.node.current.matches(":focus-visible");
    } catch {
      t = !0;
    }
    !t ||
      !this.node.animationState ||
      (this.node.animationState.setActive("whileFocus", !0),
      (this.isActive = !0));
  }
  onBlur() {
    !this.isActive ||
      !this.node.animationState ||
      (this.node.animationState.setActive("whileFocus", !1),
      (this.isActive = !1));
  }
  mount() {
    this.unmount = Se(
      It(this.node.current, "focus", () => this.onFocus()),
      It(this.node.current, "blur", () => this.onBlur()),
    );
  }
  unmount() {}
}
function Ot(e, t, n) {
  const { props: s } = e;
  if (e.current instanceof HTMLButtonElement && e.current.disabled) return;
  e.animationState &&
    s.whileTap &&
    e.animationState.setActive("whileTap", n === "Start");
  const i = "onTap" + (n === "End" ? "" : n),
    r = s[i];
  r && R.postRender(() => r(t, ee(t)));
}
class zn extends D {
  mount() {
    const { current: t } = this.node;
    t &&
      (this.unmount = de(
        t,
        (n, s) => (
          Ot(this.node, s, "Start"),
          (i, { success: r }) => Ot(this.node, i, r ? "End" : "Cancel")
        ),
        { useGlobalTarget: this.node.props.globalTapTarget },
      ));
  }
  unmount() {}
}
const it = new WeakMap(),
  tt = new WeakMap(),
  _n = (e) => {
    const t = it.get(e.target);
    t && t(e);
  },
  qn = (e) => {
    e.forEach(_n);
  };
function Xn({ root: e, ...t }) {
  const n = e || document;
  tt.has(n) || tt.set(n, {});
  const s = tt.get(n),
    i = JSON.stringify(t);
  return (
    s[i] || (s[i] = new IntersectionObserver(qn, { root: e, ...t })),
    s[i]
  );
}
function Zn(e, t, n) {
  const s = Xn(t);
  return (
    it.set(e, n),
    s.observe(e),
    () => {
      (it.delete(e), s.unobserve(e));
    }
  );
}
const Yn = { some: 0, all: 1 };
class Jn extends D {
  constructor() {
    (super(...arguments), (this.hasEnteredView = !1), (this.isInView = !1));
  }
  startObserver() {
    this.unmount();
    const { viewport: t = {} } = this.node.getProps(),
      { root: n, margin: s, amount: i = "some", once: r } = t,
      a = {
        root: n ? n.current : void 0,
        rootMargin: s,
        threshold: typeof i == "number" ? i : Yn[i],
      },
      f = (c) => {
        const { isIntersecting: u } = c;
        if (
          this.isInView === u ||
          ((this.isInView = u), r && !u && this.hasEnteredView)
        )
          return;
        (u && (this.hasEnteredView = !0),
          this.node.animationState &&
            this.node.animationState.setActive("whileInView", u));
        const { onViewportEnter: o, onViewportLeave: d } = this.node.getProps(),
          l = u ? o : d;
        l && l(c);
      };
    return Zn(this.node.current, a, f);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u") return;
    const { props: t, prevProps: n } = this.node;
    ["amount", "margin", "root"].some(Qn(t, n)) && this.startObserver();
  }
  unmount() {}
}
function Qn({ viewport: e = {} }, { viewport: t = {} } = {}) {
  return (n) => e[n] !== t[n];
}
const ts = {
    inView: { Feature: Jn },
    tap: { Feature: zn },
    focus: { Feature: Un },
    hover: { Feature: Gn },
  },
  rt = { current: null },
  se = { current: !1 };
function es() {
  if (((se.current = !0), !!ut))
    if (window.matchMedia) {
      const e = window.matchMedia("(prefers-reduced-motion)"),
        t = () => (rt.current = e.matches);
      (e.addListener(t), t());
    } else rt.current = !1;
}
const ns = new WeakMap();
function ss(e, t, n) {
  for (const s in t) {
    const i = t[s],
      r = n[s];
    if (x(i)) e.addValue(s, i);
    else if (x(r)) e.addValue(s, k(i, { owner: e }));
    else if (r !== i)
      if (e.hasValue(s)) {
        const a = e.getValue(s);
        a.liveStyle === !0 ? a.jump(i) : a.hasAnimated || a.set(i);
      } else {
        const a = e.getStaticValue(s);
        e.addValue(s, k(a !== void 0 ? a : i, { owner: e }));
      }
  }
  for (const s in n) t[s] === void 0 && e.removeValue(s);
  return t;
}
const Lt = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete",
];
class is {
  scrapeMotionValuesFromProps(t, n, s) {
    return {};
  }
  constructor(
    {
      parent: t,
      props: n,
      presenceContext: s,
      reducedMotionConfig: i,
      blockInitialAnimation: r,
      visualState: a,
    },
    f = {},
  ) {
    ((this.current = null),
      (this.children = new Set()),
      (this.isVariantNode = !1),
      (this.isControllingVariants = !1),
      (this.shouldReduceMotion = null),
      (this.values = new Map()),
      (this.KeyframeResolver = he),
      (this.features = {}),
      (this.valueSubscriptions = new Map()),
      (this.prevMotionValues = {}),
      (this.events = {}),
      (this.propEventSubscriptions = {}),
      (this.notifyUpdate = () => this.notify("Update", this.latestValues)),
      (this.render = () => {
        this.current &&
          (this.triggerBuild(),
          this.renderInstance(
            this.current,
            this.renderState,
            this.props.style,
            this.projection,
          ));
      }),
      (this.renderScheduledAt = 0),
      (this.scheduleRender = () => {
        const l = pe.now();
        this.renderScheduledAt < l &&
          ((this.renderScheduledAt = l), R.render(this.render, !1, !0));
      }));
    const { latestValues: c, renderState: u } = a;
    ((this.latestValues = c),
      (this.baseTarget = { ...c }),
      (this.initialValues = n.initial ? { ...c } : {}),
      (this.renderState = u),
      (this.parent = t),
      (this.props = n),
      (this.presenceContext = s),
      (this.depth = t ? t.depth + 1 : 0),
      (this.reducedMotionConfig = i),
      (this.options = f),
      (this.blockInitialAnimation = !!r),
      (this.isControllingVariants = q(n)),
      (this.isVariantNode = Wt(n)),
      this.isVariantNode && (this.variantChildren = new Set()),
      (this.manuallyAnimateOnMount = !!(t && t.current)));
    const { willChange: o, ...d } = this.scrapeMotionValuesFromProps(
      n,
      {},
      this,
    );
    for (const l in d) {
      const p = d[l];
      c[l] !== void 0 && x(p) && p.set(c[l], !1);
    }
  }
  mount(t) {
    ((this.current = t),
      ns.set(t, this),
      this.projection && !this.projection.instance && this.projection.mount(t),
      this.parent &&
        this.isVariantNode &&
        !this.isControllingVariants &&
        (this.removeFromVariantTree = this.parent.addVariantChild(this)),
      this.values.forEach((n, s) => this.bindToMotionValue(s, n)),
      se.current || es(),
      (this.shouldReduceMotion =
        this.reducedMotionConfig === "never"
          ? !1
          : this.reducedMotionConfig === "always"
            ? !0
            : rt.current),
      this.parent && this.parent.children.add(this),
      this.update(this.props, this.presenceContext));
  }
  unmount() {
    (this.projection && this.projection.unmount(),
      xt(this.notifyUpdate),
      xt(this.render),
      this.valueSubscriptions.forEach((t) => t()),
      this.valueSubscriptions.clear(),
      this.removeFromVariantTree && this.removeFromVariantTree(),
      this.parent && this.parent.children.delete(this));
    for (const t in this.events) this.events[t].clear();
    for (const t in this.features) {
      const n = this.features[t];
      n && (n.unmount(), (n.isMounted = !1));
    }
    this.current = null;
  }
  bindToMotionValue(t, n) {
    this.valueSubscriptions.has(t) && this.valueSubscriptions.get(t)();
    const s = L.has(t);
    s && this.onBindTransform && this.onBindTransform();
    const i = n.on("change", (f) => {
        ((this.latestValues[t] = f),
          this.props.onUpdate && R.preRender(this.notifyUpdate),
          s && this.projection && (this.projection.isTransformDirty = !0));
      }),
      r = n.on("renderRequest", this.scheduleRender);
    let a;
    (window.MotionCheckAppearSync &&
      (a = window.MotionCheckAppearSync(this, t, n)),
      this.valueSubscriptions.set(t, () => {
        (i(), r(), a && a(), n.owner && n.stop());
      }));
  }
  sortNodePosition(t) {
    return !this.current ||
      !this.sortInstanceNodePosition ||
      this.type !== t.type
      ? 0
      : this.sortInstanceNodePosition(this.current, t.current);
  }
  updateFeatures() {
    let t = "animation";
    for (t in O) {
      const n = O[t];
      if (!n) continue;
      const { isEnabled: s, Feature: i } = n;
      if (
        (!this.features[t] &&
          i &&
          s(this.props) &&
          (this.features[t] = new i(this)),
        this.features[t])
      ) {
        const r = this.features[t];
        r.isMounted ? r.update() : (r.mount(), (r.isMounted = !0));
      }
    }
  }
  triggerBuild() {
    this.build(this.renderState, this.latestValues, this.props);
  }
  measureViewportBox() {
    return this.current
      ? this.measureInstanceViewportBox(this.current, this.props)
      : ne();
  }
  getStaticValue(t) {
    return this.latestValues[t];
  }
  setStaticValue(t, n) {
    this.latestValues[t] = n;
  }
  update(t, n) {
    ((t.transformTemplate || this.props.transformTemplate) &&
      this.scheduleRender(),
      (this.prevProps = this.props),
      (this.props = t),
      (this.prevPresenceContext = this.presenceContext),
      (this.presenceContext = n));
    for (let s = 0; s < Lt.length; s++) {
      const i = Lt[s];
      this.propEventSubscriptions[i] &&
        (this.propEventSubscriptions[i](),
        delete this.propEventSubscriptions[i]);
      const r = "on" + i,
        a = t[r];
      a && (this.propEventSubscriptions[i] = this.on(i, a));
    }
    ((this.prevMotionValues = ss(
      this,
      this.scrapeMotionValuesFromProps(t, this.prevProps, this),
      this.prevMotionValues,
    )),
      this.handleChildMotionValue && this.handleChildMotionValue());
  }
  getProps() {
    return this.props;
  }
  getVariant(t) {
    return this.props.variants ? this.props.variants[t] : void 0;
  }
  getDefaultTransition() {
    return this.props.transition;
  }
  getTransformPagePoint() {
    return this.props.transformPagePoint;
  }
  getClosestVariantNode() {
    return this.isVariantNode
      ? this
      : this.parent
        ? this.parent.getClosestVariantNode()
        : void 0;
  }
  addVariantChild(t) {
    const n = this.getClosestVariantNode();
    if (n)
      return (
        n.variantChildren && n.variantChildren.add(t),
        () => n.variantChildren.delete(t)
      );
  }
  addValue(t, n) {
    const s = this.values.get(t);
    n !== s &&
      (s && this.removeValue(t),
      this.bindToMotionValue(t, n),
      this.values.set(t, n),
      (this.latestValues[t] = n.get()));
  }
  removeValue(t) {
    this.values.delete(t);
    const n = this.valueSubscriptions.get(t);
    (n && (n(), this.valueSubscriptions.delete(t)),
      delete this.latestValues[t],
      this.removeValueFromRenderState(t, this.renderState));
  }
  hasValue(t) {
    return this.values.has(t);
  }
  getValue(t, n) {
    if (this.props.values && this.props.values[t]) return this.props.values[t];
    let s = this.values.get(t);
    return (
      s === void 0 &&
        n !== void 0 &&
        ((s = k(n === null ? void 0 : n, { owner: this })),
        this.addValue(t, s)),
      s
    );
  }
  readValue(t, n) {
    let s =
      this.latestValues[t] !== void 0 || !this.current
        ? this.latestValues[t]
        : (this.getBaseTargetFromProps(this.props, t) ??
          this.readValueFromInstance(this.current, t, this.options));
    return (
      s != null &&
        (typeof s == "string" && (xe(s) || be(s))
          ? (s = parseFloat(s))
          : !me(s) && ge.test(n) && (s = ye(t, n)),
        this.setBaseTarget(t, x(s) ? s.get() : s)),
      x(s) ? s.get() : s
    );
  }
  setBaseTarget(t, n) {
    this.baseTarget[t] = n;
  }
  getBaseTarget(t) {
    var r;
    const { initial: n } = this.props;
    let s;
    if (typeof n == "string" || typeof n == "object") {
      const a = Vt(
        this.props,
        n,
        (r = this.presenceContext) == null ? void 0 : r.custom,
      );
      a && (s = a[t]);
    }
    if (n && s !== void 0) return s;
    const i = this.getBaseTargetFromProps(this.props, t);
    return i !== void 0 && !x(i)
      ? i
      : this.initialValues[t] !== void 0 && s === void 0
        ? void 0
        : this.baseTarget[t];
  }
  on(t, n) {
    return (
      this.events[t] || (this.events[t] = new Ae()),
      this.events[t].add(n)
    );
  }
  notify(t, ...n) {
    this.events[t] && this.events[t].notify(...n);
  }
}
class ie extends is {
  constructor() {
    (super(...arguments), (this.KeyframeResolver = Ve));
  }
  sortInstanceNodePosition(t, n) {
    return t.compareDocumentPosition(n) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(t, n) {
    return t.style ? t.style[n] : void 0;
  }
  removeValueFromRenderState(t, { vars: n, style: s }) {
    (delete n[t], delete s[t]);
  }
  handleChildMotionValue() {
    this.childSubscription &&
      (this.childSubscription(), delete this.childSubscription);
    const { children: t } = this.props;
    x(t) &&
      (this.childSubscription = t.on("change", (n) => {
        this.current && (this.current.textContent = `${n}`);
      }));
  }
}
function re(e, { style: t, vars: n }, s, i) {
  Object.assign(e.style, t, i && i.getProjectionStyles(s));
  for (const r in n) e.style.setProperty(r, n[r]);
}
function rs(e) {
  return window.getComputedStyle(e);
}
class os extends ie {
  constructor() {
    (super(...arguments), (this.type = "html"), (this.renderInstance = re));
  }
  readValueFromInstance(t, n) {
    if (L.has(n)) return Ce(t, n);
    {
      const s = rs(t),
        i = (jt(n) ? s.getPropertyValue(n) : s[n]) || 0;
      return typeof i == "string" ? i.trim() : i;
    }
  }
  measureInstanceViewportBox(t, { transformPagePoint: n }) {
    return Kn(t, n);
  }
  build(t, n, s) {
    mt(t, n, s.transformTemplate);
  }
  scrapeMotionValuesFromProps(t, n, s) {
    return Ct(t, n, s);
  }
}
const oe = new Set([
  "baseFrequency",
  "diffuseConstant",
  "kernelMatrix",
  "kernelUnitLength",
  "keySplines",
  "keyTimes",
  "limitingConeAngle",
  "markerHeight",
  "markerWidth",
  "numOctaves",
  "targetX",
  "targetY",
  "surfaceScale",
  "specularConstant",
  "specularExponent",
  "stdDeviation",
  "tableValues",
  "viewBox",
  "gradientTransform",
  "pathLength",
  "startOffset",
  "textLength",
  "lengthAdjust",
]);
function as(e, t, n, s) {
  re(e, t, void 0, s);
  for (const i in t.attrs) e.setAttribute(oe.has(i) ? i : pt(i), t.attrs[i]);
}
class us extends ie {
  constructor() {
    (super(...arguments),
      (this.type = "svg"),
      (this.isSVGTag = !1),
      (this.measureInstanceViewportBox = ne));
  }
  getBaseTargetFromProps(t, n) {
    return t[n];
  }
  readValueFromInstance(t, n) {
    if (L.has(n)) {
      const s = ve(n);
      return (s && s.default) || 0;
    }
    return ((n = oe.has(n) ? n : pt(n)), t.getAttribute(n));
  }
  scrapeMotionValuesFromProps(t, n, s) {
    return Zt(t, n, s);
  }
  build(t, n, s) {
    zt(t, n, this.isSVGTag, s.transformTemplate, s.style);
  }
  renderInstance(t, n, s, i) {
    as(t, n, s, i);
  }
  mount(t) {
    ((this.isSVGTag = qt(t.tagName)), super.mount(t));
  }
}
const cs = (e, t) =>
    yt(e) ? new us(t) : new os(t, { allowProjection: e !== h.Fragment }),
  bs = { renderer: cs, ...Wn, ...ts };
function ls(e) {
  e.values.forEach((t) => t.stop());
}
function ot(e, t) {
  [...t].reverse().forEach((s) => {
    const i = e.getVariant(s);
    (i && vt(e, i),
      e.variantChildren &&
        e.variantChildren.forEach((r) => {
          ot(r, t);
        }));
  });
}
function fs(e, t) {
  if (Array.isArray(t)) return ot(e, t);
  if (typeof t == "string") return ot(e, [t]);
  vt(e, t);
}
function ds() {
  const e = new Set(),
    t = {
      subscribe(n) {
        return (e.add(n), () => void e.delete(n));
      },
      start(n, s) {
        const i = [];
        return (
          e.forEach((r) => {
            i.push(Jt(r, n, { transitionOverride: s }));
          }),
          Promise.all(i)
        );
      },
      set(n) {
        return e.forEach((s) => {
          fs(s, n);
        });
      },
      stop() {
        e.forEach((n) => {
          ls(n);
        });
      },
      mount() {
        return () => {
          t.stop();
        };
      },
    };
  return t;
}
function hs() {
  const e = G(ds);
  return (ct(e.mount, []), e);
}
const As = hs,
  ps = { some: 0, all: 1 };
function ms(e, t, { root: n, margin: s, amount: i = "some" } = {}) {
  const r = we(e),
    a = new WeakMap(),
    f = (u) => {
      u.forEach((o) => {
        const d = a.get(o.target);
        if (o.isIntersecting !== !!d)
          if (o.isIntersecting) {
            const l = t(o.target, o);
            typeof l == "function" ? a.set(o.target, l) : c.unobserve(o.target);
          } else typeof d == "function" && (d(o), a.delete(o.target));
      });
    },
    c = new IntersectionObserver(f, {
      root: n,
      rootMargin: s,
      threshold: typeof i == "number" ? i : ps[i],
    });
  return (r.forEach((u) => c.observe(u)), () => c.disconnect());
}
function Ms(
  e,
  { root: t, margin: n, amount: s, once: i = !1, initial: r = !1 } = {},
) {
  const [a, f] = h.useState(r);
  return (
    h.useEffect(() => {
      if (!e.current || (i && a)) return;
      const c = () => (f(!0), i ? void 0 : () => f(!1)),
        u = { root: (t && t.current) || void 0, margin: n, amount: s };
      return ms(e.current, c, u);
    }, [t, e, n, i, s]),
    a
  );
}
export { ws as A, Ss as L, Ms as a, bs as d, xs as m, As as u };
