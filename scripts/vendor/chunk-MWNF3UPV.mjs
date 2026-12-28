import { a as Me } from "./chunk-DQX3FQLG.mjs";
import { a as ye } from "./chunk-VZJKAPK5.mjs";
import { c as le, f as me, g as de, j as pe, k as fe, l as he } from "./chunk-YC73KPTE.mjs";
import { C as vt } from "./chunk-GHASBMXL.mjs";
import { b as wt } from "./chunk-MHNQW3AB.mjs";
import { t as Et } from "./chunk-VTT6F5VS.mjs";
import { j as ie } from "./chunk-PGZQJL7J.mjs";
import { se } from "./chunk-FJMPHGH3.mjs";
import {
  Km as Ot,
  Wk as At,
  a as kt,
  b as Ut,
  e as Tt,
  k as $t,
  l as ot,
} from "./chunk-BCFF2FHF.mjs";
import { a as we } from "./chunk-GNMVYMSU.mjs";
import { g as ve } from "./chunk-OHH3HOBI.mjs";
import { a as ht } from "./chunk-IAW7TGBB.mjs";
import { c as O } from "./chunk-45BCIQHG.mjs";
import { b as ce } from "./chunk-MENZDGOH.mjs";
import { f as ue } from "./chunk-J64RTGW2.mjs";
import { d as ae } from "./chunk-ZURJI63S.mjs";
import { a as Mt } from "./chunk-KRZ5Y5PU.mjs";
import { b as X } from "./chunk-HGCC7CY2.mjs";
import { g as be } from "./chunk-UHUXFMTS.mjs";
import { b as ne } from "./chunk-G3KF7MVA.mjs";
import { b as ge } from "./chunk-MLLVM74B.mjs";
import { a as re } from "./chunk-RM2JK3Y4.mjs";
import { a as bt } from "./chunk-4HRYW54D.mjs";
import { a as z } from "./chunk-PWRZTSCR.mjs";
import { a as q } from "./chunk-QD6AFLKE.mjs";
import { e as yt } from "./chunk-2VCLZHP2.mjs";
import { h as oe } from "./chunk-BN44CDWY.mjs";
import { a as S } from "./chunk-QFU6OGL3.mjs";
import { h as J } from "./chunk-DPHJW6UJ.mjs";
import { b as it } from "./chunk-UF2F6AK6.mjs";
import { a as xe } from "./chunk-UAMXF3FE.mjs";
import { a as V } from "./chunk-2FCXHKEL.mjs";
import { a as xt } from "./chunk-SWYZG2NI.mjs";
import { b as Vt, j as Qt } from "./chunk-ZXPZRVKN.mjs";
import { k as Zt } from "./chunk-7TIAP3O4.mjs";
import { b as te, p as ee, r as qt } from "./chunk-ARJ7WQTJ.mjs";
import { b as It } from "./chunk-4JY5UMT2.mjs";
import { e as T } from "./chunk-WLHSDIGQ.mjs";
var nt = T(xt(), 1);
var Ce = "mlw5h84";
var Se = "l1y2h2pr";
var rt = T(V(), 1),
  Ee = ({
    title: e,
    description: n,
    finishedCount: r,
    totalCount: s,
    formatCount: u = ue,
    progress: i,
    hasBackdrop: x = !1,
    showCloseButton: b = !0,
    completed: p,
    onComplete: w,
    onCancel: y,
    onDismiss: M,
    textClassName: c,
    cancelButtonText: f = "Cancel",
    cancelButtonEnabled: A = !0,
    completeButtonVariant: v = "primary",
  }) => {
    let B = Mt("default");
    return (0, rt.jsxs)(X.Root, {
      onDismiss: M,
      hasBackdrop: x,
      ...B,
      children: [
        (0, rt.jsx)(X.Header, {
          accessory: ee(s)
            ? void 0
            : (0, rt.jsxs)("span", { className: Se, children: [u(r ?? 0), " / ", u(s)] }),
          closeButton: b,
          separator: !1,
          children: e,
        }),
        (0, rt.jsxs)(X.Content, {
          children: [
            (0, rt.jsx)(we, { value: i }),
            (0, rt.jsx)(X.Text, { className: c, children: n }),
          ],
        }),
        (0, rt.jsx)(X.Footer, {
          separator: !1,
          children: p
            ? (0, rt.jsx)(X.ActionButton, { variant: v, onClick: w, children: "Done" })
            : (0, rt.jsx)(X.CancelButton, { onClick: y, enabled: A, children: f }),
        }),
      ],
    });
  };
var Bt = T(xt(), 1);
var De = "e9iri62",
  Re = "e1s00ksr",
  Pe = "u1jeiq41",
  Ie = "u16l8iq3";
