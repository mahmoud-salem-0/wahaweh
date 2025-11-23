import { r as c, j as e } from "./react.js";
import { u as G } from "./comp-auth.js";
import { u as L, N as j } from "./comp-Navbar.js";
import {
  B as m,
  C as x,
  a as p,
  b as u,
  h as q,
  e as g,
  S as A,
} from "./comp-ui.js";
import { F as y } from "./comp-Footer.js";
import { b as H, a as M } from "./react-router-D.js";
import { m as r } from "./framer-motion.js";
import {
  n as Z,
  R as J,
  C as k,
  B,
  I as K,
  p as Q,
  u as U,
  w as E,
  y as V,
  k as P,
  j as W,
} from "./lucide-react.js";
import "./react-router-dom.js";
import "./react-dom.js";
import "./scheduler.js";
import "./@remix-run.js";
import "./comp-Logo.js";
import "./comp-VerificationBadge.js";
import "./@radix-ui.js";
import "./@floating-ui-4K.js";
import "./aria-hidden.js";
import "./react-remove-scroll.js";
import "./tslib.js";
import "./react-remove-scroll-bar.js";
import "./react-style-singleton.js";
import "./get-nonce-C.js";
import "./use-sidecar.js";
import "./use-callback-ref.js";
import "./class-variance-authority.js";
import "./clsx-B.js";
import "./tailwind-merge.js";
import "./motion-dom.js";
import "./motion-utils.js";
const w = {
    pending: {
      label: "معلق",
      color: "bg-yellow-500",
      icon: k,
      description: "طلبك في الانتظار، وهنتواصل معاك لتأكيده",
    },
    confirmed: {
      label: "مؤكد",
      color: "bg-blue-500",
      icon: P,
      description: "تم تأكيد طلبك وبدأ التحضير",
    },
    preparing: {
      label: "جاري التحضير",
      color: "bg-orange-500",
      icon: W,
      description: "طلبك يتم تحضيره الآن",
    },
    ready: {
      label: "جاهز للتوصيل",
      color: "bg-purple-500",
      icon: B,
      description: "طلبك جاهز وفي طريقة ليك",
    },
    delivered: {
      label: "تم التوصيل",
      color: "bg-green-500",
      icon: P,
      description: "❤تم التوصيل، شكرًا لك ونتمنى لك يوم جميل",
    },
    cancelled: {
      label: "ملغي",
      color: "bg-red-500",
      icon: k,
      description:
        "تم إلغاء الطلب، إذا كنت تعتقد أن هذا عن طريق الخطأ يرجى التواصل معنا",
    },
  },
  Se = () => {
    const { orderId: v } = H(),
      o = M(),
      { toast: C } = G(),
      { user: X, isAuthenticated: T } = L(),
      [t, O] = c.useState(null),
      [D, h] = c.useState(!0),
      [_, I] = c.useState(!1),
      [F, f] = c.useState(!1),
      N = async (a = !1) => {
        if (!v) {
          o("/");
          return;
        }
        if (!T) {
          (f(!0), h(!1));
          return;
        }
        try {
          a && I(!0);
          const s = localStorage.getItem("auth_token");
          if (!s) {
            (f(!0), h(!1));
            return;
          }
          const i = {
              Accept: "application/json",
              "Content-Type": "application/json",
              Authorization: `Bearer ${s}`,
            },
            l = await fetch(`/api.php?action=get_order&order_id=${v}`, {
              method: "GET",
              headers: i,
            }),
            n = await l.json();
          if (l.status === 401 || l.status === 403) {
            (f(!0), h(!1));
            return;
          }
          n.success && n.data
            ? O(n.data)
            : n.error && n.error.includes("صلاحية")
              ? f(!0)
              : (C({
                  title: "خطأ",
                  description: n.error || "لا يمكن العثور على الطلب",
                  variant: "destructive",
                }),
                o("/"));
        } catch (s) {
          (console.error("Error fetching order:", s),
            C({
              title: "خطأ في الاتصال",
              description: "تعذر جلب بيانات الطلب",
              variant: "destructive",
            }));
        } finally {
          (h(!1), a && I(!1));
        }
      };
    c.useEffect(() => {
      N();
      const a = setInterval(() => {
        (t == null ? void 0 : t.status) !== "delivered" &&
          (t == null ? void 0 : t.status) !== "cancelled" &&
          N();
      }, 1e4);
      return () => clearInterval(a);
    }, [v]);
    const R = (a) => {
        const s = ["pending", "confirmed", "preparing", "ready", "delivered"],
          i = s.indexOf(a);
        return i === -1 ? 0 : (i / (s.length - 1)) * 100;
      },
      d = (a) =>
        new Intl.NumberFormat("ar-EG", {
          style: "currency",
          currency: "EGP",
          minimumFractionDigits: 0,
        }).format(a),
      S = (a) =>
        new Intl.DateTimeFormat("ar-EG", {
          day: "numeric",
          month: "long",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Africa/Cairo",
        }).format(new Date(a));
    if (D)
      return e.jsxs("div", {
        className:
          "min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5",
        children: [
          e.jsx(j, {}),
          e.jsx("div", {
            className: "container mx-auto px-4 py-16",
            children: e.jsx("div", {
              className: "flex items-center justify-center min-h-[400px]",
              children: e.jsx("div", {
                className:
                  "animate-spin rounded-full h-32 w-32 border-b-2 border-primary",
              }),
            }),
          }),
          e.jsx(y, {}),
        ],
      });
    if (F)
      return e.jsxs("div", {
        className:
          "min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5",
        children: [
          e.jsx(j, {}),
          e.jsx("div", {
            className: "container mx-auto px-4 py-16",
            children: e.jsx(r.div, {
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.5 },
              className: "max-w-md mx-auto text-center",
              children: e.jsxs("div", {
                className:
                  "bg-red-50 dark:bg-red-950/20 p-8 rounded-2xl border-2 border-red-200 dark:border-red-800",
                children: [
                  e.jsx(Z, {
                    className: "h-16 w-16 text-red-500 mx-auto mb-4",
                  }),
                  e.jsx("h1", {
                    className:
                      "text-2xl font-bold mb-4 text-red-700 dark:text-red-400",
                    children: "الوصول مرفوض",
                  }),
                  e.jsx("p", {
                    className: "text-red-600 dark:text-red-300 mb-6",
                    children:
                      "عذراً، لا يمكنك الوصول لهذا الطلب. يمكنك فقط عرض طلباتك الخاصة.",
                  }),
                  e.jsxs("div", {
                    className: "space-y-2",
                    children: [
                      e.jsx(m, {
                        onClick: () => o("/auth"),
                        className: "w-full bg-primary hover:bg-primary/90",
                        children: "تسجيل الدخول",
                      }),
                      e.jsx(m, {
                        variant: "outline",
                        onClick: () => o("/"),
                        className: "w-full",
                        children: "العودة للرئيسية",
                      }),
                    ],
                  }),
                ],
              }),
            }),
          }),
          e.jsx(y, {}),
        ],
      });
    if (!t)
      return e.jsxs("div", {
        className:
          "min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5",
        children: [
          e.jsx(j, {}),
          e.jsx("div", {
            className: "container mx-auto px-4 py-16",
            children: e.jsxs("div", {
              className: "text-center",
              children: [
                e.jsx("h1", {
                  className: "text-2xl font-bold mb-4",
                  children: "لا يمكن العثور على الطلب",
                }),
                e.jsx(m, {
                  onClick: () => o("/"),
                  children: "العودة للرئيسية",
                }),
              ],
            }),
          }),
          e.jsx(y, {}),
        ],
      });
    const b = w[t.status],
      z = b.icon;
    return e.jsxs("div", {
      className:
        "min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5",
      children: [
        e.jsx(j, {}),
        e.jsx("div", {
          className: "container mx-auto px-4 py-8",
          children: e.jsxs(r.div, {
            initial: { opacity: 0, y: 20 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.5 },
            className: "max-w-4xl mx-auto",
            children: [
              e.jsxs("div", {
                className: "text-center mb-8",
                children: [
                  e.jsx(r.h1, {
                    className:
                      "text-3xl font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent",
                    initial: { opacity: 0 },
                    animate: { opacity: 1 },
                    transition: { delay: 0.2 },
                    children: "تتبع الطلب",
                  }),
                  e.jsxs("p", {
                    className: "text-muted-foreground text-lg",
                    children: [
                      "رقم الطلب: ",
                      e.jsx("span", {
                        className: "font-mono font-bold",
                        children: t.order_number,
                      }),
                    ],
                  }),
                  e.jsxs(m, {
                    variant: "ghost",
                    size: "sm",
                    onClick: () => N(!0),
                    disabled: _,
                    className: "mt-2",
                    children: [
                      e.jsx(J, {
                        className: `h-4 w-4 ml-2 ${_ ? "animate-spin" : ""}`,
                      }),
                      "تحديث",
                    ],
                  }),
                ],
              }),
              e.jsx(r.div, {
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.3 },
                children: e.jsxs(x, {
                  className:
                    "mb-6 overflow-hidden relative bg-gradient-to-br from-card via-card/95 to-accent/30 backdrop-blur-sm border-2 border-gold/20 shadow-2xl",
                  children: [
                    e.jsx("div", {
                      className:
                        "absolute inset-0 bg-gradient-to-r from-transparent via-gold/5 to-transparent opacity-50",
                    }),
                    e.jsxs(p, {
                      className: "text-center pb-6 relative z-10",
                      children: [
                        e.jsx("div", {
                          className: "flex items-center justify-center mb-6",
                          children: e.jsxs(r.div, {
                            initial: { scale: 0 },
                            animate: { scale: 1 },
                            transition: {
                              delay: 0.5,
                              type: "spring",
                              stiffness: 200,
                            },
                            className: "relative",
                            children: [
                              e.jsx("div", {
                                className: `p-6 rounded-full ${b.color} text-white shadow-2xl border-4 border-white/20`,
                                children: e.jsx(z, {
                                  className: "h-10 w-10 text-white",
                                }),
                              }),
                              e.jsx("div", {
                                className:
                                  "absolute inset-0 rounded-full bg-gradient-to-r from-gold/20 to-transparent animate-pulse-gold",
                              }),
                            ],
                          }),
                        }),
                        e.jsx(u, {
                          className: "text-3xl mb-3",
                          children: e.jsx(r.div, {
                            initial: { opacity: 0, scale: 0.8 },
                            animate: { opacity: 1, scale: 1 },
                            transition: { delay: 0.6 },
                            children: e.jsx(q, {
                              variant: "secondary",
                              className:
                                "text-xl px-6 py-3 bg-gradient-to-r from-accent to-accent/80 text-accent-foreground font-bold border border-gold/30 shadow-lg",
                              children: b.label,
                            }),
                          }),
                        }),
                        e.jsx(r.p, {
                          initial: { opacity: 0 },
                          animate: { opacity: 1 },
                          transition: { delay: 0.7 },
                          className:
                            "text-muted-foreground mt-3 text-lg font-medium",
                          children: b.description,
                        }),
                      ],
                    }),
                    t.status !== "cancelled" &&
                      e.jsx(g, {
                        className: "pt-0 pb-8 relative z-10",
                        children: e.jsxs("div", {
                          className: "relative",
                          children: [
                            e.jsx("div", {
                              className:
                                "w-full bg-muted/60 rounded-full h-3 mb-8 border border-border/30 shadow-inner overflow-hidden",
                              children: e.jsx(r.div, {
                                className:
                                  "h-full rounded-full relative overflow-hidden",
                                style: {
                                  background:
                                    "linear-gradient(90deg, hsl(var(--gold-light)), hsl(var(--gold)), hsl(var(--gold-dark)))",
                                  boxShadow:
                                    "0 0 20px hsl(var(--gold) / 0.6), inset 0 1px 0 rgba(255,255,255,0.3)",
                                },
                                initial: { width: "0%" },
                                animate: { width: `${R(t.status)}%` },
                                transition: {
                                  duration: 2.5,
                                  delay: 1,
                                  ease: "easeInOut",
                                },
                                children: e.jsx("div", {
                                  className:
                                    "absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse",
                                }),
                              }),
                            }),
                            e.jsx("div", {
                              className:
                                "flex justify-between items-center relative",
                              children: [
                                "pending",
                                "confirmed",
                                "preparing",
                                "ready",
                                "delivered",
                              ].map((a, s) => {
                                var n, $;
                                const i =
                                    [
                                      "pending",
                                      "confirmed",
                                      "preparing",
                                      "ready",
                                      "delivered",
                                    ].indexOf(t.status) >= s,
                                  l =
                                    ((n = w[a]) == null ? void 0 : n.icon) || k;
                                return e.jsxs(
                                  r.div,
                                  {
                                    className:
                                      "flex flex-col items-center space-y-2",
                                    initial: { opacity: 0, y: 10 },
                                    animate: { opacity: 1, y: 0 },
                                    transition: { delay: 1.5 + s * 0.2 },
                                    children: [
                                      e.jsxs("div", {
                                        className: `relative flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-500 ${i ? "bg-gold border-gold text-gold-foreground shadow-lg shadow-gold/40" : "bg-muted border-border text-muted-foreground"}`,
                                        children: [
                                          a === "ready"
                                            ? e.jsx(B, {
                                                className: `w-4 h-4 ${i ? "text-gold-foreground" : "text-muted-foreground"}`,
                                              })
                                            : e.jsx(l, {
                                                className: `h-5 w-5 ${i ? "text-gold-foreground" : "text-muted-foreground"}`,
                                              }),
                                          i &&
                                            e.jsx("div", {
                                              className:
                                                "absolute inset-0 rounded-full bg-gold/20 animate-ping",
                                            }),
                                        ],
                                      }),
                                      e.jsx("span", {
                                        className: `text-xs font-medium transition-colors duration-300 ${i ? "text-gold" : "text-muted-foreground"}`,
                                        children:
                                          ($ = w[a]) == null
                                            ? void 0
                                            : $.label.split(" ")[0],
                                      }),
                                    ],
                                  },
                                  a,
                                );
                              }),
                            }),
                          ],
                        }),
                      }),
                  ],
                }),
              }),
              e.jsxs("div", {
                className: "grid md:grid-cols-2 gap-6",
                children: [
                  e.jsx(r.div, {
                    initial: { opacity: 0, x: -20 },
                    animate: { opacity: 1, x: 0 },
                    transition: { delay: 0.4 },
                    children: e.jsxs(x, {
                      className:
                        "relative overflow-hidden bg-gradient-to-br from-card/95 to-accent/5 border border-accent/30 shadow-lg hover:shadow-xl transition-all duration-300 backdrop-blur-sm",
                      children: [
                        e.jsx("div", {
                          className:
                            "absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-gold/5 to-transparent rounded-bl-2xl",
                        }),
                        e.jsx(p, {
                          className: "relative",
                          children: e.jsxs(u, {
                            className: "flex items-center text-xl font-bold",
                            children: [
                              e.jsx("div", {
                                className:
                                  "p-2 bg-gradient-to-r from-gold/20 to-gold/10 rounded-lg ml-3",
                                children: e.jsx(K, {
                                  className: "h-6 w-6 text-gold",
                                }),
                              }),
                              e.jsx("span", {
                                className:
                                  "bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent",
                                children: "تفاصيل الطلب",
                              }),
                            ],
                          }),
                        }),
                        e.jsxs(g, {
                          className: "space-y-5",
                          children: [
                            e.jsxs("div", {
                              className: "space-y-4",
                              children: [
                                e.jsxs(r.div, {
                                  initial: { opacity: 0, x: -10 },
                                  animate: { opacity: 1, x: 0 },
                                  transition: { delay: 0.5 },
                                  className:
                                    "flex items-center p-3 bg-gradient-to-r from-muted/30 to-transparent rounded-lg border border-border/50",
                                  children: [
                                    e.jsx("div", {
                                      className:
                                        "w-2 h-2 bg-gold rounded-full ml-3",
                                    }),
                                    e.jsx("span", {
                                      className:
                                        "font-semibold text-foreground ml-2",
                                      children: "العميل:",
                                    }),
                                    e.jsx("span", {
                                      className:
                                        "text-muted-foreground font-medium",
                                      children: t.customer_name,
                                    }),
                                  ],
                                }),
                                e.jsxs(r.div, {
                                  initial: { opacity: 0, x: -10 },
                                  animate: { opacity: 1, x: 0 },
                                  transition: { delay: 0.6 },
                                  className:
                                    "flex items-center p-3 bg-gradient-to-r from-muted/30 to-transparent rounded-lg border border-border/50",
                                  children: [
                                    e.jsx(Q, {
                                      className: "h-5 w-5 text-gold ml-3",
                                    }),
                                    e.jsx("span", {
                                      className:
                                        "text-muted-foreground font-medium",
                                      children: t.contact_value,
                                    }),
                                  ],
                                }),
                                e.jsxs(r.div, {
                                  initial: { opacity: 0, x: -10 },
                                  animate: { opacity: 1, x: 0 },
                                  transition: { delay: 0.7 },
                                  className:
                                    "flex items-start p-3 bg-gradient-to-r from-muted/30 to-transparent rounded-lg border border-border/50",
                                  children: [
                                    e.jsx(U, {
                                      className:
                                        "h-5 w-5 text-gold ml-3 mt-0.5 flex-shrink-0",
                                    }),
                                    e.jsx("span", {
                                      className:
                                        "text-muted-foreground font-medium leading-relaxed",
                                      children: t.custom_address,
                                    }),
                                  ],
                                }),
                                e.jsxs(r.div, {
                                  initial: { opacity: 0, x: -10 },
                                  animate: { opacity: 1, x: 0 },
                                  transition: { delay: 0.8 },
                                  className:
                                    "flex items-center p-3 bg-gradient-to-r from-muted/30 to-transparent rounded-lg border border-border/50",
                                  children: [
                                    e.jsx(E, {
                                      className: "h-5 w-5 text-gold ml-3",
                                    }),
                                    e.jsx("span", {
                                      className:
                                        "text-muted-foreground font-medium",
                                      children:
                                        t.payment_method === "cash"
                                          ? "نقداً"
                                          : "بطاقة ائتمان",
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            t.notes &&
                              e.jsxs(r.div, {
                                initial: { opacity: 0, y: 10 },
                                animate: { opacity: 1, y: 0 },
                                transition: { delay: 0.9 },
                                children: [
                                  e.jsx(A, {
                                    className:
                                      "my-4 bg-gradient-to-r from-transparent via-border to-transparent",
                                  }),
                                  e.jsxs("div", {
                                    className:
                                      "p-4 bg-gradient-to-r from-accent/10 to-transparent rounded-lg border border-accent/20",
                                    children: [
                                      e.jsxs("p", {
                                        className:
                                          "font-semibold text-foreground mb-2 flex items-center",
                                        children: [
                                          e.jsx("div", {
                                            className:
                                              "w-2 h-2 bg-gold rounded-full ml-2",
                                          }),
                                          "ملاحظات:",
                                        ],
                                      }),
                                      e.jsx("p", {
                                        className:
                                          "text-muted-foreground leading-relaxed font-medium",
                                        children: t.notes,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                          ],
                        }),
                      ],
                    }),
                  }),
                  e.jsx(r.div, {
                    initial: { opacity: 0, x: 20 },
                    animate: { opacity: 1, x: 0 },
                    transition: { delay: 0.5 },
                    children: e.jsxs(x, {
                      className:
                        "relative overflow-hidden bg-gradient-to-br from-card to-gold/5 border-2 border-gold/20 shadow-xl hover:shadow-2xl transition-all duration-300",
                      children: [
                        e.jsx("div", {
                          className:
                            "absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-gold/10 to-transparent rounded-br-3xl",
                        }),
                        e.jsx(p, {
                          className: "relative",
                          children: e.jsxs(u, {
                            className: "text-xl font-bold flex items-center",
                            children: [
                              e.jsx("div", {
                                className:
                                  "p-2 bg-gradient-to-r from-gold/20 to-gold/10 rounded-lg ml-3",
                                children: e.jsx(E, {
                                  className: "h-6 w-6 text-gold",
                                }),
                              }),
                              e.jsx("span", {
                                className:
                                  "bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent",
                                children: "ملخص الطلب",
                              }),
                            ],
                          }),
                        }),
                        e.jsxs(g, {
                          className: "space-y-4",
                          children: [
                            e.jsxs(r.div, {
                              initial: { opacity: 0, y: 5 },
                              animate: { opacity: 1, y: 0 },
                              transition: { delay: 0.6 },
                              className:
                                "flex justify-between items-center p-3 bg-gradient-to-r from-muted/20 to-transparent rounded-lg border border-border/30",
                              children: [
                                e.jsx("span", {
                                  className:
                                    "font-medium text-muted-foreground",
                                  children: "المجموع الفرعي:",
                                }),
                                e.jsx("span", {
                                  className: "font-bold text-foreground",
                                  children: d(t.subtotal),
                                }),
                              ],
                            }),
                            t.coupon_discount > 0 &&
                              e.jsxs(r.div, {
                                initial: { opacity: 0, y: 5 },
                                animate: { opacity: 1, y: 0 },
                                transition: { delay: 0.7 },
                                className:
                                  "flex justify-between items-center p-3 bg-gradient-to-r from-green-500/10 to-transparent rounded-lg border border-green-500/20",
                                children: [
                                  e.jsx("span", {
                                    className:
                                      "font-medium text-green-600 dark:text-green-400",
                                    children: "خصم الكوبون:",
                                  }),
                                  e.jsxs("span", {
                                    className:
                                      "font-bold text-green-600 dark:text-green-400",
                                    children: ["-", d(t.coupon_discount)],
                                  }),
                                ],
                              }),
                            e.jsxs(r.div, {
                              initial: { opacity: 0, y: 5 },
                              animate: { opacity: 1, y: 0 },
                              transition: { delay: 0.8 },
                              className:
                                "flex justify-between items-center p-3 bg-gradient-to-r from-muted/20 to-transparent rounded-lg border border-border/30",
                              children: [
                                e.jsx("span", {
                                  className:
                                    "font-medium text-muted-foreground",
                                  children: "رسوم التوصيل:",
                                }),
                                e.jsx("span", {
                                  className: "font-bold text-foreground",
                                  children: d(t.delivery_fee),
                                }),
                              ],
                            }),
                            e.jsx(A, {
                              className:
                                "my-4 bg-gradient-to-r from-transparent via-border to-transparent h-px",
                            }),
                            e.jsxs(r.div, {
                              initial: { opacity: 0, scale: 0.95 },
                              animate: { opacity: 1, scale: 1 },
                              transition: { delay: 0.9 },
                              className:
                                "flex justify-between items-center p-4 bg-gradient-to-r from-gold/10 via-gold/5 to-transparent rounded-xl border-2 border-gold/30 shadow-lg",
                              children: [
                                e.jsx("span", {
                                  className:
                                    "font-bold text-xl text-foreground",
                                  children: "المجموع الكلي:",
                                }),
                                e.jsx("span", {
                                  className:
                                    "font-bold text-2xl bg-gradient-to-r from-gold to-gold-dark bg-clip-text text-transparent",
                                  children: d(t.total_amount),
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  }),
                ],
              }),
              t.items &&
                t.items.length > 0 &&
                e.jsx(r.div, {
                  initial: { opacity: 0, y: 20 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: 0.6 },
                  className: "mt-6",
                  children: e.jsxs(x, {
                    children: [
                      e.jsx(p, {
                        children: e.jsx(u, { children: "عناصر الطلب" }),
                      }),
                      e.jsx(g, {
                        children: e.jsx("div", {
                          className: "space-y-3",
                          children: t.items.map((a, s) =>
                            e.jsxs(
                              "div",
                              {
                                className:
                                  "flex justify-between items-center p-3 bg-muted/50 rounded-lg",
                                children: [
                                  e.jsxs("div", {
                                    children: [
                                      e.jsx("p", {
                                        className: "font-medium",
                                        children: a.name,
                                      }),
                                      e.jsxs("p", {
                                        className:
                                          "text-sm text-muted-foreground",
                                        children: [
                                          a.quantity,
                                          " × ",
                                          d(a.unit_price),
                                        ],
                                      }),
                                    ],
                                  }),
                                  e.jsx("span", {
                                    className: "font-bold",
                                    children: d(a.total_price),
                                  }),
                                ],
                              },
                              s,
                            ),
                          ),
                        }),
                      }),
                    ],
                  }),
                }),
              e.jsx(r.div, {
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.7 },
                className: "mt-6",
                children: e.jsxs(x, {
                  children: [
                    e.jsx(p, {
                      children: e.jsx(u, { children: "تاريخ الطلب" }),
                    }),
                    e.jsx(g, {
                      children: e.jsxs("div", {
                        className: "space-y-2",
                        children: [
                          e.jsxs("div", {
                            className: "flex justify-between text-sm",
                            children: [
                              e.jsx("span", { children: "تاريخ الإنشاء:" }),
                              e.jsx("span", { children: S(t.created_at) }),
                            ],
                          }),
                          e.jsxs("div", {
                            className: "flex justify-between text-sm",
                            children: [
                              e.jsx("span", { children: "آخر تحديث:" }),
                              e.jsx("span", { children: S(t.updated_at) }),
                            ],
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
              }),
              e.jsx(r.div, {
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.8 },
                className: "mt-8 text-center",
                children: e.jsxs(m, {
                  onClick: () => o("/"),
                  className:
                    "bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90",
                  children: [
                    e.jsx(V, { className: "h-4 w-4 ml-2" }),
                    "العودة للرئيسية",
                  ],
                }),
              }),
            ],
          }),
        }),
        e.jsx(y, {}),
      ],
    });
  };
export { Se as default };
