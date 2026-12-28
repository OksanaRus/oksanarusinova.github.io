import { a as g } from "./chunk-VD6KMVU6.mjs";
import { d as y } from "./chunk-JISO7MHF.mjs";
import { a as w } from "./chunk-LUZ6ND5K.mjs";
import { a as d } from "./chunk-2FCXHKEL.mjs";
import { a as h } from "./chunk-SWYZG2NI.mjs";
import { e as o } from "./chunk-WLHSDIGQ.mjs";
var r = o(h()),
  D = o(d()),
  C = (0, r.createContext)(!0);
C.displayName = "FocusTrapAllowedContext";
function L({ allowFocusTrap: e, children: t }) {
  return (0, D.jsx)(C.Provider, { value: e, children: t });
}
function M({ ref: e, active: t }) {
  let n = (0, r.useContext)(C) && t,
    a = (0, r.useRef)(n);
  ((0, r.useLayoutEffect)(() => {
    a.current = n;
  }, [n]),
    (0, r.useEffect)(() => {
      if (!n) return;
      let s = e.current;
      if (!s) return;
      let c = new AbortController();
      s.contains(document.activeElement) || s.focus();
      function v(i) {
        let f = e.current;
        f &&
          a.current &&
          requestAnimationFrame(() => {
            if (!document.hasFocus()) return;
            let m = i.relatedTarget instanceof Element ? i.relatedTarget : document.activeElement;
            if (!m || !f.contains(m)) {
              if (!a.current || c.signal.aborted) return;
              f.focus();
            }
          });
      }
      function l(i) {
        let f = e.current;
        if (!f) return;
        let m = i.target;
        (m instanceof Element && f.contains(m)) ||
          requestAnimationFrame(() => {
            let F = e.current;
            if (!F || !a.current || c.signal.aborted) return;
            let b = document.activeElement;
            (b instanceof Element && F.contains(b)) || F.focus();
          });
      }
      return (
        s.addEventListener("focusout", v, { signal: c.signal }),
        document.addEventListener("focusin", l, { signal: c.signal }),
        () => {
          c.abort();
        }
      );
    }, [n, e]));
}
var T = o(h()),
  O = o(w());
var P = o(d()),
  E = (0, T.createContext)(void 0);
E.displayName = "PortalThemeDefaultContext";
function A() {
  return (0, T.useContext)(E);
}
function k({ children: e, mode: t }) {
  return (0, P.jsx)(E.Provider, { value: t, children: e });
}
function H({ children: e, container: t = document.body, id: p, mode: n }) {
  let a = A();
  return (0, O.createPortal)((0, P.jsx)(y, { mode: n ?? a, children: e }), t, p);
}
var u = o(h());
var R = o(d()),
  x = u.default.createContext(null);
x.displayName = "FocusTrappedByChildContext";
var I = u.default.forwardRef(function ({ focusTrapActive: t, ...p }, n) {
  let a = (0, u.useRef)(null),
    s = g(a, n),
    [c, v] = u.default.useState(!1);
  M({ ref: a, active: t && !c });
  let l = u.default.useContext(x),
    i = t || c;
  return (
    u.default.useEffect(() => {
      if (!(!l || !i)) return (l(!0), () => l(!1));
    }, [i, l]),
    (0, R.jsx)(x.Provider, {
      value: v,
      children: (0, R.jsx)("div", { ref: s, tabIndex: -1, ...p }),
    })
  );
});
export { k as a, H as b, L as c, I as d };
//# sourceMappingURL=https://app.framerstatic.com/chunk-JGOXISBR.mjs.map
