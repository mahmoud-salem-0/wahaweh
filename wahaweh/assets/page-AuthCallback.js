import { r as c, j as r } from "./react.js";
import { u as l } from "./react-router-dom.js";
import { J as s } from "./sonner.js";
import { L as m } from "./comp-Logo.js";
import { a as u } from "./react-router-D.js";
import { z as p } from "./lucide-react.js";
import "./react-dom.js";
import "./scheduler.js";
import "./@remix-run.js";
import "./framer-motion.js";
import "./motion-dom.js";
import "./motion-utils.js";
const J = () => {
  const [a] = l(),
    t = u(),
    [d, n] = c.useState(!0);
  return (
    c.useEffect(() => {
      (async () => {
        var i;
        try {
          const o = a.get("code");
          if (a.get("error")) {
            (s.error("تم إلغاء تسجيل الدخول"), t("/auth"));
            return;
          }
          if (!o) {
            (s.error("خطأ في عملية المصادقة"), t("/auth"));
            return;
          }
          const e = await (
            await fetch("/api.php?action=google_auth", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                code: o,
                redirect_uri: window.location.origin + "/auth/callback",
              }),
            })
          ).json();
          e.success
            ? (e.token && localStorage.setItem("auth_token", e.token),
              e.user &&
                localStorage.setItem("user_data", JSON.stringify(e.user)),
              s.success(
                `مرحباً ${((i = e.user) == null ? void 0 : i.first_name) || "بك"}! تم تسجيل الدخول بنجاح`,
              ),
              t("/"))
            : (s.error(e.error || "خطأ في تسجيل الدخول"), t("/auth"));
        } catch (o) {
          (console.error("Google callback error:", o),
            s.error("حدث خطأ أثناء تسجيل الدخول"),
            t("/auth"));
        } finally {
          n(!1);
        }
      })();
    }, [a, t]),
    r.jsx("div", {
      className:
        "min-h-screen flex items-center justify-center bg-gradient-to-b from-gold/5 to-transparent",
      children: r.jsxs("div", {
        className: "text-center space-y-4",
        children: [
          r.jsx(m, { size: "2xl", withText: !0, animated: !0 }),
          r.jsxs("div", {
            className: "flex items-center justify-center space-x-2",
            children: [
              r.jsx(p, { className: "h-6 w-6 animate-spin text-gold" }),
              r.jsx("p", {
                className: "text-lg",
                children: "جاري تسجيل الدخول...",
              }),
            ],
          }),
          r.jsx("p", {
            className: "text-muted-foreground",
            children: "يرجى الانتظار بينما نقوم بتأكيد هويتك",
          }),
        ],
      }),
    })
  );
};
export { J as default };
