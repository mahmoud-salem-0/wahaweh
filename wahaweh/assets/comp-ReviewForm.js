import { r as c, j as e } from "./react.js";
import { C as R, e as N, I as k, T as C, B as I } from "./comp-ui.js";
import { J as x } from "./sonner.js";
import { a as T } from "./lucide-react.js";
const _ = () => {
    const [h, l] = c.useState(!1),
      [u, i] = c.useState([]),
      f = c.useCallback(async (d = 10) => {
        l(!0);
        try {
          const a = await fetch("/api.php?action=get_reviews&limit=" + d),
            m = a.headers.get("content-type");
          if (!m || !m.includes("application/json"))
            return (
              console.log(
                "API returned non-JSON response, using fallback reviews",
              ),
              i([]),
              l(!1),
              []
            );
          const o = await a.json();
          if (o.success && Array.isArray(o.data)) {
            const t = o.data.map((r) => ({
              id: r.id,
              name: r.name,
              rating: parseInt(r.rating),
              comment: r.comment,
              created_at: r.created_at,
              status: r.status || "approved",
            }));
            return (i(t), l(!1), t);
          } else
            return (console.log("لا توجد تقييمات متاحة"), i([]), l(!1), []);
        } catch (a) {
          return (console.error("خطأ في جلب التقييمات:", a), i([]), l(!1), []);
        }
      }, []),
      w = c.useCallback(async (d) => {
        var a, m, o;
        l(!0);
        try {
          console.log("بدء إرسال التقييم:", d);
          const t = await fetch("/api.php?action=add_review", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(d),
          });
          if ((console.log("استجابة الخادم:", t.status, t.statusText), !t.ok)) {
            const g = await t.text();
            return (
              console.error("خطأ في الاستجابة:", g),
              {
                success: !1,
                message: `خطأ في الخادم (${t.status}): ${t.statusText}`,
              }
            );
          }
          const r = await t.json();
          if ((console.log("بيانات الاستجابة:", r), r.success)) {
            const g = (a = r.data) == null ? void 0 : a.review;
            return (
              g && i((y) => [g, ...y]),
              {
                success: !0,
                message:
                  ((m = r.data) == null ? void 0 : m.message) ||
                  "تم إضافة التقييم بنجاح وسيظهر بعد المراجعة",
                review: g,
                status: ((o = r.data) == null ? void 0 : o.status) || "pending",
              }
            );
          } else
            return { success: !1, message: r.error || "فشل في إضافة التقييم" };
        } catch (t) {
          return (
            console.error("خطأ في إضافة التقييم:", t),
            {
              success: !1,
              message:
                t instanceof Error ? t.message : "حدث خطأ أثناء إضافة رأيك",
            }
          );
        } finally {
          l(!1);
        }
      }, []),
      v = c.useCallback(() => {
        if (u.length === 0) return { averageRating: 0, totalReviews: 0 };
        const a = u.reduce((m, o) => m + o.rating, 0) / u.length;
        return {
          averageRating: Math.round(a * 10) / 10,
          totalReviews: u.length,
        };
      }, [u]),
      p = c.useCallback(async () => {
        await f();
      }, [f]);
    return {
      reviews: u,
      getRecentReviews: f,
      addReview: w,
      loading: h,
      getReviewStats: v,
      refreshReviews: p,
    };
  },
  O = ({ onReviewAdded: h }) => {
    const [l, u] = c.useState(""),
      [i, f] = c.useState(0),
      [w, v] = c.useState(0),
      [p, d] = c.useState(""),
      [a, m] = c.useState(!1),
      [o, t] = c.useState(!1),
      { addReview: r } = _();
    c.useEffect(() => {
      const s = localStorage.getItem("auth_token"),
        n = localStorage.getItem("user_data");
      if (s && n) {
        t(!0);
        try {
          const b = JSON.parse(n);
          u(`${b.first_name} ${b.last_name}` || "");
        } catch (b) {
          console.error("Error parsing user data:", b);
        }
      }
    }, []);
    const g = async (s) => {
        if ((s.preventDefault(), i === 0)) {
          x.error("يرجى اختيار تقييم قبل الإرسال");
          return;
        }
        if (!l.trim() || !p.trim()) {
          x.error("يرجى ملء جميع الحقول المطلوبة");
          return;
        }
        try {
          (m(!0), console.log("بدء إرسال التقييم من النموذج"));
          const n = await r({ name: l.trim(), rating: i, comment: p.trim() });
          (console.log("نتيجة إرسال التقييم في النموذج:", n),
            n.success
              ? (x.success(n.message || "تم إرسال تقييمك بنجاح!"),
                o || u(""),
                f(0),
                d(""),
                h(n))
              : (x.error(n.message || "حدث خطأ أثناء إرسال التقييم"), h(n)));
        } catch (n) {
          (console.error("خطأ في إرسال التقييم من النموذج:", n),
            x.error("حدث خطأ أثناء إرسال التقييم"),
            h({ success: !1, message: "حدث خطأ أثناء إرسال التقييم" }));
        } finally {
          m(!1);
        }
      },
      y = (s) => {
        f(s);
      },
      j = (s) => {
        v(s);
      },
      S = () => {
        v(0);
      };
    return e.jsx(R, {
      children: e.jsx(N, {
        className: "p-6",
        children: e.jsxs("form", {
          onSubmit: g,
          className: "space-y-6",
          children: [
            e.jsxs("div", {
              children: [
                e.jsx("label", {
                  className: "block text-sm font-medium mb-2",
                  children: "الاسم",
                }),
                e.jsx(k, {
                  value: l,
                  onChange: (s) => u(s.target.value),
                  placeholder: "أدخل اسمك",
                  required: !0,
                  disabled: a || o,
                  className: o ? "bg-muted" : "",
                }),
                o &&
                  e.jsx("p", {
                    className: "text-xs text-muted-foreground mt-1",
                    children: "الاسم محدد من حسابك المسجل",
                  }),
              ],
            }),
            e.jsxs("div", {
              children: [
                e.jsx("label", {
                  className: "block text-sm font-medium mb-2",
                  children: "التقييم",
                }),
                e.jsx("div", {
                  className: "flex gap-1",
                  children: [1, 2, 3, 4, 5].map((s) => {
                    const n = s <= (w || i);
                    return e.jsx(
                      "button",
                      {
                        type: "button",
                        className:
                          "relative p-1 transition-all duration-200 hover:scale-110",
                        onClick: () => y(s),
                        onMouseEnter: () => j(s),
                        onMouseLeave: S,
                        disabled: a,
                        children: e.jsx(T, {
                          className: `h-8 w-8 transition-colors duration-200 ${n ? "text-yellow-400 fill-yellow-400" : "text-gray-300 hover:text-yellow-200"}`,
                        }),
                      },
                      s,
                    );
                  }),
                }),
                i > 0 &&
                  e.jsxs("p", {
                    className: "text-sm text-muted-foreground mt-1",
                    children: ["تقييمك: ", i, " من 5 نجوم"],
                  }),
              ],
            }),
            e.jsxs("div", {
              children: [
                e.jsx("label", {
                  className: "block text-sm font-medium mb-2",
                  children: "التعليق",
                }),
                e.jsx(C, {
                  value: p,
                  onChange: (s) => d(s.target.value),
                  placeholder: "شاركنا رأيك في الخدمة والطعام...",
                  rows: 4,
                  required: !0,
                  disabled: a,
                }),
              ],
            }),
            e.jsx(I, {
              type: "submit",
              className:
                "w-full bg-gold hover:bg-gold-dark text-gold-foreground",
              disabled: a,
              children: a ? "جاري الإرسال..." : "إرسال الرأي",
            }),
          ],
        }),
      }),
    });
  };
export { O as R, _ as u };
