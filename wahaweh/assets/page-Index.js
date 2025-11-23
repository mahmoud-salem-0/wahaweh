import { j as e } from "./react.js";
import { L as s } from "./react-router-dom.js";
import { B as a } from "./comp-ui.js";
import { N as i } from "./comp-Navbar.js";
import { F as l } from "./comp-Footer.js";
import { T as n } from "./comp-ThemeToggle.js";
import { S as t } from "./comp-ScrollAnimation.js";
import { F as o } from "./comp-FloatingAnimation.js";
import { P as d } from "./comp-PopularDishes.js";
import { R as c } from "./comp-ReviewsCarousel.js";
import { O as m } from "./comp-OrdersFloatingButton.js";
import { m as x } from "./framer-motion.js";
import { D as p, F as h, b as g, G as u } from "./lucide-react.js";
import "./react-dom.js";
import "./scheduler.js";
import "./react-router-D.js";
import "./@remix-run.js";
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
import "./comp-MenuCard.js";
import "./comp-LazyImage.js";
import "./motion-dom.js";
import "./motion-utils.js";
const j = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.2, ease: "easeOut" } },
    exit: { opacity: 0, transition: { duration: 0.15, ease: "easeInOut" } },
  },
  b = { type: "tween", ease: "easeOut", duration: 0.2 },
  re = () =>
    e.jsxs(x.div, {
      initial: "hidden",
      animate: "visible",
      exit: "exit",
      variants: j,
      transition: b,
      className: "page-transition flex flex-col min-h-screen",
      children: [
        e.jsx(i, {}),
        e.jsxs("section", {
          className: "relative pt-32 pb-20 md:pt-40 md:pb-28",
          children: [
            e.jsx("div", {
              className:
                "absolute inset-0 bg-gradient-to-b from-black/50 to-transparent z-0",
            }),
            e.jsx("div", {
              className:
                "absolute inset-0 bg-cover bg-center bg-no-repeat -z-10",
              style: {
                backgroundImage:
                  "url('/img/619cca32-9240-4bed-b02c-c6e5312d499b.png')",
              },
            }),
            e.jsx("div", {
              className: "container mx-auto px-4 relative z-10",
              children: e.jsx(t, {
                direction: "up",
                delay: 0.1,
                duration: 0.8,
                children: e.jsx("div", {
                  className: "max-w-2xl mx-auto text-center",
                  children: e.jsx("div", {
                    className: "flex flex-col sm:flex-row gap-4 justify-center",
                    children: e.jsx(s, {
                      to: "/order",
                      children: e.jsx(o, {
                        type: "pulse",
                        amplitude: 3,
                        duration: 2,
                        children: e.jsx(a, {
                          className:
                            "animate-pulse-gold bg-gold hover:bg-gold-dark text-gold-foreground min-w-[150px] relative btn-shine",
                          children: "اطلب الآن",
                        }),
                      }),
                    }),
                  }),
                }),
              }),
            }),
          ],
        }),
        e.jsx("section", {
          className: "py-6 bg-muted/50",
          children: e.jsx("div", {
            className: "container mx-auto px-4",
            children: e.jsx(t, {
              direction: "up",
              delay: 0.2,
              children: e.jsx(c, {}),
            }),
          }),
        }),
        e.jsx("section", {
          className: "py-16 bg-card",
          children: e.jsx("div", {
            className: "container mx-auto px-4",
            children: e.jsxs("div", {
              className:
                "flex flex-col md:flex-row items-center justify-between gap-8",
              children: [
                e.jsxs(t, {
                  direction: "right",
                  delay: 0.1,
                  className: "md:w-1/2 text-right",
                  children: [
                    e.jsx("h2", {
                      className: "text-2xl font-bold mb-4 gold-gradient-text",
                      children: "تصفح فئات الطعام",
                    }),
                    e.jsx("p", {
                      className: "text-muted-foreground mb-6",
                      children:
                        "اكتشف مجموعة متنوعة من الفئات والأصناف المميزة والمختلفة",
                    }),
                    e.jsx("div", {
                      className: "grid grid-cols-2 gap-3",
                      children: v.map((r) =>
                        e.jsx(
                          s,
                          {
                            to: `/order?category=${encodeURIComponent(r.value)}`,
                            children: e.jsxs("div", {
                              className:
                                "group relative bg-background border border-border p-4 rounded-xl text-center transition-all duration-300 hover:border-gold/30 hover:shadow-lg hover:shadow-gold/5 hover:-translate-y-0.5",
                              children: [
                                e.jsx("div", {
                                  className:
                                    "absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300",
                                }),
                                e.jsxs("div", {
                                  className: "relative z-10",
                                  children: [
                                    e.jsx("div", {
                                      className:
                                        "mb-3 transition-transform duration-300 group-hover:scale-110",
                                      children: r.icon,
                                    }),
                                    e.jsx("p", {
                                      className:
                                        "font-medium text-sm text-foreground group-hover:text-gold transition-colors duration-300",
                                      children: r.name,
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          },
                          r.value,
                        ),
                      ),
                    }),
                  ],
                }),
                e.jsx(t, {
                  direction: "left",
                  delay: 0.3,
                  className: "md:w-1/2 relative",
                  children: e.jsxs("div", {
                    className: "aspect-video rounded-xl overflow-hidden",
                    children: [
                      e.jsx("img", {
                        src: "/img/a8565629-fbbf-4695-8f19-29d7c64281c9.png",
                        alt: "برجر مميز",
                        className: "w-full h-full object-cover",
                        loading: "lazy",
                      }),
                      e.jsx("div", {
                        className:
                          "absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6",
                        children: e.jsxs("div", {
                          className: "text-white text-right",
                          children: [
                            e.jsx("h3", {
                              className: "text-xl font-bold mb-2",
                              children: "وصفاتنا المميزة",
                            }),
                            e.jsx("p", {
                              className: "text-sm mb-4",
                              children:
                                "جرب أشهى الوصفات المعدة خصيصاً من مطبخنا",
                            }),
                            e.jsx(s, {
                              to: "/order",
                              children: e.jsx(a, {
                                size: "sm",
                                className:
                                  "bg-gold hover:bg-gold-dark text-gold-foreground",
                                children: "اكتشف المزيد",
                              }),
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
        }),
        e.jsx("section", {
          className: "py-8",
          children: e.jsxs("div", {
            className: "container mx-auto px-4",
            children: [
              e.jsxs(t, {
                direction: "up",
                className: "text-center mb-10",
                children: [
                  e.jsx("h2", {
                    className: "text-3xl font-bold mb-4",
                    children: "الأكثر طلبًا",
                  }),
                  e.jsx("p", {
                    className: "text-muted-foreground max-w-2xl mx-auto",
                    children: "اكتشف الأصناف الأكثر طلباً من قبل عملائنا",
                  }),
                ],
              }),
              e.jsx(d, {}),
              e.jsx(t, {
                direction: "up",
                delay: 0.4,
                className: "text-center mt-8",
                children: e.jsx(s, {
                  to: "/order",
                  children: e.jsx(a, {
                    variant: "outline",
                    className: "border-gold text-gold hover:bg-gold/10",
                    children: "عرض القائمة الكاملة",
                  }),
                }),
              }),
            ],
          }),
        }),
        e.jsxs("section", {
          className: "py-16 bg-gold/5 relative overflow-hidden",
          children: [
            e.jsx("div", {
              className: "absolute top-0 left-0 w-full h-full opacity-10",
              children: e.jsxs("svg", {
                xmlns: "http://www.w3.org/2000/svg",
                width: "100%",
                height: "100%",
                fill: "none",
                viewBox: "0 0 800 800",
                children: [
                  e.jsx("circle", {
                    cx: "400",
                    cy: "400",
                    r: "200",
                    stroke: "currentColor",
                    strokeWidth: "10",
                    strokeDasharray: "20 20",
                    className: "text-gold",
                  }),
                  e.jsx("circle", {
                    cx: "400",
                    cy: "400",
                    r: "300",
                    stroke: "currentColor",
                    strokeWidth: "8",
                    strokeDasharray: "15 25",
                    className: "text-gold",
                  }),
                  e.jsx("circle", {
                    cx: "400",
                    cy: "400",
                    r: "380",
                    stroke: "currentColor",
                    strokeWidth: "6",
                    strokeDasharray: "10 30",
                    className: "text-gold",
                  }),
                ],
              }),
            }),
            e.jsx("div", {
              className: "container mx-auto px-4 text-center relative z-10",
              children: e.jsxs(t, {
                direction: "up",
                delay: 0.2,
                className: "max-w-3xl mx-auto",
                children: [
                  e.jsxs("h2", {
                    className: "text-3xl font-bold mb-6",
                    children: [
                      "تواصل معنا ",
                      e.jsx("span", {
                        className: "gold-gradient-text",
                        children: "الآن",
                      }),
                    ],
                  }),
                  e.jsx("p", {
                    className: "text-muted-foreground mb-8",
                    children:
                      "نحن نتطلع لسماع آرائك واستفساراتك. يمكنك الاتصال بنا أو إرسال رسالة",
                  }),
                  e.jsx("div", {
                    className: "flex justify-center",
                    children: e.jsx(s, {
                      to: "/contact",
                      children: e.jsx(o, {
                        type: "pulse",
                        amplitude: 3,
                        duration: 2,
                        children: e.jsx(a, {
                          className:
                            "animate-pulse-gold bg-gold hover:bg-gold-dark text-gold-foreground px-8 py-6 text-lg relative btn-shine",
                          children: "تواصل معنا",
                        }),
                      }),
                    }),
                  }),
                ],
              }),
            }),
          ],
        }),
        e.jsx(n, {}),
        e.jsx(m, {}),
        e.jsx(l, {}),
      ],
    }),
  v = [
    {
      name: "القائمة",
      value: "القائمة",
      icon: e.jsx(p, { className: "h-6 w-6 mx-auto text-gold" }),
    },
    {
      name: "العروض",
      value: "العروض",
      icon: e.jsx(h, { className: "h-6 w-6 mx-auto text-gold" }),
    },
    {
      name: "إضافات",
      value: "إضافات",
      icon: e.jsx(g, { className: "h-6 w-6 mx-auto text-gold" }),
    },
    {
      name: "مشروبات",
      value: "مشروبات",
      icon: e.jsx(u, { className: "h-6 w-6 mx-auto text-gold" }),
    },
  ];
export { re as default };
