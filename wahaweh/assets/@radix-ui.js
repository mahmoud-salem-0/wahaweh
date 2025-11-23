import { r as a, j as d, e as z, R as Qo } from "./react.js";
import { r as ct, G as en } from "./react-dom.js";
import {
  u as tn,
  a as on,
  o as nn,
  s as rn,
  f as sn,
  b as an,
  c as cn,
  h as un,
  l as ln,
} from "./@floating-ui-4K.js";
import { h as ut } from "./aria-hidden.js";
import { R as lt } from "./react-remove-scroll.js";
function b(e, t, { checkForDefaultPrevented: o = !0 } = {}) {
  return function (r) {
    if ((e == null || e(r), o === !1 || !r.defaultPrevented))
      return t == null ? void 0 : t(r);
  };
}
function dn(e, t) {
  typeof e == "function" ? e(t) : e != null && (e.current = t);
}
function dt(...e) {
  return (t) => e.forEach((o) => dn(o, t));
}
function I(...e) {
  return a.useCallback(dt(...e), e);
}
function fn(e, t = []) {
  let o = [];
  function n(s, i) {
    const c = a.createContext(i),
      l = o.length;
    o = [...o, i];
    function u(f) {
      const { scope: v, children: h, ...g } = f,
        p = (v == null ? void 0 : v[e][l]) || c,
        x = a.useMemo(() => g, Object.values(g));
      return d.jsx(p.Provider, { value: x, children: h });
    }
    function m(f, v) {
      const h = (v == null ? void 0 : v[e][l]) || c,
        g = a.useContext(h);
      if (g) return g;
      if (i !== void 0) return i;
      throw new Error(`\`${f}\` must be used within \`${s}\``);
    }
    return ((u.displayName = s + "Provider"), [u, m]);
  }
  const r = () => {
    const s = o.map((i) => a.createContext(i));
    return function (c) {
      const l = (c == null ? void 0 : c[e]) || s;
      return a.useMemo(() => ({ [`__scope${e}`]: { ...c, [e]: l } }), [c, l]);
    };
  };
  return ((r.scopeName = e), [n, pn(r, ...t)]);
}
function pn(...e) {
  const t = e[0];
  if (e.length === 1) return t;
  const o = () => {
    const n = e.map((r) => ({ useScope: r(), scopeName: r.scopeName }));
    return function (s) {
      const i = n.reduce((c, { useScope: l, scopeName: u }) => {
        const f = l(s)[`__scope${u}`];
        return { ...c, ...f };
      }, {});
      return a.useMemo(() => ({ [`__scope${t.scopeName}`]: i }), [i]);
    };
  };
  return ((o.scopeName = t.scopeName), o);
}
var J = a.forwardRef((e, t) => {
  const { children: o, ...n } = e,
    r = a.Children.toArray(o),
    s = r.find(mn);
  if (s) {
    const i = s.props.children,
      c = r.map((l) =>
        l === s
          ? a.Children.count(i) > 1
            ? a.Children.only(null)
            : a.isValidElement(i)
              ? i.props.children
              : null
          : l,
      );
    return d.jsx(ye, {
      ...n,
      ref: t,
      children: a.isValidElement(i) ? a.cloneElement(i, void 0, c) : null,
    });
  }
  return d.jsx(ye, { ...n, ref: t, children: o });
});
J.displayName = "Slot";
var ye = a.forwardRef((e, t) => {
  const { children: o, ...n } = e;
  if (a.isValidElement(o)) {
    const r = hn(o);
    return a.cloneElement(o, { ...gn(n, o.props), ref: t ? dt(t, r) : r });
  }
  return a.Children.count(o) > 1 ? a.Children.only(null) : null;
});
ye.displayName = "SlotClone";
var vn = ({ children: e }) => d.jsx(d.Fragment, { children: e });
function mn(e) {
  return a.isValidElement(e) && e.type === vn;
}
function gn(e, t) {
  const o = { ...t };
  for (const n in t) {
    const r = e[n],
      s = t[n];
    /^on[A-Z]/.test(n)
      ? r && s
        ? (o[n] = (...c) => {
            (s(...c), r(...c));
          })
        : r && (o[n] = r)
      : n === "style"
        ? (o[n] = { ...r, ...s })
        : n === "className" && (o[n] = [r, s].filter(Boolean).join(" "));
  }
  return { ...e, ...o };
}
function hn(e) {
  var n, r;
  let t =
      (n = Object.getOwnPropertyDescriptor(e.props, "ref")) == null
        ? void 0
        : n.get,
    o = t && "isReactWarning" in t && t.isReactWarning;
  return o
    ? e.ref
    : ((t =
        (r = Object.getOwnPropertyDescriptor(e, "ref")) == null
          ? void 0
          : r.get),
      (o = t && "isReactWarning" in t && t.isReactWarning),
      o ? e.props.ref : e.props.ref || e.ref);
}
function ft(e) {
  const t = e + "CollectionProvider",
    [o, n] = fn(t),
    [r, s] = o(t, { collectionRef: { current: null }, itemMap: new Map() }),
    i = (h) => {
      const { scope: g, children: p } = h,
        x = z.useRef(null),
        E = z.useRef(new Map()).current;
      return d.jsx(r, { scope: g, itemMap: E, collectionRef: x, children: p });
    };
  i.displayName = t;
  const c = e + "CollectionSlot",
    l = z.forwardRef((h, g) => {
      const { scope: p, children: x } = h,
        E = s(c, p),
        C = I(g, E.collectionRef);
      return d.jsx(J, { ref: C, children: x });
    });
  l.displayName = c;
  const u = e + "CollectionItemSlot",
    m = "data-radix-collection-item",
    f = z.forwardRef((h, g) => {
      const { scope: p, children: x, ...E } = h,
        C = z.useRef(null),
        y = I(g, C),
        w = s(u, p);
      return (
        z.useEffect(
          () => (
            w.itemMap.set(C, { ref: C, ...E }),
            () => void w.itemMap.delete(C)
          ),
        ),
        d.jsx(J, { [m]: "", ref: y, children: x })
      );
    });
  f.displayName = u;
  function v(h) {
    const g = s(e + "CollectionConsumer", h);
    return z.useCallback(() => {
      const x = g.collectionRef.current;
      if (!x) return [];
      const E = Array.from(x.querySelectorAll(`[${m}]`));
      return Array.from(g.itemMap.values()).sort(
        (w, S) => E.indexOf(w.ref.current) - E.indexOf(S.ref.current),
      );
    }, [g.collectionRef, g.itemMap]);
  }
  return [{ Provider: i, Slot: l, ItemSlot: f }, v, n];
}
function xn(e, t) {
  const o = a.createContext(t),
    n = (s) => {
      const { children: i, ...c } = s,
        l = a.useMemo(() => c, Object.values(c));
      return d.jsx(o.Provider, { value: l, children: i });
    };
  n.displayName = e + "Provider";
  function r(s) {
    const i = a.useContext(o);
    if (i) return i;
    if (t !== void 0) return t;
    throw new Error(`\`${s}\` must be used within \`${e}\``);
  }
  return [n, r];
}
function ee(e, t = []) {
  let o = [];
  function n(s, i) {
    const c = a.createContext(i),
      l = o.length;
    o = [...o, i];
    const u = (f) => {
      var E;
      const { scope: v, children: h, ...g } = f,
        p = ((E = v == null ? void 0 : v[e]) == null ? void 0 : E[l]) || c,
        x = a.useMemo(() => g, Object.values(g));
      return d.jsx(p.Provider, { value: x, children: h });
    };
    u.displayName = s + "Provider";
    function m(f, v) {
      var p;
      const h = ((p = v == null ? void 0 : v[e]) == null ? void 0 : p[l]) || c,
        g = a.useContext(h);
      if (g) return g;
      if (i !== void 0) return i;
      throw new Error(`\`${f}\` must be used within \`${s}\``);
    }
    return [u, m];
  }
  const r = () => {
    const s = o.map((i) => a.createContext(i));
    return function (c) {
      const l = (c == null ? void 0 : c[e]) || s;
      return a.useMemo(() => ({ [`__scope${e}`]: { ...c, [e]: l } }), [c, l]);
    };
  };
  return ((r.scopeName = e), [n, En(r, ...t)]);
}
function En(...e) {
  const t = e[0];
  if (e.length === 1) return t;
  const o = () => {
    const n = e.map((r) => ({ useScope: r(), scopeName: r.scopeName }));
    return function (s) {
      const i = n.reduce((c, { useScope: l, scopeName: u }) => {
        const f = l(s)[`__scope${u}`];
        return { ...c, ...f };
      }, {});
      return a.useMemo(() => ({ [`__scope${t.scopeName}`]: i }), [i]);
    };
  };
  return ((o.scopeName = t.scopeName), o);
}
var Cn = [
    "a",
    "button",
    "div",
    "form",
    "h2",
    "h3",
    "img",
    "input",
    "label",
    "li",
    "nav",
    "ol",
    "p",
    "span",
    "svg",
    "ul",
  ],
  R = Cn.reduce((e, t) => {
    const o = a.forwardRef((n, r) => {
      const { asChild: s, ...i } = n,
        c = s ? J : t;
      return (
        typeof window < "u" && (window[Symbol.for("radix-ui")] = !0),
        d.jsx(c, { ...i, ref: r })
      );
    });
    return ((o.displayName = `Primitive.${t}`), { ...e, [t]: o });
  }, {});
