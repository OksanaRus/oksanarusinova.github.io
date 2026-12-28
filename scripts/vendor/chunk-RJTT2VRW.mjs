import { c as v } from "./chunk-D3BIVQHH.mjs";
import { ie as A } from "./chunk-4PJ76OJM.mjs";
import { a as E } from "./chunk-RGIVTIJI.mjs";
import { b as h } from "./chunk-57VGEEAA.mjs";
import { a as p } from "./chunk-SMHNX4RU.mjs";
import { r as x } from "./chunk-7TIAP3O4.mjs";
import { g as b } from "./chunk-ARJ7WQTJ.mjs";
import { b as g } from "./chunk-4JY5UMT2.mjs";
function d(e) {
  let t = 0,
    r = !1,
    n = (o) => {
      let a = o;
      return (e && (a -= 1), Math.max(0, a));
    },
    s = () => t + (r ? 1 : 0);
  return {
    addText(o) {
      if (!o) return n(s());
      for (let a = 0; a < o.length; a++)
        o[a] ===
        `
`
          ? (t++, (r = !1))
          : (r = !0);
      return n(s());
    },
    finish() {
      return (r && (t++, (r = !1)), n(t));
    },
  };
}
var w = "text/csv;charset=utf-8",
  O = "X-Next-Cursor",
  k = 1e4,
  f = 4,
  _ = 500,
  m = class extends Error {
    name = "AnalyticsExportIncompleteError";
  };
function D(e) {
  return e.headers.get(O)?.trim() || void 0;
}
function S(e) {
  return e === 429 || e >= 500;
}
function R(e) {
  let t = e.status ?? 0;
  return t >= 400 && t < 500 && t !== 429 ? !1 : S(t);
}
function M(e) {
  if (!R(e)) {
    let { message: t, status: r, data: n, code: s, ref: o, skipSentry: a } = e;
    return new p({
      message: t,
      status: r,
      data: n,
      code: s,
      ref: o,
      isTemporary: !1,
      skipSentry: a,
    });
  }
  return e;
}
async function N(e) {
  let t = e.statusText || "Analytics export request failed",
    r = {};
  try {
    let s = await e.text();
    if (s)
      try {
        let o = JSON.parse(s);
        (typeof o.error?.message == "string" && (t = o.error.message), b(o.data) && (r = o.data));
      } catch {
        t = s;
      }
  } catch {}
  let n = e.status;
  return new p({ message: t, status: n, data: r, isTemporary: S(n) });
}
async function X(e, t, r) {
  let n = `/web/analytics/${e}/events-export`;
  for (let s = 0; s < f; s++) {
    if (s > 0) {
      if (r?.aborted) throw new DOMException("The operation was aborted.", "AbortError");
      await A(s, _);
    }
    try {
      let o = await E.getRaw(n, t, r);
      if (o.ok) return o;
      let a = await N(o);
      if (!a.isTemporary || s === f - 1) throw a;
    } catch (o) {
      if (h(o)) throw o;
      if (o instanceof p) {
        let a = M(o);
        if (!R(a) || s === f - 1) throw a;
        continue;
      }
      if (s === f - 1) throw o;
    }
  }
  throw new Error("Analytics export page fetch exhausted retries");
}
async function* B(e, { startDate: t, endDate: r }, n, s) {
  let o,
    a = !0,
    u = new Set();
  for (let i = 0; i < k; i++) {
    s?.(i + 1);
    let c = await X(e, { startDate: t, endDate: r, includeHeader: a, cursor: o }, n);
    yield c;
    let l = D(c);
    if (!l) return;
    if (u.has(l)) throw new m("Export pagination repeated; try again or use a smaller date range.");
    (u.add(l), (o = l), (a = !1));
  }
  throw new m("Export is too large to download in one file. Try a smaller date range.");
}
async function T(e, t, r, n) {
  let s = 0,
    o = 0;
  for await (let a of B(e, t, r.signal, r.onPageStarted)) {
    let u = o,
      c = await n(a, s === 0, (l) => {
        r.onTransferredEvents?.(u + l);
      });
    ((o += c), s++, r.onPageComplete?.(s, o));
  }
}
async function H(e, t, r) {
  let n = [],
    s = F(t);
  return (
    await T(e, t, r, async (o, a, u) => {
      let i = await o.text();
      n.push(new Blob([i], { type: w }));
      let c = d(a);
      c.addText(i);
      let l = c.finish();
      return (u(l), l);
    }),
    { blob: new Blob(n, { type: w }), filename: s }
  );
}
function C() {
  let e = globalThis.showSaveFilePicker;
  if (typeof e == "function") return e.bind(globalThis);
}
function W() {
  return !x() && C() !== void 0;
}
async function $(e, t) {
  if (t?.aborted) throw new DOMException("The operation was aborted.", "AbortError");
  let r = C();
  if (!r) throw new Error("File System Access API is not available");
  let n = await r({
    suggestedName: F(e),
    types: [{ description: "CSV", accept: { "text/csv": [".csv"] } }],
  });
  if (t?.aborted) throw new DOMException("The operation was aborted.", "AbortError");
  return n.createWritable();
}
async function Z(e, t, r = {}) {
  if (W()) {
    await L(e, t, r);
    return;
  }
  let { blob: n, filename: s } = await H(e, t, r);
  v(n, s);
}
async function L(e, t, r) {
  let n = r.writable;
  n || (n = await $(t, r.signal));
  try {
    (await T(e, t, r, async (s, o, a) =>
      G({ response: s, writable: n, includesHeader: o, onPageProgress: a })
    ),
      g(n),
      await n.close());
  } catch (s) {
    throw (await n?.abort().catch(() => {}), s);
  }
}
async function G({ response: e, writable: t, includesHeader: r, onPageProgress: n }) {
  if (!e.body) {
    let i = await e.text(),
      c = new Blob([i], { type: w });
    await t.write(c);
    let l = d(r);
    l.addText(i);
    let y = l.finish();
    return (n(y), y);
  }
  let s = e.body.getReader(),
    o = new TextDecoder(),
    a = d(r);
  for (;;) {
    let { done: i, value: c } = await s.read();
    if (i) break;
    (await t.write(c), n(a.addText(o.decode(c, { stream: !0 }))));
  }
  a.addText(o.decode());
  let u = a.finish();
  return (n(u), u);
}
function P(e) {
  let [t, r, n] = e.split("-");
  return `${n}-${r}-${t.slice(-2)}`;
}
function F({ startDate: e, endDate: t }) {
  let r = P(e),
    n = P(t);
  return `Analytics Export \u2014 ${r} \u2192 ${n}.csv`;
}
async function ee(e, { startDate: t, endDate: r }, n) {
  return await E.get(`/web/analytics/${e}/events-export-count`, { startDate: t, endDate: r }, n);
}
export { m as a, W as b, $ as c, Z as d, F as e, ee as f };
//# sourceMappingURL=https://app.framerstatic.com/chunk-RJTT2VRW.mjs.map
