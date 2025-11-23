const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/page-Index.js",
      "assets/react.js",
      "assets/react-router-dom.js",
      "assets/react-dom.js",
      "assets/scheduler.js",
      "assets/react-router-D.js",
      "assets/@remix-run.js",
      "assets/comp-ui.js",
      "assets/comp-auth.js",
      "assets/comp-Navbar.js",
      "assets/comp-Logo.js",
      "assets/framer-motion.js",
      "assets/motion-dom.js",
      "assets/motion-utils.js",
      "assets/comp-VerificationBadge.js",
      "assets/lucide-react.js",
      "assets/@radix-ui.js",
      "assets/@floating-ui-4K.js",
      "assets/aria-hidden.js",
      "assets/react-remove-scroll.js",
      "assets/tslib.js",
      "assets/react-remove-scroll-bar.js",
      "assets/react-style-singleton.js",
      "assets/get-nonce-C.js",
      "assets/use-sidecar.js",
      "assets/use-callback-ref.js",
      "assets/class-variance-authority.js",
      "assets/clsx-B.js",
      "assets/tailwind-merge.js",
      "assets/comp-Footer.js",
      "assets/comp-ThemeToggle.js",
      "assets/comp-ScrollAnimation.js",
      "assets/comp-FloatingAnimation.js",
      "assets/comp-PopularDishes.js",
      "assets/comp-MenuCard.js",
      "assets/comp-LazyImage.js",
      "assets/comp-ReviewsCarousel.js",
      "assets/comp-OrdersFloatingButton.js",
      "assets/page-Order.js",
      "assets/comp-OrderForm.js",
      "assets/comp-cart.js",
      "assets/sonner.js",
      "assets/comp-LogoAnimation.js",
      "assets/page-Contact.js",
      "assets/page-Reviews.js",
      "assets/comp-ReviewForm.js",
      "assets/comp-ReviewCard.js",
      "assets/comp-StarRating.js",
      "assets/page-SocialLinks.js",
      "assets/page-Auth.tsx.js",
      "assets/page-AuthCallback.js",
      "assets/page-Privacy.js",
      "assets/page-Terms.js",
      "assets/page-Profile.tsx-BCxeMDF5.js",
      "assets/page-OrderTracking.js",
    ]),
) => i.map((i) => d[i]);
import { r as i, j as e } from "./react.js";
import { c as y } from "./react-dom.js";
import { B as v } from "./react-router-dom.js";
import { r as P } from "./comp-ui.js";
import { N as L } from "./page-NotFound.js";
import { P as n } from "./comp-PageTransition.js";
import { P as T } from "./comp-PageTransitionLoader.js";
import { S as g } from "./comp-ScrollToTopButton.js";
import { R as O } from "./comp-RefreshHandler.js";
import { T as R } from "./comp-ThemeToggle.js";
import { u as A, e as I, f as s } from "./react-router-D.js";
import { A as w, L as z, d as b } from "./framer-motion.js";
import "./scheduler.js";
import "./@remix-run.js";
import "./comp-auth.js";
import "./comp-Navbar.js";
import "./comp-Logo.js";
import "./comp-VerificationBadge.js";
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
import "./comp-LogoAnimation.js";
import "./motion-dom.js";
import "./motion-utils.js";
(function () {
  const u = document.createElement("link").relList;
  if (u && u.supports && u.supports("modulepreload")) return;
  for (const t of document.querySelectorAll('link[rel="modulepreload"]')) h(t);
  new MutationObserver((t) => {
    for (const o of t)
      if (o.type === "childList")
        for (const r of o.addedNodes)
          r.tagName === "LINK" && r.rel === "modulepreload" && h(r);
  }).observe(document, { childList: !0, subtree: !0 });
  function p(t) {
    const o = {};
    return (
      t.integrity && (o.integrity = t.integrity),
      t.referrerPolicy && (o.referrerPolicy = t.referrerPolicy),
      t.crossOrigin === "use-credentials"
        ? (o.credentials = "include")
        : t.crossOrigin === "anonymous"
          ? (o.credentials = "omit")
          : (o.credentials = "same-origin"),
      o
    );
  }
  function h(t) {
    if (t.ep) return;
    t.ep = !0;
    const o = p(t);
    fetch(t.href, o);
  }
})();
const D = "modulepreload",
  S = function (l) {
    return "/" + l;
  },
  _ = {},
  a = function (u, p, h) {
    let t = Promise.resolve();
    if (p && p.length > 0) {
      document.getElementsByTagName("link");
      const r = document.querySelector("meta[property=csp-nonce]"),
        c =
          (r == null ? void 0 : r.nonce) ||
          (r == null ? void 0 : r.getAttribute("nonce"));
      t = Promise.allSettled(
        p.map((d) => {
          if (((d = S(d)), d in _)) return;
          _[d] = !0;
          const f = d.endsWith(".css"),
            x = f ? '[rel="stylesheet"]' : "";
          if (document.querySelector(`link[href="${d}"]${x}`)) return;
          const m = document.createElement("link");
          if (
            ((m.rel = f ? "stylesheet" : D),
            f || (m.as = "script"),
            (m.crossOrigin = ""),
            (m.href = d),
            c && m.setAttribute("nonce", c),
            document.head.appendChild(m),
            f)
          )
            return new Promise((j, E) => {
              (m.addEventListener("load", j),
                m.addEventListener("error", () =>
                  E(new Error(`Unable to preload CSS for ${d}`)),
                ));
            });
        }),
      );
    }
    function o(r) {
      const c = new Event("vite:preloadError", { cancelable: !0 });
      if (((c.payload = r), window.dispatchEvent(c), !c.defaultPrevented))
        throw r;
    }
    return t.then((r) => {
      for (const c of r || []) c.status === "rejected" && o(c.reason);
      return u().catch(o);
    });
  },
  V = i.lazy(() =>
    a(
      () => import("./page-Index.js"),
      __vite__mapDeps([
        0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19,
        20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37,
      ]),
    ),
  ),
  k = i.lazy(() =>
    a(
      () => import("./page-Order.js").then((l) => l.O),
      __vite__mapDeps([
        38, 1, 2, 3, 4, 5, 6, 9, 7, 8, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24,
        25, 26, 27, 28, 10, 11, 12, 13, 14, 29, 34, 35, 39, 40, 41, 31, 42, 33,
      ]),
    ),
  ),
  N = i.lazy(() =>
    a(
      () => import("./page-Contact.js"),
      __vite__mapDeps([
        43, 1, 8, 7, 16, 3, 4, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 15,
        28, 9, 2, 5, 6, 10, 11, 12, 13, 14, 29,
      ]),
    ),
  ),
  B = i.lazy(() =>
    a(
      () => import("./page-Reviews.js"),
      __vite__mapDeps([
        44, 1, 9, 2, 3, 4, 5, 6, 7, 8, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24,
        25, 26, 27, 28, 10, 11, 12, 13, 14, 29, 30, 31, 45, 41, 46, 47,
      ]),
    ),
  ),
  C = i.lazy(() =>
    a(
      () => import("./page-SocialLinks.js"),
      __vite__mapDeps([
        48, 1, 9, 2, 3, 4, 5, 6, 7, 8, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24,
        25, 26, 27, 28, 10, 11, 12, 13, 14, 29,
      ]),
    ),
  ),
  q = i.lazy(() =>
    a(
      () => import("./page-Auth.tsx.js"),
      __vite__mapDeps([
        49, 1, 7, 8, 9, 2, 3, 4, 5, 6, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19,
        20, 21, 22, 23, 24, 25, 26, 27, 28, 41,
      ]),
    ),
  ),
  U = i.lazy(() =>
    a(
      () => import("./page-AuthCallback.js"),
      __vite__mapDeps([50, 1, 2, 3, 4, 5, 6, 41, 10, 11, 12, 13, 15]),
    ),
  ),
  $ = i.lazy(() =>
    a(
      () => import("./page-Privacy.js"),
      __vite__mapDeps([
        51, 1, 9, 2, 3, 4, 5, 6, 7, 8, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24,
        25, 26, 27, 28, 10, 11, 12, 13, 14, 29, 31,
      ]),
    ),
  ),
  F = i.lazy(() =>
    a(
      () => import("./page-Terms.js"),
      __vite__mapDeps([
        52, 1, 9, 2, 3, 4, 5, 6, 7, 8, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24,
        25, 26, 27, 28, 10, 11, 12, 13, 14, 29, 31,
      ]),
    ),
  ),
  H = i.lazy(() =>
    a(
      () => import("./page-Profile.tsx-BCxeMDF5.js"),
      __vite__mapDeps([
        53, 1, 9, 2, 3, 4, 5, 6, 7, 8, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24,
        25, 26, 27, 28, 10, 11, 12, 13, 14, 29, 41, 42, 38, 34, 35, 39, 40, 31,
        33,
      ]),
    ),
  ),
  K = i.lazy(() =>
    a(
      () => import("./page-OrderTracking.js"),
      __vite__mapDeps([
        54, 1, 8, 7, 16, 3, 4, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 15,
        28, 9, 2, 5, 6, 10, 11, 12, 13, 14, 29,
      ]),
    ),
  );
