import { r as t } from "./react.js";
import { u as r, a as o } from "./react-router-D.js";
const l = () => {
  const e = r(),
    s = o();
  return (
    t.useEffect(() => {
      localStorage.setItem("lastVisitedPage", e.pathname + e.search);
    }, [e]),
    t.useEffect(() => {
      const a = localStorage.getItem("lastVisitedPage");
      e.pathname + e.search === "/" && a && a !== "/" && s(a, { replace: !0 });
    }, []),
    null
  );
};
export { l as R };
