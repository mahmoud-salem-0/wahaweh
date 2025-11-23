import { j as s } from "./react.js";
import { N as i } from "./comp-Navbar.js";
import { F as l } from "./comp-Footer.js";
import { S as e } from "./comp-ScrollAnimation.js";
import { m as r } from "./framer-motion.js";
import { J as d, K as a, E as t, n as c } from "./lucide-react.js";
import "./react-router-dom.js";
import "./react-dom.js";
import "./scheduler.js";
import "./react-router-D.js";
import "./@remix-run.js";
import "./comp-ui.js";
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
import "./comp-Logo.js";
import "./comp-VerificationBadge.js";
import "./motion-dom.js";
import "./motion-utils.js";
const n = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.3, ease: "easeOut" } },
  },
  C = () =>
    s.jsxs(r.div, {
      initial: "hidden",
      animate: "visible",
      variants: n,
      className: "flex flex-col min-h-screen",
      children: [
        s.jsx(i, {}),
        s.jsx("section", {
          className: "pt-32 pb-16",
          children: s.jsxs("div", {
            className: "container mx-auto px-4",
            children: [
              s.jsx(e, {
                direction: "up",
                delay: 0.1,
                children: s.jsxs("div", {
                  className: "text-center mb-12",
                  children: [
                    s.jsx(d, { className: "h-16 w-16 text-gold mx-auto mb-4" }),
                    s.jsxs("h1", {
                      className: "text-4xl md:text-6xl font-bold mb-6",
                      children: [
                        "سياسة ",
                        s.jsx("span", {
                          className: "gold-gradient-text",
                          children: "الخصوصية",
                        }),
                      ],
                    }),
                    s.jsx("p", {
                      className:
                        "text-xl text-muted-foreground max-w-2xl mx-auto",
                      children: "نحن ملتزمون بحماية خصوصيتك وبياناتك الشخصية",
                    }),
                  ],
                }),
              }),
              s.jsx("div", {
                className: "max-w-4xl mx-auto",
                children: s.jsxs("div", {
                  className: "grid gap-8",
                  children: [
                    s.jsx(e, {
                      direction: "up",
                      delay: 0.2,
                      children: s.jsxs("div", {
                        className: "bg-card rounded-lg p-6 border",
                        children: [
                          s.jsxs("div", {
                            className: "flex items-center gap-3 mb-4",
                            children: [
                              s.jsx(a, { className: "h-6 w-6 text-gold" }),
                              s.jsx("h2", {
                                className: "text-2xl font-bold",
                                children: "البيانات التي نجمعها",
                              }),
                            ],
                          }),
                          s.jsxs("div", {
                            className: "space-y-4 text-muted-foreground",
                            children: [
                              s.jsx("p", {
                                children:
                                  "نقوم بجمع البيانات التالية عند استخدامك لخدماتنا:",
                              }),
                              s.jsxs("ul", {
                                className:
                                  "list-disc list-inside space-y-2 mr-4",
                                children: [
                                  s.jsx("li", {
                                    children:
                                      "معلومات الحساب: الاسم، البريد الإلكتروني، رقم الهاتف",
                                  }),
                                  s.jsx("li", {
                                    children:
                                      "معلومات الطلبات: عنوان التوصيل، تفاصيل الطلب",
                                  }),
                                  s.jsx("li", {
                                    children:
                                      "معلومات الدفع: تتم معالجتها بشكل آمن عبر مقدمي الخدمة المعتمدين",
                                  }),
                                  s.jsx("li", {
                                    children:
                                      "بيانات الاستخدام: كيفية استخدامك للموقع والتطبيق",
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                    s.jsx(e, {
                      direction: "up",
                      delay: 0.3,
                      children: s.jsxs("div", {
                        className: "bg-card rounded-lg p-6 border",
                        children: [
                          s.jsxs("div", {
                            className: "flex items-center gap-3 mb-4",
                            children: [
                              s.jsx(t, { className: "h-6 w-6 text-gold" }),
                              s.jsx("h2", {
                                className: "text-2xl font-bold",
                                children: "كيف نستخدم بياناتك",
                              }),
                            ],
                          }),
                          s.jsxs("div", {
                            className: "space-y-4 text-muted-foreground",
                            children: [
                              s.jsx("p", {
                                children:
                                  "نستخدم بياناتك الشخصية للأغراض التالية:",
                              }),
                              s.jsxs("ul", {
                                className:
                                  "list-disc list-inside space-y-2 mr-4",
                                children: [
                                  s.jsx("li", {
                                    children: "معالجة وتنفيذ طلباتك",
                                  }),
                                  s.jsx("li", {
                                    children:
                                      "تحسين خدماتنا وتطوير منتجات جديدة",
                                  }),
                                  s.jsx("li", {
                                    children:
                                      "التواصل معك بخصوص طلباتك أو خدماتنا",
                                  }),
                                  s.jsx("li", {
                                    children: "إرسال عروض خاصة (بموافقتك)",
                                  }),
                                  s.jsx("li", {
                                    children: "ضمان أمان وحماية منصتنا",
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                    s.jsx(e, {
                      direction: "up",
                      delay: 0.4,
                      children: s.jsxs("div", {
                        className: "bg-card rounded-lg p-6 border",
                        children: [
                          s.jsxs("div", {
                            className: "flex items-center gap-3 mb-4",
                            children: [
                              s.jsx(c, { className: "h-6 w-6 text-gold" }),
                              s.jsx("h2", {
                                className: "text-2xl font-bold",
                                children: "حماية البيانات",
                              }),
                            ],
                          }),
                          s.jsxs("div", {
                            className: "space-y-4 text-muted-foreground",
                            children: [
                              s.jsx("p", {
                                children:
                                  "نتخذ تدابير أمنية صارمة لحماية بياناتك:",
                              }),
                              s.jsxs("ul", {
                                className:
                                  "list-disc list-inside space-y-2 mr-4",
                                children: [
                                  s.jsx("li", {
                                    children:
                                      "تشفير البيانات أثناء النقل والتخزين",
                                  }),
                                  s.jsx("li", {
                                    children:
                                      "الوصول المحدود للبيانات للموظفين المخولين فقط",
                                  }),
                                  s.jsx("li", {
                                    children: "مراجعة دورية لأنظمة الأمان",
                                  }),
                                  s.jsx("li", {
                                    children: "استخدام خوادم آمنة ومعتمدة",
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                    s.jsx(e, {
                      direction: "up",
                      delay: 0.5,
                      children: s.jsxs("div", {
                        className: "bg-card rounded-lg p-6 border",
                        children: [
                          s.jsx("h2", {
                            className: "text-2xl font-bold mb-4",
                            children: "حقوقك",
                          }),
                          s.jsxs("div", {
                            className: "space-y-4 text-muted-foreground",
                            children: [
                              s.jsx("p", { children: "لديك الحق في:" }),
                              s.jsxs("ul", {
                                className:
                                  "list-disc list-inside space-y-2 mr-4",
                                children: [
                                  s.jsx("li", {
                                    children: "الوصول إلى بياناتك الشخصية",
                                  }),
                                  s.jsx("li", {
                                    children: "تصحيح أي معلومات غير دقيقة",
                                  }),
                                  s.jsx("li", {
                                    children: "حذف بياناتك (في ظروف معينة)",
                                  }),
                                  s.jsx("li", {
                                    children: "الاعتراض على معالجة بياناتك",
                                  }),
                                  s.jsx("li", {
                                    children: "نقل بياناتك إلى خدمة أخرى",
                                  }),
                                ],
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
        s.jsx(l, {}),
      ],
    });
export { C as default };
