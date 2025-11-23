import { r as h, j as t } from "./react.js";
import { C as j, P as A, E as w } from "./comp-cart.js";
import { a as R } from "./react-router-D.js";
import { S } from "./lucide-react.js";
function L() {
  const [e, F] = h.useState([]),
    [p, g] = h.useState(!1),
    E = async () => {
      (F([]), g(!1));
    },
    x = (i) => {
      const D = i.reduce((f, { item: n, quantity: v }) => f + n.price * v, 0);
      let b = 0,
        a = 0,
        c = !1,
        m = 0,
        d = 0;
      i.forEach(({ item: f, quantity: n }) => {
        const v = f.price * n;
        ((d += n), f.freeDelivery ? ((b += v), (m += n), (c = !0)) : (a += v));
      });
      let u = 15;
      return (
        (D >= 250 || (c && a === 0 && m === d)) && (u = 0),
        {
          deliveryFee: u,
          totalWithFreeDelivery: b,
          totalWithoutFreeDelivery: a,
          hasFreeDeliveryItems: c,
          isFreeDelivery: u === 0,
        }
      );
    },
    l = (i) => (
      i.some(
        ({ item: r }) => r.category === "العروض" || r.category === "القائمة",
      ),
      i.every(
        ({ item: r }) => r.category === "إضافات" || r.category === "مشروبات",
      ) && i.length > 0
        ? {
            valid: !1,
            message:
              "يجب إضافة منتج من العروض أو القائمة الرئيسية لإكمال الطلب",
          }
        : { valid: !0 }
    );
  return (
    h.useEffect(() => {
      E();
    }, []),
    {
      deliveryFees: e,
      loading: p,
      calculateDeliveryFee: x,
      calculateLocalDeliveryFee: x,
      validateOrderRequirements: l,
      fetchDeliveryFees: E,
    }
  );
}
const T = ({
  cartItems: e,
  onClearCart: F,
  onUpdateQuantity: p,
  onRemoveItem: g,
  onCloseCart: E,
  onAddToCart: x,
  couponData: l = { code: null, discountAmount: 0, isApplied: !1 },
  purchaseInfo: i = {
    name: "",
    phone: "",
    address: "",
    notes: "",
    paymentMethod: "cash",
  },
  onCouponChange: o,
  onPurchaseInfoChange: r,
}) => {
  const D = R(),
    { calculateLocalDeliveryFee: b, calculateDeliveryFee: a } = L(),
    [c, m] = h.useState({
      deliveryFee: 0,
      totalWithFreeDelivery: 0,
      totalWithoutFreeDelivery: 0,
      hasFreeDeliveryItems: !1,
      isFreeDelivery: !1,
    }),
    d = e.reduce((s, y) => s + y.item.price * y.quantity, 0);
  h.useEffect(() => {
    const s = a(e);
    m(s);
  }, [e, a]);
  const u = d - l.discountAmount + c.deliveryFee,
    f = () => {
      (E && E(),
        setTimeout(() => {
          D("/order");
        }, 100));
    },
    n = (s, y) => {
      o && o(s, y);
    },
    v = (s) => {
      r && r(s);
    };
  return (
    h.useEffect(() => {
      if (typeof window < "u" && window.revalidateCoupon) {
        if (e.length === 0 && l.isApplied) {
          o == null || o(null, 0);
          return;
        }
        l.isApplied && e.length > 0 && window.revalidateCoupon();
      }
    }, [e, d, l.isApplied, o]),
    t.jsxs("div", {
      className: "bg-card border border-border rounded-lg overflow-hidden",
      children: [
        t.jsxs("div", {
          className:
            "bg-gradient-to-r from-gold/10 to-gold/5 p-4 border-b border-border",
          children: [
            t.jsxs("h2", {
              className: "text-xl font-bold text-right flex items-center gap-2",
              children: [t.jsx(S, { className: "h-5 w-5" }), "سلة المشتريات"],
            }),
            e.length > 0 &&
              t.jsxs("p", {
                className: "text-sm text-muted-foreground text-right mt-1",
                children: [
                  e.reduce((s, y) => s + y.quantity, 0),
                  " عنصر في السلة",
                ],
              }),
          ],
        }),
        t.jsx("div", {
          className: "p-6",
          children:
            e.length > 0
              ? t.jsxs("div", {
                  className: "space-y-6",
                  children: [
                    t.jsx(j, {
                      cartItems: e,
                      onClearCart: F,
                      onUpdateQuantity: p,
                      onRemoveItem: g,
                      subtotal: d,
                      onCouponChange: n,
                      couponData: l,
                    }),
                    t.jsx("div", {
                      className: "border-t pt-6",
                      children: t.jsx(A, {
                        onOrderSubmit: F,
                        isCartEmpty: e.length === 0,
                        subtotal: d,
                        deliveryFee: c.deliveryFee,
                        total: u,
                        discountAmount: l.discountAmount,
                        couponCode: l.code,
                        cartItems: e,
                        purchaseInfo: i,
                        onPurchaseInfoChange: v,
                      }),
                    }),
                  ],
                })
              : t.jsx(w, { onViewMenu: f }),
        }),
      ],
    })
  );
};
export { T as O, L as u };