function pt(e, t) {
  e && ct.flushSync(() => e.dispatchEvent(t));
}
function M(e) {
  const t = a.useRef(e);
  return (
    a.useEffect(() => {
      t.current = e;
    }),
    a.useMemo(
      () =>
        (...o) => {
          var n;
          return (n = t.current) == null ? void 0 : n.call(t, ...o);
        },
      [],
    )
  );
}
function wn(e, t = globalThis == null ? void 0 : globalThis.document) {
  const o = M(e);
  a.useEffect(() => {
    const n = (r) => {
      r.key === "Escape" && o(r);
    };
    return (
      t.addEventListener("keydown", n, { capture: !0 }),
      () => t.removeEventListener("keydown", n, { capture: !0 })
    );
  }, [o, t]);
}
var yn = "DismissableLayer",
  Pe = "dismissableLayer.update",
  Pn = "dismissableLayer.pointerDownOutside",
  bn = "dismissableLayer.focusOutside",
  Qe,
  vt = a.createContext({
    layers: new Set(),
    layersWithOutsidePointerEventsDisabled: new Set(),
    branches: new Set(),
  }),
  le = a.forwardRef((e, t) => {
    const {
        disableOutsidePointerEvents: o = !1,
        onEscapeKeyDown: n,
        onPointerDownOutside: r,
        onFocusOutside: s,
        onInteractOutside: i,
        onDismiss: c,
        ...l
      } = e,
      u = a.useContext(vt),
      [m, f] = a.useState(null),
      v =
        (m == null ? void 0 : m.ownerDocument) ??
        (globalThis == null ? void 0 : globalThis.document),
      [, h] = a.useState({}),
      g = I(t, (T) => f(T)),
      p = Array.from(u.layers),
      [x] = [...u.layersWithOutsidePointerEventsDisabled].slice(-1),
      E = p.indexOf(x),
      C = m ? p.indexOf(m) : -1,
      y = u.layersWithOutsidePointerEventsDisabled.size > 0,
      w = C >= E,
      S = Tn((T) => {
        const A = T.target,
          D = [...u.branches].some((j) => j.contains(A));
        !w ||
          D ||
          (r == null || r(T),
          i == null || i(T),
          T.defaultPrevented || c == null || c());
      }, v),
      N = An((T) => {
        const A = T.target;
        [...u.branches].some((j) => j.contains(A)) ||
          (s == null || s(T),
          i == null || i(T),
          T.defaultPrevented || c == null || c());
      }, v);
    return (
      wn((T) => {
        C === u.layers.size - 1 &&
          (n == null || n(T),
          !T.defaultPrevented && c && (T.preventDefault(), c()));
      }, v),
      a.useEffect(() => {
        if (m)
          return (
            o &&
              (u.layersWithOutsidePointerEventsDisabled.size === 0 &&
                ((Qe = v.body.style.pointerEvents),
                (v.body.style.pointerEvents = "none")),
              u.layersWithOutsidePointerEventsDisabled.add(m)),
            u.layers.add(m),
            et(),
            () => {
              o &&
                u.layersWithOutsidePointerEventsDisabled.size === 1 &&
                (v.body.style.pointerEvents = Qe);
            }
          );
      }, [m, v, o, u]),
      a.useEffect(
        () => () => {
          m &&
            (u.layers.delete(m),
            u.layersWithOutsidePointerEventsDisabled.delete(m),
            et());
        },
        [m, u],
      ),
      a.useEffect(() => {
        const T = () => h({});
        return (
          document.addEventListener(Pe, T),
          () => document.removeEventListener(Pe, T)
        );
      }, []),
      d.jsx(R.div, {
        ...l,
        ref: g,
        style: {
          pointerEvents: y ? (w ? "auto" : "none") : void 0,
          ...e.style,
        },
        onFocusCapture: b(e.onFocusCapture, N.onFocusCapture),
        onBlurCapture: b(e.onBlurCapture, N.onBlurCapture),
        onPointerDownCapture: b(e.onPointerDownCapture, S.onPointerDownCapture),
      })
    );
  });
le.displayName = yn;
var Rn = "DismissableLayerBranch",
  mt = a.forwardRef((e, t) => {
    const o = a.useContext(vt),
      n = a.useRef(null),
      r = I(t, n);
    return (
      a.useEffect(() => {
        const s = n.current;
        if (s)
          return (
            o.branches.add(s),
            () => {
              o.branches.delete(s);
            }
          );
      }, [o.branches]),
      d.jsx(R.div, { ...e, ref: r })
    );
  });
mt.displayName = Rn;
function Tn(e, t = globalThis == null ? void 0 : globalThis.document) {
  const o = M(e),
    n = a.useRef(!1),
    r = a.useRef(() => {});
  return (
    a.useEffect(() => {
      const s = (c) => {
          if (c.target && !n.current) {
            let l = function () {
              gt(Pn, o, u, { discrete: !0 });
            };
            const u = { originalEvent: c };
            c.pointerType === "touch"
              ? (t.removeEventListener("click", r.current),
                (r.current = l),
                t.addEventListener("click", r.current, { once: !0 }))
              : l();
          } else t.removeEventListener("click", r.current);
          n.current = !1;
        },
        i = window.setTimeout(() => {
          t.addEventListener("pointerdown", s);
        }, 0);
      return () => {
        (window.clearTimeout(i),
          t.removeEventListener("pointerdown", s),
          t.removeEventListener("click", r.current));
      };
    }, [t, o]),
    { onPointerDownCapture: () => (n.current = !0) }
  );
}
function An(e, t = globalThis == null ? void 0 : globalThis.document) {
  const o = M(e),
    n = a.useRef(!1);
  return (
    a.useEffect(() => {
      const r = (s) => {
        s.target &&
          !n.current &&
          gt(bn, o, { originalEvent: s }, { discrete: !1 });
      };
      return (
        t.addEventListener("focusin", r),
        () => t.removeEventListener("focusin", r)
      );
    }, [t, o]),
    {
      onFocusCapture: () => (n.current = !0),
      onBlurCapture: () => (n.current = !1),
    }
  );
}
function et() {
  const e = new CustomEvent(Pe);
  document.dispatchEvent(e);
}
function gt(e, t, o, { discrete: n }) {
  const r = o.originalEvent.target,
    s = new CustomEvent(e, { bubbles: !1, cancelable: !0, detail: o });
  (t && r.addEventListener(e, t, { once: !0 }),
    n ? pt(r, s) : r.dispatchEvent(s));
}
var Sn = le,
  Nn = mt,
  V = globalThis != null && globalThis.document ? a.useLayoutEffect : () => {},
  _n = "Portal",
  de = a.forwardRef((e, t) => {
    var c;
    const { container: o, ...n } = e,
      [r, s] = a.useState(!1);
    V(() => s(!0), []);
    const i =
      o ||
      (r &&
        ((c = globalThis == null ? void 0 : globalThis.document) == null
          ? void 0
          : c.body));
    return i ? en.createPortal(d.jsx(R.div, { ...n, ref: t }), i) : null;
  });
de.displayName = _n;
function In(e, t) {
  return a.useReducer((o, n) => t[o][n] ?? o, e);
}
var K = (e) => {
  const { present: t, children: o } = e,
    n = On(t),
    r =
      typeof o == "function" ? o({ present: n.isPresent }) : a.Children.only(o),
    s = I(n.ref, Dn(r));
  return typeof o == "function" || n.isPresent
    ? a.cloneElement(r, { ref: s })
    : null;
};
K.displayName = "Presence";
function On(e) {
  const [t, o] = a.useState(),
    n = a.useRef({}),
    r = a.useRef(e),
    s = a.useRef("none"),
    i = e ? "mounted" : "unmounted",
    [c, l] = In(i, {
      mounted: { UNMOUNT: "unmounted", ANIMATION_OUT: "unmountSuspended" },
      unmountSuspended: { MOUNT: "mounted", ANIMATION_END: "unmounted" },
      unmounted: { MOUNT: "mounted" },
    });
  return (
    a.useEffect(() => {
      const u = ie(n.current);
      s.current = c === "mounted" ? u : "none";
    }, [c]),
    V(() => {
      const u = n.current,
        m = r.current;
      if (m !== e) {
        const v = s.current,
          h = ie(u);
        (e
          ? l("MOUNT")
          : h === "none" || (u == null ? void 0 : u.display) === "none"
            ? l("UNMOUNT")
            : l(m && v !== h ? "ANIMATION_OUT" : "UNMOUNT"),
          (r.current = e));
      }
    }, [e, l]),
    V(() => {
      if (t) {
        let u;
        const m = t.ownerDocument.defaultView ?? window,
          f = (h) => {
            const p = ie(n.current).includes(h.animationName);
            if (h.target === t && p && (l("ANIMATION_END"), !r.current)) {
              const x = t.style.animationFillMode;
              ((t.style.animationFillMode = "forwards"),
                (u = m.setTimeout(() => {
                  t.style.animationFillMode === "forwards" &&
                    (t.style.animationFillMode = x);
                })));
            }
          },
          v = (h) => {
            h.target === t && (s.current = ie(n.current));
          };
        return (
          t.addEventListener("animationstart", v),
          t.addEventListener("animationcancel", f),
          t.addEventListener("animationend", f),
          () => {
            (m.clearTimeout(u),
              t.removeEventListener("animationstart", v),
              t.removeEventListener("animationcancel", f),
              t.removeEventListener("animationend", f));
          }
        );
      } else l("ANIMATION_END");
    }, [t, l]),
    {
      isPresent: ["mounted", "unmountSuspended"].includes(c),
      ref: a.useCallback((u) => {
        (u && (n.current = getComputedStyle(u)), o(u));
      }, []),
    }
  );
}
function ie(e) {
  return (e == null ? void 0 : e.animationName) || "none";
}
function Dn(e) {
  var n, r;
  let t =
      (n = Object.getOwnPropertyDescriptor(e.props, "ref")) == null
        ? void 0
        : n.get,
    o = t && "isReactWarning" in t && t.isReactWarning;
  return o
    ? e.ref
    : ((t =
        (r = Object.getOwnPropertyDescriptor(e, "ref")) == null
          ? void 0
          : r.get),
      (o = t && "isReactWarning" in t && t.isReactWarning),
      o ? e.props.ref : e.props.ref || e.ref);
}
function te({ prop: e, defaultProp: t, onChange: o = () => {} }) {
  const [n, r] = Fn({ defaultProp: t, onChange: o }),
    s = e !== void 0,
    i = s ? e : n,
    c = M(o),
    l = a.useCallback(
      (u) => {
        if (s) {
          const f = typeof u == "function" ? u(e) : u;
          f !== e && c(f);
        } else r(u);
      },
      [s, e, r, c],
    );
  return [i, l];
}
function Fn({ defaultProp: e, onChange: t }) {
  const o = a.useState(e),
    [n] = o,
    r = a.useRef(n),
    s = M(t);
  return (
    a.useEffect(() => {
      r.current !== n && (s(n), (r.current = n));
    }, [n, r, s]),
    o
  );
}
var Mn = "VisuallyHidden",
  Se = a.forwardRef((e, t) =>
    d.jsx(R.span, {
      ...e,
      ref: t,
      style: {
        position: "absolute",
        border: 0,
        width: 1,
        height: 1,
        padding: 0,
        margin: -1,
        overflow: "hidden",
        clip: "rect(0, 0, 0, 0)",
        whiteSpace: "nowrap",
        wordWrap: "normal",
        ...e.style,
      },
    }),
  );
Se.displayName = Mn;
var Ne = "ToastProvider",
  [_e, jn, Ln] = ft("Toast"),
  [ht, Es] = ee("Toast", [Ln]),
  [$n, fe] = ht(Ne),
  xt = (e) => {
    const {
        __scopeToast: t,
        label: o = "Notification",
        duration: n = 5e3,
        swipeDirection: r = "right",
        swipeThreshold: s = 50,
        children: i,
      } = e,
      [c, l] = a.useState(null),
      [u, m] = a.useState(0),
      f = a.useRef(!1),
      v = a.useRef(!1);
    return (
      o.trim() ||
        console.error(
          `Invalid prop \`label\` supplied to \`${Ne}\`. Expected non-empty \`string\`.`,
        ),
      d.jsx(_e.Provider, {
        scope: t,
        children: d.jsx($n, {
          scope: t,
          label: o,
          duration: n,
          swipeDirection: r,
          swipeThreshold: s,
          toastCount: u,
          viewport: c,
          onViewportChange: l,
          onToastAdd: a.useCallback(() => m((h) => h + 1), []),
          onToastRemove: a.useCallback(() => m((h) => h - 1), []),
          isFocusedToastEscapeKeyDownRef: f,
          isClosePausedRef: v,
          children: i,
        }),
      })
    );
  };
