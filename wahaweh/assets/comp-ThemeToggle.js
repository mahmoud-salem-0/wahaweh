import { r as s, j as e } from "./react.js";
import { m as r, A as i } from "./framer-motion.js";
import { l as d, m } from "./lucide-react.js";
const u = () => {
  const [a, t] = s.useState("dark");
  s.useEffect(() => {
    const o = localStorage.getItem("theme");
    o
      ? o === "dark"
        ? (t("dark"), document.documentElement.classList.add("dark"))
        : (t("light"), document.documentElement.classList.remove("dark"))
      : (t("dark"),
        document.documentElement.classList.add("dark"),
        localStorage.setItem("theme", "dark"));
  }, []);
  const l = () => {
    a === "light"
      ? (t("dark"),
        document.documentElement.classList.add("dark"),
        localStorage.setItem("theme", "dark"))
      : (t("light"),
        document.documentElement.classList.remove("dark"),
        localStorage.setItem("theme", "light"));
  };
  return e.jsx("div", {
    className: "fixed bottom-6 left-6 z-50",
    children: e.jsx(r.button, {
      onClick: l,
      className:
        "h-12 w-12 rounded-full bg-background/30 backdrop-blur-md border border-border/30 flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300",
      whileHover: { scale: 1.1 },
      whileTap: { scale: 0.9 },
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.3 },
      children: e.jsx(i, {
        mode: "wait",
        children: e.jsx(
          r.div,
          {
            initial: { opacity: 0, rotate: -30, scale: 0.5 },
            animate: { opacity: 1, rotate: 0, scale: 1 },
            exit: { opacity: 0, rotate: 30, scale: 0.5 },
            transition: { duration: 0.3 },
            children:
              a === "light"
                ? e.jsx(d, { className: "h-5 w-5 text-gold" })
                : e.jsx(m, { className: "h-5 w-5 text-gold" }),
          },
          a,
        ),
      }),
    }),
  });
};
export { u as T };
