import { r, j as a } from "./react.js";
import { L as y } from "./comp-Logo.js";
import { A as u, m as t } from "./framer-motion.js";
const g = ({ isActive: i = !1, size: n = "xl", className: s = "" }) => {
  const [e, o] = r.useState(i);
  r.useEffect(() => {
    o(i);
  }, [i]);
  const p = {
      initial: { opacity: 0 },
      animate: { opacity: 1, transition: { duration: 0.5 } },
      exit: { opacity: 0, transition: { duration: 0.3 } },
    },
    l = {
      initial: { opacity: 0, scale: 0.9 },
      animate: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.6, ease: "easeOut" },
      },
    },
    c = {
      initial: { x: -80, y: 0, opacity: 0, rotate: -10 },
      animate: {
        x: [-80, -60],
        y: [0, -10, 0, 10, 0],
        opacity: 0.7,
        rotate: [-10, 0, 10, 0],
        transition: {
          x: {
            duration: 2.5,
            ease: "easeInOut",
            repeat: 1 / 0,
            repeatType: "reverse",
          },
          y: {
            duration: 3,
            ease: "easeInOut",
            repeat: 1 / 0,
            repeatType: "mirror",
          },
          rotate: {
            duration: 3.5,
            ease: "easeInOut",
            repeat: 1 / 0,
            repeatType: "mirror",
          },
          opacity: { duration: 0.3, ease: "easeOut" },
        },
      },
    },
    d = {
      initial: { x: 80, y: 0, opacity: 0, rotate: 10 },
      animate: {
        x: [80, 60],
        y: [0, 10, 0, -10, 0],
        opacity: 0.7,
        rotate: [10, 0, -10, 0],
        transition: {
          x: {
            duration: 2.5,
            ease: "easeInOut",
            repeat: 1 / 0,
            repeatType: "reverse",
          },
          y: {
            duration: 3.5,
            ease: "easeInOut",
            repeat: 1 / 0,
            repeatType: "mirror",
          },
          rotate: {
            duration: 3,
            ease: "easeInOut",
            repeat: 1 / 0,
            repeatType: "mirror",
          },
          opacity: { duration: 0.3, ease: "easeOut" },
        },
      },
    };
  return a.jsx(u, {
    children: a.jsxs(t.div, {
      initial: "initial",
      animate: "animate",
      exit: "exit",
      variants: p,
      className: `relative flex items-center justify-center ${s}`,
      children: [
        e &&
          a.jsx(t.img, {
            src: "/img/e45e16e1-75b1-4045-8341-1dea45c735d9.png",
            alt: "فلفل",
            variants: c,
            className: "absolute h-12 w-auto",
            style: { filter: "drop-shadow(0 0 5px rgba(0,0,0,0.3))" },
          }),
        e &&
          a.jsx(t.img, {
            src: "/img/b719ad01-b63a-4ecb-b78f-ddfd7f5e29ac.png",
            alt: "برجر",
            variants: d,
            className: "absolute h-12 w-auto",
            style: { filter: "drop-shadow(0 0 5px rgba(0,0,0,0.3))" },
          }),
        a.jsxs(t.div, {
          variants: e ? l : {},
          className: "relative z-10",
          children: [
            a.jsx(y, { size: n, withText: !1 }),
            e &&
              a.jsx(t.div, {
                className:
                  "absolute inset-0 bg-gradient-to-tr from-gold-dark/0 via-gold/30 to-gold-light/0",
                animate: {
                  opacity: [0, 0.6, 0],
                  backgroundPosition: ["0% 0%", "100% 100%"],
                },
                transition: {
                  duration: 2,
                  repeat: 1 / 0,
                  repeatType: "reverse",
                },
                style: { borderRadius: "50%", backgroundSize: "200% 200%" },
              }),
          ],
        }),
      ],
    }),
  });
};
export { g as L };