function W() {
  const l = A();
  return (
    i.useEffect(() => {
      (window.scrollTo(0, 0),
        (document.documentElement.scrollTop = 0),
        (document.body.scrollTop = 0));
    }, [l.pathname]),
    e.jsxs("div", {
      className: "app-container relative",
      children: [
        e.jsx(O, {}),
        e.jsx(T, {
          children: e.jsx(w, {
            mode: "wait",
            initial: !1,
            children: e.jsx(i.Suspense, {
              fallback: e.jsx("div", {
                className: "p-4 text-center",
                children: "Loading...",
              }),
              children: e.jsxs(
                I,
                {
                  location: l,
                  children: [
                    e.jsx(s, {
                      path: "/",
                      element: e.jsx(n, {
                        transition: "fade-slide-up",
                        duration: 0.5,
                        children: e.jsx(V, {}),
                      }),
                    }),
                    e.jsx(s, {
                      path: "/order",
                      element: e.jsx(n, {
                        transition: "zoom-fade",
                        duration: 0.4,
                        children: e.jsx(k, {}),
                      }),
                    }),
                    e.jsx(s, {
                      path: "/contact",
                      element: e.jsx(n, {
                        transition: "fade-slide-up",
                        duration: 0.4,
                        children: e.jsx(N, {}),
                      }),
                    }),
                    e.jsx(s, {
                      path: "/reviews",
                      element: e.jsx(n, {
                        transition: "fade-slide-up",
                        duration: 0.4,
                        children: e.jsx(B, {}),
                      }),
                    }),
                    e.jsx(s, {
                      path: "/social-links",
                      element: e.jsx(n, {
                        transition: "fade-slide-up",
                        duration: 0.4,
                        children: e.jsx(C, {}),
                      }),
                    }),
                    e.jsx(s, {
                      path: "/auth",
                      element: e.jsx(n, {
                        transition: "fade-slide-up",
                        duration: 0.4,
                        children: e.jsx(q, {}),
                      }),
                    }),
                    e.jsx(s, {
                      path: "/auth/callback",
                      element: e.jsx(n, {
                        transition: "fade-slide-up",
                        duration: 0.4,
                        children: e.jsx(U, {}),
                      }),
                    }),
                    e.jsx(s, {
                      path: "/profile",
                      element: e.jsx(n, {
                        transition: "fade-slide-up",
                        duration: 0.4,
                        children: e.jsx(H, {}),
                      }),
                    }),
                    e.jsx(s, {
                      path: "/order-tracking/:orderId",
                      element: e.jsx(n, {
                        transition: "fade-slide-up",
                        duration: 0.4,
                        children: e.jsx(K, {}),
                      }),
                    }),
                    e.jsx(s, {
                      path: "/privacy",
                      element: e.jsx(n, {
                        transition: "fade-slide-up",
                        duration: 0.4,
                        children: e.jsx($, {}),
                      }),
                    }),
                    e.jsx(s, {
                      path: "/terms",
                      element: e.jsx(n, {
                        transition: "fade-slide-up",
                        duration: 0.4,
                        children: e.jsx(F, {}),
                      }),
                    }),
                    e.jsx(s, {
                      path: "*",
                      element: e.jsx(n, {
                        transition: "fade",
                        duration: 0.3,
                        children: e.jsx(L, {}),
                      }),
                    }),
                  ],
                },
                l.pathname,
              ),
            }),
          }),
        }),
        e.jsx(g, {}),
        e.jsx(R, {}),
        e.jsx(P, {}),
      ],
    })
  );
}
document.documentElement.classList.add("dark");
y(document.getElementById("root")).render(
  e.jsx(z, {
    features: b,
    strict: !0,
    children: e.jsx(v, { children: e.jsx(W, {}) }),
  }),
);
