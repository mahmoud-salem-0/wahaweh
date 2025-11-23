import { r as g, j as o } from "./react.js";
import { S as y } from "./comp-ScrollAnimation.js";
import { M as f } from "./comp-MenuCard.js";
import { a as _ } from "./react-router-D.js";
function m() {
  const [d, n] = g.useState([]),
    [u, s] = g.useState(!0),
    l = async () => {
      try {
        s(!0);
        const i = await fetch("/api.php?action=get_menu", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
        });
        if (
          !(i.headers.get("content-type") || "").includes("application/json")
        ) {
          (console.log("API returned non-JSON response, using fallback menu"),
            n([]),
            s(!1));
          return;
        }
        const r = await i.json();
        if (r.success && r.data && Array.isArray(r.data)) {
          const t = r.data.map((e) => {
            var c, p;
            return {
              id:
                ((c = e.id) == null ? void 0 : c.toString()) ||
                ((p = e.menu_id) == null ? void 0 : p.toString()),
              name: e.name || e.menu_name,
              description: e.description || e.menu_description,
              price: parseFloat(e.price || e.menu_price || 0),
              image_url: e.image_url || e.image || e.menu_image,
              category: e.category || e.menu_category,
              available: e.available !== !1,
              freeDelivery: !!(e.free_delivery || e.freeDelivery),
              customDeliveryFee: e.custom_delivery_fee
                ? parseFloat(e.custom_delivery_fee)
                : void 0,
              popularity: e.popularity || 0,
              rating: e.rating || 0,
              preparationTime: e.preparation_time || e.preparationTime,
              originalPrice: e.original_price
                ? parseFloat(e.original_price)
                : void 0,
            };
          });
          (n(t), console.log("Menu loaded successfully:", t.length, "items"));
        } else if (Array.isArray(r)) {
          const t = r.map((e) => {
            var c, p;
            return {
              id:
                ((c = e.id) == null ? void 0 : c.toString()) ||
                ((p = e.menu_id) == null ? void 0 : p.toString()),
              name: e.name || e.menu_name,
              description: e.description || e.menu_description,
              price: parseFloat(e.price || e.menu_price || 0),
              image_url: e.image_url || e.image || e.menu_image,
              category: e.category || e.menu_category,
              available: e.available !== !1,
              freeDelivery: !!(e.free_delivery || e.freeDelivery),
              customDeliveryFee: e.custom_delivery_fee
                ? parseFloat(e.custom_delivery_fee)
                : void 0,
              popularity: e.popularity || 0,
              rating: e.rating || 0,
              preparationTime: e.preparation_time || e.preparationTime,
              originalPrice: e.original_price
                ? parseFloat(e.original_price)
                : void 0,
            };
          });
          (n(t),
            console.log(
              "Menu loaded successfully (direct array):",
              t.length,
              "items",
            ));
        } else (console.log("No menu data received"), n([]));
      } catch (i) {
        (console.error("فشل في جلب القائمة من API:", i), n([]));
      } finally {
        s(!1);
      }
    };
  return (
    g.useEffect(() => {
      l();
    }, []),
    { menu: d, loading: u, refetch: l }
  );
}
const A = () => {
  const { menu: d, loading: n } = m(),
    u = _(),
    s = d.filter((a) => a.popularity && a.popularity > 80),
    l = s.length > 0 ? s.slice(0, 6) : d.slice(0, 6);
  if (n)
    return o.jsxs("div", {
      className: "text-center py-8",
      children: [
        o.jsx("div", {
          className:
            "animate-spin rounded-full h-16 w-16 border-b-2 border-gold mx-auto",
        }),
        o.jsx("p", {
          className: "mt-4 text-muted-foreground",
          children: "جاري تحميل الأطباق...",
        }),
      ],
    });
  if (l.length === 0)
    return o.jsx("div", {
      className: "text-center py-8",
      children: o.jsx("p", {
        className: "text-muted-foreground",
        children: "لا توجد أصناف متاحة حالياً، سيتم إضافة أصناف جديدة قريباً.",
      }),
    });
  const i = (a, r) => {
    u(`/order?category=${encodeURIComponent(a.category)}`);
  };
  return o.jsx("div", {
    className:
      "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6",
    children: l.map((a, r) =>
      o.jsx(
        y,
        {
          direction: "up",
          delay: 0.1 * r,
          children: o.jsx(f, { item: a, onAddToCart: i, compact: !1 }),
        },
        a.id,
      ),
    ),
  });
};
export { A as P, m as u };
