import { j as s } from "./react.js";
import { N as i } from "./comp-Navbar.js";
import { F as l } from "./comp-Footer.js";
import { S as e } from "./comp-ScrollAnimation.js";
import { m as r } from "./framer-motion.js";
import { O as d, k as c, V as t, W as a } from "./lucide-react.js";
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
  H = () =>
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
                        "شروط ",
                        s.jsx("span", {
                          className: "gold-gradient-text",
                          children: "الاستخدام",
                        }),
                      ],
                    }),
                    s.jsx("p", {
                      className:
                        "text-xl text-muted-foreground max-w-2xl mx-auto",
                      children: "الشروط والأحكام الخاصة باستخدام خدماتنا",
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
                              s.jsx(c, { className: "h-6 w-6 text-gold" }),
                              s.jsx("h2", {
                                className: "text-2xl font-bold",
                                children: "قبول الشروط",
                              }),
                            ],
                          }),
                          s.jsxs("div", {
                            className: "space-y-4 text-muted-foreground",
                            children: [
                              s.jsx("p", {
                                children:
                                  "باستخدامك لموقع وحاويح أو تطبيقنا، فإنك توافق على الالتزام بهذه الشروط والأحكام. إذا كنت لا توافق على أي من هذه الشروط، يرجى عدم استخدام خدماتنا.",
                              }),
                              s.jsx("p", {
                                children:
                                  "نحتفظ بالحق في تعديل هذه الشروط في أي وقت، وسيتم إشعارك بأي تغييرات مهمة.",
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
                                children: "الخدمات المقدمة",
                              }),
                            ],
                          }),
                          s.jsxs("div", {
                            className: "space-y-4 text-muted-foreground",
                            children: [
                              s.jsx("p", {
                                children: "نقدم خدمات توصيل الطعام التي تشمل:",
                              }),
                              s.jsxs("ul", {
                                className:
                                  "list-disc list-inside space-y-2 mr-4",
                                children: [
                                  s.jsx("li", {
                                    children: "عرض قوائم الطعام والأسعار",
                                  }),
                                  s.jsx("li", {
                                    children: "استقبال ومعالجة الطلبات",
                                  }),
                                  s.jsx("li", {
                                    children: "تحضير وتوصيل الطعام",
                                  }),
                                  s.jsx("li", {
                                    children: "خدمة العملاء والدعم الفني",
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
                          s.jsx("h2", {
                            className: "text-2xl font-bold mb-4",
                            children: "التزامات المستخدم",
                          }),
                          s.jsxs("div", {
                            className: "space-y-4 text-muted-foreground",
                            children: [
                              s.jsx("p", { children: "يتوجب على المستخدم:" }),
                              s.jsxs("ul", {
                                className:
                                  "list-disc list-inside space-y-2 mr-4",
                                children: [
                                  s.jsx("li", {
                                    children: "تقديم معلومات دقيقة وصحيحة",
                                  }),
                                  s.jsx("li", {
                                    children: "الحفاظ على سرية بيانات الحساب",
                                  }),
                                  s.jsx("li", {
                                    children:
                                      "عدم استخدام الخدمة لأغراض غير قانونية",
                                  }),
                                  s.jsx("li", {
                                    children: "احترام حقوق الملكية الفكرية",
                                  }),
                                  s.jsx("li", {
                                    children:
                                      "الالتزام بآداب التعامل مع فريق العمل",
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
                            children: "الطلبات والدفع",
                          }),
                          s.jsx("div", {
                            className: "space-y-4 text-muted-foreground",
                            children: s.jsxs("ul", {
                              className: "list-disc list-inside space-y-2 mr-4",
                              children: [
                                s.jsx("li", {
                                  children:
                                    "جميع الأسعار شاملة ضريبة القيمة المضافة",
                                }),
                                s.jsx("li", {
                                  children:
                                    "يتم تأكيد الطلب بعد إتمام عملية الدفع",
                                }),
                                s.jsx("li", {
                                  children:
                                    "أوقات التوصيل تقديرية وقد تختلف حسب الظروف",
                                }),
                                s.jsx("li", {
                                  children:
                                    "نحتفظ بالحق في رفض أو إلغاء أي طلب",
                                }),
                                s.jsx("li", {
                                  children:
                                    "سياسة الاسترداد تختلف حسب نوع المنتج والظروف",
                                }),
                              ],
                            }),
                          }),
                        ],
                      }),
                    }),
                    s.jsx(e, {
                      direction: "up",
                      delay: 0.6,
                      children: s.jsxs("div", {
                        className: "bg-card rounded-lg p-6 border",
                        children: [
                          s.jsxs("div", {
                            className: "flex items-center gap-3 mb-4",
                            children: [
                              s.jsx(a, { className: "h-6 w-6 text-gold" }),
                              s.jsx("h2", {
                                className: "text-2xl font-bold",
                                children: "إخلاء المسؤولية",
                              }),
                            ],
                          }),
                          s.jsxs("div", {
                            className: "space-y-4 text-muted-foreground",
                            children: [
                              s.jsx("p", {
                                children:
                                  "نسعى لتقديم أفضل خدمة ممكنة، لكننا لا نضمن:",
                              }),
                              s.jsxs("ul", {
                                className:
                                  "list-disc list-inside space-y-2 mr-4",
                                children: [
                                  s.jsx("li", {
                                    children: "توفر الخدمة دون انقطاع",
                                  }),
                                  s.jsx("li", {
                                    children: "خلو الموقع من الأخطاء التقنية",
                                  }),
                                  s.jsx("li", {
                                    children: "دقة جميع المعلومات المعروضة",
                                  }),
                                ],
                              }),
                              s.jsx("p", {
                                children:
                                  "مسؤوليتنا محدودة بقيمة الطلب المتأثر في حالة حدوث أي مشاكل.",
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
export { H as default };