xt.displayName = Ne;
var Et = "ToastViewport",
  kn = ["F8"],
  be = "toast.viewportPause",
  Re = "toast.viewportResume",
  Ct = a.forwardRef((e, t) => {
    const {
        __scopeToast: o,
        hotkey: n = kn,
        label: r = "Notifications ({hotkey})",
        ...s
      } = e,
      i = fe(Et, o),
      c = jn(o),
      l = a.useRef(null),
      u = a.useRef(null),
      m = a.useRef(null),
      f = a.useRef(null),
      v = I(t, f, i.onViewportChange),
      h = n.join("+").replace(/Key/g, "").replace(/Digit/g, ""),
      g = i.toastCount > 0;
    (a.useEffect(() => {
      const x = (E) => {
        var y;
        n.length !== 0 &&
          n.every((w) => E[w] || E.code === w) &&
          ((y = f.current) == null || y.focus());
      };
      return (
        document.addEventListener("keydown", x),
        () => document.removeEventListener("keydown", x)
      );
    }, [n]),
      a.useEffect(() => {
        const x = l.current,
          E = f.current;
        if (g && x && E) {
          const C = () => {
              if (!i.isClosePausedRef.current) {
                const N = new CustomEvent(be);
                (E.dispatchEvent(N), (i.isClosePausedRef.current = !0));
              }
            },
            y = () => {
              if (i.isClosePausedRef.current) {
                const N = new CustomEvent(Re);
                (E.dispatchEvent(N), (i.isClosePausedRef.current = !1));
              }
            },
            w = (N) => {
              !x.contains(N.relatedTarget) && y();
            },
            S = () => {
              x.contains(document.activeElement) || y();
            };
          return (
            x.addEventListener("focusin", C),
            x.addEventListener("focusout", w),
            x.addEventListener("pointermove", C),
            x.addEventListener("pointerleave", S),
            window.addEventListener("blur", C),
            window.addEventListener("focus", y),
            () => {
              (x.removeEventListener("focusin", C),
                x.removeEventListener("focusout", w),
                x.removeEventListener("pointermove", C),
                x.removeEventListener("pointerleave", S),
                window.removeEventListener("blur", C),
                window.removeEventListener("focus", y));
            }
          );
        }
      }, [g, i.isClosePausedRef]));
    const p = a.useCallback(
      ({ tabbingDirection: x }) => {
        const C = c().map((y) => {
          const w = y.ref.current,
            S = [w, ...Jn(w)];
          return x === "forwards" ? S : S.reverse();
        });
        return (x === "forwards" ? C.reverse() : C).flat();
      },
      [c],
    );
    return (
      a.useEffect(() => {
        const x = f.current;
        if (x) {
          const E = (C) => {
            var S, N, T;
            const y = C.altKey || C.ctrlKey || C.metaKey;
            if (C.key === "Tab" && !y) {
              const A = document.activeElement,
                D = C.shiftKey;
              if (C.target === x && D) {
                (S = u.current) == null || S.focus();
                return;
              }
              const $ = p({ tabbingDirection: D ? "backwards" : "forwards" }),
                k = $.findIndex((P) => P === A);
              he($.slice(k + 1))
                ? C.preventDefault()
                : D
                  ? (N = u.current) == null || N.focus()
                  : (T = m.current) == null || T.focus();
            }
          };
          return (
            x.addEventListener("keydown", E),
            () => x.removeEventListener("keydown", E)
          );
        }
      }, [c, p]),
      d.jsxs(Nn, {
        ref: l,
        role: "region",
        "aria-label": r.replace("{hotkey}", h),
        tabIndex: -1,
        style: { pointerEvents: g ? void 0 : "none" },
        children: [
          g &&
            d.jsx(Te, {
              ref: u,
              onFocusFromOutsideViewport: () => {
                const x = p({ tabbingDirection: "forwards" });
                he(x);
              },
            }),
          d.jsx(_e.Slot, {
            scope: o,
            children: d.jsx(R.ol, { tabIndex: -1, ...s, ref: v }),
          }),
          g &&
            d.jsx(Te, {
              ref: m,
              onFocusFromOutsideViewport: () => {
                const x = p({ tabbingDirection: "backwards" });
                he(x);
              },
            }),
        ],
      })
    );
  });
Ct.displayName = Et;
var wt = "ToastFocusProxy",
  Te = a.forwardRef((e, t) => {
    const { __scopeToast: o, onFocusFromOutsideViewport: n, ...r } = e,
      s = fe(wt, o);
    return d.jsx(Se, {
      "aria-hidden": !0,
      tabIndex: 0,
      ...r,
      ref: t,
      style: { position: "fixed" },
      onFocus: (i) => {
        var u;
        const c = i.relatedTarget;
        !((u = s.viewport) != null && u.contains(c)) && n();
      },
    });
  });
Te.displayName = wt;
var pe = "Toast",
  Wn = "toast.swipeStart",
  Un = "toast.swipeMove",
  Kn = "toast.swipeCancel",
  Gn = "toast.swipeEnd",
  yt = a.forwardRef((e, t) => {
    const { forceMount: o, open: n, defaultOpen: r, onOpenChange: s, ...i } = e,
      [c = !0, l] = te({ prop: n, defaultProp: r, onChange: s });
    return d.jsx(K, {
      present: o || c,
      children: d.jsx(Hn, {
        open: c,
        ...i,
        ref: t,
        onClose: () => l(!1),
        onPause: M(e.onPause),
        onResume: M(e.onResume),
        onSwipeStart: b(e.onSwipeStart, (u) => {
          u.currentTarget.setAttribute("data-swipe", "start");
        }),
        onSwipeMove: b(e.onSwipeMove, (u) => {
          const { x: m, y: f } = u.detail.delta;
          (u.currentTarget.setAttribute("data-swipe", "move"),
            u.currentTarget.style.setProperty(
              "--radix-toast-swipe-move-x",
              `${m}px`,
            ),
            u.currentTarget.style.setProperty(
              "--radix-toast-swipe-move-y",
              `${f}px`,
            ));
        }),
        onSwipeCancel: b(e.onSwipeCancel, (u) => {
          (u.currentTarget.setAttribute("data-swipe", "cancel"),
            u.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"),
            u.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"),
            u.currentTarget.style.removeProperty("--radix-toast-swipe-end-x"),
            u.currentTarget.style.removeProperty("--radix-toast-swipe-end-y"));
        }),
        onSwipeEnd: b(e.onSwipeEnd, (u) => {
          const { x: m, y: f } = u.detail.delta;
          (u.currentTarget.setAttribute("data-swipe", "end"),
            u.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"),
            u.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"),
            u.currentTarget.style.setProperty(
              "--radix-toast-swipe-end-x",
              `${m}px`,
            ),
            u.currentTarget.style.setProperty(
              "--radix-toast-swipe-end-y",
              `${f}px`,
            ),
            l(!1));
        }),
      }),
    });
  });
yt.displayName = pe;
var [Vn, Bn] = ht(pe, { onClose() {} }),
  Hn = a.forwardRef((e, t) => {
    const {
        __scopeToast: o,
        type: n = "foreground",
        duration: r,
        open: s,
        onClose: i,
        onEscapeKeyDown: c,
        onPause: l,
        onResume: u,
        onSwipeStart: m,
        onSwipeMove: f,
        onSwipeCancel: v,
        onSwipeEnd: h,
        ...g
      } = e,
      p = fe(pe, o),
      [x, E] = a.useState(null),
      C = I(t, (P) => E(P)),
      y = a.useRef(null),
      w = a.useRef(null),
      S = r || p.duration,
      N = a.useRef(0),
      T = a.useRef(S),
      A = a.useRef(0),
      { onToastAdd: D, onToastRemove: j } = p,
      F = M(() => {
        var O;
        ((x == null ? void 0 : x.contains(document.activeElement)) &&
          ((O = p.viewport) == null || O.focus()),
          i());
      }),
      $ = a.useCallback(
        (P) => {
          !P ||
            P === 1 / 0 ||
            (window.clearTimeout(A.current),
            (N.current = new Date().getTime()),
            (A.current = window.setTimeout(F, P)));
        },
        [F],
      );
    (a.useEffect(() => {
      const P = p.viewport;
      if (P) {
        const O = () => {
            ($(T.current), u == null || u());
          },
          _ = () => {
            const U = new Date().getTime() - N.current;
            ((T.current = T.current - U),
              window.clearTimeout(A.current),
              l == null || l());
          };
        return (
          P.addEventListener(be, _),
          P.addEventListener(Re, O),
          () => {
            (P.removeEventListener(be, _), P.removeEventListener(Re, O));
          }
        );
      }
    }, [p.viewport, S, l, u, $]),
      a.useEffect(() => {
        s && !p.isClosePausedRef.current && $(S);
      }, [s, S, p.isClosePausedRef, $]),
      a.useEffect(() => (D(), () => j()), [D, j]));
    const k = a.useMemo(() => (x ? Nt(x) : null), [x]);
    return p.viewport
      ? d.jsxs(d.Fragment, {
          children: [
            k &&
              d.jsx(zn, {
                __scopeToast: o,
                role: "status",
                "aria-live": n === "foreground" ? "assertive" : "polite",
                "aria-atomic": !0,
                children: k,
              }),
            d.jsx(Vn, {
              scope: o,
              onClose: F,
              children: ct.createPortal(
                d.jsx(_e.ItemSlot, {
                  scope: o,
                  children: d.jsx(Sn, {
                    asChild: !0,
                    onEscapeKeyDown: b(c, () => {
                      (p.isFocusedToastEscapeKeyDownRef.current || F(),
                        (p.isFocusedToastEscapeKeyDownRef.current = !1));
                    }),
                    children: d.jsx(R.li, {
                      role: "status",
                      "aria-live": "off",
                      "aria-atomic": !0,
                      tabIndex: 0,
                      "data-state": s ? "open" : "closed",
                      "data-swipe-direction": p.swipeDirection,
                      ...g,
                      ref: C,
                      style: {
                        userSelect: "none",
                        touchAction: "none",
                        ...e.style,
                      },
                      onKeyDown: b(e.onKeyDown, (P) => {
                        P.key === "Escape" &&
                          (c == null || c(P.nativeEvent),
                          P.nativeEvent.defaultPrevented ||
                            ((p.isFocusedToastEscapeKeyDownRef.current = !0),
                            F()));
                      }),
                      onPointerDown: b(e.onPointerDown, (P) => {
                        P.button === 0 &&
                          (y.current = { x: P.clientX, y: P.clientY });
                      }),
                      onPointerMove: b(e.onPointerMove, (P) => {
                        if (!y.current) return;
                        const O = P.clientX - y.current.x,
                          _ = P.clientY - y.current.y,
                          U = !!w.current,
                          L = ["left", "right"].includes(p.swipeDirection),
                          H = ["left", "up"].includes(p.swipeDirection)
                            ? Math.min
                            : Math.max,
                          ge = L ? H(0, O) : 0,
                          X = L ? 0 : H(0, _),
                          oe = P.pointerType === "touch" ? 10 : 2,
                          q = { x: ge, y: X },
                          se = { originalEvent: P, delta: q };
                        U
                          ? ((w.current = q), ce(Un, f, se, { discrete: !1 }))
                          : tt(q, p.swipeDirection, oe)
                            ? ((w.current = q),
                              ce(Wn, m, se, { discrete: !1 }),
                              P.target.setPointerCapture(P.pointerId))
                            : (Math.abs(O) > oe || Math.abs(_) > oe) &&
                              (y.current = null);
                      }),
                      onPointerUp: b(e.onPointerUp, (P) => {
                        const O = w.current,
                          _ = P.target;
                        if (
                          (_.hasPointerCapture(P.pointerId) &&
                            _.releasePointerCapture(P.pointerId),
                          (w.current = null),
                          (y.current = null),
                          O)
                        ) {
                          const U = P.currentTarget,
                            L = { originalEvent: P, delta: O };
                          (tt(O, p.swipeDirection, p.swipeThreshold)
                            ? ce(Gn, h, L, { discrete: !0 })
                            : ce(Kn, v, L, { discrete: !0 }),
                            U.addEventListener(
                              "click",
                              (H) => H.preventDefault(),
                              { once: !0 },
                            ));
                        }
                      }),
                    }),
                  }),
                }),
                p.viewport,
              ),
            }),
          ],
        })
      : null;
  }),
  zn = (e) => {
    const { __scopeToast: t, children: o, ...n } = e,
      r = fe(pe, t),
      [s, i] = a.useState(!1),
      [c, l] = a.useState(!1);
    return (
      qn(() => i(!0)),
      a.useEffect(() => {
        const u = window.setTimeout(() => l(!0), 1e3);
        return () => window.clearTimeout(u);
      }, []),
      c
        ? null
        : d.jsx(de, {
            asChild: !0,
            children: d.jsx(Se, {
              ...n,
              children:
                s && d.jsxs(d.Fragment, { children: [r.label, " ", o] }),
            }),
          })
    );
  },
  Yn = "ToastTitle",
  Pt = a.forwardRef((e, t) => {
    const { __scopeToast: o, ...n } = e;
    return d.jsx(R.div, { ...n, ref: t });
  });
