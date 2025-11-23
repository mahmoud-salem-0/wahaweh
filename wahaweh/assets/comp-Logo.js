import { j as a } from "./react.js";
import { L as r } from "./react-router-dom.js";
import { m as s } from "./framer-motion.js";
const c = ({
  className: i = "",
  size: t = "md",
  withText: l = !1,
  animated: e = !1,
}) => {
  const n = {
      sm: "h-8 w-8",
      md: "h-10 w-10",
      lg: "h-12 w-12",
      xl: "h-14 w-14",
      "2xl": "h-16 w-16",
      "3xl": "h-20 w-20",
      "4xl": "h-24 w-24",
    },
    o = { initial: {}, hover: { scale: 1.05, transition: { duration: 0.3 } } };
  return a.jsxs(r, {
    to: "/",
    className: `flex items-center ${i}`,
    children: [
      a.jsxs(s.div, {
        initial: "initial",
        whileHover: e ? "hover" : "initial",
        variants: o,
        className: "relative",
        children: [
          a.jsx(s.img, {
            src: "/img/9496065b-a680-4239-b2ef-903a0f9d3564.png",
            alt: "wahaweh",
            className: `${n[t]}`,
          }),
          e &&
            a.jsx(s.div, {
              className: "absolute inset-0",
              animate: { opacity: [1, 0.6, 1] },
              transition: { duration: 2, repeat: 1 / 0, ease: "easeInOut" },
            }),
        ],
      }),
      l &&
        a.jsx("h1", {
          className: "mr-2 text-2xl md:text-3xl font-bold gold-gradient-text",
          children: "wahaweh",
        }),
    ],
  });
};
export { c as L };
