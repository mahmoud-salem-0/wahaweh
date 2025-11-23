import { r as h, j as s } from "./react.js";
import { a as m } from "./lucide-react.js";
const g = ({
  rating: a,
  onRatingChange: o,
  readonly: e = !1,
  size: n = "md",
  className: i = "",
}) => {
  const [l, r] = h.useState(0),
    c = { sm: "h-4 w-4", md: "h-6 w-6", lg: "h-8 w-8" },
    u = (t) => {
      !e && o && o(t);
    },
    f = (t) => {
      e || r(t);
    },
    x = () => {
      e || r(0);
    };
  return s.jsx("div", {
    className: `flex items-center gap-1 ${i}`,
    children: [1, 2, 3, 4, 5].map((t) => {
      const d = t <= (l || a);
      return s.jsx(
        "button",
        {
          type: "button",
          onClick: () => u(t),
          onMouseEnter: () => f(t),
          onMouseLeave: x,
          disabled: e,
          className: `transition-all duration-200 p-1 ${e ? "cursor-default" : "cursor-pointer hover:scale-110 focus:outline-none focus:ring-2 focus:ring-gold/50 rounded"}`,
          children: s.jsx(m, {
            className: `${c[n]} transition-colors duration-200 ${d ? "text-yellow-400 fill-yellow-400" : e ? "text-gray-300" : "text-gray-300 hover:text-yellow-200"}`,
          }),
        },
        t,
      );
    }),
  });
};
export { g as S };