Pt.displayName = Yn;
var Xn = "ToastDescription",
  bt = a.forwardRef((e, t) => {
    const { __scopeToast: o, ...n } = e;
    return d.jsx(R.div, { ...n, ref: t });
  });
bt.displayName = Xn;
var Rt = "ToastAction",
  Tt = a.forwardRef((e, t) => {
    const { altText: o, ...n } = e;
    return o.trim()
      ? d.jsx(St, {
          altText: o,
          asChild: !0,
          children: d.jsx(Ie, { ...n, ref: t }),
        })
      : (console.error(
          `Invalid prop \`altText\` supplied to \`${Rt}\`. Expected non-empty \`string\`.`,
        ),
        null);
  });
Tt.displayName = Rt;
var At = "ToastClose",
  Ie = a.forwardRef((e, t) => {
    const { __scopeToast: o, ...n } = e,
      r = Bn(At, o);
    return d.jsx(St, {
      asChild: !0,
      children: d.jsx(R.button, {
        type: "button",
        ...n,
        ref: t,
        onClick: b(e.onClick, r.onClose),
      }),
    });
  });
Ie.displayName = At;
var St = a.forwardRef((e, t) => {
  const { __scopeToast: o, altText: n, ...r } = e;
  return d.jsx(R.div, {
    "data-radix-toast-announce-exclude": "",
    "data-radix-toast-announce-alt": n || void 0,
    ...r,
    ref: t,
  });
});
function Nt(e) {
  const t = [];
  return (
    Array.from(e.childNodes).forEach((n) => {
      if (
        (n.nodeType === n.TEXT_NODE && n.textContent && t.push(n.textContent),
        Zn(n))
      ) {
        const r = n.ariaHidden || n.hidden || n.style.display === "none",
          s = n.dataset.radixToastAnnounceExclude === "";
        if (!r)
          if (s) {
            const i = n.dataset.radixToastAnnounceAlt;
            i && t.push(i);
          } else t.push(...Nt(n));
      }
    }),
    t
  );
}
function ce(e, t, o, { discrete: n }) {
  const r = o.originalEvent.currentTarget,
    s = new CustomEvent(e, { bubbles: !0, cancelable: !0, detail: o });
  (t && r.addEventListener(e, t, { once: !0 }),
    n ? pt(r, s) : r.dispatchEvent(s));
}
var tt = (e, t, o = 0) => {
  const n = Math.abs(e.x),
    r = Math.abs(e.y),
    s = n > r;
  return t === "left" || t === "right" ? s && n > o : !s && r > o;
};
function qn(e = () => {}) {
  const t = M(e);
  V(() => {
    let o = 0,
      n = 0;
    return (
      (o = window.requestAnimationFrame(
        () => (n = window.requestAnimationFrame(t)),
      )),
      () => {
        (window.cancelAnimationFrame(o), window.cancelAnimationFrame(n));
      }
    );
  }, [t]);
}
function Zn(e) {
  return e.nodeType === e.ELEMENT_NODE;
}
function Jn(e) {
  const t = [],
    o = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
      acceptNode: (n) => {
        const r = n.tagName === "INPUT" && n.type === "hidden";
        return n.disabled || n.hidden || r
          ? NodeFilter.FILTER_SKIP
          : n.tabIndex >= 0
            ? NodeFilter.FILTER_ACCEPT
            : NodeFilter.FILTER_SKIP;
      },
    });
  for (; o.nextNode(); ) t.push(o.currentNode);
  return t;
}
function he(e) {
  const t = document.activeElement;
  return e.some((o) =>
    o === t ? !0 : (o.focus(), document.activeElement !== t),
  );
}
var Cs = xt,
  ws = Ct,
  ys = yt,
  Ps = Pt,
  bs = bt,
  Rs = Tt,
  Ts = Ie,
  xe = 0;
function _t() {
  a.useEffect(() => {
    const e = document.querySelectorAll("[data-radix-focus-guard]");
    return (
      document.body.insertAdjacentElement("afterbegin", e[0] ?? ot()),
      document.body.insertAdjacentElement("beforeend", e[1] ?? ot()),
      xe++,
      () => {
        (xe === 1 &&
          document
            .querySelectorAll("[data-radix-focus-guard]")
            .forEach((t) => t.remove()),
          xe--);
      }
    );
  }, []);
}
function ot() {
  const e = document.createElement("span");
  return (
    e.setAttribute("data-radix-focus-guard", ""),
    (e.tabIndex = 0),
    (e.style.outline = "none"),
    (e.style.opacity = "0"),
    (e.style.position = "fixed"),
    (e.style.pointerEvents = "none"),
    e
  );
}
var Ee = "focusScope.autoFocusOnMount",
  Ce = "focusScope.autoFocusOnUnmount",
  nt = { bubbles: !1, cancelable: !0 },
  Qn = "FocusScope",
  Oe = a.forwardRef((e, t) => {
    const {
        loop: o = !1,
        trapped: n = !1,
        onMountAutoFocus: r,
        onUnmountAutoFocus: s,
        ...i
      } = e,
      [c, l] = a.useState(null),
      u = M(r),
      m = M(s),
      f = a.useRef(null),
      v = I(t, (p) => l(p)),
      h = a.useRef({
        paused: !1,
        pause() {
          this.paused = !0;
        },
        resume() {
          this.paused = !1;
        },
      }).current;
    (a.useEffect(() => {
      if (n) {
        let p = function (y) {
            if (h.paused || !c) return;
            const w = y.target;
            c.contains(w) ? (f.current = w) : G(f.current, { select: !0 });
          },
          x = function (y) {
            if (h.paused || !c) return;
            const w = y.relatedTarget;
            w !== null && (c.contains(w) || G(f.current, { select: !0 }));
          },
          E = function (y) {
            if (document.activeElement === document.body)
              for (const S of y) S.removedNodes.length > 0 && G(c);
          };
        (document.addEventListener("focusin", p),
          document.addEventListener("focusout", x));
        const C = new MutationObserver(E);
        return (
          c && C.observe(c, { childList: !0, subtree: !0 }),
          () => {
            (document.removeEventListener("focusin", p),
              document.removeEventListener("focusout", x),
              C.disconnect());
          }
        );
      }
    }, [n, c, h.paused]),
      a.useEffect(() => {
        if (c) {
          st.add(h);
          const p = document.activeElement;
          if (!c.contains(p)) {
            const E = new CustomEvent(Ee, nt);
            (c.addEventListener(Ee, u),
              c.dispatchEvent(E),
              E.defaultPrevented ||
                (er(sr(It(c)), { select: !0 }),
                document.activeElement === p && G(c)));
          }
          return () => {
            (c.removeEventListener(Ee, u),
              setTimeout(() => {
                const E = new CustomEvent(Ce, nt);
                (c.addEventListener(Ce, m),
                  c.dispatchEvent(E),
                  E.defaultPrevented || G(p ?? document.body, { select: !0 }),
                  c.removeEventListener(Ce, m),
                  st.remove(h));
              }, 0));
          };
        }
      }, [c, u, m, h]));
    const g = a.useCallback(
      (p) => {
        if ((!o && !n) || h.paused) return;
        const x = p.key === "Tab" && !p.altKey && !p.ctrlKey && !p.metaKey,
          E = document.activeElement;
        if (x && E) {
          const C = p.currentTarget,
            [y, w] = tr(C);
          y && w
            ? !p.shiftKey && E === w
              ? (p.preventDefault(), o && G(y, { select: !0 }))
              : p.shiftKey &&
                E === y &&
                (p.preventDefault(), o && G(w, { select: !0 }))
            : E === C && p.preventDefault();
        }
      },
      [o, n, h.paused],
    );
    return d.jsx(R.div, { tabIndex: -1, ...i, ref: v, onKeyDown: g });
  });
Oe.displayName = Qn;
function er(e, { select: t = !1 } = {}) {
  const o = document.activeElement;
  for (const n of e)
    if ((G(n, { select: t }), document.activeElement !== o)) return;
}
function tr(e) {
  const t = It(e),
    o = rt(t, e),
    n = rt(t.reverse(), e);
  return [o, n];
}
function It(e) {
  const t = [],
    o = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
      acceptNode: (n) => {
        const r = n.tagName === "INPUT" && n.type === "hidden";
        return n.disabled || n.hidden || r
          ? NodeFilter.FILTER_SKIP
          : n.tabIndex >= 0
            ? NodeFilter.FILTER_ACCEPT
            : NodeFilter.FILTER_SKIP;
      },
    });
  for (; o.nextNode(); ) t.push(o.currentNode);
  return t;
}
function rt(e, t) {
  for (const o of e) if (!or(o, { upTo: t })) return o;
}
function or(e, { upTo: t }) {
  if (getComputedStyle(e).visibility === "hidden") return !0;
  for (; e; ) {
    if (t !== void 0 && e === t) return !1;
    if (getComputedStyle(e).display === "none") return !0;
    e = e.parentElement;
  }
  return !1;
}
function nr(e) {
  return e instanceof HTMLInputElement && "select" in e;
}
function G(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    const o = document.activeElement;
    (e.focus({ preventScroll: !0 }), e !== o && nr(e) && t && e.select());
  }
}
var st = rr();
function rr() {
  let e = [];
  return {
    add(t) {
      const o = e[0];
      (t !== o && (o == null || o.pause()), (e = at(e, t)), e.unshift(t));
    },
    remove(t) {
      var o;
      ((e = at(e, t)), (o = e[0]) == null || o.resume());
    },
  };
}
function at(e, t) {
  const o = [...e],
    n = o.indexOf(t);
  return (n !== -1 && o.splice(n, 1), o);
}
function sr(e) {
  return e.filter((t) => t.tagName !== "A");
}
var ar = Qo.useId || (() => {}),
  ir = 0;
