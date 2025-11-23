import { r as o, j as e } from "./react.js";
import {
  C as i,
  a as c,
  b as x,
  c as h,
  d as u,
  B as r,
  e as N,
} from "./comp-ui.js";
import { L as p } from "./comp-LazyImage.js";
import {
  S as m,
  P as w,
  a as y,
  T as C,
  C as k,
  M,
  b as P,
} from "./lucide-react.js";
const S = ({ item: s, onAddToCart: d, compact: g = !1 }) => {
    const [a, n] = o.useState(1),
      [D, l] = o.useState(!1);
    o.useState(!1);
    const f = () => {
        (d(s, a), n(1));
      },
      b = () => {
        a > 1 && n(a - 1);
      },
      j = () => {
        n(a + 1);
      },
      t = s.originalPrice && s.originalPrice > s.price,
      v = t
        ? Math.round(((s.originalPrice - s.price) / s.originalPrice) * 100)
        : 0;
    return g
      ? e.jsxs(i, {
          className:
            "overflow-hidden border border-border/50 h-full flex flex-col justify-between shadow-sm hover:shadow-lg transition-all duration-300 bg-card/50 backdrop-blur-sm",
          onMouseEnter: () => l(!0),
          onMouseLeave: () => l(!1),
          children: [
            e.jsx("div", {
              className: "aspect-[3/2] overflow-hidden relative",
              children: e.jsx(p, {
                src: s.image_url || "/placeholder.svg",
                alt: s.name,
                className: "w-full h-full",
                placeholder: "جارِ التحميل...",
              }),
            }),
            e.jsxs(c, {
              className: "text-right p-3",
              children: [
                e.jsxs("div", {
                  className: "flex justify-between items-start",
                  children: [
                    e.jsxs("div", {
                      className: "flex flex-col items-end",
                      children: [
                        e.jsxs("span", {
                          className: "font-bold text-gold text-sm",
                          children: [s.price, " ج.م"],
                        }),
                        t &&
                          e.jsxs("span", {
                            className:
                              "text-xs text-muted-foreground line-through opacity-70 font-medium",
                            style: {
                              color: "#6b7280",
                              textDecoration: "line-through",
                            },
                            children: [s.originalPrice, " ج.م"],
                          }),
                      ],
                    }),
                    e.jsx(x, { className: "text-sm", children: s.name }),
                  ],
                }),
                e.jsx(h, {
                  className: "text-muted-foreground text-xs line-clamp-2",
                  children: s.description,
                }),
              ],
            }),
            e.jsx(u, {
              className: "p-3",
              children: e.jsxs(r, {
                className:
                  "w-full bg-gold hover:bg-gold-dark text-gold-foreground text-xs h-8",
                onClick: () => d(s, 1),
                children: [
                  e.jsx(m, { className: "h-3 w-3 mr-1" }),
                  e.jsx("span", { children: "أضف إلى السلة" }),
                ],
              }),
            }),
          ],
        })
      : e.jsxs(i, {
          className:
            "overflow-hidden border border-border/50 h-full flex flex-col justify-between shadow-lg hover:shadow-xl transition-all duration-300 relative group bg-card/70 backdrop-blur-sm",
          onMouseEnter: () => l(!0),
          onMouseLeave: () => l(!1),
          children: [
            e.jsxs("div", {
              className: "aspect-[4/3] overflow-hidden relative",
              children: [
                e.jsx(p, {
                  src: s.image_url || "/placeholder.svg",
                  alt: s.name,
                  className: "w-full h-full",
                  placeholder: "جارِ التحميل...",
                }),
                e.jsx("div", {
                  className:
                    "absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                }),
                e.jsxs("div", {
                  className: "absolute top-3 right-3 flex flex-col gap-1",
                  children: [
                    e.jsxs("div", {
                      className:
                        "bg-gradient-to-r from-gold to-gold-dark text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg backdrop-blur-sm border border-white/20",
                      children: [s.price, " ج.م"],
                    }),
                    t &&
                      e.jsxs("div", {
                        className:
                          "bg-red-500/90 text-white px-2 py-0.5 rounded-full text-xs font-bold flex items-center gap-1",
                        children: [
                          e.jsx(w, { className: "h-3 w-3" }),
                          "وفر ",
                          v,
                          "%",
                        ],
                      }),
                    s.freeDelivery &&
                      e.jsx("div", {
                        className:
                          "bg-green-500/90 text-white px-2 py-0.5 rounded-full text-xs font-bold",
                        children: "توصيل مجاني",
                      }),
                  ],
                }),
                s.rating &&
                  e.jsxs("div", {
                    className:
                      "absolute top-3 left-3 bg-background/90 backdrop-blur-sm text-foreground px-2 py-1 rounded-full text-xs font-medium shadow-md flex items-center gap-1",
                    children: [
                      e.jsx(y, {
                        className: "h-3 w-3 text-yellow-500 fill-yellow-500",
                      }),
                      s.rating,
                    ],
                  }),
                s.popularity &&
                  s.popularity > 85 &&
                  e.jsxs("div", {
                    className:
                      "absolute bottom-3 right-3 bg-green-500/90 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300",
                    children: [
                      e.jsx(C, { className: "h-3 w-3" }),
                      "الأكثر طلباً",
                    ],
                  }),
              ],
            }),
            e.jsxs(c, {
              className: "text-right p-4 pb-2",
              children: [
                e.jsx("div", {
                  className: "flex justify-between items-start mb-2",
                  children: e.jsx(x, {
                    className:
                      "text-lg group-hover:text-gold transition-colors duration-300 font-bold",
                    children: s.name,
                  }),
                }),
                e.jsx(h, {
                  className:
                    "text-muted-foreground text-sm mt-2 line-clamp-3 leading-relaxed",
                  children: s.description,
                }),
              ],
            }),
            e.jsxs(N, {
              className: "p-4 pt-0 pb-2",
              children: [
                e.jsxs("div", {
                  className:
                    "flex justify-between items-center mb-4 text-xs text-muted-foreground",
                  children: [
                    s.preparationTime &&
                      e.jsxs("div", {
                        className: "flex items-center gap-1",
                        children: [
                          e.jsx(k, { className: "h-3 w-3" }),
                          s.preparationTime,
                        ],
                      }),
                    e.jsx("div", {
                      className:
                        "bg-muted/50 text-muted-foreground px-2 py-1 rounded-full text-xs",
                      children: s.category,
                    }),
                  ],
                }),
                e.jsx("div", {
                  className: "flex justify-center mb-4",
                  children: e.jsxs("div", {
                    className:
                      "flex items-center bg-muted/50 rounded-full p-1 gap-1",
                    children: [
                      e.jsx(r, {
                        variant: "ghost",
                        size: "sm",
                        className:
                          "rounded-full h-8 w-8 p-0 hover:bg-gold/20 hover:text-gold transition-colors",
                        onClick: b,
                        disabled: a <= 1,
                        children: e.jsx(M, { className: "h-3 w-3" }),
                      }),
                      e.jsx("span", {
                        className:
                          "px-4 text-base font-semibold min-w-[2rem] text-center",
                        children: a,
                      }),
                      e.jsx(r, {
                        variant: "ghost",
                        size: "sm",
                        className:
                          "rounded-full h-8 w-8 p-0 hover:bg-gold/20 hover:text-gold transition-colors",
                        onClick: j,
                        children: e.jsx(P, { className: "h-3 w-3" }),
                      }),
                    ],
                  }),
                }),
              ],
            }),
            e.jsx(u, {
              className: "p-4 pt-0",
              children: e.jsxs("div", {
                className: "w-full space-y-3",
                children: [
                  e.jsx("div", {
                    className: "text-center",
                    children: t
                      ? e.jsxs("div", {
                          className: "flex items-center justify-center gap-2",
                          children: [
                            e.jsxs("span", {
                              className: "text-lg font-bold text-gold",
                              children: [s.price * a, " ج.م"],
                            }),
                            e.jsxs("span", {
                              className:
                                "text-sm font-medium line-through opacity-70",
                              style: {
                                color: "#6b7280",
                                textDecoration: "line-through",
                              },
                              children: [s.originalPrice * a, " ج.م"],
                            }),
                          ],
                        })
                      : e.jsxs("span", {
                          className: "text-xl font-bold text-gold",
                          children: [s.price * a, " ج.م"],
                        }),
                  }),
                  e.jsxs(r, {
                    className:
                      "w-full bg-gradient-to-r from-gold to-gold-dark hover:from-gold-dark hover:to-gold text-white gap-2 text-sm py-3 font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-gold/25",
                    onClick: f,
                    children: [
                      e.jsx(m, { className: "h-4 w-4" }),
                      e.jsx("span", { children: "أضف إلى السلة" }),
                    ],
                  }),
                ],
              }),
            }),
          ],
        });
  },
  H = o.memo(S);
export { H as M };
