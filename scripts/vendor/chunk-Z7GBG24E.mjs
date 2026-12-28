import { _ as D } from "./chunk-QDPC5T6L.mjs";
import { Oc as d } from "./chunk-4PJ76OJM.mjs";
import { a as x, g as m } from "./chunk-WCKYYOJP.mjs";
import { c as P, d as f, e as y, i as C } from "./chunk-UZPM4XYH.mjs";
import { a as q } from "./chunk-AP5M2FJ2.mjs";
import { a as b } from "./chunk-NCNMTHT5.mjs";
import { a as K } from "./chunk-2FCXHKEL.mjs";
import { a as A } from "./chunk-SWYZG2NI.mjs";
import { n as g } from "./chunk-7TIAP3O4.mjs";
import { e as R } from "./chunk-WLHSDIGQ.mjs";
function M(r) {
  return new Promise((e, t) => {
    try {
      new URL(r);
      let s = new Image();
      ((s.onload = () => e()), (s.onerror = t), (s.src = r));
    } catch (s) {
      t(s);
    }
  });
}
var c = R(A(), 1);
function N(r) {
  return typeof r == "object" && r !== null;
}
function I(r, e) {
  if (e === "") return r;
  let t = e.split(/[.[\]]+/u).filter((n) => n.length > 0),
    s = r;
  for (let n of t) {
    if (!N(s)) return;
    s = s[n];
  }
  return s;
}
var k = R(K(), 1);
function l(r) {
  return `${r.credentials}:${r.url}`;
}
var B = { status: "loading", data: void 0 };
function W(r) {
  return f(r) && !Number.isNaN(Number(r));
}
function L(r, e) {
  switch (r) {
    case "string":
      return f(e) || y(e);
    case "color":
      return f(e);
    case "boolean":
      return P(e);
    case "number":
      return y(e) || W(e);
    case "link":
    case "image":
      return f(e) && d(e, !1);
    default: {
      let t = r;
      return !1;
    }
  }
}
function E(r, e) {
  if (r.status === "loading") return e.fallbackValue;
  if (r.status === "error") throw r.error;
  let t = I(r.data, e.resultKeyPath);
  if (C(t)) throw new Error(`Key '${e.resultKeyPath}' not found in response`);
  if (!L(e.resultOutputType, t))
    throw new Error(`Resolved value '${t}' is not valid for type '${e.resultOutputType}'`);
  return t;
}
var Q = 5e3;
function T(r) {
  return Math.max(r * 1e3, Q);
}
function w(r, e) {
  if (m.current() === m.canvas) return !1;
  let t = T(e),
    s = Date.now(),
    n = r + t;
  return s >= n;
}
var F = () => {},
  v = class r {
    static cacheKey = "framer-fetch-client-cache";
    responseValues = new Map();
    #e = new Map();
    #s = new Set();
    #t = new Map();
    #r = new Map();
    #n = new Map();
    #o = new Map();
    unmount() {
      for (let [e, t] of this.#o) (clearInterval(t), this.#o.delete(e));
    }
    stopQueryRefetching(e) {
      let t = l(e),
        s = this.#o.get(t);
      s && (clearInterval(s), this.#o.delete(t));
    }
    startQueryRefetching(e) {
      let t = l(e),
        s = this.#o.get(t),
        n = this.#t.get(t);
      if (s || !n) return;
      let o = Math.min(T(n), 2 ** 31 - 1),
        a = x.setInterval(() => {
          if (document.visibilityState === "hidden") return;
          let h = this.#r.get(t);
          !n || !h || this.fetchWithCache({ ...e, cacheDuration: n });
        }, o);
      this.#o.set(t, a);
    }
    hydrateCache() {
      try {
        let e = localStorage.getItem(r.cacheKey);
        if (!e) return;
        let t = JSON.parse(e);
        if (typeof t != "object") throw new Error("Invalid cache data");
        for (let s in t) {
          let n = t[s];
          if (!Array.isArray(n) || n.length !== 3) throw new Error("Invalid cache data");
          let [o, a, h] = n;
          w(o, a) ||
            (this.#r.set(s, o),
            this.#t.set(s, a),
            this.responseValues.set(s, { status: "success", data: h }));
        }
      } catch {
        try {
          localStorage.removeItem(r.cacheKey);
        } catch {}
      }
    }
    setResponseValue(e, t) {
      (this.responseValues.set(e, t), this.persistCache());
      let s = this.#e.get(e);
      if (s) for (let n of s) n();
    }
    persistCache = D(() => {
      let e = {};
      for (let [t, s] of this.responseValues) {
        if (!s || s.status !== "success") continue;
        let n = this.#t.get(t);
        if (!n || n === 0) continue;
        let o = this.#r.get(t);
        o && ((o && w(o, n)) || (e[t] = [o, n, s.data]));
      }
      try {
        localStorage.setItem(r.cacheKey, JSON.stringify(e));
      } catch {}
    }, 500);
    async prefetch(e) {
      if (!g() || !d(e.url, !1)) return;
      let t = l(e);
      (this.#s.add(t), await this.fetchWithCache(e));
      let s = this.getValue(t);
      if (!s || s.status === "loading") throw new Error("Unexpected result status for prefetch");
      let n = this.#e.get(t);
      for (let a of n ?? []) a();
      let o = E(s, e);
      return (e.resultOutputType === "image" && f(o) && (await M(o).catch(F)), o);
    }
    async fetchWithCache(e) {
      if (!g()) return;
      let t = l(e),
        s = this.#n.get(t);
      if (s) return s;
      let n = this.#r.get(t),
        o = n && w(n, e.cacheDuration);
      if (this.responseValues.has(t) && !o) return;
      this.responseValues.get(t) || this.setResponseValue(t, B);
      let i = (async () => {
        try {
          let u = await fetch(e.url, { method: "GET", credentials: e.credentials });
          if (!u.ok) {
            this.setResponseValue(t, {
              status: "error",
              error: new Error("Invalid Response Status"),
              data: void 0,
            });
            return;
          }
          let p = await u.json();
          (this.setResponseValue(t, { status: "success", data: p }), this.#r.set(t, Date.now()));
        } catch (u) {
          this.setResponseValue(t, { status: "error", error: u, data: void 0 });
        }
      })();
      return (
        this.#n.set(t, i),
        i.finally(() => {
          this.#n.delete(t);
        }),
        i
      );
    }
    getValue(e, t = !1) {
      if (!(t && !this.#s.has(e))) return this.responseValues.get(e);
    }
    subscribe(e, t, s = !1) {
      let { url: n, cacheDuration: o } = e;
      if (!d(n, !1)) return F;
      let a = l(e),
        h = this.#t.get(a);
      ((!h || o < h) && this.#t.set(a, o),
        s || (this.startQueryRefetching(e), this.fetchWithCache(e)));
      let i = this.#e.get(a) ?? new Set();
      return (
        i.add(t),
        this.#e.set(a, i),
        () => {
          let u = this.#e.get(a);
          u && (u.delete(t), u.size === 0 && (this.#e.delete(a), this.stopQueryRefetching(e)));
        }
      );
    }
  },
  S = c.createContext(void 0),
  O = c.createContext(!0),
  re = ({ children: r, client: e }) => {
    let [t] = c.useState(() => e ?? new v()),
      [s, n] = c.useState(!0);
    return (
      c.useEffect(
        () => (
          t.hydrateCache(),
          c.startTransition(() => {
            n(!1);
          }),
          () => t.unmount()
        ),
        [t]
      ),
      (0, k.jsx)(O.Provider, {
        value: s,
        children: (0, k.jsx)(S.Provider, { value: t, children: r }),
      })
    );
  },
  V = class {
    constructor(e, t) {
      this.client = e;
      this.requests = t;
      (this.setRequests(t, { onlyPrefetched: !0 }),
        (this.#r = { status: "loading", data: t.map((s) => s.fallbackValue) }),
        (this.#t = this.#r));
    }
    client;
    requests;
    #e = new Map();
    #s = new Set();
    #t;
    #r;
    #n = !0;
    setRequests(e, { onlyPrefetched: t = !1 }) {
      let s = this.requests;
      this.requests = e;
      let n = new Map(e.map((i) => [l(i), i])),
        o = Array.from(n.keys()),
        a = this.#n !== t;
      if (
        (t || (this.#n = !1), !(o.length !== this.#e.size || o.some((i) => !this.#e.has(i))) && !a)
      ) {
        b(s, e) || this.updateResults();
        return;
      }
      for (let i of this.#e.keys()) (this.#e.get(i)?.(), this.#e.delete(i));
      for (let i of o) {
        let u = n.get(i);
        if (!u) continue;
        let p = this.client.subscribe(u, this.updateResults, t);
        this.#e.set(i, p);
      }
      this.#s.size !== 0 && this.updateResults();
    }
    updateResults = () => {
      let e = [],
        t = new Set(),
        s = [];
      for (let a of this.requests) {
        let h = l(a),
          i = this.client.getValue(h, this.#n);
        if (!i) {
          (t.add("loading"), e.push(a.fallbackValue));
          continue;
        }
        t.add(i.status);
        try {
          let u = E(i, a);
          e.push(u);
        } catch (u) {
          (e.push(C(a.errorFallbackValue) ? a.fallbackValue : a.errorFallbackValue), s.push(u));
        }
      }
      let o = {
        status: t.has("error") ? "error" : t.has("loading") ? "loading" : "success",
        data: e,
      };
      b(o, this.#t) ||
        ((this.#t = o),
        s.length > 0 &&
          !t.has("loading") &&
          this.#s.size > 0 &&
          console.error(
            "Fetch failed: " +
              s.join(`
`)
          ));
      for (let a of this.#s) a();
    };
    unmount() {
      for (let e of this.#s) e();
      for (let e of this.#e.values()) e();
    }
    subscribe = (e) => (
      this.#s.add(e),
      this.updateResults(),
      () => {
        this.#s.delete(e);
      }
    );
    getServerResults = () => this.#r;
    getResults = () => this.#t;
  };
function ne(r, e, t) {
  let s = c.useContext(S);
  if (!s) throw new Error("useFetchRequest must be used within a FetchClientProvider");
  let n = c.useContext(O),
    [o] = c.useState(() => new V(s, r));
  (c.useLayoutEffect(() => {
    e || o.setRequests(r, { onlyPrefetched: !1 });
  }, [r, o, e]),
    c.useEffect(() => () => o.unmount(), [o]));
  let a = c.useCallback((u) => (n || e ? F : o.subscribe(u)), [e, o, n]),
    h = c.useSyncExternalStore(a, o.getResults, o.getServerResults),
    i = c.useDeferredValue(h);
  return q(() => t(i.data, i.status), [i, t]);
}
function oe() {
  let r = c.useContext(S);
  if (!r) throw new Error("useFetchRequest must be used within a FetchClientProvider");
  return c.useCallback((e) => r.prefetch(e), [r]);
}
export { M as a, l as b, L as c, E as d, v as e, re as f, ne as g, oe as h };
//# sourceMappingURL=https://app.framerstatic.com/chunk-Z7GBG24E.mjs.map
