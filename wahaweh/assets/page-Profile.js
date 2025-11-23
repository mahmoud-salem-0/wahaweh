import { r as a, j as e } from "./react.js";
import { u as V, N as T } from "./comp-Navbar.js";
import { F as C } from "./comp-Footer.js";
import {
  C as y,
  a as k,
  b as U,
  c as L,
  e as w,
  B as v,
  l as $,
  m as q,
  n as M,
  o as D,
  L as x,
  I as z,
} from "./comp-ui.js";
import { J as i } from "./sonner.js";
import { V as G } from "./comp-VerificationBadge.js";
import { L as H } from "./comp-LogoAnimation.js";
import { u as K } from "./page-Order.js";
import { A as Q, m as W } from "./framer-motion.js";
import { n as X } from "./lucide-react.js";
import "./react-router-dom.js";
import "./react-dom.js";
import "./scheduler.js";
import "./react-router-D.js";
import "./@remix-run.js";
import "./comp-Logo.js";
import "./comp-auth.js";
import "./@radix-ui.js";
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
import "./comp-MenuCard.js";
import "./comp-LazyImage.js";
import "./comp-OrderForm.js";
import "./comp-cart.js";
import "./comp-ScrollAnimation.js";
import "./comp-PopularDishes.js";
import "./motion-dom.js";
import "./motion-utils.js";
const Y = (s) => {
  const [f, t] = a.useState(null),
    [g, P] = a.useState(!1),
    [_, c] = a.useState(null),
    h = async () => {
      if (!s) {
        console.log("useUserProfile: No userId provided");
        return;
      }
      try {
        (P(!0), c(null));
        const o = localStorage.getItem("auth_token");
        console.log(
          "useUserProfile: Fetching profile for userId:",
          s,
          "with token:",
          o ? "present" : "missing",
        );
        const d = await fetch("/api.php?action=get_user_profile", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${o}`,
          },
        });
        console.log("useUserProfile: Response status:", d.status);
        let r;
        const n = await d.text();
        try {
          r = JSON.parse(n);
        } catch {
          (console.error("useUserProfile: Failed to parse JSON response:", n),
            c("خطأ في استجابة الخادم"));
          return;
        }
        (console.log("useUserProfile: Full API response:", r),
          r.success !== !1 && r.data
            ? (console.log("useUserProfile: Profile data received:", r.data),
              t(r.data),
              localStorage.setItem("user_data", JSON.stringify(r.data)))
            : r.success !== !1 && r.id
              ? (console.log("useUserProfile: Direct profile data:", r),
                t(r),
                localStorage.setItem("user_data", JSON.stringify(r)))
              : (console.error("useUserProfile: API error:", r.error),
                c(r.error || "خطأ في جلب الملف الشخصي")));
      } catch (o) {
        (console.error("useUserProfile: Fetch error:", o),
          c("خطأ في الاتصال بالخادم"));
      } finally {
        P(!1);
      }
    },
    S = async (o) => {
      if (!s) return (i.error("يجب تسجيل الدخول أولاً"), !1);
      try {
        const d = localStorage.getItem("auth_token"),
          r = await fetch("/api.php?action=update_user_profile", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${d}`,
            },
            body: JSON.stringify({
              first_name: o.first_name,
              last_name: o.last_name,
              phone: o.phone,
            }),
          });
        let n;
        const p = await r.text();
        try {
          n = JSON.parse(p);
        } catch {
          return (
            console.error(
              "useUserProfile: Failed to parse update response:",
              p,
            ),
            i.error("خطأ في استجابة الخادم"),
            !1
          );
        }
        if (n.success) {
          i.success("تم تحديث الملف الشخصي بنجاح!");
          const u = localStorage.getItem("user_data");
          if (u)
            try {
              const m = JSON.parse(u),
                j = {
                  ...m,
                  first_name: o.first_name,
                  last_name: o.last_name,
                  phone: o.phone || m.phone,
                };
              localStorage.setItem("user_data", JSON.stringify(j));
            } catch (m) {
              console.error("Error updating localStorage:", m);
            }
          return (
            await h(),
            setTimeout(() => {
              window.location.reload();
            }, 1e3),
            !0
          );
        } else return (i.error(n.error || "خطأ في تحديث الملف الشخصي"), !1);
      } catch {
        return (i.error("خطأ في الاتصال بالخادم"), !1);
      }
    };
  return (
    a.useEffect(() => {
      s && h();
    }, [s]),
    { profile: f, loading: g, error: _, fetchProfile: h, updateProfile: S }
  );
};
function Oe() {
  const { user: s, isLoggedIn: f } = V(),
    { profile: t, loading: g, updateProfile: P } = Y(s == null ? void 0 : s.id),
    [_, c] = a.useState(!1),
    [h, S] = a.useState("profile"),
    o = K(),
    [d, r] = a.useState(""),
    [n, p] = a.useState(""),
    [u, m] = a.useState(""),
    [j, F] = a.useState(!1),
    [N, I] = a.useState(""),
    [J, A] = a.useState(""),
    [E, O] = a.useState(!1);
  a.useEffect(() => {
    t
      ? (r(t.first_name || ""), p(t.last_name || ""), m(t.phone || ""))
      : s && (r(s.first_name || ""), p(s.last_name || ""), m(s.phone || ""));
  }, [t, s]);
  const B = async (l) => {
      if ((l.preventDefault(), !N.trim())) {
        i.error("يرجى إدخال كلمة السر الجديدة");
        return;
      }
      if (N.length < 6) {
        i.error("كلمة السر يجب أن تكون 6 أحرف على الأقل");
        return;
      }
      if (N !== J) {
        i.error("كلمة السر الجديدة غير متطابقة");
        return;
      }
      try {
        (O(!0),
          await new Promise((b) => setTimeout(b, 1500)),
          i.success("تم إعادة تعيين كلمة السر بنجاح"),
          I(""),
          A(""),
          F(!1));
      } catch {
        i.error("حدث خطأ في إعادة تعيين كلمة السر");
      } finally {
        O(!1);
      }
    },
    R = async (l) => {
      l !== h &&
        (c(!0),
        await new Promise((b) => setTimeout(b, 200)),
        S(l),
        setTimeout(() => {
          c(!1);
        }, 300));
    };
  return !f && !g
    ? e.jsxs("div", {
        className: "flex flex-col min-h-screen",
        children: [
          e.jsx(T, {}),
          e.jsx("main", {
            className: "flex-grow pt-28 pb-16",
            children: e.jsx("div", {
              className: "container mx-auto px-4",
              children: e.jsxs(y, {
                className: "max-w-md mx-auto",
                children: [
                  e.jsxs(k, {
                    children: [
                      e.jsx(U, {
                        className: "text-center text-gold",
                        children: "الملف الشخصي",
                      }),
                      e.jsx(L, {
                        className: "text-center",
                        children:
                          "يجب تسجيل الدخول أولاً للوصول إلى ملفك الشخصي",
                      }),
                    ],
                  }),
                  e.jsx(w, {
                    className: "space-y-4",
                    children: e.jsx(v, {
                      onClick: () => (window.location.href = "/"),
                      variant: "outline",
                      className: "w-full",
                      children: "العودة للرئيسية",
                    }),
                  }),
                ],
              }),
            }),
          }),
          e.jsx(C, {}),
        ],
      })
    : g
      ? e.jsxs("div", {
          className: "flex flex-col min-h-screen",
          children: [
            e.jsx(T, {}),
            e.jsx("main", {
              className: "flex-grow pt-28 pb-16",
              children: e.jsx("div", {
                className: "container mx-auto px-4",
                children: e.jsx("div", {
                  className: "flex items-center justify-center h-64",
                  children: e.jsx("div", {
                    className: "text-lg",
                    children: "جاري التحميل...",
                  }),
                }),
              }),
            }),
            e.jsx(C, {}),
          ],
        })
      : e.jsxs("div", {
          className: "flex flex-col min-h-screen",
          children: [
            e.jsx(T, {}),
            e.jsx(Q, {
              children:
                _ &&
                e.jsx(W.div, {
                  initial: { opacity: 0 },
                  animate: { opacity: 1 },
                  exit: { opacity: 0 },
                  className:
                    "fixed inset-0 z-30 flex items-center justify-center pointer-events-none bg-background/80 backdrop-blur-sm",
                  children: e.jsx(H, { isActive: !0, size: o ? "xl" : "2xl" }),
                }),
            }),
            e.jsx("main", {
              className: "flex-grow pt-28 pb-16",
              children: e.jsxs("div", {
                className: "container mx-auto px-4",
                children: [
                  e.jsxs("h1", {
                    className:
                      "text-3xl font-bold mb-8 text-center flex items-center justify-center gap-2",
                    children: [
                      s != null && s.first_name && s != null && s.last_name
                        ? `${s.first_name} ${s.last_name}`
                        : "حسابي",
                      e.jsx(G, {
                        isVerified:
                          (s == null ? void 0 : s.verification_status) ===
                          "verified",
                        size: "lg",
                        className: "mr-2",
                      }),
                    ],
                  }),
                  e.jsx("div", {
                    className: "max-w-4xl mx-auto",
                    children: e.jsxs($, {
                      value: h,
                      onValueChange: R,
                      className: "w-full",
                      children: [
                        e.jsx(q, {
                          className:
                            "inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground mb-8 w-auto",
                          children: e.jsx(M, {
                            value: "profile",
                            className: "px-4",
                            children: "حسابي",
                          }),
                        }),
                        e.jsx(D, {
                          value: "profile",
                          children: e.jsxs("div", {
                            className: "space-y-6",
                            children: [
                              !f &&
                                e.jsx(y, {
                                  className: "border-amber-200 bg-amber-50",
                                  children: e.jsx(w, {
                                    className: "p-4",
                                    children: e.jsxs("div", {
                                      className: "text-center space-y-4",
                                      children: [
                                        e.jsx("p", {
                                          className: "text-amber-800",
                                          children:
                                            "يرجى تسجيل الدخول للوصول إلى الملف الشخصي",
                                        }),
                                        e.jsx(v, {
                                          onClick: () =>
                                            (window.location.href = "/"),
                                          className:
                                            "bg-gold hover:bg-gold-dark text-gold-foreground",
                                          children: "العودة للصفحة الرئيسية",
                                        }),
                                      ],
                                    }),
                                  }),
                                }),
                              e.jsxs(y, {
                                children: [
                                  e.jsxs(k, {
                                    children: [
                                      e.jsx(U, {
                                        className: "text-right",
                                        children: "المعلومات الشخصية",
                                      }),
                                      e.jsx(L, {
                                        className: "text-right",
                                        children:
                                          "معلوماتك الشخصية (للقراءة فقط)",
                                      }),
                                    ],
                                  }),
                                  e.jsxs(w, {
                                    className: "space-y-6",
                                    children: [
                                      e.jsxs("div", {
                                        className: "space-y-2 text-right",
                                        children: [
                                          e.jsx(x, {
                                            className:
                                              "text-sm font-medium text-muted-foreground",
                                            children: "رقم الحساب",
                                          }),
                                          e.jsx("div", {
                                            className:
                                              "flex items-center justify-center p-3 bg-primary/10 rounded-lg border border-primary/20",
                                            children: e.jsxs("span", {
                                              className:
                                                "text-lg font-bold text-primary",
                                              dir: "ltr",
                                              children: [
                                                "#",
                                                (s == null ? void 0 : s.id) ||
                                                  (t == null ? void 0 : t.id),
                                              ],
                                            }),
                                          }),
                                        ],
                                      }),
                                      ((s == null ? void 0 : s.email) ||
                                        (t == null ? void 0 : t.email)) &&
                                        e.jsxs("div", {
                                          className: "space-y-2 text-right",
                                          children: [
                                            e.jsx(x, {
                                              className:
                                                "text-sm font-medium text-muted-foreground",
                                              children: "البريد الإلكتروني",
                                            }),
                                            e.jsx("div", {
                                              className:
                                                "p-3 bg-muted/50 rounded-lg border",
                                              children: e.jsx("span", {
                                                className: "text-foreground",
                                                dir: "ltr",
                                                children:
                                                  (s == null
                                                    ? void 0
                                                    : s.email) ||
                                                  (t == null
                                                    ? void 0
                                                    : t.email),
                                              }),
                                            }),
                                          ],
                                        }),
                                      (u ||
                                        (s == null ? void 0 : s.phone) ||
                                        (t == null ? void 0 : t.phone)) &&
                                        e.jsxs("div", {
                                          className: "space-y-2 text-right",
                                          children: [
                                            e.jsx(x, {
                                              className:
                                                "text-sm font-medium text-muted-foreground",
                                              children: "رقم الهاتف",
                                            }),
                                            e.jsx("div", {
                                              className:
                                                "p-3 bg-muted/50 rounded-lg border",
                                              children: e.jsx("span", {
                                                className: "text-foreground",
                                                dir: "ltr",
                                                children:
                                                  u ||
                                                  (s == null
                                                    ? void 0
                                                    : s.phone) ||
                                                  (t == null
                                                    ? void 0
                                                    : t.phone),
                                              }),
                                            }),
                                          ],
                                        }),
                                      e.jsxs("div", {
                                        className:
                                          "grid grid-cols-1 md:grid-cols-2 gap-4",
                                        children: [
                                          e.jsxs("div", {
                                            className: "space-y-2 text-right",
                                            children: [
                                              e.jsx(x, {
                                                className:
                                                  "text-sm font-medium text-muted-foreground",
                                                children: "الاسم الأول",
                                              }),
                                              e.jsx("div", {
                                                className:
                                                  "p-3 bg-muted/50 rounded-lg border",
                                                children: e.jsx("span", {
                                                  className: "text-foreground",
                                                  children:
                                                    d ||
                                                    (s == null
                                                      ? void 0
                                                      : s.first_name) ||
                                                    (t == null
                                                      ? void 0
                                                      : t.first_name) ||
                                                    "غير محدد",
                                                }),
                                              }),
                                            ],
                                          }),
                                          e.jsxs("div", {
                                            className: "space-y-2 text-right",
                                            children: [
                                              e.jsx(x, {
                                                className:
                                                  "text-sm font-medium text-muted-foreground",
                                                children: "اسم العائلة",
                                              }),
                                              e.jsx("div", {
                                                className:
                                                  "p-3 bg-muted/50 rounded-lg border",
                                                children: e.jsx("span", {
                                                  className: "text-foreground",
                                                  children:
                                                    n ||
                                                    (s == null
                                                      ? void 0
                                                      : s.last_name) ||
                                                    (t == null
                                                      ? void 0
                                                      : t.last_name) ||
                                                    "غير محدد",
                                                }),
                                              }),
                                            ],
                                          }),
                                        ],
                                      }),
                                      e.jsx("div", {
                                        className:
                                          "p-4 bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg border border-primary/20 shadow-sm",
                                        children: e.jsxs("div", {
                                          className: "text-center space-y-3",
                                          children: [
                                            e.jsx("p", {
                                              className:
                                                "text-sm font-medium text-primary",
                                              children:
                                                "💫 لتعديل المعلومات الشخصية أو حذفها يرجى التواصل مع الإدارة ❤️",
                                            }),
                                            e.jsx(v, {
                                              onClick: () =>
                                                (window.location.href =
                                                  "/contact"),
                                              className:
                                                "bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2 text-sm font-medium",
                                              size: "sm",
                                              children: "تواصل معنا مباشرة",
                                            }),
                                          ],
                                        }),
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              e.jsx("div", {
                                className: "text-center mt-4",
                                children: e.jsx("button", {
                                  type: "button",
                                  onClick: () => F(!j),
                                  className:
                                    "text-sm text-gold hover:text-gold-dark underline",
                                  children: "هل نسيت كلمة السر؟",
                                }),
                              }),
                              j &&
                                e.jsxs(y, {
                                  className: "mt-4",
                                  children: [
                                    e.jsxs(k, {
                                      children: [
                                        e.jsxs(U, {
                                          className:
                                            "text-right flex items-center gap-2",
                                          children: [
                                            e.jsx(X, { className: "h-5 w-5" }),
                                            "إعادة تعيين كلمة السر",
                                          ],
                                        }),
                                        e.jsx(L, {
                                          className: "text-right",
                                          children:
                                            "قم بإدخال كلمة السر الجديدة",
                                        }),
                                      ],
                                    }),
                                    e.jsx(w, {
                                      children: e.jsxs("form", {
                                        onSubmit: B,
                                        className: "space-y-4",
                                        children: [
                                          e.jsxs("div", {
                                            className: "space-y-2 text-right",
                                            children: [
                                              e.jsx(x, {
                                                htmlFor: "newPassword",
                                                children: "كلمة السر الجديدة *",
                                              }),
                                              e.jsx(z, {
                                                id: "newPassword",
                                                type: "password",
                                                value: N,
                                                onChange: (l) =>
                                                  I(l.target.value),
                                                placeholder:
                                                  "أدخل كلمة السر الجديدة (6 أحرف على الأقل)",
                                                className: "text-right",
                                                dir: "rtl",
                                                required: !0,
                                                minLength: 6,
                                              }),
                                            ],
                                          }),
                                          e.jsxs("div", {
                                            className: "space-y-2 text-right",
                                            children: [
                                              e.jsx(x, {
                                                htmlFor: "confirmPassword",
                                                children:
                                                  "تأكيد كلمة السر الجديدة *",
                                              }),
                                              e.jsx(z, {
                                                id: "confirmPassword",
                                                type: "password",
                                                value: J,
                                                onChange: (l) =>
                                                  A(l.target.value),
                                                placeholder:
                                                  "أعد كتابة كلمة السر الجديدة",
                                                className: "text-right",
                                                dir: "rtl",
                                                required: !0,
                                              }),
                                            ],
                                          }),
                                          e.jsx(v, {
                                            type: "submit",
                                            disabled: E,
                                            className:
                                              "w-full bg-gold hover:bg-gold-dark text-gold-foreground",
                                            children: E
                                              ? "جاري التحديث..."
                                              : "إعادة تعيين كلمة السر",
                                          }),
                                        ],
                                      }),
                                    }),
                                  ],
                                }),
                            ],
                          }),
                        }),
                      ],
                    }),
                  }),
                ],
              }),
            }),
            e.jsx(C, {}),
          ],
        });
}
export { Oe as default };
