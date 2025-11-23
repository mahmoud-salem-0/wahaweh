import { r as d, j as e } from "./react.js";
import {
  D as Q,
  i as X,
  j as Y,
  k as J,
  B as y,
  S as K,
  l as W,
  m as Z,
  n as _,
  o as D,
  L as u,
  I as p,
} from "./comp-ui.js";
import { u as ee } from "./comp-Navbar.js";
import {
  n as w,
  o as E,
  p as O,
  q as I,
  E as M,
  U as R,
} from "./lucide-react.js";
const te = 1,
  se = 4e3;
let T = 0;
function ae() {
  return ((T = (T + 1) % Number.MAX_SAFE_INTEGER), T.toString());
}
const b = new Map(),
  L = (s) => {
    if (b.has(s)) return;
    const r = setTimeout(() => {
      (b.delete(s), g({ type: "REMOVE_TOAST", toastId: s }));
    }, se);
    b.set(s, r);
  },
  re = (s, r) => {
    switch (r.type) {
      case "ADD_TOAST":
        return { ...s, toasts: [r.toast, ...s.toasts].slice(0, te) };
      case "UPDATE_TOAST":
        return {
          ...s,
          toasts: s.toasts.map((a) =>
            a.id === r.toast.id ? { ...a, ...r.toast } : a,
          ),
        };
      case "DISMISS_TOAST": {
        const { toastId: a } = r;
        return (
          a
            ? L(a)
            : s.toasts.forEach((o) => {
                L(o.id);
              }),
          {
            ...s,
            toasts: s.toasts.map((o) =>
              o.id === a || a === void 0 ? { ...o, open: !1 } : o,
            ),
          }
        );
      }
      case "REMOVE_TOAST":
        return r.toastId === void 0
          ? { ...s, toasts: [] }
          : { ...s, toasts: s.toasts.filter((a) => a.id !== r.toastId) };
    }
  },
  j = [];
