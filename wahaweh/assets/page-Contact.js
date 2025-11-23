import { r as u, j as e } from "./react.js";
import { t as o } from "./comp-auth.js";
import { N as j } from "./comp-Navbar.js";
import { F as N } from "./comp-Footer.js";
import {
  L as l,
  I as d,
  R as b,
  p as x,
  T as v,
  B as y,
} from "./comp-ui.js";
import { p as h, o as p, u as w } from "./lucide-react.js";
import "./react-router-dom.js";
import "./react-dom.js";
import "./scheduler.js";
import "./react-router-D.js";
import "./@remix-run.js";
import "./comp-Logo.js";
import "./framer-motion.js";
import "./motion-dom.js";
import "./motion-utils.js";
import "./comp-VerificationBadge.js";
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
const C = () => {
    const [s, n] = u.useState(!1);
    return {
      sendMessage: async (a) => {
        n(!0);
        try {
          console.log("useContact: Sending message with data:", a);
          const r = await fetch("/api.php?action=send_message", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              name: a.name,
              email: a.email,
              phone: a.phone,
              message: a.message,
              contactMethod: a.contactMethod,
            }),
          });
          (console.log("useContact: Response status:", r.status),
            console.log(
              "useContact: Response headers:",
              Object.fromEntries(r.headers.entries()),
            ));
          const i = await r.json();
          if (
            (console.log("useContact: API response:", i), i.success && i.data)
          )
            return (
              o({ title: "تم الإرسال بنجاح! ✅", description: i.data.message }),
              !0
            );
          throw new Error(i.error || "فشل في إرسال الرسالة");
        } catch (r) {
          return (
            console.error("Contact error:", r),
            o({
              title: "خطأ في الإرسال ❌",
              description:
                r.message ||
                "حدث خطأ أثناء إرسال رسالتك. يرجى المحاولة مرة أخرى.",
              variant: "destructive",
            }),
            !1
          );
        } finally {
          n(!1);
        }
      },
      loading: s,
    };
  },
  ee = () => {
    const [s, n] = u.useState({
        name: "",
        email: "",
        phone: "",
        message: "",
        contactMethod: "phone",
      }),
      { sendMessage: c, loading: a } = C(),
      r = (t, m) => {
        n((f) => ({ ...f, [t]: m }));
      },
      i = () =>
        s.name.trim()
          ? s.phone.trim()
            ? s.message.trim()
              ? /^[0-9+\-\s()]{10,}$/.test(s.phone)
                ? s.email &&
                  s.email.trim() &&
                  !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.email)
                  ? (o({
                      title: "خطأ في البريد الإلكتروني",
                      description: "يرجى إدخال بريد إلكتروني صحيح",
                      variant: "destructive",
                    }),
                    !1)
                  : !0
                : (o({
                    title: "خطأ في رقم الهاتف",
                    description: "يرجى إدخال رقم هاتف صحيح",
                    variant: "destructive",
                  }),
                  !1)
              : (o({
                  title: "خطأ في البيانات",
                  description: "الرسالة مطلوبة",
                  variant: "destructive",
                }),
                !1)
            : (o({
                title: "خطأ في البيانات",
                description: "رقم الهاتف مطلوب",
                variant: "destructive",
              }),
              !1)
          : (o({
              title: "خطأ في البيانات",
              description: "الاسم مطلوب",
              variant: "destructive",
            }),
            !1),
      g = async (t) => {
        if ((t.preventDefault(), !i())) return;
        (await c(s)) &&
          n({
            name: "",
            email: "",
            phone: "",
            message: "",
            contactMethod: "phone",
          });
      };
    return e.jsxs("div", {
      className: "flex flex-col min-h-screen",
      children: [
        e.jsx(j, {}),
        e.jsx("main", {
          className: "flex-grow pt-28 pb-16",
          children: e.jsxs("div", {
            className: "container mx-auto px-4",
            children: [
              e.jsxs("div", {
                className: "text-center mb-12",
                children: [
                  e.jsx("h1", {
                    className: "text-4xl font-bold mb-4 text-foreground",
                    children: "تواصل معنا",
                  }),
                  e.jsx("p", {
                    className:
                      "text-muted-foreground max-w-2xl mx-auto text-lg",
                    children:
                      "نحن هنا للإجابة على جميع استفساراتك وملاحظاتك. تواصل معنا وسنقوم بالرد عليك في أقرب وقت ممكن",
                  }),
                ],
              }),
              e.jsxs("div", {
                className: "max-w-4xl mx-auto space-y-12",
                children: [
                  e.jsx("div", {
                    children: e.jsxs("div", {
                      className:
                        "bg-card border border-border rounded-xl p-8 shadow-lg",
                      children: [
                        e.jsx("h2", {
                          className:
                            "text-2xl font-bold mb-6 text-right text-foreground",
                          children: "أرسل لنا رسالة",
                        }),
                        e.jsxs("form", {
                          onSubmit: g,
                          className: "space-y-6",
                          children: [
                            e.jsxs("div", {
                              className: "text-right",
                              children: [
                                e.jsx(l, {
                                  htmlFor: "name",
                                  className:
                                    "block mb-2 font-medium text-foreground",
                                  children: "الاسم الكامل *",
                                }),
                                e.jsx(d, {
                                  id: "name",
                                  value: s.name,
                                  onChange: (t) => r("name", t.target.value),
                                  placeholder: "أدخل اسمك الكامل",
                                  className: "text-right",
                                  dir: "rtl",
                                  required: !0,
                                }),
                              ],
                            }),
                            e.jsxs("div", {
                              className: "text-right",
                              children: [
                                e.jsx(l, {
                                  htmlFor: "phone",
                                  className:
                                    "block mb-2 font-medium text-foreground",
                                  children: "رقم الهاتف *",
                                }),
                                e.jsx(d, {
                                  id: "phone",
                                  type: "tel",
                                  value: s.phone,
                                  onChange: (t) => r("phone", t.target.value),
                                  placeholder: "01xxxxxxxxx",
                                  className: "text-right",
                                  dir: "rtl",
                                  required: !0,
                                }),
                              ],
                            }),
                            e.jsxs("div", {
                              className: "text-right",
                              children: [
                                e.jsx(l, {
                                  htmlFor: "email",
                                  className:
                                    "block mb-2 font-medium text-foreground",
                                  children: "البريد الإلكتروني (اختياري)",
                                }),
                                e.jsx(d, {
                                  id: "email",
                                  type: "email",
                                  value: s.email,
                                  onChange: (t) => r("email", t.target.value),
                                  placeholder: "example@email.com",
                                  className: "text-right",
                                  dir: "rtl",
                                }),
                              ],
                            }),
                            e.jsxs("div", {
                              className: "text-right",
                              children: [
                                e.jsx(l, {
                                  className:
                                    "block mb-3 font-medium text-foreground",
                                  children: "طريقة التواصل المفضلة *",
                                }),
                                e.jsxs(b, {
                                  value: s.contactMethod,
                                  onValueChange: (t) => r("contactMethod", t),
                                  className: "space-y-3",
                                  children: [
                                    e.jsxs("div", {
                                      className:
                                        "flex items-center space-x-3 rtl:space-x-reverse",
                                      children: [
                                        e.jsx(x, {
                                          value: "phone",
                                          id: "contact-phone",
                                        }),
                                        e.jsxs(l, {
                                          htmlFor: "contact-phone",
                                          className:
                                            "flex items-center gap-2 cursor-pointer",
                                          children: [
                                            e.jsx(h, {
                                              className: "h-4 w-4 text-primary",
                                            }),
                                            "الهاتف",
                                          ],
                                        }),
                                      ],
                                    }),
                                    e.jsxs("div", {
                                      className:
                                        "flex items-center space-x-3 rtl:space-x-reverse",
                                      children: [
                                        e.jsx(x, {
                                          value: "email",
                                          id: "contact-email",
                                        }),
                                        e.jsxs(l, {
                                          htmlFor: "contact-email",
                                          className:
                                            "flex items-center gap-2 cursor-pointer",
                                          children: [
                                            e.jsx(p, {
                                              className:
                                                "h-4 w-4 text-blue-600",
                                            }),
                                            "البريد الإلكتروني",
                                          ],
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            e.jsxs("div", {
                              className: "text-right",
                              children: [
                                e.jsx(l, {
                                  htmlFor: "message",
                                  className:
                                    "block mb-2 font-medium text-foreground",
                                  children: "رسالتك *",
                                }),
                                e.jsx(v, {
                                  id: "message",
                                  value: s.message,
                                  onChange: (t) => r("message", t.target.value),
                                  placeholder: "اكتب رسالتك أو استفسارك هنا...",
                                  className:
                                    "min-h-[120px] text-right resize-none",
                                  dir: "rtl",
                                  required: !0,
                                }),
                              ],
                            }),
                            e.jsx(y, {
                              type: "submit",
                              className:
                                "w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 text-lg",
                              disabled: a,
                              children: a
                                ? e.jsxs(e.Fragment, {
                                    children: [
                                      e.jsx("div", {
                                        className:
                                          "animate-spin rounded-full h-4 w-4 border-b-2 border-current ml-2",
                                      }),
                                      "جاري الإرسال...",
                                    ],
                                  })
                                : "إرسال الرسالة",
                            }),
                          ],
                        }),
                      ],
                    }),
                  }),
                  e.jsx("div", {
                    children: e.jsxs("div", {
                      className:
                        "bg-card border border-border rounded-xl p-8 shadow-lg text-right",
                      children: [
                        e.jsx("h2", {
                          className: "text-2xl font-bold mb-8 text-foreground",
                          children: "معلومات التواصل",
                        }),
                        e.jsxs("div", {
                          className: "space-y-8",
                          children: [
                            e.jsxs("div", {
                              className: "flex items-start justify-end",
                              children: [
                                e.jsxs("div", {
                                  className: "text-right",
                                  children: [
                                    e.jsx("h3", {
                                      className:
                                        "font-bold text-lg mb-2 text-foreground",
                                      children: "العنوان",
                                    }),
                                    e.jsxs("p", {
                                      className:
                                        "text-muted-foreground leading-relaxed",
                                      children: [
                                        "قريباً جداً",
                                        e.jsx("br", {}),
                                        "حاليًا نوفر التوصيل فقط داخل دمنهور.",
                                      ],
                                    }),
                                  ],
                                }),
                                e.jsx("div", {
                                  className:
                                    "rounded-full bg-primary/10 p-4 ml-4 flex-shrink-0",
                                  children: e.jsx(w, {
                                    className: "h-6 w-6 text-primary",
                                  }),
                                }),
                              ],
                            }),
                            e.jsxs("div", {
                              className: "flex items-center justify-end",
                              children: [
                                e.jsxs("div", {
                                  className: "text-right",
                                  children: [
                                    e.jsx("h3", {
                                      className:
                                        "font-bold text-lg mb-2 text-foreground",
                                      children: "البريد الإلكتروني",
                                    }),
                                    e.jsx("p", {
                                      className: "text-muted-foreground",
                                      children: "wahaweh.eg@gmail.com",
                                    }),
                                  ],
                                }),
                                e.jsx("div", {
                                  className:
                                    "rounded-full bg-primary/10 p-4 ml-4 flex-shrink-0",
                                  children: e.jsx(p, {
                                    className: "h-6 w-6 text-primary",
                                  }),
                                }),
                              ],
                            }),
                            e.jsxs("div", {
                              className: "flex items-center justify-end",
                              children: [
                                e.jsxs("div", {
                                  className: "text-right",
                                  children: [
                                    e.jsx("h3", {
                                      className:
                                        "font-bold text-lg mb-2 text-foreground",
                                      children: "رقم الهاتف",
                                    }),
                                    e.jsx("p", {
                                      className:
                                        "text-muted-foreground font-mono",
                                      children: "0155 68 68 416",
                                    }),
                                  ],
                                }),
                                e.jsx("div", {
                                  className:
                                    "rounded-full bg-primary/10 p-4 ml-4 flex-shrink-0",
                                  children: e.jsx(h, {
                                    className: "h-6 w-6 text-primary",
                                  }),
                                }),
                              ],
                            }),
                          ],
                        }),
                        e.jsxs("div", {
                          className: "mt-10 pt-8 border-t border-border",
                          children: [
                            e.jsx("h3", {
                              className:
                                "font-bold text-lg mb-6 text-foreground",
                              children: "ساعات العمل",
                            }),
                            e.jsxs("div", {
                              className: "space-y-4",
                              children: [
                                e.jsxs("div", {
                                  className:
                                    "flex justify-between items-center p-3 bg-muted/50 rounded-lg",
                                  children: [
                                    e.jsx("span", {
                                      className: "text-muted-foreground",
                                      children: "من الساعة 1:00 ص حتى 12:00 م",
                                    }),
                                    e.jsx("span", {
                                      className:
                                        "font-semibold text-foreground",
                                      children: "السبت - الخميس",
                                    }),
                                  ],
                                }),
                                e.jsxs("div", {
                                  className:
                                    "flex justify-between items-center p-3 bg-muted/50 rounded-lg",
                                  children: [
                                    e.jsx("span", {
                                      className: "text-muted-foreground",
                                      children: "من الساعة 2:00 ص حتى 12:00 م",
                                    }),
                                    e.jsx("span", {
                                      className:
                                        "font-semibold text-foreground",
                                      children: "الجمعة",
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          ],
                        }),
                        e.jsx("div", {
                          className:
                            "mt-8 p-4 bg-primary/5 border border-primary/20 rounded-lg",
                          children: e.jsx("p", {
                            className:
                              "text-sm text-primary font-medium text-center",
                            children:
                              "سنقوم بالرد على رسالتك خلال 24 ساعة كحد أقصى",
                          }),
                        }),
                      ],
                    }),
                  }),
                ],
              }),
            ],
          }),
        }),
        e.jsx(N, {}),
      ],
    });
  };
export { ee as default };