var Te = "d3mhsir",
  Ae = "dget8z4",
  Be = "d1smn7ai",
  _t = "d1rhv2qg";
var _ = T(V(), 1);
function Po() {
  if (typeof HTMLInputElement > "u" || !("showPicker" in HTMLInputElement.prototype)) return !1;
  let e = navigator.userAgent;
  return !(/Safari/i.test(e) && !/Chrome|Chromium|CriOS|Edg|OPR|Firefox|FxiOS/i.test(e));
}
var Kt = Po();
function Le({
  id: e,
  value: n,
  onChange: r,
  min: s,
  max: u,
  disabled: i,
  className: x,
  showUtcDayLabel: b,
}) {
  let [p] = (0, Bt.useState)(n),
    w = (0, Bt.useRef)(null),
    y = () => {
      let f = w.current;
      if (!(!f || i)) {
        if ((f.focus({ preventScroll: !0 }), Kt))
          try {
            f.showPicker();
            return;
          } catch {}
        f.click();
      }
    },
    M = S(Te, b && De, x),
    c = (0, _.jsxs)(_.Fragment, {
      children: [
        (0, _.jsx)("input", {
          id: e,
          ref: w,
          type: "date",
          className: S(Ae, Kt && Be),
          value: n,
          onChange: (f) => r(f.target.value || p),
          onKeyDown: (f) => f.preventDefault(),
          min: s,
          max: u,
          disabled: i,
        }),
        b
          ? (0, _.jsx)(z, {
              direction: "row",
              alignItems: "center",
              justifyContent: "space-between",
              className: S(_t, Re),
              children: (0, _.jsxs)(z, {
                direction: "row",
                alignItems: "center",
                gap: q.css.inputSpacingSmall,
                className: Pe,
                children: [
                  (0, _.jsx)("span", { children: Io(n) }),
                  (0, _.jsx)("span", { className: Ie, children: "UTC" }),
                ],
              }),
            })
          : (0, _.jsx)(z, {
              direction: "row",
              alignItems: "center",
              className: _t,
              children: ce(n).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
            }),
      ],
    });
  return Kt
    ? (0, _.jsx)(yt, {
        as: "div",
        variant: "clean",
        enabled: !i,
        onClick: y,
        className: M,
        children: c,
      })
    : (0, _.jsx)("div", { className: M, children: c });
}
function Io(e) {
  let [n, r, s] = e.split("-");
  return n === void 0 || r === void 0 || s === void 0
    ? e
    : `${s.padStart(2, "0")}/${r.padStart(2, "0")}/${n}`;
}
var Ne = "d18evamv",
  ze = "f1orms42",
  He = S(ze, "fr1q3nm"),
  Fe = S(ze, "fcg2npp");
var k = T(V(), 1),
  Ao = 400;
