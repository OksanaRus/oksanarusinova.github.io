import { e as V, n as N } from "./chunk-C5LVI4MI.mjs";
import { C as x } from "./chunk-7ZRPTU2W.mjs";
import { C as F, i as M } from "./chunk-PGZQJL7J.mjs";
import { B as P, w as R } from "./chunk-RCNYBJAV.mjs";
import { i as L } from "./chunk-FJMPHGH3.mjs";
import { Tk as S } from "./chunk-PRAQNHGP.mjs";
import { ye as C } from "./chunk-4PJ76OJM.mjs";
import { Tk as y } from "./chunk-BCFF2FHF.mjs";
import { d as I } from "./chunk-ZURJI63S.mjs";
import { b as O } from "./chunk-TS24LVSZ.mjs";
import { a as D } from "./chunk-2FCXHKEL.mjs";
import { a as H } from "./chunk-SWYZG2NI.mjs";
import { e as m } from "./chunk-WLHSDIGQ.mjs";
var f = m(D());
function z(e) {
  return (0, f.jsxs)("svg", {
    role: "presentation",
    xmlns: "http://www.w3.org/2000/svg",
    width: "12",
    height: "12",
    viewBox: "0 0 12 12",
    fill: "none",
    ...e,
    children: [
      (0, f.jsx)("path", {
        d: "M 6 7.5 C 6.414 7.5 6.75 7.836 6.75 8.25 C 6.75 8.664 6.414 9 6 9 C 5.586 9 5.25 8.664 5.25 8.25 C 5.25 7.836 5.586 7.5 6 7.5 Z",
        fill: "currentColor",
      }),
      (0, f.jsx)("path", {
        d: "M 6 5.5 L 6 3.5",
        fill: "transparent",
        stroke: "currentColor",
        strokeLinecap: "round",
        strokeLinejoin: "round",
      }),
      (0, f.jsx)("path", {
        d: "M 0.75 5.999 C 0.75 3.1 3.1 0.75 5.999 0.75 C 6 0.75 6 0.75 6.001 0.75 C 8.9 0.75 11.25 3.1 11.25 5.999 C 11.25 6 11.25 6 11.25 6 C 11.25 8.9 8.9 11.25 6 11.25 C 6 11.25 6 11.25 5.999 11.25 C 3.1 11.25 0.75 8.9 0.75 6.001 C 0.75 6 0.75 6 0.75 5.999 Z",
        fill: "transparent",
        stroke: "currentColor",
      }),
    ],
  });
}
var u = m(H());
var b = m(D()),
  X = u.default.forwardRef(
    ({ children: e, onDragEnter: n, onDragLeave: i, onDrop: o, readOnly: s, ...t }, c) => {
      let a = O(s),
        d = u.default.useRef(null),
        p = c || d;
      return (
        A({ onDragEnter: n, onDragLeave: i, onDrop: o }, p, a),
        (0, b.jsx)("div", { ref: p, ...t, children: e })
      );
    }
  );
