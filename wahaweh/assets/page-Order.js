import { r as o, j as e } from "./react.js";
import { u as Y } from "./react-router-dom.js";
import { N as G } from "./comp-Navbar.js";
import { F as W } from "./comp-Footer.js";
import { M as X } from "./comp-MenuCard.js";
import { O as Z } from "./comp-OrderForm.js";
import {
  l as ee,
  m as te,
  n as se,
  q as w,
  B as _,
  h as ae,
} from "./comp-ui.js";
import { t as oe } from "./comp-auth.js";
import { S as re } from "./comp-ScrollAnimation.js";
import { L as ne } from "./comp-LogoAnimation.js";
import { u as ie } from "./comp-PopularDishes.js";
import { A as M, m as C } from "./framer-motion.js";
import {
  S as z,
  X as le,
  G as ce,
  b as de,
  F as me,
  D as ue,
} from "./lucide-react.js";
const L = 768;
function $() {
  const [i, c] = o.useState(void 0);
  return (
    o.useEffect(() => {
      const n = window.matchMedia(`(max-width: ${L - 1}px)`),
        x = () => {
          c(window.innerWidth < L);
        };
      return (
        n.addEventListener("change", x),
        c(window.innerWidth < L),
        () => n.removeEventListener("change", x)
      );
    }, []),
    !!i
  );
}
function xe() {
  const [i, c] = o.useState(!1),
    n = $();
  return (
    o.useEffect(() => {
      if (i) {
        const g = window.scrollY;
        return (
          (document.body.style.position = "fixed"),
          (document.body.style.top = `-${g}px`),
          (document.body.style.width = "100%"),
          (document.body.style.overflow = "hidden"),
          (document.body.style.transition = "none"),
          () => {
            ((document.body.style.position = ""),
              (document.body.style.top = ""),
              (document.body.style.width = ""),
              (document.body.style.overflow = ""),
              (document.body.style.transition = ""),
              window.scrollTo(0, g));
          }
        );
      }
    }, [i]),
    {
      showCart: i,
      setShowCart: c,
      shouldHideNavbar: i && n,
      shouldHideLogo: i,
      isMobile: n,
    }
  );
}
const u = "wahaweh_cart_data",
  T = 10 * 60 * 1e3;
