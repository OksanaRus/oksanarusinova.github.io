import { a as P, b as Y, c as U, d as X, f as $ } from "./chunk-RJTT2VRW.mjs";
import { m as z } from "./chunk-YC73KPTE.mjs";
import { f as D } from "./chunk-J64RTGW2.mjs";
import { b as F } from "./chunk-57VGEEAA.mjs";
import { a as T, b as L } from "./chunk-SMHNX4RU.mjs";
import { h as x } from "./chunk-BN44CDWY.mjs";
import { a as V } from "./chunk-SWYZG2NI.mjs";
import { j as N } from "./chunk-ZXPZRVKN.mjs";
import { e as I } from "./chunk-WLHSDIGQ.mjs";
var n = I(V(), 1);
function G(t, e) {
  return e === null ? !1 : t > e;
}
function pt(t, e) {
  let r = D(t),
    o = D(e);
  if (t <= e || r !== o) return r;
  let m = (a) =>
    new Intl.NumberFormat("en-US", {
      notation: "compact",
      compactDisplay: "short",
      maximumFractionDigits: a,
      roundingMode: "ceil",
    }).format(t);
  for (let a of [2, 1]) {
    let c = m(a);
    if (c !== o) return c;
  }
  return r;
}
function H(t, e, r = "Please select fewer days.") {
  let o = pt(t, e),
    m = D(e);
  return `This period has ${o} events, exceeding the ${m} limit. ${r}`;
}
function h(t, e, r) {
  return { source: t, rangeDays: z(e.startDate, e.endDate), eventCount: r };
}
function W(t, e, r) {
  x("analytics_export_start", h(t, e, r));
}
function q(t, e, r) {
  x("analytics_export_success", h(t, e, r));
}
function B(t, e, r) {
  x("analytics_export_cancel", h(t, e, r));
}
function J(t, e, r, o) {
  x("analytics_export_fail", { ...h(t, e, r), reason: o });
}
var d = I(V(), 1);
function K(t, e) {
  if (t === e) return t;
  if (e > t) {
    let r = Math.max(1, Math.ceil((e - t) / 6));
    return Math.min(t + r, e);
  }
  return e;
}
function Q({ transferredEvents: t, totalEvents: e, isComplete: r }) {
  return r ? 1 : e <= 0 ? 0 : Math.min(t / e, 0.99);
}
function Z({ phase: t, totalEvents: e, transferredEvents: r }) {
  let o = t === "complete" ? e : r,
    [m, a] = (0, d.useState)(0);
  ((0, d.useEffect)(() => {
    t === "inactive" && a(0);
  }, [t]),
    (0, d.useEffect)(() => {
      t === "complete" && a(e);
    }, [t, e]),
    (0, d.useEffect)(() => {
      if (t !== "exporting") return;
      let A = () => {
        a((_) => K(_, o));
      };
      A();
      let S = window.setInterval(A, 100);
      return () => window.clearInterval(S);
    }, [t, o]));
  let c =
    t === "inactive"
      ? 0
      : Q({ transferredEvents: m, totalEvents: e, isComplete: t === "complete" });
  return { displayedEventCount: m, progress: c };
}
var j = N("useAnalyticsExport");
function tt(t) {
  return t instanceof T && t.status === 403;
}
function ft(t) {
  return tt(t)
    ? "Analytics export is not available on this plan."
    : t instanceof P
      ? t.message
      : "Something went wrong while exporting. Please try again.";
}
function Et(t) {
  return t instanceof P
    ? "incomplete"
    : t instanceof T && t.status === L.Forbidden
      ? "entitlement"
      : "unknown";
}
function Rt(t, e, r, o, m) {
  let [a, c] = (0, n.useState)("idle"),
    [A, S] = (0, n.useState)(0),
    [_, et] = (0, n.useState)(),
    [l, rt] = (0, n.useState)(0),
    [nt, w] = (0, n.useState)(0),
    [O, g] = (0, n.useState)("inactive"),
    [ot, b] = (0, n.useState)(),
    [st, M] = (0, n.useState)(),
    { displayedEventCount: it, progress: at } = Z({
      phase: O,
      totalEvents: l,
      transferredEvents: nt,
    }),
    v = (0, n.useRef)(),
    C = (0, n.useRef)(!1),
    f = (0, n.useRef)(!1);
  (0, n.useEffect)(() => () => v.current?.abort(), []);
  let u = e?.startDate,
    p = e?.endDate;
  (0, n.useEffect)(() => {
    if (!u || !p) {
      c("idle");
      return;
    }
    let s = new AbortController();
    return (
      c("loading"),
      et(void 0),
      $(t, { startDate: u, endDate: p }, s.signal)
        .then(({ eventCount: i }) => {
          if (s.signal.aborted) return;
          rt(i);
          let k = r !== null && G(i, r);
          c(k ? "over_limit" : "ready");
        })
        .catch((i) => {
          s.signal.aborted || F(i) || (j.reportError(i), c("error"));
        }),
      () => s.abort()
    );
  }, [u, p, t, r, A]);
  let ct = (0, n.useCallback)(() => S((s) => s + 1), []),
    y = (0, n.useCallback)(
      (s) => {
        !o || !f.current || ((f.current = !1), B(o, s, l));
      },
      [o, l]
    ),
    lt = (0, n.useCallback)(async () => {
      if (!u || !p || a !== "ready" || C.current) return;
      let s = { startDate: u, endDate: p };
      ((C.current = !0), b(void 0), M(void 0), w(0));
      let E = new AbortController();
      ((v.current = E), (f.current = !1), o && (W(o, s, l), (f.current = !0)));
      try {
        let i = Y() ? await U(s, E.signal) : void 0,
          k = performance.now();
        return (
          g("exporting"),
          await X(t, s, { signal: E.signal, writable: i, onTransferredEvents: w }),
          E.signal.aborted
            ? (y(s), "aborted")
            : (M(performance.now() - k),
              g("complete"),
              o && f.current && ((f.current = !1), q(o, s, l)),
              "complete")
        );
      } catch (i) {
        return E.signal.aborted || (g("inactive"), F(i))
          ? (y(s), "aborted")
          : (!tt(i) && !(i instanceof P) && j.reportError(i),
            o && f.current && ((f.current = !1), J(o, s, l, Et(i))),
            b(ft(i)),
            "failed");
      } finally {
        v.current === E && (C.current = !1);
      }
    }, [t, u, p, a, o, l, y]),
    ut = (0, n.useCallback)(() => {
      (v.current?.abort(),
        (C.current = !1),
        g("inactive"),
        w(0),
        b(void 0),
        M(void 0),
        u && p && y({ startDate: u, endDate: p }));
    }, [u, p, y]),
    R;
  return (
    a === "over_limit" && r !== null
      ? (R = H(l, r, m))
      : a === "error" && (R = _ ?? "Could not estimate export size for this range. Try again."),
    {
      volumeCheck: a,
      volumeMessage: R,
      retryVolumeCheck: ct,
      totalEvents: l,
      phase: O,
      errorMessage: ot,
      exportDurationMs: st,
      setErrorMessage: b,
      displayedEventCount: it,
      progress: at,
      start: lt,
      cancel: ut,
    }
  );
}
export { Rt as a };
//# sourceMappingURL=https://app.framerstatic.com/chunk-VZJKAPK5.mjs.map
