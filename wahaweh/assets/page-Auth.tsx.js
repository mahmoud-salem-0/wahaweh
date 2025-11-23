import { r as p, j as e } from "./react.js";
import {
  C as O,
  a as $,
  b as A,
  c as E,
  e as J,
  B as x,
  S as U,
  l as z,
  m as B,
  n as y,
  o as w,
  L as i,
  I as c,
} from "./comp-ui.js";
import { J as d } from "./sonner.js";
import { L as M } from "./comp-Logo.js";
import { u as P } from "./comp-Navbar.js";
import { a as H } from "./react-router-D.js";
import { m as G } from "./framer-motion.js";
import {
  n as f,
  o as b,
  p as C,
  q as T,
  E as S,
  U as _,
  y as V,
} from "./lucide-react.js";
import "./comp-auth.js";
import "./@radix-ui.js";
import "./react-dom.js";
import "./scheduler.js";
import "./@floating-ui-4K.js";
import "./aria-hidden.js";
import "./react-remove-scroll.js";
import "./tslib.js";
import "./react-remove-scroll-bar.js";
import "./react-style-singleton.js";
import "./get-nonce-C.js";
import "./use-sidecar.js";
import "./use-callback-ref.js";
import "./class-variance-authority.js";
import "./clsx-B.js";
import "./tailwind-merge.js";
import "./react-router-dom.js";
import "./@remix-run.js";
import "./comp-VerificationBadge.js";
import "./motion-dom.js";
import "./motion-utils.js";
const be = () => {
  const g = H(),
    [l, j] = p.useState(!1),
    [L, k] = p.useState("login"),
    [m, h] = p.useState(!1);
  P();
  const [o, N] = p.useState({
      contact: "",
      contactType: "email",
      password: "",
    }),
    [t, u] = p.useState({
      firstName: "",
      lastName: "",
      contact: "",
      contactType: "email",
      password: "",
    }),
    I = () => {
      const s =
          "60487856074-olg6o9mffg7rrlitm6t00n31c3qp1rn4.apps.googleusercontent.com",
        r = window.location.origin + "/auth/callback",
        a = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${s}&redirect_uri=${encodeURIComponent(r)}&response_type=code&scope=${encodeURIComponent("email profile")}&access_type=offline&prompt=consent`;
      window.location.href = a;
    },
    R = async (s) => {
      var r;
      (s.preventDefault(), h(!0));
      try {
        const a = await (
          await fetch("/api.php?action=login_user", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contact: o.contact,
              password: o.password,
              contact_type: o.contactType,
            }),
          })
        ).json();
        a.success
          ? (localStorage.setItem("auth_token", a.token),
            localStorage.setItem("user_data", JSON.stringify(a.user)),
            d.success(
              `مرحباً ${((r = a.user) == null ? void 0 : r.first_name) || "بك"}! تم تسجيل الدخول بنجاح`,
            ),
            g("/"))
          : d.error(a.error || "خطأ في تسجيل الدخول");
      } catch (n) {
        (console.error("Login error:", n),
          d.error("حدث خطأ أثناء تسجيل الدخول"));
      } finally {
        h(!1);
      }
    },
    q = async (s) => {
      var r;
      (s.preventDefault(), h(!0));
      try {
        const a = await (
          await fetch("/api.php?action=register_user", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              first_name: t.firstName,
              last_name: t.lastName,
              contact: t.contact,
              password: t.password,
              contact_type: t.contactType,
            }),
          })
        ).json();
        a.success
          ? (localStorage.setItem("auth_token", a.token),
            localStorage.setItem("user_data", JSON.stringify(a.user)),
            d.success(
              `مرحباً ${((r = a.user) == null ? void 0 : r.first_name) || "بك"}! تم إنشاء الحساب بنجاح`,
            ),
            g("/"))
          : d.error(a.error || "خطأ في إنشاء الحساب");
      } catch (n) {
        (console.error("Register error:", n),
          d.error("حدث خطأ أثناء إنشاء الحساب"));
      } finally {
        h(!1);
      }
    },
    v = (s) => {
      const r = /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        n = /^[0-9+\-\s()]+$/;
      return r.test(s) ? "email" : n.test(s) ? "phone" : "email";
    },
    F = (s) => {
      N({ ...o, contact: s, contactType: v(s) });
    },
    D = (s) => {
      u({ ...t, contact: s, contactType: v(s) });
    };
  return e.jsx("div", {
    className:
      "min-h-screen flex items-center justify-center bg-gradient-to-b from-gold/5 to-transparent p-4",
    children: e.jsxs(G.div, {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.6 },
      className: "w-full max-w-md",
      children: [
        e.jsxs("div", {
          className: "text-center mb-8",
          children: [
            e.jsx(M, { size: "2xl", withText: !0, animated: !0 }),
            e.jsx("p", {
              className: "text-muted-foreground mt-4",
              children: "انضم إلينا واستمتع بتجربة طعام استثنائية",
            }),
          ],
        }),
        e.jsxs(O, {
          className: "border-2 shadow-lg",
          children: [
            e.jsxs($, {
              className: "text-center",
              children: [
                e.jsxs(A, {
                  className: "flex items-center justify-center gap-2",
                  children: [
                    e.jsx(f, { className: "h-5 w-5 text-gold" }),
                    "تسجيل الدخول",
                  ],
                }),
                e.jsx(E, { children: "أدخل بياناتك للوصول إلى حسابك" }),
              ],
            }),
            e.jsxs(J, {
              className: "space-y-6",
              children: [
                e.jsxs("div", {
                  children: [
                    e.jsxs(x, {
                      onClick: I,
                      variant: "outline",
                      className:
                        "w-full h-12 text-lg border-2 hover:bg-gray-50",
                      disabled: m,
                      children: [
                        e.jsxs("svg", {
                          className: "w-5 h-5 ml-3",
                          viewBox: "0 0 24 24",
                          children: [
                            e.jsx("path", {
                              fill: "#4285F4",
                              d: "M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z",
                            }),
                            e.jsx("path", {
                              fill: "#34A853",
                              d: "M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z",
                            }),
                            e.jsx("path", {
                              fill: "#FBBC05",
                              d: "M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z",
                            }),
                            e.jsx("path", {
                              fill: "#EA4335",
                              d: "M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z",
                            }),
                          ],
                        }),
                        "تسجيل الدخول بـ Google",
                      ],
                    }),
                    e.jsxs("div", {
                      className: "relative my-6",
                      children: [
                        e.jsx("div", {
                          className: "absolute inset-0 flex items-center",
                          children: e.jsx(U, { className: "w-full" }),
                        }),
                        e.jsx("div", {
                          className:
                            "relative flex justify-center text-xs uppercase",
                          children: e.jsx("span", {
                            className:
                              "bg-background px-2 text-muted-foreground",
                            children: "أو",
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
                e.jsxs(z, {
                  value: L,
                  onValueChange: k,
                  className: "w-full",
                  children: [
                    e.jsxs(B, {
                      className: "grid w-full grid-cols-2",
                      children: [
                        e.jsx(y, { value: "login", children: "تسجيل الدخول" }),
                        e.jsx(y, { value: "register", children: "إنشاء حساب" }),
                      ],
                    }),
                    e.jsx(w, {
                      value: "login",
                      children: e.jsxs("form", {
                        onSubmit: R,
                        className: "space-y-4",
                        children: [
                          e.jsxs("div", {
                            className: "space-y-2",
                            children: [
                              e.jsx(i, {
                                htmlFor: "login-contact",
                                children: "البريد الإلكتروني أو رقم الهاتف",
                              }),
                              e.jsxs("div", {
                                className: "relative",
                                children: [
                                  e.jsx("div", {
                                    className:
                                      "absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none",
                                    children:
                                      o.contactType === "email"
                                        ? e.jsx(b, {
                                            className:
                                              "h-4 w-4 text-muted-foreground",
                                          })
                                        : e.jsx(C, {
                                            className:
                                              "h-4 w-4 text-muted-foreground",
                                          }),
                                  }),
                                  e.jsx(c, {
                                    id: "login-contact",
                                    type: "text",
                                    placeholder:
                                      "أدخل البريد الإلكتروني أو رقم الهاتف",
                                    value: o.contact,
                                    onChange: (s) => F(s.target.value),
                                    className: "pr-10",
                                    required: !0,
                                  }),
                                ],
                              }),
                            ],
                          }),
                          e.jsxs("div", {
                            className: "space-y-2",
                            children: [
                              e.jsx(i, {
                                htmlFor: "login-password",
                                children: "كلمة المرور",
                              }),
                              e.jsxs("div", {
                                className: "relative",
                                children: [
                                  e.jsx(c, {
                                    id: "login-password",
                                    type: l ? "text" : "password",
                                    placeholder: "أدخل كلمة المرور",
                                    value: o.password,
                                    onChange: (s) =>
                                      N({ ...o, password: s.target.value }),
                                    className: "pl-10",
                                    required: !0,
                                  }),
                                  e.jsx("button", {
                                    type: "button",
                                    className:
                                      "absolute inset-y-0 left-0 pl-3 flex items-center",
                                    onClick: () => j(!l),
                                    children: l
                                      ? e.jsx(T, {
                                          className:
                                            "h-4 w-4 text-muted-foreground",
                                        })
                                      : e.jsx(S, {
                                          className:
                                            "h-4 w-4 text-muted-foreground",
                                        }),
                                  }),
                                  e.jsx(f, {
                                    className:
                                      "absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none h-4 w-4 text-muted-foreground",
                                  }),
                                ],
                              }),
                            ],
                          }),
                          e.jsx(x, {
                            type: "submit",
                            className:
                              "w-full bg-gold hover:bg-gold-dark text-gold-foreground",
                            disabled: m,
                            children: m
                              ? "جاري تسجيل الدخول..."
                              : "تسجيل الدخول",
                          }),
                        ],
                      }),
                    }),
                    e.jsx(w, {
                      value: "register",
                      children: e.jsxs("form", {
                        onSubmit: q,
                        className: "space-y-4",
                        children: [
                          e.jsxs("div", {
                            className: "grid grid-cols-2 gap-4",
                            children: [
                              e.jsxs("div", {
                                className: "space-y-2",
                                children: [
                                  e.jsx(i, {
                                    htmlFor: "first-name",
                                    children: "الاسم الأول",
                                  }),
                                  e.jsxs("div", {
                                    className: "relative",
                                    children: [
                                      e.jsx(c, {
                                        id: "first-name",
                                        type: "text",
                                        placeholder: "الاسم الأول",
                                        value: t.firstName,
                                        onChange: (s) =>
                                          u({
                                            ...t,
                                            firstName: s.target.value,
                                          }),
                                        className: "pr-10",
                                        required: !0,
                                      }),
                                      e.jsx(_, {
                                        className:
                                          "absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none h-4 w-4 text-muted-foreground",
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              e.jsxs("div", {
                                className: "space-y-2",
                                children: [
                                  e.jsx(i, {
                                    htmlFor: "last-name",
                                    children: "اسم العائلة",
                                  }),
                                  e.jsxs("div", {
                                    className: "relative",
                                    children: [
                                      e.jsx(c, {
                                        id: "last-name",
                                        type: "text",
                                        placeholder: "اسم العائلة",
                                        value: t.lastName,
                                        onChange: (s) =>
                                          u({ ...t, lastName: s.target.value }),
                                        className: "pr-10",
                                        required: !0,
                                      }),
                                      e.jsx(_, {
                                        className:
                                          "absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none h-4 w-4 text-muted-foreground",
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                          e.jsxs("div", {
                            className: "space-y-2",
                            children: [
                              e.jsx(i, {
                                htmlFor: "register-contact",
                                children: "البريد الإلكتروني أو رقم الهاتف",
                              }),
                              e.jsxs("div", {
                                className: "relative",
                                children: [
                                  e.jsx("div", {
                                    className:
                                      "absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none",
                                    children:
                                      t.contactType === "email"
                                        ? e.jsx(b, {
                                            className:
                                              "h-4 w-4 text-muted-foreground",
                                          })
                                        : e.jsx(C, {
                                            className:
                                              "h-4 w-4 text-muted-foreground",
                                          }),
                                  }),
                                  e.jsx(c, {
                                    id: "register-contact",
                                    type: "text",
                                    placeholder:
                                      "أدخل البريد الإلكتروني أو رقم الهاتف",
                                    value: t.contact,
                                    onChange: (s) => D(s.target.value),
                                    className: "pr-10",
                                    required: !0,
                                  }),
                                ],
                              }),
                            ],
                          }),
                          e.jsxs("div", {
                            className: "space-y-2",
                            children: [
                              e.jsx(i, {
                                htmlFor: "register-password",
                                children: "كلمة المرور",
                              }),
                              e.jsxs("div", {
                                className: "relative",
                                children: [
                                  e.jsx(c, {
                                    id: "register-password",
                                    type: l ? "text" : "password",
                                    placeholder:
                                      "أدخل كلمة المرور (6 أحرف على الأقل)",
                                    value: t.password,
                                    onChange: (s) =>
                                      u({ ...t, password: s.target.value }),
                                    className: "pl-10",
                                    minLength: 6,
                                    required: !0,
                                  }),
                                  e.jsx("button", {
                                    type: "button",
                                    className:
                                      "absolute inset-y-0 left-0 pl-3 flex items-center",
                                    onClick: () => j(!l),
                                    children: l
                                      ? e.jsx(T, {
                                          className:
                                            "h-4 w-4 text-muted-foreground",
                                        })
                                      : e.jsx(S, {
                                          className:
                                            "h-4 w-4 text-muted-foreground",
                                        }),
                                  }),
                                  e.jsx(f, {
                                    className:
                                      "absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none h-4 w-4 text-muted-foreground",
                                  }),
                                ],
                              }),
                            ],
                          }),
                          e.jsx(x, {
                            type: "submit",
                            className:
                              "w-full bg-gold hover:bg-gold-dark text-gold-foreground",
                            disabled: m,
                            children: m ? "جاري إنشاء الحساب..." : "إنشاء حساب",
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
                e.jsx("div", {
                  className: "text-center pt-4",
                  children: e.jsxs(x, {
                    variant: "ghost",
                    onClick: () => g("/"),
                    className: "text-muted-foreground hover:text-foreground",
                    children: [
                      e.jsx(V, { className: "h-4 w-4 mr-2" }),
                      "العودة للصفحة الرئيسية",
                    ],
                  }),
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
};
export { be as default };
