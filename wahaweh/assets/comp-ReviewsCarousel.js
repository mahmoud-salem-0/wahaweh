import { j as e } from "./react.js";
import { L as s } from "./react-router-dom.js";
import { B as t } from "./comp-ui.js";
import { e as r } from "./lucide-react.js";
const i = () =>
  e.jsxs("div", {
    className: "relative max-w-4xl mx-auto",
    children: [
      e.jsxs("div", {
        className: "text-center mb-6",
        children: [
          e.jsx("h3", {
            className: "text-xl md:text-2xl font-bold mb-2",
            children: "آراء عملائنا",
          }),
          e.jsx("p", {
            className: "text-muted-foreground text-sm",
            children: "ماذا يقول عملاؤنا عن تجربتهم معنا",
          }),
        ],
      }),
      e.jsx("div", {
        className: "text-center mt-4",
        children: e.jsx(s, {
          to: "/reviews",
          children: e.jsxs(t, {
            size: "sm",
            variant: "outline",
            className: "border-gold text-gold hover:bg-gold/10",
            children: [
              "عرض كل الآراء",
              e.jsx(r, { className: "mr-1 h-3 w-3" }),
            ],
          }),
        }),
      }),
    ],
  });
export { i as R };
