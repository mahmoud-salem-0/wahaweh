import { r, j as s } from "./react.js";
import { u as B } from "./comp-auth.js";
import {
  V as c,
  R as f,
  A as u,
  C as m,
  T as p,
  D as g,
  P as H,
  S as q,
  a as A,
  b as x,
  c as O,
  d as _,
  e as b,
  O as v,
  f as y,
  g as E,
  h as N,
  i as h,
  j as F,
  k as G,
  l as M,
  L as w,
  m as j,
  n as R,
  o as k,
  p as C,
  I as T,
  q as X,
} from "./@radix-ui.js";
import { c as d } from "./class-variance-authority.js";
import { X as D, x as J } from "./lucide-react.js";
import { c as K } from "./clsx-B.js";
import { t as Q } from "./tailwind-merge.js";
function o(...e) {
  return Q(K(e));
}
const U = H,
  z = r.forwardRef(({ className: e, ...t }, a) =>
    s.jsx(c, {
      ref: a,
      className: o(
        "fixed top-4 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-auto sm:right-4 sm:top-4 sm:flex-col md:max-w-[420px]",
        e,
      ),
      ...t,
    }),
  );
z.displayName = c.displayName;
const W = d(
    "group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-lg border bg-background/95 backdrop-blur-md p-6 pr-8 shadow-2xl transition-all duration-300 data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-top-full",
    {
      variants: {
        variant: {
          default:
            "border bg-background/95 backdrop-blur-md text-foreground shadow-2xl",
          destructive:
            "destructive group border-destructive bg-destructive/95 backdrop-blur-md text-destructive-foreground shadow-2xl",
        },
      },
      defaultVariants: { variant: "default" },
    },
  ),
  $ = r.forwardRef(({ className: e, variant: t, ...a }, i) =>
    s.jsx(f, { ref: i, className: o(W({ variant: t }), e), ...a }),
  );
$.displayName = f.displayName;
const Y = r.forwardRef(({ className: e, ...t }, a) =>
  s.jsx(u, {
    ref: a,
    className: o(
      "inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 group-[.destructive]:border-muted/40 group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground group-[.destructive]:focus:ring-destructive",
      e,
    ),
    ...t,
  }),
);
Y.displayName = u.displayName;
const P = r.forwardRef(({ className: e, ...t }, a) =>
  s.jsx(m, {
    ref: a,
    className: o(
      "absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity hover:text-foreground focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100 group-[.destructive]:text-red-300 group-[.destructive]:hover:text-red-50 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600",
      e,
    ),
    "toast-close": "",
    ...t,
    children: s.jsx(D, { className: "h-4 w-4" }),
  }),
);
P.displayName = m.displayName;
const V = r.forwardRef(({ className: e, ...t }, a) =>
  s.jsx(p, { ref: a, className: o("text-sm font-semibold", e), ...t }),
);
V.displayName = p.displayName;
const I = r.forwardRef(({ className: e, ...t }, a) =>
  s.jsx(g, { ref: a, className: o("text-sm opacity-90", e), ...t }),
);
I.displayName = g.displayName;
function Pe() {
  const { toasts: e } = B();
  return s.jsxs(U, {
    children: [
      e.map(function ({ id: t, title: a, description: i, action: n, ...l }) {
        return s.jsxs(
          $,
          {
            ...l,
            children: [
              s.jsxs("div", {
                className: "grid gap-1",
                children: [
                  a && s.jsx(V, { children: a }),
                  i && s.jsx(I, { children: i }),
                ],
              }),
              n,
              s.jsx(P, {}),
            ],
          },
          t,
        );
      }),
      s.jsx(z, {}),
    ],
  });
}
const Z = d(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
    {
      variants: {
        variant: {
          default: "bg-primary text-primary-foreground hover:bg-primary/90",
          destructive:
            "bg-destructive text-destructive-foreground hover:bg-destructive/90",
          outline:
            "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
          secondary:
            "bg-secondary text-secondary-foreground hover:bg-secondary/80",
          ghost: "hover:bg-accent hover:text-accent-foreground",
          link: "text-primary underline-offset-4 hover:underline",
        },
        size: {
          default: "h-10 px-4 py-2",
          sm: "h-9 rounded-md px-3",
          lg: "h-11 rounded-md px-8",
          icon: "h-10 w-10",
        },
      },
      defaultVariants: { variant: "default", size: "default" },
    },
  ),
  ee = r.forwardRef(
    ({ className: e, variant: t, size: a, asChild: i = !1, ...n }, l) => {
      const S = i ? q : "button";
      return s.jsx(S, {
        className: o(Z({ variant: t, size: a, className: e })),
        ref: l,
        ...n,
      });
    },
  );
ee.displayName = "Button";
const Ve = O,
  Ie = _,
  te = r.forwardRef(
    ({ className: e, align: t = "center", sideOffset: a = 4, ...i }, n) =>
      s.jsx(A, {
        children: s.jsx(x, {
          ref: n,
          align: t,
          sideOffset: a,
          className: o(
            "z-50 w-72 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
            e,
          ),
          ...i,
        }),
      }),
  );
te.displayName = x.displayName;
const ae = r.forwardRef(({ className: e, type: t, ...a }, i) =>
  s.jsx("input", {
    type: t,
    className: o(
      "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
      e,
    ),
    ref: i,
    ...a,
  }),
);
ae.displayName = "Input";
const se = d(
    "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
  ),
  oe = r.forwardRef(({ className: e, ...t }, a) =>
    s.jsx(b, { ref: a, className: o(se(), e), ...t }),
  );
oe.displayName = b.displayName;
const Le = G,
  re = F,
  L = r.forwardRef(({ className: e, ...t }, a) =>
    s.jsx(v, {
      ref: a,
      className: o(
        "fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
        e,
      ),
      ...t,
    }),
  );