function Er({
  projectId: e,
  initialFromDay: n,
  initialToDay: r,
  minDay: s,
  maxExportInclusiveDays: u,
  analyticsExportEventsLimit: i,
}) {
  let x = it(),
    [b] = (0, nt.useState)(() => le()),
    p = { minDay: s, maxExportDay: b, maxExportInclusiveDays: u },
    w = pe({ fromDay: n, toDay: r, ...p }),
    [y, M] = (0, nt.useState)(w.fromDay),
    [c, f] = (0, nt.useState)(w.toDay),
    A = fe(y, c, s, b),
    v = A.canExport,
    {
      volumeCheck: B,
      volumeMessage: L,
      totalEvents: t,
      phase: o,
      errorMessage: l,
      setErrorMessage: E,
      displayedEventCount: h,
      progress: m,
      start: U,
      cancel: d,
    } = ye(e, v ? { startDate: y, endDate: c } : void 0, i, "modal"),
    g = (0, nt.useRef)(0),
    D = Mt("default"),
    P = he(c, s, b, u);
  (0, nt.useEffect)(() => {
    E(void 0);
  }, [y, c, E]);
  let $ = v && B === "ready",
    H = (0, nt.useCallback)(() => {
      if (!(Date.now() < g.current)) {
        if (o === "inactive") {
          x.stores.modalStore.dismissModal("AnalyticsExport");
          return;
        }
        d();
      }
    }, [x, o, d]),
    gt = (0, nt.useCallback)(() => {
      U().then((N) => {
        N === "aborted" && (g.current = Date.now() + Ao);
      });
    }, [U]),
    ct = v ? void 0 : A.message,
    St = l ?? ct,
    Pt = "Export";
  v && B === "loading" && (Pt = "Checking\u2026");
  let at = (N) => {
      let { fromDay: W } = me(N, c, p);
      M(W);
    },
    st = (N) => {
      let { fromDay: W, toDay: lt } = de(y, c, N, p);
      (M(W), f(lt));
    };
  return o === "exporting" || o === "complete"
    ? (0, k.jsx)(Ee, {
        title: o === "exporting" ? "Exporting..." : "Export",
        description:
          o === "exporting"
            ? "Please keep the project open until done."
            : "Export is done and saved to your device.",
        finishedCount: h,
        totalCount: t,
        progress: m,
        completeButtonVariant: "default",
        showCloseButton: !1,
        hasBackdrop: !0,
        completed: o === "complete",
        onComplete: () => x.stores.modalStore.dismissModal("AnalyticsExport"),
        onCancel: H,
        cancelButtonEnabled: o === "exporting",
        textClassName: Ce,
      })
    : (0, k.jsxs)(X.Root, {
        visible: !0,
        onDismiss: H,
        onConfirm: gt,
        ...D,
        children: [
          (0, k.jsx)(X.Header, { children: "Export" }),
          (0, k.jsx)(X.Content, {
            children: (0, k.jsxs)(z, {
              gap: q.css.inputSpacing,
              children: [
                (0, k.jsx)(je, {
                  id: "analytics-export-from",
                  label: "From",
                  value: y,
                  onChange: at,
                  min: P.min,
                  max: P.max,
                }),
                (0, k.jsx)(je, {
                  id: "analytics-export-to",
                  label: "To",
                  value: c,
                  onChange: st,
                  min: y,
                  max: b,
                  message:
                    L || St
                      ? (0, k.jsxs)(z, {
                          gap: q.css.inputSpacingSmall,
                          children: [
                            L &&
                              (0, k.jsx)("span", {
                                className: He,
                                children: (0, k.jsx)(bt, { children: L }),
                              }),
                            St &&
                              (0, k.jsx)("span", {
                                className: Fe,
                                children: (0, k.jsx)(bt, { children: St }),
                              }),
                          ],
                        })
                      : void 0,
                }),
              ],
            }),
          }),
          (0, k.jsxs)(X.Footer, {
            children: [
              (0, k.jsx)(X.CancelButton, { children: "Cancel" }),
              (0, k.jsx)(X.ActionButton, { type: "submit", enabled: $, children: Pt }),
            ],
          }),
        ],
      });
}
function je({ id: e, label: n, value: r, onChange: s, min: u, max: i, message: x }) {
  return (0, k.jsxs)(z, {
    gap: q.css.inputSpacing,
    children: [
      (0, k.jsxs)(z, {
        gap: q.css.inputSpacingSmall,
        children: [
          (0, k.jsx)(Me, { htmlFor: e, children: (0, k.jsx)(bt, { children: n }) }),
          (0, k.jsx)(z, {
            direction: "row",
            alignItems: "center",
            className: Ne,
            children: (0, k.jsx)(Le, {
              id: e,
              value: r,
              onChange: s,
              min: u,
              max: i,
              showUtcDayLabel: !0,
            }),
          }),
        ],
      }),
      x,
    ],
  });
}
var We = T(xt(), 1);
var Gt = T(V(), 1),
  Br = ({
    title: e,
    description: n,
    confirmLabel: r,
    cancelLabel: s = "Cancel",
    interactionRequired: u = !1,
    keyboardConfirmMode: i,
    cancelOnEnter: x,
    avoidDismissOnConfirm: b,
    variant: p,
    dismissVariant: w,
    onConfirm: y,
    onCancel: M,
    onDismiss: c,
    buttonDirection: f,
    hasBackdrop: A,
  }) => {
    let v = it(),
      [B, L] = We.default.useState(!1),
      t = y
        ? v.scheduler.wrapHandler(async () => {
            L(!0);
            try {
              (await y(), L(!1), b || v.stores.modalStore.dismiss());
            } catch {
              L(!1);
            }
          })
        : void 0,
      o = v.scheduler.wrapHandler(() => {
        (M?.(), v.stores.modalStore.dismiss());
      }),
      l = v.scheduler.wrapHandler(() => {
        (c?.(), u || v.stores.modalStore.dismiss());
      });
    return (0, Gt.jsx)(ve, {
      variant: p,
      dismissVariant: w,
      title: e,
      description: te(n) ? (0, Gt.jsx)(bt, { children: n }) : n,
      confirmLabel: r,
      cancelLabel: s,
      keyboardConfirmMode: i,
      cancelOnEnter: x,
      onConfirm: t,
      onCancel: o,
      onDismiss: l,
      confirmButtonLoading: B,
      buttonDirection: f,
      hasBackdrop: A,
    });
  };