function A(e, n, i) {
  let o = u.default.useRef(e);
  o.current = e;
  let s = u.default.useRef(0);
  u.default.useEffect(() => {
    if (i) return;
    let t = n.current;
    if (!t) return;
    function c(r) {
      !r.dataTransfer ||
        !g(r) ||
        (r.preventDefault(), r.stopPropagation(), (r.dataTransfer.dropEffect = "copy"));
    }
    function a(r) {
      !r.dataTransfer ||
        !g(r) ||
        ((s.current += 1),
        r.preventDefault(),
        r.stopPropagation(),
        (r.dataTransfer.dropEffect = "copy"),
        o.current.onDragEnter && o.current.onDragEnter(r));
    }
    function d(r) {
      s.current !== 0 && ((s.current = 0), o.current.onDragLeave && o.current.onDragLeave(r));
    }
    function p(r) {
      ((s.current = Math.max(0, s.current - 1)),
        s.current === 0 && o.current.onDragLeave && o.current.onDragLeave(r));
    }
    function v(r) {
      !r.dataTransfer ||
        !g(r) ||
        (r.preventDefault(), r.stopPropagation(), d(r), o.current.onDrop(r));
    }
    return (
      t.addEventListener("dragover", c),
      t.addEventListener("dragenter", a),
      t.addEventListener("dragleave", p),
      t.addEventListener("drop", v),
      t.addEventListener("dragend", d),
      () => {
        (t.removeEventListener("dragover", c),
          t.removeEventListener("dragenter", a),
          t.removeEventListener("dragleave", p),
          t.removeEventListener("drop", v),
          t.removeEventListener("dragend", d));
      }
    );
  }, [i, n]);
}
function q(e) {
  let [n, i] = u.default.useState(!1);
  return (
    u.default.useEffect(() => {
      if (e) return;
      let o = 0,
        s = new AbortController(),
        t = { capture: !0, signal: s.signal };
      (window.addEventListener(
        "dragenter",
        (a) => {
          g(a) && ((o += 1), i(!0));
        },
        t
      ),
        window.addEventListener(
          "dragleave",
          (a) => {
            g(a) && ((o = Math.max(0, o - 1)), i(o > 0));
          },
          t
        ));
      let c = () => {
        ((o = 0), i(!1));
      };
      return (
        window.addEventListener("drop", c, t),
        window.addEventListener("dragend", c, t),
        () => {
          (s.abort(), c());
        }
      );
    }, [e]),
    n
  );
}
var W = "Files";
function g(e) {
  return !!e.dataTransfer && e.dataTransfer.types.includes(W);
}
async function le(e, n, i, o, s = F) {
  if (!n || n.length === 0 || !L(e.stores.scopeStore.active)) return;
  let t = e.stores.scopeStore.active.id,
    c = P(e.tree, e.stores.scopeStore.active, [], i),
    a = new x(e);
  for (let l of n) a.add(l);
  let d = (await a.results()).filter(M),
    p = _(i, d),
    v = s();
  if (!v) return;
  let r = null;
  d.forEach((l, h) => {
    l.dimensions ||
      I({
        key: "video-dimension-warning",
        variant: "warning",
        duration: 5e3,
        primaryText: "Couldn\u2019t get video size.",
        secondaryText: "Using defaults.",
        type: "add",
      });
    let U = y(l.filename, null, l.originalFilename, null, null, l.dimensions ?? null),
      T = l.dimensions ?? k,
      w = new S({
        codeComponentIdentifier: v.value,
        width: T.width / window.devicePixelRatio,
        height: T.height / window.devicePixelRatio,
        ...C({ srcFile: { type: "file", value: U }, srcType: { type: "enum", value: "Upload" } }),
      });
    (d.length > 1 && h === 0 && (r = w.id),
      e.scheduler.process(() => {
        if (!e.tree.get(t)) return;
        if (!L(e.stores.scopeStore.active)) {
          G({
            engine: e,
            videoComponent: w,
            originScopeId: t,
            originParentId: c,
            canvasPoint: p[h] ?? i,
          });
          return;
        }
        N({
          engine: e,
          component: w,
          canvasPoint: p[h] ?? i,
          source: "insert_panel",
          notDraggedOntoCanvas: o !== "drop",
        });
      }));
  });
  let E = r;
  E &&
    e.scheduler.process(() => {
      !e.tree.get(E) ||
        e.stores.scopeStore.active.id !== t ||
        e.stores.selectionStore.set(E, { switchToProperties: !0 });
    });
}
function G({ engine: e, videoComponent: n, originScopeId: i, originParentId: o, canvasPoint: s }) {
  let t = e.tree.getNode(o) ? o : void 0;
  (n.set(R(e, t, s, { width: n.width, height: n.height })),
    V({ canvasNode: n, source: "insert_panel", isDrag: !0, engine: e }),
    e.stores.scopeStore.insertNode(n, t, void 0, void 0, i));
}
function _(e, n) {
  let i = e.x;
  return n.map((s, t) => {
    let a = (s.dimensions ?? k).width / window.devicePixelRatio,
      d = t === 0 ? a / 2 : 0,
      p = { x: i + a / 2 - d, y: e.y };
    return ((i += a - d), p);
  });
}
var k = { width: 300, height: 300 };
export { z as a, X as b, A as c, q as d, le as e };
//# sourceMappingURL=https://app.framerstatic.com/chunk-6QUG67LZ.mjs.map