let v = { toasts: [] };
function g(s) {
  ((v = re(v, s)),
    j.forEach((r) => {
      r(v);
    }));
}
function oe({ ...s }) {
  const r = ae(),
    a = (c) => g({ type: "UPDATE_TOAST", toast: { ...c, id: r } }),
    o = () => g({ type: "DISMISS_TOAST", toastId: r });
  return (
    g({
      type: "ADD_TOAST",
      toast: {
        ...s,
        id: r,
        open: !0,
        onOpenChange: (c) => {
          c || o();
        },
      },
    }),
    { id: r, dismiss: o, update: a }
  );
}
function ne() {
  const [s, r] = d.useState(v);
  return (
    d.useEffect(
      () => (
        j.push(r),
        () => {
          const a = j.indexOf(r);
          a > -1 && j.splice(a, 1);
        }
      ),
      [s],
    ),
    {
      ...s,
      toast: oe,
      dismiss: (a) => g({ type: "DISMISS_TOAST", toastId: a }),
    }
  );
}
const me = ({ isOpen: s, onClose: r, onSuccess: a }) => {
  const [o, c] = d.useState(!1),
    [F, S] = d.useState("login"),
    [h, f] = d.useState(!1),
    { login: k, register: q } = ee(),
    { toast: m } = ne(),
    [i, N] = d.useState({ contact: "", contactType: "email", password: "" }),
    [n, x] = d.useState({
      firstName: "",
      lastName: "",
      contact: "",
      contactType: "email",
      password: "",
    }),
    U = () => {
      const t =
          "60487856074-olg6o9mffg7rrlitm6t00n31c3qp1rn4.apps.googleusercontent.com",
        l = window.location.origin + "/auth/callback",
        G = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${t}&redirect_uri=${encodeURIComponent(l)}&response_type=code&scope=${encodeURIComponent("email profile")}&access_type=offline&prompt=consent`;
      window.location.href = G;
    },
    B = async (t) => {
      (t.preventDefault(), f(!0));
      try {
        const l = await k({
          contact: i.contact,
          password: i.password,
          contact_type: i.contactType,
        });
        l.success
          ? (m({
              title: "تم تسجيل الدخول بنجاح!",
              description: "مرحباً بعودتك",
              duration: 3e3,
            }),
            a == null || a(),
            r(),
            window.location.reload())
          : m({
              title: "خطأ في تسجيل الدخول",
              description: l.error || "يرجى التحقق من البيانات المدخلة",
              variant: "destructive",
              duration: 5e3,
            });
      } catch {
        m({
          title: "خطأ في تسجيل الدخول",
          description: "حدث خطأ في الاتصال بالخادم",
          variant: "destructive",
          duration: 5e3,
        });
      } finally {
        f(!1);
      }
    },
    P = async (t) => {
      (t.preventDefault(), f(!0));
      try {
        const l = await q({
          first_name: n.firstName,
          last_name: n.lastName,
          contact: n.contact,
          password: n.password,
          contact_type: n.contactType,
        });
        l.success
          ? (m({
              title: "تم إنشاء الحساب بنجاح!",
              description: "مرحباً بك في وحاويح",
              duration: 3e3,
            }),
            a == null || a(),
            r(),
            window.location.reload())
          : m({
              title: "خطأ في إنشاء الحساب",
              description: l.error || "يرجى التحقق من البيانات المدخلة",
              variant: "destructive",
              duration: 5e3,
            });
      } catch {
        m({
          title: "خطأ في إنشاء الحساب",
          description: "حدث خطأ في الاتصال بالخادم",
          variant: "destructive",
          duration: 5e3,
        });
      } finally {
        f(!1);
      }
    },
    C = (t) => {
      const l = /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        A = /^[0-9+\-\s()]+$/;
      return l.test(t) ? "email" : A.test(t) ? "phone" : "email";
    },
    V = (t) => {
      N({ ...i, contact: t, contactType: C(t) });
    },
    $ = (t) => {
      x({ ...n, contact: t, contactType: C(t) });
    },
    z = () => {
      (N({ contact: "", contactType: "email", password: "" }),
        x({
          firstName: "",
          lastName: "",
          contact: "",
          contactType: "email",
          password: "",
        }),
        S("login"),
        c(!1));
    },
    H = () => {
      (z(), r());
    };
  return e.jsx(Q, {
    open: s,
    onOpenChange: H,
    children: e.jsxs(X, {
      className: "sm:max-w-md",
      children: [
        e.jsx(Y, {
          children: e.jsxs(J, {
            className: "text-center flex items-center justify-center gap-2",
            children: [
              e.jsx(w, { className: "h-5 w-5 text-gold" }),
              "تسجيل الدخول",
            ],
          }),
        }),
        e.jsxs("div", {
          className: "space-y-6",
          children: [
            e.jsxs("div", {
              children: [
                e.jsxs(y, {
                  onClick: U,
                  variant: "outline",
                  className: "w-full h-12 text-lg border-2 hover:bg-gray-50",
                  disabled: h,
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
                      children: e.jsx(K, { className: "w-full" }),
                    }),
                    e.jsx("div", {
                      className:
                        "relative flex justify-center text-xs uppercase",
                      children: e.jsx("span", {
                        className: "bg-background px-2 text-muted-foreground",
                        children: "أو",
                      }),
                    }),
                  ],
                }),
              ],
            }),
            e.jsxs(W, {
              value: F,
              onValueChange: S,
              className: "w-full",
              children: [
                e.jsxs(Z, {
                  className: "grid w-full grid-cols-2",
                  children: [
                    e.jsx(_, { value: "login", children: "تسجيل الدخول" }),
                    e.jsx(_, { value: "register", children: "إنشاء حساب" }),
                  ],
                }),
                e.jsx(D, {
                  value: "login",
                  children: e.jsxs("form", {
                    onSubmit: B,
                    className: "space-y-4",
                    children: [
                      e.jsxs("div", {
                        className: "space-y-2",
                        children: [
                          e.jsx(u, {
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
                                  i.contactType === "email"
                                    ? e.jsx(E, {
                                        className:
                                          "h-4 w-4 text-muted-foreground",
                                      })
                                    : e.jsx(O, {
                                        className:
                                          "h-4 w-4 text-muted-foreground",
                                      }),
                              }),
                              e.jsx(p, {
                                id: "login-contact",
                                type: "text",
                                placeholder:
                                  "أدخل البريد الإلكتروني أو رقم الهاتف",
                                value: i.contact,
                                onChange: (t) => V(t.target.value),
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
                          e.jsx(u, {
                            htmlFor: "login-password",
                            children: "كلمة المرور",
                          }),
                          e.jsxs("div", {
                            className: "relative",
                            children: [
                              e.jsx(p, {
                                id: "login-password",
                                type: o ? "text" : "password",
                                placeholder: "أدخل كلمة المرور",
                                value: i.password,
                                onChange: (t) =>
                                  N({ ...i, password: t.target.value }),
                                className: "pl-10",
                                required: !0,
                              }),
                              e.jsx("button", {
                                type: "button",
                                className:
                                  "absolute inset-y-0 left-0 pl-3 flex items-center",
                                onClick: () => c(!o),
                                children: o
                                  ? e.jsx(I, {
                                      className:
                                        "h-4 w-4 text-muted-foreground",
                                    })
                                  : e.jsx(M, {
                                      className:
                                        "h-4 w-4 text-muted-foreground",
                                    }),
                              }),
                              e.jsx(w, {
                                className:
                                  "absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none h-4 w-4 text-muted-foreground",
                              }),
                            ],
                          }),
                        ],
                      }),
                      e.jsx(y, {
                        type: "submit",
                        className:
                          "w-full bg-gold hover:bg-gold-dark text-gold-foreground",
                        disabled: h,
                        children: h ? "جاري تسجيل الدخول..." : "تسجيل الدخول",
                      }),
                    ],
                  }),
                }),
                e.jsx(D, {
                  value: "register",
                  children: e.jsxs("form", {
                    onSubmit: P,
                    className: "space-y-4",
                    children: [
                      e.jsxs("div", {
                        className: "grid grid-cols-2 gap-4",
                        children: [
                          e.jsxs("div", {
                            className: "space-y-2 order-1",
                            children: [
                              e.jsx(u, {
                                htmlFor: "first-name",
                                children: "الاسم الأول",
                              }),
                              e.jsxs("div", {
                                className: "relative",
                                children: [
                                  e.jsx(p, {
                                    id: "first-name",
                                    type: "text",
                                    placeholder: "الاسم الأول",
                                    value: n.firstName,
                                    onChange: (t) =>
                                      x({ ...n, firstName: t.target.value }),
                                    className: "pr-10",
                                    required: !0,
                                  }),
                                  e.jsx(R, {
                                    className:
                                      "absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none h-4 w-4 text-muted-foreground",
                                  }),
                                ],
                              }),
                            ],
                          }),
                          e.jsxs("div", {
                            className: "space-y-2 order-2",
                            children: [
                              e.jsx(u, {
                                htmlFor: "last-name",
                                children: "اسم العائلة",
                              }),
                              e.jsxs("div", {
                                className: "relative",
                                children: [
                                  e.jsx(p, {
                                    id: "last-name",
                                    type: "text",
                                    placeholder: "اسم العائلة",
                                    value: n.lastName,
                                    onChange: (t) =>
                                      x({ ...n, lastName: t.target.value }),
                                    className: "pr-10",
                                    required: !0,
                                  }),
                                  e.jsx(R, {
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
                          e.jsx(u, {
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
                                  n.contactType === "email"
                                    ? e.jsx(E, {
                                        className:
                                          "h-4 w-4 text-muted-foreground",
                                      })
                                    : e.jsx(O, {
                                        className:
                                          "h-4 w-4 text-muted-foreground",
                                      }),
                              }),
                              e.jsx(p, {
                                id: "register-contact",
                                type: "text",
                                placeholder:
                                  "أدخل البريد الإلكتروني أو رقم الهاتف",
                                value: n.contact,
                                onChange: (t) => $(t.target.value),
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
                          e.jsx(u, {
                            htmlFor: "register-password",
                            children: "كلمة المرور",
                          }),
                          e.jsxs("div", {
                            className: "relative",
                            children: [
                              e.jsx(p, {
                                id: "register-password",
                                type: o ? "text" : "password",
                                placeholder: "أدخل كلمة المرور",
                                value: n.password,
                                onChange: (t) =>
                                  x({ ...n, password: t.target.value }),
                                className: "pl-10",
                                required: !0,
                              }),
                              e.jsx("button", {
                                type: "button",
                                className:
                                  "absolute inset-y-0 left-0 pl-3 flex items-center",
                                onClick: () => c(!o),
                                children: o
                                  ? e.jsx(I, {
                                      className:
                                        "h-4 w-4 text-muted-foreground",
                                    })
                                  : e.jsx(M, {
                                      className:
                                        "h-4 w-4 text-muted-foreground",
                                    }),
                              }),
                              e.jsx(w, {
                                className:
                                  "absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none h-4 w-4 text-muted-foreground",
                              }),
                            ],
                          }),
                        ],
                      }),
                      e.jsx(y, {
                        type: "submit",
                        className:
                          "w-full bg-gold hover:bg-gold-dark text-gold-foreground",
                        disabled: h,
                        children: h ? "جاري إنشاء الحساب..." : "إنشاء حساب",
                      }),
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
export { me as A, oe as t, ne as u };