function Z(e) {
  const [t, o] = a.useState(ar());
  return (
    V(() => {
      e || o((n) => n ?? String(ir++));
    }, [e]),
    e || (t ? `radix-${t}` : "")
  );
}
var cr = "Arrow",
  Ot = a.forwardRef((e, t) => {
    const { children: o, width: n = 10, height: r = 5, ...s } = e;
    return d.jsx(R.svg, {
      ...s,
      ref: t,
      width: n,
      height: r,
      viewBox: "0 0 30 10",
      preserveAspectRatio: "none",
      children: e.asChild ? o : d.jsx("polygon", { points: "0,0 30,0 15,10" }),
    });
  });
Ot.displayName = cr;
var ur = Ot;
function lr(e, t = []) {
  let o = [];
  function n(s, i) {
    const c = a.createContext(i),
      l = o.length;
    o = [...o, i];
    function u(f) {
      const { scope: v, children: h, ...g } = f,
        p = (v == null ? void 0 : v[e][l]) || c,
        x = a.useMemo(() => g, Object.values(g));
      return d.jsx(p.Provider, { value: x, children: h });
    }
    function m(f, v) {
      const h = (v == null ? void 0 : v[e][l]) || c,
        g = a.useContext(h);
      if (g) return g;
      if (i !== void 0) return i;
      throw new Error(`\`${f}\` must be used within \`${s}\``);
    }
    return ((u.displayName = s + "Provider"), [u, m]);
  }
  const r = () => {
    const s = o.map((i) => a.createContext(i));
    return function (c) {
      const l = (c == null ? void 0 : c[e]) || s;
      return a.useMemo(() => ({ [`__scope${e}`]: { ...c, [e]: l } }), [c, l]);
    };
  };
  return ((r.scopeName = e), [n, dr(r, ...t)]);
}
function dr(...e) {
  const t = e[0];
  if (e.length === 1) return t;
  const o = () => {
    const n = e.map((r) => ({ useScope: r(), scopeName: r.scopeName }));
    return function (s) {
      const i = n.reduce((c, { useScope: l, scopeName: u }) => {
        const f = l(s)[`__scope${u}`];
        return { ...c, ...f };
      }, {});
      return a.useMemo(() => ({ [`__scope${t.scopeName}`]: i }), [i]);
    };
  };
  return ((o.scopeName = t.scopeName), o);
}
function Dt(e) {
  const [t, o] = a.useState(void 0);
  return (
    V(() => {
      if (e) {
        o({ width: e.offsetWidth, height: e.offsetHeight });
        const n = new ResizeObserver((r) => {
          if (!Array.isArray(r) || !r.length) return;
          const s = r[0];
          let i, c;
          if ("borderBoxSize" in s) {
            const l = s.borderBoxSize,
              u = Array.isArray(l) ? l[0] : l;
            ((i = u.inlineSize), (c = u.blockSize));
          } else ((i = e.offsetWidth), (c = e.offsetHeight));
          o({ width: i, height: c });
        });
        return (n.observe(e, { box: "border-box" }), () => n.unobserve(e));
      } else o(void 0);
    }, [e]),
    t
  );
}
var De = "Popper",
  [Ft, Mt] = lr(De),
  [fr, jt] = Ft(De),
  Lt = (e) => {
    const { __scopePopper: t, children: o } = e,
      [n, r] = a.useState(null);
    return d.jsx(fr, { scope: t, anchor: n, onAnchorChange: r, children: o });
  };
Lt.displayName = De;
var $t = "PopperAnchor",
  kt = a.forwardRef((e, t) => {
    const { __scopePopper: o, virtualRef: n, ...r } = e,
      s = jt($t, o),
      i = a.useRef(null),
      c = I(t, i);
    return (
      a.useEffect(() => {
        s.onAnchorChange((n == null ? void 0 : n.current) || i.current);
      }),
      n ? null : d.jsx(R.div, { ...r, ref: c })
    );
  });
kt.displayName = $t;
var Fe = "PopperContent",
  [pr, vr] = Ft(Fe),
  Wt = a.forwardRef((e, t) => {
    var He, ze, Ye, Xe, qe, Ze;
    const {
        __scopePopper: o,
        side: n = "bottom",
        sideOffset: r = 0,
        align: s = "center",
        alignOffset: i = 0,
        arrowPadding: c = 0,
        avoidCollisions: l = !0,
        collisionBoundary: u = [],
        collisionPadding: m = 0,
        sticky: f = "partial",
        hideWhenDetached: v = !1,
        updatePositionStrategy: h = "optimized",
        onPlaced: g,
        ...p
      } = e,
      x = jt(Fe, o),
      [E, C] = a.useState(null),
      y = I(t, (ne) => C(ne)),
      [w, S] = a.useState(null),
      N = Dt(w),
      T = (N == null ? void 0 : N.width) ?? 0,
      A = (N == null ? void 0 : N.height) ?? 0,
      D = n + (s !== "center" ? "-" + s : ""),
      j =
        typeof m == "number"
          ? m
          : { top: 0, right: 0, bottom: 0, left: 0, ...m },
      F = Array.isArray(u) ? u : [u],
      $ = F.length > 0,
      k = { padding: j, boundary: F.filter(gr), altBoundary: $ },
      {
        refs: P,
        floatingStyles: O,
        placement: _,
        isPositioned: U,
        middlewareData: L,
      } = tn({
        strategy: "fixed",
        placement: D,
        whileElementsMounted: (...ne) =>
          on(...ne, { animationFrame: h === "always" }),
        elements: { reference: x.anchor },
        middleware: [
          nn({ mainAxis: r + A, alignmentAxis: i }),
          l &&
            rn({
              mainAxis: !0,
              crossAxis: !1,
              limiter: f === "partial" ? ln() : void 0,
              ...k,
            }),
          l && sn({ ...k }),
          an({
            ...k,
            apply: ({
              elements: ne,
              rects: Je,
              availableWidth: Xo,
              availableHeight: qo,
            }) => {
              const { width: Zo, height: Jo } = Je.reference,
                ae = ne.floating.style;
              (ae.setProperty("--radix-popper-available-width", `${Xo}px`),
                ae.setProperty("--radix-popper-available-height", `${qo}px`),
                ae.setProperty("--radix-popper-anchor-width", `${Zo}px`),
                ae.setProperty("--radix-popper-anchor-height", `${Jo}px`));
            },
          }),
          w && cn({ element: w, padding: c }),
          hr({ arrowWidth: T, arrowHeight: A }),
          v && un({ strategy: "referenceHidden", ...k }),
        ],
      }),
      [H, ge] = Gt(_),
      X = M(g);
    V(() => {
      U && (X == null || X());
    }, [U, X]);
    const oe = (He = L.arrow) == null ? void 0 : He.x,
      q = (ze = L.arrow) == null ? void 0 : ze.y,
      se = ((Ye = L.arrow) == null ? void 0 : Ye.centerOffset) !== 0,
      [zo, Yo] = a.useState();
    return (
      V(() => {
        E && Yo(window.getComputedStyle(E).zIndex);
      }, [E]),
      d.jsx("div", {
        ref: P.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...O,
          transform: U ? O.transform : "translate(0, -200%)",
          minWidth: "max-content",
          zIndex: zo,
          "--radix-popper-transform-origin": [
            (Xe = L.transformOrigin) == null ? void 0 : Xe.x,
            (qe = L.transformOrigin) == null ? void 0 : qe.y,
          ].join(" "),
          ...(((Ze = L.hide) == null ? void 0 : Ze.referenceHidden) && {
            visibility: "hidden",
            pointerEvents: "none",
          }),
        },
        dir: e.dir,
        children: d.jsx(pr, {
          scope: o,
          placedSide: H,
          onArrowChange: S,
          arrowX: oe,
          arrowY: q,
          shouldHideArrow: se,
          children: d.jsx(R.div, {
            "data-side": H,
            "data-align": ge,
            ...p,
            ref: y,
            style: { ...p.style, animation: U ? void 0 : "none" },
          }),
        }),
      })
    );
  });
Wt.displayName = Fe;
var Ut = "PopperArrow",
  mr = { top: "bottom", right: "left", bottom: "top", left: "right" },
  Kt = a.forwardRef(function (t, o) {
    const { __scopePopper: n, ...r } = t,
      s = vr(Ut, n),
      i = mr[s.placedSide];
    return d.jsx("span", {
      ref: s.onArrowChange,
      style: {
        position: "absolute",
        left: s.arrowX,
        top: s.arrowY,
        [i]: 0,
        transformOrigin: {
          top: "",
          right: "0 0",
          bottom: "center 0",
          left: "100% 0",
        }[s.placedSide],
        transform: {
          top: "translateY(100%)",
          right: "translateY(50%) rotate(90deg) translateX(-50%)",
          bottom: "rotate(180deg)",
          left: "translateY(50%) rotate(-90deg) translateX(50%)",
        }[s.placedSide],
        visibility: s.shouldHideArrow ? "hidden" : void 0,
      },
      children: d.jsx(ur, {
        ...r,
        ref: o,
        style: { ...r.style, display: "block" },
      }),
    });
  });
Kt.displayName = Ut;
function gr(e) {
  return e !== null;
}
var hr = (e) => ({
  name: "transformOrigin",
  options: e,
  fn(t) {
    var x, E, C;
    const { placement: o, rects: n, middlewareData: r } = t,
      i = ((x = r.arrow) == null ? void 0 : x.centerOffset) !== 0,
      c = i ? 0 : e.arrowWidth,
      l = i ? 0 : e.arrowHeight,
      [u, m] = Gt(o),
      f = { start: "0%", center: "50%", end: "100%" }[m],
      v = (((E = r.arrow) == null ? void 0 : E.x) ?? 0) + c / 2,
      h = (((C = r.arrow) == null ? void 0 : C.y) ?? 0) + l / 2;
    let g = "",
      p = "";
    return (
      u === "bottom"
        ? ((g = i ? f : `${v}px`), (p = `${-l}px`))
        : u === "top"
          ? ((g = i ? f : `${v}px`), (p = `${n.floating.height + l}px`))
          : u === "right"
            ? ((g = `${-l}px`), (p = i ? f : `${h}px`))
            : u === "left" &&
              ((g = `${n.floating.width + l}px`), (p = i ? f : `${h}px`)),
      { data: { x: g, y: p } }
    );
  },
});
function Gt(e) {
  const [t, o = "center"] = e.split("-");
  return [t, o];
}
var xr = Lt,
  Vt = kt,
  Er = Wt,
  Cr = Kt,
  Me = "Popover",
  [Bt, As] = ee(Me, [Mt]),
  re = Mt(),
  [wr, B] = Bt(Me),
  Ht = (e) => {
    const {
        __scopePopover: t,
        children: o,
        open: n,
        defaultOpen: r,
        onOpenChange: s,
        modal: i = !1,
      } = e,
      c = re(t),
      l = a.useRef(null),
      [u, m] = a.useState(!1),
      [f = !1, v] = te({ prop: n, defaultProp: r, onChange: s });
    return d.jsx(xr, {
      ...c,
      children: d.jsx(wr, {
        scope: t,
        contentId: Z(),
        triggerRef: l,
        open: f,
        onOpenChange: v,
        onOpenToggle: a.useCallback(() => v((h) => !h), [v]),
        hasCustomAnchor: u,
        onCustomAnchorAdd: a.useCallback(() => m(!0), []),
        onCustomAnchorRemove: a.useCallback(() => m(!1), []),
        modal: i,
        children: o,
      }),
    });
  };
