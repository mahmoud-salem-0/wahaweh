import { r as d, j as e } from "./react.js";
import { u as z } from "./comp-Navbar.js";
import {
  B as c,
  C as A,
  a as B,
  b as O,
  e as $,
  h as F,
} from "./comp-ui.js";
import { a as I } from "./react-router-D.js";
import { A as k, m as h } from "./framer-motion.js";
import {
  i as _,
  f as v,
  X as T,
  j as E,
  C as S,
  k as N,
  E as D,
  B as G,
} from "./lucide-react.js";
const P = {
    pending: { label: "في انتظار التأكيد", color: "bg-yellow-500", icon: S },
    confirmed: { label: "مؤكد", color: "bg-blue-500", icon: N },
    preparing: { label: "جاري التحضير", color: "bg-orange-500", icon: E },
    ready: {
      label: "جاهز للتوصيل",
      color: "bg-purple-500",
      icon: G,
      description: "طلبك جاهز وفي طريقة ليك",
    },
    delivered: { label: "تم التوصيل", color: "bg-green-500", icon: N },
    cancelled: { label: "ملغي", color: "bg-red-500", icon: T },
  },
  Z = () => {
    const [s, i] = d.useState(!1),
      [a, m] = d.useState("current"),
      [n, b] = d.useState([]),
      [x, r] = d.useState(!1),
      [u, y] = d.useState(!1),
      { isAuthenticated: o } = z(),
      g = I(),
      w = async () => {
        if (o)
          try {
            r(!0);
            const t = localStorage.getItem("auth_token");
            if (!t) return;
            const j = await (
              await fetch("/api.php?action=get_orders", {
                method: "GET",
                headers: {
                  Accept: "application/json",
                  Authorization: `Bearer ${t}`,
                },
              })
            ).json();
            j.success && j.data && b(j.data);
          } catch (t) {
            console.error("Error fetching orders:", t);
          } finally {
            r(!1);
          }
      };
    (d.useEffect(() => {
      o && w();
    }, [o]),
      d.useEffect(() => {
        s && w();
      }, [s]),
      d.useEffect(() => {
        if (o && n.length > 0) {
          const t = setTimeout(() => {
            y(!0);
            const l = setTimeout(() => {
              y(!1);
            }, 7e3);
            return () => clearTimeout(l);
          }, 3e3);
          return () => clearTimeout(t);
        }
      }, [o, n.length]));
    const f = n.filter(
        (t) => t.status !== "delivered" && t.status !== "cancelled",
      ),
      p = n.filter((t) => t.status === "delivered" || t.status === "cancelled");
    return e.jsxs(e.Fragment, {
      children: [
        e.jsx(k, {
          children:
            u &&
            e.jsx(h.div, {
              className: "fixed right-20 bottom-32 z-40 max-w-xs",
              initial: { opacity: 0, x: 20 },
              animate: { opacity: 1, x: 0 },
              exit: { opacity: 0, x: 20 },
              transition: { duration: 0.3 },
              children: e.jsx("div", {
                className: "relative",
                children: e.jsxs("div", {
                  className:
                    "bg-gradient-to-r from-gold/90 to-gold-dark/90 text-white p-3 rounded-lg shadow-lg backdrop-blur-sm border border-gold/30",
                  children: [
                    e.jsx("p", {
                      className: "text-sm font-medium",
                      children: "يمكنك عرض طلباتك القديمة والحالية من هنا",
                    }),
                    e.jsx("div", {
                      className:
                        "absolute left-0 top-1/2 transform translate-x-full -translate-y-1/2",
                      children: e.jsx("div", {
                        className:
                          "w-0 h-0 border-t-8 border-b-8 border-l-8 border-transparent border-l-gold/90",
                      }),
                    }),
                  ],
                }),
              }),
            }),
        }),
        e.jsx(h.div, {
          className: "fixed right-4 bottom-24 z-50",
          initial: { opacity: 0, x: 50 },
          animate: { opacity: 1, x: 0 },
          transition: { duration: 0.3 },
          children: e.jsxs(c, {
            onClick: () => i(!s),
            className:
              "w-16 h-16 rounded-full transition-all duration-300 group relative overflow-hidden",
            style: {
              background: "rgba(255, 255, 255, 0.1)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              boxShadow:
                "0 8px 32px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.3)",
            },
            children: [
              e.jsx("div", {
                className:
                  "absolute inset-0 bg-gradient-to-br from-gold/20 to-gold-dark/20 opacity-50 group-hover:opacity-70 transition-opacity duration-300",
              }),
              e.jsx(_, {
                className:
                  "h-7 w-7 text-gold relative z-10 group-hover:scale-110 transition-transform duration-200",
              }),
            ],
          }),
        }),
        e.jsx(k, {
          children:
            s &&
            e.jsx(h.div, {
              className: "fixed right-4 bottom-44 z-50 w-80",
              initial: { opacity: 0, y: 20, scale: 0.9 },
              animate: { opacity: 1, y: 0, scale: 1 },
              exit: { opacity: 0, y: 20, scale: 0.9 },
              transition: { duration: 0.3 },
              children: e.jsxs(A, {
                className:
                  "bg-gradient-to-br from-card/95 to-accent/5 border border-accent/30 shadow-2xl backdrop-blur-lg flex flex-col",
                style: { height: "400px" },
                children: [
                  e.jsxs(B, {
                    className: "p-4 border-b border-border/50 flex-shrink-0",
                    children: [
                      e.jsxs("div", {
                        className: "flex items-center justify-between",
                        children: [
                          e.jsxs(O, {
                            className: "flex items-center text-lg",
                            children: [
                              e.jsx(v, { className: "h-5 w-5 text-gold ml-2" }),
                              "طلباتي",
                            ],
                          }),
                          e.jsx(c, {
                            variant: "ghost",
                            size: "sm",
                            onClick: () => i(!1),
                            className:
                              "h-6 w-6 p-0 hover:bg-destructive/10 hover:text-destructive rounded-full",
                            children: e.jsx(T, { className: "h-3 w-3" }),
                          }),
                        ],
                      }),
                      o
                        ? e.jsxs("div", {
                            className: "flex mt-3 bg-muted/30 rounded-lg p-1",
                            children: [
                              e.jsxs("button", {
                                onClick: () => m("current"),
                                className: `flex-1 text-xs py-2 px-3 rounded-md transition-all ${a === "current" ? "bg-gold text-gold-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
                                children: ["طلبي الحالي (", f.length, ")"],
                              }),
                              e.jsxs("button", {
                                onClick: () => m("past"),
                                className: `flex-1 text-xs py-2 px-3 rounded-md transition-all ${a === "past" ? "bg-gold text-gold-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
                                children: ["طلباتي القديمة (", p.length, ")"],
                              }),
                            ],
                          })
                        : e.jsx("div", {
                            className: "mt-3 text-center p-4",
                            children: e.jsx("p", {
                              className: "text-sm text-muted-foreground mb-3",
                              children: "يجب تسجيل الدخول لرؤية طلباتك",
                            }),
                          }),
                    ],
                  }),
                  e.jsx($, {
                    className: `flex-1 overflow-y-auto p-0 ${o ? "" : "relative"}`,
                    children: o
                      ? x
                        ? e.jsx("div", {
                            className: "flex items-center justify-center p-8",
                            children: e.jsx("div", {
                              className:
                                "animate-spin rounded-full h-6 w-6 border-b-2 border-gold",
                            }),
                          })
                        : e.jsxs("div", {
                            className: "p-4",
                            children: [
                              a === "current" &&
                                e.jsx("div", {
                                  className: "space-y-3",
                                  children:
                                    f.length > 0
                                      ? f.map((t) =>
                                          e.jsx(
                                            C,
                                            {
                                              order: t,
                                              onView: (l) =>
                                                g(`/order-tracking/${l}`),
                                            },
                                            t.id,
                                          ),
                                        )
                                      : e.jsxs("div", {
                                          className: "text-center py-6",
                                          children: [
                                            e.jsx(S, {
                                              className:
                                                "h-12 w-12 text-muted-foreground mx-auto mb-2 opacity-50",
                                            }),
                                            e.jsx("p", {
                                              className:
                                                "text-muted-foreground text-sm",
                                              children: "لا توجد طلبات حالية",
                                            }),
                                          ],
                                        }),
                                }),
                              a === "past" &&
                                e.jsx("div", {
                                  className: "space-y-3",
                                  children:
                                    p.length > 0
                                      ? p.map((t) =>
                                          e.jsx(
                                            C,
                                            {
                                              order: t,
                                              onView: (l) =>
                                                g(`/order-tracking/${l}`),
                                            },
                                            t.id,
                                          ),
                                        )
                                      : e.jsxs("div", {
                                          className: "text-center py-6",
                                          children: [
                                            e.jsx(N, {
                                              className:
                                                "h-12 w-12 text-muted-foreground mx-auto mb-2 opacity-50",
                                            }),
                                            e.jsx("p", {
                                              className:
                                                "text-muted-foreground text-sm",
                                              children: "لا توجد طلبات سابقة",
                                            }),
                                          ],
                                        }),
                                }),
                              n.length === 0 &&
                                !x &&
                                e.jsxs("div", {
                                  className: "text-center py-8",
                                  children: [
                                    e.jsx(v, {
                                      className:
                                        "h-12 w-12 text-muted-foreground mx-auto mb-3 opacity-50",
                                    }),
                                    e.jsx("p", {
                                      className:
                                        "text-muted-foreground text-sm mb-3",
                                      children: "لا توجد طلبات حتى الآن",
                                    }),
                                    e.jsx(c, {
                                      onClick: () => {
                                        (i(!1), g("/order"));
                                      },
                                      size: "sm",
                                      className: "bg-gold hover:bg-gold-dark",
                                      children: "اطلب الآن",
                                    }),
                                  ],
                                }),
                            ],
                          })
                      : e.jsxs("div", {
                          className: "relative h-full",
                          children: [
                            e.jsx("div", {
                              className:
                                "absolute inset-0 bg-background/80 backdrop-blur-sm z-10 flex items-center justify-center",
                              children: e.jsxs("div", {
                                className: "text-center p-6",
                                children: [
                                  e.jsx(v, {
                                    className:
                                      "h-16 w-16 text-muted-foreground/30 mx-auto mb-4",
                                  }),
                                  e.jsx("h3", {
                                    className:
                                      "text-lg font-semibold mb-2 text-foreground",
                                    children: "طلباتك هنا",
                                  }),
                                  e.jsx("p", {
                                    className:
                                      "text-sm text-muted-foreground mb-4 leading-relaxed",
                                    children:
                                      "سجل دخولك لرؤية طلباتك القديمة والحالية",
                                  }),
                                  e.jsx(c, {
                                    onClick: () => {
                                      (i(!1), g("/auth"));
                                    },
                                    className:
                                      "bg-gold hover:bg-gold-dark text-gold-foreground px-6 py-2",
                                    children: "تسجيل الدخول",
                                  }),
                                ],
                              }),
                            }),
                            e.jsx("div", {
                              className: "opacity-30 p-4",
                              children: e.jsx("div", {
                                className: "space-y-3",
                                children: [...Array(3)].map((t, l) =>
                                  e.jsxs(
                                    "div",
                                    {
                                      className:
                                        "p-3 bg-gradient-to-r from-card/50 to-accent/5 rounded-lg border border-border/30",
                                      children: [
                                        e.jsxs("div", {
                                          className:
                                            "flex items-center justify-between mb-2",
                                          children: [
                                            e.jsxs("div", {
                                              className:
                                                "flex items-center space-x-2 space-x-reverse",
                                              children: [
                                                e.jsx("div", {
                                                  className:
                                                    "p-1.5 rounded-full bg-gold/20 text-white",
                                                  children: e.jsx(E, {
                                                    className: "h-3 w-3",
                                                  }),
                                                }),
                                                e.jsxs("div", {
                                                  children: [
                                                    e.jsx("div", {
                                                      className:
                                                        "h-3 bg-muted-foreground/20 rounded w-16 mb-1",
                                                    }),
                                                    e.jsx("div", {
                                                      className:
                                                        "h-2 bg-muted-foreground/20 rounded w-12",
                                                    }),
                                                  ],
                                                }),
                                              ],
                                            }),
                                            e.jsx("div", {
                                              className:
                                                "h-4 bg-muted-foreground/20 rounded w-16",
                                            }),
                                          ],
                                        }),
                                        e.jsxs("div", {
                                          className: "space-y-1 mb-2",
                                          children: [
                                            e.jsx("div", {
                                              className:
                                                "h-2 bg-muted-foreground/20 rounded w-full",
                                            }),
                                            e.jsx("div", {
                                              className:
                                                "h-3 bg-muted-foreground/20 rounded w-20",
                                            }),
                                          ],
                                        }),
                                        e.jsx("div", {
                                          className:
                                            "h-6 bg-muted-foreground/20 rounded w-full",
                                        }),
                                      ],
                                    },
                                    l,
                                  ),
                                ),
                              }),
                            }),
                          ],
                        }),
                  }),
                ],
              }),
            }),
        }),
      ],
    });
  },
  C = ({ order: s, onView: i }) => {
    const a = P[s.status],
      m = a.icon,
      n = (r) =>
        new Intl.NumberFormat("ar-EG", {
          style: "currency",
          currency: "EGP",
          minimumFractionDigits: 0,
        }).format(r),
      b = (r) =>
        new Intl.DateTimeFormat("ar-EG", {
          day: "numeric",
          month: "short",
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Africa/Cairo",
        }).format(new Date(r)),
      x = (r) =>
        !r || r.length === 0
          ? "لا توجد أصناف"
          : r.map((u) => `${u.name} (${u.quantity})`).join(", ");
    return e.jsxs(h.div, {
      className:
        "p-3 bg-gradient-to-r from-card/50 to-accent/5 rounded-lg border border-border/30 hover:border-gold/30 transition-all duration-300 hover:shadow-sm",
      whileHover: { scale: 1.02 },
      transition: { duration: 0.2 },
      children: [
        e.jsxs("div", {
          className: "flex items-center justify-between mb-2",
          children: [
            e.jsxs("div", {
              className: "flex items-center space-x-2 space-x-reverse",
              children: [
                e.jsx("div", {
                  className: `p-1.5 rounded-full ${a.color} text-white`,
                  children: e.jsx(m, { className: "h-3 w-3" }),
                }),
                e.jsxs("div", {
                  children: [
                    e.jsxs("p", {
                      className: "font-bold text-xs",
                      children: ["#", s.order_number],
                    }),
                    e.jsx("p", {
                      className: "text-xs text-muted-foreground",
                      children: b(s.created_at),
                    }),
                  ],
                }),
              ],
            }),
            e.jsx(F, {
              variant: "secondary",
              className: "text-xs bg-gradient-to-r from-accent/50 to-accent/30",
              children: a.label,
            }),
          ],
        }),
        e.jsxs("div", {
          className: "space-y-1 mb-2",
          children: [
            e.jsxs("p", {
              className: "text-xs text-muted-foreground line-clamp-1",
              children: [
                e.jsx("strong", { children: "الأصناف:" }),
                " ",
                x(s.items),
              ],
            }),
            e.jsx("p", {
              className: "text-sm font-bold text-gold",
              children: n(s.total_amount),
            }),
          ],
        }),
        e.jsxs(c, {
          onClick: () => i(s.id),
          size: "sm",
          className:
            "w-full h-7 text-xs bg-gold/10 hover:bg-gold hover:text-gold-foreground text-gold border border-gold/30 transition-all duration-200",
          children: [e.jsx(D, { className: "h-3 w-3 ml-1" }), "عرض"],
        }),
      ],
    });
  };
export { Z as O };