var Y = T(xt(), 1);
var ut = "avx5y6o",
  Xe = "dxokr4e",
  Ye = "mxl2xde",
  Ve = "h1h7nf4x",
  qe = "t1yarwzw",
  Ue = "c1dx5mcm",
  $e = "chez7jp",
  Lt = "n1ulr2hk",
  Nt = "ajj0ucj",
  Oe = "b1ro70x7",
  Ct = "ickhc08",
  _e = 10,
  Ke = "i6v8klh",
  Ge = "id4tlfa",
  Je = "c1g2tqxh",
  Qe = "f12g5gy8",
  Ze = "fpar2f6",
  to = "bim46by",
  Dt = "czc213w",
  eo = "c6zi9ap",
  oo = "c17eb6o9",
  ro = "ctyr80v",
  no = "cuhnryn",
  ao = "c138kh66",
  so = "sguxfsw",
  io = "s1dq5dn4",
  co = "s9ey2dl",
  lo = "srdijy0";
var K = T(xt(), 1);
var F = T(V(), 1),
  Bo = Qt("ImageEditModal");
function zt({
  title: e,
  image: n,
  enabled: r,
  children: s,
  inputFields: u,
  buttons: i,
  onLoadImage: x,
  imageBorderEnabled: b = !1,
}) {
  let p = it(),
    w = K.default.useRef(null),
    [y, M] = K.default.useState(!0),
    c = K.default.useMemo(() => se()(n, {}), [n]),
    [f, A] = K.default.useState(c),
    v = K.default.useCallback(
      (d) => {
        d.currentTarget.src === c ? M(!1) : A(c);
      },
      [c]
    ),
    [B, L] = K.default.useState(null),
    [t, o] = K.default.useState(null),
    l = Mt("darker");
  K.default.useLayoutEffect(() => {
    let d = n,
      g = At(d);
    g && (d = g.identifier);
    let D = p.stores.assetStore.assetMap.assetForKey(d);
    if (!D?.properties?.image) return;
    let P = D.properties.image.width,
      $ = D.properties.image.height;
    (L({ width: P, height: $ }),
      A(
        `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${P}px' height='${$}px'%3E%3C/svg%3E`
      ));
  }, [n]);
  let E = xe(x ?? (() => {}));
  (K.default.useEffect(() => {
    if (!c) {
      (p.stores.modalStore.dismiss(),
        ae({
          type: "add",
          variant: "error",
          primaryText: `${e} modal dismissed.`,
          secondaryText: "Image not found.",
        }),
        Bo.error("Failed to load image, because image src is undefined", n));
      return;
    }
    let d = new Image();
    return (
      (d.onload = () => {
        let g = { width: d.naturalWidth, height: d.naturalHeight };
        (L(g), E(g));
      }),
      (d.src = c),
      () => {
        d.onload = null;
      }
    );
  }, [c, n, e]),
    K.default.useEffect(() => {
      let d = w.current;
      It(d);
      let g = () => {
        o({ width: d.offsetWidth, height: d.offsetHeight });
      };
      return (
        d.addEventListener("load", g),
        window.addEventListener("resize", g),
        () => {
          (d.removeEventListener("load", g), window.removeEventListener("resize", g));
        }
      );
    }, []));
  let h = K.default.useMemo(
      () => ({ imageRef: w, isLoading: y, naturalImageSize: B, imageElementSize: t }),
      [t, y, B]
    ),
    m = r(h),
    U = K.default.useMemo(() => ({ ...h, enabled: m }), [h, m]);
  return (0, F.jsxs)(be, {
    visible: !0,
    hasBackdrop: !0,
    className: Ye,
    onDismiss: p.stores.modalStore.dismiss,
    ...l,
    children: [
      (0, F.jsxs)(z, {
        className: Ve,
        direction: "row",
        alignItems: "center",
        children: [
          (0, F.jsx)("div", { className: qe, children: e }),
          (0, F.jsx)(ht, { flex: !0 }),
          (0, F.jsx)(ge, {
            title: "Close",
            onClick: p.stores.modalStore.dismiss,
            className: Ue,
            children: (0, F.jsx)(ne, {}),
          }),
        ],
      }),
      (0, F.jsxs)(z, {
        gap: q.css.modalGap,
        direction: "column",
        children: [
          (0, F.jsx)(z, {
            gap: 0,
            padding: b ? _e : 0,
            className: $e,
            children: (0, F.jsxs)(z, {
              gap: 0,
              justifyContent: "center",
              alignItems: "center",
              className: S(Je, !y && Qe, !y && Zt() && Ze),
              children: [
                (0, F.jsx)("img", {
                  alt: "",
                  ref: w,
                  src: f,
                  crossOrigin: "anonymous",
                  onLoad: v,
                  className: S(Ke, b && Ge),
                  decoding: "async",
                }),
                (0, F.jsx)(z, {
                  gap: 0,
                  justifyContent: "center",
                  alignItems: "center",
                  className: S(Nt, !m && Lt),
                  children:
                    t &&
                    (0, F.jsx)("div", {
                      style: { position: "relative", width: t.width, height: t.height },
                      children: s(U),
                    }),
                }),
              ],
            }),
          }),
          (0, F.jsxs)(z, {
            direction: "row",
            justifyContent: "center",
            alignItems: "center",
            gap: 0,
            children: [
              qt(u) ? u(h) : u,
              (0, F.jsx)(ht, { flex: !0, minSize: q.css.inputSpacing }),
              qt(i) ? i(h) : i,
            ],
          }),
        ],
      }),
    ],
  });
}
var C = T(V(), 1),
  Ht = Et("resize-nwse"),
  Ft = Et("resize-nesw"),
  jt = Et("resize-north-south"),
  Wt = Et("resize-east-west"),
  mt = 10;
