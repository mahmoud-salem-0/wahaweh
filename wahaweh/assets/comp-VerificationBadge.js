import { j as e } from "./react.js";
import { m as l } from "./framer-motion.js";
const d = ({
  isVerified: i,
  verificationStatus: s,
  size: t = "md",
  className: a = "",
}) => {
  if (!(i || s === "verified")) return null;
  const r = { sm: "w-6 h-6", md: "w-7 h-7", lg: "w-10 h-10" };
  return e.jsxs(l.div, {
    initial: { scale: 0 },
    animate: { scale: 1 },
    transition: { type: "spring", stiffness: 260, damping: 20, delay: 0.2 },
    className: `
        ${r[t]} 
        relative inline-block
        ${a}
      `,
    title: "حساب موثق",
    children: [
      e.jsx("img", {
        src: "/img/f524b850-9ac4-4370-bda4-53495c51b211.png",
        alt: "حساب موثق",
        className: "w-full h-full object-contain brightness-90 contrast-125",
        style: { filter: "hue-rotate(80deg) saturate(1.5) brightness(1.1)" },
      }),
      e.jsx("div", {
        className: "absolute inset-0 rounded-full animate-pulse opacity-30",
        style: {
          background: "radial-gradient(circle, #22c55e 0%, transparent 70%)",
          filter: "blur(2px)",
        },
      }),
    ],
  });
};
export { d as V };