Ht.displayName = Me;
var zt = "PopoverAnchor",
  yr = a.forwardRef((e, t) => {
    const { __scopePopover: o, ...n } = e,
      r = B(zt, o),
      s = re(o),
      { onCustomAnchorAdd: i, onCustomAnchorRemove: c } = r;
    return (
      a.useEffect(() => (i(), () => c()), [i, c]),
      d.jsx(Vt, { ...s, ...n, ref: t })
    );
  });
yr.displayName = zt;
var Yt = "PopoverTrigger",
  Xt = a.forwardRef((e, t) => {
    const { __scopePopover: o, ...n } = e,
      r = B(Yt, o),
      s = re(o),
      i = I(t, r.triggerRef),
      c = d.jsx(R.button, {
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": r.open,
        "aria-controls": r.contentId,
        "data-state": eo(r.open),
        ...n,
        ref: i,
        onClick: b(e.onClick, r.onOpenToggle),
      });
    return r.hasCustomAnchor
      ? c
      : d.jsx(Vt, { asChild: !0, ...s, children: c });
  });
Xt.displayName = Yt;
var je = "PopoverPortal",
  [Pr, br] = Bt(je, { forceMount: void 0 }),
  qt = (e) => {
    const { __scopePopover: t, forceMount: o, children: n, container: r } = e,
      s = B(je, t);
    return d.jsx(Pr, {
      scope: t,
      forceMount: o,
      children: d.jsx(K, {
        present: o || s.open,
        children: d.jsx(de, { asChild: !0, container: r, children: n }),
      }),
    });
  };
qt.displayName = je;
var Q = "PopoverContent",
  Zt = a.forwardRef((e, t) => {
    const o = br(Q, e.__scopePopover),
      { forceMount: n = o.forceMount, ...r } = e,
      s = B(Q, e.__scopePopover);
    return d.jsx(K, {
      present: n || s.open,
      children: s.modal
        ? d.jsx(Rr, { ...r, ref: t })
        : d.jsx(Tr, { ...r, ref: t }),
    });
  });
Zt.displayName = Q;
var Rr = a.forwardRef((e, t) => {
    const o = B(Q, e.__scopePopover),
      n = a.useRef(null),
      r = I(t, n),
      s = a.useRef(!1);
    return (
      a.useEffect(() => {
        const i = n.current;
        if (i) return ut(i);
      }, []),
      d.jsx(lt, {
        as: J,
        allowPinchZoom: !0,
        children: d.jsx(Jt, {
          ...e,
          ref: r,
          trapFocus: o.open,
          disableOutsidePointerEvents: !0,
          onCloseAutoFocus: b(e.onCloseAutoFocus, (i) => {
            var c;
            (i.preventDefault(),
              s.current || (c = o.triggerRef.current) == null || c.focus());
          }),
          onPointerDownOutside: b(
            e.onPointerDownOutside,
            (i) => {
              const c = i.detail.originalEvent,
                l = c.button === 0 && c.ctrlKey === !0,
                u = c.button === 2 || l;
              s.current = u;
            },
            { checkForDefaultPrevented: !1 },
          ),
          onFocusOutside: b(e.onFocusOutside, (i) => i.preventDefault(), {
            checkForDefaultPrevented: !1,
          }),
        }),
      })
    );
  }),
  Tr = a.forwardRef((e, t) => {
    const o = B(Q, e.__scopePopover),
      n = a.useRef(!1),
      r = a.useRef(!1);
    return d.jsx(Jt, {
      ...e,
      ref: t,
      trapFocus: !1,
      disableOutsidePointerEvents: !1,
      onCloseAutoFocus: (s) => {
        var i, c;
        ((i = e.onCloseAutoFocus) == null || i.call(e, s),
          s.defaultPrevented ||
            (n.current || (c = o.triggerRef.current) == null || c.focus(),
            s.preventDefault()),
          (n.current = !1),
          (r.current = !1));
      },
      onInteractOutside: (s) => {
        var l, u;
        ((l = e.onInteractOutside) == null || l.call(e, s),
          s.defaultPrevented ||
            ((n.current = !0),
            s.detail.originalEvent.type === "pointerdown" && (r.current = !0)));
        const i = s.target;
        (((u = o.triggerRef.current) == null ? void 0 : u.contains(i)) &&
          s.preventDefault(),
          s.detail.originalEvent.type === "focusin" &&
            r.current &&
            s.preventDefault());
      },
    });
  }),
  Jt = a.forwardRef((e, t) => {
    const {
        __scopePopover: o,
        trapFocus: n,
        onOpenAutoFocus: r,
        onCloseAutoFocus: s,
        disableOutsidePointerEvents: i,
        onEscapeKeyDown: c,
        onPointerDownOutside: l,
        onFocusOutside: u,
        onInteractOutside: m,
        ...f
      } = e,
      v = B(Q, o),
      h = re(o);
    return (
      _t(),
      d.jsx(Oe, {
        asChild: !0,
        loop: !0,
        trapped: n,
        onMountAutoFocus: r,
        onUnmountAutoFocus: s,
        children: d.jsx(le, {
          asChild: !0,
          disableOutsidePointerEvents: i,
          onInteractOutside: m,
          onEscapeKeyDown: c,
          onPointerDownOutside: l,
          onFocusOutside: u,
          onDismiss: () => v.onOpenChange(!1),
          children: d.jsx(Er, {
            "data-state": eo(v.open),
            role: "dialog",
            id: v.contentId,
            ...h,
            ...f,
            ref: t,
            style: {
              ...f.style,
              "--radix-popover-content-transform-origin":
                "var(--radix-popper-transform-origin)",
              "--radix-popover-content-available-width":
                "var(--radix-popper-available-width)",
              "--radix-popover-content-available-height":
                "var(--radix-popper-available-height)",
              "--radix-popover-trigger-width":
                "var(--radix-popper-anchor-width)",
              "--radix-popover-trigger-height":
                "var(--radix-popper-anchor-height)",
            },
          }),
        }),
      })
    );
  }),
  Qt = "PopoverClose",
  Ar = a.forwardRef((e, t) => {
    const { __scopePopover: o, ...n } = e,
      r = B(Qt, o);
    return d.jsx(R.button, {
      type: "button",
      ...n,
      ref: t,
      onClick: b(e.onClick, () => r.onOpenChange(!1)),
    });
  });
Ar.displayName = Qt;
var Sr = "PopoverArrow",
  Nr = a.forwardRef((e, t) => {
    const { __scopePopover: o, ...n } = e,
      r = re(o);
    return d.jsx(Cr, { ...r, ...n, ref: t });
  });
Nr.displayName = Sr;
function eo(e) {
  return e ? "open" : "closed";
}
var Ss = Ht,
  Ns = Xt,
  _s = qt,
  Is = Zt,
  _r = "Label",
  to = a.forwardRef((e, t) =>
    d.jsx(R.label, {
      ...e,
      ref: t,
      onMouseDown: (o) => {
        var r;
        o.target.closest("button, input, select, textarea") ||
          ((r = e.onMouseDown) == null || r.call(e, o),
          !o.defaultPrevented && o.detail > 1 && o.preventDefault());
      },
    }),
  );
to.displayName = _r;
var Os = to,
  Le = "Dialog",
  [oo, Ds] = ee(Le),
  [Ir, W] = oo(Le),
  no = (e) => {
    const {
        __scopeDialog: t,
        children: o,
        open: n,
        defaultOpen: r,
        onOpenChange: s,
        modal: i = !0,
      } = e,
      c = a.useRef(null),
      l = a.useRef(null),
      [u = !1, m] = te({ prop: n, defaultProp: r, onChange: s });
    return d.jsx(Ir, {
      scope: t,
      triggerRef: c,
      contentRef: l,
      contentId: Z(),
      titleId: Z(),
      descriptionId: Z(),
      open: u,
      onOpenChange: m,
      onOpenToggle: a.useCallback(() => m((f) => !f), [m]),
      modal: i,
      children: o,
    });
  };
no.displayName = Le;
var ro = "DialogTrigger",
  Or = a.forwardRef((e, t) => {
    const { __scopeDialog: o, ...n } = e,
      r = W(ro, o),
      s = I(t, r.triggerRef);
    return d.jsx(R.button, {
      type: "button",
      "aria-haspopup": "dialog",
      "aria-expanded": r.open,
      "aria-controls": r.contentId,
      "data-state": We(r.open),
      ...n,
      ref: s,
      onClick: b(e.onClick, r.onOpenToggle),
    });
  });
Or.displayName = ro;
var $e = "DialogPortal",
  [Dr, so] = oo($e, { forceMount: void 0 }),
  ao = (e) => {
    const { __scopeDialog: t, forceMount: o, children: n, container: r } = e,
      s = W($e, t);
    return d.jsx(Dr, {
      scope: t,
      forceMount: o,
      children: a.Children.map(n, (i) =>
        d.jsx(K, {
          present: o || s.open,
          children: d.jsx(de, { asChild: !0, container: r, children: i }),
        }),
      ),
    });
  };
ao.displayName = $e;
var ue = "DialogOverlay",
  io = a.forwardRef((e, t) => {
    const o = so(ue, e.__scopeDialog),
      { forceMount: n = o.forceMount, ...r } = e,
      s = W(ue, e.__scopeDialog);
    return s.modal
      ? d.jsx(K, {
          present: n || s.open,
          children: d.jsx(Fr, { ...r, ref: t }),
        })
      : null;
  });
io.displayName = ue;
var Fr = a.forwardRef((e, t) => {
    const { __scopeDialog: o, ...n } = e,
      r = W(ue, o);
    return d.jsx(lt, {
      as: J,
      allowPinchZoom: !0,
      shards: [r.contentRef],
      children: d.jsx(R.div, {
        "data-state": We(r.open),
        ...n,
        ref: t,
        style: { pointerEvents: "auto", ...n.style },
      }),
    });
  }),
  Y = "DialogContent",
  co = a.forwardRef((e, t) => {
    const o = so(Y, e.__scopeDialog),
      { forceMount: n = o.forceMount, ...r } = e,
      s = W(Y, e.__scopeDialog);
    return d.jsx(K, {
      present: n || s.open,
      children: s.modal
        ? d.jsx(Mr, { ...r, ref: t })
        : d.jsx(jr, { ...r, ref: t }),
    });
  });