function Lo(e, n, r, s, u, i, x) {
  let b = n.x < e.x,
    p = n.y < e.y,
    w = { x: b ? e.x - s : e.x + s, y: p ? e.y - u : e.y + u },
    y = $t(e, w),
    M = $t.projectPoint(y, n);
  if (!M) return null;
  let c = Math.abs(M.x - e.x),
    f = Math.abs(M.y - e.y);
  return (
    c > i && ((c = i), (f = c / r)),
    f > x && ((f = x), (c = f * r)),
    { x: b ? e.x - c : e.x + c, y: p ? e.y - f : e.y + f }
  );
}
function Sn({ initialImage: e, onChange: n }) {
  let r = it(),
    [s, u] = Y.default.useState(!1),
    [i, x] = Y.default.useState(null),
    b = Y.default.useRef(!1);
  b.current = s;
  let p = Y.default.useRef(i);
  p.current = i;
  let w = Y.default.useRef(null),
    y = Y.default.useCallback((t, o, { naturalImageSize: l, imageRef: E }) => {
      if (!l) return;
      let h = p.current;
      if (!h) return;
      let m = E.current;
      if (!m) return;
      let U = h.x + h.width * t.fx,
        d = h.y + h.height * t.fy,
        g = U / l.width,
        D = d / l.height,
        P = m.getBoundingClientRect(),
        $ = P.left + g * P.width,
        H = P.top + D * P.height,
        gt = { x: o.client.x - $, y: o.client.y - H };
      w.current = { cropRectAtStart: h, offset: gt };
    }, []),
    M = Y.default.useCallback((t, o, { naturalImageSize: l, imageRef: E }) => {
      if (!l) return;
      let h = w.current;
      if (!h) return;
      let { cropRectAtStart: m, offset: U } = h,
        d = m.width / m.height,
        g = E.current;
      if (!g) return;
      let D = g.getBoundingClientRect(),
        P = Tt.subtract(o.client, U),
        $ = J(D.left, D.right, P.x) - D.left,
        H = J(D.top, D.bottom, P.y) - D.top,
        gt = $ / D.width,
        ct = H / D.height,
        St = t.fx === 0 ? m.x : ot.maxX(m),
        Pt = t.fy === 0 ? m.y : ot.maxY(m),
        at = t.fx === 0.5 ? St : Math.round(gt * l.width),
        st = t.fy === 0.5 ? Pt : Math.round(ct * l.height),
        N = t.fx === 0 ? ot.maxX(m) : m.x,
        W = t.fy === 0 ? ot.maxY(m) : m.y,
        lt = o.altKey,
        Q = m.x + m.width / 2,
        Z = m.y + m.height / 2;
      if (
        (lt && (t.fx !== 0.5 && (N = 2 * Q - at), t.fy !== 0.5 && (W = 2 * Z - st)),
        o.shiftKey && d > 0 && t.fx !== 0.5 && t.fy !== 0.5)
      ) {
        let tt = lt ? { x: Q, y: Z } : { x: N, y: W },
          et = lt ? Math.min(Q, l.width - Q) : at < N ? N : l.width - N,
          I = lt ? Math.min(Z, l.height - Z) : st < W ? W : l.height - W,
          R = Lo(tt, { x: at, y: st }, d, m.width, m.height, et, I);
        R && ((at = R.x), (st = R.y), lt && ((N = 2 * Q - at), (W = 2 * Z - st)));
      }
      let a = ot.boundingRectFromPoints([
        { x: at, y: st },
        { x: N, y: W },
      ]);
      if (o.shiftKey && d > 0) {
        let tt = t.fx === 0.5,
          et = t.fy === 0.5;
        if (tt) {
          let I = Math.round(a.height * d),
            R = Q,
            Xt = l.width - Q,
            Yt = Math.min(R, Xt) * 2,
            ft = Math.min(I, Yt);
          ((a.x = Math.round(Q - ft / 2)),
            (a.width = ft),
            (a.height = Math.round(ft / d)),
            st < W ? (a.y = W - a.height) : (a.y = W));
        } else if (et) {
          let I = Math.round(a.width / d),
            R = Z,
            Xt = l.height - Z,
            Yt = Math.min(R, Xt) * 2,
            ft = Math.min(I, Yt);
          ((a.y = Math.round(Z - ft / 2)),
            (a.height = ft),
            (a.width = Math.round(ft * d)),
            at < N ? (a.x = N - a.width) : (a.x = N));
        }
      }
      let dt = Math.min(mt, l.width),
        pt = Math.min(mt, l.height);
      if (lt) {
        let tt = Math.min(Q, l.width - Q),
          et = Math.min(Z, l.height - Z),
          I = a.width / 2,
          R = a.height / 2;
        (o.shiftKey && d > 0
          ? (I > tt && ((I = tt), (R = I / d)),
            R > et && ((R = et), (I = R * d)),
            I < dt / 2 && ((I = dt / 2), (R = I / d)),
            R < pt / 2 && ((R = pt / 2), (I = R * d)))
          : ((I = Math.min(I, tt)),
            (R = Math.min(R, et)),
            (I = Math.max(I, dt / 2)),
            (R = Math.max(R, pt / 2))),
          (a.width = I * 2),
          (a.height = R * 2),
          (a.x = Q - I),
          (a.y = Z - R));
      } else {
        if (dt > a.width) {
          if (at < N) {
            let et = dt - a.width;
            a.x = Math.max(0, a.x - et);
          }
          let tt = l.width - dt;
          ((a.x = Math.min(a.x, tt)), (a.width = dt));
        }
        if (pt > a.height) {
          if (st < W) {
            let et = pt - a.height;
            a.y = Math.max(0, a.y - et);
          }
          let tt = l.height - pt;
          ((a.y = Math.min(a.y, tt)), (a.height = pt));
        }
        ((a.x = J(0, l.width - a.width, a.x)), (a.y = J(0, l.height - a.height, a.y)));
      }
      ((a.x = Math.round(a.x)),
        (a.y = Math.round(a.y)),
        (a.width = Math.round(a.width)),
        (a.height = Math.round(a.height)),
        x(a));
    }, []),
    c = Y.default.useRef(null),
    f = Y.default.useCallback(() => {
      let t = p.current;
      c.current = t ? { cropRectAtStart: t } : null;
    }, []),
    A = Y.default.useCallback((t, { naturalImageSize: o, imageRef: l }) => {
      if (!o) return;
      let E = c.current;
      if (!E) return;
      let { cropRectAtStart: h } = E,
        m = l.current;
      if (!m) return;
      let U = o.width / (m.offsetWidth || 1),
        d = Tt.pixelAligned(Tt.multiply(t.offset, U)),
        g = { ...h },
        D = o.width - h.width,
        P = o.height - h.height;
      ((g.x = J(0, D, g.x + d.x)), (g.y = J(0, P, g.y + d.y)), x(g));
    }, []),
    v = Y.default.useCallback(
      ({ imageRef: t }) => {
        if (b.current) return;
        let o = p.current;
        if (!o) return;
        let l = t.current;
        l &&
          ((b.current = !0),
          u(!0),
          r.scheduler.runBeforeNextFrame(() => {
            oe("image_crop_start", {});
            let E = document.createElement("canvas");
            ((E.width = o.width), (E.height = o.height));
            let h = E.getContext("2d");
            (It(h), h.drawImage(l, o.x, o.y, o.width, o.height, 0, 0, o.width, o.height));
            let m = E.toDataURL("image/png"),
              d = At(e)?.originalFilename ?? "unknown";
            fetch(m)
              .then((g) => g.blob())
              .then(async (g) => {
                let D = new File([g], d, { type: "image/png" }),
                  P = ie.uploadImage(D, { silent: !0 });
                (n(
                  new Promise(($) => {
                    P.then((H) => {
                      H && $([H]);
                    }).catch(Vt);
                  })
                ),
                  await P,
                  await r.stores.assetStore.assetService?.refresh().catch(Vt));
              })
              .finally(() => {
                r.stores.modalStore.dismiss();
              });
          }));
      },
      [e, n]
    ),
    B = (t, { naturalImageSize: o }) => {
      if (!o || !i) return;
      let l = o.width,
        E = Math.min(mt, l),
        h = J(E, l, Math.round(t)),
        m = { ...i };
      ((m.width = h), (m.x = Math.min(m.x, l - h)), x(m));
    },
    L = (t, { naturalImageSize: o }) => {
      if (!o || !i) return;
      let l = o.height,
        E = Math.min(mt, l),
        h = J(E, l, Math.round(t)),
        m = { ...i };
      ((m.height = h), (m.y = Math.min(m.y, l - h)), x(m));
    };
  return (0, C.jsx)(zt, {
    imageBorderEnabled: !0,
    title: "Crop image",
    image: e,
    enabled: (t) => !!(t.naturalImageSize && i) && !s,
    onLoadImage: (t) => x({ ...t, x: 0, y: 0 }),
    inputFields: (t) =>
      (0, C.jsxs)(C.Fragment, {
        children: [
          (0, C.jsx)(wt, {
            label: "W",
            enabled: mo(t, i, s),
            value: i?.width,
            onChange: (o) => B(o, t),
            max: t.naturalImageSize?.width,
            wrapperClassName: Ct,
            min: Math.min(mt, t.naturalImageSize?.width ?? mt),
          }),
          (0, C.jsx)(ht, { size: q.css.inputSpacing }),
          (0, C.jsx)(wt, {
            label: "H",
            enabled: mo(t, i, s),
            value: i?.height,
            onChange: (o) => L(o, t),
            max: t.naturalImageSize?.height,
            wrapperClassName: Ct,
            min: Math.min(mt, t.naturalImageSize?.height ?? mt),
          }),
        ],
      }),
    buttons: (t) =>
      (0, C.jsx)(yt, {
        title: "Crop",
        variant: "primary",
        enabled: po(t, i),
        onClick: () => v(t),
        className: Oe,
        children: s ? (0, C.jsx)(re, {}) : "Crop",
      }),
    children: (t) =>
      (0, C.jsx)(No, {
        moveEnabled: po(t, i) && !s,
        cropRect: i,
        imageState: t,
        resizeEnabled: t.enabled,
        onResizeStart: y,
        onResize: M,
        onMoveStart: f,
        onMove: A,
      }),
  });
}
function mo({ naturalImageSize: e }, n, r) {
  return !!(e && n) && !r;
}
function po({ naturalImageSize: e }, n) {
  return !!(
    e &&
    n &&
    n.width !== 0 &&
    n.height !== 0 &&
    (e.width !== n.width || e.height !== n.height)
  );
}
var fo = { fx: 0, fy: 0 },
  ho = { fx: 0.5, fy: 0 },
  uo = { fx: 1, fy: 0 },
  go = { fx: 1, fy: 0.5 },
  xo = { fx: 1, fy: 1 },
  yo = { fx: 0.5, fy: 1 },
  bo = { fx: 0, fy: 1 },
  wo = { fx: 0, fy: 0.5 };
