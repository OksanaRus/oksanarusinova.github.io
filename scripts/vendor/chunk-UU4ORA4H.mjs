import { f as P, v as l, y as R } from "./chunk-3B7DQ36U.mjs";
import { e as v } from "./chunk-UG4USCCD.mjs";
import { a as m } from "./chunk-2FCXHKEL.mjs";
import { a as g } from "./chunk-SWYZG2NI.mjs";
import { e as f } from "./chunk-WLHSDIGQ.mjs";
var u = f(g(), 1);
var c = f(g(), 1);
function k() {
  let [, t] = c.default.useState(0),
    [e] = c.default.useState(() => new R({ triggerRender: () => t((r) => r + 1) }));
  return e;
}
function x({
  navigation: t,
  id: e,
  title: r,
  popout: a,
  parent: d,
  displayDivider: o,
  autoFocusInside: i,
}) {
  let p = y(a);
  t.updatePopout(e, p, r, i);
  let n = c.default.useRef(p);
  return (
    (n.current = p),
    {
      present: c.default.useCallback(() => {
        t.present(e, n.current, {
          parent: d ?? null,
          title: r,
          displayDivider: o,
          autoFocusInside: i,
        });
      }, [i, o, e, t, d, r]),
    }
  );
}
function y(t) {
  let e = c.default.useRef(t);
  if (t)
    return e.current
      ? ((e.current.type !== t.type || !v(e.current.props, t.props) || e.current.key !== t.key) &&
          (e.current = t),
        e.current)
      : ((e.current = t), t);
}
var N = "nx5i0gj";
var s = f(m(), 1);
function j({ title: t, children: e, displayDivider: r, onClose: a }) {
  let d = (0, u.useId)(),
    o = k(),
    i = x({
      id: d,
      displayDivider: r,
      title: t,
      navigation: o,
      popout: (0, s.jsx)(l.Provider, { value: o, children: e }),
    });
  (0, u.useEffect)(() => {
    o.currentStackIndex === -1 && i.present();
  }, [o.currentStackIndex, i]);
  let p = (0, u.useCallback)(
    (n) => {
      if (n.key === "Escape" && !n.defaultPrevented) {
        if (o.currentStackIndex > 0) {
          (o.goBack(!0), n.stopPropagation());
          return;
        }
        a && (a(), n.stopPropagation());
      }
    },
    [o, a]
  );
  return (0, s.jsx)(l.Provider, {
    value: o,
    children: (0, s.jsx)("div", {
      className: N,
      onKeyDown: p,
      children: (0, s.jsx)(P, {
        stack: o.stack,
        currentIndex: o.currentStackIndex,
        onBack: o.goBack,
        onClose: a,
      }),
    }),
  });
}
export { j as a };
//# sourceMappingURL=https://app.framerstatic.com/chunk-UU4ORA4H.mjs.map
