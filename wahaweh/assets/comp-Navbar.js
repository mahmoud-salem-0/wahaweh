import { r as u, j as e } from "./react.js";
import { L as p } from "./react-router-dom.js";
import { B as x, P as C, f as O, g as $ } from "./comp-ui.js";
import { L as P } from "./comp-Logo.js";
import { V as k } from "./comp-VerificationBadge.js";
import { A as J } from "./comp-auth.js";
import { u as T } from "./react-router-D.js";
import { A as E, m as l } from "./framer-motion.js";
import {
  U as A,
  L as _,
  c as L,
  d as z,
  e as j,
  H as M,
  f as V,
  a as B,
  g as D,
  h as F,
} from "./lucide-react.js";
function H() {
  const [i, n] = u.useState(() => {
      const r = localStorage.getItem("auth_token"),
        t = localStorage.getItem("user_data");
      if (r && t)
        try {
          return {
            user: JSON.parse(t),
            token: r,
            isAuthenticated: !0,
            loading: !1,
          };
        } catch {
          (localStorage.removeItem("auth_token"),
            localStorage.removeItem("user_data"));
        }
      return { user: null, token: null, isAuthenticated: !1, loading: !1 };
    }),
    v = async (r) => {
      try {
        console.log("useAuth: Attempting login with data:", {
          ...r,
          password: "[HIDDEN]",
        });
        const t = await fetch("/api.php?action=login_user", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(r),
        });
        (console.log("useAuth: Login response status:", t.status),
          console.log(
            "useAuth: Login response headers:",
            Object.fromEntries(t.headers.entries()),
          ));
        let s;
        const o = await t.text();
        try {
          s = JSON.parse(o);
        } catch {
          return (
            console.error("useAuth: Failed to parse login response:", o),
            { success: !1, error: "خطأ في استجابة الخادم" }
          );
        }
        return (
          console.log("useAuth: Login API response:", s),
          s.success
            ? (localStorage.setItem("auth_token", s.token),
              localStorage.setItem("user_data", JSON.stringify(s.user)),
              console.log(
                "useAuth: Login successful, user data saved:",
                s.user,
              ),
              n({
                user: s.user,
                token: s.token,
                isAuthenticated: !0,
                loading: !1,
              }),
              { success: !0 })
            : (console.error("useAuth: Login failed:", s.error),
              { success: !1, error: s.error })
        );
      } catch (t) {
        return (
          console.error("useAuth: Login error:", t),
          { success: !1, error: "خطأ في الاتصال بالخادم" }
        );
      }
    },
    N = async (r) => {
      try {
        const s = await (
          await fetch("/api.php?action=register_user", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(r),
          })
        ).json();
        return s.success
          ? (localStorage.setItem("auth_token", s.token),
            localStorage.setItem("user_data", JSON.stringify(s.user)),
            n({
              user: s.user,
              token: s.token,
              isAuthenticated: !0,
              loading: !1,
            }),
            { success: !0 })
          : { success: !1, error: s.error };
      } catch (t) {
        return (
          console.error("Register error:", t),
          { success: !1, error: "خطأ في الاتصال بالخادم" }
        );
      }
    },
    c = () => {
      (localStorage.removeItem("auth_token"),
        localStorage.removeItem("user_data"),
        n({ user: null, token: null, isAuthenticated: !1, loading: !1 }),
        (window.location.href = "/"));
    },
    b = async (r) => {
      try {
        const s = await (
          await fetch("/api.php?action=update_profile", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${i.token}`,
            },
            body: JSON.stringify(r),
          })
        ).json();
        if (s.success) {
          const o = { ...i.user, ...s.user };
          return (
            localStorage.setItem("user_data", JSON.stringify(o)),
            n((m) => ({ ...m, user: o })),
            { success: !0 }
          );
        } else return { success: !1, error: s.error };
      } catch (t) {
        return (
          console.error("Profile update error:", t),
          { success: !1, error: "خطأ في تحديث الملف الشخصي" }
        );
      }
    },
    h = () => {
      const r = localStorage.getItem("auth_token"),
        t = localStorage.getItem("user_data");
      if (r && t)
        try {
          const s = JSON.parse(t);
          n({ user: s, token: r, isAuthenticated: !0, loading: !1 });
        } catch {
          c();
        }
      else c();
    };
  return {
    ...i,
    isLoggedIn: i.isAuthenticated,
    login: v,
    register: N,
    logout: c,
    updateProfile: b,
    refresh: h,
  };
}
const Z = ({ isVisible: i = !0, hideLogo: n = !1 }) => {
  const v = T(),
    [N, c] = u.useState(!1),
    [b, h] = u.useState(!1),
    [r, t] = u.useState(!1),
    { user: s, isLoggedIn: o, logout: m } = H(),
    f = (a) => v.pathname === a;
  u.useEffect(() => {
    const a = () => {
      window.scrollY > 20 ? c(!0) : c(!1);
    };
    return (
      window.addEventListener("scroll", a),
      () => window.removeEventListener("scroll", a)
    );
  }, []);
  const w = [
      { text: "الرئيسية", path: "/", icon: e.jsx(M, { className: "h-4 w-4" }) },
      {
        text: "اطلب الآن",
        path: "/order",
        icon: e.jsx(V, { className: "h-4 w-4" }),
      },
      {
        text: "آراء العملاء",
        path: "/reviews",
        icon: e.jsx(B, { className: "h-4 w-4" }),
      },
      {
        text: "تواصل معنا",
        path: "/contact",
        icon: e.jsx(D, { className: "h-4 w-4" }),
      },
      {
        text: "روابط صفحاتنا",
        path: "/social-links",
        icon: e.jsx(F, { className: "h-4 w-4" }),
      },
    ],
    I = {
      visible: { opacity: 1, y: 0, transition: { duration: 0.2 } },
      hidden: { opacity: 0, y: -10, transition: { duration: 0.2 } },
    },
    d = {
      visible: { opacity: 1, scale: 1, transition: { duration: 0.2 } },
      hidden: { opacity: 0, scale: 0.95, transition: { duration: 0.2 } },
    },
    g = () => {
      h(!1);
    },
    y = () => {
      t(!0);
    },
    S = async () => {
      await m();
    };
  return e.jsxs(E, {
    children: [
      i &&
        e.jsx(
          l.header,
          {
            initial: "hidden",
            animate: "visible",
            exit: "hidden",
            variants: I,
            className: `fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${N ? "bg-background/90 backdrop-blur-md shadow-md py-2" : "bg-transparent py-4"}`,
            children: e.jsxs("div", {
              className:
                "container mx-auto px-4 flex items-center justify-between",
              children: [
                e.jsx(l.div, {
                  className: `mr-auto ${n ? "opacity-0" : "opacity-100"}`,
                  variants: d,
                  transition: { duration: 0.3 },
                  children: e.jsx(P, {
                    size: "xl",
                    withText: !1,
                    animated: !0,
                  }),
                }),
                e.jsxs("div", {
                  className: "flex items-center",
                  children: [
                    e.jsx(l.nav, {
                      className: "hidden lg:flex items-center space-x-6 ml-6",
                      variants: d,
                      children: e.jsx("ul", {
                        className: "flex items-center space-x-8",
                        children: w.map((a) =>
                          e.jsx(
                            l.li,
                            {
                              className: "flex flex-row-reverse",
                              variants: d,
                              children: e.jsx(p, {
                                to: a.path,
                                className: `px-1 py-2 font-medium text-base transition-colors duration-200 ${f(a.path) ? "text-gold border-b-2 border-gold" : "hover:text-gold text-foreground"}`,
                                children: a.text,
                              }),
                            },
                            `desktop-${a.path}`,
                          ),
                        ),
                      }),
                    }),
                    e.jsx(l.div, {
                      className: "hidden lg:flex items-center gap-2 ml-4",
                      variants: d,
                      children: o
                        ? e.jsxs(e.Fragment, {
                            children: [
                              e.jsx(x, {
                                asChild: !0,
                                className: `bg-gold hover:bg-gold-dark text-gold-foreground font-medium ${f("/profile") ? "ring-2 ring-gold ring-offset-2" : ""}`,
                                children: e.jsxs(p, {
                                  to: "/profile",
                                  children: [
                                    e.jsx(A, { className: "h-4 w-4 ml-2" }),
                                    s != null &&
                                    s.first_name &&
                                    s != null &&
                                    s.last_name
                                      ? `${s.first_name} ${s.last_name}`
                                      : "حسابي",
                                    e.jsx(k, {
                                      isVerified:
                                        (s == null
                                          ? void 0
                                          : s.verification_status) ===
                                        "verified",
                                      size: "md",
                                      className: "mr-1",
                                    }),
                                  ],
                                }),
                              }),
                              e.jsx(x, {
                                onClick: S,
                                variant: "outline",
                                size: "icon",
                                className:
                                  "text-muted-foreground hover:text-foreground",
                                children: e.jsx(_, { className: "h-4 w-4" }),
                              }),
                            ],
                          })
                        : e.jsxs(x, {
                            onClick: y,
                            className:
                              "bg-gold hover:bg-gold-dark text-gold-foreground font-medium",
                            children: [
                              e.jsx(L, { className: "h-4 w-4 ml-2" }),
                              "تسجيل الدخول",
                            ],
                          }),
                    }),
                  ],
                }),
                e.jsx(l.div, {
                  className: "flex lg:hidden items-center",
                  variants: d,
                  children: e.jsxs(C, {
                    open: b,
                    onOpenChange: h,
                    children: [
                      e.jsx(O, {
                        asChild: !0,
                        children: e.jsxs(x, {
                          variant: "ghost",
                          size: "icon",
                          className:
                            "rounded-full bg-background/40 backdrop-blur-md border border-border/50 text-foreground h-10 w-10 flex items-center justify-center hover:bg-background/60",
                          children: [
                            e.jsx(z, { className: "h-5 w-5" }),
                            e.jsx("span", {
                              className: "sr-only",
                              children: "القائمة",
                            }),
                          ],
                        }),
                      }),
                      e.jsx($, {
                        className: "w-60 p-0",
                        align: "end",
                        children: e.jsx("div", {
                          className:
                            "bg-popover rounded-md shadow-md overflow-hidden",
                          children: e.jsx("nav", {
                            children: e.jsxs("ul", {
                              className: "py-2",
                              children: [
                                w.map((a) =>
                                  e.jsx(
                                    "li",
                                    {
                                      children: e.jsxs(p, {
                                        to: a.path,
                                        className: `flex justify-between items-center px-4 py-3 text-sm transition-colors duration-200 ${f(a.path) ? "bg-accent/50 text-gold" : "hover:bg-accent hover:text-accent-foreground"}`,
                                        onClick: g,
                                        children: [
                                          e.jsx("span", {
                                            className: "font-cairo",
                                            children: a.text,
                                          }),
                                          e.jsxs("div", {
                                            className:
                                              "flex items-center gap-2",
                                            children: [
                                              a.icon,
                                              e.jsx(j, {
                                                className:
                                                  "h-3.5 w-3.5 opacity-70",
                                              }),
                                            ],
                                          }),
                                        ],
                                      }),
                                    },
                                    `mobile-${a.path}`,
                                  ),
                                ),
                                e.jsx("li", {
                                  className:
                                    "border-t border-border/50 mt-2 pt-2",
                                  children: o
                                    ? e.jsxs(e.Fragment, {
                                        children: [
                                          e.jsxs(p, {
                                            to: "/profile",
                                            className: `flex justify-between items-center px-4 py-3 text-sm transition-colors duration-200 ${f("/profile") ? "bg-gold/20 text-gold font-medium" : "hover:bg-accent hover:text-accent-foreground"}`,
                                            onClick: g,
                                            children: [
                                              e.jsxs("span", {
                                                className:
                                                  "font-cairo font-medium flex items-center gap-1",
                                                children: [
                                                  s != null &&
                                                  s.first_name &&
                                                  s != null &&
                                                  s.last_name
                                                    ? `${s.first_name} ${s.last_name}`
                                                    : "حسابي",
                                                  e.jsx(k, {
                                                    isVerified:
                                                      (s == null
                                                        ? void 0
                                                        : s.verification_status) ===
                                                      "verified",
                                                    size: "md",
                                                  }),
                                                ],
                                              }),
                                              e.jsxs("div", {
                                                className:
                                                  "flex items-center gap-2",
                                                children: [
                                                  e.jsx(A, {
                                                    className: "h-4 w-4",
                                                  }),
                                                  e.jsx(j, {
                                                    className:
                                                      "h-3.5 w-3.5 opacity-70",
                                                  }),
                                                ],
                                              }),
                                            ],
                                          }),
                                          e.jsxs("button", {
                                            onClick: () => {
                                              (S(), g());
                                            },
                                            className:
                                              "flex justify-between items-center px-4 py-3 text-sm transition-colors duration-200 hover:bg-accent hover:text-accent-foreground w-full text-right",
                                            children: [
                                              e.jsx("span", {
                                                className:
                                                  "font-cairo font-medium",
                                                children: "تسجيل الخروج",
                                              }),
                                              e.jsxs("div", {
                                                className:
                                                  "flex items-center gap-2",
                                                children: [
                                                  e.jsx(_, {
                                                    className: "h-4 w-4",
                                                  }),
                                                  e.jsx(j, {
                                                    className:
                                                      "h-3.5 w-3.5 opacity-70",
                                                  }),
                                                ],
                                              }),
                                            ],
                                          }),
                                        ],
                                      })
                                    : e.jsxs("button", {
                                        onClick: () => {
                                          (y(), g());
                                        },
                                        className:
                                          "flex justify-between items-center px-4 py-3 text-sm transition-colors duration-200 hover:bg-accent hover:text-accent-foreground w-full text-right",
                                        children: [
                                          e.jsx("span", {
                                            className: "font-cairo font-medium",
                                            children: "تسجيل الدخول",
                                          }),
                                          e.jsxs("div", {
                                            className:
                                              "flex items-center gap-2",
                                            children: [
                                              e.jsx(L, {
                                                className: "h-4 w-4",
                                              }),
                                              e.jsx(j, {
                                                className:
                                                  "h-3.5 w-3.5 opacity-70",
                                              }),
                                            ],
                                          }),
                                        ],
                                      }),
                                }),
                              ],
                            }),
                          }),
                        }),
                      }),
                    ],
                  }),
                }),
              ],
            }),
          },
          "navbar",
        ),
      e.jsx(J, { isOpen: r, onClose: () => t(!1), onSuccess: () => t(!1) }),
    ],
  });
};
export { Z as N, H as u };
