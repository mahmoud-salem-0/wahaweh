import { j as e } from "./react.js";
import { C as o, e as d, h as n } from "./comp-ui.js";
import { S as i } from "./comp-StarRating.js";
import { U as l, Q as m, C as c } from "./lucide-react.js";
const p = ({ review: a, variant: r = "default" }) => {
  const t = (s) =>
    new Date(s).toLocaleDateString("ar-EG", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "Africa/Cairo",
    });
  return e.jsxs(o, {
    className: `
      group relative overflow-hidden transition-all duration-500 hover:shadow-2xl
      ${r === "carousel" ? "border-0 bg-gradient-to-br from-background/95 to-muted/50" : "hover:shadow-gold/20"}
      backdrop-blur-sm hover:-translate-y-1
    `,
    children: [
      e.jsx("div", {
        className:
          "absolute inset-0 bg-gradient-to-br from-gold/5 via-transparent to-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500",
      }),
      e.jsx(d, {
        className: "relative p-6",
        children: e.jsxs("div", {
          className: "space-y-5",
          children: [
            e.jsxs("div", {
              className: "flex items-start gap-4",
              children: [
                e.jsxs("div", {
                  className: "relative",
                  children: [
                    e.jsx("div", {
                      className:
                        "w-12 h-12 bg-gradient-to-br from-gold to-gold-dark rounded-full flex items-center justify-center shadow-lg",
                      children: e.jsx(l, {
                        className: "h-6 w-6 text-background",
                      }),
                    }),
                    e.jsx("div", {
                      className:
                        "absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full border-2 border-background shadow-sm",
                    }),
                  ],
                }),
                e.jsxs("div", {
                  className: "flex-1 min-w-0",
                  children: [
                    e.jsx("h4", {
                      className:
                        "font-bold text-lg text-foreground mb-1 truncate",
                      children: a.name,
                    }),
                    e.jsxs("div", {
                      className: "flex items-center justify-between",
                      children: [
                        e.jsx(i, {
                          rating: a.rating,
                          readonly: !0,
                          size: "sm",
                        }),
                        e.jsx("span", {
                          className:
                            "text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full",
                          children: t(a.created_at),
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            e.jsxs("div", {
              className:
                "relative bg-gradient-to-r from-muted/30 to-transparent p-4 rounded-lg border-r-4 border-gold",
              children: [
                e.jsx(m, {
                  className: "absolute top-2 right-2 h-4 w-4 text-gold/40",
                }),
                e.jsx("p", {
                  className:
                    "text-foreground/90 leading-relaxed text-sm md:text-base font-medium italic pr-6",
                  children: a.comment,
                }),
              ],
            }),
            a.status === "pending" &&
              e.jsx("div", {
                className: "flex justify-end",
                children: e.jsxs(n, {
                  variant: "secondary",
                  className:
                    "bg-gradient-to-r from-orange-100 to-amber-100 text-orange-800 border border-orange-200 shadow-sm",
                  children: [
                    e.jsx(c, { className: "w-3 h-3 mr-1" }),
                    "تحت المراجعة",
                  ],
                }),
              }),
          ],
        }),
      }),
      e.jsx("div", {
        className:
          "h-1 bg-gradient-to-r from-transparent via-gold to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500",
      }),
    ],
  });
};
export { p as R };