function j(e, n, r) {
  return Y.default.useCallback((s) => r(e, s, n), [r, e, n]);
}
function No({
  moveEnabled: e,
  resizeEnabled: n,
  imageState: r,
  cropRect: s,
  onResizeStart: u,
  onResize: i,
  onMoveStart: x,
  onMove: b,
}) {
  let { naturalImageSize: p, imageElementSize: w, isLoading: y } = r,
    M = Y.default.useMemo(() => {
      if (!p || !w || !s) return null;
      let H = w.width / (p.width || 1);
      return ot.multiply(s, H);
    }, [s, w, p]),
    c = n ? void 0 : Lt,
    f = j(fo, r, u),
    A = j(uo, r, u),
    v = j(xo, r, u),
    B = j(bo, r, u),
    L = j(fo, r, i),
    t = j(uo, r, i),
    o = j(xo, r, i),
    l = j(bo, r, i),
    E = j(ho, r, u),
    h = j(go, r, u),
    m = j(yo, r, u),
    U = j(wo, r, u),
    d = j(ho, r, i),
    g = j(go, r, i),
    D = j(yo, r, i),
    P = j(wo, r, i),
    $ = Y.default.useMemo(
      () =>
        !s || !p
          ? void 0
          : `polygon(${[
              { x: 0, y: 0 },
              { x: s.x, y: 0 },
              { x: s.x, y: ot.maxY(s) },
              { x: ot.maxX(s), y: ot.maxY(s) },
              { x: ot.maxX(s), y: s.y },
              { x: s.x, y: s.y },
              { x: s.x, y: 0 },
              { x: p.width, y: 0 },
              { x: p.width, y: p.height },
              { x: 0, y: p.height },
              { x: 0, y: 0 },
            ]
              .map((ct) => ({
                x: Ut((ct.x / p.width) * 100, 2),
                y: Ut((ct.y / p.height) * 100, 2),
              }))
              .map((ct) => `${ct.x}% ${ct.y}%`)
              .join(", ")})`,
      [p, s]
    );
  return !p || !w || y
    ? null
    : (0, C.jsxs)(C.Fragment, {
        children: [
          $ && (0, C.jsx)("div", { className: S(Nt, Xe), style: { clipPath: $ } }),
          M &&
            (0, C.jsxs)("div", {
              className: S(ut, to),
              style: { left: M.x, top: M.y, width: M.width, height: M.height },
              children: [
                e &&
                  (0, C.jsx)(O, {
                    onDrag: (H) => b(H, r),
                    onDragStart: (H) => x(H, r),
                    cursor: vt.dragging,
                    className: S(ut, ao),
                    style: { cursor: vt.draggable },
                  }),
                (0, C.jsx)(O, {
                  onDragStart: E,
                  onDrag: d,
                  cursor: jt,
                  className: S(ut, so, c),
                  style: { cursor: jt },
                }),
                (0, C.jsx)(O, {
                  onDragStart: h,
                  onDrag: g,
                  cursor: Wt,
                  className: S(ut, io, c),
                  style: { cursor: Wt },
                }),
                (0, C.jsx)(O, {
                  onDragStart: m,
                  onDrag: D,
                  cursor: jt,
                  className: S(ut, co, c),
                  style: { cursor: jt },
                }),
                (0, C.jsx)(O, {
                  onDragStart: U,
                  onDrag: P,
                  cursor: Wt,
                  className: S(ut, lo, c),
                  style: { cursor: Wt },
                }),
                (0, C.jsx)(O, {
                  onDragStart: f,
                  onDrag: L,
                  cursor: Ht,
                  className: S(Dt, eo, c),
                  style: { cursor: Ht },
                }),
                (0, C.jsx)(O, {
                  onDragStart: A,
                  onDrag: t,
                  cursor: Ft,
                  className: S(Dt, oo, c),
                  style: { cursor: Ft },
                }),
                (0, C.jsx)(O, {
                  onDragStart: v,
                  onDrag: o,
                  cursor: Ht,
                  className: S(Dt, ro, c),
                  style: { cursor: Ht },
                }),
                (0, C.jsx)(O, {
                  onDragStart: B,
                  onDrag: l,
                  cursor: Ft,
                  className: S(Dt, no, c),
                  style: { cursor: Ft },
                }),
              ],
            }),
        ],
      });
}
var Rt = T(xt(), 1);
var vo = "i1q3mw0f",
  Mo = "i1j0xljb",
  Co = "f1k0zrw9";
