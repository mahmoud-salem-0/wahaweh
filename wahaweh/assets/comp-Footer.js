import { j as e } from "./react.js";
const n = () => {
  const r = [
    {
      name: "Facebook",
      href: "https://www.facebook.com/wahaweh",
      icon: "/img/1dca4de3-9b08-4b13-b815-5ca63055993a.png",
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/wahaweh.eg/",
      icon: "/img/28ebdc6f-f1bf-4f42-a677-af2b7e45e76e.png",
    },
    {
      name: "TikTok",
      href: "#",
      icon: "/img/b8934e95-b1cb-4325-89ab-13bb06e4f3b2.png",
    },
    {
      name: "Messenger",
      href: "https://m.me/631874233351164",
      icon: "/img/6acbab9a-42ea-4cb9-becd-b6a76a17f652.png",
    },
    {
      name: "WhatsApp",
      href: "https://wa.me/201556868416",
      icon: "/img/d065d8e9-25e5-4c21-97a7-8d36aef2b4d2.png",
    },
  ];
  return e.jsx("footer", {
    className: "bg-secondary text-secondary-foreground pt-12 pb-6",
    children: e.jsxs("div", {
      className: "container mx-auto px-4",
      children: [
        e.jsxs("div", {
          className:
            "flex flex-col items-center justify-center text-center mb-8",
          children: [
            e.jsx("h3", {
              className: "text-xl font-bold mb-4 gold-gradient-text",
              children: "وحاويح",
            }),
            e.jsx("p", { className: "mb-6", children: "طعم هيوحوحك" }),
            e.jsx("div", {
              className:
                "flex items-center justify-center space-x-2 space-x-reverse flex-wrap gap-2",
              children: r.map((a) =>
                e.jsx(
                  "a",
                  {
                    href: a.href,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className:
                      "text-foreground hover:text-gold transition-colors p-1",
                    title: a.name,
                    children: e.jsx("img", {
                      src: a.icon,
                      alt: a.name,
                      className: "h-6 w-6 object-contain",
                    }),
                  },
                  a.href,
                ),
              ),
            }),
          ],
        }),
        e.jsx("div", {
          className: "border-t border-border pt-6 text-center",
          children: e.jsxs("p", {
            children: [
              "© ",
              new Intl.DateTimeFormat("ar-EG", {
                year: "numeric",
                timeZone: "Africa/Cairo",
              }).format(new Date()),
              " وحاويح. جميع الحقوق محفوظة.",
            ],
          }),
        }),
      ],
    }),
  });
};
export { n as F };