L.displayName = v.displayName;
const ie = r.forwardRef(({ className: e, children: t, ...a }, i) =>
  s.jsxs(re, {
    children: [
      s.jsx(L, {}),
      s.jsxs(y, {
        ref: i,
        className: o(
          "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg",
          e,
        ),
        ...a,
        children: [
          t,
          s.jsxs(E, {
            className:
              "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground",
            children: [
              s.jsx(D, { className: "h-4 w-4" }),
              s.jsx("span", { className: "sr-only", children: "Close" }),
            ],
          }),
        ],
      }),
    ],
  }),
);
ie.displayName = y.displayName;
const ne = ({ className: e, ...t }) =>
  s.jsx("div", {
    className: o("flex flex-col space-y-1.5 text-center sm:text-left", e),
    ...t,
  });
ne.displayName = "DialogHeader";
const de = r.forwardRef(({ className: e, ...t }, a) =>
  s.jsx(N, {
    ref: a,
    className: o("text-lg font-semibold leading-none tracking-tight", e),
    ...t,
  }),
);
de.displayName = N.displayName;
const le = r.forwardRef(({ className: e, ...t }, a) =>
  s.jsx(h, { ref: a, className: o("text-sm text-muted-foreground", e), ...t }),
);
le.displayName = h.displayName;
const Se = M,
  ce = r.forwardRef(({ className: e, ...t }, a) =>
    s.jsx(w, {
      ref: a,
      className: o(
        "inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground",
        e,
      ),
      ...t,
    }),
  );
ce.displayName = w.displayName;
const fe = r.forwardRef(({ className: e, ...t }, a) =>
  s.jsx(j, {
    ref: a,
    className: o(
      "inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm",
      e,
    ),
    ...t,
  }),
);
fe.displayName = j.displayName;
const ue = r.forwardRef(({ className: e, ...t }, a) =>
  s.jsx(R, {
    ref: a,
    className: o(
      "mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      e,
    ),
    ...t,
  }),
);
ue.displayName = R.displayName;
const me = r.forwardRef(
  (
    { className: e, orientation: t = "horizontal", decorative: a = !0, ...i },
    n,
  ) =>
    s.jsx(k, {
      ref: n,
      decorative: a,
      orientation: t,
      className: o(
        "shrink-0 bg-border",
        t === "horizontal" ? "h-[1px] w-full" : "h-full w-[1px]",
        e,
      ),
      ...i,
    }),
);
me.displayName = k.displayName;
const pe = r.forwardRef(({ className: e, ...t }, a) =>
  s.jsx("div", {
    ref: a,
    className: o("rounded-lg border bg-card text-card-foreground shadow-sm", e),
    ...t,
  }),
);
pe.displayName = "Card";
const ge = r.forwardRef(({ className: e, ...t }, a) =>
  s.jsx("div", {
    ref: a,
    className: o("flex flex-col space-y-1.5 p-6", e),
    ...t,
  }),
);
ge.displayName = "CardHeader";
const xe = r.forwardRef(({ className: e, ...t }, a) =>
  s.jsx("h3", {
    ref: a,
    className: o("text-2xl font-semibold leading-none tracking-tight", e),
    ...t,
  }),
);
xe.displayName = "CardTitle";
const be = r.forwardRef(({ className: e, ...t }, a) =>
  s.jsx("p", {
    ref: a,
    className: o("text-sm text-muted-foreground", e),
    ...t,
  }),
);
be.displayName = "CardDescription";
const ve = r.forwardRef(({ className: e, ...t }, a) =>
  s.jsx("div", { ref: a, className: o("p-6 pt-0", e), ...t }),
);
ve.displayName = "CardContent";
const ye = r.forwardRef(({ className: e, ...t }, a) =>
  s.jsx("div", { ref: a, className: o("flex items-center p-6 pt-0", e), ...t }),
);
ye.displayName = "CardFooter";
const Ne = d(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
        outline: "text-foreground",
      },
    },
    defaultVariants: { variant: "default" },
  },
);
function Be({ className: e, variant: t, ...a }) {
  return s.jsx("div", { className: o(Ne({ variant: t }), e), ...a });
}
const he = r.forwardRef(({ className: e, ...t }, a) =>
  s.jsx("textarea", {
    className: o(
      "flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
      e,
    ),
    ref: a,
    ...t,
  }),
);
he.displayName = "Textarea";
const we = r.forwardRef(({ className: e, ...t }, a) =>
  s.jsx(C, { className: o("grid gap-2", e), ...t, ref: a }),
);
we.displayName = C.displayName;
const je = r.forwardRef(({ className: e, ...t }, a) =>
  s.jsx(T, {
    ref: a,
    className: o(
      "aspect-square h-4 w-4 rounded-full border border-primary text-primary ring-offset-background focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
      e,
    ),
    ...t,
    children: s.jsx(X, {
      className: "flex items-center justify-center",
      children: s.jsx(J, {
        className: "h-2.5 w-2.5 fill-current text-current",
      }),
    }),
  }),
);
je.displayName = T.displayName;
function He({ className: e, ...t }) {
  return s.jsx("div", {
    className: o("animate-pulse rounded-md bg-muted", e),
    ...t,
  });
}
export {
  ee as B,
  pe as C,
  Le as D,
  ae as I,
  oe as L,
  Ve as P,
  we as R,
  me as S,
  he as T,
  ge as a,
  xe as b,
  be as c,
  ye as d,
  ve as e,
  Ie as f,
  te as g,
  Be as h,
  ie as i,
  ne as j,
  de as k,
  Se as l,
  ce as m,
  fe as n,
  ue as o,
  je as p,
  He as q,
  Pe as r,
};