var G = T(V(), 1);
function Wn({ image: e, positionX: n, positionY: r, onChange: s }) {
  let u = it(),
    i = Rt.default.useRef(null),
    [x, b] = Rt.default.useState(() => Math.round(n ? Ot(n) : 50)),
    [p, w] = Rt.default.useState(() => Math.round(r ? Ot(r) : 50)),
    y = Rt.default.useRef(null),
    M = (f) => {
      let A = i.current;
      if (!A) return;
      let v = A.getBoundingClientRect(),
        B = f.client.x - v.left,
        L = f.client.y - v.top,
        t = kt((B / Math.max(v.width, 1)) * 100, 1),
        o = kt((L / Math.max(v.height, 1)) * 100, 1);
      ((y.current = { x: t, y: o }), b(t), w(o));
    },
    c = (f) => {
      let A = i.current;
      if (!A) return;
      let v = A.getBoundingClientRect(),
        B = y.current;
      if (!B) return;
      let L = (f.offset.x / Math.max(1, v.width)) * 100,
        t = (f.offset.y / Math.max(1, v.height)) * 100;
      (b(J(0, 100, kt(B.x + L, 1))), w(J(0, 100, kt(B.y + t, 1))));
    };
  return (0, G.jsx)(zt, {
    title: "Image focal point",
    image: e,
    enabled: (f) => !!f.imageElementSize,
    inputFields: (0, G.jsxs)(G.Fragment, {
      children: [
        (0, G.jsx)(wt, {
          label: "X",
          value: Math.round(x),
          onChange: b,
          wrapperClassName: Ct,
          min: 0,
          max: 100,
          unit: "%",
        }),
        (0, G.jsx)(ht, { size: q.css.inputSpacing }),
        (0, G.jsx)(wt, {
          label: "Y",
          value: Math.round(p),
          onChange: w,
          wrapperClassName: Ct,
          min: 0,
          max: 100,
          unit: "%",
        }),
      ],
    }),
    buttons: (0, G.jsx)(yt, {
      variant: "primary",
      onClick: () => {
        (s(`${x}%`, `${p}%`), u.stores.modalStore.dismiss());
      },
      children: n || r ? "Update" : "Apply",
    }),
    children: () =>
      (0, G.jsxs)("div", {
        ref: i,
        className: vo,
        children: [
          (0, G.jsx)(O, { className: Mo, cursor: vt.dragging, onDragStart: M, onDrag: c }),
          (0, G.jsx)(O, {
            className: Co,
            style: { left: `${x}%`, top: `${p}%` },
            onDragStart: () => {
              y.current = { x, y: p };
            },
            onDrag: c,
            cursor: vt.dragging,
          }),
        ],
      }),
  });
}
export { Ce as a, Ee as b, Er as c, Br as d, Sn as e, Wn as f };
//# sourceMappingURL=https://app.framerstatic.com/chunk-MWNF3UPV.mjs.map
