import { j as t } from "./react.js";
import { N as s } from "./comp-Navbar.js";
import { F as l } from "./comp-Footer.js";
import { m as a } from "./framer-motion.js";
import "./react-router-dom.js";
import "./react-dom.js";
import "./scheduler.js";
import "./react-router-D.js";
import "./@remix-run.js";
import "./comp-ui.js";
import "./comp-auth.js";
import "./lucide-react.js";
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
const T = () => {
  const r = [
    {
      icon: "/img/1dca4de3-9b08-4b13-b815-5ca63055993a.png",
      text: "تابعنا على فيسبوك",
      href: "https://www.facebook.com/wahaweh",
      gradient:
        "from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700",
    },
    {
      icon: "/img/28ebdc6f-f1bf-4f42-a677-af2b7e45e76e.png",
      text: "تابعنا على انستجرام",
      href: "https://www.instagram.com/wahaweh.eg/",
      gradient:
        "from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700",
    },
    {
      icon: "/img/b8934e95-b1cb-4325-89ab-13bb06e4f3b2.png",
      text: "تابعنا على تيك توك",
      href: "#",
      gradient:
        "from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700",
    },
    {
      icon: "/img/6acbab9a-42ea-4cb9-becd-b6a76a17f652.png",
      text: "تواصل معنا على ماسنجر",
      href: "https://m.me/631874233351164",
      gradient:
        "from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700",
    },
    {
      icon: "/img/d065d8e9-25e5-4c21-97a7-8d36aef2b4d2.png",
      text: "تواصل معنا على واتساب",
      href: "https://wa.me/201556868416",
      gradient:
        "from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700",
    },
  ];
  return t.jsxs("div", {
    className:
      "min-h-screen bg-gradient-to-br from-background via-muted/10 to-background relative overflow-hidden",
    children: [
      t.jsxs("div", {
        className: "absolute inset-0",
        children: [
          t.jsx("div", {
            className:
              "absolute top-20 left-10 w-64 h-64 bg-gold/5 rounded-full blur-3xl animate-pulse",
          }),
          t.jsx("div", {
            className:
              "absolute bottom-20 right-10 w-80 h-80 bg-gold/3 rounded-full blur-3xl animate-pulse delay-1000",
          }),
          t.jsx("div", {
            className:
              "absolute top-1/2 left-1/3 w-32 h-32 bg-gold/8 rounded-full blur-2xl animate-pulse delay-500",
          }),
        ],
      }),
      t.jsxs("div", {
        className: "relative z-10",
        children: [
          t.jsx(s, {}),
          t.jsx("main", {
            className: "container mx-auto px-4 py-20 md:py-28",
            children: t.jsxs(a.div, {
              initial: { opacity: 0, y: 30 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.8, ease: "easeOut" },
              className: "max-w-4xl mx-auto text-center",
              children: [
                t.jsxs(a.div, {
                  initial: { opacity: 0, scale: 0.9 },
                  animate: { opacity: 1, scale: 1 },
                  transition: { duration: 0.6, delay: 0.2 },
                  className: "mb-16 md:mb-20",
                  children: [
                    t.jsx("h1", {
                      className:
                        "text-4xl md:text-6xl lg:text-7xl font-black mb-6 gold-gradient-text drop-shadow-2xl",
                      children: "روابط صفحاتنا",
                    }),
                    t.jsx("div", {
                      className:
                        "w-40 h-1.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto rounded-full mb-8",
                    }),
                    t.jsx("p", {
                      className:
                        "text-xl md:text-2xl text-muted-foreground font-semibold opacity-90",
                      children:
                        "...جميع مواقع التواصل الاجتماعي الخاصة بنا موجودة هنا",
                    }),
                  ],
                }),
                t.jsx("div", {
                  className: "space-y-4 md:space-y-5 mb-20",
                  children: r.map((e, o) =>
                    t.jsxs(
                      a.a,
                      {
                        href: e.href,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        initial: { opacity: 0, x: -50, scale: 0.95 },
                        animate: { opacity: 1, x: 0, scale: 1 },
                        whileHover: {
                          scale: 1.02,
                          y: -2,
                          transition: { duration: 0.3, ease: "easeOut" },
                        },
                        whileTap: { scale: 0.98 },
                        transition: {
                          duration: 0.7,
                          delay: o * 0.1,
                          ease: "easeOut",
                        },
                        className:
                          "group relative flex items-center justify-between p-5 md:p-6 bg-white/95 dark:bg-card/95 backdrop-blur-xl rounded-2xl md:rounded-3xl border border-border/30 hover:border-gold/40 shadow-lg hover:shadow-xl transition-all duration-500 ease-out cursor-pointer overflow-hidden min-h-[75px] md:min-h-[85px]",
                        children: [
                          t.jsx("div", {
                            className:
                              "absolute inset-0 bg-gradient-to-r from-gold/5 via-gold/10 to-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                          }),
                          t.jsx("div", {
                            className:
                              "absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-gold/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                          }),
                          t.jsxs("div", {
                            className: "relative z-10 flex items-center w-full",
                            children: [
                              t.jsx("div", {
                                className: "flex-shrink-0 ml-4 md:ml-5",
                                children: t.jsxs("div", {
                                  className: "relative",
                                  children: [
                                    t.jsx("div", {
                                      className:
                                        "absolute -inset-2 bg-gold/20 rounded-full opacity-0 group-hover:opacity-30 blur-md transition-all duration-500 group-hover:scale-110",
                                    }),
                                    t.jsx("img", {
                                      src: e.icon,
                                      alt: "",
                                      className:
                                        "w-12 h-12 md:w-14 md:h-14 object-contain relative z-10 drop-shadow-xl group-hover:scale-110 transition-transform duration-500",
                                    }),
                                  ],
                                }),
                              }),
                              t.jsx("div", {
                                className: "flex-1 text-right",
                                children: t.jsx("span", {
                                  className:
                                    "text-lg md:text-xl lg:text-2xl font-black text-foreground group-hover:text-gold transition-colors duration-500 drop-shadow-sm",
                                  children: e.text,
                                }),
                              }),
                              t.jsx("div", {
                                className: "flex-shrink-0 mr-4 md:mr-5",
                                children: t.jsx("div", {
                                  className:
                                    "w-9 h-9 md:w-10 md:h-10 rounded-full bg-muted/50 group-hover:bg-gold flex items-center justify-center group-hover:scale-110 transition-all duration-500 shadow-lg",
                                  children: t.jsx("svg", {
                                    className:
                                      "w-4 h-4 md:w-5 md:h-5 text-muted-foreground group-hover:text-white transition-colors duration-500",
                                    fill: "none",
                                    stroke: "currentColor",
                                    viewBox: "0 0 24 24",
                                    children: t.jsx("path", {
                                      strokeLinecap: "round",
                                      strokeLinejoin: "round",
                                      strokeWidth: 2.5,
                                      d: "M15 19l-7-7 7-7",
                                    }),
                                  }),
                                }),
                              }),
                            ],
                          }),
                          t.jsx("div", {
                            className:
                              "absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                          }),
                        ],
                      },
                      e.href,
                    ),
                  ),
                }),
                t.jsx(a.div, {
                  initial: { opacity: 0, y: 20 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.8, delay: 1.5 },
                  className: "relative",
                  children: t.jsxs("div", {
                    className:
                      "bg-gradient-to-br from-gold/10 via-gold/5 to-transparent backdrop-blur-xl rounded-[2rem] p-10 md:p-14 border border-gold/20 shadow-2xl",
                    children: [
                      t.jsx("div", {
                        className:
                          "absolute -top-8 left-1/2 transform -translate-x-1/2",
                        children: t.jsx("div", {
                          className:
                            "w-16 h-16 bg-gradient-to-br from-gold to-gold-dark rounded-full flex items-center justify-center shadow-2xl",
                          children: t.jsx("svg", {
                            className: "w-8 h-8 text-white",
                            fill: "currentColor",
                            viewBox: "0 0 24 24",
                            children: t.jsx("path", {
                              d: "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z",
                            }),
                          }),
                        }),
                      }),
                      t.jsx("h2", {
                        className:
                          "text-3xl md:text-4xl font-black mb-6 gold-gradient-text",
                        children: "🌟 انضم إلى عائلتنا الكبيرة",
                      }),
                      t.jsxs("p", {
                        className:
                          "text-xl md:text-2xl text-muted-foreground leading-relaxed font-medium",
                        children: [
                          "تابعونا على جميع منصات التواصل الاجتماعي للحصول على آخر الأخبار والعروض الخاصة",
                          t.jsx("br", {}),
                          t.jsx("span", {
                            className:
                              "text-gold font-bold text-2xl md:text-3xl block mt-4",
                            children: "وحاويح - طعم هيوحوحك",
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
              ],
            }),
          }),
          t.jsx(l, {}),
        ],
      }),
    ],
  });
};
export { T as default };
