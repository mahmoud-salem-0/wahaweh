import { r as s, j as o } from "./react.js";
import { B as l } from "./comp-ui.js";
import { m as a } from "./framer-motion.js";
import { A as n } from "./lucide-react.js";
const p = () => {
  const [i, e] = s.useState(!1);
  s.useEffect(() => {
    const t = () => {
      window.pageYOffset > 300 ? e(!0) : e(!1);
    };
    return (
      window.addEventListener("scroll", t),
      () => window.removeEventListener("scroll", t)
    );
  }, []);
  const r = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return i
    ? o.jsx(a.div, {
        initial: { opacity: 0, scale: 0.8 },
        animate: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 0.8 },
        className: "fixed bottom-20 left-6 z-50",
        children: o.jsx(l, {
          onClick: r,
          size: "icon",
          className:
            "h-12 w-12 rounded-full bg-gold hover:bg-gold-dark text-gold-foreground shadow-lg hover:shadow-xl transition-all duration-300",
          "aria-label": "العودة لأعلى الصفحة",
          children: o.jsx(n, { className: "h-5 w-5" }),
        }),
      })
    : null;
};
export { p as S };
