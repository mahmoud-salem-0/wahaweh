import { r as a, j as i } from "./react.js";
import { L as u } from "./comp-LogoAnimation.js";
import { u as m } from "./react-router-D.js";
import { A as l, m as t } from "./framer-motion.js";
const g = ({ children: n }) => {
  const r = m(),
    [c, o] = a.useState(!0),
    [e, d] = a.useState(!0);
  return (
    a.useEffect(() => {
      if (!e) {
        (window.scrollTo(0, 0),
          (document.documentElement.scrollTop = 0),
          (document.body.scrollTop = 0),
          o(!0));
        const s = setTimeout(() => {
          (o(!1), window.scrollTo(0, 0));
        }, 1300);
        return () => clearTimeout(s);
      }
    }, [r.pathname, e]),
    a.useEffect(() => {
      if (e) {
        const s = setTimeout(() => {
          (o(!1), d(!1), window.scrollTo(0, 0));
        }, 1300);
        return () => clearTimeout(s);
      }
    }, [e]),
    i.jsxs(i.Fragment, {
      children: [
        i.jsx(l, {
          children:
            c &&
            i.jsx(
              t.div,
              {
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                exit: { opacity: 0, transition: { duration: 0.4 } },
                transition: { duration: 0.2 },
                className:
                  "fixed inset-0 flex items-center justify-center bg-background/80 backdrop-blur-md z-50",
                children: i.jsxs(t.div, {
                  initial: { scale: 0.8, opacity: 0 },
                  animate: { scale: 1, opacity: 1 },
                  exit: {
                    opacity: 0,
                    transition: { duration: 0.4, ease: "easeInOut" },
                  },
                  transition: { duration: 0.3 },
                  className: "flex flex-col items-center",
                  children: [
                    i.jsx(t.div, {
                      exit: {
                        opacity: 0,
                        transition: { duration: 0.4, ease: "easeOut" },
                      },
                      children: i.jsx(u, { isActive: !0, size: "3xl" }),
                    }),
                    i.jsxs(t.div, {
                      className:
                        "relative w-48 h-1.5 mt-6 rounded-full bg-gray-200/30 overflow-hidden",
                      children: [
                        i.jsx(t.div, {
                          initial: { width: 0 },
                          animate: {
                            width: "100%",
                            transition: { duration: 1.1, ease: "easeInOut" },
                          },
                          exit: {
                            opacity: 0,
                            transition: { duration: 0.4, ease: "easeOut" },
                          },
                          className:
                            "absolute inset-0 rounded-full bg-gradient-to-r from-gold-dark via-gold to-gold-light",
                          style: { backgroundSize: "200% 100%" },
                        }),
                        i.jsx(t.div, {
                          className: "absolute inset-0 bg-white/30",
                          style: {
                            clipPath: "polygon(0 0, 20% 0, 60% 100%, 40% 100%)",
                          },
                          animate: { x: ["-100%", "200%"] },
                          exit: {
                            opacity: 0,
                            transition: { duration: 0.4, ease: "easeOut" },
                          },
                          transition: {
                            x: { duration: 1, repeat: 1 / 0, repeatDelay: 0.3 },
                          },
                        }),
                      ],
                    }),
                  ],
                }),
              },
              "loader",
            ),
        }),
        i.jsxs(l, {
          mode: "wait",
          children: [
            !e &&
              i.jsx(
                t.div,
                {
                  initial: { opacity: 0 },
                  animate: { opacity: 1 },
                  exit: { opacity: 0 },
                  transition: { duration: 0.2 },
                  children: n,
                },
                `page-${r.pathname}`,
              ),
            e &&
              i.jsx(
                t.div,
                {
                  initial: { opacity: 0 },
                  className: "invisible",
                  children: n,
                },
                "initial-load",
              ),
          ],
        }),
      ],
    })
  );
};
export { g as P };
