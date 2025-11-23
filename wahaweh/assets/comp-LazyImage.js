import { r as e, j as s } from "./react.js";
const j = ({ src: a, alt: i, className: c, style: l, placeholder: u }) => {
  const [o, d] = e.useState(!1),
    [f, m] = e.useState(!1),
    [t, x] = e.useState(!1),
    r = e.useRef(null);
  return (
    e.useEffect(() => {
      const n = new IntersectionObserver(
        ([g]) => {
          g.isIntersecting && (m(!0), n.disconnect());
        },
        { threshold: 0.1, rootMargin: "50px" },
      );
      return (r.current && n.observe(r.current), () => n.disconnect());
    }, []),
    s.jsxs("div", {
      ref: r,
      className: c,
      style: l,
      children: [
        f &&
          !t &&
          s.jsx("img", {
            src: a,
            alt: i,
            className:
              "w-full h-full object-cover transition-opacity duration-200",
            style: { opacity: o ? 1 : 0 },
            onLoad: () => d(!0),
            onError: () => x(!0),
            loading: "eager",
            decoding: "async",
          }),
        (!o || t) &&
          s.jsx("div", {
            className:
              "w-full h-full bg-muted animate-pulse flex items-center justify-center",
            children: s.jsx("span", {
              className: "text-muted-foreground text-sm",
              children: t ? "فشل في تحميل الصورة" : u || "جارِ التحميل...",
            }),
          }),
      ],
    })
  );
};
export { j as L };
