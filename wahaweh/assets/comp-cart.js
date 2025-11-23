import { j as e, r as l } from "./react.js";
import {
  h as T,
  B as F,
  C as O,
  I as R,
  L as M,
  T as A,
  R as J,
  p as D,
} from "./comp-ui.js";
import { u as $, A as P } from "./comp-auth.js";
import {
  B as L,
  k as q,
  r as z,
  M as W,
  b as K,
  s as E,
  X as V,
  S as G,
  t as I,
  U as H,
  p as X,
  u as Y,
  v as Z,
  w as Q,
  g as U,
} from "./lucide-react.js";
import { A as ee, m as se } from "./framer-motion.js";
import { J as C } from "./sonner.js";
import { u as B } from "./comp-Navbar.js";
import { u as te } from "./comp-OrderForm.js";
import { a as re } from "./react-router-D.js";
const ae = ({
    item: s,
    quantity: t,
    deliveryFee: o = 0,
    isFreeDelivery: x = !1,
  }) =>
    s.freeDelivery || o > 0
      ? e.jsxs("div", {
          className: "flex items-center gap-2 mt-2",
          children: [
            e.jsx(L, { className: "w-3 h-3 text-muted-foreground" }),
            s.freeDelivery
              ? e.jsxs(T, {
                  variant: "secondary",
                  className:
                    "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 border-green-200 dark:border-green-700 text-xs",
                  children: [
                    e.jsx(q, { className: "h-3 w-3 mr-1" }),
                    "توصيل مجاني",
                  ],
                })
              : o > 0
                ? e.jsxs(T, {
                    variant: "outline",
                    className: "text-xs",
                    children: ["توصيل: ", o, " ج.م"],
                  })
                : null,
          ],
        })
      : null,
  oe = ({ item: s, quantity: t, onUpdateQuantity: o, onRemoveItem: x }) => {
    const { toast: m } = $(),
      [u, c] = l.useState(!1),
      f = l.useCallback(() => {
        t > 1 ? o(s.id, t - 1) : a();
      }, [t, s.id, o]),
      n = l.useCallback(() => {
        o(s.id, t + 1);
      }, [s.id, t, o]),
      a = l.useCallback(() => {
        (c(!0),
          setTimeout(() => {
            (x(s.id),
              m({
                title: "تم إزالة العنصر",
                description: "تم إزالة " + s.name + " من السلة",
                variant: "default",
              }));
          }, 300));
      }, [s.id, s.name, x, m]);
    l.useCallback(() => {
      (o(s.id, t),
        m({
          title: "تمت الاستعادة",
          description: `تمت إضافة ${s.name} مرة أخرى إلى السلة`,
          variant: "default",
        }));
    }, [s.id, s.name, t, o, m]);
    const v = l.useMemo(() => s.price * t, [s.price, t]),
      S = {
        initial: { opacity: 0, x: -20, scale: 0.95 },
        animate: { opacity: 1, x: 0, scale: 1 },
        exit: { opacity: 0, x: 20, scale: 0.95, transition: { duration: 0.3 } },
      };
    return e.jsx(ee, {
      children:
        !u &&
        e.jsx(se.div, {
          variants: S,
          initial: "initial",
          animate: "animate",
          exit: "exit",
          className: "group",
          children: e.jsxs("div", {
            className:
              "flex gap-4 py-4 border-b border-border/50 hover:bg-muted/30 rounded-lg px-2 transition-colors",
            children: [
              e.jsxs("div", {
                className:
                  "relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 shadow-md",
                children: [
                  e.jsx("img", {
                    src: s.image_url || "/placeholder.svg",
                    alt: s.name,
                    className:
                      "w-full h-full object-cover group-hover:scale-110 transition-transform duration-300",
                  }),
                  e.jsx("div", {
                    className:
                      "absolute inset-0 bg-gradient-to-t from-black/20 to-transparent",
                  }),
                ],
              }),
              e.jsxs("div", {
                className: "flex-1 min-w-0",
                children: [
                  e.jsxs("div", {
                    className: "flex justify-between items-start mb-2",
                    children: [
                      e.jsx("div", {
                        className: "flex items-center gap-2",
                        children: e.jsx(F, {
                          variant: "ghost",
                          size: "icon",
                          className:
                            "h-7 w-7 rounded-full hover:text-destructive hover:bg-destructive/10 opacity-0 group-hover:opacity-100 transition-opacity",
                          onClick: a,
                          children: e.jsx(z, { className: "h-4 w-4" }),
                        }),
                      }),
                      e.jsxs("div", {
                        className: "text-right",
                        children: [
                          e.jsx("h3", {
                            className:
                              "font-semibold text-sm leading-tight mb-1",
                            children: s.name,
                          }),
                          e.jsx("div", {
                            className: "flex items-center gap-2 mb-1",
                            children: e.jsx(T, {
                              variant: "secondary",
                              className: "text-xs px-2 py-0.5",
                              children: s.category,
                            }),
                          }),
                          e.jsx("p", {
                            className:
                              "text-xs text-muted-foreground line-clamp-2 max-w-[200px]",
                            children: s.description,
                          }),
                          e.jsx(ae, { item: s, quantity: t }),
                        ],
                      }),
                    ],
                  }),
                  e.jsxs("div", {
                    className: "flex justify-between items-center mt-3",
                    children: [
                      e.jsxs("div", {
                        className:
                          "flex items-center bg-muted/50 rounded-xl p-1 gap-1",
                        children: [
                          e.jsx(F, {
                            variant: "ghost",
                            size: "icon",
                            className:
                              "h-7 w-7 rounded-lg hover:bg-gold/20 hover:text-gold transition-colors",
                            onClick: f,
                            children: e.jsx(W, { className: "h-3 w-3" }),
                          }),
                          e.jsx("span", {
                            className:
                              "px-3 text-sm font-semibold min-w-[2rem] text-center bg-background rounded-lg py-1",
                            children: t,
                          }),
                          e.jsx(F, {
                            variant: "ghost",
                            size: "icon",
                            className:
                              "h-7 w-7 rounded-lg hover:bg-gold/20 hover:text-gold transition-colors",
                            onClick: n,
                            children: e.jsx(K, { className: "h-3 w-3" }),
                          }),
                        ],
                      }),
                      e.jsxs("div", {
                        className: "text-right",
                        children: [
                          e.jsxs("div", {
                            className: "font-bold text-gold text-lg",
                            children: [v, " ج.م"],
                          }),
                          s.originalPrice &&
                            e.jsxs("div", {
                              className:
                                "text-xs text-muted-foreground line-through",
                              children: [s.originalPrice * t, " ج.م"],
                            }),
                          e.jsxs("div", {
                            className: "text-xs text-muted-foreground",
                            children: [s.price, " ج.م × ", t],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        }),
    });
  },
  ne = ({
    subtotal: s,
    deliveryFee: t,
    total: o,
    discountAmount: x = 0,
    couponCode: m,
    deliveryCalculation: u,
  }) =>
    e.jsxs("div", {
      className: "border-t border-border pt-4 mt-4 bg-muted/20 rounded-lg p-4",
      children: [
        e.jsx("h3", {
          className: "font-semibold mb-3 text-right",
          children: "تفاصيل الطلب",
        }),
        e.jsxs("div", {
          className: "space-y-3",
          children: [
            e.jsxs("div", {
              className:
                "flex justify-between items-center py-2 border-b border-border/50",
              children: [
                e.jsxs("span", {
                  className: "font-medium text-lg",
                  children: [s.toFixed(2), " ج.م"],
                }),
                e.jsx("span", {
                  className: "text-muted-foreground",
                  children: "إجمالي المنتجات",
                }),
              ],
            }),
            x > 0 &&
              e.jsxs("div", {
                className:
                  "flex justify-between items-center py-2 border-b border-border/50 text-green-600",
                children: [
                  e.jsxs("span", {
                    className: "font-medium",
                    children: ["-", x.toFixed(2), " ج.م"],
                  }),
                  e.jsxs("span", {
                    className: "flex items-center gap-1",
                    children: [
                      "خصم الكوبون",
                      m &&
                        e.jsxs("span", {
                          className:
                            "text-xs bg-green-100 dark:bg-green-900 px-2 py-1 rounded",
                          children: ["(", m, ")"],
                        }),
                    ],
                  }),
                ],
              }),
            e.jsxs("div", {
              className:
                "flex justify-between items-center py-2 border-b border-border/50",
              children: [
                e.jsxs("div", {
                  className: "flex items-center gap-2",
                  children: [
                    e.jsx(L, {
                      className: "w-3.5 h-3.5 text-muted-foreground",
                    }),
                    e.jsx("span", {
                      className: `font-medium ${t === 0 ? "text-green-600 dark:text-green-400" : ""}`,
                      children: t === 0 ? "مجاني" : `${t.toFixed(2)} ج.م`,
                    }),
                  ],
                }),
                e.jsx("span", {
                  className: "text-muted-foreground",
                  children: "رسوم التوصيل",
                }),
              ],
            }),
            u &&
              e.jsxs("div", {
                className:
                  "text-xs text-muted-foreground text-right bg-muted/30 p-3 rounded-md",
                children: [
                  u.hasFreeDeliveryItems &&
                    e.jsxs("div", {
                      className: "text-green-600 mb-1 flex items-center gap-1",
                      children: [
                        e.jsx("span", { children: "✓" }),
                        e.jsxs("span", {
                          children: [
                            "منتجات بتوصيل مجاني: ",
                            u.totalWithFreeDelivery.toFixed(2),
                            " ج.م",
                          ],
                        }),
                      ],
                    }),
                  u.totalWithoutFreeDelivery > 0 &&
                    e.jsxs("div", {
                      className: "mb-1",
                      children: [
                        "منتجات بتوصيل عادي: ",
                        u.totalWithoutFreeDelivery.toFixed(2),
                        " ج.م",
                      ],
                    }),
                  t === 0 &&
                    e.jsx("div", {
                      className: "text-green-600 font-medium",
                      children: u.hasFreeDeliveryItems
                        ? "🎉 التوصيل مجاني لجميع المنتجات"
                        : "🎉 التوصيل مجاني - شكراً لك!",
                    }),
                  t > 0 &&
                    u.totalWithoutFreeDelivery > 0 &&
                    e.jsx("div", {
                      className: "text-amber-600 font-medium",
                      children: "💡 التوصيل مجاني للطلبات الأكثر من 250 ج.م",
                    }),
                ],
              }),
            e.jsx("div", {
              className: "border-t-2 border-gold/20 pt-3 mt-3",
              children: e.jsxs("div", {
                className: "flex justify-between items-center",
                children: [
                  e.jsxs("span", {
                    className: "text-gold font-bold text-xl",
                    children: [o.toFixed(2), " ج.م"],
                  }),
                  e.jsx("span", {
                    className: "font-bold text-lg",
                    children: "الإجمالي النهائي",
                  }),
                ],
              }),
            }),
          ],
        }),
      ],
    }),
  le = ({
    onCouponChange: s,
    subtotal: t,
    appliedCoupon: o = null,
    currentDiscountAmount: x = 0,
  }) => {
    const [m, u] = l.useState(""),
      [c, f] = l.useState(!1),
      [n, a] = l.useState(!1),
      { user: v, isLoggedIn: S } = B(),
      y = async (r, i) => {
        try {
          const j = await fetch("/api.php?action=validate_coupon", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
              },
              body: JSON.stringify({ coupon_code: r, order_amount: i }),
            }),
            h = await j.json();
          return (
            console.log("Coupon validation response:", h),
            j.ok && h.success && h.data
              ? h.data
              : {
                  valid: !1,
                  discount_amount: 0,
                  error: h.error || h.message || "خطأ في التحقق من الكوبون",
                }
          );
        } catch (j) {
          return (
            console.error("Coupon validation error:", j),
            { valid: !1, discount_amount: 0, error: "خطأ في الاتصال بالخادم" }
          );
        }
      },
      g = async () => {
        if (!o || t <= 0) {
          o && t <= 0 && b();
          return;
        }
        try {
          const r = await y(o, t);
          if (r.valid === !0) {
            const i = r.discount_amount;
            s(o, i);
          } else {
            b();
            const i = r.error || "تم إلغاء الكوبون بسبب تغيير في السلة";
            C.error(i);
          }
        } catch (r) {
          (console.error("خطأ في إعادة تطبيق الكوبون:", r),
            b(),
            C.error("خطأ في إعادة تطبيق الكوبون"));
        }
      };
    l.useEffect(() => {
      typeof window < "u" && (window.revalidateCoupon = g);
    }, [o, t]);
    const w = async () => {
        if (!m.trim()) {
          C.error("يرجى إدخال كود الكوبون");
          return;
        }
        if (t <= 0) {
          C.error("يجب أن تحتوي سلة المشتريات على منتجات لتطبيق الكوبون");
          return;
        }
        f(!0);
        try {
          const r = await y(m.trim(), t);
          if ((console.log("Coupon validation result:", r), r.valid === !0))
            (s(m.trim(), r.discount_amount),
              C.success(
                `تم تطبيق الكوبون بنجاح! خصم ${r.discount_amount} جنيه`,
              ),
              u(""));
          else {
            const i = r.error || "كوبون غير صالح";
            (C.error(i, { duration: 6e3 }),
              console.log("Coupon validation failed:", i));
          }
        } catch (r) {
          (console.error("Coupon application error:", r),
            C.error("خطأ في الاتصال بالخادم"));
        } finally {
          f(!1);
        }
      },
      b = () => {
        (s(null, 0), C.success("تم إلغاء الكوبون"));
      };
    return e.jsxs(e.Fragment, {
      children: [
        e.jsxs(O, {
          className: "p-4",
          children: [
            e.jsxs("div", {
              className: "flex items-center gap-2 mb-3",
              children: [
                e.jsx(E, { className: "h-5 w-5 text-gold" }),
                e.jsx("h3", {
                  className: "font-semibold",
                  children: "كوبون الخصم",
                }),
              ],
            }),
            o
              ? e.jsxs("div", {
                  className:
                    "flex items-center justify-between bg-green-50 dark:bg-green-900/20 p-3 rounded-lg",
                  children: [
                    e.jsxs("div", {
                      className: "flex items-center gap-2",
                      children: [
                        e.jsx(E, {
                          className:
                            "h-4 w-4 text-green-600 dark:text-green-400",
                        }),
                        e.jsxs("span", {
                          className:
                            "text-sm font-medium text-green-700 dark:text-green-300",
                          children: [o, " - خصم ", x, " جنيه"],
                        }),
                      ],
                    }),
                    e.jsx(F, {
                      variant: "ghost",
                      size: "sm",
                      onClick: b,
                      className:
                        "h-8 w-8 p-0 text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300",
                      children: e.jsx(V, { className: "h-4 w-4" }),
                    }),
                  ],
                })
              : e.jsxs("div", {
                  className: "space-y-2",
                  children: [
                    e.jsxs("div", {
                      className: "flex gap-2",
                      children: [
                        e.jsx(R, {
                          type: "text",
                          placeholder: "أدخل كود الكوبون",
                          value: m,
                          onChange: (r) => u(r.target.value),
                          className: "flex-1",
                          onKeyPress: (r) => r.key === "Enter" && w(),
                        }),
                        e.jsx(F, {
                          onClick: w,
                          disabled: c,
                          className:
                            "bg-gold hover:bg-gold-dark text-gold-foreground",
                          children: c ? "تطبيق..." : "تطبيق",
                        }),
                      ],
                    }),
                    e.jsx("p", {
                      className: "text-xs text-muted-foreground",
                      children: S
                        ? "يمكنك استخدام كوبونات الخصم المتاحة"
                        : "كوبونات الخصم متاحة للجميع",
                    }),
                  ],
                }),
          ],
        }),
        e.jsx(P, {
          isOpen: n,
          onClose: () => a(!1),
          onSuccess: () => {
            (a(!1), window.location.reload());
          },
        }),
      ],
    });
  },
  be = ({
    cartItems: s,
    onClearCart: t,
    onUpdateQuantity: o,
    onRemoveItem: x,
    subtotal: m,
    onCouponChange: u,
    couponData: c = { code: null, discountAmount: 0, isApplied: !1 },
  }) => {
    const [f, n] = l.useState(Date.now()),
      [a, v] = l.useState({
        deliveryFee: 0,
        totalWithFreeDelivery: 0,
        totalWithoutFreeDelivery: 0,
        hasFreeDeliveryItems: !1,
        isFreeDelivery: !1,
      }),
      { calculateLocalDeliveryFee: S, calculateDeliveryFee: y } = te(),
      g = l.useMemo(
        () =>
          m !== void 0
            ? m
            : s.reduce((h, N) => h + N.item.price * N.quantity, 0),
        [m, s],
      ),
      w = l.useMemo(() => y(s), [s, y]);
    l.useEffect(() => {
      v(w);
    }, [w]);
    const b = l.useMemo(
        () => g - c.discountAmount + a.deliveryFee,
        [g, c.discountAmount, a.deliveryFee],
      ),
      r = l.useCallback(
        (h, N) => {
          u == null || u(h, N);
        },
        [u],
      );
    l.useEffect(() => {
      c.isApplied &&
        s.length > 0 &&
        typeof window < "u" &&
        window.revalidateCoupon &&
        window.revalidateCoupon();
    }, [s.length, c.isApplied]);
    const j = l.useMemo(() => s.reduce((h, N) => h + N.quantity, 0), [s]);
    return e.jsxs("div", {
      className: "space-y-6",
      children: [
        e.jsxs("div", {
          className: "flex justify-between items-center",
          children: [
            e.jsxs(F, {
              variant: "outline",
              size: "sm",
              onClick: t,
              className:
                "text-destructive hover:bg-destructive/10 hover:text-destructive border-destructive/30",
              children: [
                e.jsx(z, { className: "h-4 w-4 mr-2" }),
                "إفراغ السلة",
              ],
            }),
            e.jsxs("div", {
              className: "text-right",
              children: [
                e.jsx("h2", {
                  className: "font-semibold",
                  children: "محتويات السلة",
                }),
                e.jsxs("p", {
                  className: "text-sm text-muted-foreground",
                  children: [j, " عنصر"],
                }),
              ],
            }),
          ],
        }),
        e.jsx("div", {
          className: "space-y-2 max-h-[400px] overflow-y-auto pr-2",
          children: s.map((h) =>
            e.jsx(
              oe,
              {
                item: h.item,
                quantity: h.quantity,
                onUpdateQuantity: o,
                onRemoveItem: x,
              },
              h.item.id,
            ),
          ),
        }),
        e.jsx("div", {
          className: "border-t pt-4",
          children: e.jsx(
            le,
            {
              subtotal: g,
              onCouponChange: r,
              appliedCoupon: c.code,
              currentDiscountAmount: c.discountAmount,
            },
            `coupon-${f}`,
          ),
        }),
        e.jsx(ne, {
          subtotal: g,
          deliveryFee: a.deliveryFee,
          total: b,
          discountAmount: c.discountAmount,
          couponCode: c.code || void 0,
          deliveryCalculation: a,
        }),
      ],
    });
  },
  ye = ({ onViewMenu: s }) =>
    e.jsxs("div", {
      className: "flex flex-col items-center justify-center py-6",
      children: [
        e.jsx(G, { className: "h-10 w-10 text-muted mb-3" }),
        e.jsx("p", {
          className: "text-muted-foreground mb-3",
          children: "السلة فارغة",
        }),
        e.jsx(F, {
          className:
            "bg-gold hover:bg-gold-dark text-gold-foreground animate-pulse-gold btn-shine",
          onClick: s,
          children: "استعرض القائمة",
        }),
      ],
    }),
  ie = () => {
    const [s, t] = l.useState({
      lastRequest: null,
      lastResponse: null,
      error: null,
    });
    return {
      debugInfo: s,
      logRequest: (c, f, n) => {
        t((a) => ({
          ...a,
          lastRequest: {
            url: c,
            method: f,
            body: n,
            timestamp: new Date().toISOString(),
          },
          error: null,
        }));
      },
      logResponse: (c, f) => {
        t((n) => ({
          ...n,
          lastResponse: {
            status: c,
            data: f,
            timestamp: new Date().toISOString(),
          },
        }));
      },
      logError: (c) => {
        t((f) => ({ ...f, error: c }));
      },
      clearDebug: () => {
        t({ lastRequest: null, lastResponse: null, error: null });
      },
    };
  },
  ce = () => {
    const s = re(),
      [t, o] = l.useState(!1),
      { toast: x } = $(),
      { logRequest: m, logResponse: u, logError: c } = ie();
    return {
      submitOrder: async (n, a) => {
        var w, b;
        if (
          (console.log("بدء تقديم الطلب:", { cartItems: n, orderData: a }),
          !n || n.length === 0)
        )
          return (
            x({
              title: "خطأ",
              description: "السلة فارغة",
              variant: "destructive",
            }),
            { success: !1 }
          );
        if (!localStorage.getItem("auth_token"))
          throw new Error("يجب تسجيل الدخول لتقديم الطلب");
        const S = localStorage.getItem("lastOrderTime"),
          y = Date.now();
        if (S) {
          const r = y - parseInt(S),
            i = 30 * 1e3;
          if (r < i) {
            const j = Math.ceil((i - r) / 1e3);
            return (
              x({
                title: "انتظر قليلاً",
                description: `يجب الانتظار ${j} ثانية قبل تقديم طلب جديد`,
                variant: "destructive",
              }),
              { success: !1 }
            );
          }
        }
        const g = [];
        if (
          (a.customerName.trim() || g.push("اسم العميل مطلوب"),
          a.customerPhone.trim() || g.push("رقم الهاتف مطلوب"),
          a.addressTitle.trim() || g.push("عنوان التوصيل مطلوب"),
          g.length > 0)
        )
          return (
            x({
              title: "خطأ في البيانات",
              description: g.join(", "),
              variant: "destructive",
            }),
            { success: !1 }
          );
        try {
          o(!0);
          const r = `ORD${Date.now()}${Math.floor(Math.random() * 1e3)}`,
            i = localStorage.getItem("auth_token");
          if (!i) throw new Error("يجب تسجيل الدخول لتقديم الطلب");
          const j = {
            items: n.map((p) => ({
              menu_item_id: p.item.id,
              name: p.item.name,
              price: parseFloat(p.item.price.toString()),
              quantity: parseInt(p.quantity.toString()),
              freeDelivery: p.item.freeDelivery || !1,
              customDeliveryFee: p.item.customDeliveryFee || null,
            })),
            customer_name: a.customerName.trim(),
            contact_method: "phone",
            contact_value: a.customerPhone.trim(),
            custom_address: a.addressTitle.trim(),
            delivery_fee: parseFloat(a.deliveryFee.toString()),
            subtotal: parseFloat(a.subtotal.toString()),
            coupon_discount: parseFloat(a.discountAmount.toString()),
            coupon_code: a.couponCode,
            total_amount: parseFloat(a.finalTotal.toString()),
            payment_method: a.paymentMethod,
            notes: a.notes.trim(),
            order_number: r,
          };
          (console.log("بيانات الطلب المرسلة:", j),
            console.log("إرسال الطلب إلى قاعدة البيانات:", j),
            m("/api.php?action=create_order", "POST", j));
          const h = {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: `Bearer ${i}`,
          };
          console.log(
            "Auth token added to headers:",
            i.substring(0, 20) + "...",
          );
          const N = await fetch("/api.php?action=create_order", {
            method: "POST",
            headers: h,
            body: JSON.stringify(j),
          });
          (console.log("Response status:", N.status),
            console.log("Response headers:", N.headers));
          const _ = await N.text();
          (console.log("Raw response:", _), u(N.status, _));
          let d;
          try {
            d = JSON.parse(_);
          } catch (p) {
            throw (
              console.error("JSON Parse Error:", p),
              c("JSON Parse Error: " + p.message),
              new Error("استجابة غير صحيحة من الخادم: " + _.substring(0, 100))
            );
          }
          if (!N.ok) throw new Error(d.error || "خطأ في الخادم");
          (console.log("نتيجة الطلب من قاعدة البيانات:", d),
            localStorage.setItem("lastOrderTime", y.toString()),
            d.data &&
              d.data.order_id &&
              localStorage.setItem("lastOrderId", d.data.order_id));
          const k = parseInt(localStorage.getItem("totalOrders") || "0") + 1;
          return (
            localStorage.setItem("totalOrders", k.toString()),
            x({
              title: "تم تأكيد الطلب بنجاح! 🎉",
              description: `رقم الطلب: ${((w = d.data) == null ? void 0 : w.order_id) || "غير محدد"}. سيتم التواصل معك قريباً ✅`,
              duration: 5e3,
            }),
            setTimeout(() => {
              var p;
              s(
                `/order-tracking/${(p = d.data) == null ? void 0 : p.order_id}`,
              );
            }, 2e3),
            { success: !0, orderId: (b = d.data) == null ? void 0 : b.order_id }
          );
        } catch (r) {
          console.error("خطأ في تقديم الطلب:", r);
          let i = "حدث خطأ في تقديم الطلب. يرجى المحاولة لاحقاً.";
          return (
            r.message.includes("network") || r.message.includes("fetch")
              ? (i = "مشكلة في الاتصال بالخادم. تأكد من اتصال الإنترنت.")
              : r.message.includes("validation") || r.message.includes("بيانات")
                ? (i = "بيانات الطلب غير صحيحة. يرجى مراجعة البيانات المدخلة.")
                : r.message && (i = r.message),
            x({
              title: "خطأ في تأكيد الطلب ❌",
              description: i,
              variant: "destructive",
              duration: 5e3,
            }),
            { success: !1, error: r.message }
          );
        } finally {
          o(!1);
        }
      },
      loading: t,
    };
  };
function de(s, t) {
  const o = l.useRef(null);
  return l.useCallback(
    (...x) => {
      (o.current && clearTimeout(o.current),
        (o.current = setTimeout(() => {
          s(...x);
        }, t)));
    },
    [s, t],
  );
}
const me = ({ isVisible: s }) =>
    s
      ? e.jsx("div", {
          className:
            "fixed inset-0 z-[80] flex items-center justify-center p-4 pointer-events-none",
          children: e.jsx("div", {
            className: "flex flex-col items-center space-y-4",
            children: e.jsx(O, {
              className:
                "w-full max-w-md bg-background/95 backdrop-blur-sm border border-gold/20 shadow-lg pointer-events-auto",
              children: e.jsxs("div", {
                className: "p-3 text-center",
                children: [
                  e.jsx("div", {
                    className: "flex items-center justify-center mb-2",
                    children: e.jsx(I, { className: "h-4 w-4 text-gold" }),
                  }),
                  e.jsx("p", {
                    className: "text-sm text-foreground leading-relaxed",
                    children:
                      "لأستكمال الطلب والأستمتاع بعروضنا وخصوماتنا يجب تسجيل الدخول",
                  }),
                ],
              }),
            }),
          }),
        })
      : null,
  we = ({
    onOrderSubmit: s,
    isCartEmpty: t,
    subtotal: o,
    deliveryFee: x,
    total: m,
    discountAmount: u = 0,
    couponCode: c = null,
    cartItems: f,
    purchaseInfo: n,
    onPurchaseInfoChange: a,
  }) => {
    const [v, S] = l.useState({}),
      [y, g] = l.useState(!1),
      [w, b] = l.useState(!1),
      { submitOrder: r, loading: i } = ce(),
      { isAuthenticated: j, user: h } = B(),
      N = de(async (d) => {
        (await r(f, d)).success &&
          (a({
            name: "",
            phone: "",
            address: "",
            notes: "",
            paymentMethod: "cash",
          }),
          s());
      }, 500),
      _ = async (d) => {
        if ((d.preventDefault(), t)) return;
        if (!j) {
          (b(!0), g(!0));
          return;
        }
        const k = {};
        if (
          (n.name.trim() || (k.name = "الاسم مطلوب"),
          n.phone.trim()
            ? /^(01)[0-9]{9}$/.test(n.phone.trim()) ||
              (k.phone = "رقم الهاتف غير صحيح")
            : (k.phone = "رقم الهاتف مطلوب"),
          n.address.trim() || (k.address = "العنوان مطلوب"),
          S(k),
          !(Object.keys(k).length > 0))
        )
          try {
            const p = {
              subtotal: o,
              discountAmount: u,
              couponCode: c,
              deliveryFee: x,
              finalTotal: m,
              customerName: n.name,
              customerPhone: n.phone,
              addressTitle: n.address,
              addressDetails: n.address,
              paymentMethod: n.paymentMethod,
              notes: n.notes,
            };
            N(p);
          } catch (p) {
            console.error("Error submitting order:", p);
          }
      };
    return e.jsxs(O, {
      className: "p-6",
      children: [
        e.jsx("h3", {
          className: "text-lg font-bold mb-4 text-right",
          children: "معلومات الشراء",
        }),
        e.jsxs("form", {
          onSubmit: _,
          className: "space-y-4",
          children: [
            e.jsxs("div", {
              className: "space-y-2",
              children: [
                e.jsxs(M, {
                  htmlFor: "name",
                  className: "text-right block",
                  children: [
                    e.jsx(H, { className: "h-4 w-4 inline ml-1" }),
                    "الاسم *",
                  ],
                }),
                e.jsx(R, {
                  id: "name",
                  type: "text",
                  placeholder: "أدخل اسمك الكامل",
                  value: n.name,
                  onChange: (d) => a({ name: d.target.value }),
                  className: `text-right ${v.name ? "border-red-500" : ""}`,
                  dir: "rtl",
                  required: !0,
                }),
                v.name &&
                  e.jsx("p", {
                    className: "text-red-500 text-sm text-right",
                    children: v.name,
                  }),
              ],
            }),
            e.jsxs("div", {
              className: "space-y-2",
              children: [
                e.jsxs(M, {
                  htmlFor: "phone",
                  className: "text-right block",
                  children: [
                    e.jsx(X, { className: "h-4 w-4 inline ml-1" }),
                    "رقم الهاتف *",
                  ],
                }),
                e.jsx(R, {
                  id: "phone",
                  type: "tel",
                  placeholder: "01xxxxxxxxx",
                  value: n.phone,
                  onChange: (d) => a({ phone: d.target.value }),
                  className: `text-right ${v.phone ? "border-red-500" : ""}`,
                  dir: "rtl",
                  required: !0,
                }),
                v.phone &&
                  e.jsx("p", {
                    className: "text-red-500 text-sm text-right",
                    children: v.phone,
                  }),
              ],
            }),
            e.jsxs("div", {
              className: "space-y-2",
              children: [
                e.jsxs(M, {
                  htmlFor: "address",
                  className: "text-right block",
                  children: [
                    e.jsx(Y, { className: "h-4 w-4 inline ml-1" }),
                    "عنوان التوصيل *",
                  ],
                }),
                e.jsx(A, {
                  id: "address",
                  placeholder: "أدخل عنوان التوصيل بالتفصيل",
                  value: n.address,
                  onChange: (d) => a({ address: d.target.value }),
                  className: `text-right min-h-[80px] ${v.address ? "border-red-500" : ""}`,
                  dir: "rtl",
                  required: !0,
                }),
                v.address &&
                  e.jsx("p", {
                    className: "text-red-500 text-sm text-right",
                    children: v.address,
                  }),
              ],
            }),
            e.jsxs("div", {
              className: "space-y-3",
              children: [
                e.jsx(M, {
                  className: "text-right block font-semibold",
                  children: "طريقة الدفع *",
                }),
                e.jsxs(J, {
                  value: n.paymentMethod,
                  onValueChange: (d) => a({ paymentMethod: d }),
                  className: "space-y-3",
                  children: [
                    e.jsxs("div", {
                      className: "flex items-center space-x-2 space-x-reverse",
                      children: [
                        e.jsx(D, { value: "cash", id: "cash" }),
                        e.jsxs(M, {
                          htmlFor: "cash",
                          className: "flex items-center gap-2 cursor-pointer",
                          children: [
                            e.jsx(Z, { className: "h-4 w-4 text-green-600" }),
                            "الدفع عند الاستلام",
                          ],
                        }),
                      ],
                    }),
                    e.jsxs("div", {
                      className:
                        "flex items-center space-x-2 space-x-reverse opacity-50",
                      children: [
                        e.jsx(D, {
                          value: "credit",
                          id: "credit",
                          disabled: !0,
                        }),
                        e.jsxs(M, {
                          htmlFor: "credit",
                          className:
                            "flex items-center gap-2 cursor-not-allowed",
                          children: [
                            e.jsx(Q, { className: "h-4 w-4 text-blue-600" }),
                            "بطاقة ائتمانية",
                            e.jsx("span", {
                              className:
                                "text-xs text-muted-foreground bg-muted px-2 py-1 rounded",
                              children: "قريباً",
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            e.jsxs("div", {
              className: "space-y-2",
              children: [
                e.jsxs(M, {
                  htmlFor: "notes",
                  className: "text-right block",
                  children: [
                    e.jsx(U, { className: "h-4 w-4 inline ml-1" }),
                    "ملاحظات إضافية (اختياري)",
                  ],
                }),
                e.jsx(A, {
                  id: "notes",
                  placeholder: "أي ملاحظات خاصة للطلب",
                  value: n.notes,
                  onChange: (d) => a({ notes: d.target.value }),
                  className: "text-right min-h-[60px]",
                  dir: "rtl",
                }),
              ],
            }),
            e.jsx(F, {
              type: "submit",
              className:
                "w-full bg-gold hover:bg-gold-dark text-gold-foreground",
              disabled: i || t,
              children: i ? "جاري إرسال الطلب..." : "تأكيد الطلب",
            }),
          ],
        }),
        e.jsx(me, { isVisible: w }),
        e.jsx(P, {
          isOpen: y,
          onClose: () => {
            (g(!1), b(!1));
          },
          onSuccess: () => {
            (g(!1), b(!1));
          },
        }),
      ],
    });
  };
export { be as C, ye as E, we as P };