co.displayName = Y;
var Mr = a.forwardRef((e, t) => {
    const o = W(Y, e.__scopeDialog),
      n = a.useRef(null),
      r = I(t, o.contentRef, n);
    return (
      a.useEffect(() => {
        const s = n.current;
        if (s) return ut(s);
      }, []),
      d.jsx(uo, {
        ...e,
        ref: r,
        trapFocus: o.open,
        disableOutsidePointerEvents: !0,
        onCloseAutoFocus: b(e.onCloseAutoFocus, (s) => {
          var i;
          (s.preventDefault(), (i = o.triggerRef.current) == null || i.focus());
        }),
        onPointerDownOutside: b(e.onPointerDownOutside, (s) => {
          const i = s.detail.originalEvent,
            c = i.button === 0 && i.ctrlKey === !0;
          (i.button === 2 || c) && s.preventDefault();
        }),
        onFocusOutside: b(e.onFocusOutside, (s) => s.preventDefault()),
      })
    );
  }),
  jr = a.forwardRef((e, t) => {
    const o = W(Y, e.__scopeDialog),
      n = a.useRef(!1),
      r = a.useRef(!1);
    return d.jsx(uo, {
      ...e,
      ref: t,
      trapFocus: !1,
      disableOutsidePointerEvents: !1,
      onCloseAutoFocus: (s) => {
        var i, c;
        ((i = e.onCloseAutoFocus) == null || i.call(e, s),
          s.defaultPrevented ||
            (n.current || (c = o.triggerRef.current) == null || c.focus(),
            s.preventDefault()),
          (n.current = !1),
          (r.current = !1));
      },
      onInteractOutside: (s) => {
        var l, u;
        ((l = e.onInteractOutside) == null || l.call(e, s),
          s.defaultPrevented ||
            ((n.current = !0),
            s.detail.originalEvent.type === "pointerdown" && (r.current = !0)));
        const i = s.target;
        (((u = o.triggerRef.current) == null ? void 0 : u.contains(i)) &&
          s.preventDefault(),
          s.detail.originalEvent.type === "focusin" &&
            r.current &&
            s.preventDefault());
      },
    });
  }),
  uo = a.forwardRef((e, t) => {
    const {
        __scopeDialog: o,
        trapFocus: n,
        onOpenAutoFocus: r,
        onCloseAutoFocus: s,
        ...i
      } = e,
      c = W(Y, o),
      l = a.useRef(null),
      u = I(t, l);
    return (
      _t(),
      d.jsxs(d.Fragment, {
        children: [
          d.jsx(Oe, {
            asChild: !0,
            loop: !0,
            trapped: n,
            onMountAutoFocus: r,
            onUnmountAutoFocus: s,
            children: d.jsx(le, {
              role: "dialog",
              id: c.contentId,
              "aria-describedby": c.descriptionId,
              "aria-labelledby": c.titleId,
              "data-state": We(c.open),
              ...i,
              ref: u,
              onDismiss: () => c.onOpenChange(!1),
            }),
          }),
          d.jsxs(d.Fragment, {
            children: [
              d.jsx(Lr, { titleId: c.titleId }),
              d.jsx(kr, { contentRef: l, descriptionId: c.descriptionId }),
            ],
          }),
        ],
      })
    );
  }),
  ke = "DialogTitle",
  lo = a.forwardRef((e, t) => {
    const { __scopeDialog: o, ...n } = e,
      r = W(ke, o);
    return d.jsx(R.h2, { id: r.titleId, ...n, ref: t });
  });
lo.displayName = ke;
var fo = "DialogDescription",
  po = a.forwardRef((e, t) => {
    const { __scopeDialog: o, ...n } = e,
      r = W(fo, o);
    return d.jsx(R.p, { id: r.descriptionId, ...n, ref: t });
  });
po.displayName = fo;
var vo = "DialogClose",
  mo = a.forwardRef((e, t) => {
    const { __scopeDialog: o, ...n } = e,
      r = W(vo, o);
    return d.jsx(R.button, {
      type: "button",
      ...n,
      ref: t,
      onClick: b(e.onClick, () => r.onOpenChange(!1)),
    });
  });
mo.displayName = vo;
function We(e) {
  return e ? "open" : "closed";
}
var go = "DialogTitleWarning",
  [Fs, ho] = xn(go, { contentName: Y, titleName: ke, docsSlug: "dialog" }),
  Lr = ({ titleId: e }) => {
    const t = ho(go),
      o = `\`${t.contentName}\` requires a \`${t.titleName}\` for the component to be accessible for screen reader users.

If you want to hide the \`${t.titleName}\`, you can wrap it with our VisuallyHidden component.

For more information, see https://radix-ui.com/primitives/docs/components/${t.docsSlug}`;
    return (
      a.useEffect(() => {
        e && (document.getElementById(e) || console.error(o));
      }, [o, e]),
      null
    );
  },
  $r = "DialogDescriptionWarning",
  kr = ({ contentRef: e, descriptionId: t }) => {
    const n = `Warning: Missing \`Description\` or \`aria-describedby={undefined}\` for {${ho($r).contentName}}.`;
    return (
      a.useEffect(() => {
        var s;
        const r =
          (s = e.current) == null ? void 0 : s.getAttribute("aria-describedby");
        t && r && (document.getElementById(t) || console.warn(n));
      }, [n, e, t]),
      null
    );
  },
  Ms = no,
  js = ao,
  Ls = io,
  $s = co,
  ks = lo,
  Ws = po,
  Us = mo;
function Wr(e, t = []) {
  let o = [];
  function n(s, i) {
    const c = a.createContext(i),
      l = o.length;
    o = [...o, i];
    function u(f) {
      const { scope: v, children: h, ...g } = f,
        p = (v == null ? void 0 : v[e][l]) || c,
        x = a.useMemo(() => g, Object.values(g));
      return d.jsx(p.Provider, { value: x, children: h });
    }
    function m(f, v) {
      const h = (v == null ? void 0 : v[e][l]) || c,
        g = a.useContext(h);
      if (g) return g;
      if (i !== void 0) return i;
      throw new Error(`\`${f}\` must be used within \`${s}\``);
    }
    return ((u.displayName = s + "Provider"), [u, m]);
  }
  const r = () => {
    const s = o.map((i) => a.createContext(i));
    return function (c) {
      const l = (c == null ? void 0 : c[e]) || s;
      return a.useMemo(() => ({ [`__scope${e}`]: { ...c, [e]: l } }), [c, l]);
    };
  };
  return ((r.scopeName = e), [n, Ur(r, ...t)]);
}
function Ur(...e) {
  const t = e[0];
  if (e.length === 1) return t;
  const o = () => {
    const n = e.map((r) => ({ useScope: r(), scopeName: r.scopeName }));
    return function (s) {
      const i = n.reduce((c, { useScope: l, scopeName: u }) => {
        const f = l(s)[`__scope${u}`];
        return { ...c, ...f };
      }, {});
      return a.useMemo(() => ({ [`__scope${t.scopeName}`]: i }), [i]);
    };
  };
  return ((o.scopeName = t.scopeName), o);
}
var Kr = a.createContext(void 0);
function Ue(e) {
  const t = a.useContext(Kr);
  return e || t || "ltr";
}
var we = "rovingFocusGroup.onEntryFocus",
  Gr = { bubbles: !1, cancelable: !0 },
  ve = "RovingFocusGroup",
  [Ae, xo, Vr] = ft(ve),
  [Br, me] = Wr(ve, [Vr]),
  [Hr, zr] = Br(ve),
  Eo = a.forwardRef((e, t) =>
    d.jsx(Ae.Provider, {
      scope: e.__scopeRovingFocusGroup,
      children: d.jsx(Ae.Slot, {
        scope: e.__scopeRovingFocusGroup,
        children: d.jsx(Yr, { ...e, ref: t }),
      }),
    }),
  );
Eo.displayName = ve;
var Yr = a.forwardRef((e, t) => {
    const {
        __scopeRovingFocusGroup: o,
        orientation: n,
        loop: r = !1,
        dir: s,
        currentTabStopId: i,
        defaultCurrentTabStopId: c,
        onCurrentTabStopIdChange: l,
        onEntryFocus: u,
        preventScrollOnEntryFocus: m = !1,
        ...f
      } = e,
      v = a.useRef(null),
      h = I(t, v),
      g = Ue(s),
      [p = null, x] = te({ prop: i, defaultProp: c, onChange: l }),
      [E, C] = a.useState(!1),
      y = M(u),
      w = xo(o),
      S = a.useRef(!1),
      [N, T] = a.useState(0);
    return (
      a.useEffect(() => {
        const A = v.current;
        if (A)
          return (
            A.addEventListener(we, y),
            () => A.removeEventListener(we, y)
          );
      }, [y]),
      d.jsx(Hr, {
        scope: o,
        orientation: n,
        dir: g,
        loop: r,
        currentTabStopId: p,
        onItemFocus: a.useCallback((A) => x(A), [x]),
        onItemShiftTab: a.useCallback(() => C(!0), []),
        onFocusableItemAdd: a.useCallback(() => T((A) => A + 1), []),
        onFocusableItemRemove: a.useCallback(() => T((A) => A - 1), []),
        children: d.jsx(R.div, {
          tabIndex: E || N === 0 ? -1 : 0,
          "data-orientation": n,
          ...f,
          ref: h,
          style: { outline: "none", ...e.style },
          onMouseDown: b(e.onMouseDown, () => {
            S.current = !0;
          }),
          onFocus: b(e.onFocus, (A) => {
            const D = !S.current;
            if (A.target === A.currentTarget && D && !E) {
              const j = new CustomEvent(we, Gr);
              if ((A.currentTarget.dispatchEvent(j), !j.defaultPrevented)) {
                const F = w().filter((_) => _.focusable),
                  $ = F.find((_) => _.active),
                  k = F.find((_) => _.id === p),
                  O = [$, k, ...F].filter(Boolean).map((_) => _.ref.current);
                yo(O, m);
              }
            }
            S.current = !1;
          }),
          onBlur: b(e.onBlur, () => C(!1)),
        }),
      })
    );
  }),
  Co = "RovingFocusGroupItem",
  wo = a.forwardRef((e, t) => {
    const {
        __scopeRovingFocusGroup: o,
        focusable: n = !0,
        active: r = !1,
        tabStopId: s,
        ...i
      } = e,
      c = Z(),
      l = s || c,
      u = zr(Co, o),
      m = u.currentTabStopId === l,
      f = xo(o),
      { onFocusableItemAdd: v, onFocusableItemRemove: h } = u;
    return (
      a.useEffect(() => {
        if (n) return (v(), () => h());
      }, [n, v, h]),
      d.jsx(Ae.ItemSlot, {
        scope: o,
        id: l,
        focusable: n,
        active: r,
        children: d.jsx(R.span, {
          tabIndex: m ? 0 : -1,
          "data-orientation": u.orientation,
          ...i,
          ref: t,
          onMouseDown: b(e.onMouseDown, (g) => {
            n ? u.onItemFocus(l) : g.preventDefault();
          }),
          onFocus: b(e.onFocus, () => u.onItemFocus(l)),
          onKeyDown: b(e.onKeyDown, (g) => {
            if (g.key === "Tab" && g.shiftKey) {
              u.onItemShiftTab();
              return;
            }
            if (g.target !== g.currentTarget) return;
            const p = Zr(g, u.orientation, u.dir);
            if (p !== void 0) {
              if (g.metaKey || g.ctrlKey || g.altKey || g.shiftKey) return;
              g.preventDefault();
              let E = f()
                .filter((C) => C.focusable)
                .map((C) => C.ref.current);
              if (p === "last") E.reverse();
              else if (p === "prev" || p === "next") {
                p === "prev" && E.reverse();
                const C = E.indexOf(g.currentTarget);
                E = u.loop ? Jr(E, C + 1) : E.slice(C + 1);
              }
              setTimeout(() => yo(E));
            }
          }),
        }),
      })
    );
  });