function fe() {
  const [i, c] = o.useState([]),
    [n, x] = o.useState({ code: null, discountAmount: 0, isApplied: !1 }),
    [f, g] = o.useState({
      name: "",
      phone: "",
      address: "",
      notes: "",
      paymentMethod: "cash",
    }),
    m = o.useRef(null),
    h = o.useCallback(() => {
      (c([]),
        x({ code: null, discountAmount: 0, isApplied: !1 }),
        g({
          name: "",
          phone: "",
          address: "",
          notes: "",
          paymentMethod: "cash",
        }),
        localStorage.removeItem(u),
        m.current && clearTimeout(m.current));
    }, []),
    S = o.useCallback(() => {
      const s = localStorage.getItem(u);
      if (s)
        try {
          const r = JSON.parse(s);
          if (Date.now() - r.lastActivity > T) return (h(), !0);
        } catch {
          return (localStorage.removeItem(u), !0);
        }
      return !1;
    }, [h]);
  (o.useCallback(() => {
    const s = Date.now();
    return (
      m.current && clearTimeout(m.current),
      (m.current = setTimeout(() => {
        h();
      }, T)),
      s
    );
  }, [h]),
    o.useCallback(() => {
      const s = Date.now(),
        r = { items: i, coupon: n, purchaseInfo: f, lastActivity: s };
      i.length > 0 ||
      n.isApplied ||
      Object.values(f).some((a) => a !== "" && a !== "cash")
        ? localStorage.setItem(u, JSON.stringify(r))
        : localStorage.removeItem(u);
    }, [i, n, f]),
    o.useEffect(() => {
      if (
        (() => {
          const a = localStorage.getItem(u);
          if (a)
            try {
              const p = JSON.parse(a);
              if (Date.now() - p.lastActivity > T)
                return (localStorage.removeItem(u), !0);
            } catch {
              return (localStorage.removeItem(u), !0);
            }
          return !1;
        })()
      )
        return;
      const r = localStorage.getItem(u);
      if (r)
        try {
          const a = JSON.parse(r);
          a &&
            typeof a == "object" &&
            (Array.isArray(a.items) && c(a.items),
            a.coupon && x(a.coupon),
            a.purchaseInfo && g(a.purchaseInfo));
        } catch (a) {
          (console.error("خطأ في استرجاع بيانات السلة:", a),
            localStorage.removeItem(u));
        }
    }, []),
    o.useEffect(() => {
      const s = () => {
          (m.current && clearTimeout(m.current),
            (m.current = setTimeout(() => {
              h();
            }, T)));
        },
        r = setInterval(() => {
          S();
        }, 6e4);
      (window.addEventListener("click", s, { passive: !0 }),
        window.addEventListener("scroll", s, { passive: !0 }),
        window.addEventListener("keypress", s, { passive: !0 }),
        window.addEventListener("mousemove", s, { passive: !0 }));
      const a = () => {
        document.hidden || S();
      };
      return (
        document.addEventListener("visibilitychange", a),
        () => {
          (window.removeEventListener("click", s),
            window.removeEventListener("scroll", s),
            window.removeEventListener("keypress", s),
            window.removeEventListener("mousemove", s),
            document.removeEventListener("visibilitychange", a),
            clearInterval(r),
            m.current && clearTimeout(m.current));
        }
      );
    }, [S, h]),
    o.useEffect(() => {
      const s = Date.now(),
        r = { items: i, coupon: n, purchaseInfo: f, lastActivity: s };
      i.length > 0 ||
      n.isApplied ||
      Object.values(f).some((a) => a !== "" && a !== "cash")
        ? localStorage.setItem(u, JSON.stringify(r))
        : localStorage.removeItem(u);
    }, [i, n, f]));
  const j = o.useCallback((s, r) => {
      const a = Math.max(1, Math.floor(r));
      c((p) => {
        const d = p.findIndex((b) => b.item.id === s.id);
        if (d !== -1) {
          const b = [...p];
          return ((b[d] = { ...b[d], quantity: b[d].quantity + a }), b);
        } else return [...p, { item: s, quantity: a }];
      });
    }, []),
    I = o.useCallback((s, r) => {
      const a = Math.max(0, Math.floor(r));
      c((p) =>
        p
          .map((d) => (d.item.id === s ? { ...d, quantity: a } : d))
          .filter((d) => d.quantity > 0),
      );
    }, []),
    D = o.useCallback((s) => {
      c((r) => r.filter((a) => a.item.id !== s));
    }, []),
    k = o.useCallback((s, r) => {
      x({ code: s, discountAmount: r, isApplied: s !== null && r > 0 });
    }, []),
    A = o.useCallback((s) => {
      g((r) => ({ ...r, ...s }));
    }, []);
  return {
    cartItems: i,
    couponData: n,
    purchaseInfo: f,
    addToCart: j,
    updateQuantity: I,
    removeItem: D,
    clearCart: h,
    updateCouponData: k,
    updatePurchaseInfo: A,
  };
}
const y = {
    OFFERS: "العروض",
    MENU: "القائمة",
    SIDES: "إضافات",
    DRINKS: "مشروبات",
  },
  he = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.3, staggerChildren: 0.1 },
    },
    exit: { opacity: 0, transition: { duration: 0.2 } },
  },
  V = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.4, ease: "easeOut" },
    },
    exit: { opacity: 0, y: -20, scale: 0.95, transition: { duration: 0.2 } },
  },
  pe = () => {
    const [i] = Y(),
      c = i.get("category"),
      [n, x] = o.useState(c || y.OFFERS),
      [f, g] = o.useState(!1),
      [m, h] = o.useState(!0),
      S = $(),
      { menu: j, loading: I } = ie();
    (o.useEffect(() => {
      !I &&
        j.length > 0 &&
        j.forEach((t) => {
          if (t.image_url) {
            const l = new Image();
            l.src = t.image_url;
          }
        });
    }, [j, I]),
      o.useEffect(() => {
        c && x(c);
      }, [c]));
    const D = j.filter((t) => t.category === n),
      {
        cartItems: k,
        couponData: A,
        purchaseInfo: s,
        addToCart: r,
        updateQuantity: a,
        removeItem: p,
        clearCart: d,
        updateCouponData: b,
        updatePurchaseInfo: q,
      } = fe(),
      {
        showCart: F,
        setShowCart: E,
        shouldHideNavbar: B,
        shouldHideLogo: ge,
      } = xe(),
      [N, H] = o.useState(0),
      R = k.reduce((t, l) => t + l.quantity, 0);
    o.useEffect(() => {
      const t = setTimeout(() => {
        H(R);
      }, 100);
      return () => clearTimeout(t);
    }, [R]);
    const v = D.filter((t) => t.category === n),
      J = async (t) => {
        t !== n &&
          (g(!0),
          h(!1),
          await new Promise((l) => setTimeout(l, 100)),
          x(t),
          setTimeout(() => {
            (h(!0), g(!1));
          }, 200));
      },
      P = (t, l) => {
        (r(t, l),
          oe({
            title: `${t.name}`,
            description: `تمت إضافة ${l} قطعة إلى السلة`,
            action: e.jsx(_, {
              variant: "outline",
              size: "sm",
              onClick: () => E(!0),
              className: "bg-gold/10 text-gold border-gold/30 hover:bg-gold/20",
              children: "عرض السلة",
            }),
          }));
      },
      Q = {
        open: {
          x: 0,
          transition: { type: "spring", stiffness: 300, damping: 30 },
        },
        closed: {
          x: "-100%",
          transition: { type: "spring", stiffness: 300, damping: 30 },
        },
      },
      U = {
        open: {
          opacity: 1,
          backdropFilter: "blur(6px)",
          transition: { duration: 0.3 },
        },
        closed: {
          opacity: 0,
          backdropFilter: "blur(0px)",
          transition: { duration: 0.3, delay: 0.1 },
        },
      },
      O = (t) => {
        switch (t) {
          case y.MENU:
            return e.jsx(ue, { className: "h-3 w-3 ml-1" });
          case y.OFFERS:
            return e.jsx(me, { className: "h-3 w-3 ml-1" });
          case y.SIDES:
            return e.jsx(de, { className: "h-3 w-3 ml-1" });
          case y.DRINKS:
            return e.jsx(ce, { className: "h-3 w-3 ml-1" });
          default:
            return null;
        }
      },
      K = () =>
        e.jsxs(C.div, {
          variants: V,
          className:
            "col-span-full flex flex-col items-center justify-center py-24",
          children: [
            e.jsx("div", {
              className:
                "bg-gradient-to-br from-gold/20 to-gold/10 rounded-full p-8 mb-6 shadow-lg",
              children: O(n) || e.jsx(z, { className: "h-12 w-12 text-gold" }),
            }),
            e.jsx("h3", {
              className: "text-2xl font-bold mb-3 text-foreground",
              children: "القائمة قيد الإعداد",
            }),
            e.jsx("p", {
              className: "text-muted-foreground text-center max-w-md mb-4",
              children:
                "نعمل حالياً على إضافة عناصر جديدة لهذه الفئة. يرجى المحاولة لاحقاً أو الاتصال بنا مباشرة للطلب.",
            }),
            e.jsxs("div", {
              className: "space-y-2 text-sm text-muted-foreground text-center",
              children: [
                e.jsx("p", { children: "📞 للطلب المباشر: اتصل بنا" }),
                e.jsx("p", { children: "💬 للاستفسارات: راسلنا على واتساب" }),
              ],
            }),
          ],
        });
    return e.jsxs("div", {
      className:
        "flex flex-col min-h-screen bg-gradient-to-b from-background via-background to-muted/20",
      children: [
        e.jsx("div", {
          className: "pt-16 md:pt-20",
          children: e.jsx(G, { isVisible: !B, hideLogo: !0 }),
        }),
        e.jsx("main", {
          className: "flex-grow pb-16 relative z-10",
          children: e.jsxs("div", {
            className: "container mx-auto px-4",
            children: [
              e.jsxs("div", {
                className:
                  "sticky top-16 md:top-20 z-30 bg-background/80 backdrop-blur-md border-b border-border/20 py-4 mb-6",
                children: [
                  e.jsx(re, {
                    direction: "up",
                    delay: 0.3,
                    children: e.jsx("div", {
                      className: "flex justify-center",
                      children: e.jsx("div", {
                        className:
                          "bg-card/70 backdrop-blur-sm shadow-md border border-border/30 rounded-lg p-0.5 w-full max-w-lg overflow-hidden",
                        children: e.jsx(ee, {
                          defaultValue: y.OFFERS,
                          dir: "rtl",
                          value: n,
                          onValueChange: J,
                          children: e.jsx(te, {
                            className:
                              "bg-background/40 backdrop-blur-sm h-8 p-0.5 rounded-md flex w-full justify-between gap-0.5",
                            children: Object.values(y).map((t) =>
                              e.jsxs(
                                se,
                                {
                                  value: t,
                                  className:
                                    "h-7 px-1.5 text-xs font-medium data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold data-[state=active]:to-gold-dark data-[state=active]:text-white data-[state=active]:shadow-md transition-all duration-300 rounded-sm flex items-center gap-1 whitespace-nowrap hover:bg-muted/50 flex-1 justify-center",
                                  children: [
                                    O(t),
                                    e.jsx("span", {
                                      className: "text-xs",
                                      children: t,
                                    }),
                                  ],
                                },
                                t,
                              ),
                            ),
                          }),
                        }),
                      }),
                    }),
                  }),
                  e.jsx("div", {
                    className:
                      "flex items-center justify-center mt-4 relative z-5 hover:z-5",
                    children: e.jsxs("div", {
                      className:
                        "relative py-3 px-6 bg-gradient-to-r from-gold/10 to-transparent rounded-2xl transition-all duration-300 hover:bg-gradient-to-r hover:from-gold/20 hover:to-gold/10",
                      children: [
                        e.jsxs("h2", {
                          className:
                            "text-2xl md:text-3xl font-bold text-center flex items-center gap-3 justify-center transition-all duration-300 hover:scale-105",
                          children: [
                            O(n),
                            e.jsx("span", {
                              className:
                                "bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent",
                              children: n,
                            }),
                          ],
                        }),
                        e.jsx("div", {
                          className:
                            "absolute bottom-0 left-1/2 transform -translate-x-1/2 h-1 w-16 bg-gradient-to-r from-gold to-gold-dark rounded-full transition-all duration-300 hover:w-24",
                        }),
                      ],
                    }),
                  }),
                ],
              }),
              e.jsx("div", {
                className:
                  "fixed inset-0 overflow-hidden pointer-events-none z-10 opacity-5",
                children: e.jsxs("div", {
                  className: "absolute top-0 left-0 w-full h-full",
                  children: [
                    e.jsx("div", {
                      className:
                        "absolute top-32 left-0 flex items-center gap-8 animate-[slide-right-to-left_25s_linear_infinite] whitespace-nowrap",
                      children: v
                        .concat(v)
                        .map((t, l) =>
                          e.jsx(
                            "span",
                            {
                              className:
                                "text-4xl md:text-6xl font-bold text-foreground/10",
                              children: t.name,
                            },
                            `row1-${l}`,
                          ),
                        ),
                    }),
                    e.jsx("div", {
                      className:
                        "absolute top-64 left-0 flex items-center gap-8 animate-[slide-left-to-right_30s_linear_infinite] whitespace-nowrap",
                      children: v
                        .concat(v)
                        .map((t, l) =>
                          e.jsx(
                            "span",
                            {
                              className:
                                "text-3xl md:text-5xl font-bold text-foreground/10",
                              children: t.name,
                            },
                            `row2-${l}`,
                          ),
                        ),
                    }),
                    e.jsx("div", {
                      className:
                        "absolute bottom-32 left-0 flex items-center gap-8 animate-[slide-right-to-left_20s_linear_infinite] whitespace-nowrap",
                      children: v
                        .concat(v)
                        .map((t, l) =>
                          e.jsx(
                            "span",
                            {
                              className:
                                "text-2xl md:text-4xl font-bold text-foreground/10",
                              children: t.name,
                            },
                            `row3-${l}`,
                          ),
                        ),
                    }),
                  ],
                }),
              }),
              e.jsx(M, {
                children:
                  f &&
                  e.jsx(C.div, {
                    initial: { opacity: 0 },
                    animate: { opacity: 1 },
                    exit: { opacity: 0 },
                    className:
                      "fixed inset-0 z-40 flex items-center justify-center pointer-events-none bg-background/80 backdrop-blur-sm",
                    children: e.jsx(ne, {
                      isActive: !0,
                      size: S ? "xl" : "2xl",
                    }),
                  }),
              }),
              I
                ? e.jsx("div", {
                    className:
                      "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12",
                    children: [...Array(8)].map((t, l) =>
                      e.jsxs(
                        "div",
                        {
                          className:
                            "bg-card/50 rounded-2xl overflow-hidden shadow-md border border-border/50 backdrop-blur-sm",
                          children: [
                            e.jsx(w, { className: "w-full aspect-[4/3]" }),
                            e.jsxs("div", {
                              className: "p-6",
                              children: [
                                e.jsx(w, { className: "h-6 w-3/4 mb-3" }),
                                e.jsx(w, { className: "h-4 w-full mb-2" }),
                                e.jsx(w, { className: "h-4 w-2/3 mb-4" }),
                                e.jsxs("div", {
                                  className:
                                    "flex justify-between items-center mb-4",
                                  children: [
                                    e.jsx(w, { className: "h-4 w-16" }),
                                    e.jsx(w, { className: "h-4 w-20" }),
                                  ],
                                }),
                                e.jsxs("div", {
                                  className: "flex justify-between",
                                  children: [
                                    e.jsx(w, { className: "h-10 w-28" }),
                                    e.jsx(w, { className: "h-10 w-24" }),
                                  ],
                                }),
                              ],
                            }),
                          ],
                        },
                        l,
                      ),
                    ),
                  })
                : e.jsx("div", {
                    className: "relative min-h-[400px] z-20",
                    children: e.jsx(M, {
                      mode: "wait",
                      children:
                        m &&
                        e.jsx(
                          C.div,
                          {
                            initial: "hidden",
                            animate: "visible",
                            exit: "exit",
                            variants: he,
                            className:
                              "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12 relative z-20",
                            children:
                              v.length > 0
                                ? v.map((t) =>
                                    e.jsx(
                                      C.div,
                                      {
                                        variants: V,
                                        className: "menu-item-container",
                                        children: e.jsx(X, {
                                          item: t,
                                          onAddToCart: P,
                                          compact: !1,
                                        }),
                                      },
                                      t.id,
                                    ),
                                  )
                                : K(),
                          },
                          n,
                        ),
                    }),
                  }),
              e.jsx("div", {
                className: "fixed bottom-6 right-6 z-20",
                children: e.jsxs("div", {
                  className: "relative",
                  children: [
                    e.jsxs(_, {
                      onClick: () => E(!F),
                      className:
                        "bg-gradient-to-r from-gold to-gold-dark hover:from-gold-dark hover:to-gold text-white rounded-full w-16 h-16 md:w-18 md:h-18 flex items-center justify-center relative shadow-2xl hover:shadow-gold/25 transition-all duration-300 hover:scale-110 border-2 border-white/20",
                      children: [
                        e.jsx(z, { className: "h-6 w-6 md:h-7 md:w-7" }),
                        N > 0 &&
                          e.jsxs(e.Fragment, {
                            children: [
                              e.jsx(ae, {
                                className:
                                  "absolute -top-2 -right-2 bg-red-500 text-white min-w-[24px] h-[24px] flex items-center justify-center rounded-full p-0 text-xs font-bold animate-pulse",
                                children: N,
                              }),
                              e.jsx("div", {
                                className:
                                  "absolute inset-0 rounded-full bg-gold/20 animate-ping",
                              }),
                            ],
                          }),
                      ],
                    }),
                    N > 0 &&
                      e.jsxs("div", {
                        className:
                          "absolute -top-12 right-0 bg-background/90 backdrop-blur-sm border border-border/50 rounded-lg px-3 py-1 text-xs font-medium whitespace-nowrap shadow-lg",
                        children: [N, " عنصر في السلة"],
                      }),
                  ],
                }),
              }),
              e.jsx(M, {
                children:
                  F &&
                  e.jsxs(e.Fragment, {
                    children: [
                      e.jsx(C.div, {
                        initial: "closed",
                        animate: "open",
                        exit: "closed",
                        variants: U,
                        className: "fixed inset-0 bg-background/90 z-40",
                        onClick: () => E(!1),
                      }),
                      e.jsxs(C.div, {
                        initial: "closed",
                        animate: "open",
                        exit: "closed",
                        variants: Q,
                        className:
                          "fixed top-0 left-0 bottom-0 w-full sm:max-w-lg bg-card/95 backdrop-blur-xl border-r border-border/50 shadow-2xl p-6 overflow-auto z-50",
                        onClick: (t) => t.stopPropagation(),
                        children: [
                          e.jsxs("div", {
                            className:
                              "flex justify-between items-center mb-8 pb-4 border-b border-border/50",
                            children: [
                              e.jsxs(_, {
                                onClick: () => E(!1),
                                variant: "ghost",
                                className:
                                  "bg-background/60 hover:bg-background/80 border border-border/30 rounded-full px-4 py-2 flex items-center gap-2 text-sm transition-all hover:scale-105",
                                children: [
                                  e.jsx(le, { className: "h-4 w-4" }),
                                  e.jsx("span", { children: "إغلاق" }),
                                ],
                              }),
                              e.jsxs("div", {
                                className: "text-center",
                                children: [
                                  e.jsx("h2", {
                                    className: "text-xl font-bold",
                                    children: "سلة المشتريات",
                                  }),
                                  N > 0 &&
                                    e.jsxs("p", {
                                      className:
                                        "text-sm text-muted-foreground",
                                      children: [N, " عنصر"],
                                    }),
                                ],
                              }),
                            ],
                          }),
                          e.jsx(Z, {
                            cartItems: k,
                            onClearCart: d,
                            onUpdateQuantity: a,
                            onRemoveItem: p,
                            onCloseCart: () => E(!1),
                            onAddToCart: P,
                            couponData: A,
                            purchaseInfo: s,
                            onCouponChange: b,
                            onPurchaseInfoChange: q,
                          }),
                        ],
                      }),
                    ],
                  }),
              }),
            ],
          }),
        }),
        e.jsx(W, {}),
      ],
    });
  },
  Ae = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: pe },
      Symbol.toStringTag,
      { value: "Module" },
    ),
  );
export { Ae as O, $ as u };
