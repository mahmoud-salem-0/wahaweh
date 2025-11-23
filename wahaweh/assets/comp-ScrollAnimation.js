import { r as i, j as m } from "./react.js";
import { u as p, a as l, m as x } from "./framer-motion.js";
function j({
  children: a,
  direction: o = "up",
  delay: e = 0,
  duration: n = 0.6,
  amount: c = 0.1,
  className: u = "",
}) {
  const t = p(),
    r = i.useRef(null),
    s = l(r, { once: !0, amount: c }),
    f = () => {
      switch (o) {
        case "up":
          return { y: 50 };
        case "down":
          return { y: -50 };
        case "left":
          return { x: 50 };
        case "right":
          return { x: -50 };
        default:
          return { y: 50 };
      }
    };
  return (
    i.useEffect(() => {
      s &&
        t.start({
          x: 0,
          y: 0,
          opacity: 1,
          transition: { duration: n, delay: e, ease: "easeOut" },
        });
    }, [t, s, e, n]),
    m.jsx(x.div, {
      ref: r,
      initial: { opacity: 0, ...f() },
      animate: t,
      className: u,
      children: a,
    })
  );
}
export { j as S };
