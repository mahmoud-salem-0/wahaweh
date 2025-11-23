import { r as d, j as e } from "./react.js";
import { N as v } from "./comp-Navbar.js";
import { F as b } from "./comp-Footer.js";
import { T as w } from "./comp-ThemeToggle.js";
import { S as t } from "./comp-ScrollAnimation.js";
import { u as y, R } from "./comp-ReviewForm.js";
import { R as C } from "./comp-ReviewCard.js";
import { C as n, e as m, B as c } from "./comp-ui.js";
import { u as S } from "./comp-auth.js";
import { m as F } from "./framer-motion.js";
import { a as T, g as x, N as k } from "./lucide-react.js";
import "./react-router-dom.js";
import "./react-dom.js";
import "./scheduler.js";
import "./react-router-D.js";
import "./@remix-run.js";
import "./comp-Logo.js";
import "./comp-VerificationBadge.js";
import "./sonner.js";
import "./comp-StarRating.js";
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
import "./motion-dom.js";
import "./motion-utils.js";
const E = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.1,
        duration: 0.3,
        ease: "easeOut",
      },
    },
    exit: { opacity: 0, transition: { duration: 0.2, ease: "easeInOut" } },
  },
  xe = () => {
    const {
        reviews: a,
        loading: p,
        getReviewStats: h,
        refreshReviews: u,
        getRecentReviews: o,
      } = y(),
      [g, r] = d.useState(!1),
      { toast: i } = S(),
      l = h();
    d.useEffect(() => {
      o(50);
    }, [o]);
    const j = (s) => {
        (r(!1),
          s.success
            ? (s.status === "pending"
                ? i({
                    title: "تم إرسال التقييم بنجاح!",
                    description:
                      "سيظهر تقييمك بعد المراجعة وستحصل على إشعار عند الموافقة عليه.",
                    duration: 5e3,
                  })
                : i({
                    title: "تم إضافة رأيك بنجاح!",
                    description: "شكراً لك على مشاركة رأيك معنا.",
                    duration: 4e3,
                  }),
              u())
            : i({
                title: "حدث خطأ",
                description:
                  s.message ||
                  "حدث خطأ أثناء إضافة التقييم. يرجى المحاولة مرة أخرى.",
                variant: "destructive",
                duration: 5e3,
              }));
      },
      f = () => {
        (r(!0),
          setTimeout(() => {
            var s;
            (s = document.getElementById("review-form")) == null ||
              s.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 100));
      };
    return e.jsxs(F.div, {
      initial: "hidden",
      animate: "visible",
      exit: "exit",
      variants: E,
      className: "flex flex-col min-h-screen",
      children: [
        e.jsx(v, {}),
        e.jsx("section", {
          className:
            "relative pt-32 pb-16 bg-gradient-to-b from-gold/10 to-transparent",
          children: e.jsxs("div", {
            className: "container mx-auto px-4",
            children: [
              e.jsx(t, {
                direction: "up",
                delay: 0.1,
                children: e.jsxs("div", {
                  className: "text-center mb-12",
                  children: [
                    e.jsxs("h1", {
                      className: "text-4xl md:text-6xl font-bold mb-6",
                      children: [
                        "آراء ",
                        e.jsx("span", {
                          className: "gold-gradient-text",
                          children: "عملائنا",
                        }),
                      ],
                    }),
                    e.jsx("p", {
                      className:
                        "text-xl text-muted-foreground max-w-2xl mx-auto",
                      children: "اكتشف ما يقوله عملاؤنا الكرام عن تجربتهم معنا",
                    }),
                  ],
                }),
              }),
              e.jsx(t, {
                direction: "up",
                delay: 0.2,
                children: e.jsxs("div", {
                  className:
                    "grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 max-w-2xl mx-auto",
                  children: [
                    e.jsx(n, {
                      className: "text-center",
                      children: e.jsxs(m, {
                        className: "p-6",
                        children: [
                          e.jsx("div", {
                            className: "flex justify-center mb-4",
                            children: e.jsx(T, {
                              className: "h-8 w-8 text-gold fill-gold",
                            }),
                          }),
                          e.jsx("h3", {
                            className: "text-3xl font-bold mb-2",
                            children: l.averageRating.toFixed(1),
                          }),
                          e.jsx("p", {
                            className: "text-muted-foreground",
                            children: "متوسط التقييم",
                          }),
                        ],
                      }),
                    }),
                    e.jsx(n, {
                      className: "text-center",
                      children: e.jsxs(m, {
                        className: "p-6",
                        children: [
                          e.jsx("div", {
                            className: "flex justify-center mb-4",
                            children: e.jsx(x, {
                              className: "h-8 w-8 text-gold",
                            }),
                          }),
                          e.jsx("h3", {
                            className: "text-3xl font-bold mb-2",
                            children: l.totalReviews,
                          }),
                          e.jsx("p", {
                            className: "text-muted-foreground",
                            children: "إجمالي الآراء",
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
              }),
              e.jsx(t, {
                direction: "up",
                delay: 0.3,
                children: e.jsx("div", {
                  className: "text-center mb-8",
                  children: e.jsxs(c, {
                    onClick: f,
                    className:
                      "bg-gold hover:bg-gold-dark text-gold-foreground animate-bounce",
                    children: [
                      e.jsx(k, { className: "mr-2 h-4 w-4" }),
                      "مرر للأسفل لإضافة رأي جديد",
                    ],
                  }),
                }),
              }),
            ],
          }),
        }),
        e.jsx("section", {
          className: "py-16",
          children: e.jsx("div", {
            className: "container mx-auto px-4",
            children: p
              ? e.jsxs("div", {
                  className: "text-center",
                  children: [
                    e.jsx("div", {
                      className:
                        "animate-spin rounded-full h-32 w-32 border-b-2 border-gold mx-auto",
                    }),
                    e.jsx("p", {
                      className: "mt-4 text-muted-foreground",
                      children: "جاري تحميل الآراء...",
                    }),
                  ],
                })
              : a.length > 0
                ? e.jsx("div", {
                    className:
                      "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
                    children: a.map((s, N) =>
                      e.jsx(
                        t,
                        {
                          direction: "up",
                          delay: N * 0.1,
                          children: e.jsx(C, { review: s }),
                        },
                        s.id,
                      ),
                    ),
                  })
                : e.jsxs("div", {
                    className: "text-center py-12",
                    children: [
                      e.jsx(x, {
                        className:
                          "h-16 w-16 text-muted-foreground mx-auto mb-4",
                      }),
                      e.jsx("h3", {
                        className: "text-xl font-semibold mb-2",
                        children: "لا توجد آراء بعد",
                      }),
                      e.jsx("p", {
                        className: "text-muted-foreground",
                        children: "كن أول من يشارك رأيه!",
                      }),
                    ],
                  }),
          }),
        }),
        e.jsx("section", {
          id: "review-form",
          className: "py-16 bg-muted",
          children: e.jsx("div", {
            className: "container mx-auto px-4",
            children: e.jsx(t, {
              direction: "up",
              delay: 0.2,
              children: e.jsxs("div", {
                className: "max-w-2xl mx-auto",
                children: [
                  e.jsxs("div", {
                    className: "text-center mb-8",
                    children: [
                      e.jsx("h2", {
                        className: "text-3xl font-bold mb-4",
                        children: "شاركنا رأيك",
                      }),
                      e.jsx("p", {
                        className: "text-muted-foreground",
                        children: "نحن نقدر آراءكم وتعليقاتكم",
                      }),
                    ],
                  }),
                  g
                    ? e.jsx(R, { onReviewAdded: j })
                    : e.jsx("div", {
                        className: "text-center",
                        children: e.jsx(c, {
                          onClick: () => r(!0),
                          className:
                            "bg-gold hover:bg-gold-dark text-gold-foreground px-8 py-6 text-lg",
                          children: "إضافة رأي جديد",
                        }),
                      }),
                ],
              }),
            }),
          }),
        }),
        e.jsx(w, {}),
        e.jsx(b, {}),
      ],
    });
  };
export { xe as default };
