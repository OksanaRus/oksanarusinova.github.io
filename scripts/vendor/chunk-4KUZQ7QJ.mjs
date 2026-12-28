import { a as u } from "./chunk-7AXRIJCH.mjs";
import { P as o } from "./chunk-BYLR57UX.mjs";
import { je as p } from "./chunk-4PJ76OJM.mjs";
import { g as c } from "./chunk-UZPM4XYH.mjs";
var b = "main",
  D = "data-framer-importmap",
  P = "data-framer-es-module-shims",
  Q = "data-framer-bundle",
  k = "main";
var E = "framerHydrateV2";
var I = "framerGeneratedPage",
  R = "framer-search-index";
var M = "framer-search-index-fallback",
  $ = "<!-- Start of headStart -->",
  j = "<!-- End of headStart -->",
  O = "<!-- Start of headEnd -->",
  A = "<!-- End of headEnd -->",
  B = "<!-- Start of bodyStart -->",
  U = "<!-- End of bodyStart -->",
  q = "<!-- Start of bodyEnd -->",
  L = "<!-- End of bodyEnd -->";
function h(t, r) {
  let e = new URL(`${t.endpoint}/${encodeURIComponent(t.siteId)}/${r}`);
  return (
    e.searchParams.set("version", String(t.version)),
    e.searchParams.set("saveId", t.saveId),
    e.searchParams.set("branchId", t.branchId),
    e.searchParams.set("bundle", t.bundle),
    t.preview !== void 0 && e.searchParams.set("preview", t.preview),
    t.secretProjectId !== void 0 && e.searchParams.set("projectId", t.secretProjectId),
    e.toString()
  );
}
var l = 8e3;
function m(t) {
  if (!c(t)) return !1;
  let r = "data" in t,
    e = "error" in t;
  return r === e ? !1 : r || typeof t.error == "string";
}
var g = new Set([408, 429, 500, 502, 503, 504]),
  y = 3,
  v = 250,
  x = 5e3;
async function S(t) {
  let r = Date.now() + x;
  for (let e = 0; ; e++) {
    try {
      let n = await fetch(t, { headers: { Accept: "application/json" } });
      if (!g.has(n.status) || e === y || Date.now() >= r) return n;
    } catch (n) {
      if (e === y || Date.now() >= r) throw n;
    }
    await p(e, v);
  }
}
var f = class {
  constructor(r, e = S) {
    this.fetch = e;
    this.url = h(r, "query");
  }
  fetch;
  url;
  pendingQueries = [];
  query(r) {
    return new Promise((e, n) => {
      (this.pendingQueries.length === 0 && setTimeout(this.sendPendingQueries),
        this.pendingQueries.push({ text: JSON.stringify(r), resolve: e, reject: n }));
    });
  }
  sendPendingQueries = () => {
    let r = this.pendingQueries.sort((n, a) => w(n.text, a.text));
    this.pendingQueries = [];
    let e = [];
    for (let n of r)
      (e.length > 0 && this.requestUrl([...e, n]).length > l && (this.send(e), (e = [])),
        e.push(n));
    this.send(e);
  };
  requestUrl(r) {
    let e = new URL(this.url),
      [n] = r;
    return (
      r.length === 1 && n
        ? e.searchParams.set("query", n.text)
        : e.searchParams.set("batch", `[${r.map((a) => a.text).join(",")}]`),
      e.href
    );
  }
  async send(r) {
    try {
      let e = await this.fetchData(this.requestUrl(r)),
        n = r.length === 1 ? [e] : e;
      if (!Array.isArray(n) || n.length !== r.length || !n.every(u))
        throw new o("Query returned invalid response");
      n.forEach((a, s) => r[s]?.resolve(a));
    } catch (e) {
      for (let n of r) n.reject(e);
    }
  }
  async fetchData(r) {
    let e = await this.fetch(r);
    if (
      e.headers.get("content-type")?.split(";", 1)[0]?.trim().toLowerCase() !== "application/json"
    )
      throw new o(`Query failed with status ${e.status}: Expected JSON response`);
    let a;
    try {
      a = await e.json();
    } catch {
      throw new o("Query returned invalid JSON");
    }
    let s = m(a) ? a : void 0,
      d = s && "data" in s ? s.data : void 0,
      i = s && "error" in s ? s.error : void 0;
    if (i !== void 0 || !e.ok)
      throw new o(`Query failed with status ${e.status}${i !== void 0 ? `: ${i}` : ""}`);
    if (d === void 0) throw new o("Query returned invalid response");
    return d;
  }
};
function w(t, r) {
  return t < r ? -1 : t > r ? 1 : 0;
}
function V(t) {
  return { start: `<!-- Snippet: ${t} -->`, end: `<!-- SnippetEnd: ${t} -->` };
}
export {
  b as a,
  D as b,
  P as c,
  Q as d,
  k as e,
  E as f,
  I as g,
  R as h,
  M as i,
  $ as j,
  j as k,
  O as l,
  A as m,
  B as n,
  U as o,
  q as p,
  L as q,
  h as r,
  f as s,
  V as t,
};
//# sourceMappingURL=https://app.framerstatic.com/chunk-4KUZQ7QJ.mjs.map
