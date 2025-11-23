import { j as o } from "./react.js";
import { m as p } from "./framer-motion.js";
function m({
  children: n,
  duration: e = 3,
  delay: t = 0,
  className: a = "",
  amplitude: r = 5,
  type: i = "float",
}) {
  const s = () => {
    switch (i) {
      case "float":
        return {
          y: [0, -r, 0],
          transition: {
            duration: e,
            repeat: 1 / 0,
            repeatType: "mirror",
            ease: "easeInOut",
            delay: t,
          },
        };
      case "pulse":
        return {
          scale: [1, 1.05, 1],
          transition: {
            duration: e / 1.5,
            repeat: 1 / 0,
            repeatType: "mirror",
            ease: "easeInOut",
            delay: t,
          },
        };
      case "rotate":
        return {
          rotate: [0, 3, 0, -3, 0],
          transition: {
            duration: e / 1.2,
            repeat: 1 / 0,
            repeatType: "mirror",
            ease: "easeInOut",
            delay: t,
          },
        };
      case "shake":
        return {
          x: [0, -2, 2, -2, 0],
          transition: {
            duration: e / 3,
            repeat: 1 / 0,
            repeatType: "mirror",
            ease: "easeInOut",
            delay: t,
          },
        };
      case "bounce":
        return {
          y: [0, -r, 0],
          transition: {
            type: "spring",
            stiffness: 300,
            damping: 10,
            repeat: 1 / 0,
            repeatDelay: e / 2,
            delay: t,
          },
        };
      case "wave":
        return {
          rotate: [0, -2, 0, 2, 0],
          x: [0, -2, 0, 2, 0],
          transition: {
            duration: e / 1.5,
            repeat: 1 / 0,
            ease: "linear",
            delay: t,
          },
        };
      default:
        return {
          y: [0, -r, 0],
          transition: {
            duration: e,
            repeat: 1 / 0,
            repeatType: "mirror",
            ease: "easeInOut",
            delay: t,
          },
        };
    }
  };
  return o.jsx(p.div, { className: a, animate: s(), children: n });
}
export { m as F };