wo.displayName = Co;
var Xr = {
  ArrowLeft: "prev",
  ArrowUp: "prev",
  ArrowRight: "next",
  ArrowDown: "next",
  PageUp: "first",
  Home: "first",
  PageDown: "last",
  End: "last",
};
function qr(e, t) {
  return t !== "rtl"
    ? e
    : e === "ArrowLeft"
      ? "ArrowRight"
      : e === "ArrowRight"
        ? "ArrowLeft"
        : e;
}
function Zr(e, t, o) {
  const n = qr(e.key, o);
  if (
    !(t === "vertical" && ["ArrowLeft", "ArrowRight"].includes(n)) &&
    !(t === "horizontal" && ["ArrowUp", "ArrowDown"].includes(n))
  )
    return Xr[n];
}
function yo(e, t = !1) {
  const o = document.activeElement;
  for (const n of e)
    if (
      n === o ||
      (n.focus({ preventScroll: t }), document.activeElement !== o)
    )
      return;
}
function Jr(e, t) {
  return e.map((o, n) => e[(t + n) % e.length]);
}
var Po = Eo,
  bo = wo,
  Ke = "Tabs",
  [Qr, Ks] = ee(Ke, [me]),
  Ro = me(),
  [es, Ge] = Qr(Ke),
  To = a.forwardRef((e, t) => {
    const {
        __scopeTabs: o,
        value: n,
        onValueChange: r,
        defaultValue: s,
        orientation: i = "horizontal",
        dir: c,
        activationMode: l = "automatic",
        ...u
      } = e,
      m = Ue(c),
      [f, v] = te({ prop: n, onChange: r, defaultProp: s });
    return d.jsx(es, {
      scope: o,
      baseId: Z(),
      value: f,
      onValueChange: v,
      orientation: i,
      dir: m,
      activationMode: l,
      children: d.jsx(R.div, { dir: m, "data-orientation": i, ...u, ref: t }),
    });
  });
To.displayName = Ke;
var Ao = "TabsList",
  So = a.forwardRef((e, t) => {
    const { __scopeTabs: o, loop: n = !0, ...r } = e,
      s = Ge(Ao, o),
      i = Ro(o);
    return d.jsx(Po, {
      asChild: !0,
      ...i,
      orientation: s.orientation,
      dir: s.dir,
      loop: n,
      children: d.jsx(R.div, {
        role: "tablist",
        "aria-orientation": s.orientation,
        ...r,
        ref: t,
      }),
    });
  });
So.displayName = Ao;
var No = "TabsTrigger",
  _o = a.forwardRef((e, t) => {
    const { __scopeTabs: o, value: n, disabled: r = !1, ...s } = e,
      i = Ge(No, o),
      c = Ro(o),
      l = Do(i.baseId, n),
      u = Fo(i.baseId, n),
      m = n === i.value;
    return d.jsx(bo, {
      asChild: !0,
      ...c,
      focusable: !r,
      active: m,
      children: d.jsx(R.button, {
        type: "button",
        role: "tab",
        "aria-selected": m,
        "aria-controls": u,
        "data-state": m ? "active" : "inactive",
        "data-disabled": r ? "" : void 0,
        disabled: r,
        id: l,
        ...s,
        ref: t,
        onMouseDown: b(e.onMouseDown, (f) => {
          !r && f.button === 0 && f.ctrlKey === !1
            ? i.onValueChange(n)
            : f.preventDefault();
        }),
        onKeyDown: b(e.onKeyDown, (f) => {
          [" ", "Enter"].includes(f.key) && i.onValueChange(n);
        }),
        onFocus: b(e.onFocus, () => {
          const f = i.activationMode !== "manual";
          !m && !r && f && i.onValueChange(n);
        }),
      }),
    });
  });
_o.displayName = No;
var Io = "TabsContent",
  Oo = a.forwardRef((e, t) => {
    const { __scopeTabs: o, value: n, forceMount: r, children: s, ...i } = e,
      c = Ge(Io, o),
      l = Do(c.baseId, n),
      u = Fo(c.baseId, n),
      m = n === c.value,
      f = a.useRef(m);
    return (
      a.useEffect(() => {
        const v = requestAnimationFrame(() => (f.current = !1));
        return () => cancelAnimationFrame(v);
      }, []),
      d.jsx(K, {
        present: r || m,
        children: ({ present: v }) =>
          d.jsx(R.div, {
            "data-state": m ? "active" : "inactive",
            "data-orientation": c.orientation,
            role: "tabpanel",
            "aria-labelledby": l,
            hidden: !v,
            id: u,
            tabIndex: 0,
            ...i,
            ref: t,
            style: { ...e.style, animationDuration: f.current ? "0s" : void 0 },
            children: v && s,
          }),
      })
    );
  });
Oo.displayName = Io;
function Do(e, t) {
  return `${e}-trigger-${t}`;
}
function Fo(e, t) {
  return `${e}-content-${t}`;
}
var Gs = To,
  Vs = So,
  Bs = _o,
  Hs = Oo,
  ts = "Separator",
  it = "horizontal",
  os = ["horizontal", "vertical"],
  Mo = a.forwardRef((e, t) => {
    const { decorative: o, orientation: n = it, ...r } = e,
      s = ns(n) ? n : it,
      c = o
        ? { role: "none" }
        : {
            "aria-orientation": s === "vertical" ? s : void 0,
            role: "separator",
          };
    return d.jsx(R.div, { "data-orientation": s, ...c, ...r, ref: t });
  });
Mo.displayName = ts;
function ns(e) {
  return os.includes(e);
}
var zs = Mo;
function rs(e) {
  const t = a.useRef({ value: e, previous: e });
  return a.useMemo(
    () => (
      t.current.value !== e &&
        ((t.current.previous = t.current.value), (t.current.value = e)),
      t.current.previous
    ),
    [e],
  );
}
var Ve = "Radio",
  [ss, jo] = ee(Ve),
  [as, is] = ss(Ve),
  Lo = a.forwardRef((e, t) => {
    const {
        __scopeRadio: o,
        name: n,
        checked: r = !1,
        required: s,
        disabled: i,
        value: c = "on",
        onCheck: l,
        form: u,
        ...m
      } = e,
      [f, v] = a.useState(null),
      h = I(t, (x) => v(x)),
      g = a.useRef(!1),
      p = f ? u || !!f.closest("form") : !0;
    return d.jsxs(as, {
      scope: o,
      checked: r,
      disabled: i,
      children: [
        d.jsx(R.button, {
          type: "button",
          role: "radio",
          "aria-checked": r,
          "data-state": Wo(r),
          "data-disabled": i ? "" : void 0,
          disabled: i,
          value: c,
          ...m,
          ref: h,
          onClick: b(e.onClick, (x) => {
            (r || l == null || l(),
              p &&
                ((g.current = x.isPropagationStopped()),
                g.current || x.stopPropagation()));
          }),
        }),
        p &&
          d.jsx(cs, {
            control: f,
            bubbles: !g.current,
            name: n,
            value: c,
            checked: r,
            required: s,
            disabled: i,
            form: u,
            style: { transform: "translateX(-100%)" },
          }),
      ],
    });
  });
Lo.displayName = Ve;
var $o = "RadioIndicator",
  ko = a.forwardRef((e, t) => {
    const { __scopeRadio: o, forceMount: n, ...r } = e,
      s = is($o, o);
    return d.jsx(K, {
      present: n || s.checked,
      children: d.jsx(R.span, {
        "data-state": Wo(s.checked),
        "data-disabled": s.disabled ? "" : void 0,
        ...r,
        ref: t,
      }),
    });
  });
ko.displayName = $o;
var cs = (e) => {
  const { control: t, checked: o, bubbles: n = !0, ...r } = e,
    s = a.useRef(null),
    i = rs(o),
    c = Dt(t);
  return (
    a.useEffect(() => {
      const l = s.current,
        u = window.HTMLInputElement.prototype,
        f = Object.getOwnPropertyDescriptor(u, "checked").set;
      if (i !== o && f) {
        const v = new Event("click", { bubbles: n });
        (f.call(l, o), l.dispatchEvent(v));
      }
    }, [i, o, n]),
    d.jsx("input", {
      type: "radio",
      "aria-hidden": !0,
      defaultChecked: o,
      ...r,
      tabIndex: -1,
      ref: s,
      style: {
        ...e.style,
        ...c,
        position: "absolute",
        pointerEvents: "none",
        opacity: 0,
        margin: 0,
      },
    })
  );
};
function Wo(e) {
  return e ? "checked" : "unchecked";
}
var us = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"],
  Be = "RadioGroup",
  [ls, Ys] = ee(Be, [me, jo]),
  Uo = me(),
  Ko = jo(),
  [ds, fs] = ls(Be),
  Go = a.forwardRef((e, t) => {
    const {
        __scopeRadioGroup: o,
        name: n,
        defaultValue: r,
        value: s,
        required: i = !1,
        disabled: c = !1,
        orientation: l,
        dir: u,
        loop: m = !0,
        onValueChange: f,
        ...v
      } = e,
      h = Uo(o),
      g = Ue(u),
      [p, x] = te({ prop: s, defaultProp: r, onChange: f });
    return d.jsx(ds, {
      scope: o,
      name: n,
      required: i,
      disabled: c,
      value: p,
      onValueChange: x,
      children: d.jsx(Po, {
        asChild: !0,
        ...h,
        orientation: l,
        dir: g,
        loop: m,
        children: d.jsx(R.div, {
          role: "radiogroup",
          "aria-required": i,
          "aria-orientation": l,
          "data-disabled": c ? "" : void 0,
          dir: g,
          ...v,
          ref: t,
        }),
      }),
    });
  });
Go.displayName = Be;
var Vo = "RadioGroupItem",
  Bo = a.forwardRef((e, t) => {
    const { __scopeRadioGroup: o, disabled: n, ...r } = e,
      s = fs(Vo, o),
      i = s.disabled || n,
      c = Uo(o),
      l = Ko(o),
      u = a.useRef(null),
      m = I(t, u),
      f = s.value === r.value,
      v = a.useRef(!1);
    return (
      a.useEffect(() => {
        const h = (p) => {
            us.includes(p.key) && (v.current = !0);
          },
          g = () => (v.current = !1);
        return (
          document.addEventListener("keydown", h),
          document.addEventListener("keyup", g),
          () => {
            (document.removeEventListener("keydown", h),
              document.removeEventListener("keyup", g));
          }
        );
      }, []),
      d.jsx(bo, {
        asChild: !0,
        ...c,
        focusable: !i,
        active: f,
        children: d.jsx(Lo, {
          disabled: i,
          required: s.required,
          checked: f,
          ...l,
          ...r,
          name: s.name,
          ref: m,
          onCheck: () => s.onValueChange(r.value),
          onKeyDown: b((h) => {
            h.key === "Enter" && h.preventDefault();
          }),
          onFocus: b(r.onFocus, () => {
            var h;
            v.current && ((h = u.current) == null || h.click());
          }),
        }),
      })
    );
  });
Bo.displayName = Vo;
var ps = "RadioGroupIndicator",
  Ho = a.forwardRef((e, t) => {
    const { __scopeRadioGroup: o, ...n } = e,
      r = Ko(o);
    return d.jsx(ko, { ...r, ...n, ref: t });
  });
Ho.displayName = ps;
var Xs = Go,
  qs = Bo,
  Zs = Ho;
export {
  Rs as A,
  Ts as C,
  bs as D,
  qs as I,
  Vs as L,
  Ls as O,
  Cs as P,
  ys as R,
  J as S,
  Ps as T,
  ws as V,
  _s as a,
  Is as b,
  Ss as c,
  Ns as d,
  Os as e,
  $s as f,
  Us as g,
  ks as h,
  Ws as i,
  js as j,
  Ms as k,
  Gs as l,
  Bs as m,
  Hs as n,
  zs as o,
  Xs as p,
  Zs as q,
};
