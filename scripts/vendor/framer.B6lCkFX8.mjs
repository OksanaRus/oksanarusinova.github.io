import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  A as t,
  C as n,
  D as r,
  E as i,
  F as a,
  I as o,
  L as s,
  M as c,
  N as l,
  P as u,
  S as d,
  T as f,
  _ as p,
  a as m,
  b as h,
  c as g,
  d as _,
  f as v,
  g as y,
  h as b,
  i as x,
  j as S,
  k as C,
  l as w,
  m as T,
  o as E,
  p as D,
  s as O,
  u as k,
  v as A,
  w as j,
  x as M,
  y as N,
} from "./react.B4lOa1lM.mjs";
import {
  C as ee,
  D as P,
  E as te,
  F,
  I as ne,
  L as re,
  M as ie,
  N as ae,
  O as oe,
  P as se,
  R as ce,
  S as le,
  T as ue,
  _ as de,
  a as fe,
  b as I,
  c as pe,
  d as me,
  f as L,
  g as he,
  h as R,
  i as ge,
  j as _e,
  k as ve,
  l as z,
  m as ye,
  n as be,
  o as xe,
  p as Se,
  r as Ce,
  s as we,
  u as Te,
  v as Ee,
  w as De,
  x as Oe,
  y as ke,
} from "./motion.CcP9hEf_.mjs";
function Ae(e) {
  return `data:image/svg+xml,${e.replaceAll(`#`, `%23`).replaceAll(`'`, `%27`).replaceAll(`"`, `%22`)}`;
}
function je(e) {
  return typeof e == `function`;
}
function Me(e) {
  return typeof e == `boolean`;
}
function B(e) {
  return typeof e == `string`;
}
function V(e) {
  return Number.isFinite(e);
}
function Ne(e) {
  return Array.isArray(e);
}
function H(e) {
  return typeof e == `object` && !!e && !Ne(e);
}
function Pe(e) {
  for (let t in e) return !1;
  return !0;
}
function Fe(e) {
  return e === void 0;
}
function Ie(e) {
  return e === null;
}
function Le(e) {
  return e instanceof Promise;
}
function Re(e) {
  return `url('${Ae(e)}')`;
}
function ze(e, t) {
  let n = t instanceof Error ? (t.stack ?? t.message) : t;
  return `${e ? `${e}\n` : ``}In case the issue persists, report this to the Framer team via https://www.framer.com/contact/${n ? `:\n${n}` : `.`}`;
}
function U(e, t) {
  if (e) return;
  if (typeof t == `function`)
    try {
      t = t();
    } catch {
      t = `(assert message threw)`;
    }
  typeof t == `string` && t.length > 2048 && (t = t.slice(0, 2048) + `…`);
  let n = Error(t ? `Assertion Error: ` + t : `Assertion Error`);
  if (n.stack)
    try {
      let e = n.stack.split(`
`);
      e[1]?.includes(`assert`)
        ? (e.splice(1, 1),
          (n.stack = e.join(`
`)))
        : e[0]?.includes(`assert`) &&
          (e.splice(0, 1),
          (n.stack = e.join(`
`)));
    } catch {}
  throw n;
}
function Be(e, t) {
  throw t instanceof Error
    ? t
    : Error(
        t === void 0
          ? e
            ? `Unexpected value: ${e}`
            : `Application entered invalid state`
          : String(t)
      );
}
function Ve() {
  return W.location.origin === `https://screenshot.framer.invalid`;
}
function He(e, t, n = it) {
  if (e && !n.has(e) && typeof document < `u`) {
    if ((n.add(e), !t)) {
      if (!at) {
        let e = document.createElement(`style`);
        if (
          (e.setAttribute(`type`, `text/css`),
          e.setAttribute(`data-framer-css`, `true`),
          !document.head)
        ) {
          console.warn(`not injecting CSS: the document is missing a <head> element`);
          return;
        }
        if ((document.head.appendChild(e), e.sheet)) at = e.sheet;
        else {
          console.warn(`not injecting CSS: injected <style> element does not have a sheet`, e);
          return;
        }
      }
      t = at;
    }
    try {
      t.insertRule(e, t.cssRules.length);
    } catch {}
  }
}
function Ue(e) {
  return typeof e == `number` ? e : e.startsWith(`--`) ? ot.variable(e) : e === `` ? `""` : e;
}
function We(e, t, n) {
  let r = e + Math.max(t, 1) - 1;
  switch (n) {
    case `decimal`:
      return Ge(r);
    case `lower-alpha`:
    case `upper-alpha`:
    case `lower-latin`:
    case `upper-latin`:
      return Ke(r);
    case `lower-roman`:
    case `upper-roman`:
      return Je(r);
    default:
      return Ge(r);
  }
}
function Ge(e) {
  return String(e).length;
}
function Ke(e) {
  let t = 1;
  for (; qe(t) < e;) t++;
  return t;
}
function qe(e) {
  let t = 0;
  for (let n = 0; n < e; n++) t += 26 ** (n + 1);
  return t;
}
function Je(e) {
  let t = 0;
  for (let n of lt) {
    if (e < n) return t;
    t++;
  }
  let n = Math.floor((e - 888) / 1e3);
  return n >= 1 ? Math.max(t, n + 12) : t;
}
var Ye, Xe, Ze, Qe, $e, et, tt, nt, W, rt, G, it, at, ot, st, ct, lt;
function ut() {
  return (ut = e(() => {
    (a(),
      n(),
      (Ye = () => {}),
      (Xe = s !== void 0),
      (Ze =
        Xe &&
        (o.webdriver || /bot|-google|google-|yandex|ia_archiver|crawl|spider/iu.test(o.userAgent))),
      (Qe = Xe && typeof s.requestIdleCallback == `function`),
      ($e = Qe ? s.requestIdleCallback : setTimeout),
      (et = () => Ye),
      (tt = () => !0),
      (nt = () => !1),
      (W = Xe
        ? s
        : {
            addEventListener: () => {},
            removeEventListener: () => {},
            dispatchEvent: () => !1,
            ResizeObserver: void 0,
            onpointerdown: !1,
            onpointermove: !1,
            onpointerup: !1,
            ontouchstart: !1,
            ontouchmove: !1,
            ontouchend: !1,
            onmousedown: !1,
            onmousemove: !1,
            onmouseup: !1,
            devicePixelRatio: 1,
            scrollX: 0,
            scrollY: 0,
            location: { hash: ``, hostname: ``, href: ``, origin: ``, pathname: ``, search: `` },
            document: { baseURI: ``, cookie: ``, referrer: null },
            setTimeout: () => 0,
            clearTimeout: () => {},
            setInterval: () => 0,
            clearInterval: () => {},
            requestAnimationFrame: () => 0,
            cancelAnimationFrame: () => {},
            requestIdleCallback: () => 0,
            getSelection: () => null,
            matchMedia: (e) => ({
              matches: !1,
              media: e,
              onchange: () => {},
              addEventListener: () => {},
              removeEventListener: () => {},
              addListener: () => {},
              removeListener: () => {},
              dispatchEvent: () => !1,
            }),
            innerHeight: 0,
            innerWidth: 0,
            SVGSVGElement: {},
            open: function (e, t, n) {},
            __framer_events: [],
          }),
      (rt = { target: Ve() ? `EXPORT` : `PREVIEW`, zoom: 1 }),
      (G = {
        canvas: `CANVAS`,
        export: `EXPORT`,
        thumbnail: `THUMBNAIL`,
        preview: `PREVIEW`,
        current: () => rt.target,
        hasRestrictions: () => {
          let e = rt.target;
          return e === `CANVAS` || e === `EXPORT`;
        },
      }),
      (it = /* @__PURE__ */ new Set()),
      (ot = /* @__PURE__ */ (() => {
        function e(e, t) {
          let n = ` `;
          for (let e in t) {
            let r = t[e];
            (U(r !== void 0, "Encountered `undefined` in CSSDeclaration"),
              (n += `${e.replace(/([A-Z])/gu, `-$1`).toLowerCase()}: ${Ue(r)}; `));
          }
          return e + ` {` + n + `}`;
        }
        return (
          (e.variable = (...e) => {
            let t = e[e.length - 1];
            U(t !== void 0, "Zero variables passed to `css.variable`");
            let n = t.startsWith(`--`) ? `var(${t})` : t;
            for (let t = e.length - 2; t >= 0; t--) n = `var(${e[t]}, ${n})`;
            return n;
          }),
          e
        );
      })()),
      (st = { display: `flex`, flexDirection: `column`, justifyContent: `flex-start` }),
      (ct = `--max-list-digits`),
      (lt = [1, 2, 3, 8, 18, 28, 38, 88, 188, 288, 388, 888]));
  }))();
}
function dt(e, t, n) {
  if (vp.has(e)) return;
  let r = Promise.resolve()
    .then(t)
    .then((t) => (vp.set(e, t), t))
    .catch((t) => {
      throw (vp.delete(e), console.warn(`Failed to preload lazy module from ${n}`, t), t);
    });
  (r.catch(Ye), vp.set(e, r));
}
function ft(e, t) {
  Xe && (yp.set(e, t), bp.has(e) && dt(e, t, `registered loader ${e}`));
}
function pt() {
  if (!Xe) return;
  let e = document.querySelectorAll(`[rel="modulepreload"][data-framer-lazy]`);
  for (let t of e) {
    let e = t.getAttribute(`data-framer-lazy`),
      n = t.getAttribute(`href`);
    if (!e || !n) continue;
    let r = e.startsWith(xp),
      i = r ? e.slice(1) : e;
    if (!i) continue;
    bp.add(i);
    let a = yp.get(i);
    a
      ? dt(i, a, `registered loader ${i}`)
      : r &&
        dt(
          i,
          () =>
            import(
              /* @vite-ignore */
              n
            ),
          n
        );
  }
}
function mt(e) {
  return typeof e == `object` && !!e && !T(e) && Cp in e;
}
function ht(e, t) {
  if (t in e) return e[t];
  throw Error(`Module does not contain export '${t}'`);
}
function gt(e, t = `default`, n) {
  n && ft(n, e);
  let r,
    i,
    a,
    o = () => {
      if (i || !n || !vp.has(n)) return;
      let e = vp.get(n);
      Le(e) ? s(() => e) : (i = ht(e, t));
    },
    s = (e) =>
      i
        ? Promise.resolve(i)
        : ((r ||= e()
            .then((e) => {
              let n = ht(e, t);
              return ((i = n), n);
            })
            .catch((e) => {
              a = e;
            })),
          r),
    c = !1,
    l = D(function (t, r) {
      if (
        (A(() => {
          c = !0;
        }, []),
        a)
      )
        throw a;
      if ((o(), n !== void 0 && Sp !== void 0 && Sp.add(n), !i)) throw s(e);
      return /* @__PURE__ */ E(i, { ref: r, ...t });
    });
  return (
    (l.preload = () => (o(), s(e))),
    (l.getStatus = () => ({ hasLoaded: i !== void 0, hasRendered: c })),
    l
  );
}
function _t(e, t) {
  return Object.prototype.hasOwnProperty.call(e, t);
}
function vt(e) {
  return e === null || !(Tp in e) ? !1 : typeof e.equals == `function`;
}
function yt(e, t) {
  return e === t || (e !== e && t !== t);
}
function bt(e, t) {
  let n = e.length;
  if (n !== t.length) return !1;
  for (let r = n; r-- !== 0;) if (!yt(e[r], t[r])) return !1;
  return !0;
}
function xt(e, t) {
  let n = e.length;
  if (n !== t.length) return !1;
  for (let r = n; r-- !== 0;) if (!Dt(e[r], t[r], !0)) return !1;
  return !0;
}
function St(e, t) {
  if (e.size !== t.size) return !1;
  for (let [n, r] of e.entries()) if (!yt(r, t.get(n))) return !1;
  return !0;
}
function Ct(e, t) {
  if (e.size !== t.size) return !1;
  for (let [n, r] of e.entries()) if (!Dt(r, t.get(n), !0)) return !1;
  return !0;
}
function wt(e, t) {
  if (e.size !== t.size) return !1;
  for (let n of e.keys()) if (!t.has(n)) return !1;
  return !0;
}
function Tt(e, t) {
  let n = wp(e);
  if (n.length !== wp(t).length) return !1;
  for (let r of n)
    if (!_t(t, r) || (!(r === `_owner` && _t(e, `$$typeof`) && e.$$typeof) && !yt(e[r], t[r])))
      return !1;
  return !0;
}
function Et(e, t) {
  let n = wp(e);
  if (n.length !== wp(t).length) return !1;
  for (let r of n)
    if (!_t(t, r) || (!(r === `_owner` && _t(e, `$$typeof`) && e.$$typeof) && !Dt(e[r], t[r], !0)))
      return !1;
  return !0;
}
function Dt(e, t, n) {
  if (e === t) return !0;
  if (!e || !t) return e !== e && t !== t;
  let r = typeof e;
  if (r !== typeof t || r !== `object`) return !1;
  let i = Array.isArray(e),
    a = Array.isArray(t);
  if (i && a) return n ? xt(e, t) : bt(e, t);
  if (i !== a) return !1;
  let o = e instanceof Map,
    s = t instanceof Map;
  if (o && s) return n ? Ct(e, t) : St(e, t);
  if (o !== s) return !1;
  let c = e instanceof Set,
    l = t instanceof Set;
  if (c && l) return wt(e, t);
  if (c !== l) return !1;
  let u = e instanceof Date,
    d = t instanceof Date;
  if (u && d) return e.getTime() === t.getTime();
  if (u !== d) return !1;
  let f = e instanceof RegExp,
    p = t instanceof RegExp;
  return f && p
    ? e.toString() === t.toString()
    : f === p
      ? vt(e) && vt(t)
        ? e.equals(t)
        : n
          ? Et(e, t)
          : Tt(e, t)
      : !1;
}
function Ot(e, t, n = !0) {
  try {
    return Dt(e, t, n);
  } catch (e) {
    if (e instanceof Error && /stack|recursion/iu.exec(e.message))
      return (
        console.warn(`Warning: isEqual does not handle circular references.`, e.name, e.message),
        !1
      );
    throw e;
  }
}
function kt(e) {
  return h.useCallback((t) => e[t], [e]);
}
function At({ api: e, children: t }) {
  return /* @__PURE__ */ E(Ep.Provider, { value: e, children: t });
}
function jt() {
  return h.useContext(Ep);
}
function Mt({ routes: e, children: n }) {
  let r = kt(e),
    i = t(() => ({ getRoute: r }), [r]);
  return /* @__PURE__ */ E(Ep.Provider, { value: i, children: n });
}
function Nt() {
  let e = jt(),
    n = C(Dp),
    r = n?.routeId ?? e.currentRouteId,
    i = n?.routeId ? n.pathVariables : e.currentPathVariables,
    a = n?.routeId ? void 0 : e.currentCanonicalPathVariables,
    o = r ? e.getRoute?.(r) : void 0;
  return t(() => {
    if (r && o) return { ...o, id: r, pathVariables: i, canonicalPathVariables: a };
  }, [a, r, i, o]);
}
function Pt(e) {
  let t = jt();
  if (e) return t.getRoute?.(e);
}
function Ft(e, t) {
  if (t && e) return e.elements && t in e.elements ? e.elements[t] : t;
}
function It(e) {
  let t = [`pointerdown`, `pointerup`, `keydown`, `keyup`],
    n = (e) => {
      let n = e.type;
      t.includes(n) && performance.mark(`framer-navigation-input`, { detail: { type: n } });
    };
  for (let r = 0; r < t.length; r++) document.addEventListener(t[r], n, { signal: e });
  return () => {
    for (let e = 0; e < t.length; e++) document.removeEventListener(t[e], n);
  };
}
function Lt(e, t) {
  let n = Nt(),
    r = Pt(t) ?? n;
  return h.useMemo(() => (r ? Ft(r, e) : e), [e, r]);
}
function Rt(e) {
  return !(!Number.isInteger(e) || e < 0 || e > Np);
}
function zt(e) {
  return !(!Number.isInteger(e) || e < 0 || e > Mp);
}
function Bt(e) {
  return Uint8Array.fromBase64(e).buffer;
}
function Vt(e) {
  return Uint8Array.from(Buffer.from(e, `base64`)).buffer;
}
function Ht(e) {
  let t = atob(e),
    n = t.length,
    r = new Uint8Array(n);
  for (let e = 0; e < n; e++) r[e] = t.charCodeAt(e);
  return r.buffer;
}
function Ut(e, t) {
  if (!t) return e;
  let n = {};
  for (let r of Object.keys(e)) n[r] = t[r] ?? e[r];
  return n;
}
function Wt(e, t, n) {
  return Gt(JSON.parse(e), t, n);
}
function Gt(e, t, n) {
  let r = Ut(zp, n?.operations);
  if (typeof e == `number`) return s(e, !0);
  if (!Array.isArray(e) || e.length === 0) throw Error(`Invalid input`);
  let i = e,
    a = Array(i.length),
    o = null;
  function s(e, n = !1) {
    if (e === -1) return r.fromPrimitive(void 0);
    if (e === -3) return r.fromPrimitive(NaN);
    if (e === -4) return r.fromPrimitive(1 / 0);
    if (e === -5) return r.fromPrimitive(-1 / 0);
    if (e === -6) return r.fromPrimitive(-0);
    if (n || typeof e != `number`) throw Error(`Invalid input`);
    if (e in a) return a[e];
    if (e >= i.length) throw Error(`Invalid input`);
    let c = i[e];
    if (!c || typeof c != `object`) a[e] = r.fromPrimitive(c);
    else if (Array.isArray(c)) {
      if (typeof c[0] == `string`) {
        let n = c[0],
          l = t && Object.hasOwn(t, n) ? t[n] : void 0;
        if (l) {
          let t = c[1];
          if ((typeof t != `number` && (t = i.push(c[1]) - 1), Object.hasOwn(a, t)))
            return (a[e] = l(a[t]));
          if (((o ??= /* @__PURE__ */ new Set()), o.has(t)))
            throw Error(`Invalid circular reference`);
          return (o.add(t), (a[e] = l(s(t))), o.delete(t), a[e]);
        }
        switch (n) {
          case `Date`:
            a[e] = r.fromISOString(c[1]);
            break;
          case `Set`:
            let t = r.createSet();
            a[e] = t;
            for (let e = 1; e < c.length; e += 1) r.addValue(t, s(c[e]));
            break;
          case `Map`:
            let o = r.createMap();
            a[e] = o;
            for (let e = 1; e < c.length; e += 2) r.addEntry(o, s(c[e]), s(c[e + 1]));
            break;
          case `RegExp`:
            a[e] = r.fromRegExpInfo(c[1], c[2]);
            break;
          case `Object`: {
            let t = c[1];
            if (typeof i[t] == `object` && i[t][0] !== `BigInt`) throw Error(`Invalid input`);
            a[e] = r.box(s(t));
            break;
          }
          case `BigInt`:
            a[e] = r.fromPrimitive(BigInt(c[1]));
            break;
          case `null`:
            let l = r.createNullPrototypeObject();
            a[e] = l;
            for (let e = 1; e < c.length; e += 2) {
              let t = c[e];
              if (typeof t != `string`) throw Error(`Cannot parse an object with a non-string key`);
              if (t === `__proto__`)
                throw Error("Cannot parse an object with a `__proto__` property");
              r.set(l, t, s(c[e + 1]));
            }
            break;
          case `Int8Array`:
          case `Uint8Array`:
          case `Uint8ClampedArray`:
          case `Int16Array`:
          case `Uint16Array`:
          case `Float16Array`:
          case `Int32Array`:
          case `Uint32Array`:
          case `Float32Array`:
          case `Float64Array`:
          case `BigInt64Array`:
          case `BigUint64Array`:
          case `DataView`: {
            if (i[c[1]][0] !== `ArrayBuffer`) throw Error(`Invalid data`);
            let t = s(c[1]);
            a[e] = r.fromViewInfo(n, t, c[2], c[3]);
            break;
          }
          case `ArrayBuffer`: {
            let t = c[1];
            if (typeof t != `string`) throw Error(`Invalid ArrayBuffer encoding`);
            a[e] = r.fromArrayBuffer(Ip(t));
            break;
          }
          case `URL`:
          case `URLSearchParams`:
          case `Temporal.Duration`:
          case `Temporal.Instant`:
          case `Temporal.PlainDate`:
          case `Temporal.PlainTime`:
          case `Temporal.PlainDateTime`:
          case `Temporal.PlainMonthDay`:
          case `Temporal.PlainYearMonth`:
          case `Temporal.ZonedDateTime`:
            a[e] = r.fromStringValue(n, c[1]);
            break;
          default:
            throw Error(`Unknown type ${n}`);
        }
      } else if (c[0] === -7) {
        let t = c[1];
        if (!zt(t)) throw Error(`Invalid input`);
        let n = r.createSparseArray(t);
        a[e] = n;
        for (let e = 2; e < c.length; e += 2) {
          let i = c[e];
          if (!Rt(i) || i >= t) throw Error(`Invalid input`);
          r.set(n, i, s(c[e + 1]));
        }
      } else {
        let t = r.createArray(c.length);
        a[e] = t;
        for (let e = 0; e < c.length; e += 1) {
          let n = c[e];
          n !== -2 && r.set(t, e, s(n));
        }
      }
    } else {
      let t = r.createObject();
      a[e] = t;
      for (let e of Object.keys(c)) {
        if (e === `__proto__`) throw Error("Cannot parse an object with a `__proto__` property");
        r.set(t, e, s(c[e]));
      }
    }
    return a[e];
  }
  return s(0);
}
function Kt(e, t, n = `lazy`) {
  switch ((W.__framer_events?.push([e, qt(t), n]), e)) {
    case `published_site_click`: {
      let e = t,
        { trackingId: n, href: r } = e;
      n &&
        document.dispatchEvent(
          new CustomEvent(`framer:click`, { detail: { trackingId: n, href: r, ...Jt(e) } })
        );
      break;
    }
    case `published_site_form_submit`: {
      let e = t,
        { trackingId: n } = e;
      n &&
        document.dispatchEvent(
          new CustomEvent(`framer:formsubmit`, { detail: { trackingId: n, ...Jt(e) } })
        );
      break;
    }
    case `published_site_pageview`: {
      let e = t;
      document.dispatchEvent(
        new CustomEvent(`framer:pageview`, { detail: { framerLocale: e.framerLocale, ...Jt(e) } })
      );
      break;
    }
    case `published_site_trigger_invoke`: {
      let e = t,
        { trackingId: n } = e;
      n &&
        document.dispatchEvent(
          new CustomEvent(`framer:triggerinvoke`, { detail: { trackingId: n, ...Jt(e) } })
        );
      break;
    }
  }
}
function qt(e) {
  if (!(`controlWebPageId` in e) && !(`abTestingVariantName` in e)) return e;
  let { controlWebPageId: t, abTestingVariantName: n, ...r } = e;
  return r;
}
function Jt({ abTestId: e, webPageId: t, controlWebPageId: n, abTestingVariantName: r }) {
  return {
    abTestId: e,
    abTestingVariantId: n === void 0 ? void 0 : (t ?? void 0),
    abTestingVariantName: n === void 0 ? void 0 : r,
    webPageId: n ?? t,
  };
}
function Yt(e) {
  return B(e) && (e === `` || Bp.test(e));
}
function Xt() {
  return {
    [Vp.QueryCache]: /* @__PURE__ */ new Map(),
    [Vp.CollectionUtilsCache]: /* @__PURE__ */ new Map(),
  };
}
function Zt() {
  if (!Xe) return;
  if (Hp !== void 0) return Hp;
  let e = document.getElementById(`__framer__handoverData`);
  if (e) {
    try {
      Hp = Wt(e.text) ?? Xt();
    } catch (e) {
      ((Hp = Xt()), console.warn(`Failed to parse handover data. Falling back to network.`, e));
    }
    return (
      $e(() => {
        (e?.remove(), (e = null));
      }),
      Hp
    );
  }
}
function Qt(e, t) {
  let n = Zt();
  return n ? n[e].has(t) : !1;
}
function $t(e, t) {
  let n = Zt();
  if (!n) return;
  let r = n[e];
  if (!r.has(t)) return;
  let i = r.get(t);
  return (r.delete(t), i);
}
function en(e) {
  return e?.id ?? `default`;
}
function tn(e, t, n, r) {
  return `${e}|${t}|${n}|${r}`;
}
function nn(e) {
  return (t) => {
    if (!e) return;
    let n = e[t];
    if (!n) return;
    if (Kp.has(n)) return Kp.get(n);
    let r = new Jp(n, t);
    return (Kp.set(n, r), r);
  };
}
function rn({ children: e, collectionUtils: n }) {
  let r = t(() => ({ get: nn(n) }), [n]);
  return /* @__PURE__ */ E(qp.Provider, { value: r, children: e });
}
function an() {
  return C(qp);
}
function on(e) {
  return new Promise((t) => {
    setTimeout(t, e);
  });
}
function sn() {
  return o === void 0 ? void 0 : o;
}
function cn() {
  let e = sn();
  return e ? Yp.test(e.platform) : !1;
}
function ln() {
  let e = sn();
  return e
    ? Xp.test(e.platform)
      ? !0
      : Zp.test(e.platform) && e.maxTouchPoints != null && e.maxTouchPoints > 2
    : !1;
}
function un() {
  return cn() || ln();
}
function dn() {
  let e = sn();
  return e ? Qp.test(e.userAgent) : !1;
}
function fn() {
  let e = sn();
  return e ? $p.test(e.userAgent) && em.test(e.vendor) && !dn() : !1;
}
function pn() {
  let e = sn();
  return e ? tm.test(e.userAgent) && nm.test(e.vendor) : !1;
}
function mn() {
  let e = sn();
  return e ? rm.test(e.userAgent) : !1;
}
function hn() {
  return typeof document == `object`;
}
function gn() {
  let e = sn();
  if (!e) return -1;
  let t = im.exec(e.userAgent);
  return t?.[1] ? parseFloat(t[1]) : -1;
}
function _n() {
  let e = sn();
  return e ? am.test(e.userAgent) : !1;
}
function vn() {
  return !1;
}
function yn() {
  let e = sn();
  return e && om.test(e.userAgent) ? `tablet` : e && sm.test(e.userAgent) ? `phone` : `desktop`;
}
function bn() {
  return yn() === `desktop`;
}
function xn(e) {
  return un() ? e.metaKey : e.ctrlKey;
}
function Sn() {}
async function Cn() {}
function wn() {
  if (typeof scheduler < `u`) return scheduler;
}
function Tn(e, t) {
  let n = e?.priority,
    r = wn();
  return n === `background`
    ? (t?.() ?? on(1))
    : r?.yield
      ? r.yield(e).catch(Sn)
      : r?.postTask
        ? r.postTask(Sn, e).catch(Sn)
        : t
          ? t()
          : n === `user-blocking`
            ? dm
            : on(0);
}
function En(e, t, n) {
  let r = -1 / 0,
    i,
    a = /* @__PURE__ */ new Set();
  function o() {
    for (let e of a) e();
    a.clear();
  }
  function c() {
    return document.hidden ? (o(), !0) : !1;
  }
  function l() {
    hn() && (document.addEventListener(`visibilitychange`, c), s.addEventListener(`pagehide`, o));
  }
  function u(n) {
    return new Promise((r) => {
      (setTimeout(r, fm),
        e(() => {
          Tn(n, t).then(r);
        }));
    });
  }
  function d(e) {
    return hn()
      ? new Promise((t) => {
          let n = !0,
            r = () => {
              n && ((n = !1), a.delete(r), t());
            };
          (a.add(r), c() || l(), e.then(r, r));
        })
      : e;
  }
  function f(e, n) {
    let { continueAfter: r, ensureContinueBeforeUnload: i, ...a } = e,
      o = (n ?? r === `paint`) ? u(a) : Tn(a, t);
    return i ? d(o) : o;
  }
  function p(e, t, n) {
    n && e.pendingPaintYieldCount++;
    let a = f(t, n),
      o = t.signal,
      s = !0,
      c = (t) => {
        s &&
          ((s = !1),
          o?.removeEventListener(`abort`, l),
          t && (r = performance.now()),
          n && e.pendingPaintYieldCount--,
          i === e && e.pendingPaintYieldCount === 0 && (i = void 0));
      },
      l = () => c(!1);
    return (
      o?.aborted ? l() : o?.addEventListener(`abort`, l, { once: !0 }),
      a.then(
        () => c(!0),
        () => c(!0)
      ),
      a
    );
  }
  function m(e, t) {
    let a = i;
    if (!a) {
      let n = performance.now(),
        o = t ?? (e.priority === `user-blocking` ? cm : lm),
        s = hn() && document.hidden ? um : o;
      if (n - r < s) return;
      ((a = { pendingPaintYieldCount: 0 }), (i = a));
    }
    let o = e.continueAfter === `paint` && (a.pendingPaintYieldCount > 0 || n?.() !== !1);
    return p(a, e, o);
  }
  function h(e) {
    let { batch: n, batchDuration: r, ...i } = e ?? {};
    return !hn() && !t ? (n ? void 0 : dm) : n ? m(i, r) : f(i);
  }
  return h;
}
function Dn(e, t = !1) {
  let n = ``;
  if (s !== void 0) {
    if (t) n = s.location.search;
    else {
      let e = s.history?.state?.queryParamBackAnchorSearch;
      n = e === void 0 ? s.location.search : e === `` ? `` : `?${e}`;
    }
  }
  return n ? On(n, e) : e;
}
function On(e, t) {
  let n = t.indexOf(`#`),
    r = n === -1 ? t : t.substring(0, n),
    i = n === -1 ? `` : t.substring(n),
    a = r.indexOf(`?`),
    o = a === -1 ? r : r.substring(0, a),
    s = a === -1 ? `` : r.substring(a),
    c = new URLSearchParams(s),
    l = new URLSearchParams(e);
  for (let [e, t] of l) c.has(e) || (e !== hm && c.append(e, t));
  let u = c.toString();
  return u === `` ? r + i : o + `?` + u + i;
}
async function kn(e, t, n, r, i, a, o) {
  let s = e,
    c = !1,
    l = { ...a },
    u = Array.from(s.matchAll(gm)),
    d = await Promise.all(
      u.map(async (e) => {
        let s = e?.[0],
          u = e?.[1];
        if (!s || !u) throw Error(`Failed to replace path variables: unexpected regex match group`);
        let d = a[u];
        if (!d || !B(d)) throw Error(`No slug found for path variable ${u}`);
        let f = o?.get(i);
        if (!f || !t) return d;
        let p = f.getRecordIdBySlug(d, t),
          m = Le(p) ? await p : p;
        if (!m) return d;
        let h = f.getSlugByRecordId(m, n),
          g = Le(h) ? await h : h;
        if (!g) {
          c = !0;
          let e = f.getSlugByRecordId(m, r),
            t = Le(e) ? await e : e;
          return (t && (l[u] = t), t ?? d);
        }
        return ((l[u] = g), g);
      })
    ),
    f = 0,
    p = ``,
    m = !1;
  for (let e = 0; e < u.length; e++) {
    let t = u[e],
      n = d[e];
    t &&
      n &&
      ((p += s.substring(f, t.index)),
      (f = (t.index ?? 0) + (t[0]?.length ?? 0)),
      (p += d[e]),
      (m = !0));
  }
  return (
    m && ((p += s.substring(f)), (s = p)),
    { path: s, pathVariables: l, isMissingInLocale: c }
  );
}
function An(e, t) {
  return t ? `/${t}${e}` : e;
}
async function jn({
  currentLocale: e,
  nextLocale: t,
  defaultLocale: n,
  route: r,
  pathVariables: i,
  collectionUtils: a,
  preserveQueryParams: o,
}) {
  let { path: s, pathLocalized: c } = r,
    l = c?.[t.id] ?? s,
    u = { path: l, pathVariables: i, isMissingInLocale: !1 };
  if (!l) return u;
  if (i && r.collectionId)
    try {
      u = await kn(l, e, t, n, r.collectionId, i, a);
    } catch {}
  return (
    u.path !== void 0 && (u.path = An(u.path, t.slug)),
    o && u.path && (u.path = Dn(u.path, !0)),
    u
  );
}
async function Mn({ activeLocale: e, collectionUtils: t, currentRoute: n, pathVariables: r }) {
  let i = n?.collectionId;
  if (!i) return;
  let a = t?.get(i);
  if (!a || !r || !n?.path) return;
  let o = Array.from(n.path.matchAll(gm)).at(-1)?.[1];
  if (!o) return;
  let s = r[o];
  if (B(s)) return a.getRecordIdBySlug(s, e ?? void 0);
}
async function Nn({ activeLocale: e, collectionUtils: t, currentRoute: n, pathVariables: r }) {
  if (!e || e.id === "default") return;
  let i = n?.collectionId;
  if (!i) return;
  let a = t?.get(i);
  if (!a?.getContentLocaleIdByRecordId) return;
  let o = await Mn({ activeLocale: e, collectionUtils: t, currentRoute: n, pathVariables: r });
  if (o) return a.getContentLocaleIdByRecordId(o, e);
}
async function Pn({
  activeLocale: e,
  defaultLocale: t,
  collectionUtilsCache: n,
  locales: r,
  pathVariables: i,
  route: a,
  routeId: o,
}) {
  if (!e || !a) return {};
  let s =
      (await Nn({ activeLocale: e, collectionUtils: n, currentRoute: a, pathVariables: i })) ??
      a.canonicalLocaleIdByLocaleId?.[e.id],
    c = s ? r.find(({ id: e }) => e === s) : void 0;
  if (!c || c.id === e.id) return { contentLocaleId: s };
  let { pathVariables: l } = await jn({
    currentLocale: e,
    nextLocale: c,
    defaultLocale: t,
    route: a,
    routeId: o,
    pathVariables: i,
    collectionUtils: n,
    preserveQueryParams: !1,
  });
  return Ot(l ?? {}, i ?? {}, !1)
    ? { contentLocaleId: s }
    : { contentLocaleId: s, canonicalPathVariables: l };
}
function Fn() {
  return h.useContext(ym);
}
function In() {
  let e = an(),
    { getRoute: t } = jt(),
    { activeLocale: n, locales: i } = Fn();
  return r(
    (r, a, o) => {
      if (!r || !t) return;
      let s = t(r),
        { pathVariables: c } = a;
      return Rn(
        s,
        {
          routeId: r,
          pathVariables: c,
          locale: a.locale ?? n ?? void 0,
          locales: i,
          collectionUtils: e,
        },
        o
      );
    },
    [t, e, n, i]
  );
}
function Ln(e, t = !0) {
  let n = In();
  A(() => {
    if (t && xm) for (let t of e) n(t, {});
  }, [e, t, n]);
}
async function Rn(e, t, n = {}) {
  if (!xm || !e) return;
  let { priority: r = `background`, yieldBeforePreload: i = !0, shouldLoadRouteData: a = !0 } = n,
    o = e.page;
  if (!o || !mt(o)) return;
  let s = a && !!t;
  if (!o.getStatus().hasLoaded || s) {
    i && (await mm({ priority: r }));
    try {
      let n = await o.preload();
      s && t && n && (await zn(n, e, t, r));
    } catch {}
  }
}
async function zn(e, t, n, r) {
  let i = e.loader;
  if (!i?.load) return;
  let { canonicalPathVariables: a } = await Pn({
      activeLocale: n.locale ?? null,
      defaultLocale: n.locales?.find((e) => e.id === kp),
      collectionUtilsCache: n.collectionUtils,
      locales: n.locales ?? [],
      pathVariables: n.pathVariables,
      route: t,
      routeId: n.routeId,
    }),
    o = {
      signal: n.signal ?? new AbortController().signal,
      pathVariables: n.pathVariables ?? {},
      canonicalPathVariables: a,
      routeId: n.routeId,
      locale: n.locale,
      priority: r,
      collectionUtils: n.collectionUtils,
    };
  try {
    await i.load({}, o);
  } catch {}
}
function Bn() {
  if (Sm) return;
  Sm = !0;
  let e = !1,
    t = () => {
      e = !0;
    };
  (s.addEventListener(`popstate`, t, { once: !0 }),
    queueMicrotask(() => {
      if ((s.removeEventListener(`popstate`, t), e)) {
        let e = `Popstate called synchronously during pushState(). Please report this to the Framer team.`;
        (console.error(e), Kt(`published_site_load_recoverable_error`, { message: e }));
      }
    }));
}
function Vn({ children: e, value: t }) {
  return /* @__PURE__ */ E(Cm.Provider, { value: t, children: e });
}
function Hn() {
  return h.useContext(Cm);
}
function Un(e, t, { global: n, routes: r }) {
  return r[e]?.[t] || n;
}
function Wn(e) {
  let t = wm,
    n = e.next(0),
    r = [n.value];
  for (; !n.done && t < Tm;) ((n = e.next(t)), r.push(n.value), (t += wm));
  return (
    r.length === 1 && r.push(n.value),
    { easing: `linear(${r.join(`,`)})`, duration: t - wm }
  );
}
function Gn(e) {
  return [parseFloat(e), e.endsWith(`px`) ? `px` : `%`];
}
function Kn(e) {
  let { innerWidth: t, innerHeight: n } = s,
    [r, i] = Gn(e.x),
    [a, o] = Gn(e.y);
  return { x: i === `px` ? r : (r / 100) * t, y: o === `px` ? a : (a / 100) * n };
}
function qn(e) {
  let [t, n] = Gn(e);
  return n === `px` ? `calc(100% - ${t}px)` : `${100 - t}%`;
}
function Jn(e) {
  let { x: t, y: n } = Kn(e);
  return Math.hypot(Math.max(t, s.innerWidth - t), Math.max(n, s.innerHeight - n));
}
function Yn(e, t, n, r) {
  let i = `
      opacity: ${e.opacity};
      transform: translate(${e.x}, ${e.y}) scale(${e.scale}) rotateX(${e.rotateX}deg) rotateY(${e.rotateY}deg) rotateZ(${e.rotate}deg);
    `;
  return (e.mask && (i += r?.makeKeyframe?.(e.mask, t, n) || ``), i);
}
function Xn(e) {
  return e ? Om[e] : void 0;
}
function Zn(e, { transition: t, ...n }) {
  let r = `view-transition-` + e,
    i = { duration: `0s`, easing: `linear` };
  if (t.type === `tween`)
    ((i.duration = t.duration + `s`), (i.easing = `cubic-bezier(${t.ease.join(`,`)})`));
  else if (Qn(t)) {
    let { easing: e, duration: n } = Wn(
      ue({ keyframes: [0, 1], ...$n(t), restDelta: 0.001, restSpeed: 1e-4 })
    );
    ((i.duration = n + `ms`), (i.easing = e));
  }
  let a = Xn(n?.mask?.type),
    o = Yn(n, `start`, e, a),
    s = Yn({ ...km, mask: n.mask }, `end`, e, a);
  return (
    e === `exit` && ([o, s] = [s, o]),
    `
        ${n.mask && a?.makePropertyRules ? a.makePropertyRules(n.mask) : ``}

        @keyframes ${r} {
            0% {
                ${o}
            }

            100% {
                ${s}
            }
        }

        ::view-transition-${e === `enter` ? `new` : `old`}(root) {
            animation-name: ${r};
            animation-duration: ${i.duration};
            animation-delay: ${t.delay}s;
            animation-timing-function: ${i.easing};
            animation-fill-mode: both;
            ${n.mask && a?.makeStyles ? a.makeStyles(n.mask, e) : ``}
        }
    `
  );
}
function Qn(e) {
  return e.type === `spring`;
}
function $n(e) {
  return e.durationBasedSpring
    ? { duration: e.duration * 1e3, bounce: e.bounce }
    : { stiffness: e.stiffness, damping: e.damping, mass: e.mass };
}
function er({ exit: e = jm, enter: t }) {
  let n = document.createElement(`style`);
  n.id = Am;
  let r = `
        @media (prefers-reduced-motion) {
            ::view-transition-group(*),
            ::view-transition-old(*),
            ::view-transition-new(*) {
                animation: none !important;
            }
        }
    `;
  ((e.mask || t.mask || e.opacity || t.opacity || e.transition.delay || t.transition.delay) &&
    (r += `
            ::view-transition-old(*),
            ::view-transition-new(*) {
                mix-blend-mode: normal;
            }
        `),
    (r += `
        ::view-transition-old(*),
        ::view-transition-new(*) {
            backface-visibility: hidden;
        }
    `),
    (r += Zn(`exit`, e)),
    (r += Zn(`enter`, t)),
    (n.textContent = r),
    document.head.appendChild(n));
}
function tr() {
  $e(() => {
    R.render(() => {
      performance.mark(`framer-vt-remove`);
      let e = document.getElementById(Am);
      e && document.head.removeChild(e);
    });
  });
}
function nr() {
  return !!document.startViewTransition;
}
function rr(e) {
  return new Promise((t) => {
    R.render(() => {
      (performance.mark(`framer-vt-style`), er(e), t());
    });
  });
}
async function ir(e, t, n) {
  if (!nr()) {
    e();
    return;
  }
  if ((await rr(t), n?.aborted)) return;
  performance.mark(`framer-vt`);
  let r = document.startViewTransition(async () => {
    (performance.mark(`framer-vt-freeze`),
      !n?.aborted && (n?.addEventListener(`abort`, () => r.skipTransition()), await e()));
  });
  return (
    r.updateCallbackDone
      .then(() => {
        performance.mark(`framer-vt-unfreeze`);
      })
      .catch(Mm),
    Promise.all([r.ready, r.finished])
      .then(() => {
        (performance.mark(`framer-vt-finished`), tr());
      })
      .catch(Mm),
    r
  );
}
function ar() {
  let e = Hn(),
    t = N(void 0);
  return (
    A(() => {
      t.current &&= (t.current(), void 0);
    }),
    r(
      (n, r, i, a) => {
        let o = Un(n, r, e);
        if (o) {
          let e = new Promise((e) => {
            t.current = e;
          });
          return ir(
            async () => {
              (i(), await e);
            },
            o,
            a
          );
        }
        i();
      },
      [e]
    )
  );
}
function or(e, t) {
  $e(() => {
    let n = document.querySelector(`link[rel='canonical']`);
    if (!n) return;
    let r = new URL(e, t);
    ((r.search = ``), n.setAttribute(`href`, r.toString()));
  });
}
function sr(e, t) {
  $e(() => {
    let n = document.querySelector(`link[rel='canonical'][data-framer-generated-canonical]`);
    if (
      !e ||
      document.querySelector(`link[rel='canonical']:not([data-framer-generated-canonical])`)
    ) {
      n?.remove();
      return;
    }
    let r = new URL(e, t ?? document.baseURI);
    ((r.search = ``), (r.hash = ``));
    let i = n ?? document.createElement(`link`);
    (i.setAttribute(`rel`, `canonical`),
      i.setAttribute(`data-framer-generated-canonical`, ``),
      i.setAttribute(`href`, r.toString()),
      document.head.append(i));
  });
}
function cr(e) {
  $e(() => {
    let t = Array.from(
      document.querySelectorAll(`link[rel='alternate'][hreflang][data-framer-generated-hreflang]`)
    );
    if (document.querySelector(`link[rel='canonical']:not([data-framer-generated-canonical])`)) {
      for (let e of t) e.remove();
      return;
    }
    let n = /* @__PURE__ */ new Map();
    for (let e of t) {
      let t = e.getAttribute(`hreflang`);
      t && n.set(t, e);
    }
    let r = /* @__PURE__ */ new Set();
    for (let { href: t, hrefLang: i } of e) {
      r.add(i);
      let e = n.get(i) ?? document.createElement(`link`);
      (e.setAttribute(`rel`, `alternate`),
        e.setAttribute(`data-framer-generated-hreflang`, ``),
        e.setAttribute(`href`, t),
        e.setAttribute(`hreflang`, i),
        document.head.append(e));
    }
    for (let e of t) {
      let t = e.getAttribute(`hreflang`);
      (!t || !r.has(t)) && e.remove();
    }
  });
}
//! Credit to Astro | MIT License
function lr(e, t, n, r = f) {
  r(() => {
    let t = async (e) => (await mm({ ...n, continueAfter: `paint` }), e()),
      r = t(e);
    return () => {
      (async () => {
        let e = await r;
        e && t(e);
      })();
    };
  }, t);
}
function ur(e) {
  let t = N(/* @__PURE__ */ new Set());
  return (
    lr(
      () => {
        for (let e of t.current) e();
        t.current.clear();
      },
      void 0,
      { priority: `user-blocking` }
    ),
    r(
      (n) => {
        let r,
          i = new Promise((e) => {
            ((r = e), t.current.add(e));
          });
        if (!e) return { promise: i, measureDetail: n, ignore: null };
        let a = `${e}-start`,
          o = `${e}-end`,
          s = !1;
        return (
          performance.mark(a),
          i
            .finally(() => {
              s || (performance.mark(o), performance.measure(e, { start: a, end: o, detail: n }));
            })
            .catch((e) => {
              console.error(e);
            }),
          {
            promise: i,
            measureDetail: n,
            ignore: () => {
              ((s = !0), r && (t.current.delete(r), r()));
            },
          }
        );
      },
      [e]
    )
  );
}
function dr(e) {
  return H(e) && `routeId` in e;
}
function fr(e = s.history.state) {
  return dr(e) ? e : void 0;
}
function pr(e) {
  return e?.entryId;
}
function mr(e) {
  Fm = e;
}
function hr() {
  return Fm;
}
function gr() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}
function _r(e, t) {
  return vr(e, pr(e) ?? pr(t));
}
function vr(e, t = gr()) {
  return { ...e, entryId: t };
}
function yr(e, t) {
  (performance.mark(`framer-history-replace`), mr(_r(e, fr())), t && or(t, s.location.href));
  let n =
    !t || t === s.location.href
      ? s.History.prototype.replaceState.bind(s.history)
      : s.history.replaceState.bind(s.history);
  try {
    n(Fm, ``, t);
  } catch {}
}
function br(e) {
  (performance.mark(`framer-history-replace`),
    mr(vr(e)),
    History.prototype.replaceState.call(s.history, Fm, ``, void 0));
}
function xr(e, t) {
  (performance.mark(`framer-history-push`), mr(vr(e)), or(t, s.location.href), Bn());
  try {
    s.history.pushState(Fm, ``, t);
  } catch {}
}
function Sr({
  disabled: e,
  routeId: t,
  initialPathVariables: n,
  initialLocaleId: r,
  initialContentLocaleId: i,
  initialCanonicalPathVariables: a,
}) {
  f(() => {
    if (e) return;
    performance.mark(`framer-history-set-initial-state`);
    let o = s.location.hash ? s.location.hash.slice(1) : void 0;
    yr({
      ...fr(),
      routeId: t,
      hash: o,
      pathVariables: n,
      localeId: r,
      contentLocaleId: i,
      canonicalPathVariables: a,
    });
  }, []);
}
function Cr(e, t, n) {
  let i = ar(),
    a = ur(`framer-route-change`),
    { onHistoryTraversal: o, usesCustomScrollRestoration: c } = e,
    l = c ? `manual` : `after-transition`,
    u = N(void 0),
    d = r(() => {
      (u.current?.resolve(), (u.current = void 0));
    }, []),
    f = r(
      async ({ state: e }) => {
        if (!dr(e)) return;
        let r = a({ popstate: !0 }),
          c = It();
        (r.promise.finally(c), pr(hr()) !== (pr(e) ?? pr(fr())) && o(), mr(e));
        let {
            routeId: u,
            hash: f,
            pathVariables: p,
            localeId: m,
            contentLocaleId: h,
            canonicalPathVariables: g,
          } = e,
          _ = B(f) ? f : s.location.hash ? s.location.hash.slice(1) : void 0,
          v = !1,
          y = () => {
            v ||=
              (n(
                u,
                B(m) ? m : void 0,
                _,
                s.location.pathname + s.location.search + s.location.hash,
                H(p) ? p : void 0,
                h,
                g,
                !0,
                r,
                !1
              ),
              !0);
          },
          b = l === `after-transition`;
        (await Promise.resolve(i(t.current, u, y))
          .then((e) => e?.updateCallbackDone)
          .catch(y)
          .finally(() => {
            b || d();
          }),
          await r.promise,
          b && d(),
          await s.navigation?.transition?.finished.catch(Ye),
          Pm(),
          or(s.location.href));
      },
      [t, a, o, d, n, i, l]
    ),
    p = r(
      (e) => {
        if (e.navigationType !== `traverse` || !e.canIntercept) return;
        let t = e.destination?.getState();
        dr(t) &&
          e.intercept({
            async handler() {
              (await new Promise((e, t) => {
                u.current = { resolve: e, reject: t };
              }),
                (u.current = void 0));
            },
            scroll: l,
          });
      },
      [l]
    );
  A(
    () => (
      s.addEventListener(`popstate`, f),
      Im && s.navigation.addEventListener(`navigate`, p),
      () => {
        (s.removeEventListener(`popstate`, f),
          Im && s.navigation.removeEventListener(`navigate`, p));
      }
    ),
    [f, p]
  );
}
async function wr(e) {
  return (
    (await fetch(e, { method: `HEAD`, redirect: `manual` })).type === `opaqueredirect` &&
    ((s.location.href = s.location.origin + e), !0)
  );
}
function Tr() {
  let e = an();
  return r((t) => Er({ ...t, collectionUtils: e }), [e]);
}
async function Er({ sitePrefix: e, ...t }) {
  let n = await jn(t);
  if (n) {
    try {
      localStorage.preferredLocale = t.nextLocale.code;
    } catch {}
    try {
      if (!B(n.path)) throw Error(`Expected result.path to be a string`);
      if (
        (n.isMissingInLocale ||
          (t.route.includedLocales && !t.route.includedLocales.includes(t.nextLocale.id))) &&
        (await wr(e + n.path))
      )
        return;
    } catch {}
    return n;
  }
}
function Dr(e) {
  let t = N(Promise.resolve()),
    n = N(),
    i = r(
      (r) => {
        if (r.navigationType === `traverse` || !r.canIntercept) return;
        let i = n.current;
        (i?.signal.addEventListener(`abort`, () => {
          i.abort(`user aborted`);
        }),
          r.intercept({ handler: () => t.current, scroll: e ? `manual` : `after-transition` }));
      },
      [e]
    );
  return r(
    (e, r, a) => {
      Im
        ? ((t.current = e),
          (n.current = r),
          s.navigation.addEventListener(`navigate`, i),
          a?.(),
          e.finally(() => {
            t.current === e &&
              ((n.current = void 0), s.navigation.removeEventListener(`navigate`, i));
          }))
        : a?.();
    },
    [i]
  );
}
function Or(e) {
  let t = 0,
    n = e.length;
  for (; t < n && e[t] === `-`;) t++;
  for (; n > t && e[n - 1] === `-`;) n--;
  return e.slice(t, n);
}
function kr(e) {
  return Or(e.trim().toLowerCase().replace(Lm, `-`));
}
function Ar({ children: e, value: t }) {
  return /* @__PURE__ */ E(zm.Provider, { value: t, children: e });
}
function jr() {
  return C(zm);
}
function Mr(e, t) {
  let n = y(() => ({ inputs: t, result: e() }))[0],
    r = N(!0),
    i = N(n),
    a =
      r.current || (t && i.current.inputs && Ot(t, i.current.inputs, !1))
        ? i.current
        : { inputs: t, result: e() };
  return (
    A(() => {
      ((r.current = !1), (i.current = a));
    }, [a]),
    a.result
  );
}
function Nr(e, t) {
  return Mr(() => e, t);
}
function Pr() {
  return s.location.search;
}
function Fr() {
  return ``;
}
function Ir(e) {
  return (
    Vm.add(e),
    s.addEventListener(`popstate`, e),
    () => {
      (Vm.delete(e), s.removeEventListener(`popstate`, e));
    }
  );
}
function Lr() {
  for (let e of Vm) e();
}
function Rr({ children: e, routerRenderKey: t, currentRouteId: n, isNavigationCommitPending: a }) {
  let o = jr() === `preview`,
    [l, u] = y({ routeId: n, search: `` });
  o && l.routeId !== n && u({ routeId: n, search: `` });
  let d = l.search,
    f = N(t);
  Bm(() => {
    f.current = t;
  }, [t]);
  let m = i(Ir, Pr, Fr),
    h = p(m),
    g = t !== p(t),
    _ = o ? d : g ? m : h,
    v = r(
      async (e) => {
        if (o) {
          c(() => {
            u((t) =>
              t.routeId === n
                ? { routeId: n, search: e(new URLSearchParams(t.search)).toString() }
                : t
            );
          });
          return;
        }
        let r = a(),
          i = t;
        if ((await mm({ continueAfter: `paint` }), r || a() || f.current !== i)) return;
        let l = fr();
        if (!l) return;
        let d = new URL(s.location.href),
          p = e(d.searchParams).toString();
        d.search = p;
        let m = l.queryParamBackAnchorSearch,
          h = s.location.search.slice(1),
          g = m === void 0 && p !== h,
          _ = m !== void 0 && p === m,
          v = { ...l, queryParamBackAnchorSearch: _ ? void 0 : (m ?? (g ? h : void 0)) },
          y = d.toString();
        (g || _ ? xr(v, y) : yr(v, y), Lr());
      },
      [n, a, o, t]
    ),
    b = Mr(() => ({ urlSearchParams: new URLSearchParams(_), replaceSearchParams: v }), [_, v]);
  return /* @__PURE__ */ E(Hm.Provider, { value: b, children: e });
}
function zr(e, t) {
  if (!e.startsWith(`/`) || !t.startsWith(`/`))
    throw Error(`from/to paths are expected to be absolute`);
  let [n] = Br(e),
    [r, i] = Br(t),
    a = Vr(n, r);
  return (
    a === `` && (a = `.`),
    !a.startsWith(`.`) && !a.startsWith(`/`) && (a = `./` + a),
    a + `/` + i
  );
}
function Br(e) {
  let t = e.lastIndexOf(`/`);
  return [e.substring(0, t + 1), e.substring(t + 1)];
}
function Vr(e, t) {
  if (e === t || ((e = `/` + Hr(e)), (t = `/` + Hr(t)), e === t)) return ``;
  let n = e.length,
    r = n - 1,
    i = t.length - 1,
    a = r < i ? r : i,
    o = -1,
    s = 0;
  for (; s < a; s++) {
    let n = Gm(e, 1 + s);
    if (n !== Gm(t, 1 + s)) break;
    n === Wm && (o = s);
  }
  if (s === a) {
    if (i > a) {
      if (Gm(t, 1 + s) === Wm) return qm(t, 1 + s + 1);
      if (s === 0) return qm(t, 1 + s);
    } else r > a && (Gm(e, 1 + s) === Wm ? (o = s) : s === 0 && (o = 0));
  }
  let c = ``;
  for (s = 1 + o + 1; s <= n; ++s)
    (s === n || Gm(e, s) === Wm) && (c += c.length === 0 ? `..` : `/..`);
  return `${c}${qm(t, 1 + o)}`;
}
function Hr(e) {
  let t = ``,
    n = 0,
    r = -1,
    i = 0,
    a = 0;
  for (let o = 0; o <= e.length; ++o) {
    if (o < e.length) a = Gm(e, o);
    else if (Ym(a)) break;
    else a = Wm;
    if (Ym(a)) {
      if (r !== o - 1 && i !== 1) {
        if (i === 2) {
          if (t.length < 2 || n !== 2 || Gm(t, t.length - 1) !== Um || Gm(t, t.length - 2) !== Um) {
            if (t.length > 2) {
              let e = Km(t, Jm);
              (e === -1 ? ((t = ``), (n = 0)) : ((t = qm(t, 0, e)), (n = t.length - 1 - Km(t, Jm))),
                (r = o),
                (i = 0));
              continue;
            }
            if (t.length !== 0) {
              ((t = ``), (n = 0), (r = o), (i = 0));
              continue;
            }
          }
        } else
          (t.length > 0 ? (t += `${Jm}${qm(e, r + 1, o)}`) : (t = qm(e, r + 1, o)),
            (n = o - r - 1));
      }
      ((r = o), (i = 0));
    } else a === Um && i !== -1 ? ++i : (i = -1);
  }
  return t;
}
function Ur(e) {
  if (!e) return ``;
  let t;
  try {
    t = new URL(e);
  } catch {
    return ``;
  }
  return t.pathname === `/` || s.location.origin !== t.origin
    ? ``
    : t.pathname.endsWith(`/`)
      ? t.pathname.slice(0, -1)
      : t.pathname;
}
function Wr(e, t) {
  let n = e.replace(gm, (e, n) => t[n] ?? e);
  if (!n.includes(`:`)) return n;
}
function Gr(e, t, n) {
  let r = Object.assign({}, t.elements, n);
  if (e.startsWith(`:`)) {
    let n = e.slice(1),
      i = t.elementPatterns?.[n];
    if (i) return Wr(i, r);
  }
  if (e.includes(`:`)) return Wr(e, r);
  let i = t.elements?.[e];
  return i ? Wr(i, r) : e;
}
function Kr(
  e,
  {
    currentRoutePath: t,
    currentRoutePathLocalized: n,
    currentPathVariables: r,
    hash: i,
    pathVariables: a,
    hashVariables: o,
    relative: c = !0,
    preserveQueryParams: l,
    onlyHash: u = !1,
    siteCanonicalURL: d,
    localeId: f,
    localeSlug: p,
  }
) {
  let m;
  if ((i && e && (m = Gr(i, e, o)), u)) return m ?? ``;
  let h = t ?? `/`;
  (n && f && (h = n[f] ?? h), r && (h = h.replace(gm, (e, t) => String(r[t] || e))));
  let g = (f ? e?.pathLocalized?.[f] : void 0) ?? e?.path ?? `/`;
  a && (g = g.replace(gm, (e, t) => String(a[t] || e)));
  let _ = !!(h === g && m),
    v = !_ && a !== void 0 && t !== void 0 && e?.path !== void 0 && t === e.path && h !== g;
  if (c) {
    if (Xm.has(h) && s !== void 0) {
      let e = Ur(d);
      g = zr(s.location.pathname, e + g);
    } else g = zr(h, g);
  } else g = An(g, p);
  let y = _ || v;
  return ((l || y) && (g = Dn(g, y)), m && (g = `${g}#${m}`), g);
}
function qr(e) {
  return Zm in e && e[Zm] === 1;
}
function Jr() {
  if (!Qm) return;
  ((eh = !0), performance.mark(`framer-react-event-handling-start`));
  let e = { capture: !0 },
    t = document.body;
  Qm.forEach((n) => t.addEventListener(n, $m, e));
}
function Yr() {
  return (
    A(() => {
      if (!eh || !Qm) return;
      let e = { capture: !0 },
        t = document.body;
      (Qm.forEach((n) => t.removeEventListener(n, $m, e)),
        (Qm = void 0),
        performance.mark(`framer-react-event-handling-end`));
    }, []),
    null
  );
}
function Xr(e) {
  let t = !1;
  return function (...n) {
    if (!t) return ((t = !0), e.apply(this, n));
  };
}
function Zr(e, t, n) {
  try {
    performance.measure(e, t, n);
  } catch (t) {
    console.warn(`Could not measure ${e}`, t);
  }
}
function Qr() {
  ((J = new th()), J.render.markStart());
}
function $r() {
  (S(() => {
    J?.useInsertionEffects.markRouterStart();
  }, []),
    f(() => {
      J?.useLayoutEffects.markRouterStart();
    }, []),
    A(() => {
      J?.useEffects.markRouterStart();
    }, []));
}
function ei() {
  (S(() => {
    (J?.render.markEnd(), J?.useInsertionEffects.markStart());
  }, []),
    f(() => {
      (J?.useLayoutEffects.markStart(),
        document.visibilityState === `visible`
          ? R.read(() => {
              (J?.browserRendering.requestAnimationFrame.markStart(),
                J?.unattributedHydrationOverhead.measure());
            })
          : (nh = !0));
    }, []),
    A(() => {
      (J?.useEffects.markStart(),
        J?.browserRendering.hasStarted ||
          (J?.mutationEffects.measure(), J?.useEffects.markAreSynchronous()));
    }, []));
}
function ti() {
  (S(() => {
    J?.useInsertionEffects.markEnd();
  }, []),
    f(() => {
      (J?.useLayoutEffects.markEnd(),
        !(nh || document.visibilityState !== `visible`) &&
          R.read(() => {
            (J?.browserRendering.requestAnimationFrame.markEnd(),
              mm().then(() => {
                J?.browserRendering.layoutStylePaint.markEnd();
              }));
          }));
    }, []),
    A(() => {
      J?.useEffects.markEnd();
    }, []));
}
function ni() {
  return (ei(), null);
}
function ri() {
  return (ti(), null);
}
function ii(e, t) {
  let n = { style: t, "data-framer-root": `` };
  return h.isValidElement(e) ? h.cloneElement(e, n) : /* @__PURE__ */ E(e, { ...n });
}
function ai() {
  return oh;
}
function oi(e) {
  if (sh?.lastRoutes !== e) {
    let t = {},
      n = {},
      r = [],
      i = {},
      a = e;
    for (let r in e) {
      let i = e[r];
      U(i, `route must be defined`);
      let { path: a, pathLocalized: o } = i;
      if (a && ((t[a] = { path: a, depth: li(a), routeId: r }), o))
        for (let e in o) {
          let t = o[e];
          U(t, `localizedPath must be defined`);
          let i = li(t),
            a = (n[e] ||= {});
          a[t] = { path: t, depth: i, routeId: r };
        }
    }
    ((r = Object.values(t)), r.sort(({ depth: e }, { depth: t }) => t - e));
    for (let e in n) {
      let t = n[e];
      if (!t) continue;
      let r = Object.values(t);
      (r.sort(({ depth: e }, { depth: t }) => t - e), (i[e] = r));
    }
    sh = { pathRoutes: t, pathRoutesLocalized: n, paths: r, pathsLocalized: i, lastRoutes: a };
  }
  return {
    pathRoutes: sh.pathRoutes,
    paths: sh.paths,
    pathRoutesLocalized: sh.pathRoutesLocalized,
    pathsLocalized: sh.pathsLocalized,
  };
}
function si(e, t, n = !0, r = ai()) {
  return ci(e, t, r, n);
}
function ci(e, t, n, r = !0) {
  let { pathRoutes: i, paths: a, pathRoutesLocalized: o, pathsLocalized: s } = oi(e),
    c,
    l,
    u = !1;
  if (n.length > 0) {
    let e = t.split(`/`).find(Boolean);
    if (
      (e &&
        ((c = n.find(({ slug: t }) => t === e)),
        c && ((l = c.id), (t = t.substring(c.slug.length + 1)), (u = !0))),
      !l)
    ) {
      let e = n.find(({ slug: e }) => e === ``);
      e && (l = e.id);
    }
  }
  if (l && u) {
    let e = o[l],
      n = e ? e[t] : void 0;
    if (n) {
      let e = ui(t, n.path);
      if (e.isMatch) return { routeId: n.routeId, localeId: l, pathVariables: e.pathVariables };
    }
  }
  let d = i[t];
  if (d) {
    let e = ui(t, d.path);
    if (e.isMatch) return { routeId: d.routeId, localeId: l, pathVariables: e.pathVariables };
  }
  if (l && u) {
    let e = s[l];
    if (e)
      for (let { path: n, routeId: r } of e) {
        let e = ui(t, n);
        if (e.isMatch) return { routeId: r, localeId: l, pathVariables: e.pathVariables };
      }
  }
  for (let { path: e, routeId: n } of a) {
    let r = ui(t, e);
    if (r.isMatch) return { routeId: n, localeId: l, pathVariables: r.pathVariables };
  }
  if (!r) throw Error(`No exact match found for path`);
  let f = i[`/`];
  if (f) return { routeId: f.routeId, localeId: l };
  let p = Object.keys(e)[0];
  if (!p) throw Error(`Router should not have undefined routes`);
  return { routeId: p, localeId: l };
}
function li(e) {
  let t = e.replace(/^\/|\/$/gu, ``);
  return t === `` ? 0 : t.split(`/`).length;
}
function ui(e, t) {
  let n = [],
    r = di(t).replace(gm, (e, t) => (n.push(t), `([^/]+)`)),
    i = RegExp(r + `$`),
    a = e.match(i);
  if (!a) return { isMatch: !1 };
  if (a.length === 1) return { isMatch: !0 };
  let o = {},
    s = a.slice(1);
  for (let e = 0; e < n.length; ++e) {
    let t = n[e];
    if (t === void 0) continue;
    let r = s[e],
      i = o[t];
    if (i) {
      if (i !== r) return { isMatch: !1 };
    } else {
      if (r === void 0) throw Error(`Path variable values cannot be undefined`);
      o[t] = r;
    }
  }
  return { isMatch: !0, pathVariables: o };
}
function di(e) {
  return e.replace(/[|\\{}()[\]^$+*?.]/gu, `\\$&`).replace(/-/gu, `\\x2d`);
}
async function fi({
  routes: e,
  routeId: t,
  pathVariables: n,
  localeId: r,
  locales: i,
  collectionUtils: a,
}) {
  let o = e[t],
    s = i ?? [],
    c = { get: nn(a) },
    l = s.find(({ id: e }) => e === kp),
    u = s.find(({ id: e }) => e === (r ?? `default`)) ?? null,
    d = (
      o?.collectionId
        ? Mn({ activeLocale: u, collectionUtils: c, currentRoute: o, pathVariables: n })
        : Promise.resolve(void 0)
    )
      .then((e) => e ?? null)
      .catch(
        (e) => (console.error(ze(`Failed to resolve the initial collection item id.`, e)), null)
      );
  return {
    ...(await Pn({
      activeLocale: u,
      defaultLocale: l,
      collectionUtilsCache: c,
      locales: s,
      pathVariables: n,
      route: o,
      routeId: t,
    })),
    collectionItemId: d,
  };
}
function pi(e) {
  return e.startsWith(`"`) && e.endsWith(`"`) ? e.slice(1, -1) : e;
}
function mi(e) {
  let t = /* @__PURE__ */ new Map();
  if (!e) return t;
  for (let n of e.split(`,`)) {
    let [e, ...r] = n.split(`;`),
      i = e?.trim().toLowerCase();
    if (!i) continue;
    let a = ``;
    for (let e of r) {
      let t = e.indexOf(`=`);
      t !== -1 && e.slice(0, t).trim().toLowerCase() === `desc` && (a = pi(e.slice(t + 1).trim()));
    }
    t.set(i, a);
  }
  return t;
}
function hi(e, t) {
  let n = e.toLowerCase(),
    r = mi(t).get(n);
  if (r !== void 0) return { name: n, description: r };
}
function gi(e) {
  if (s === void 0 || typeof performance > `u` || !(`PerformanceServerTiming` in s)) return;
  let t = performance.getEntriesByType(`navigation`)[0]?.serverTiming;
  if (!t || t.length === 0) return;
  let n = t.find((t) => t.name === e);
  if (n) return { name: n.name, description: n.description };
}
function _i() {
  let e = gi(`abtests`);
  return new URLSearchParams(e?.description);
}
function vi(e, t, n) {
  let r = e[n];
  if (!r) return;
  let i = r.abTestingParentId ?? n,
    a = e[i];
  if (!a) return;
  let { abTestingParentId: o, ...s } = r,
    c = a.elements || r.elements ? { ...a.elements, ...r.elements } : void 0,
    l =
      a.elementPatterns || r.elementPatterns
        ? { ...a.elementPatterns, ...r.elementPatterns }
        : void 0;
  e[i] = {
    ...s,
    includedLocales: a.includedLocales,
    elements: c,
    elementPatterns: l,
    abTestingVariantId: n,
    abTestingVariantName: i === n ? `control` : r.abTestingVariantName,
    abTestId: t,
  };
}
function yi(e, t) {
  for (let [n, r] of t) vi(e, n, r);
}
function bi(e) {
  for (let t in e) e[t]?.abTestingParentId && delete e[t];
}
function xi(e) {
  let t = /* @__PURE__ */ new Map();
  for (let n in e) {
    let r = e[n]?.abTestingVariantId;
    r && !e[r] && t.set(r, n);
  }
  return (e) => t.get(e) ?? e;
}
function Si(e, t) {
  if (!e[t] || !e[t].abTestingParentId) return;
  let n = e[t].abTestingParentId,
    r = e[n],
    { abTestingParentId: i, ...a } = e[t],
    o = r?.elements || a.elements ? { ...r?.elements, ...a.elements } : void 0,
    s =
      r?.elementPatterns || a.elementPatterns
        ? { ...r?.elementPatterns, ...a.elementPatterns }
        : void 0;
  e[n] = {
    ...a,
    includedLocales: r?.includedLocales,
    elements: o,
    elementPatterns: s,
    abTestingVariantId: t,
  };
}
function Ci(e, t) {
  if ((t && Si(e, t), s === void 0)) return t;
  let n = t;
  if (t) {
    let r = e[t]?.abTestingParentId;
    r && (n = r);
  }
  return (yi(e, _i()), bi(e), n);
}
function wi(e) {
  (A(() => {
    if (e.robots) {
      let t = document.querySelector(`meta[name="robots"]`);
      t
        ? t.setAttribute(`content`, e.robots)
        : ((t = document.createElement(`meta`)),
          t.setAttribute(`name`, `robots`),
          t.setAttribute(`content`, e.robots),
          document.head.appendChild(t));
    }
  }, [e.robots]),
    S(() => {
      ((document.title = e.title || ``),
        e.viewport &&
          document.querySelector(`meta[name="viewport"]`)?.setAttribute(`content`, e.viewport));
    }, [e.title, e.viewport]));
}
function Ti(e, ...t) {
  ch.has(e) || (ch.add(e), console.warn(e, ...t));
}
function Ei(e, t, n) {
  Ti(`Deprecation warning: ${e} will be removed in version ${t}${n ? `, use ${n} instead` : ``}.`);
}
function Di(e) {
  return (
    typeof e == `object` &&
    !!e &&
    uh in e &&
    e[uh] instanceof Function &&
    dh in e &&
    e[dh] instanceof Function
  );
}
function Oi(e, t) {
  return {
    interpolate(e, n) {
      let r = e.get(),
        i = n.get(),
        a = Y(r);
      return (e) => {
        let n = t.interpolate(r, i)(e);
        return (a.set(n), a);
      };
    },
    difference(e, n) {
      let r = e.get();
      return t.difference(r, n.get());
    },
  };
}
function ki(e, t) {
  let n = 10 ** Math.round(Math.abs(t));
  return Math.round(e * n) / n;
}
function Ai(e, t) {
  return t === 0 ? Math.round(e) : ((t -= t | 0), t < 0 && (t = 1 - t), Math.round(e - t) + t);
}
function ji(e) {
  return Math.round(e * 2) / 2;
}
function Mi(e, t) {
  return { x: e, y: t };
}
function Ni(e, t, n, r = !1) {
  let [i, a] = t,
    [o, s] = n,
    c = a - i;
  if (c === 0) return (s + o) / 2;
  let l = s - o;
  if (l === 0) return o;
  let u = o + ((e - i) / c) * l;
  if (r === !0) {
    if (o < s) {
      if (u < o) return o;
      if (u > s) return s;
    } else {
      if (u > o) return o;
      if (u < s) return s;
    }
  }
  return u;
}
function Pi(e) {
  return !Number.isNaN(e) && Number.isFinite(e);
}
function Fi(e) {
  let t = Ii(e);
  return t === void 0 ? 0 : e.includes(`%`) ? t / 100 : t;
}
function Ii(e) {
  let t = /\d?\.?\d+/u.exec(e);
  if (t) return Number(t[0]);
}
function Li(e, t, n) {
  return (
    (hh.rgb_r = e / 255),
    (hh.rgb_g = t / 255),
    (hh.rgb_b = n / 255),
    hh.rgbToHsluv(),
    { h: hh.hsluv_h, s: hh.hsluv_s, l: hh.hsluv_l }
  );
}
function Ri(e, t, n, r = 1) {
  return (
    (hh.hsluv_h = e),
    (hh.hsluv_s = t),
    (hh.hsluv_l = n),
    hh.hsluvToRgb(),
    { r: hh.rgb_r * 255, g: hh.rgb_g * 255, b: hh.rgb_b * 255, a: r }
  );
}
function zi(e, t, n, r) {
  let i = Math.round(e),
    a = Math.round(t * 100),
    o = Math.round(n * 100);
  return r === void 0 || r === 1
    ? `hsv(` + i + `, ` + a + `%, ` + o + `%)`
    : `hsva(` + i + `, ` + a + `%, ` + o + `%, ` + r + `)`;
}
function Bi(e, t, n) {
  return {
    r: Pi(e) ? qi(e, 255) * 255 : 0,
    g: Pi(t) ? qi(t, 255) * 255 : 0,
    b: Pi(n) ? qi(n, 255) * 255 : 0,
  };
}
function Vi(e, t, n, r) {
  let i = [
    Xi(Math.round(e).toString(16)),
    Xi(Math.round(t).toString(16)),
    Xi(Math.round(n).toString(16)),
  ];
  return r &&
    i[0].charAt(0) === i[0].charAt(1) &&
    i[1].charAt(0) === i[1].charAt(1) &&
    i[2].charAt(0) === i[2].charAt(1)
    ? i[0].charAt(0) + i[1].charAt(0) + i[2].charAt(0)
    : i.join(``);
}
function Hi(e, t, n) {
  let r,
    i,
    a = qi(e, 255),
    o = qi(t, 255),
    s = qi(n, 255),
    c = Math.max(a, o, s),
    l = Math.min(a, o, s),
    u = (i = r = (c + l) / 2);
  if (c === l) u = i = 0;
  else {
    let e = c - l;
    switch (((i = r > 0.5 ? e / (2 - c - l) : e / (c + l)), c)) {
      case a:
        u = (o - s) / e + (o < s ? 6 : 0);
        break;
      case o:
        u = (s - a) / e + 2;
        break;
      case s:
        u = (a - o) / e + 4;
    }
    u /= 6;
  }
  return { h: u * 360, s: i, l: r };
}
function Ui(e, t, n) {
  return (
    n < 0 && (n += 1),
    n > 1 && --n,
    n < 1 / 6 ? e + (t - e) * 6 * n : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e
  );
}
function Wi(e, t, n) {
  let r, i, a;
  if (((e = qi(e, 360)), (t = qi(t * 100, 100)), (n = qi(n * 100, 100)), t === 0)) r = i = a = n;
  else {
    let o = n < 0.5 ? n * (1 + t) : n + t - n * t,
      s = 2 * n - o;
    ((r = Ui(s, o, e + 1 / 3)), (i = Ui(s, o, e)), (a = Ui(s, o, e - 1 / 3)));
  }
  return { r: r * 255, g: i * 255, b: a * 255 };
}
function Gi(e, t, n) {
  ((e = qi(e, 255)), (t = qi(t, 255)), (n = qi(n, 255)));
  let r = Math.max(e, t, n),
    i = Math.min(e, t, n),
    a = r - i,
    o = 0,
    s = r === 0 ? 0 : a / r,
    c = r;
  if (r === i) o = 0;
  else {
    switch (r) {
      case e:
        o = (t - n) / a + (t < n ? 6 : 0);
        break;
      case t:
        o = (n - e) / a + 2;
        break;
      case n:
        o = (e - t) / a + 4;
    }
    o /= 6;
  }
  return { h: o, s, v: c };
}
function Ki(e, t, n) {
  ((e = qi(e, 360) * 6), (t = qi(t * 100, 100)), (n = qi(n * 100, 100)));
  let r = Math.floor(e),
    i = e - r,
    a = n * (1 - t),
    o = n * (1 - i * t),
    s = n * (1 - (1 - i) * t),
    c = r % 6,
    l = [n, o, a, a, s, n][c],
    u = [s, n, n, o, a, a][c],
    d = [a, a, s, n, n, o][c];
  return { r: l * 255, g: u * 255, b: d * 255 };
}
function qi(e, t) {
  let n, r;
  if (((n = typeof t == `string` ? parseFloat(t) : t), typeof e == `string`)) {
    Ji(e) && (e = `100%`);
    let t = Yi(e);
    ((r = Math.min(n, Math.max(0, parseFloat(e)))), t && (r = Math.floor(r * n) / 100));
  } else r = e;
  return Math.abs(r - n) < 1e-6 ? 1 : (r % n) / n;
}
function Ji(e) {
  return typeof e == `string` && e.includes(`.`) && parseFloat(e) === 1;
}
function Yi(e) {
  return typeof e == `string` && e.includes(`%`);
}
function Xi(e) {
  return e.length === 1 ? `0` + e : `` + e;
}
function Zi(e) {
  if (e.includes(`gradient(`) || e.includes(`var(`)) return !1;
  let t = e
      .replace(/^[\s,#]+/u, ``)
      .trimEnd()
      .toLowerCase(),
    n = ph[t];
  if ((n && (t = n), t === `transparent`)) return { r: 0, g: 0, b: 0, a: 0, format: `name` };
  let r;
  return (r = gh.rgb.exec(t))
    ? {
        r: parseInt(r[1] ?? ``),
        g: parseInt(r[2] ?? ``),
        b: parseInt(r[3] ?? ``),
        a: 1,
        format: `rgb`,
      }
    : (r = gh.rgba.exec(t))
      ? {
          r: parseInt(r[1] ?? ``),
          g: parseInt(r[2] ?? ``),
          b: parseInt(r[3] ?? ``),
          a: parseFloat(r[4] ?? ``),
          format: `rgb`,
        }
      : (r = gh.hsl.exec(t))
        ? { h: parseInt(r[1] ?? ``), s: Fi(r[2] ?? ``), l: Fi(r[3] ?? ``), a: 1, format: `hsl` }
        : (r = gh.hsla.exec(t))
          ? {
              h: parseInt(r[1] ?? ``),
              s: Fi(r[2] ?? ``),
              l: Fi(r[3] ?? ``),
              a: parseFloat(r[4] ?? ``),
              format: `hsl`,
            }
          : (r = gh.hsv.exec(t))
            ? { h: parseInt(r[1] ?? ``), s: Fi(r[2] ?? ``), v: Fi(r[3] ?? ``), a: 1, format: `hsv` }
            : (r = gh.hsva.exec(t))
              ? {
                  h: parseInt(r[1] ?? ``),
                  s: Fi(r[2] ?? ``),
                  v: Fi(r[3] ?? ``),
                  a: parseFloat(r[4] ?? ``),
                  format: `hsv`,
                }
              : (r = gh.hex8.exec(t))
                ? {
                    r: Qi(r[1] ?? ``),
                    g: Qi(r[2] ?? ``),
                    b: Qi(r[3] ?? ``),
                    a: $i(r[4] ?? ``),
                    format: n ? `name` : `hex`,
                  }
                : (r = gh.hex6.exec(t))
                  ? {
                      r: Qi(r[1] ?? ``),
                      g: Qi(r[2] ?? ``),
                      b: Qi(r[3] ?? ``),
                      a: 1,
                      format: n ? `name` : `hex`,
                    }
                  : (r = gh.hex4.exec(t))
                    ? {
                        r: Qi(`${r[1]}${r[1]}`),
                        g: Qi(`${r[2]}${r[2]}`),
                        b: Qi(`${r[3]}${r[3]}`),
                        a: $i(r[4] + `` + r[4]),
                        format: n ? `name` : `hex`,
                      }
                    : (r = gh.hex3.exec(t))
                      ? {
                          r: Qi(`${r[1]}${r[1]}`),
                          g: Qi(`${r[2]}${r[2]}`),
                          b: Qi(`${r[3]}${r[3]}`),
                          a: 1,
                          format: n ? `name` : `hex`,
                        }
                      : !1;
}
function Qi(e) {
  return parseInt(e, 16);
}
function $i(e) {
  return Qi(e) / 255;
}
function ea(e) {
  let t = _h.exec(e);
  if (!t) return null;
  let { r: n = `0`, g: r = `0`, b: i = `0`, a } = t.groups ?? {};
  return { r: parseFloat(n), g: parseFloat(r), b: parseFloat(i), a: a ? parseFloat(a) : 1 };
}
function ta(e = 0) {
  let t = Math.abs(e);
  return t <= 0.04045 ? e / 12.92 : (Math.sign(e) || 1) * ((t + 0.055) / 1.055) ** 2.4;
}
function na({ r: e, g: t, b: n, a: r }) {
  return { r: ta(e), g: ta(t), b: ta(n), a: r };
}
function ra(e = 0) {
  let t = Math.abs(e);
  return t > 0.0031308 ? (Math.sign(e) || 1) * (1.055 * t ** (1 / 2.4) - 0.055) : e * 12.92;
}
function ia({ r: e, g: t, b: n, a: r }) {
  return { r: ra(e), g: ra(t), b: ra(n), a: r };
}
function aa({ r: e, g: t, b: n, a: r }) {
  let i = Math.max(e, t, n),
    a = Math.min(e, t, n),
    o = { h: 0, s: i === 0 ? 0 : 1 - a / i, v: i, a: r };
  return (
    i - a !== 0 &&
      (o.h =
        (i === e
          ? (t - n) / (i - a) + (t < n ? 6 : 0)
          : i === t
            ? (n - e) / (i - a) + 2
            : (e - t) / (i - a) + 4) * 60),
    o
  );
}
function oa(e) {
  return (e %= 360) < 0 ? e + 360 : e;
}
function sa({ h: e = 0, s: t = 0, v: n = 0, a: r = 1 }) {
  let i = oa(e),
    a = Math.abs(((i / 60) % 2) - 1);
  switch (Math.floor(i / 60)) {
    case 0:
      return { r: n, g: n * (1 - t * a), b: n * (1 - t), a: r };
    case 1:
      return { r: n * (1 - t * a), g: n, b: n * (1 - t), a: r };
    case 2:
      return { r: n * (1 - t), g: n, b: n * (1 - t * a), a: r };
    case 3:
      return { r: n * (1 - t), g: n * (1 - t * a), b: n, a: r };
    case 4:
      return { r: n * (1 - t * a), g: n * (1 - t), b: n, a: r };
    case 5:
      return { r: n, g: n * (1 - t), b: n * (1 - t * a), a: r };
    default:
      return { r: n * (1 - t), g: n * (1 - t), b: n * (1 - t), a: r };
  }
}
function ca(e) {
  return xh(bh(e));
}
function la(e) {
  return yh(vh(e));
}
function ua(e, t, n, r = 1) {
  let i;
  return (
    typeof e == `number` &&
    !Number.isNaN(e) &&
    typeof t == `number` &&
    !Number.isNaN(t) &&
    typeof n == `number` &&
    !Number.isNaN(n)
      ? (i = pa({ r: e, g: t, b: n, a: r }))
      : typeof e == `string`
        ? (i = da(e))
        : typeof e == `object` &&
          (i =
            e.hasOwnProperty(`r`) && e.hasOwnProperty(`g`) && e.hasOwnProperty(`b`)
              ? pa(e)
              : ma(e)),
    i
  );
}
function da(e) {
  let t = Zi(e);
  if (t) return t.format === `hsl` ? ma(t) : t.format === `hsv` ? fa(t) : pa(t);
}
function fa(e) {
  let t = Ki(e.h, e.s, e.v);
  return { ...Hi(t.r, t.g, t.b), ...t, format: `rgb`, a: e.a === void 0 ? 1 : ha(e.a) };
}
function pa(e) {
  let t = Bi(e.r, e.g, e.b);
  return { ...Hi(t.r, t.g, t.b), ...t, format: `rgb`, a: e.a === void 0 ? 1 : ha(e.a) };
}
function ma(e) {
  let t,
    n,
    r,
    i = { r: 0, g: 0, b: 0 },
    a = { h: 0, s: 0, l: 0 };
  return (
    (t = Pi(e.h) ? e.h : 0),
    (t = (t + 360) % 360),
    (n = Pi(e.s) ? e.s : 1),
    typeof e.s == `string` && (n = Ii(e.s)),
    (r = Pi(e.l) ? e.l : 0.5),
    typeof e.l == `string` && (r = Ii(e.l)),
    (i = Wi(t, n, r)),
    (a = { h: t, s: n, l: r }),
    { ...i, ...a, a: e.a === void 0 ? 1 : e.a, format: `hsl` }
  );
}
function ha(e) {
  return ((e = parseFloat(e)), e < 0 && (e = 0), (Number.isNaN(e) || e > 1) && (e = 1), e);
}
function ga({ children: e }) {
  if (C(Fh).top) return e;
  let t = N({
      byId: {},
      byName: {},
      byLastId: {},
      byPossibleId: {},
      byLastName: {},
      byLayoutId: {},
      count: { byId: {}, byName: {} },
    }),
    n = N({ byId: {}, byName: {}, byLastId: {}, byPossibleId: {}, byLastName: {}, byLayoutId: {} }),
    i = N(/* @__PURE__ */ new Set()),
    a = r(({ id: e, name: r, duplicatedFrom: a }) => {
      if (!e) return null;
      let o = i.current,
        s = r ? `byName` : `byId`,
        c = t.current[s][e];
      if (c) return c;
      let l = r || e;
      if (!a && !o.has(l) && (!t.current.byLayoutId[l] || t.current.byLayoutId[l] === l))
        return (
          t.current.count[s][l] === void 0 &&
            ((t.current.count[s][l] = 0), (t.current.byLayoutId[l] = l), (n.current[s][e] = l)),
          o.add(l),
          l
        );
      let u;
      if (a?.length)
        for (let i = a.length - 1; i >= 0; i--) {
          let c = a[i];
          U(!!c, `duplicatedId must be defined`);
          let l = t.current[s][c],
            d = t.current.byLastId[c];
          if (d && !u) {
            let e = t.current.byLayoutId[d],
              n = !e || e === r;
            d && !o.has(d) && (!r || n) && (u = [d, c]);
          }
          let f = l ? t.current.byLayoutId[l] : void 0,
            p = !f || f === r;
          if (l && !o.has(l) && (!r || p))
            return ((n.current[s][e] = l), (n.current.byLastId[c] = l), o.add(l), l);
        }
      let d = t.current.byLastId[e];
      if (d && !o.has(d)) return (o.add(d), (n.current.byId[e] = d), d);
      if (u) {
        let [t, r] = u;
        return ((n.current[s][e] = t), (n.current.byLastId[r] = t), o.add(t), t);
      }
      let f = t.current.byPossibleId[e];
      if (f && !o.has(f)) return (o.add(f), (n.current.byId[e] = f), f);
      let p = a?.[0],
        m = r || p || e,
        { layoutId: h, value: g } = _a(m, (t.current.count[s][m] ?? -1) + 1, o);
      if (((t.current.count[s][m] = g), (n.current[s][e] = h), a?.length && !r)) {
        let e = a[a.length - 1];
        if ((e && (n.current.byLastId[e] = h), a.length > 1))
          for (let e = 0; e < a.length - 1; e++) {
            let t = a[e];
            t !== void 0 && (n.current.byPossibleId[t] || (n.current.byPossibleId[t] = h));
          }
      }
      return ((n.current.byLayoutId[h] = l), o.add(h), h);
    }, []),
    o = r(() => {
      ((t.current = {
        byId: { ...t.current.byId, ...n.current.byId },
        byLastId: { ...t.current.byLastId, ...n.current.byLastId },
        byPossibleId: { ...t.current.byPossibleId, ...n.current.byPossibleId },
        byName: { ...t.current.byName, ...n.current.byName },
        byLastName: { ...t.current.byLastName, ...n.current.byLastName },
        byLayoutId: { ...t.current.byLayoutId, ...n.current.byLayoutId },
        count: { ...t.current.count, byName: {} },
      }),
        (n.current = {
          byId: {},
          byName: {},
          byLastId: {},
          byPossibleId: {},
          byLastName: {},
          byLayoutId: {},
        }),
        i.current.clear());
    }, []),
    s = N({ getLayoutId: a, persistLayoutIdCache: o, top: !0, enabled: !0 }).current;
  return /* @__PURE__ */ E(Fh.Provider, { value: s, children: e });
}
function _a(e, t, n) {
  let r = t,
    i = r ? `${e}-${r}` : e;
  for (; n.has(i);) (r++, (i = `${e}-${r}`));
  return { layoutId: i, value: r };
}
function va({ enabled: e = !0, ...n }) {
  let r = C(Fh),
    i = t(() => ({ ...r, enabled: e }), [e]);
  return /* @__PURE__ */ E(Fh.Provider, { ...n, value: i });
}
function ya(e) {
  let t = N(null);
  return (t.current === null && (t.current = e()), t.current);
}
function ba(e) {
  let { error: t, file: n } = e,
    r = n ? `Error in ${xa(n)}` : `Error`,
    i = t instanceof Error ? t.message : `` + t;
  return /* @__PURE__ */ w(`div`, {
    style: Lh,
    children: [
      /* @__PURE__ */ E(`div`, { className: `text`, style: zh, children: r }),
      i && /* @__PURE__ */ E(`div`, { className: `text`, style: Bh, children: i }),
    ],
  });
}
function xa(e) {
  return e.startsWith(`./`) ? e.replace(`./`, ``) : e;
}
function Sa() {
  let e = G.current();
  return e === G.canvas || e === G.export;
}
function Ca() {
  let [e] = y(() => Sa());
  return e;
}
/**
 * @license Emotion v11.0.0
 * MIT License
 *
 * Copyright (c) Emotion team and other contributors
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
function wa(e) {
  let t = Object.create(Object.prototype);
  return (n) => (t[n] === void 0 && (t[n] = e(n)), t[n]);
}
function Ta() {
  return {
    backgroundRepeat: `repeat`,
    backgroundPosition: `left top`,
    backgroundSize: `64px auto`,
    backgroundImage: Re(Z.imagePlaceholderSvg),
  };
}
function Ea(e) {
  switch (e) {
    case `fit`:
      return `contain`;
    case `stretch`:
      return `fill`;
    default:
      return `cover`;
  }
}
function Da(e, t) {
  let n = e ?? `center`,
    r = t ?? `center`;
  return n === `center` && r === `center` ? `center` : n + ` ` + r;
}
function Oa(e) {
  return {
    display: `block`,
    width: `100%`,
    height: `100%`,
    ...Yh,
    objectPosition: Da(e.positionX, e.positionY),
    objectFit: Ea(e.fit),
  };
}
function ka(e) {
  let t = h.useRef(e ? `auto` : `async`),
    n = r((e) => {
      ((t.current = `auto`), (e.decoding = `auto`));
    }, []),
    i = r(
      (e) => {
        n(e.currentTarget);
      },
      [n]
    ),
    a = r(
      (e) => {
        e?.complete && n(e);
      },
      [n]
    );
  return { decoding: t.current, onImageLoad: i, onImageMount: a };
}
function Aa({
  image: e,
  containerSize: t,
  nodeId: n,
  alt: r,
  draggable: i,
  avoidAsyncDecoding: a,
}) {
  let o = Z.useImageSource(e, t, n),
    s = Oa(e),
    { decoding: c, onImageLoad: l, onImageMount: u } = ka(a);
  return /* @__PURE__ */ E(`img`, {
    suppressHydrationWarning: !0,
    ref: u,
    decoding: c,
    fetchpriority: e.fetchPriority,
    loading: e.loading,
    width: e.pixelWidth,
    height: e.pixelHeight,
    sizes: e.srcSet ? e.sizes : void 0,
    srcSet: e.srcSet,
    src: o,
    onLoad: l,
    alt: r ?? e.alt ?? ``,
    style: s,
    draggable: i,
  });
}
function ja({ image: e, containerSize: t, nodeId: n }) {
  let r = h.useRef(null),
    i = Z.useImageElement(e, t, n),
    a = Oa(e);
  return (
    h.useLayoutEffect(() => {
      let e = r.current;
      if (e !== null)
        return (
          e.appendChild(i),
          () => {
            e.removeChild(i);
          }
        );
    }, [i]),
    Object.assign(i.style, a),
    /* @__PURE__ */ E(`div`, { ref: r, style: { display: `contents`, ...Yh } })
  );
}
function Ma({ nodeId: e, image: t, containerSize: n }) {
  let r = h.useRef(null),
    i = Z.useImageSource(t, n, e);
  return (
    h.useLayoutEffect(() => {
      let n = r.current;
      if (n === null) return;
      let a = Oa(t);
      Z.renderOptimizedCanvasImage(n, i, a, e);
    }, [e, t, i]),
    /* @__PURE__ */ E(`div`, { ref: r, style: { display: `contents`, ...Yh } })
  );
}
function Na({ layoutId: e, image: t, ...n }) {
  e && (e += `-background`);
  let r = null,
    i = !!e,
    a = null;
  if (B(t.src)) {
    if (t.fit === `tile` && t.pixelWidth && t.pixelHeight) {
      let e = V(t.backgroundSize) ? t.backgroundSize : 1,
        n = { width: Math.round(e * t.pixelWidth), height: Math.round(e * t.pixelHeight) },
        o = ji(e * (t.pixelWidth / 2)),
        s = Z.useImageSource(t, n);
      ((r = {
        ...Xh,
        backgroundImage: `url(${s})`,
        backgroundRepeat: `repeat`,
        backgroundPosition: Da(t.positionX, t.positionY),
        opacity: void 0,
        border: 0,
        backgroundSize: `${o}px auto`,
      }),
        (a = null),
        (i = !0));
    } else
      a =
        G.current() === G.canvas
          ? Z.canRenderOptimizedCanvasImage(Z.useImageSource(t))
            ? /* @__PURE__ */ E(Ma, { image: t, ...n })
            : /* @__PURE__ */ E(ja, { image: t, ...n })
          : /* @__PURE__ */ E(Aa, { image: t, avoidAsyncDecoding: G.current() === G.export, ...n });
  }
  let o = a ? Xh : (r ?? { ...Xh, ...Ta() });
  return i
    ? /* @__PURE__ */ E(le.div, {
        layoutId: e,
        style: o,
        "data-framer-background-image-wrapper": !0,
        children: a,
      })
    : /* @__PURE__ */ E(`div`, {
        style: o,
        "data-framer-background-image-wrapper": !0,
        children: a,
      });
}
function Pa(e, t, n = !0) {
  let { borderWidth: r, borderStyle: i, borderColor: a } = e;
  if (!r) return;
  let o, s, c, l;
  (typeof r == `number`
    ? (o = s = c = l = r)
    : ((o = r.top || 0), (s = r.bottom || 0), (c = r.left || 0), (l = r.right || 0)),
    (o !== 0 || s !== 0 || c !== 0 || l !== 0) &&
      (n && o === s && o === c && o === l
        ? (t.border = `${o}px ${i} ${a}`)
        : ((t.borderStyle = e.borderStyle),
          (t.borderColor = e.borderColor),
          (t.borderTopWidth = `${o}px`),
          (t.borderBottomWidth = `${s}px`),
          (t.borderLeftWidth = `${c}px`),
          (t.borderRightWidth = `${l}px`))));
}
function Fa(e) {
  let t = e.layoutId ? `${e.layoutId}-border` : void 0;
  if (!e.borderWidth) return null;
  let n = {
    position: `absolute`,
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    ...Yh,
    pointerEvents: `none`,
  };
  return e.border
    ? ((n.border = e.border), /* @__PURE__ */ E(le.div, { style: n }))
    : (Pa(e, n, !1), /* @__PURE__ */ E(le.div, { "data-frame-border": !0, style: n, layoutId: t }));
}
function Ia(e, t) {
  let { _forwardedOverrideId: n, _forwardedOverrides: r, id: i } = t,
    a = n ?? i,
    o = r && a ? r[a] : void 0;
  return (o && typeof o == `string` && (e = { ...e, src: o }), e);
}
function La(e) {
  let { background: t, image: n } = e;
  if (n !== void 0 && t && !Qh.isImageObject(t)) return;
  let r = null;
  if (((r = B(n) ? { alt: ``, src: n } : Y.get(t, null)), Qh.isImageObject(r))) return Ia(r, e);
}
function Ra(e) {
  return !e || (!Object.keys(e).length && e.constructor === Object);
}
function za(e) {
  return typeof e != `string` && typeof e != `number`;
}
function Ba(e) {
  return e != null && typeof e != `boolean` && !Ra(e);
}
function K(e) {
  return Number.isFinite(e);
}
function Va(e) {
  return (Math.PI / 180) * e;
}
function Ha(e) {
  return Fe(e) ? !1 : e === 2 || e === 5;
}
function Ua(e) {
  if (typeof e == `string`) {
    let t = e.trim();
    if (t === `auto`) return 2;
    if (t.endsWith(`fr`)) return 3;
    if (t.endsWith(`%`)) return 1;
    if (t.endsWith(`vw`) || t.endsWith(`vh`)) return 4;
  }
  return 0;
}
function Wa(e, t, n, r) {
  if (typeof t == `string`) {
    if (t.endsWith(`%`) && n)
      switch (e) {
        case `maxWidth`:
        case `minWidth`:
          return (parseFloat(t) / 100) * n.width;
        case `maxHeight`:
        case `minHeight`:
          return (parseFloat(t) / 100) * n.height;
      }
    if (t.endsWith(`vh`)) {
      if (!r) return Ga(e);
      switch (e) {
        case `maxWidth`:
        case `minWidth`:
          return (parseFloat(t) / 100) * r.width;
        case `maxHeight`:
        case `minHeight`:
          return (parseFloat(t) / 100) * r.height;
      }
    }
    return parseFloat(t);
  }
  return t;
}
function Ga(e) {
  switch (e) {
    case `minWidth`:
    case `minHeight`:
      return -1 / 0;
    case `maxWidth`:
    case `maxHeight`:
      return 1 / 0;
    default:
      Be(e, `unknown constraint key`);
  }
}
function Ka(e, t, n, r) {
  return (
    t.minHeight && (e = Math.max(Wa(`minHeight`, t.minHeight, n, r), e)),
    t.maxHeight && (e = Math.min(Wa(`maxHeight`, t.maxHeight, n, r), e)),
    e
  );
}
function qa(e, t, n, r) {
  return (
    t.minWidth && (e = Math.max(Wa(`minWidth`, t.minWidth, n, r), e)),
    t.maxWidth && (e = Math.min(Wa(`maxWidth`, t.maxWidth, n, r), e)),
    e
  );
}
function Ja(e, t, n, r, i) {
  let a = qa(K(e) ? e : rg, n, r, i),
    o = Ka(K(t) ? t : ig, n, r, i);
  return (
    K(n.aspectRatio) &&
      n.aspectRatio > 0 &&
      (K(n.left) && K(n.right)
        ? (o = a / n.aspectRatio)
        : (K(n.top) && K(n.bottom)) || n.widthType === 0
          ? (a = o * n.aspectRatio)
          : (o = a / n.aspectRatio)),
    { width: a, height: o }
  );
}
function Ya(e, t) {
  return !K(e) || !K(t) ? null : e + t;
}
function Xa(e) {
  return (
    typeof e.right == `string` ||
    typeof e.bottom == `string` ||
    (typeof e.left == `string` && (!e.center || e.center === `y`)) ||
    (typeof e.top == `string` && (!e.center || e.center === `x`))
  );
}
function Za(e) {
  return !e._constraints || Xa(e) ? !1 : e._constraints.enabled;
}
function Qa(e) {
  let { size: t } = e,
    { width: n, height: r } = e;
  return (
    K(t) && (n === void 0 && (n = t), r === void 0 && (r = t)),
    K(n) && K(r) ? { width: n, height: r } : null
  );
}
function $a(e) {
  let t = Qa(e);
  if (t === null) return null;
  let { left: n, top: r } = e;
  return K(n) && K(r) ? { x: n, y: r, ...t } : null;
}
function eo(e, t, n = !0) {
  if (e.positionFixed || e.positionAbsolute) return null;
  let r = t === 1 || t === 2;
  if (!Za(e) || r) return $a(e);
  let i = to(e),
    a = no(t),
    o = a ? { sizing: a, positioning: a, viewport: null } : null;
  return ng.toRect(i, o, null, n, null);
}
function to(e) {
  let { left: t, right: n, top: r, bottom: i, center: a, _constraints: o, size: s } = e,
    { width: c, height: l } = e;
  (c === void 0 && (c = s), l === void 0 && (l = s));
  let { aspectRatio: u, autoSize: d } = o,
    f = tg.quickfix({
      left: K(t),
      right: K(n),
      top: K(r),
      bottom: K(i),
      widthType: Ua(c),
      heightType: Ua(l),
      aspectRatio: u || null,
      fixedSize: d === !0,
    }),
    p = null,
    m = null,
    h = 0,
    g = 0;
  if (f.widthType !== 0 && typeof c == `string`) {
    let e = parseFloat(c);
    c.endsWith(`fr`) ? ((h = 3), (p = e)) : c === `auto` ? (h = 2) : ((h = 1), (p = e / 100));
  } else c !== void 0 && typeof c != `string` && (p = c);
  if (f.heightType !== 0 && typeof l == `string`) {
    let e = parseFloat(l);
    l.endsWith(`fr`)
      ? ((g = 3), (m = e))
      : l === `auto`
        ? (g = 2)
        : ((g = 1), (m = parseFloat(l) / 100));
  } else l !== void 0 && typeof l != `string` && (m = l);
  let _ = 0.5,
    v = 0.5;
  return (
    (a === !0 || a === `x`) && ((f.left = !1), typeof t == `string` && (_ = parseFloat(t) / 100)),
    (a === !0 || a === `y`) && ((f.top = !1), typeof r == `string` && (v = parseFloat(r) / 100)),
    {
      left: f.left ? t : null,
      right: f.right ? n : null,
      top: f.top ? r : null,
      bottom: f.bottom ? i : null,
      widthType: h,
      heightType: g,
      width: p,
      height: m,
      aspectRatio: f.aspectRatio || null,
      centerAnchorX: _,
      centerAnchorY: v,
      minHeight: e.minHeight,
      maxHeight: e.maxHeight,
      minWidth: e.minWidth,
      maxWidth: e.maxWidth,
    }
  );
}
function no(e) {
  return e === 0 || e === 1 || e === 2 ? null : e;
}
function ro() {
  return h.useContext(ag).parentSize;
}
function io(e) {
  return typeof e == `object`;
}
function ao(e) {
  return io(e) ? e.width : e;
}
function oo(e) {
  return io(e) ? e.height : e;
}
function so(e, t) {
  return /* @__PURE__ */ E(og, { parentSize: t, children: e });
}
function co(e) {
  return eo(e, ro(), !0);
}
function lo({ width: e, height: t }) {
  return e === `auto` || e === `min-content` || t === `auto` || t === `min-content`;
}
function uo(e) {
  if (e) {
    if (e.pixelHeight && e.pixelWidth) return { width: e.pixelWidth, height: e.pixelHeight };
    if (e.src === void 0) return { width: 1, height: 1 };
  }
}
function fo(e) {
  return e && e !== `search` && e !== `slot` && e !== `template` ? le[e] : le.div;
}
function po() {
  return !1;
}
function mo() {
  return Ve() ? G.preview : G.current();
}
function ho() {
  return (mg ??= import("./chunk.Cr27RyyP.-cfdHEMa.mjs").then((e) => {
    if (((hg = e.getCombinedCSSRules), hn())) for (let e of hg()) He(e, void 0);
    return e;
  }));
}
function go() {
  return hg ? hg() : (hn() && ho(), []);
}
function _o(e) {
  return dg(e, go, `framer-lib-combinedCSSRules`);
}
function vo(e, t, n) {
  ((e[`data-framer-layout-hint-center-x`] = t === !0 || t === `x` || void 0),
    (e[`data-framer-layout-hint-center-y`] = t === !0 || t === `y` || void 0),
    (e[`data-framer-layout-hint-x`] = n?.x),
    (e[`data-framer-layout-hint-y`] = n?.y));
}
function yo(e, t) {
  let n = {};
  return (
    G.current() === G.canvas &&
      vo(n, gg ? e : void 0, {
        x: typeof t?.x == `number` ? t.x : void 0,
        y: typeof t?.y == `number` ? t.y : void 0,
      }),
    n
  );
}
function bo(e) {
  return e.replace(/^id_/u, ``).replace(/\\/gu, ``);
}
function xo(e, t) {
  if (!t && ((t = e.children), !t)) return { props: e, children: t };
  let { _forwardedOverrides: n } = e;
  return (
    n &&
      (t = h.Children.map(t, (e) =>
        h.isValidElement(e) ? h.cloneElement(e, { _forwardedOverrides: n }) : e
      )),
    { props: e, children: t }
  );
}
function So(e) {
  return (t, n) =>
    e === !0
      ? `translate(-50%, -50%) ${n}`
      : e === `x`
        ? `translateX(-50%) ${n}`
        : e === `y`
          ? `translateY(-50%) ${n}`
          : n || `none`;
}
function Co(e, { specificLayoutId: n, postfix: r } = {}) {
  let { name: i, layoutIdKey: a, duplicatedFrom: o, __fromCodeComponentNode: s = !1, drag: c } = e,
    { getLayoutId: l, enabled: u } = C(Fh);
  return t(() => {
    if (!u) return e.layoutId;
    let t = n || e.layoutId;
    if (!t && (c || !a || s)) return;
    let d = t || l({ id: a, name: i, duplicatedFrom: o });
    if (d) return r ? `${d}-${r}` : d;
  }, [u]);
}
function wo() {
  let [e, t] = h.useState(0);
  return h.useCallback(() => t((e) => e + 1), []);
}
function To(e) {
  return [
    ...(e.firstElementChild &&
    e.firstElementChild.hasAttribute(`data-framer-size-compatibility-wrapper`)
      ? e.firstElementChild.children
      : e.children),
  ]
    .filter(Eo)
    .map(Do);
}
function Eo(e) {
  return e instanceof HTMLBaseElement ||
    e instanceof HTMLHeadElement ||
    e instanceof HTMLLinkElement ||
    e instanceof HTMLMetaElement ||
    e instanceof HTMLScriptElement ||
    e instanceof HTMLStyleElement ||
    e instanceof HTMLTitleElement
    ? !1
    : e instanceof HTMLElement || e instanceof SVGElement;
}
function Do(e) {
  if (!(e instanceof HTMLElement) || e.children.length === 0 || e.style.display !== `contents`)
    return e;
  let t = [...e.children].find(Eo);
  return t ? Do(t) : e;
}
function Oo(e, t, n = () => [], r = {}) {
  let { id: i, visible: a, _needsMeasure: o } = e,
    { skipHook: s = !1 } = r,
    c = C(_g),
    l = G.current() === G.canvas;
  Bm(() => {
    !l ||
      c ||
      s ||
      (t.current && i && a && o && Z.queueMeasureRequest(bo(i), t.current, n(t.current)));
  });
}
function ko(e) {
  let t = e.closest(`[data-framer-component-container]`);
  t && Z.queueMeasureRequest(bo(t.id), t, To(t));
}
function Ao(e) {
  e.willChange = `transform`;
  let t = G.current() === G.canvas;
  bg && t && (e.translateZ = vg);
}
function jo(e) {
  ((e.willChange = `transform`), Mo(e, !0));
}
function Mo(e, t) {
  let n = G.current() === G.canvas;
  if (!bg || !n) return;
  let r = (B(e.transform) && e.transform) || ``;
  t ? r.includes(yg) || (e.transform = r + yg) : (e.transform = r.replace(yg, ``));
}
function No(e, t, n, r = !0) {
  if (!e) return;
  let i = Vh(e.style),
    a = n || i[t],
    o = () => {
      Po(a) && (i[t] = a);
    };
  ((i[t] = null), r ? Promise.resolve().then(o) : setTimeout(o, 0));
}
function Po(e) {
  return B(e) || V(e) || Ie(e);
}
function Fo(e, t) {
  if (e.size < t) return;
  let n = Math.round(Math.random());
  for (let t of e.keys()) (++n & 1) != 1 && e.delete(t);
}
function Io(e, t, n, r) {
  let i = t.get(n);
  if (i) return i;
  Fo(t, e);
  let a = r(n);
  return (t.set(n, a), a);
}
function Lo(e, t) {
  let n = [e, t];
  return wg.test(e) ? e : Io(1e3, Tg, n, () => Cg.multiplyAlpha(e, t));
}
function Ro(e, t = 1) {
  let n;
  return (
    (n =
      `stops` in e
        ? e.stops
        : [
            { value: e.start, position: 0 },
            { value: e.end, position: 1 },
          ]),
    t === 1 ? n : n.map((e) => ({ ...e, value: Lo(e.value, t) }))
  );
}
function zo(e, t) {
  let n = 0;
  return (
    Ro(e, t).forEach((e) => {
      n ^= Sg(e.value) ^ e.position;
    }),
    n
  );
}
function Bo(e) {
  return Eg.every((t) => t in e);
}
function Vo(e) {
  return Dg.every((t) => t in e);
}
function Ho({ background: e, backgroundColor: t }, n) {
  t
    ? typeof t == `string` || wh(t)
      ? (n.backgroundColor = t)
      : X.isColorObject(e) && (n.backgroundColor = e.initialValue || X.toRgbString(e))
    : e &&
      ((e = Y.get(e, null)),
      typeof e == `string` || wh(e)
        ? (n.background = e)
        : kg.isLinearGradient(e)
          ? (n.background = kg.toCSS(e))
          : jg.isRadialGradient(e)
            ? (n.background = jg.toCSS(e))
            : X.isColorObject(e) && (n.backgroundColor = e.initialValue || X.toRgbString(e)));
}
function q(e, t, n, r) {
  (r === void 0 && (r = t), e[t] !== void 0 && (n[r] = e[t]));
}
function Uo(e) {
  return e ? e.left !== void 0 && e.right !== void 0 : !1;
}
function Wo(e) {
  return e ? e.top !== void 0 && e.bottom !== void 0 : !1;
}
function Go(e) {
  if (!e) return {};
  let t = {};
  (e.preserve3d === !0
    ? (t.transformStyle = `preserve-3d`)
    : e.preserve3d === !1 && (t.transformStyle = `flat`),
    e.backfaceVisible === !0
      ? (t.backfaceVisibility = `visible`)
      : e.backfaceVisible === !1 && (t.backfaceVisibility = `hidden`),
    t.backfaceVisibility && (t.WebkitBackfaceVisibility = t.backfaceVisibility),
    e.perspective !== void 0 && (t.perspective = t.WebkitPerspective = e.perspective),
    e.__fromCanvasComponent ||
      (e.center === !0
        ? ((t.left = `50%`), (t.top = `50%`))
        : e.center === `x`
          ? (t.left = `50%`)
          : e.center === `y` && (t.top = `50%`)));
  let { cornerShape: n } = e;
  return (
    I(n)
      ? (t.cornerShape = P(() => `superellipse(${n.get()})`))
      : n !== void 0 && (t.cornerShape = `superellipse(${n})`),
    q(e, `size`, t),
    q(e, `width`, t),
    q(e, `height`, t),
    q(e, `minWidth`, t),
    q(e, `minHeight`, t),
    q(e, `top`, t),
    q(e, `right`, t),
    q(e, `bottom`, t),
    q(e, `left`, t),
    q(e, `position`, t),
    q(e, `overflow`, t),
    q(e, `opacity`, t),
    e._border?.borderWidth || q(e, `border`, t),
    q(e, `borderRadius`, t),
    q(e, `radius`, t, `borderRadius`),
    q(e, `color`, t),
    q(e, `shadow`, t, `boxShadow`),
    q(e, `x`, t),
    q(e, `y`, t),
    q(e, `z`, t),
    q(e, `rotate`, t),
    q(e, `rotateX`, t),
    q(e, `rotateY`, t),
    q(e, `rotateZ`, t),
    q(e, `scale`, t),
    q(e, `scaleX`, t),
    q(e, `scaleY`, t),
    q(e, `skew`, t),
    q(e, `skewX`, t),
    q(e, `skewY`, t),
    q(e, `originX`, t),
    q(e, `originY`, t),
    q(e, `originZ`, t),
    Ho(e, t),
    t
  );
}
function Ko(e) {
  for (let t in e)
    if (
      t === `drag` ||
      t.startsWith(`while`) ||
      (typeof Vh(e)[t] == `function` && t.startsWith(`on`) && !t.includes(`Animation`))
    )
      return !0;
  return !1;
}
function qo(e) {
  if (e.drag) return `grab`;
  for (let t in e) if (Ng.has(t)) return `pointer`;
}
function Jo(e) {
  return Yo(e) ? !0 : e.style ? !!Yo(e.style) : !1;
}
function Yo(e) {
  return Pg in e && (e[Pg] === `scroll` || e[Pg] === `auto`);
}
function Xo(e) {
  let {
      left: t,
      top: n,
      bottom: r,
      right: i,
      width: a,
      height: o,
      center: s,
      _constraints: c,
      size: l,
      widthType: u,
      heightType: d,
      positionFixed: f,
      positionAbsolute: p,
    } = e,
    m = De(e.minWidth),
    h = De(e.minHeight),
    g = De(e.maxWidth),
    _ = De(e.maxHeight);
  return {
    top: De(n),
    left: De(t),
    bottom: De(r),
    right: De(i),
    width: De(a),
    height: De(o),
    size: De(l),
    center: s,
    _constraints: c,
    widthType: u,
    heightType: d,
    positionFixed: f,
    positionAbsolute: p,
    minWidth: m,
    minHeight: h,
    maxWidth: g,
    maxHeight: _,
  };
}
function Zo(e) {
  let t = C(_g),
    { style: n, _initialStyle: r, __fromCanvasComponent: i, size: a } = e,
    o = Xo(e),
    s = co(o),
    c = {
      display: `block`,
      flex: n?.flex ?? `0 0 auto`,
      userSelect: G.current() === G.preview ? void 0 : `none`,
    };
  e.__fromCanvasComponent ||
    (c.backgroundColor = e.background === void 0 ? `rgba(0, 170, 255, 0.3)` : void 0);
  let l = !Ko(e) && !e.__fromCanvasComponent && !Jo(e),
    u = !e.style || !(`pointerEvents` in e.style);
  l && u && (c.pointerEvents = `none`);
  let d = h.Children.count(e.children) > 0 &&
      h.Children.toArray(e.children).every((e) => typeof e == `string` || typeof e == `number`) && {
        display: `flex`,
        alignItems: `center`,
        justifyContent: `center`,
        textAlign: `center`,
      },
    f = Go(e);
  (a === void 0 && !i && (Uo(f) || (c.width = Fg.width), Wo(f) || (c.height = Fg.height)),
    o.minWidth !== void 0 && (c.minWidth = o.minWidth),
    o.minHeight !== void 0 && (c.minHeight = o.minHeight));
  let p = {};
  (Za(o) &&
    s &&
    !lo(e) &&
    (p = { left: s.x, top: s.y, width: s.width, height: s.height, right: void 0, bottom: void 0 }),
    Object.assign(c, d, r, f, p, n),
    Object.assign(c, {
      overflowX: c.overflowX ?? c.overflow,
      overflowY: c.overflowY ?? c.overflow,
      overflow: void 0,
    }),
    xg.applyWillChange(e, c, !0));
  let m = c;
  c.transform || (m = { x: 0, y: 0, ...c });
  let g = Sa();
  return (
    e.positionSticky
      ? (!g || Z.isOnPageCanvas || t) &&
        ((m.position = `sticky`),
        (m.willChange = `transform`),
        (m.top = e.positionStickyTop),
        (m.right = e.positionStickyRight),
        (m.bottom = e.positionStickyBottom),
        (m.left = e.positionStickyLeft))
      : g &&
        (e.positionFixed
          ? (m.position = Z.isOnPageCanvas ? `fixed` : `absolute`)
          : e.positionAbsolute && (m.position = `absolute`)),
    `rotate` in m && m.rotate === void 0 && delete m.rotate,
    [m, s]
  );
}
function Qo(e) {
  let t = {};
  for (let n in e)
    (Oe(n) || Uh(n)) && !Ig.has(n)
      ? (t[n] = Vh(e)[n])
      : (n === `positionTransition` || n === `layoutTransition`) &&
        ((t.layout = !0),
        typeof Vh(e)[n] != `boolean` && !e.transition && (t.transition = Vh(e)[n]));
  return t;
}
function $o(e) {
  return `data-framer-name` in e;
}
function es(e, t, n, r) {
  if (r) return n ? { width: n.width, height: n.height } : 1;
  let { _usesDOMRect: i } = e,
    { widthType: a = 0, heightType: o = 0, width: s, height: c } = t;
  return n && !i
    ? n
    : a === 0 && o === 0 && typeof s == `number` && typeof c == `number`
      ? { width: s, height: c }
      : i || e.positionFixed || e.positionAbsolute
        ? 2
        : 0;
}
function ts(e) {
  return /* @__PURE__ */ E(le.div, { layoutId: zg, style: Hg, children: e.children });
}
function ns(e, t) {
  je(e) ? e(t) : rs(e) && (e.current = t);
}
function rs(e) {
  return H(e) && `current` in e;
}
function is() {
  let e = ya(() => /* @__PURE__ */ new Set()),
    t = ya(() => /* @__PURE__ */ new Map());
  return ya(() => (n, r) => ({
    get current() {
      return n.current;
    },
    set current(i) {
      i !== n.current &&
        ((n.current = i),
        r && r(i),
        t.forEach((e, t) => {
          e ? e() : t(null);
        }),
        i === null
          ? (t.clear(), e.clear())
          : e.forEach((e) => {
              let n = e(i);
              t.set(e, n);
            }));
    },
    observe(r) {
      e.add(r);
      let i = n.current;
      if (i) {
        let e = r(i);
        t.set(r, e);
      }
    },
    unobserve(n) {
      if (!n || (e.delete(n), !t.has(n))) return;
      let r = t.get(n);
      (r ? r() : n(null), t.delete(n));
    },
  }));
}
function as(e) {
  let t = N(null),
    n = is();
  return ya(() => (rs(e) ? n(e) : je(e) ? n(t, e) : n(t)));
}
function os(e, t, n) {
  let r = N(),
    i = N();
  (Mr(
    () => {
      i.current !== void 0 && (i.current = !0);
    },
    n ?? [{}]
  ),
    e &&
      i.current !== !1 &&
      ((i.current = !1), e.unobserve(r.current), e.observe(t), (r.current = t)));
}
function ss(e, t, n, r, i, a, o) {
  let s = e.get(t);
  return (
    (!s || s.root !== r?.current) &&
      ((s = new Ug({ root: r?.current, rootMargin: a, threshold: o })), e.set(t, s)),
    s.observeElementWithCallback(n, i),
    () => {
      s.unobserve(n);
    }
  );
}
function cs() {
  return C(Jg);
}
function ls() {
  return /* @__PURE__ */ new Map();
}
function us() {
  return ya(ls);
}
function ds(e, t = []) {
  let { register: n, deregister: r } = C(Yg);
  A(() => {
    if (e) return (n(e), () => r(e));
  }, [n, r, ...t]);
}
function fs(e, t) {
  return !(
    t.isCurrent === void 0 ||
    e.isCurrent !== t.isCurrent ||
    e.isPrevious !== t.isPrevious ||
    (t.isCurrent && e.isOverlayed !== t.isOverlayed)
  );
}
function ps(e, t, n) {
  let r = { ...e };
  return (
    t &&
      (K(t.originX) && (r.originX = t.originX),
      K(t.originY) && (r.originY = t.originY),
      K(t.originZ) && (r.originZ = t.originZ)),
    n &&
      (K(n.originX) && (r.originX = n.originX),
      K(n.originY) && (r.originY = n.originY),
      K(n.originZ) && (r.originZ = n.originZ)),
    r
  );
}
function ms(e) {
  if (!e || !(`rotateX` in e || `rotateY` in e || `z` in e)) return !1;
  let t = e.rotateX !== 0 || e.rotateY !== 0 || e.z !== 0,
    n =
      e?.transition?.rotateX.from !== 0 ||
      e?.transition?.rotateY.from !== 0 ||
      e?.transition?.z.from !== 0;
  return t || n;
}
function hs(e) {
  switch (e?.appearsFrom ? e.appearsFrom : `right`) {
    case `right`:
      return $.PushLeft;
    case `left`:
      return $.PushRight;
    case `bottom`:
      return $.PushUp;
    case `top`:
      return $.PushDown;
  }
}
function gs(e) {
  switch (e?.appearsFrom ? e.appearsFrom : `bottom`) {
    case `right`:
      return $.OverlayLeft;
    case `left`:
      return $.OverlayRight;
    case `bottom`:
      return $.OverlayUp;
    case `top`:
      return $.OverlayDown;
  }
}
function _s(e) {
  switch (e?.appearsFrom ? e.appearsFrom : `bottom`) {
    case `right`:
      return $.FlipLeft;
    case `left`:
      return $.FlipRight;
    case `bottom`:
      return $.FlipUp;
    case `top`:
      return $.FlipDown;
  }
}
function vs(e, t) {
  switch (t.type) {
    case `addOverlay`:
      return bs(e, t.transition, t.component);
    case `removeOverlay`:
      return xs(e);
    case `add`:
      return Ss(e, t.key, t.transition, t.component);
    case `remove`:
      return Ts(e);
    case `update`:
      return ys(e, t.key, t.component);
    case `back`:
      return Cs(e);
    case `forward`:
      return ws(e);
    default:
      return;
  }
}
function ys(e, t, n) {
  return { ...e, containers: { ...e.containers, [t]: n } };
}
function bs(e, t, n) {
  let r = e.overlayStack[e.currentOverlay];
  if (r && r.component === n) return;
  let i = e.overlayItemId + 1,
    a = [...e.overlayStack, { key: `stack-${i}`, component: n, transition: t }];
  return {
    ...e,
    overlayStack: a,
    overlayItemId: i,
    currentOverlay: Math.max(0, Math.min(e.currentOverlay + 1, a.length - 1)),
    previousOverlay: e.currentOverlay,
  };
}
function xs(e) {
  return { ...e, overlayStack: [], currentOverlay: -1, previousOverlay: e.currentOverlay };
}
function Ss(e, t, n, r) {
  (e.containers[t] || (e.containers[t] = r),
    (e.history = e.history.slice(0, e.current + 1)),
    (e.visualIndex = Math.max(e.history.length, 0)));
  let i = e.history[e.history.length - 1],
    a = i?.key === t;
  if (((e.overlayStack = []), a && e.currentOverlay > -1))
    return { ...e, currentOverlay: -1, previousOverlay: e.currentOverlay };
  if (a) return;
  let o = e.containerVisualIndex[t],
    s = e.containerIsRemoved[t],
    c = i?.key && n.withMagicMotion ? As(t, o, s, e.history) : !0;
  e.history.push({
    key: t,
    transition: n,
    visualIndex: c ? Math.max(e.visualIndex, 0) : e.containerVisualIndex[t],
  });
  let l = e.current + 1,
    u = e.current;
  for (let t in e.containerIndex)
    e.containerIndex[t] === l && (e.containerIndex[t] = Os(t, e.history));
  e.containerIndex[t] = l;
  let { containerVisualIndex: d, containerIsRemoved: f } = Es(e, t, c),
    p = ks(l, u, e.history, e.containerIndex, e.transitionForContainer);
  return {
    ...e,
    current: l,
    previous: u,
    containerVisualIndex: d,
    containerIsRemoved: f,
    transitionForContainer: p,
    previousTransition: null,
    currentOverlay: -1,
    historyItemId: e.historyItemId + 1,
    previousOverlay: e.currentOverlay,
  };
}
function Cs(e) {
  let t = { ...e.containers },
    n = Ts(e);
  if (n) return ((n.containers = t), n);
}
function ws(e) {
  let t = e.history[e.current + 1];
  if (!t) return;
  let { key: n, transition: r, component: i } = t,
    a = [...e.history],
    o = Ss(e, n, r, i);
  if (o) return ((o.history = a), o);
}
function Ts(e) {
  let t = e.history.slice(0, e.current + 1);
  if (t.length === 1) return;
  let n = t.pop();
  if (!n) return;
  let r = t[t.length - 1];
  (U(r, `The navigation history must have at least one component`),
    (e.containerIndex[r.key] = t.length - 1),
    t.every((e) => e.key !== n.key) && delete e.containers[n.key]);
  let i = e.current - 1,
    a = e.current,
    {
      containerIsRemoved: o,
      containerVisualIndex: s,
      previousTransition: c,
      visualIndex: l,
    } = Ds(e, r, n),
    u = ks(i, a, e.history, e.containerIndex, e.transitionForContainer);
  return {
    ...e,
    current: i,
    previous: a,
    containerIsRemoved: o,
    containerVisualIndex: s,
    previousTransition: c,
    visualIndex: l,
    transitionForContainer: u,
  };
}
function Es(e, t, n) {
  let r = {
    containerVisualIndex: { ...e.containerVisualIndex },
    containerIsRemoved: { ...e.containerIsRemoved },
  };
  if (n) ((r.containerVisualIndex[t] = e.history.length - 1), (r.containerIsRemoved[t] = !1));
  else {
    let n = e.containerVisualIndex[t];
    for (let [t, i] of Object.entries(e.containerVisualIndex))
      n !== void 0 && i > n && (r.containerIsRemoved[t] = !0);
  }
  return r;
}
function Ds(e, t, n) {
  let r = [t.key, n.key],
    i = e.history[e.history.length - 2],
    a = e.previousTransition === null ? null : { ...e.previousTransition },
    o = {
      containerIsRemoved: { ...e.containerIsRemoved },
      containerVisualIndex: { ...e.containerVisualIndex },
      previousTransition: a,
      visualIndex: e.visualIndex,
    };
  i && r.push(i.key);
  let s = e.containerVisualIndex[t.key],
    c = e.containerVisualIndex[n.key],
    l =
      (s !== void 0 && c !== void 0 && s <= c) ||
      (t.visualIndex !== void 0 && t.visualIndex < e.history.length - 1),
    u = t.visualIndex;
  return (
    l
      ? ((o.containerIsRemoved[n.key] = !0),
        (o.containerVisualIndex[t.key] = u === void 0 ? e.history.length - 1 : u))
      : ((o.visualIndex = e.visualIndex + 1), (o.containerVisualIndex[t.key] = e.visualIndex + 1)),
    n.transition.withMagicMotion && (o.previousTransition = n.transition || null),
    (e.containerIsRemoved[t.key] = !1),
    o
  );
}
function Os(e, t) {
  for (let n = t.length; n > t.length; n--) if (t[n]?.key === e) return n;
  return -1;
}
function ks(e, t, n, r, i) {
  let a = { ...i };
  for (let [i, o] of Object.entries(r)) {
    let r = js(o, { current: e, previous: t, history: n });
    r && (a[i] = r);
  }
  return a;
}
function As(e, t, n, r) {
  return n || t === void 0
    ? !0
    : t === 0
      ? !1
      : r.slice(t, r.length).some((t) => t.key === e)
        ? !0
        : !r.slice(0, t - 1).some((t) => t.key === e);
}
function js(e, t) {
  let { current: n, previous: r, history: i } = t;
  if (e === n || e === r) {
    if (e === n && n > r) {
      let t = i[e];
      return Ms(`enter`, t?.transition.enter, t?.transition.animation);
    }
    if (e === r && n > r) {
      let t = i[e + 1];
      return Ms(`exit`, t?.transition.exit, t?.transition.animation);
    }
    if (e === n && n < r) {
      let t = i[e + 1];
      return Ms(`enter`, t?.transition.exit, t?.transition.animation);
    }
    if (e === r && n < r) {
      let t = i[e];
      return Ms(`exit`, t?.transition.enter, t?.transition.animation);
    }
  }
}
function Ms(e, t, n) {
  let r = {},
    i = {};
  return (
    n_.forEach((e) => {
      ((r[e] = Qg[e]), (i[e] = { ...n, from: Qg[e] }));
    }),
    t &&
      wp(t).forEach((a) => {
        if (t[a] === void 0) return;
        let o = t[a],
          s = typeof t[a] == `string` ? `${Qg[a]}%` : Qg[a];
        ((r[a] = e === `enter` ? s : o),
          (i[a] = { ...n, from: e === `enter` ? o : s, velocity: 0 }));
      }),
    { ...r, transition: { ...i } }
  );
}
function Ns(e) {
  let t, n;
  return (
    e.current === -1 ? (n = e.history[e.previous]) : (t = e.history[e.current]),
    { currentOverlayItem: t, previousOverlayItem: n }
  );
}
function Ps({ currentOverlayItem: e }) {
  return e?.transition?.exit;
}
function Fs({ currentOverlayItem: e, previousOverlayItem: t }) {
  return e?.transition?.animation
    ? e.transition.animation
    : t?.transition?.animation
      ? t.transition.animation
      : o_;
}
function Is({ currentOverlayItem: e, previousOverlayItem: t }) {
  return e ? e.transition.backfaceVisible : t?.transition?.backfaceVisible;
}
function Ls(e) {
  if (e.backdropColor) return e.backdropColor;
  if (e.overCurrentContext) return `rgba(4,4,15,.4)`;
}
function Rs(e, t) {
  let { current: n, history: r } = t;
  if (e === n) {
    let t = r[e];
    return !t?.transition || t.transition.backfaceVisible;
  }
  if (e < n) {
    let t = r[e + 1];
    return !t?.transition || t.transition.backfaceVisible;
  }
  {
    let t = r[e];
    return !t?.transition || t.transition.backfaceVisible;
  }
}
function zs(e, t) {
  let n = t.history[e];
  if (n) return n.transition.enter;
}
function Bs(e, t) {
  let { current: n, previous: r, history: i } = t;
  return (e === r && n > r) || (e === n && n < r)
    ? i[e + 1]?.transition?.backfaceVisible
    : i[e]?.transition?.backfaceVisible;
}
function Vs(e, t) {
  let { current: n, history: r } = t;
  if (e !== n) {
    if (e < n) {
      let t = r[e + 1];
      if (t?.transition) return t.transition.exit;
    } else {
      let t = r[e];
      if (t?.transition) return t.transition.enter;
    }
  }
}
function Hs(e, t) {
  let { current: n, previous: r, history: i } = t,
    a = r > n ? r : n;
  if (e < a) {
    let t = i[e + 1];
    if (t?.transition?.animation) return t.transition.animation;
  } else if (e !== a) {
    let t = i[e];
    if (t?.transition?.animation) return t.transition.animation;
  } else {
    let t = i[e];
    if (t?.transition.animation) return t.transition.animation;
  }
  return o_;
}
function Us(e, t, n) {
  let { current: r, previous: i, history: a } = t;
  return !!((n && a.length > 1) || (e !== i && e !== r) || r === i);
}
function Ws(e, t) {
  let { current: n, previous: r } = t;
  return e > n && e > r ? !1 : e === n;
}
function Gs(e) {
  return h.Children.map(e.component, (t) => {
    if (!Ba(t) || !za(t) || !t.props) return t;
    let n = { style: t.props.style ?? {} },
      r = e?.transition?.position,
      i = !r || (r.left !== void 0 && r.right !== void 0),
      a = !r || (r.top !== void 0 && r.bottom !== void 0),
      o = `style` in t.props ? H(t.props.style) : !0;
    return (
      i && (`width` in t.props && (n.width = `100%`), o && (n.style.width = `100%`)),
      a && (`height` in t.props && (n.height = `100%`), o && (n.style.height = `100%`)),
      h.cloneElement(t, n)
    );
  });
}
function Ks(e, t) {
  if (e.goBackOnTapOutside !== !1) return t;
}
function qs(e, t) {
  let n = F(),
    r = _e();
  return /* @__PURE__ */ E(a_, {
    ref: (e) => {
      t && (typeof t == `function` ? t(e) : (t.current = e));
    },
    ...e,
    resetProjection: n,
    skipLayoutAnimation: r,
    children: e.children,
  });
}
/** @license React v16.13.1
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
function Js(e) {
  return H(e) && l_ in e;
}
function Ys(e) {
  return H(e) || je(e);
}
function Xs(e) {
  return !!e && u_ in e && e[u_] === !0;
}
function Zs(e) {
  try {
    switch (e.type) {
      case `string`:
      case `collectionreference`:
      case `color`:
      case `date`:
      case `link`:
      case `boxshadow`:
      case `padding`:
      case `borderradius`:
      case `gap`:
      case `dimension`:
        return B(e.defaultValue) ? e.defaultValue : void 0;
      case `sharedtype`: {
        if (!(`definition` in e) || !Js(e.definition)) return;
        let { definition: t } = e;
        switch (t.kind) {
          case `enum`:
            return B(e.defaultValue) && t.options.includes(e.defaultValue)
              ? e.defaultValue
              : void 0;
          default:
            t.kind;
            return;
        }
      }
      case `boolean`:
        return Me(e.defaultValue) ? e.defaultValue : void 0;
      case `enum`:
        return Fe(e.defaultValue)
          ? void 0
          : e.options.includes(e.defaultValue)
            ? e.defaultValue
            : void 0;
      case `fusednumber`:
      case `number`:
        return V(e.defaultValue) ? e.defaultValue : void 0;
      case `transition`:
        return H(e.defaultValue) ? e.defaultValue : void 0;
      case `border`:
        return H(e.defaultValue) ? e.defaultValue : void 0;
      case `font`:
      case `location`:
        return H(e.defaultValue) ? e.defaultValue : void 0;
      case `linkrelvalues`:
        return Ne(e.defaultValue) ? e.defaultValue : void 0;
      case `multicollectionreference`:
        return Ne(e.defaultValue) ? e.defaultValue : void 0;
      case `object`: {
        let t = H(e.defaultValue) ? e.defaultValue : {};
        return (H(e.controls) && Qs(t, e.controls), t);
      }
      case `array`:
        return Ne(e.defaultValue) ? e.defaultValue : void 0;
      case `motionvalue`:
      case `file`:
      case `image`:
      case `richtext`:
      case `pagescope`:
      case `eventhandler`:
      case `changehandler`:
      case `segmentedenum`:
      case `responsiveimage`:
      case `componentinstance`:
      case `slot`:
      case `ref`:
      case `scrollsectionref`:
      case `customcursor`:
      case `cursor`:
      case `trackingid`:
      case `vectorsetitem`:
        return;
      default:
        return;
    }
  } catch {
    return;
  }
}
function Qs(e, t) {
  for (let n in t) {
    let r = t[n];
    if (!r) continue;
    let i = e[n];
    if (!Fe(i) || Xs(r)) continue;
    let a = Zs(r);
    Fe(a) || (e[n] = a);
  }
}
function $s(e) {
  if (H(e.defaultProps)) return e.defaultProps;
  let t = {};
  return ((e.defaultProps = t), t);
}
function ec(e, t) {
  Ys(e) && Qs($s(e), t);
}
function tc(e, t) {
  Object.assign(e, { [d_]: t });
}
function nc(e, t, n) {
  (Object.assign(e, { propertyControls: t }), rc(t), ec(e, t), n !== void 0 && tc(e, n));
}
function rc(e) {
  for (let t of Object.values(e))
    t?.type === `sharedtype` &&
      `definition` in t &&
      Js(t.definition) &&
      Object.isExtensible(t) &&
      Object.defineProperty(t, "options", { value: t.definition.options, configurable: !0 });
}
function ic(e) {
  return __ in e;
}
function ac(e, t) {
  if (!ic(e)) return;
  let n = Y.getNumber(e.opacity);
  n !== 1 && (t.opacity = n);
}
function oc(e) {
  let t = [];
  if (e && e.length) {
    let n = e.map((e) => `drop-shadow(${e.x}px ${e.y}px ${e.blur}px ${e.color})`);
    t.push(...n);
  }
  return t;
}
function sc(e) {
  return e.map((e) => `${e.x}px ${e.y}px ${e.blur}px ${e.color}`).join(`, `);
}
function cc(e, t) {
  e.shadows && e.shadows.length !== 0 && (t.textShadow = sc(e.shadows));
}
function lc(e, t) {
  let n = [];
  (K(e.brightness) && n.push(`brightness(${e.brightness / 100})`),
    K(e.contrast) && n.push(`contrast(${e.contrast / 100})`),
    K(e.grayscale) && n.push(`grayscale(${e.grayscale / 100})`),
    K(e.hueRotate) && n.push(`hue-rotate(${e.hueRotate}deg)`),
    K(e.invert) && n.push(`invert(${e.invert / 100})`),
    K(e.saturate) && n.push(`saturate(${e.saturate / 100})`),
    K(e.sepia) && n.push(`sepia(${e.sepia / 100})`),
    K(e.blur) && n.push(`blur(${e.blur}px)`),
    e.dropShadows && n.push(...oc(e.dropShadows)),
    n.length !== 0 && (t.filter = t.WebkitFilter = n.join(` `)));
}
function uc(e, t) {
  K(e.backgroundBlur) &&
    (t.backdropFilter = t.WebkitBackdropFilter = `blur(${e.backgroundBlur}px)`);
}
function dc(e, t) {
  (uc(e, t), lc(e, t));
}
function fc(e, t) {
  let n,
    r = (...r) => {
      (W.clearTimeout(n), (n = W.setTimeout(e, t, ...r)));
    };
  return (
    (r.cancel = () => {
      W.clearTimeout(n);
    }),
    r
  );
}
function pc(...e) {
  return e.filter(Boolean).join(` `);
}
function mc(e, t, n) {
  let r = j.map(e, (e) => (T(e) ? u(e, t) : e));
  return n ? r : /* @__PURE__ */ E(g, { children: r });
}
function hc(e) {
  let t = ya(() => gc(e));
  return (t.useSetup(e), t.cloneAsElement);
}
function gc(e) {
  let t = { forwardedRef: e, childRef: null, ref: null };
  t.ref = _c(t);
  let n = (e, n) => {
      if (!t.forwardedRef && t.forwardedRef === e) {
        t.ref = n;
        return;
      }
      let r = !1;
      (t.childRef !== n && ((t.childRef = n), (r = !0)),
        t.forwardedRef !== e && ((t.forwardedRef = e), (r = !0)),
        r && (t.ref = _c(t)));
    },
    r = !1;
  function i(i, a) {
    if (r)
      throw ReferenceError(
        `useCloneChildrenWithPropsAndRef: You should not call cloneChildrenWithPropsAndRef more than once during the render cycle.`
      );
    return (
      (r = !0),
      j.count(i) > 1 && e && ((t.forwardedRef = void 0), (t.ref = t.childRef)),
      j.map(i, (e) => {
        if (T(e)) {
          let r = `ref` in e ? e.ref : void 0;
          n(t.forwardedRef, r);
          let i = je(a) ? a(e.props) : a;
          return u(e, t.ref === r ? i : { ...i, ref: t.ref });
        }
        return e;
      })
    );
  }
  let a = function (e, t) {
    return /* @__PURE__ */ E(g, { children: i(e, t) });
  };
  return (
    (a.cloneAsArray = i),
    {
      useSetup: (e) => {
        ((r = !1), n(e, t.childRef));
      },
      cloneAsElement: a,
    }
  );
}
function _c(e) {
  if (!e.forwardedRef) return e.childRef;
  let { forwardedRef: t, childRef: n } = e;
  return (e) => {
    (ns(n, e), ns(t, e));
  };
}
function vc(e, t, n, r, i, a, o, s) {
  let c = h.Children.toArray(t),
    l = c[0];
  if (c.length !== 1 || !h.isValidElement(l))
    return (
      console.warn(`PropertyOverrides: expected exactly one React element for a child`, t),
      o(t, n)
    );
  let u = [],
    d = [];
  for (let [t] of Object.entries(r)) {
    if (t === i) continue;
    let n = e[t];
    if (!n || !Sc(l.props, n)) {
      d.push(t);
      continue;
    }
    let r = xc([t], a);
    r.length && u.push({ variants: r, propOverrides: n });
  }
  if (u.length === 0) return o(l, n);
  let f = xc([i, ...d], a);
  f.length && u.unshift({ variants: f });
  let p = [];
  for (let { variants: e, propOverrides: t } of u) {
    if (s && !e.includes(s)) continue;
    let c = s ? `active-branch` : e.join(`+`),
      d = /* @__PURE__ */ E(
        C_.Provider,
        {
          value: { primaryVariantId: i, variants: new Set(e) },
          children: o(l, t ? { ...n, ...t } : n),
        },
        c
      ),
      f = bc(e, a, r);
    (f.length
      ? (U(u.length > 1, `Must branch out when there are hiddenClassNames`),
        (d = /* @__PURE__ */ E(
          `div`,
          { className: `${w_} ${f.join(` `)}`, suppressHydrationWarning: !0, children: d },
          c
        )))
      : U(u.length === 1, `Cannot branch out when hiddenClassNames is empty`),
      p.push(d));
  }
  return (
    U(!s || p.length === 1, `Must render exactly one branch when activeVariantId is given`),
    s ? p : [...p, /* @__PURE__ */ E(`div`, { className: T_ }, `property-overrides-separator`)]
  );
}
function yc(e) {
  return e.split(`-`)[2];
}
function bc(e, t, n) {
  let r = [];
  for (let [i, a] of Object.entries(n)) {
    let n = t && !t.has(i);
    e.includes(i) || n || r.push(`hidden-${yc(a)}`);
  }
  return r;
}
function xc(e, t) {
  return t ? e.filter((e) => t.has(e)) : e;
}
function Sc(e, t) {
  for (let n of Object.keys(t)) if (!Ot(e[n], t[n], !0)) return !0;
  return !1;
}
function Cc(e, t, n) {
  return !n || !e ? t : { ...t, ...n[e] };
}
function wc() {
  return h.useContext(F_);
}
function Tc(e) {
  let t = Co(e),
    { layoutIdKey: n, duplicatedFrom: r, ...i } = e;
  return { layoutId: t, ...i };
}
function Ec(e) {
  return (
    e instanceof Error &&
    (e.message.includes(`A component suspended while responding to synchronous input.`) ||
      e.message.includes(`Minified React error #426`))
  );
}
function Dc() {
  if (s === void 0 || V_)
    return /* @__PURE__ */ E(`div`, {
      hidden: !0,
      dangerouslySetInnerHTML: { __html: `<!-- SuspenseThatPreservesDOM fallback rendered -->` },
    });
  throw U_;
}
function Oc({ children: e }) {
  return C(G_) ? e : /* @__PURE__ */ E(b, { fallback: W_, children: e });
}
function kc() {
  return /* @__PURE__ */ E(`div`, {
    hidden: !0,
    dangerouslySetInnerHTML: { __html: `<!-- Code boundary fallback rendered -->` },
  });
}
function Ac(e, t) {
  if (!Xe || Math.random() > 0.01) return;
  let n = e instanceof Error && typeof e.stack == `string` ? e.stack : null,
    r = t?.componentStack;
  Kt(`published_site_load_recoverable_error`, {
    message: String(e),
    stack: n,
    componentStack: n ? void 0 : r,
  });
}
function jc(...e) {
  console.error(...e);
}
function Mc() {
  return G.current() !== G.canvas;
}
function Nc({ getErrorMessage: e, fallback: t, children: n }) {
  return Mc()
    ? /* @__PURE__ */ E(Pc, {
        fallback: t,
        children: /* @__PURE__ */ E(q_, { fallback: t, getErrorMessage: e, children: n }),
      })
    : n;
}
function Pc({ children: e, fallback: t = K_ }) {
  return s === void 0
    ? /* @__PURE__ */ E(b, { fallback: t, children: e })
    : /* @__PURE__ */ E(Oc, { children: e });
}
function Fc() {
  return /* @__PURE__ */ E(`div`, {
    style: {
      padding: `12px 16px`,
      borderWidth: 1,
      borderRadius: 6,
      borderStyle: `solid`,
      borderColor: `rgba(149, 149, 149, 0.15)`,
      backgroundColor: `rgba(149, 149, 149, 0.1)`,
      fontSize: 12,
      color: `#a5a5a5`,
    },
    children: `Code component disabled`,
  });
}
function Ic() {
  return h.useContext(Y_);
}
function Lc() {
  let e = Ic();
  return h.useMemo(() => {
    if (!e) return;
    let t = e;
    for (; t.parent && t.parent.level > 0;) t = t.parent;
    return t;
  }, [e]);
}
function Rc({ children: e, scopeId: t, nodeId: n }) {
  let r = Ic(),
    i = h.useMemo(
      () => ({ level: (r?.level ?? 0) + 1, scopeId: t, nodeId: n, parent: r }),
      [t, n, r]
    );
  return /* @__PURE__ */ E(Y_.Provider, { value: i, children: e });
}
function zc(e, t) {
  return `${X_}${e}:${t}`;
}
function Bc(e, t) {
  return Hc(`component`, e, t);
}
function Vc(e, t) {
  return Hc(`override`, e, t);
}
function Hc(e, t, n) {
  return `A code ${e} crashed while rendering due to the error above. To find and fix it, open the project in the editor → open Quick Actions (press Cmd+K or Ctrl+K) → paste this: ${zc(t, n)} → click “Show Layer”.`;
}
function Uc(e, t, n, r, i, a) {
  let o = Gc(e, t, n, a);
  return (o && !i && r) || (o && i);
}
function Wc(e, t, n, r) {
  return Gc(e, t, n, r);
}
function Gc(e, t, n, r) {
  return !!(Fe(n) || (n === 1 && r && e === t));
}
function Kc(e, t, n, r, i, a) {
  let o = Ic();
  if (Fe(t) || Fe(n)) return /* @__PURE__ */ E(J_, { children: e });
  let { disableCustomCode: s } = z_();
  return s && r
    ? /* @__PURE__ */ E(Fc, {})
    : (Uc(t, o?.scopeId, o?.level, r ?? !1, i ?? !1, a ?? !1) &&
        (e = /* @__PURE__ */ E(Nc, {
          getErrorMessage: Bc.bind(null, t, n),
          fallback: null,
          children: e,
        })),
      i && (e = /* @__PURE__ */ E(Rc, { scopeId: t, nodeId: n, children: e })),
      e);
}
function qc() {
  if ($_ !== void 0 || s === void 0) return;
  let e = W.matchMedia(`(any-hover: hover)`);
  (($_ = e.matches),
    e.addEventListener(`change`, function (e) {
      let t = e.matches;
      if (t !== $_) {
        $_ = t;
        for (let e of ev) e();
      }
    }));
}
function Jc() {
  return (qc(), Yc());
}
function Yc() {
  return $_ ?? !1;
}
function Xc(e) {
  return (
    ev.add(e),
    qc(),
    () => {
      ev.delete(e);
    }
  );
}
function Zc(e = !1) {
  let [t, n] = y(e);
  return (
    Bm(function () {
      function e(e = !0) {
        let t = Yc();
        e ? c(() => n(t)) : n(t);
      }
      let t = Xc(e);
      return (e(!1), t);
    }, []),
    t
  );
}
function Qc(e, t, n) {
  let r = {};
  for (let [, i] of e)
    for (let e of i) {
      let i = r[e] ?? t[e] ?? n[e];
      i && (r[e] = i);
    }
  return r;
}
function $c(e) {
  return !(!e || e.placement || e.alignment);
}
function el(e) {
  switch (e) {
    case `start`:
      return `0%`;
    case `center`:
      return `-50%`;
    case `end`:
      return `-100%`;
    default:
      Be(e);
  }
}
function tl(e, t = `center`) {
  switch (e) {
    case `top`:
      return `${el(t)}, -100%`;
    case `right`:
      return `0%, ${el(t)}`;
    case `bottom`:
      return `${el(t)}, 0%`;
    case `left`:
      return `-100%, ${el(t)}`;
    default:
      return `-50%, -50%`;
  }
}
function nl(e, t) {
  let n = document.elementFromPoint(e, t);
  for (; n;) {
    if (n === document.body) return;
    let e = n.getAttribute(`data-framer-cursor`);
    if (e) return e;
    n = rl(n);
  }
}
function rl(e) {
  let t = e.getAttribute(sv),
    n = t ? document.getElementById(t) : null;
  return n ? (e.hasAttribute(`data-framer-lightbox-portal`) ? n : rl(n)) : e.parentElement;
}
function il(e) {
  let { registerCursors: t } = C(tv),
    n = ya(() => e),
    r = d();
  f(() => t(n, r), [t, n, r]);
}
function al(e) {
  return !!(e && typeof e == `object` && uv in e);
}
function ol(e) {
  return `${e.scopeId}:${e.nodeId}:${e.furthestExternalComponent?.scopeId}:${e.furthestExternalComponent?.nodeId}`;
}
function sl() {
  return G.current() === G.canvas;
}
function cl(e) {
  return e !== void 0 && !!(e.startsWith(`#`) || e.startsWith(`/`) || e.startsWith(`.`));
}
function ll(e, t) {
  try {
    return !!new URL(e).protocol;
  } catch {}
  return t;
}
function ul(e, t, n, r) {
  if (B(e)) {
    let i = cl(e);
    if (!t.routes || !t.getRoute || !n || !i) return;
    let [a] = e.split(`#`, 2);
    if (a === void 0) return;
    let [o] = a.split(`?`, 2);
    if (o === void 0) return;
    try {
      let { routeId: e } = si(t.routes, o, o === ``, r);
      return t.getRoute(e);
    } catch {
      return;
    }
  }
  let { webPageId: i } = e;
  return t.getRoute?.(i);
}
function dl(e) {
  return B(e) && e.startsWith(`data:${_v}`);
}
function fl(e) {
  if (dl(e))
    try {
      let t = new URL(e),
        n = t.pathname.substring(17),
        r = t.searchParams,
        i = r.has(pv) ? r.get(pv) : void 0,
        a,
        o = r.get(mv),
        s = r.get(hv),
        c = r.get(gv);
      return (
        o &&
          s &&
          c &&
          (a = {
            collection: o,
            collectionItemId: s,
            pathVariables: Object.fromEntries(new URLSearchParams(c).entries()),
          }),
        { target: n === `none` ? null : n, element: i === `none` ? void 0 : i, collectionItem: a }
      );
    } catch {
      return;
    }
}
function pl(e, t, n) {
  let r = t.getAttribute(`data-framer-page-link-target`),
    i,
    a;
  if (r) {
    i = t.getAttribute(`data-framer-page-link-element`) ?? void 0;
    let e = t.getAttribute(`data-framer-page-link-path-variables`);
    e && (a = Object.fromEntries(new URLSearchParams(e).entries()));
  } else {
    let e = t.getAttribute(`href`);
    if (!e) return !1;
    let n = fl(e);
    if (!n?.target) return !1;
    ((r = n.target), (i = n.element ?? void 0), (a = n.collectionItem?.pathVariables));
  }
  let o = i ? t.dataset.framerSmoothScroll !== void 0 : void 0;
  return (e(r, i, Object.assign({}, n, a), o), !0);
}
function ml(e) {
  if (!dl(e)) return e;
  let t = fl(e);
  if (!t) return;
  let { target: n, element: r, collectionItem: i } = t;
  if (n) return { webPageId: n, hash: r ?? void 0, pathVariables: hl(i) };
}
function hl(e) {
  if (!e) return;
  let t = {};
  for (let n in e.pathVariables) {
    let r = e.pathVariables[n];
    r && (t[n] = r);
  }
  return t;
}
function gl(e, n, i, a, o, s) {
  let c = C(vv),
    l = Lc(),
    u = t(() => ({ scopeId: n, nodeId: i, furthestExternalComponent: l }), [n, i, l]),
    d = jt(),
    f = Nt(),
    { locales: p } = Fn(),
    m = t(() => {
      let e = al(a) ? a : ml(a);
      if (e) return ul(e, d, f, p);
    }, [f, a, d, p]),
    h = !!(!sl() && c?.nodeId && u.nodeId),
    g = r(
      (e) => {
        o.href &&
          (e.preventDefault(),
          e.stopPropagation(),
          xn(e) ? yl(o.href, ``, `_blank`) : m ? o.navigate?.() : yl(o.href, o.rel, o.target));
      },
      [o, m]
    ),
    v = r(
      (e) => {
        o.href && (e.preventDefault(), e.stopPropagation(), yl(o.href, ``, `_blank`));
      },
      [o]
    ),
    y = r(
      (e) => {
        o.href &&
          e.key === `Enter` &&
          (e.preventDefault(),
          e.stopPropagation(),
          m ? o.navigate?.() : yl(o.href, o.rel, o.target));
      },
      [o, m]
    );
  os(
    s,
    (e) => {
      e !== null && h && (e.dataset.hydrated = `true`);
    },
    [h]
  );
  let b = e;
  return (
    h &&
      (j.forEach(e, (e) => {
        vl(e) &&
          (U(
            _l(c),
            "outerLink must have nodeId defined at this point; this was verified with `shouldReplaceLink` above"
          ),
          U(
            _l(u),
            "innerLink must have nodeId defined at this point; this was verified with `shouldReplaceLink` above"
          ),
          fv.collectNestedLink(c, u));
      }),
      (b = j.map(e, (e) => {
        if (!vl(e)) return e;
        let t = bl(e.type),
          { children: n, ...r } = e.props,
          i = {
            ...r,
            "data-nested-link": !0,
            role: `link`,
            tabIndex: 0,
            onClick: g,
            onAuxClick: v,
            onKeyDown: y,
            as: r.as && bl(r.as),
          },
          a = `ref` in e ? e.ref : void 0;
        return _(t, { ...i, ref: a }, n);
      }))),
    /* @__PURE__ */ E(vv.Provider, { value: u, children: b })
  );
}
function _l(e) {
  return !Fe(e?.nodeId);
}
function vl(e) {
  return T(e) && (bl(e.type) !== e.type || bl(e.props.as) !== e.props.as);
}
function yl(e, t, n) {
  let r = document.createElement(`a`);
  ((r.href = e),
    t && (r.rel = t),
    n && (r.target = n),
    document.body.appendChild(r),
    r.click(),
    r.remove());
}
function bl(e) {
  return e === `a` ? `span` : ke(e) && oe(e) === `a` ? le.span : e;
}
function xl(e) {
  bv = e;
}
function Sl() {
  return bv;
}
function Cl(e, t) {
  return e instanceof HTMLAnchorElement
    ? e
    : e instanceof Element
      ? e === t
        ? null
        : Cl(e.parentElement, t)
      : null;
}
function wl({ children: e }) {
  return /* @__PURE__ */ E(Oc, { children: e });
}
function Tl(e) {
  return D(function (t, n) {
    return /* @__PURE__ */ E(wl, { children: /* @__PURE__ */ E(e, { ...t, ref: n }) });
  });
}
function El(e, t, n, r, i, a) {
  let { webPageId: o, hash: s, pathVariables: c, hashVariables: l } = n;
  return Ol(e, t, o, s, a, c, l, i, r);
}
function Dl(e, t, n, r) {
  if (e.routes && e.getRoute && cl(t))
    try {
      let [i, a] = t.split(`#`, 2);
      U(i !== void 0, `A href must have a defined pathname.`);
      let [o] = i.split(`?`, 2);
      U(o !== void 0, `A href must have a defined pathname.`);
      let s = o === ``,
        { routeId: c, pathVariables: l, localeId: u } = si(e.routes, o, s, r),
        d = e.getRoute(c);
      if (d)
        return {
          routeId: c,
          route: d,
          href: t,
          elementId: a,
          pathVariables: Object.assign({}, n, l),
          locale: u ? r?.find(({ id: e }) => e === u) : void 0,
        };
    } catch {}
}
function Ol(e, t, n, r, i, a, o, s, c) {
  let l = { ...i, ...a, ...s?.path },
    u = { ...i, ...o, ...s?.hash },
    d = e.getRoute?.(n),
    f = Kr(d, {
      currentRoutePath: t?.path,
      currentRoutePathLocalized: t?.pathLocalized,
      currentPathVariables: t?.pathVariables,
      hash: r,
      pathVariables: l,
      hashVariables: u,
      preserveQueryParams: e.preserveQueryParams,
      siteCanonicalURL: e.siteCanonicalURL,
      localeId: c?.id,
    });
  return {
    routeId: n,
    route: d,
    href: f,
    elementId: f.split(`#`, 2)[1],
    pathVariables: l,
    locale: c ?? void 0,
  };
}
function kl() {
  let e = C(Sv),
    t = Nt()?.pathVariables;
  return e || t;
}
function Al(e, { webPageId: t, hash: n, pathVariables: r }, i) {
  if (t !== e.id || n) return !1;
  if (e.path && e.pathVariables) {
    let t = Object.assign({}, i, r);
    for (let [, n] of e.path.matchAll(xv)) if (!n || e.pathVariables[n] !== t[n]) return !1;
  }
  return !0;
}
function jl() {
  return !!gi(`ss-only-routes`);
}
function Ml(e) {
  if (s === void 0) return;
  let t = s.location.href,
    n;
  try {
    n = new URL(e, t);
  } catch {
    return;
  }
  return ((n.hash = ``), n);
}
function Nl(e) {
  return hi(`rewrite`, e)?.description === `external`;
}
function Pl() {
  if (!z_().checkServerSideRouter) return !1;
  if (Ev === void 0) {
    let e = jl();
    ((Dv = !e && pn() && gn() < 16.4), (Ev = e || Dv));
  }
  return Ev;
}
function Fl(e, t) {
  if (e.type === `opaqueredirect` || !e.ok) return { decision: `server` };
  let n = e.headers.get(`Framer-Location`);
  if (n)
    try {
      return { decision: `server`, redirectUrl: new URL(n, t).href };
    } catch {
      return { decision: `server` };
    }
  let r = e.headers.get(`Framer-Site-Id`);
  return r === null
    ? { decision: Nl(e.headers.get(`server-timing`)) ? `server` : `client` }
    : { decision: r === Sl() ? `client` : `server` };
}
async function Il(e) {
  let t = await fetch(e, {
    method: `HEAD`,
    redirect: `manual`,
    credentials: `same-origin`,
    headers: { "Framer-Navigation": `true` },
  });
  if (
    (Dv &&
      t.type !== `opaqueredirect` &&
      t.status !== 0 &&
      t.ok &&
      !t.headers.has(`Framer-Location`) &&
      ((Dv = !1), hi(`ss-only-routes`, t.headers.get(`server-timing`)) || (Ev = !1)),
    t.status >= 500)
  )
    throw Error(`Transient response status ${t.status}`);
  return Fl(t, e);
}
function Ll(e, t) {
  Cv.has(e) && Cv.set(e, t);
}
async function Rl(e) {
  await on(wv);
  try {
    Ll(e, await Il(e));
  } catch {
    Cv.delete(e);
  }
}
async function zl(e) {
  try {
    let t = await Il(e);
    return (Ll(e, t), t);
  } catch {
    return (Rl(e), { decision: `server` });
  }
}
function Bl(e) {
  if (!Pl()) return;
  let t = Ml(e);
  if (!t || t.origin !== s.location.origin) return;
  let n = t.href;
  Cv.has(n) || Cv.set(n, zl(n));
}
function Vl(e) {
  let t = Ml(e);
  if (!t) return;
  let n = Cv.get(t.href);
  return n && !Le(n) ? n : void 0;
}
async function Hl(e) {
  let t = Ml(e);
  if (!t) return;
  let n = Cv.get(t.href);
  if (n) return Le(n) ? Promise.race([n, on(Tv).then(() => void 0)]) : n;
}
function Ul() {
  let e = o.connection || o.mozConnection || o.webkitConnection || {},
    t = o.deviceMemory && o.deviceMemory < Av,
    n,
    r,
    i;
  function a() {
    ((n = e.effectiveType || ``),
      (r = e.saveData || n.includes(`2g`)),
      (i = n === `3g` || t ? jv : Mv));
  }
  (e.addEventListener?.(`change`, a), a());
  let s = new IntersectionObserver(u, { threshold: kv }),
    c = 0;
  async function l(e, t) {
    if (r) return;
    Bl(e.navigationUrl);
    let { id: n, preload: a } = e,
      o = Fv.get(n);
    if (!o?.size || Pv.has(n)) return;
    if (c >= i) {
      setTimeout(() => l(e, t), Ov);
      return;
    }
    (++c, Pv.add(n));
    let u = a()?.catch(() => {});
    (s.unobserve(t), Nv.delete(t));
    for (let e of o) (s.unobserve(e), Nv.delete(e));
    (o.clear(), Fv.delete(n), await u, --c);
  }
  function u(e) {
    for (let t of e) {
      let e = t.target,
        n = Nv.get(e);
      if (!n || Pv.has(n.id)) {
        (s.unobserve(e), Nv.delete(e));
        continue;
      }
      let r = n.id,
        i = Fv.get(r),
        a = Fv.get(r)?.size ?? 0;
      t.isIntersecting
        ? (i ? i.add(e) : Fv.set(r, /* @__PURE__ */ new Set([e])), setTimeout(() => l(n, e), Ov))
        : (i && i.delete(e), a <= 1 && Fv.delete(r));
    }
  }
  return (e, t, n, r) => {
    if (!Pv.has(n))
      return (
        Nv.set(e, { id: n, preload: t, navigationUrl: r }),
        s.observe(e),
        () => {
          (Nv.delete(e), s.unobserve(e));
        }
      );
  };
}
function Wl(e, t) {
  let n = cl(e),
    r = {
      href: e === `` || ll(e, n) ? e : `https://${e}`,
      target: Gl(t?.openInNewTab, n),
      rel: n ? void 0 : t?.rel,
    };
  return (
    t?.preserveParams && ((r.href = Dn(r.href ?? e)), (r[`data-framer-preserve-params`] = !0)),
    t?.trackLinkClick &&
      (r.onClick = () => {
        t.trackLinkClick(e);
      }),
    r
  );
}
function Gl(e, t) {
  return e === void 0 ? (t ? void 0 : `_blank`) : e ? `_blank` : void 0;
}
function Kl(e, t) {
  console.warn(
    ze(`Failed to resolve slug: ${e instanceof Error ? e.message : (t ?? `Unknown error`)}`)
  );
}
function ql(e, t, n) {
  try {
    let r = t?.get(e.collectionId);
    if (!r)
      return Kl(void 0, `Couldn't find collection utils for collection id: "${e.collectionId}"`);
    let i = r.getSlugByRecordId(e.collectionItemId, n ?? void 0);
    return Le(i) ? i.catch(Kl) : i;
  } catch (e) {
    Kl(e);
  }
}
function Jl(e, t, n, r, i = []) {
  function a(e) {
    if (!e) return;
    let t = {};
    for (let a in e) {
      let o = e[a];
      if (!o) continue;
      let s = ql(o, r, n);
      Le(s) ? i.push(s) : s && (t[a] = s);
    }
    return t;
  }
  let o = { path: a(e), hash: a(t) };
  return i.length > 0 ? Promise.allSettled(i) : o;
}
function Yl() {
  let e = an();
  return r((t, n, r, i = []) => Jl(t, n, r, e, i), [e]);
}
function Xl({ nodeId: e, clickTrackingId: t, router: n, href: i, activeLocale: a }) {
  let o = an();
  return r(
    async (r) => {
      if (!n.pageviewEventData?.current) return;
      let s =
          n.pageviewEventData.current instanceof Promise
            ? await n.pageviewEventData.current
            : n.pageviewEventData.current,
        c = al(i) ? i : ml(i);
      if (!al(c))
        return Kt(
          `published_site_click`,
          {
            ...s,
            href: r ? Zl(r) : null,
            nodeId: e ?? null,
            trackingId: t || null,
            targetRoutePath: null,
            targetWebPageId: null,
            targetCollectionItemId: null,
          },
          `eager`
        );
      let l = c.webPageId,
        u = n?.getRoute?.(l),
        d = u?.path ?? null,
        f = null;
      if (u?.collectionId && c.pathVariables) {
        let e = o?.get(u.collectionId);
        if (!e) return;
        let [t] = Object.values(c.pathVariables);
        if (B(t)) {
          let n = e.getRecordIdBySlug(t, a || void 0);
          f = (Le(n) ? await n : n) ?? null;
        }
      }
      return Kt(
        `published_site_click`,
        {
          ...s,
          href: r ? Zl(r) : null,
          nodeId: e ?? null,
          trackingId: t ?? null,
          targetRoutePath: d,
          targetWebPageId: l,
          targetCollectionItemId: f,
        },
        `eager`
      );
    },
    [e, t, n, i, a, o]
  );
}
function Zl(e) {
  try {
    let t = new URL(e, W.document.baseURI);
    return t.origin === W.location.origin ? t.pathname + t.search + t.hash : t.href;
  } catch {
    return e;
  }
}
function Ql(e, t, n, r, i, a, o) {
  (n(), e.navigate?.(t, r, i, a, o));
}
function $l(e, t, n) {
  return async (r) => {
    let i = xn(r),
      a = Cl(r.target),
      o = !a || a.getAttribute(`target`) === `_blank`,
      s = !i && !o,
      c = () => void t(e);
    s
      ? (r.preventDefault(), n(c))
      : (await mm({
          priority: `user-blocking`,
          ensureContinueBeforeUnload: !0,
          continueAfter: `paint`,
        }),
        c());
  };
}
function eu(e, t, n) {
  return async (r) => {
    let i = await tu(t);
    i.decision === `client` ? n(r) : nu(t ?? e, r, i.redirectUrl);
  };
}
async function tu(e) {
  return !e || !Pl()
    ? { decision: `client` }
    : Vl(e) || (Bl(e), (await Hl(e)) ?? { decision: `server` });
}
async function nu(e, t, n) {
  (await mm({ priority: `user-blocking`, ensureContinueBeforeUnload: !0, continueAfter: `paint` }),
    t?.(),
    s.location.assign(ru(e, n)));
}
function ru(e, t) {
  if (!t) return e;
  try {
    let n = new URL(e, s.location.href),
      r = new URL(t);
    return (n.hash && !r.hash && (r.hash = n.hash), r.href);
  } catch {
    return t;
  }
}
function iu(e) {
  let t = Ur(e);
  if (t && s.location.pathname === t) {
    let e = new URL(s.location.href);
    return ((e.pathname = `${t}/`), e.href);
  }
  return s.location.href;
}
function au(e, t, n) {
  if (t || s === void 0) return;
  let r = iu(n),
    i;
  try {
    i = new URL(e, r);
  } catch {
    return;
  }
  let a = new URL(r);
  if (i.origin === a.origin && (i.pathname !== a.pathname || i.search !== a.search)) return i.href;
}
function ou(e, t, n, r, i, a, o, s) {
  if (!n) return Wl(e, r);
  let c = Dl(t, e, s, o);
  if (!c) return Wl(e, r);
  let { routeId: l, route: u, elementId: d, pathVariables: f, locale: p } = c;
  if (!u) return Wl(e, r);
  let m = Kr(u, {
      currentRoutePath: n.path,
      currentRoutePathLocalized: n.pathLocalized,
      currentPathVariables: n.pathVariables,
      hash: d,
      pathVariables: f,
      preserveQueryParams: t.preserveQueryParams && !Ze,
      siteCanonicalURL: t.siteCanonicalURL,
      localeId: a,
    }),
    h = Gl(r.openInNewTab, !0),
    g = h === `_blank`,
    _ = au(m, g, t.siteCanonicalURL),
    v = { pathVariables: f, locale: p },
    y = eu(m, _, (e) =>
      Ql(
        t,
        l,
        () =>
          i(l, v, { priority: `user-blocking`, yieldBeforePreload: !1, shouldLoadRouteData: !g }),
        d,
        f,
        r.smoothScroll,
        e
      )
    );
  return {
    href: m,
    target: h,
    onClick: $l(m, r.trackLinkClick, y),
    navigate: y,
    "data-framer-page-link-current":
      (n && Al(n, { webPageId: l, hash: d, pathVariables: f }, s)) || void 0,
    preload: () =>
      i(l, v, { priority: `background`, yieldBeforePreload: !0, shouldLoadRouteData: !g }),
    _routeId: l,
    _pathVariables: f,
    _locale: p,
    _navigationUrl: _,
  };
}
function su(e, t, n) {
  let r = cu(e.style, t.style),
    i = { ...e, ...t, ...(r && { style: r }), ref: n },
    { onTap: a, onClick: o } = t;
  if (!a && !o) return i;
  let { onClick: s, onTap: c } = e;
  return {
    ...i,
    onClick:
      o || s
        ? (e) => {
            (je(s) && s?.(e), o?.(e));
          }
        : void 0,
    onTap:
      a || c
        ? (e, t) => {
            (je(c) && c?.(e, t), a?.(e, t));
          }
        : void 0,
  };
}
function cu(e, t) {
  let n = H(e) ? e : void 0,
    r = n && !Pe(n),
    i = t && !Pe(t);
  if (r || i) return { ...n, ...t };
}
function lu(e, t, n) {
  if (!(t && ln())) return e;
  let { onClick: r, ...i } = e;
  return r ? (n ? { ...i, onTap: r, onClick: uu } : { ...i, onTap: r }) : e;
}
function uu(e) {
  let t = Cl(e.target);
  t && t.getAttribute(`target`) !== `_blank` && e.preventDefault();
}
function du({ EditorBar: e, fast: n = !1 }) {
  let r = C(Rv),
    a = i(et, n ? Vv : Hv, nt),
    o = z_(),
    s = t(() => {
      let e = {},
        t;
      for (t in o)
        o.hasOwnProperty(t) &&
          (t.startsWith(`editorBar`) || t.startsWith(`onPage`)) &&
          (e[t] = o[t]);
      return e;
    }, [o]);
  return !e || !r || !a
    ? null
    : /* @__PURE__ */ E(Bv, {
        children: /* @__PURE__ */ E(b, {
          children: /* @__PURE__ */ E(e, { framerSiteId: r, features: s }),
        }),
      });
}
function fu(e, t) {
  return e.replace(gm, (e, n) => {
    let r = t[n];
    return typeof r != `string` || r.length === 0 ? e : encodeURIComponent(r);
  });
}
function pu({ currentRoutePath: e, routerAPI: t, children: n }) {
  let r = N(),
    i = N(),
    a = N(t),
    o = N(null);
  ((a.current = t),
    A(() => {
      e && ((r.current ??= /* @__PURE__ */ new Set()), r.current.add(e), i.current?.(e));
    }, [e]));
  let [s] = y(() => ({
    getInitialState: () => ({
      visitedPages: r.current ?? /* @__PURE__ */ new Set(),
      getCurrentRoutePath: () =>
        a.current ? hu(a.current, a.current.currentRouteId, a.current.currentPathVariables) : ``,
      resolveRoute: (e) => (a.current ? hu(a.current, e.webPageId, e.pathVariables) : ``),
      setRouteChangeHandler: (e) => {
        i.current = e;
      },
      sendTrackingEvent: async (e) => {
        a.current && mu(a.current.pageviewEventData.current, e);
      },
    }),
    triggerStateRef: o,
  }));
  return /* @__PURE__ */ E(Uv.Provider, { value: s, children: n });
}
async function mu(e, t) {
  if (!Yt(t.trackingId)) return;
  let n = e instanceof Promise ? await e : e;
  n &&
    Kt(`published_site_trigger_invoke`, { ...n, ...t, trackingId: t.trackingId || null }, `lazy`);
}
function hu(e, t, n) {
  let r = e.getRoute(t);
  return r?.path ? (n ? fu(r.path, n) : r.path) : ``;
}
function gu(e, t) {
  if (e.routeId !== t.routeId) return !1;
  if (e.pathVariables === t.pathVariables) return !0;
  let n = e.pathVariables || {},
    r = t.pathVariables || {};
  return n.length === r.length && Object.keys(n).every((e) => n[e] === r[e]);
}
function _u() {
  let e = Intl.DateTimeFormat().resolvedOptions();
  ((Wv = e.timeZone), (Gv = e.locale));
}
function vu({
  routeId: e,
  url: t,
  pathVariables: n,
  localeId: r,
  contentLocaleId: i,
  canonicalPathVariables: a,
}) {
  xr(
    {
      routeId: e,
      pathVariables: n,
      localeId: r,
      paginationInfo: fr()?.paginationInfo,
      contentLocaleId: i,
      canonicalPathVariables: a,
    },
    t
  );
}
function yu(e, t, n) {
  let { path: r } = t;
  if (!r) return;
  let {
      historyPath: i,
      hash: a,
      pathVariables: o,
      localeId: s,
      currentRoutePath: c,
      contentLocaleId: l,
      canonicalPathVariables: u,
    } = n,
    d = c !== void 0 && c === r,
    f = fr();
  xr(
    {
      routeId: e,
      hash: a,
      pathVariables: o,
      contentLocaleId: l,
      canonicalPathVariables: u,
      localeId: s,
      queryParamBackAnchorSearch: d ? f?.queryParamBackAnchorSearch : void 0,
    },
    i
  );
}
function bu(e, t, n, r) {
  let i = fr();
  t.path &&
    i?.hash !== n.hash &&
    (r?.(),
    xr(
      {
        routeId: e,
        hash: n.hash,
        pathVariables: n.pathVariables,
        localeId: n.localeId,
        queryParamBackAnchorSearch: i?.queryParamBackAnchorSearch,
        paginationInfo: i?.paginationInfo,
        contentLocaleId: i?.contentLocaleId,
        canonicalPathVariables: i?.canonicalPathVariables,
      },
      Kr(t, n)
    ));
}
function xu() {
  return gn() >= 17 ? Yv : Jv;
}
function Su(e = Ou) {
  let t = (e) => {
    e.persisted && ju();
  };
  pn() && (s.addEventListener(`pageshow`, t), (qv = Date.now() - xu()));
  let n = Cu(),
    r = ku(e);
  return function () {
    (s.removeEventListener(`pageshow`, t), n(), r());
  };
}
function Cu() {
  let e = s.history.scrollRestoration;
  return (
    (s.history.scrollRestoration = `manual`),
    function () {
      s.history.scrollRestoration = e;
    }
  );
}
function wu(e) {
  return H(e) && typeof e.x == `number` && typeof e.y == `number`;
}
function Tu() {
  return { x: s.scrollX, y: s.scrollY };
}
function Eu() {
  let e = fr();
  if (!e) return;
  let { scrollPosition: t } = e;
  if (wu(t)) return t;
}
function Du(e) {
  let t = fr();
  t && (yr({ ...t, scrollPosition: e }), pn() && (qv = Date.now()));
}
function Ou(e, t = !1) {
  let n = Eu();
  if (!(n && n.x === e.x && n.y === e.y)) {
    if (pn() && !t) {
      let e = xu();
      if (Date.now() - qv < e) return;
    }
    Du(e);
  }
}
function ku(e) {
  let t = () => {
      e(Tu());
    },
    n = () => {
      e(Tu(), !0);
    },
    r = () => {
      document.visibilityState === `hidden` && n();
    };
  (document.addEventListener(`visibilitychange`, r), s.addEventListener(`pagehide`, n));
  let i = () => {
    (document.removeEventListener(`visibilitychange`, r), s.removeEventListener(`pagehide`, n));
  };
  if (!(`onscrollend` in s)) {
    let e = Au(t);
    return function () {
      (i(), e());
    };
  }
  return (
    s.addEventListener(`scrollend`, t),
    function () {
      (i(), s.removeEventListener(`scrollend`, t));
    }
  );
}
function Au(e) {
  let t, n;
  function r() {
    (clearTimeout(t), (t = void 0), (n = void 0));
  }
  let i = () => {
      let t = n;
      (r(), t !== void 0 && pr(fr()) === t && e());
    },
    a = () => {
      let e = pr(fr());
      if (e === void 0) {
        r();
        return;
      }
      (clearTimeout(t), (n = e));
      let a = pn() ? xu() : 100;
      t = s.setTimeout(i, a);
    };
  return (
    s.addEventListener(`scroll`, a),
    function () {
      (s.removeEventListener(`scroll`, a), r());
    }
  );
}
function ju() {
  let e = Eu();
  return e ? (s.scrollTo(e.x, e.y), !0) : !1;
}
function Mu(e, t) {
  let n = t ? { behavior: `smooth`, block: `start`, inline: `nearest` } : void 0;
  e.scrollIntoView(n);
}
function Nu(e, t) {
  let n = e && document.getElementById(e);
  if (n) return (Mu(n, t), !0);
}
function Pu(e, t, n) {
  n !== `preserve-scroll-position` &&
    R.render(
      () => {
        (n === `restore-scroll-position` && ju()) || Nu(e, t) || s.scrollTo(0, 0);
      },
      !1,
      !0
    );
}
function Fu(e, t) {
  R.read(() => {
    s.scrollY === 0 &&
      s.scrollX === 0 &&
      R.render(
        () => {
          ju() || Nu(e, t);
        },
        !1,
        !0
      );
  });
}
function Iu(e) {
  let t = z_().scrollRestoration,
    n = N(void 0),
    i = N(!1),
    a = !(!t || e),
    o = r(
      (e) => {
        ((n.current = e), a && (i.current = !0));
      },
      [a]
    ),
    s = r((e, t = !1) => {
      i.current || Ou(e, t);
    }, []),
    c = r(() => {
      a && (i.current = !0);
    }, [a]),
    l = r(() => n.current !== void 0 || i.current, []),
    u = r((e, t) => {
      let r = n.current;
      r &&
        r.routeId === e &&
        r.remountKey === t &&
        ((n.current = void 0), (i.current = !1), Pu(r.hash, r.shouldSmoothScroll, r.behavior));
    }, []);
  return (
    f(() => {
      if (a) return Su(s);
    }, [a, s]),
    {
      usesCustomScrollRestoration: a,
      isNavigationCommitPending: l,
      onHistoryTraversal: c,
      scheduleScroll: o,
      commitNavigationScroll: u,
    }
  );
}
function Lu({ currentRouteId: e, remountKey: t, scrollRestoration: n }) {
  let { commitNavigationScroll: r, usesCustomScrollRestoration: i } = n;
  return (
    f(() => {
      r(e, t);
    }),
    A(() => {
      i && Fu(s.location.hash.slice(1) || void 0, !1);
    }, []),
    null
  );
}
function Ru() {
  let [e, t] = h.useState(0);
  return [e, h.useCallback(() => t((e) => e + 1), [])];
}
function zu({ children: e, loadSnippetsModule: t }) {
  return /* @__PURE__ */ E(oy.Provider, { value: t, children: e });
}
function Bu() {
  return h.useContext(oy);
}
function Vu(e) {
  return { start: `<!-- Snippet: ${e} -->`, end: `<!-- SnippetEnd: ${e} -->` };
}
async function Hu(e, t, n = `beforeend`) {
  let r, i;
  switch (n) {
    case `beforebegin`:
      (U(t.parentNode, `Can't use 'beforebegin' with a referenceNode at the top level`),
        (r = t.parentNode),
        (i = t));
      break;
    case `afterend`:
      (U(t.parentNode, `Can't use 'afterend' with a referenceNode at the top level`),
        (r = t.parentNode),
        (i = t.nextSibling));
      break;
    case `afterbegin`:
      ((r = t), (i = t.firstChild));
      break;
    case `beforeend`:
      ((r = t), (i = null));
      break;
    default:
      Be(n);
  }
  let a = document.createRange();
  (a.selectNodeContents(r), await Uu(a.createContextualFragment(e), r, i));
}
async function Uu(e, t, n) {
  for (let r = e.firstChild; r; r = r.nextSibling) {
    if (r instanceof HTMLScriptElement) {
      let e = Wu(r, t, n);
      e !== void 0 && (await e);
      continue;
    }
    let e = r.cloneNode(!1);
    (t.insertBefore(e, n), r.firstChild && (await Uu(r, e, null)));
  }
}
function Wu(e, t, n) {
  let r = e.cloneNode(!0);
  if (
    !e.hasAttribute(`src`) ||
    e.hasAttribute(`async`) ||
    e.hasAttribute(`defer`) ||
    e.getAttribute(`type`)?.toLowerCase() === `module`
  )
    t.insertBefore(r, n);
  else return Gu(r, t, n);
}
function Gu(e, t, n) {
  return new Promise((r) => {
    ((e.onload = e.onerror = r), t.insertBefore(e, n));
  });
}
function Ku(e) {
  let t, n;
  switch (e) {
    case `bodyStart`:
      ((t = ny), (n = ry));
      break;
    case `bodyEnd`:
      ((t = iy), (n = ay));
      break;
    case `headStart`:
      ((t = Qv), (n = $v));
      break;
    case `headEnd`:
      ((t = ey), (n = ty));
  }
  let r = e === `bodyStart` || e === `bodyEnd` ? document.body : document.head,
    i = null,
    a = null;
  for (let e of r.childNodes) {
    if (e.nodeType !== Node.COMMENT_NODE) continue;
    let r = `<!--${e.nodeValue}-->`;
    r === t ? (i = e) : r === n && (a = e);
  }
  return { start: i, end: a };
}
function qu(e, t, n) {
  if (!t || !n) return { start: null, end: null };
  let r = null,
    i = null,
    { start: a, end: o } = Vu(e),
    s = t.nextSibling;
  for (; s && s !== n;) {
    if (s.nodeType !== Node.COMMENT_NODE) {
      s = s.nextSibling;
      continue;
    }
    let e = `<!--${s.nodeValue}-->`;
    if (e === a) r = s;
    else if (e === o) {
      i = s;
      break;
    }
    s = s.nextSibling;
  }
  return { start: r, end: i };
}
async function Ju(e, t, n) {
  if (t.length === 0) return;
  let { start: r, end: i } = Ku(e),
    a = e === `bodyStart` || e === `bodyEnd` ? document.body : document.head;
  for (let e of t) {
    let { start: t, end: o } = qu(e.id, r, i),
      s = t && o;
    if (s && e.loadMode === `once`) continue;
    if ((Yu(t, o), s)) {
      await Hu(e.code, o, `beforebegin`);
      continue;
    }
    let { start: c, end: l } = Vu(e.id),
      u = `${c}\n${e.code}\n${l}`,
      d = Zu(e.id, n, r, i);
    d ? await Hu(u, d, `afterend`) : await Hu(u, r ?? a, r ? `afterend` : `beforeend`);
  }
}
function Yu(e, t) {
  if (!e || !t) return;
  let n = e.nextSibling;
  for (; n && n !== t;) {
    let e = n.nextSibling;
    (Xu(n) && n.remove(), (n = e));
  }
}
function Xu(e) {
  if (e.nodeType !== Node.ELEMENT_NODE) return !0;
  if (e.nodeName === `SCRIPT`) {
    let t = e.type;
    if (!t || t === `text/javascript` || t === `module`) return !1;
  }
  return !0;
}
function Zu(e, t, n, r) {
  let i = t.indexOf(e) - 1;
  if (i < 0) return null;
  for (let e = i; e >= 0; e--) {
    let i = t[e];
    if (!i) continue;
    let a = qu(i, n, r).end;
    if (a) return a;
  }
  return null;
}
function Qu() {
  let e = Bu();
  return r(
    async (t, n, r, i) => {
      if (!e) return;
      let a = document.getElementById(Xv)?.dataset[Zv] !== void 0;
      if (i && a) return;
      let { getSnippets: o, snippetsSorting: s } = await e.readMaybeAsync(),
        c = await o(t, n, r);
      for (let e in c) {
        let t = e,
          n = c[t],
          r = s[t];
        await Ju(t, n, r);
      }
    },
    [e]
  );
}
function $u(e, t) {
  e.startsWith(`/`) && (e = `.` + e);
  let n = new URL(t);
  return (n.pathname.endsWith(`/`) || (n.pathname += `/`), new URL(e, n).href);
}
async function ed({
  siteCanonicalURL: e,
  activeLocale: t,
  contentLocale: n,
  currentRoute: r,
  currentRouteId: i,
  currentPathVariables: a,
  locales: o,
  collectionUtils: c,
}) {
  if (!e || !t || !n || !r) return;
  let l,
    u = [],
    d = o.find((e) => e.id === kp),
    { path: f } = await jn({
      currentLocale: t,
      nextLocale: n,
      defaultLocale: d,
      route: r,
      routeId: i,
      pathVariables: a,
      collectionUtils: c,
      preserveQueryParams: !1,
    });
  f && (l = $u(f, e));
  let p;
  for (let n of o) {
    if (r.includedLocales && !r.includedLocales.includes(n.id)) continue;
    let { path: o, isMissingInLocale: s } = await jn({
      currentLocale: t,
      nextLocale: n,
      defaultLocale: d,
      route: r,
      routeId: i,
      pathVariables: a,
      collectionUtils: c,
      preserveQueryParams: !1,
    });
    if (!o || s) continue;
    let l = $u(o, e);
    (u.push({ href: l, hrefLang: n.code }), n.id === "default" && (p = l));
  }
  return (
    p && u.push({ href: p, hrefLang: `x-default` }),
    () => {
      (sr(l, s.location.href), cr(u));
    }
  );
}
function td({
  activeLocale: e,
  contentLocale: t,
  currentPathVariables: n,
  currentRoute: r,
  currentRouteId: i,
  isInitialNavigation: a,
  locales: o,
  siteCanonicalURL: s,
}) {
  let c = an(),
    l = Qu();
  A(() => {
    let u = !0,
      d = () => void (u = !1);
    return !e || !t
      ? (l(i, n ?? {}, e, a).catch((e) => {
          u && Ac(e);
        }),
        d)
      : ((e.id === t.id
          ? /* @__PURE__ */ Cn()
          : jn({
              currentLocale: e,
              nextLocale: t,
              defaultLocale: o.find(({ id: e }) => e === kp),
              route: r,
              routeId: i,
              pathVariables: n,
              collectionUtils: c,
              preserveQueryParams: !1,
            })
        )
          .then(async (d) => {
            if (!u) return;
            let f = d ? d.pathVariables : n;
            if ((await l(i, f ?? {}, t, a), !u)) return;
            let p = await ed({
              siteCanonicalURL: s,
              activeLocale: e,
              contentLocale: t,
              currentRoute: r,
              currentRouteId: i,
              currentPathVariables: n,
              locales: o,
              collectionUtils: c,
            });
            u && p?.();
          })
          .catch((e) => {
            u && Ac(e);
          }),
        d);
  }, [e, c, t, n, r, i, a, l, o, s]);
}
function nd(e) {
  if (!e) return Ye;
  let t = !1;
  return () => {
    t || ((t = !0), e?.());
  };
}
function rd(e) {
  let t = Dr(e),
    n = N(void 0),
    i = r(() => {
      (n.current?.abort(), (n.current = void 0));
    }, []);
  return {
    startNavigation: r(
      async (e, r, a, o = !0) => {
        i();
        let c = o ? new AbortController() : void 0;
        n.current = c;
        let l = c?.signal,
          u = It(l);
        if ((r.promise.finally(u), a === void 0)) return (e(l), r.promise);
        let d,
          f = new Promise((e, t) => {
            ((d = e), l?.addEventListener(`abort`, t));
          }).catch(Ye);
        if ((t(f, c, a), e(l), await r.promise, l?.aborted)) return;
        let p = s.navigation?.transition;
        d();
        try {
          await p?.finished;
        } catch (e) {
          console.error(`Navigation transition failed`, e);
        }
        l?.aborted || Pm();
      },
      [i, t]
    ),
    cancelPendingNavigation: i,
  };
}
function id({
  defaultPageStyle: e,
  disableHistory: n,
  initialPathVariables: i,
  initialRoute: a,
  notFoundPage: o,
  collectionUtils: u,
  routes: d,
  initialLocaleId: p,
  initialCollectionItemId: m,
  initialContentLocaleIdOverride: h,
  locales: g = Op,
  initialCanonicalPathVariables: _,
  preserveQueryParams: v = !1,
  LayoutTemplate: y,
  EditorBar: b,
  siteCanonicalURL: x,
  adaptLayoutToTextDirection: S,
}) {
  $r();
  let C = t(() => xi(d), [d]),
    T = r((e) => d[C(e)], [d, C]);
  Sr({
    disabled: n,
    routeId: a,
    initialPathVariables: i,
    initialLocaleId: p,
    initialContentLocaleId: h,
    initialCanonicalPathVariables: _,
  });
  let D = ar(),
    [O, k] = Ru(),
    j = ur(`framer-route-change`),
    M = t(() => (!z_().synchronousNavigationOnDesktop || !bn() ? c : (e) => e()), []),
    ee = N(!0),
    P = N(),
    te = N(0),
    F = N(a),
    ne = N(i),
    re = N(),
    ie = N(p),
    ae = Iu(n),
    { isNavigationCommitPending: oe, usesCustomScrollRestoration: se } = ae,
    { startNavigation: ce, cancelPendingNavigation: le } = rd(se),
    ue = an(),
    de = ae.scheduleScroll,
    fe = ie.current,
    I = F.current,
    pe = ne.current,
    me = d[I],
    L = me?.path;
  if (!me) throw Error(`Router cannot find route for ${I}`);
  let he = t(() => g.find(({ id: e }) => e === kp), [g]),
    R = t(() => g.find(({ id: e }) => (fe ? e === fe : e === "default")) ?? null, [fe, g]),
    {
      contentLocale: ge,
      currentCanonicalPathVariables: _e,
      pageExistsInCurrentLocale: ve,
      setRouteContentState: z,
    } = od({
      activeLocale: R,
      currentRoute: me,
      initialCanonicalPathVariables: _,
      initialContentLocaleIdOverride: h,
      locales: g,
      routes: d,
    }),
    ye = R?.textDirection ?? `ltr`,
    be = S ? ye : `ltr`;
  f(() => {
    S && document.documentElement.setAttribute(`dir`, ye);
  }, [ye, S]);
  let xe = R?.code;
  f(() => {
    xe && document.documentElement.setAttribute(`lang`, xe);
  }, [xe]);
  let Se = Tr(),
    Ce = t(
      () => ({
        activeLocale: R,
        contentLocale: ge,
        locales: g,
        setLocale: async (e) => {
          let t = ++te.current,
            r = j({ localized: !0 });
          if ((await mm({ priority: `user-blocking`, continueAfter: `paint` }), t !== te.current)) {
            r.ignore?.();
            return;
          }
          let i;
          B(e) ? (i = e) : H(e) && (i = e.id);
          let a = g.find(({ id: e }) => e === i);
          if (!a) {
            r.ignore?.();
            return;
          }
          let o = F.current,
            s = d[o];
          if (!s) {
            r.ignore?.();
            return;
          }
          let c = Ur(x);
          try {
            let e = await Se({
              currentLocale: R,
              nextLocale: a,
              route: s,
              routeId: o,
              defaultLocale: he,
              pathVariables: ne.current,
              preserveQueryParams: v,
              sitePrefix: c,
            });
            if (!e || t !== te.current) {
              r.ignore?.();
              return;
            }
            let i = e.path && c + e.path,
              { contentLocaleId: l, canonicalPathVariables: u } = await Pn({
                activeLocale: a,
                defaultLocale: he,
                collectionUtilsCache: ue,
                locales: g,
                pathVariables: e.pathVariables,
                route: s,
                routeId: o,
              });
            if (t !== te.current) {
              r.ignore?.();
              return;
            }
            ((ee.current = !1),
              (ie.current = a.id),
              (P.current = i),
              (ne.current = e.pathVariables),
              z(l, u));
            let d = s.path && e.pathVariables ? fu(s.path, e.pathVariables) : s.path;
            (de({
              routeId: o,
              remountKey: `${a.id}${d}`,
              hash: void 0,
              shouldSmoothScroll: !1,
              behavior: `preserve-scroll-position`,
            }),
              ce(
                () => {
                  D(o, o, () => M(k));
                },
                r,
                n
                  ? void 0
                  : i
                    ? () => {
                        vu({
                          routeId: o,
                          url: i,
                          pathVariables: e.pathVariables,
                          localeId: a.id,
                          contentLocaleId: l,
                          canonicalPathVariables: u,
                        });
                      }
                    : void 0,
                !1
              ));
          } catch {
            r.ignore?.();
          }
        },
      }),
      [R, he, ge, n, k, g, v, z, d, de, ce, D, j, M, Se, ue, x]
    ),
    we = r(
      (e, t, n, r, i, a, o, s, c, l, u) => {
        ee.current = !1;
        let f = F.current,
          p = d[e],
          m = Ft(p, n),
          h = p?.path && i ? fu(p.path, i) : p?.path;
        ((F.current = e),
          (ie.current = t),
          (ne.current = i),
          (re.current = void 0),
          z(a, o),
          (P.current = r),
          de({
            routeId: e,
            remountKey: `${t}${h}`,
            hash: m,
            shouldSmoothScroll: l ?? !1,
            behavior: s
              ? se
                ? `restore-scroll-position`
                : `preserve-scroll-position`
              : `scroll-to-hash-or-top`,
          }),
          s
            ? (le(), M(k))
            : ce(
                (t) => {
                  D(f, e, () => M(k), t);
                },
                c,
                u,
                !0
              ));
      },
      [k, z, d, se, de, ce, D, M, le]
    );
  (Cr(ae, F, we),
    A(() => {
      if (n) return;
      let e = () => {
        let e = fr(),
          t = s.location.hash === `` ? void 0 : s.location.hash.slice(1);
        (e && Ft(d[e.routeId], e.hash) === t) ||
          br({
            ...(e ||
              (hr() ?? { routeId: F.current, pathVariables: ne.current, localeId: ie.current })),
            hash: t,
            scrollPosition: void 0,
          });
      };
      return (s.addEventListener(`hashchange`, e), () => s.removeEventListener(`hashchange`, e));
    }, [n, d]));
  let Te = r(
      async (e, t, r, i, a) => {
        let o = C(e),
          s = d[o],
          c = mt(s?.page) ? s.page.getStatus() : void 0,
          l = c?.hasRendered,
          u = j({ cached: l, preloaded: l ? void 0 : c?.hasLoaded }),
          f = nd(a);
        if (
          (mm({
            priority: `background`,
            ensureContinueBeforeUnload: !0,
            continueAfter: `paint`,
          }).then(f),
          await mm({ priority: `user-blocking`, continueAfter: `paint` }),
          r)
        ) {
          let e = /* @__PURE__ */ new Set(),
            t = s?.path ?? `/`;
          for (let n of t.matchAll(gm)) {
            let t = n[1];
            if (t === void 0) throw Error(`A matching path variable should not be undefined`);
            e.add(t);
          }
          r = Object.fromEntries(Object.entries(r).filter(([t]) => e.has(t)));
        }
        let p = Ft(s, t),
          m = ne.current,
          h = ie.current;
        if (
          re.current === void 0 &&
          gu({ routeId: F.current, pathVariables: m }, { routeId: o, pathVariables: r })
        ) {
          let e = oe();
          if (e) {
            let e = s?.path && r ? fu(s.path, r) : s?.path;
            de({
              routeId: o,
              remountKey: `${h}${e}`,
              hash: p,
              shouldSmoothScroll: i ?? !1,
              behavior: `scroll-to-hash-or-top`,
            });
          } else le();
          (u.ignore?.(), !e && se && Pu(p, i, `scroll-to-hash-or-top`));
          let a = d[o];
          (!n &&
            a &&
            bu(
              o,
              a,
              {
                currentRoutePath: a.path,
                currentRoutePathLocalized: a.pathLocalized,
                currentPathVariables: m,
                pathVariables: r,
                hash: t,
                localeId: h,
                preserveQueryParams: v,
                siteCanonicalURL: x,
              },
              f
            ),
            !e && !se && Pu(p, i, `scroll-to-hash-or-top`));
          return;
        }
        if (!s) return;
        let _ = d[F.current],
          y =
            Ur(x) +
            Kr(s, {
              currentRoutePath: _?.path,
              currentRoutePathLocalized: _?.pathLocalized,
              currentPathVariables: m,
              hash: t,
              pathVariables: r,
              localeId: h,
              localeSlug: g.find(({ id: e }) => e === h)?.slug,
              preserveQueryParams: v,
              relative: !1,
              siteCanonicalURL: x,
            }),
          b = {};
        re.current = b;
        let { contentLocaleId: S, canonicalPathVariables: w } = await Pn({
          activeLocale: R,
          defaultLocale: he,
          collectionUtilsCache: ue,
          locales: g,
          pathVariables: r,
          route: s,
          routeId: o,
        });
        re.current === b &&
          we(
            o,
            h,
            t,
            y,
            r,
            S,
            w,
            !1,
            u,
            i,
            n
              ? void 0
              : () => {
                  (f(),
                    yu(o, s, {
                      historyPath: y,
                      currentRoutePath: _?.path,
                      hash: t,
                      pathVariables: r,
                      contentLocaleId: S,
                      canonicalPathVariables: w,
                      localeId: h,
                    }));
                }
          );
      },
      [le, C, d, g, we, n, v, x, j, se, oe, de, ue, he, R]
    ),
    Ee = P.current,
    De = Kv(me, I, Ee, pe, R, m),
    Oe = ee.current;
  td({
    activeLocale: R,
    contentLocale: ge,
    currentPathVariables: pe,
    currentRoute: me,
    currentRouteId: I,
    isInitialNavigation: Oe,
    locales: g,
    siteCanonicalURL: x,
  });
  let ke = t(
      () => ({
        navigate: Te,
        getRoute: T,
        currentRouteId: I,
        currentPathVariables: pe,
        currentCanonicalPathVariables: _e,
        routes: d,
        collectionUtils: u,
        preserveQueryParams: v,
        pageviewEventData: De,
        siteCanonicalURL: x,
        isInitialNavigation: Oe,
      }),
      [Te, T, I, pe, _e, d, u, v, x, De, Oe]
    ),
    Ae = L && pe ? fu(L, pe) : L,
    je = `${fe}${Ae}`,
    Me = ya(() => ({ ...e, display: `contents` }));
  return /* @__PURE__ */ E(At, {
    api: ke,
    children: /* @__PURE__ */ E(ym.Provider, {
      value: Ce,
      children: /* @__PURE__ */ E(bm.Provider, {
        value: be,
        children: /* @__PURE__ */ E(av, {
          children: /* @__PURE__ */ E(Rr, {
            routerRenderKey: O,
            currentRouteId: I,
            isNavigationCommitPending: ae.isNavigationCommitPending,
            children: /* @__PURE__ */ w(pu, {
              currentRoutePath: Ae,
              routerAPI: ke,
              children: [
                b && /* @__PURE__ */ E(du, { EditorBar: b, fast: !0 }),
                /* @__PURE__ */ E(H_, {
                  children: /* @__PURE__ */ w(Oc, {
                    children: [
                      /* @__PURE__ */ E(rh.Start, {}),
                      /* @__PURE__ */ E(Lu, {
                        currentRouteId: I,
                        remountKey: je,
                        scrollRestoration: ae,
                      }),
                      /* @__PURE__ */ E(ah, {
                        notFoundPage: o,
                        defaultPageStyle: e,
                        routerRenderKey: O,
                        children: /* @__PURE__ */ E(ad, {
                          LayoutTemplate: y,
                          webPageId: me?.abTestingVariantId ?? I,
                          style: e,
                          children: (t) =>
                            /* @__PURE__ */ E(
                              l,
                              { children: ve ? ii(me.page, t ? Me : e) : o && ii(o, e) },
                              je
                            ),
                        }),
                      }),
                      b && /* @__PURE__ */ E(du, { EditorBar: b }),
                      /* @__PURE__ */ E(Yr, {}),
                      /* @__PURE__ */ E(rh.End, {}),
                    ],
                  }),
                }),
              ],
            }),
          }),
        }),
      }),
    }),
  });
}
function ad({ LayoutTemplate: e, webPageId: t, style: n, children: r }) {
  return e ? /* @__PURE__ */ E(e, { webPageId: t, style: n, children: r }) : r(!1);
}
function od({
  activeLocale: e,
  currentRoute: n,
  initialCanonicalPathVariables: i,
  initialContentLocaleIdOverride: a,
  locales: o,
  routes: s,
}) {
  let c = N(i),
    l = N(a),
    u = l.current,
    d = !e || !n.includedLocales || n.includedLocales.includes(e.id),
    f = t(() => {
      if (!e) return null;
      let t;
      return (
        (t = d
          ? (u ?? n?.canonicalLocaleIdByLocaleId?.[e.id])
          : Object.values(s).find((e) => e.path && Xm.has(e.path))?.canonicalLocaleIdByLocaleId?.[
              e.id
            ]),
        t ? (o.find(({ id: e }) => e === t) ?? e) : e
      );
    }, [e, n, o, u, d, s]),
    p = r((e, t) => {
      ((l.current = e), (c.current = t));
    }, []);
  return {
    contentLocale: f,
    currentCanonicalPathVariables: c.current,
    pageExistsInCurrentLocale: d,
    setRouteContentState: p,
  };
}
function sd(e) {
  return new Promise((t, n) => {
    try {
      new URL(e);
      let r = new Image();
      ((r.onload = () => t()), (r.onerror = n), (r.src = e));
    } catch (e) {
      n(e);
    }
  });
}
function cd(e) {
  return typeof e == `object` && !!e;
}
function ld(e, t) {
  if (t === ``) return e;
  let n = t.split(/[.[\]]+/u).filter((e) => e.length > 0),
    r = e;
  for (let e of n) {
    if (!cd(r)) return;
    r = r[e];
  }
  return r;
}
function ud(e) {
  return `${e.credentials}:${e.url}`;
}
function dd(e) {
  return B(e) && !Number.isNaN(Number(e));
}
function fd(e, t) {
  switch (e) {
    case `string`:
      return B(t) || V(t);
    case `color`:
      return B(t);
    case `boolean`:
      return Me(t);
    case `number`:
      return V(t) || dd(t);
    case `link`:
    case `image`:
      return B(t) && ll(t, !1);
    default:
      return !1;
  }
}
function pd(e, t) {
  if (e.status === `loading`) return t.fallbackValue;
  if (e.status === `error`) throw e.error;
  let n = ld(e.data, t.resultKeyPath);
  if (Fe(n)) throw Error(`Key '${t.resultKeyPath}' not found in response`);
  if (!fd(t.resultOutputType, n))
    throw Error(`Resolved value '${n}' is not valid for type '${t.resultOutputType}'`);
  return n;
}
function md(e) {
  return Math.max(e * 1e3, cy);
}
function hd(e, t) {
  if (G.current() === G.canvas) return !1;
  let n = md(t);
  return Date.now() >= e + n;
}
function gd({ client: e, children: t }) {
  return /* @__PURE__ */ E(my.Provider, { value: e, children: t });
}
function _d(e) {
  let {
    RootComponent: t,
    isWebsite: n,
    environment: r,
    routeId: i,
    framerSiteId: a,
    pathVariables: o,
    canonicalPathVariables: s,
    routes: c,
    collectionUtils: l,
    serverDatabaseClient: u,
    notFoundPage: d,
    isReducedMotion: f = !1,
    skipAnimations: p = !1,
    includeDataObserver: m = !1,
    localeId: g,
    locales: _,
    preserveQueryParams: v,
    EditorBar: y,
    defaultPageStyle: b,
    disableHistory: x,
    LayoutTemplate: S,
    siteCanonicalURL: C,
    adaptLayoutToTextDirection: w,
    loadSnippetsModule: T,
    initialCollectionItemId: D,
    initialContentLocaleIdOverride: O,
  } = e;
  if (
    (h.useEffect(() => {
      n || Nh.start();
    }, []),
    n)
  )
    return /* @__PURE__ */ E(Ar, {
      value: r ?? `preview`,
      children: /* @__PURE__ */ E(ge, {
        reducedMotion: p ? `always` : f ? `user` : `never`,
        skipAnimations: p,
        children: /* @__PURE__ */ E(rn, {
          collectionUtils: l,
          children: /* @__PURE__ */ E(gd, {
            client: u,
            children: /* @__PURE__ */ E(py, {
              children: /* @__PURE__ */ E(Rv.Provider, {
                value: a,
                children: /* @__PURE__ */ E(zu, {
                  loadSnippetsModule: T,
                  children: /* @__PURE__ */ E(id, {
                    initialRoute: i,
                    initialPathVariables: o,
                    initialCanonicalPathVariables: s,
                    initialLocaleId: g,
                    initialCollectionItemId: D,
                    initialContentLocaleIdOverride: O,
                    routes: c,
                    collectionUtils: l,
                    notFoundPage: d,
                    locales: _,
                    defaultPageStyle: b ?? { minHeight: `100vh`, width: `auto` },
                    preserveQueryParams: v,
                    EditorBar: y,
                    disableHistory: x,
                    LayoutTemplate: S,
                    siteCanonicalURL: C,
                    adaptLayoutToTextDirection: w,
                  }),
                }),
              }),
            }),
          }),
        }),
      }),
    });
  {
    let e = m ? x_ : h.Fragment;
    return /* @__PURE__ */ E(e, {
      children: /* @__PURE__ */ E(Mt, {
        routes: c,
        children: /* @__PURE__ */ E(s_, {
          children: h.isValidElement(t) ? t : h.createElement(t, { key: i }),
        }),
      }),
    });
  }
}
function vd(e, t) {
  let n = Object.entries(e ?? {})
    .filter(([, e]) => !(Fe(e) || H(e)))
    .map(([e, n]) => ({
      type: `BinaryOperation`,
      operator: `==`,
      left: {
        type: `TypeCast`,
        value: { type: `Identifier`, name: e, collection: t },
        dataType: `STRING`,
      },
      right: { type: `LiteralValue`, value: String(n) },
    }));
  return n.length === 0
    ? { type: `LiteralValue`, value: !1 }
    : n.reduce((e, t) => ({ type: `BinaryOperation`, operator: `and`, left: e, right: t }));
}
function yd(e) {
  let t = N(e);
  return (
    S(() => {
      t.current = e;
    }, [e]),
    Nr((...e) => {
      let n = t.current;
      return n(...e);
    }, [])
  );
}
function bd(e, t) {
  (e.forEach((e) => clearTimeout(e)),
    e.clear(),
    t.forEach((e) => e?.(`Callback cancelled by variant change`)),
    t.clear());
}
function xd() {
  return /* @__PURE__ */ new Set();
}
function Sd(e) {
  let t = ya(xd),
    n = ya(xd);
  return (
    ds(() => () => bd(n, t)),
    A(() => () => bd(n, t), [n, t]),
    A(() => {
      bd(n, t);
    }, [e]),
    N({
      activeVariantCallback:
        (e) =>
        async (...n) =>
          new Promise((r, i) => {
            (t.add(i), e(...n).then(r));
          }).catch(() => {}),
      delay: async (e, t) => {
        (await new Promise((e) => {
          n.add(globalThis.setTimeout(() => e(!0), t));
        }),
          e());
      },
    }).current
  );
}
function Cd(e, t, n) {
  return h.useCallback(
    (r) => (!n || !e ? {} : t ? Object.assign({}, n[e]?.[r], n[t]?.[r]) : n[e]?.[r] || {}),
    [e, t, n]
  );
}
function wd(e) {
  for (let [t, n] of Object.entries(e)) if (W.matchMedia(n).matches) return t;
}
function Td(e) {
  let t = [];
  for (let { hash: n, mediaQuery: r } of e) r && W.matchMedia(r).matches && t.push(n);
  if (t.length > 0) return t;
  let n = e[0]?.hash;
  if (n) return [n];
}
function Ed(e, t, n = !0) {
  let i = C(i_),
    a = Ca(),
    o = Ve(),
    s = hn() && (!a || o),
    l = N(s ? (wd(t) ?? e) : e),
    u = N(n && i ? e : l.current),
    d = wo(),
    f = ie(),
    p = r(
      (e) => {
        if (e !== l.current || e !== u.current) {
          function t() {
            ((l.current = u.current = e),
              c(() => {
                d();
              }));
          }
          a
            ? t()
            : f(() => {
                t();
              });
        }
      },
      [f, d, a]
    );
  return (
    Bm(() => {
      a && p(o ? (wd(t) ?? e) : e);
    }, [e, o, a, t, p]),
    Bm(() => {
      n && i === !0 && p(l.current);
    }, []),
    A(() => {
      if (!s || o) return;
      let e = [];
      for (let [n, r] of Object.entries(t)) {
        let t = W.matchMedia(r),
          i = (e) => {
            e.matches && p(n);
          };
        (Dd(t, i), e.push([t, i]));
      }
      let n = wd(t);
      return (n && p(n), () => e.forEach(([e, t]) => Od(e, t)));
    }, [o, t, p, s]),
    [l.current, u.current]
  );
}
function Dd(e, t) {
  e.addEventListener ? e.addEventListener(`change`, t) : e.addListener(t);
}
function Od(e, t) {
  e.removeEventListener ? e.removeEventListener(`change`, t) : e.removeListener(t);
}
function kd(e) {
  setTimeout(e, 1);
}
function Ad(e) {
  let t = /* @__PURE__ */ new Set(),
    n = Td(e);
  if (n)
    for (let e of n)
      for (let n of document.querySelectorAll(`.hidden-` + e))
        (jd(n.previousSibling) && t.add(n.previousSibling), n.parentNode?.removeChild(n));
  (Qe ? W.requestIdleCallback : kd)(() => {
    document.querySelector(hy)?.remove();
  });
  for (let e of document.querySelectorAll(`.ssr-variant:empty`))
    (jd(e.previousSibling) && t.add(e.previousSibling), e.parentNode?.removeChild(e));
  for (let e of t)
    Md(e.nextSibling) && (e.parentNode?.removeChild(e.nextSibling), e.parentNode?.removeChild(e));
}
function jd(e) {
  return e?.nodeType === Node.COMMENT_NODE && e.textContent === `$`;
}
function Md(e) {
  return e?.nodeType === Node.COMMENT_NODE && e.textContent === `/$`;
}
function Nd(e) {
  return H(e) && gy in e && e.page !== void 0;
}
function Pd(e, t) {
  return `${e}-${t}`;
}
function Fd(e, t) {
  let n = e.indexOf(t) + 1;
  n >= e.length && (n = 0);
  let r = e[n];
  return (U(r !== void 0, `nextVariant should be defined`), r);
}
function Id(e, t) {
  if (e) {
    if (t) {
      let n = e[t];
      if (n) return n;
    }
    return e.default;
  }
}
function Ld(e, t, n, r, i) {
  let { hover: a, pressed: o, loading: s, error: c } = e || {};
  if (c && i) return `error`;
  if (s && r) return `loading`;
  if (o && n) return `pressed`;
  if (a && t) return `hover`;
}
function Rd(e, t) {
  return t[e] || `framer-v-${e}`;
}
function zd(e, t, n) {
  return e && n.has(e) ? e : t;
}
function Bd() {
  let e = N(),
    t = N(),
    n = r(() => {
      e.current &&
        (document.removeEventListener(`visibilitychange`, e.current),
        (e.current = void 0),
        (t.current = void 0));
    }, []);
  return (
    A(
      () => () => {
        n();
      },
      [n]
    ),
    r(
      (r) => {
        if (!document.hidden) {
          (r(), n());
          return;
        }
        if (((t.current = r), e.current)) return;
        let i = () => {
          document.hidden || (t.current?.(), n());
        };
        ((e.current = i), document.addEventListener(`visibilitychange`, i));
      },
      [n]
    )
  );
}
function Vd() {
  let e = N(),
    t = N(!1),
    n = N(),
    i = C(Wg);
  return (
    A(
      () => () => {
        (e.current?.(), (n.current = void 0), (e.current = void 0));
      },
      []
    ),
    r(
      (r, a) => {
        if (!a?.current || t.current) {
          r();
          return;
        }
        if (((n.current = r), e.current)) return;
        let o = !1;
        e.current = ss(i, `undefined`, a.current, null, (e) => {
          ((t.current = e.isIntersecting),
            !o &&
              ((o = !0),
              queueMicrotask(() => {
                ((o = !1), t.current && n.current?.());
              })));
        });
      },
      [i]
    )
  );
}
function Hd(e) {
  let t = Bd(),
    n = Vd();
  return r(
    (r, i = !1) => {
      Ze ? r() : t(i && e ? () => n(r, e) : r);
    },
    [t, n, e]
  );
}
async function Ud() {
  return new Promise((e) => {
    let t = e;
    (setTimeout(() => {
      t && (performance.mark(`wait-for-click-fallback`), t());
    }, 150),
      (yy = () => {
        (e(), (t = void 0));
      }));
  });
}
function Wd(e) {
  e.button === 0 && (performance.mark(`pointerdown-listener`), (vy = Ud()));
}
function Gd() {
  (performance.mark(`click-received-listener`), (vy = void 0), yy?.(), (yy = void 0));
}
function Kd(e = !1) {
  A(() => {
    e &&
      (document.addEventListener(`pointerup`, Wd, !0),
      document.__proto__.addEventListener.call(document, `click`, Gd, !0));
  }, [e]);
}
function qd({
  variant: e,
  defaultVariant: n,
  transitions: i,
  enabledGestures: a,
  cycleOrder: o = [],
  variantProps: s = {},
  variantClassNames: l = {},
  ref: u,
}) {
  let d = wo(),
    f = sl(),
    p = ya(() => new Set(o));
  Kd(z_().yieldOnTap);
  let m = Hd(u),
    h = N({
      isHovered: !1,
      isHoveredHasUpdated: !1,
      isPressed: !1,
      isPressedHasUpdated: !1,
      isError: !1,
      hasPressedVariants: !0,
      baseVariant: zd(e, n, p),
      lastVariant: e,
      gestureVariant: void 0,
      loadedBaseVariant: {},
      defaultVariant: n,
      enabledGestures: a,
      cycleOrder: o,
      transitions: i,
    }),
    g = r(
      (e) => {
        let {
            isHovered: t,
            isPressed: n,
            isError: r,
            enabledGestures: i,
            defaultVariant: a,
          } = h.current,
          o = zd(e, a, p),
          s = Ld(i?.[o], t, n, !1, r);
        return [o, s ? Pd(o, s) : void 0];
      },
      [p]
    ),
    _ = r(
      async (e, t, n, r, i = !1, a = !1) => {
        let [o, s] = g(r);
        if (o === e && s === t) return;
        (a && (h.current.isError = !1),
          (h.current.baseVariant = o || n),
          (h.current.gestureVariant = s));
        let l = z_().yieldOnTap && h.current.isPressedHasUpdated;
        (l &&
          vy &&
          (performance.mark(`wait-for-tap-start`),
          await vy,
          performance.measure(`wait-for-tap`, `wait-for-tap-start`)),
          l &&
            (performance.mark(`yield-on-tap-start`),
            await mm({ priority: `user-blocking`, continueAfter: `paint` }),
            performance.measure(`yield-on-tap`, `yield-on-tap-start`)));
        let {
          isHovered: u,
          isPressed: f,
          isHoveredHasUpdated: p,
          isPressedHasUpdated: _,
        } = h.current;
        u || p || f || _ ? c(d) : m(() => c(d), i);
      },
      [g, d, m]
    ),
    v = r(
      ({ isHovered: e, isPressed: t, isError: n }) => {
        e && !f && z_().disableHoverOnMobile && !Jc() && (e = !1);
        let r = t !== h.current.isPressed,
          i = e !== h.current.isHovered;
        (e !== void 0 && (h.current.isHovered = e),
          t !== void 0 && (h.current.isPressed = t),
          n !== void 0 && (h.current.isError = n));
        let { baseVariant: a, gestureVariant: o, defaultVariant: s } = h.current;
        ((h.current.isPressedHasUpdated = r),
          (h.current.isHoveredHasUpdated = i),
          _(a, o, s, a, !1));
      },
      [_, f]
    ),
    y = r(
      (e, t = !1) => {
        let { defaultVariant: n, cycleOrder: r, baseVariant: i, gestureVariant: a } = h.current,
          o = e === _y ? Fd(r || [], i || n) : e;
        _(i, a, n, o, t, !0);
      },
      [_]
    ),
    b = r(() => {
      let { baseVariant: e } = h.current;
      ((h.current.loadedBaseVariant[e] = !0), m(() => c(d), !0));
    }, [d, m]);
  if (e !== h.current.lastVariant) {
    let [t, n] = g(e);
    ((h.current.lastVariant = t),
      (t !== h.current.baseVariant || n !== h.current.gestureVariant) &&
        ((h.current.baseVariant = t), (h.current.gestureVariant = n)));
  }
  let {
      baseVariant: x,
      gestureVariant: S,
      defaultVariant: C,
      enabledGestures: w,
      isHovered: T,
      isPressed: E,
      isError: D,
      loadedBaseVariant: O,
    } = h.current,
    k = Cd(h.current.baseVariant, h.current.gestureVariant, s);
  return t(() => {
    let e = [];
    x !== C && e.push(x);
    let t = w?.[x]?.loading,
      n = !D && !f && !!t && !O[x],
      r = n ? Pd(x, `loading`) : S;
    r && e.push(r);
    let i = w?.[x],
      a = { onMouseEnter: () => v({ isHovered: !0 }), onMouseLeave: () => v({ isHovered: !1 }) };
    return (
      i?.pressed &&
        Object.assign(a, {
          onTapStart: () => v({ isPressed: !0 }),
          onTapCancel: () => v({ isPressed: !1 }),
          onTap: () => v({ isPressed: !1 }),
        }),
      {
        variants: e,
        baseVariant: x,
        gestureVariant: r,
        isLoading: n,
        transition: Id(h.current.transitions, x),
        setVariant: y,
        setGestureState: v,
        clearLoadingGesture: b,
        addVariantProps: k,
        gestureHandlers: a,
        classNames: pc(Rd(x, l), Ld(i, T, E, n, D)),
      }
    );
  }, [x, S, T, E, O, k, y, C, w, v, b, l]);
}
function Jd(e, { scopeId: t, nodeId: n, override: r, inComponentSlot: i }) {
  if (z_().disableCustomCode) return e;
  if (!Mc()) return Xd(e, r, t, n);
  let a = Yd(e, r, t, n),
    o = !1;
  function s(r, s) {
    let c = Ic();
    if (Wc(t, c?.scopeId, c?.level, i ?? !1))
      return a.status === `success`
        ? /* @__PURE__ */ E(Rm.Provider, {
            value: n,
            children: /* @__PURE__ */ E(Nc, {
              getErrorMessage: Vc.bind(null, t, n),
              fallback: /* @__PURE__ */ E(e, { ...r, ref: s }),
              children: /* @__PURE__ */ E(a.Component, { ...r, ref: s }),
            }),
          })
        : ((o ||= (jc(a.error), jc(Vc(t, n)), Ac(a.error), !0)),
          /* @__PURE__ */ E(e, { ...r, ref: s }));
    if (a.status === `success`)
      return /* @__PURE__ */ E(Rm.Provider, {
        value: n,
        children: /* @__PURE__ */ E(a.Component, { ...r, ref: s }),
      });
    throw a.error;
  }
  return h.forwardRef(s);
}
function Yd(e, t, n, r) {
  try {
    return { status: `success`, Component: Xd(e, t, n, r) };
  } catch (e) {
    return { status: `error`, error: e };
  }
}
function Xd(e, t, n, r) {
  let i = by.get(t);
  i || ((i = /* @__PURE__ */ new WeakMap()), by.set(t, i));
  let a = i.get(e);
  a || ((a = /* @__PURE__ */ new Map()), i.set(e, a));
  let o = `${n}:${r}`;
  if (a.has(o)) return a.get(o);
  let s = t(e);
  return (a.set(o, s), s);
}
function Zd(e, t) {
  A(() => {
    function n(n) {
      n.key === `Escape` && e && (n.preventDefault(), n.stopPropagation(), t());
    }
    return (s.addEventListener(`keyup`, n), () => s.removeEventListener(`keyup`, n));
  }, [e, t]);
}
function Qd(e, t, n, r) {
  let i = s.innerHeight - r,
    a = Math.min(s.innerWidth - n, t),
    o = i / e;
  return Math.min(a, o);
}
function $d(e, { width: t, height: n }) {
  if (!e.src || !e.srcSet) return;
  let r = new s.Image();
  return (
    (r.src = e.src),
    (r.srcset = e.srcSet),
    (r.sizes = e.sizes || ``),
    (r.width = t),
    (r.height = n),
    r.decode()
  );
}
function ef() {
  return (
    document.getElementById(`template-overlay`) ??
    document.getElementById(`overlay`) ??
    document.body
  );
}
function tf(e, t) {
  return V(e) ? e : (t ?? 0);
}
function nf(e) {
  return tf(e?.paddingTop, e?.padding) + tf(e?.paddingBottom, e?.padding);
}
function rf(e) {
  return tf(e?.paddingLeft, e?.padding) + tf(e?.paddingRight, e?.padding);
}
function af(e, t) {
  return !e || !t?.src ? t : { ...t, sizes: `min(100vw, ${e.maxWidth - rf(e)}px)`, srcSet: void 0 };
}
function of(e) {
  if (!e) return !1;
  for (let t in e) {
    if (!(t in wy)) continue;
    let n = wy[t],
      r = e[t];
    if (V(n) && V(r) && n !== r) return !0;
  }
  return !1;
}
function sf(e) {
  let t = ce.get(e.current);
  if (!t) return !1;
  if (of(t.projection?.latestValues)) return !0;
  let n = t.projection?.path;
  if (!n || n.length === 0) return !1;
  for (let e of n) if (of(e.latestValues)) return !0;
  return !1;
}
function cf(e) {
  return D(function ({ lightbox: n, lightboxClassName: i, onClick: a, ...o }, s) {
    let u = C(fe),
      f = C(xy),
      p = !!f,
      m = f?.stop,
      h = N(null),
      _ = s ?? h,
      v = N(),
      b = t(() => af(n, o.background), [n, o.background]),
      [S, T] = y(!1),
      [D, O] = y(),
      k = r(() => {
        n &&
          (S
            ? c(() => {
                T(!0);
              })
            : R.read(() => {
                if (!_.current) return;
                let e = getComputedStyle(_.current),
                  t =
                    _.current.getAttribute(`data-border`) === `true`
                      ? getComputedStyle(_.current, `::after`)
                      : void 0,
                  r = _.current.offsetWidth ?? 1,
                  i = _.current.offsetHeight ?? 1,
                  a = sf(_) || p ? { duration: 0 } : n.transition;
                c(() => {
                  (O({
                    borderRadius: e.borderRadius,
                    aspectRatio: r / (i || 1),
                    borderTop: t?.borderTopWidth,
                    borderRight: t?.borderRightWidth,
                    borderBottom: t?.borderBottomWidth,
                    borderLeft: t?.borderLeftWidth,
                    borderStyle: t?.borderStyle,
                    borderColor: t?.borderColor,
                    transition: a,
                    imageRendering: e.imageRendering,
                    filter: e.filter,
                  }),
                    T(!0),
                    m?.());
                });
              }));
      }, [n, S, _, m, p]),
      j = D?.aspectRatio ?? 1,
      M = yd(() => {
        if (!n || !b?.src) return;
        let e = v.current?.[b.src];
        if (e) return e;
        let t = Qd(j, n.maxWidth, rf(n), nf(n)),
          r = $d(b, { width: t, height: t * j });
        return ((v.current = { [b.src]: r }), r);
      }),
      ee = r(
        async (e) => {
          (a?.(e), !S && n && b && (await M(), k()));
        },
        [a, k, S, b, n, M]
      ),
      P = r((e) => {
        (e?.stopPropagation(),
          c(() => {
            T(!1);
          }));
      }, []);
    (Zd(S, P),
      A(() => {
        if (!n) return;
        let e;
        function t() {
          e = setTimeout(() => {
            M();
          }, 50);
        }
        function r() {
          clearTimeout(e);
        }
        let i = _.current;
        return (
          i?.addEventListener(`mouseenter`, t),
          i?.addEventListener(`mouseleave`, r),
          i?.addEventListener(`pointerdown`, M),
          () => {
            (r(),
              i?.removeEventListener(`mouseenter`, t),
              i?.removeEventListener(`mouseleave`, r),
              i?.removeEventListener(`pointerdown`, M));
          }
        );
      }, [M, _, n]));
    let te = d(),
      F = D?.transition ?? o.transition ?? u.transition,
      ne = D?.borderRadius,
      re = D?.imageRendering,
      ie = D?.filter,
      ae = D?.borderTop,
      oe = D?.borderRight,
      se = D?.borderBottom,
      ce = D?.borderLeft,
      ue = D?.borderStyle,
      de = D?.borderColor,
      I = !!(ae || oe || se || ce || ue || de),
      pe = I
        ? {
            "--border-top-width": ae,
            "--border-right-width": oe,
            "--border-bottom-width": se,
            "--border-left-width": ce,
            "--border-style": ue,
            "--border-color": de,
          }
        : void 0,
      me = { [sv]: o.id, [cv]: `` },
      L = tf(n?.paddingTop, n?.padding),
      he = tf(n?.paddingBottom, n?.padding),
      ge = tf(n?.paddingLeft, n?.padding),
      _e = tf(n?.paddingRight, n?.padding),
      ve = D?.borderRadius ? { ...o.style, borderRadius: D.borderRadius } : o.style,
      z = S ? (o.layoutDependency ? `${o.layoutDependency}-open` : `open`) : o.layoutDependency,
      ye = p && S ? void 0 : (o.layoutId ?? (n ? te : void 0));
    return /* @__PURE__ */ w(g, {
      children: [
        /* @__PURE__ */ E(e, {
          ...o,
          style: ve,
          onClick: ee,
          layoutId: ye,
          ref: _,
          layoutDependency: z,
          transition: F,
        }),
        /* @__PURE__ */ E(be, {
          onExitComplete: () => {
            c(() => {
              (O(void 0), f?.start());
            });
          },
          children:
            S &&
            n &&
            b &&
            /* @__PURE__ */ E(
              l,
              {
                children: x(
                  /* @__PURE__ */ w(g, {
                    children: [
                      /* @__PURE__ */ E(le.div, {
                        ...me,
                        className: i,
                        onClick: P,
                        style: {
                          position: `fixed`,
                          inset: 0,
                          zIndex: n.zIndex,
                          backgroundColor: n.backdrop ?? `transparent`,
                        },
                        transition: F,
                        initial: Ty,
                        animate: Ey,
                        exit: Ty,
                      }),
                      /* @__PURE__ */ E(le.div, {
                        ...me,
                        className: i,
                        style: {
                          alignItems: `center`,
                          display: `flex`,
                          inset: `${L}px ${_e}px ${he}px ${ge}px`,
                          justifyContent: `center`,
                          pointerEvents: `none`,
                          position: `fixed`,
                          zIndex: n.zIndex,
                        },
                        children: /* @__PURE__ */ E(`div`, {
                          style: {
                            alignItems: `center`,
                            aspectRatio: j,
                            display: `flex`,
                            justifyContent: `center`,
                            maxHeight: `100%`,
                            position: `relative`,
                            width: `100%`,
                            maxWidth: n.maxWidth,
                          },
                          children: /* @__PURE__ */ E(le.div, {
                            layoutId: ye,
                            transition: F,
                            onClick: k,
                            className: `framer-lightbox-container`,
                            "data-border": I,
                            style: {
                              aspectRatio: j,
                              borderRadius: ne,
                              bottom: 0,
                              position: `absolute`,
                              top: 0,
                              userSelect: `none`,
                              imageRendering: re,
                              filter: ie,
                              ...pe,
                            },
                            children: /* @__PURE__ */ E(Na, {
                              image: b,
                              alt: b.alt,
                              draggable: o.draggable,
                            }),
                          }),
                        }),
                      }),
                    ],
                  }),
                  ef()
                ),
              },
              `backdrop`
            ),
        }),
      ],
    });
  });
}
function lf(e) {
  let t = {};
  for (let n in e) (Oe(n) || Uh(n)) && (t[n] = e[n]);
  return t;
}
function uf(e, t) {
  return ky && !t
    ? Document.parseHTMLUnsafe(e)
    : ((Oy ??= new DOMParser()), Oy.parseFromString(e, t ?? `text/html`));
}
function df(e) {
  return e
    .replaceAll(`&`, `&amp;`)
    .replaceAll(`<`, `&lt;`)
    .replaceAll(`>`, `&gt;`)
    .replaceAll(`"`, `&quot;`)
    .replaceAll(`'`, `&#39;`);
}
function ff(e, t, n, r) {
  return e.replace(Ay, (e, i, a, o, s, c, l) => {
    if (a.toLowerCase() !== `a`) return e;
    let u = s || c,
      d = fl(u.replace(/&amp;/gu, `&`));
    if (!d?.target) return e;
    let f = t(d.target);
    if (!Nd(f) || !Nd(n)) return e;
    let p = f.path,
      m = n.path;
    if (!p || !m) return e;
    let h = ` data-framer-page-link-target="${d.target}"`,
      g = Ft(f, d.element ?? void 0);
    g && (h += ` data-framer-page-link-element="${d.element}"`);
    let _ = ml(u);
    if (!_ || B(_)) return e;
    Al(n, _, r) && (h += ` data-framer-page-link-current`);
    let v = p,
      y = Object.assign({}, r, d.collectionItem?.pathVariables);
    if (
      (Object.keys(y).length > 0 && (v = v.replace(xv, (e, t) => `` + y[t])),
      d.collectionItem?.pathVariables)
    ) {
      let e = new URLSearchParams(d.collectionItem.pathVariables);
      h += ` data-framer-page-link-path-variables="${e}"`;
    }
    return ((v = zr(m, v)), i + o + `"${df(v + (g ? `#${g}` : ``))}"` + h + l);
  });
}
function pf(e, t) {
  return e.length === t.length && e.every((e, n) => e === t[n]);
}
function mf(e) {
  switch (e) {
    case `top`:
      return `flex-start`;
    case `center`:
      return `center`;
    case `bottom`:
      return `flex-end`;
  }
}
function hf(e, t, n) {
  let r = N([]);
  pf(r.current, e) ||
    ((r.current = e),
    Z.fontStore.loadFonts(e).then(({ newlyLoadedFontCount: e }) => {
      t && n.current && G.current() === G.canvas && e > 0 && ko(n.current);
    }));
}
function gf() {
  return { current: null };
}
async function _f(e, t) {
  let n = e.current;
  if (n) return n;
  let r,
    i = new Promise((e, n) => {
      ((r = e), t.signal.addEventListener(`abort`, () => n()));
    });
  return (
    Object.defineProperty(e, "current", {
      get() {
        return n;
      },
      set(e) {
        ((n = e), e === null ? t.abort() : r(e));
      },
      configurable: !0,
    }),
    i
  );
}
function vf(e) {
  return e in Py;
}
function yf(e, t) {
  let n = {};
  for (let r in e) {
    if (!vf(r)) continue;
    let i = e[r],
      a = Py[r];
    Fe(i) || Fe(a) || (t && r !== `opacity`) || (n[r] = [i, a]);
  }
  return n;
}
function bf(e, t = `character`, n, r, i) {
  if (r) {
    let t = gf();
    return (n.add(t), /* @__PURE__ */ E(`span`, { ref: t, style: i, children: e }));
  }
  switch (t) {
    case `character`:
    case `line`: {
      let t = e.split(` `),
        r = t.length - 1;
      return t.map((e, t) => {
        let a = t === r,
          o = e.length <= 12;
        return /* @__PURE__ */ w(
          l,
          {
            children: [
              /* @__PURE__ */ E(`span`, {
                style: { whiteSpace: o ? `nowrap` : `unset` },
                children: e.match(Fy)?.map((e, t) => {
                  let r = gf();
                  return (
                    n.add(r),
                    /* @__PURE__ */ E(`span`, { ref: r, style: i, children: e }, e + t)
                  );
                }),
              }),
              a ? null : ` `,
            ],
          },
          e + t + a
        );
      });
    }
    case `word`: {
      let t = e.split(` `),
        r = t.length - 1;
      return t.map((e, t) => {
        let a = t === r,
          o = gf();
        return (
          n.add(o),
          /* @__PURE__ */ w(
            l,
            {
              children: [
                /* @__PURE__ */ E(`span`, { ref: o, style: i, children: e }),
                a ? null : ` `,
              ],
            },
            e + t + a
          )
        );
      });
    }
    default:
      return e;
  }
}
function xf(e) {
  let t = e.type;
  switch (t) {
    case `appear`:
      return e.tokenization ?? `character`;
    default:
      Be(t);
  }
}
function Sf(e) {
  let t = [];
  return (
    V(e.x) && t.push(`translateX(${e.x}px)`),
    V(e.y) && t.push(`translateY(${e.y}px)`),
    V(e.scale) && t.push(`scale(${e.scale})`),
    V(e.rotate) && t.push(`rotate(${e.rotate}deg)`),
    V(e.rotateX) && t.push(`rotateX(${e.rotateX}deg)`),
    V(e.rotateY) && t.push(`rotateY(${e.rotateY}deg)`),
    V(e.skewX) && t.push(`skewX(${e.skewX}deg)`),
    V(e.skewY) && t.push(`skewY(${e.skewY}deg)`),
    t.join(` `)
  );
}
function Cf(e, t, n, r) {
  if (!n?.effect) return;
  let i = n.type;
  switch (i) {
    case `appear`:
      switch (n.tokenization) {
        case `element`:
          return !e || !t
            ? void 0
            : {
                opacity: n.effect.opacity,
                filter: r ? void 0 : n.effect.filter,
                transform: r ? void 0 : Sf(n.effect),
              };
        default:
          return !e || !t
            ? { display: `inline-block` }
            : {
                display: `inline-block`,
                opacity: n.effect.opacity,
                filter: r ? void 0 : n.effect.filter,
                transform: r ? void 0 : Sf(n.effect),
              };
      }
    default:
      Be(i);
  }
}
function wf(e, n, r) {
  let i = ya(() => /* @__PURE__ */ new Set()),
    a = Sa(),
    o = r || !a,
    s = se(),
    c = N({ hasMounted: !1, hasAnimatedOnce: !1, isAnimating: !1, effect: e });
  c.current.effect = e;
  let l = e?.trigger ?? `onMount`,
    u = e?.target,
    d = e?.threshold;
  A(() => {
    if (!o || r) return;
    c.current.hasMounted = !0;
    function e() {
      let { effect: e } = c.current;
      if (
        !o ||
        !e ||
        (e?.repeat !== !0 && c.current.hasAnimatedOnce) ||
        (e?.type === `appear` && c.current.isAnimating)
      )
        return;
      Object.assign(c.current, { hasAnimatedOnce: !0, isAnimating: !0 });
      let t = e.type;
      switch (t) {
        case `appear`: {
          let { transition: t, startDelay: n, repeat: r, tokenization: a } = e,
            o = { current: void 0 };
          return (
            Ef(
              a,
              e.effect,
              i,
              t,
              n,
              r,
              s,
              () => {
                Object.assign(c.current, { isAnimating: !1 });
              },
              o
            ),
            () => o.current?.()
          );
        }
        default:
          Be(t);
      }
    }
    switch (l) {
      case `onMount`:
        e();
        return;
      case `onInView`: {
        let t = n?.current;
        return t ? he(t, e, { amount: d ?? 0 }) : void 0;
      }
      case `onScrollTarget`: {
        let t = u?.ref?.current;
        return t
          ? he(t, e, {
              amount: d ?? 0,
              root: document,
              margin: u?.offset ? `${u.offset}px 0px 0px 0px` : void 0,
            })
          : void 0;
      }
      default:
        Be(l);
    }
  }, [o, i, r, n, u, d, l]);
  let f = !!e,
    p = e ? xf(e) : void 0;
  return t(
    () => ({
      getTokenizer: () => {
        if ((i.clear(), !f)) return;
        let { hasMounted: e, hasAnimatedOnce: t, effect: n } = c.current,
          a = Cf(o, r || Tf(e, t, n), c.current.effect, s);
        return {
          text: (e) => bf(e, p, i, s, a),
          props: (e) => {
            if (n?.tokenization !== `element`) return;
            let t = gf();
            return (i.add(t), { ref: t, style: { ...e, ...a } });
          },
        };
      },
      play: () => {
        let { effect: e } = c.current;
        if (!e) return;
        let t = e.type;
        switch (t) {
          case `appear`: {
            let { transition: t, startDelay: n } = e;
            Ef(p, e.effect, i, t, n, !1, s);
            break;
          }
          default:
            Be(t);
        }
      },
    }),
    [o, f, i, r, p]
  );
}
function Tf(e, t, n) {
  return !(
    (e && n?.trigger === `onMount`) ||
    (t && !n?.repeat && (n?.trigger === `onInView` || n?.trigger === `onScrollTarget`))
  );
}
async function Ef(e = `character`, t, n, r, i = 0, a = !1, o, s, c) {
  let l = yf(t, o),
    u = new AbortController();
  switch ((c && (c.current = () => u.abort()), e)) {
    case `character`:
    case `element`:
    case `word`: {
      let e = await Df(n, u);
      if (
        e === null ||
        (Se(e, l, { ...r, restDelta: 0.001, delay: te(r?.delay ?? 0, { startDelay: i }) }).then(
          () => s?.()
        ),
        !a || !c)
      )
        return;
      c.current = () => {
        let n = o ? { opacity: t.opacity } : t;
        Se(e, n, { ...r, restDelta: 0.001, delay: te(r?.delay ?? 0, { startDelay: i }) });
      };
      return;
    }
    case `line`: {
      try {
        for (let e of n) await _f(e, u);
      } catch {
        return;
      }
      let e;
      if (
        (R.read(() => {
          ((e = Of(n)),
            e.length !== 0 &&
              R.update(() => {
                let t = e.map((e, t) =>
                  Se(e, l, { ...r, restDelta: 0.001, delay: i + t * (r?.delay ?? 0) })
                );
                Promise.all(t).then(() => s?.());
              }));
        }),
        !a || !c)
      )
        return;
      c.current = () => {
        if (e.length === 0) return;
        let n = o ? { opacity: t.opacity } : t;
        e.forEach((e, t) => {
          Se(e, n, { ...r, restDelta: 0.001, delay: i + t * (r?.delay ?? 0) });
        });
      };
      return;
    }
    default:
      Be(e);
  }
}
async function Df(e, t) {
  if (e.size === 0) return null;
  let n = [];
  for (let r of e)
    try {
      let e = await _f(r, t);
      e && n.push(e);
    } catch {
      return null;
    }
  return n;
}
function Of(e) {
  let t = [],
    n = [],
    r = null;
  for (let i of e) {
    if (!i.current) continue;
    let e = i.current.offsetTop,
      a = i.current.offsetHeight;
    (!a || r === null || e === r ? n.push(i.current) : (t.push(n), (n = [i.current])),
      a && (r = e));
  }
  return (t.push(n), t);
}
function kf(e) {
  return e.type === l;
}
function Af(e) {
  return e.type === `br`;
}
function jf(e, t, n, r, i = {}, a, o = kf(e) ? -1 : 0) {
  let s = j.toArray(e.props.children);
  Fe(n) || (s = s.slice(0, 1));
  let c = !0;
  s = s.map((e) => {
    if (((!T(e) || !Af(e)) && (c = !1), T(e))) return jf(e, t, n, r, i, a, o + 1);
    let s = Fe(n) ? e : n;
    return B(s) && a ? a.text(s) : s;
  });
  let { "data-preset-tag": l, ...d } = e.props;
  if (B(e.type) || ke(e.type)) {
    let n = oe(e.type) || e.type,
      u = l || n,
      f = B(u) ? t?.[u] : void 0;
    ((d.className = pc(`framer-text`, d.className, f)),
      a && o === 0 && !c && Object.assign(d, a.props(d.style)));
    let p = n === `h1` || n === `h2` || n === `h3` || n === `h4` || n === `h5` || n === `h6`,
      m = t?.anchor;
    if (p && m) {
      let e = Mf(s, i);
      d.id = e;
      let t = pc(`framer-text`, m),
        n = /* @__PURE__ */ E(`a`, { href: `#${e}`, className: t, children: s });
      ((d.style = { ...d.style, scrollMarginTop: r }), (s = [n]));
    }
    u === `ol` &&
      (d.style = {
        ...d.style,
        [ct]: Pf(d.start ?? 1, j.count(d.children), d.style?.[`--list-style-type`] ?? ``),
      });
  }
  return u(e, d, ...s);
}
function Mf(e, t) {
  let n = kr(e.map(Nf).join(``)),
    r = t[n] ?? 0;
  return (r > 0 && (n += `-${r}`), (t[n] = r + 1), n);
}
function Nf(e) {
  return B(e) || V(e)
    ? e.toString()
    : T(e)
      ? Nf(e.props.children)
      : Array.isArray(e)
        ? e.map(Nf).join(``)
        : ``;
}
function Pf(e, t, n) {
  return We(Number(e) || 1, t, n);
}
function Ff(e) {
  let t = (e * Math.PI) / 180,
    n = { x: -Math.sin(t) * 100, y: Math.cos(t) * 100 },
    r = Mi(n.x, n.y),
    i = $h(Mi(0.5, 0.5), r),
    a = Q.points({ x: 0, y: 0, width: 1, height: 1 }),
    o = a
      .map((e) => ({ point: e, distance: Mi.distance(r, e) }))
      .sort((e, t) => e.distance - t.distance),
    s = o[0]?.point,
    c = o[1]?.point;
  U(s && c, `linearGradientLine: Must have 2 closest points.`);
  let [l, u] = a.filter((e) => !Mi.isEqual(e, s) && !Mi.isEqual(e, c));
  U(l && u, `linearGradientLine: Must have 2 opposing points.`);
  let d = $h.intersection(i, $h(s, c)),
    f = $h.intersection(i, $h(l, u));
  return (U(d && f, `linearGradientLine: Must have a start and end point.`), $h(d, f));
}
function If(e, t) {
  let n = Ff(e.angle),
    r = Ro(e),
    i = r[0]?.position ?? 0,
    a = r[r.length - 1]?.position ?? 1,
    o = $h.pointAtPercentDistance(n, i),
    s = $h.pointAtPercentDistance(n, a),
    c = Ee([i, a], [0, 1]);
  return {
    id: `id${t}g${kg.hash(e)}`,
    x1: o.x,
    y1: o.y,
    x2: s.x,
    y2: s.y,
    stops: r.map((t) => ({ color: t.value, alpha: e.alpha, position: c(t.position) })),
  };
}
function Lf(e, t) {
  return {
    id: `id${t}g${jg.hash(e)}`,
    widthFactor: e.widthFactor,
    heightFactor: e.heightFactor,
    centerAnchorX: e.centerAnchorX,
    centerAnchorY: e.centerAnchorY,
    stops: Ro(e).map((t) => ({ color: t.value, alpha: e.alpha, position: t.position })),
  };
}
function Rf(e) {
  if (!B(e) || e.charAt(e.length - 1) !== `%`) return !1;
  let t = e.slice(0, -1);
  return V(parseFloat(t));
}
function zf(e) {
  let t = e.slice(0, -1),
    n = parseFloat(t);
  return V(n) ? n : 50;
}
function Bf(e) {
  return Rf(e) ? zf(e) / 100 : e === `left` ? 0 : e === `right` ? 1 : 0.5;
}
function Vf(e) {
  return Rf(e) ? zf(e) / 100 : e === `top` ? 0 : e === `bottom` ? 1 : 0.5;
}
function Hf(e, t, n, r) {
  if (((e = Y.get(e, `#09F`)), !Qh.isImageObject(e) || !e.pixelWidth || !e.pixelHeight)) return;
  let i = e.pixelWidth,
    a = e.pixelHeight,
    o,
    { fit: s } = e,
    c = 1,
    l = 1,
    u = 0,
    d = 0;
  if (s === `fill` || s === `fit` || s === `tile` || !s) {
    let n = 1,
      f = 1,
      p = i / a,
      m = t.height * p,
      h = t.width / p,
      g = m / t.width,
      _ = h / t.height;
    if (s === `tile`) {
      ((e.backgroundSize ??= 1),
        (c = Math.round(e.backgroundSize * (i / 2))),
        (l = Math.round(e.backgroundSize * (a / 2))));
      let n = t.x ?? 0,
        s = t.y ?? 0,
        f = 0,
        p = 0;
      (r && ((f = n), (p = s)),
        (u = (t.width - c) * Bf(e.positionX) + f),
        (d = (t.height - l) * Vf(e.positionY) + p),
        (o = `translate(${u + n}, ${d + s})`));
    } else
      ((s === `fill` || !s ? _ > g : _ < g)
        ? ((f = _), (d = (1 - _) * Vf(e.positionY)))
        : ((n = g), (u = (1 - g) * Bf(e.positionX))),
        (o = `translate(${u}, ${d}) scale(${n}, ${f})`));
  }
  return {
    id: `id${n}g-fillImage`,
    path: e.src ?? ``,
    transform: o,
    width: c,
    height: l,
    offsetX: u,
    offsetY: d,
  };
}
function Uf(e) {
  return e.startsWith(`data:${Uy}`);
}
function Wf(e, t) {
  if (/^\w+:/u.test(e) && !Uf(e)) return e;
  t = typeof t == `number` ? (t <= 512 ? 512 : t <= 1024 ? 1024 : t <= 2048 ? 2048 : 4096) : void 0;
  let n = G.current() === G.export;
  return Z.assetResolver(e, { pixelSize: t, isExport: n }) ?? ``;
}
function Gf(e, t) {
  return (A(() => Yy.subscribeToTemplate(e), [e]), Yy.template(e, t));
}
function Kf(e) {
  try {
    let t = uf(e).getElementsByTagName(`svg`)[0];
    if (!t) throw Error(`no svg element found`);
    return t;
  } catch {
    return;
  }
}
function qf(e, t) {
  Yf(e, Jf(t));
}
function Jf(e) {
  return e.replace(/[^\w\-:.]|^[^a-z]+/gi, ``);
}
function Yf(e, t) {
  (Xf(e, t),
    Array.from(e.children).forEach((e) => {
      Yf(e, t);
    }));
}
function Xf(e, t) {
  e.getAttributeNames().forEach((n) => {
    let r = e.getAttribute(n);
    if (!r) return;
    if ((n === `id` && e.setAttribute(n, `${t}_${r}`), n === `href` || n === `xlink:href`)) {
      let [i, a] = r.split(`#`);
      if (i) return;
      e.setAttribute(n, `#${t}_${a}`);
      return;
    }
    let i = `url(#`;
    if (r.includes(i)) {
      let a = r.replace(i, `${i}${t}_`);
      e.setAttribute(n, a);
    }
  });
}
function Zf(e) {
  if (!e) return;
  let t = /(-?[\d.]+)([a-z%]*)/u.exec(e);
  if (t?.[1] !== void 0 && t?.[2] !== void 0 && !t[2]?.startsWith(`%`))
    return Math.round(parseFloat(t[1]) * (Xy[t[2]] || 1));
}
function Qf(e) {
  let t = Zf(e.getAttribute(`width`)),
    n = Zf(e.getAttribute(`height`));
  if (typeof t == `number` && typeof n == `number` && !(t <= 0 || n <= 0))
    return { width: t, height: n };
}
function $f(e) {
  return e.indexOf(`image`) >= 0;
}
function ep(e) {
  return e.indexOf(`var(--`) >= 0;
}
function tp(e) {
  return !!(
    e.borderRadius ||
    e.borderBottomLeftRadius ||
    e.borderBottomRightRadius ||
    e.borderTopLeftRadius ||
    e.borderTopRightRadius
  );
}
function np(e, t) {
  let n = e.current;
  if (!n) return;
  let r = t.providedWindow ?? W,
    i = n.firstElementChild;
  if (!i || !(i instanceof r.SVGSVGElement)) return;
  if (!i.getAttribute(`viewBox`)) {
    let e = Yy.getViewBox(t.svg);
    e && i.setAttribute(`viewBox`, e);
  }
  let { withExternalLayout: a, parentSize: o } = t;
  if (!a && Za(t) && o !== 1 && o !== 2) return;
  let { intrinsicWidth: s, intrinsicHeight: c, _constraints: l } = t;
  (i.viewBox?.baseVal?.width === 0 &&
    i.viewBox?.baseVal?.height === 0 &&
    K(s) &&
    K(c) &&
    i.setAttribute(`viewBox`, `0 0 ${s} ${c}`),
    l?.aspectRatio
      ? i.setAttribute(`preserveAspectRatio`, ``)
      : i.setAttribute(`preserveAspectRatio`, `none`),
    i.setAttribute(`width`, `100%`),
    i.setAttribute(`height`, `100%`));
}
function rp(e) {
  return e > tb ? `lazy` : void 0;
}
function ip(e, t, n) {
  let r = sp(t);
  (!n?.supportsExplicitInterCodegen &&
    !r.some((e) => e.explicitInter === !1) &&
    r.push({ explicitInter: !1, fonts: [] }),
    Object.assign(e, { fonts: r }));
}
function ap(e) {
  return e ? (e.fonts ?? ai()) : ai();
}
function op(e) {
  return e.length === 0 ? [{ explicitInter: !1, fonts: [] }] : sp(e);
}
function sp(e) {
  let t = { explicitInter: !1, fonts: [] },
    n = [];
  for (let r of e)
    cp(r)
      ? n.push({ explicitInter: r.explicitInter, fonts: r.fonts.map(lp) })
      : t.fonts.push(lp(r));
  return (t.fonts.length > 0 && n.push(t), n);
}
function cp(e) {
  return rb in e;
}
function lp(e) {
  let t = up(e) || dp(e) ? e : fp(e);
  return dp(t) ? t : pp(t);
}
function up(e) {
  return `source` in e;
}
function dp(e) {
  return `cssFamilyName` in e;
}
function fp(e) {
  let t;
  return (
    (t = e.url.startsWith(`https://fonts.gstatic.com/s/`)
      ? `google`
      : e.url.startsWith(`https://framerusercontent.com/third-party-assets/fontshare/`)
        ? `fontshare`
        : `custom`),
    { ...e, source: t }
  );
}
function pp(e) {
  let { family: t, ...n } = e,
    r = e.variationAxes && e.source !== `custom` ? `${t} ${nb}` : t;
  return { ...n, uiFamilyName: t, cssFamilyName: r };
}
function mp(e, t) {
  let n = `${e}-start`;
  (performance.mark(n), t());
  let r = `${e}-end`;
  (performance.mark(r), performance.measure(e, n, r));
}
async function hp(e, t) {
  let n = [],
    r = !0;
  for (let i of e) {
    if (!r) {
      let e = mm({ batch: !0, priority: t.priority, signal: t.signal });
      e && (await e);
    }
    r = !1;
    try {
      let e = i();
      n.push(
        Promise.resolve(e).then(
          (e) => ({ status: `fulfilled`, value: e }),
          (e) => ({ status: `rejected`, reason: e })
        )
      );
    } catch (e) {
      n.push(Promise.resolve({ status: `rejected`, reason: e }));
    }
  }
  return Promise.all(n);
}
function gp(e) {
  return e.loader;
}
function _p(e, t, n) {
  let r = gp(e);
  return r ? r.load(t, n) : Promise.resolve(void 0);
}
var vp,
  yp,
  bp,
  xp,
  Sp,
  Cp,
  wp,
  Tp,
  Ep,
  Dp,
  Op,
  kp,
  Ap,
  jp,
  Mp,
  Np,
  Pp,
  Fp,
  Ip,
  Lp,
  Rp,
  zp,
  Bp,
  Vp,
  Hp,
  Up,
  Wp,
  Gp,
  Kp,
  qp,
  Jp,
  Yp,
  Xp,
  Zp,
  Qp,
  $p,
  em,
  tm,
  nm,
  rm,
  im,
  am,
  om,
  sm,
  cm,
  lm,
  um,
  dm,
  fm,
  pm,
  mm,
  hm,
  gm,
  _m,
  vm,
  ym,
  bm,
  xm,
  Sm,
  Cm,
  wm,
  Tm,
  Em,
  Dm,
  Om,
  km,
  Am,
  jm,
  Mm,
  Nm,
  Pm,
  Fm,
  Im,
  Lm,
  Rm,
  zm,
  Bm,
  Vm,
  Hm,
  Um,
  Wm,
  Gm,
  Km,
  qm,
  Jm,
  Ym,
  Xm,
  Zm,
  Qm,
  $m,
  eh,
  th,
  J,
  nh,
  rh,
  ih,
  ah,
  oh,
  sh,
  ch,
  lh,
  Y,
  uh,
  dh,
  fh,
  ph,
  mh,
  hh,
  gh,
  _h,
  vh,
  yh,
  bh,
  xh,
  Sh,
  Ch,
  X,
  wh,
  Th,
  Eh,
  Dh,
  Oh,
  kh,
  Ah,
  jh,
  Mh,
  Nh,
  Ph,
  Fh,
  Ih,
  Lh,
  Rh,
  zh,
  Bh,
  Vh,
  Hh,
  Uh,
  Wh,
  Gh,
  Kh,
  qh,
  Z,
  Jh,
  Yh,
  Xh,
  Zh,
  Qh,
  $h,
  Q,
  eg,
  tg,
  ng,
  rg,
  ig,
  ag,
  og,
  sg,
  cg,
  lg,
  ug,
  dg,
  fg,
  pg,
  mg,
  hg,
  gg,
  _g,
  vg,
  yg,
  bg,
  xg,
  Sg,
  Cg,
  wg,
  Tg,
  Eg,
  Dg,
  Og,
  kg,
  Ag,
  jg,
  Mg,
  Ng,
  Pg,
  Fg,
  Ig,
  Lg,
  Rg,
  zg,
  Bg,
  Vg,
  Hg,
  Ug,
  Wg,
  Gg,
  Kg,
  qg,
  Jg,
  Yg,
  Xg,
  Zg,
  Qg,
  $g,
  e_,
  $,
  t_,
  n_,
  r_,
  i_,
  a_,
  o_,
  s_,
  c_,
  l_,
  u_,
  d_,
  f_,
  p_,
  m_,
  h_,
  g_,
  __,
  v_,
  y_,
  b_,
  x_,
  S_,
  C_,
  w_,
  T_,
  E_,
  D_,
  O_,
  k_,
  A_,
  j_,
  M_,
  N_,
  P_,
  F_,
  I_,
  L_,
  R_,
  z_,
  B_,
  V_,
  H_,
  U_,
  W_,
  G_,
  K_,
  q_,
  J_,
  Y_,
  X_,
  Z_,
  Q_,
  $_,
  ev,
  tv,
  nv,
  rv,
  iv,
  av,
  ov,
  sv,
  cv,
  lv,
  uv,
  dv,
  fv,
  pv,
  mv,
  hv,
  gv,
  _v,
  vv,
  yv,
  bv,
  xv,
  Sv,
  Cv,
  wv,
  Tv,
  Ev,
  Dv,
  Ov,
  kv,
  Av,
  jv,
  Mv,
  Nv,
  Pv,
  Fv,
  Iv,
  Lv,
  Rv,
  zv,
  Bv,
  Vv,
  Hv,
  Uv,
  Wv,
  Gv,
  Kv,
  qv,
  Jv,
  Yv,
  Xv,
  Zv,
  Qv,
  $v,
  ey,
  ty,
  ny,
  ry,
  iy,
  ay,
  oy,
  sy,
  cy,
  ly,
  uy,
  dy,
  fy,
  py,
  my,
  hy,
  gy,
  _y,
  vy,
  yy,
  by,
  xy,
  Sy,
  Cy,
  wy,
  Ty,
  Ey,
  Dy,
  Oy,
  ky,
  Ay,
  jy,
  My,
  Ny,
  Py,
  Fy,
  Iy,
  Ly,
  Ry,
  zy,
  By,
  Vy,
  Hy,
  Uy,
  Wy,
  Gy,
  Ky,
  qy,
  Jy,
  Yy,
  Xy,
  Zy,
  Qy,
  $y,
  eb,
  tb,
  nb,
  rb;
function ib() {
  return (ib = e(() => {
    (a(),
      de(),
      ut(),
      n(),
      O(),
      m(),
      (vp = /* @__PURE__ */ new Map()),
      (yp = /* @__PURE__ */ new Map()),
      (bp = /* @__PURE__ */ new Set()),
      (xp = `:`),
      (Sp = Xe ? void 0 : /* @__PURE__ */ new Set()),
      (Cp = `preload`),
      (wp = Object.keys),
      (Tp = `equals`),
      (Ep = /* @__PURE__ */ h.createContext({})),
      (Dp = /* @__PURE__ */ h.createContext({})),
      (Op = []),
      (kp = `default`),
      (Ap = { Pending: `pending`, Fulfilled: `fulfilled`, Rejected: `rejected` }),
      (jp = class e {
        resolver;
        cacheHash;
        static is(t) {
          return t instanceof e;
        }
        promiseState = Ap.Pending;
        preloadPromise;
        value;
        reason;
        get status() {
          return (this.preload(), this.state);
        }
        get state() {
          return this.promiseState;
        }
        constructor(e, t) {
          ((this.resolver = e), (this.cacheHash = t), t !== void 0 && ft(t, e));
        }
        then(e, t) {
          return this.promiseState === Ap.Fulfilled
            ? Promise.resolve(this.value).then(e, t)
            : this.promiseState === Ap.Rejected
              ? Promise.reject(this.reason).then(e, t)
              : this.readAsync().then(e, t);
        }
        preload() {
          if (this.promiseState !== Ap.Pending) return;
          if (this.preloadPromise) return this.preloadPromise;
          this.cacheHash !== void 0 && Sp !== void 0 && Sp.add(this.cacheHash);
          let e = (e) => {
              ((this.promiseState = Ap.Fulfilled), (this.value = e));
            },
            t = (e) => {
              ((this.promiseState = Ap.Rejected), (this.reason = e));
            },
            n;
          try {
            n = this.cacheHash && vp.has(this.cacheHash) ? vp.get(this.cacheHash) : this.resolver();
          } catch (e) {
            t(e);
            return;
          }
          if (!Le(n)) {
            e(n);
            return;
          }
          let r = n.then(e, t);
          return ((this.preloadPromise = r), r);
        }
        read = () => {
          if (this.promiseState === Ap.Fulfilled) return this.value;
          throw this.promiseState === Ap.Rejected
            ? this.reason
            : Error(`Need to call preload() before read()`);
        };
        async readAsync() {
          return this.readMaybeAsync();
        }
        readMaybeAsync() {
          let e = this.preload();
          return e ? e.then(this.read) : this.read();
        }
        use() {
          let e = this.preload();
          if (e) throw e;
          return this.read();
        }
      }),
      (Mp = 2 ** 32 - 1),
      (Np = Mp - 1),
      (Pp = typeof Uint8Array.fromBase64 == `function`),
      (Fp = typeof process == `object` && process.versions?.node !== void 0),
      (Ip = Pp ? Bt : Fp ? Vt : Ht),
      (Lp = Object.getOwnPropertyDescriptor(ArrayBuffer.prototype, `byteLength`).get),
      (Rp =
        typeof SharedArrayBuffer > `u`
          ? void 0
          : Object.getOwnPropertyDescriptor(SharedArrayBuffer.prototype, `byteLength`).get),
      (zp = /* @__PURE__ */ Object.freeze({
        fromPrimitive: (e) => e,
        fromISOString: (e) => new Date(e),
        fromStringValue: (e, t) =>
          e === `URL`
            ? new URL(t)
            : e === `URLSearchParams`
              ? new URLSearchParams(t)
              : Temporal[e.slice(9)].from(t),
        fromArrayBuffer: (e) => e,
        fromRegExpInfo: (e, t) => new RegExp(e, t),
        fromViewInfo: (e, t, n, r) => {
          try {
            Lp.call(t);
          } catch (e) {
            if (!Rp) throw e;
            Rp.call(t);
          }
          let i = globalThis[e];
          return n === void 0 ? new i(t) : new i(t, n, r);
        },
        box: (e) => Object(e),
        createArray: (e) => Array(e),
        createSparseArray: (e) => {
          let t = [];
          return ((t[Np] = void 0), delete t[Np], (t.length = e), t);
        },
        createObject: () => ({}),
        createNullPrototypeObject: () => Object.create(null),
        createSet: () => /* @__PURE__ */ new Set(),
        createMap: () => /* @__PURE__ */ new Map(),
        set: (e, t, n) => {
          e[t] = n;
        },
        addValue: (e, t) => {
          e.add(t);
        },
        addEntry: (e, t, n) => {
          e.set(t, n);
        },
      })),
      (Bp = /^[a-z0-9]+(?:-[a-z0-9]+)*$/u),
      (Vp = { QueryCache: 0, CollectionUtilsCache: 1 }),
      (Up = class {
        payload = Xt();
        isEmpty = !0;
        set(e, t, n) {
          (this.payload[e].set(t, n), (this.isEmpty = !1));
        }
        has(e, t) {
          return this.payload[e].has(t);
        }
        get(e, t) {
          return this.payload[e].get(t);
        }
        getPayload() {
          return this.isEmpty ? void 0 : this.payload;
        }
        clear() {
          for (let e of Object.values(this.payload)) e.clear();
          this.isEmpty = !0;
        }
      }),
      (Wp = Xe ? void 0 : new Up()),
      (Gp = Vp.CollectionUtilsCache),
      (Kp = /* @__PURE__ */ new WeakMap()),
      (qp = /* @__PURE__ */ k(void 0)),
      (Jp = class {
        collectionId;
        module;
        cacheMap = /* @__PURE__ */ new Map();
        constructor(e, t) {
          ((this.collectionId = t),
            (this.module = new jp(async () => {
              try {
                let t = await e();
                return (U(t, `Couldn't find CollectionUtils`), t);
              } catch (e) {
                console.error(ze(`Failed to import collection module.`, e));
                return;
              }
            })));
        }
        callUtilsMethod(e, t, n) {
          let r = en(n),
            i = tn(e, this.collectionId, r, t);
          if (this.cacheMap.has(i)) {
            let e = this.cacheMap.get(i)?.readMaybeAsync();
            if (Wp !== void 0) {
              if (Le(e)) return e.then((e) => (Wp.set(Gp, i, e), e));
              Wp.set(Gp, i, e);
            }
            return e;
          }
          if (Qt(Gp, i)) {
            let e = $t(Gp, i);
            return (this.cacheMap.set(i, new jp(() => e)), e);
          }
          let a = this.module.readMaybeAsync(),
            o = Le(a),
            s;
          try {
            s = o ? a.then((r) => r?.[e]?.(t, n)) : a?.[e]?.(t, n);
          } catch (e) {
            (console.error(ze(`Failed to call CollectionUtils method.`, e)), (s = void 0));
          }
          if (s === void 0) {
            (Wp !== void 0 && Wp.set(Gp, i, s), this.cacheMap.set(i, s));
            return;
          }
          let c = new jp(async () => {
            try {
              let e = Le(s) ? await s : s;
              return (Wp !== void 0 && Wp.set(Gp, i, e), e);
            } catch (e) {
              console.error(ze(`Failed to call CollectionUtils method.`, e));
              return;
            }
          });
          return (this.cacheMap.set(i, c), c.readMaybeAsync());
        }
        getSlugByRecordId(e, t) {
          return this.callUtilsMethod(`getSlugByRecordId`, e, t);
        }
        getRecordIdBySlug(e, t) {
          return this.callUtilsMethod(`getRecordIdBySlug`, e, t);
        }
        getContentLocaleIdByRecordId(e, t) {
          return this.callUtilsMethod(`getContentLocaleIdByRecordId`, e, t);
        }
      }),
      (Yp = /Mac/u),
      (Xp = /iPhone|iPod|iPad/iu),
      (Zp = /MacIntel/iu),
      (Qp = /Edg\//u),
      ($p = /Chrome/u),
      (em = /Google Inc/u),
      (tm = /Safari/u),
      (nm = /Apple Computer/u),
      (rm = /Firefox\/\d+\.\d+$/u),
      (im = /Version\/([\d.]+)/u),
      (am = /FramerX/u),
      (om = /tablet|iPad|Nexus 9/iu),
      (sm = /mobi/iu),
      (cm = 1e3 / 60),
      (lm = 40),
      (um = 500),
      (dm = /* @__PURE__ */ Promise.resolve()),
      (fm = 100),
      (pm = (e) => {
        R.read(e, !1, !0);
      }),
      (mm = /* @__PURE__ */ En(pm)),
      (hm = `framer_variant`),
      (gm = /* @__PURE__ */ RegExp(`:([a-z]\\w*)`, `gi`)),
      (_m = async () => {}),
      (vm = { contentLocale: null, activeLocale: null, locales: [], setLocale: _m }),
      (ym = /* @__PURE__ */ (() => {
        let e = h.createContext(vm);
        return ((e.displayName = `LocaleInfoContext`), e);
      })()),
      (bm = /* @__PURE__ */ (() => {
        let e = h.createContext(`ltr`);
        return ((e.displayName = `LayoutDirectionContext`), e);
      })()),
      (xm = !Ze),
      (Sm = !1),
      (Cm = /* @__PURE__ */ h.createContext({ global: void 0, routes: {} })),
      (wm = 10),
      (Tm = 1e4),
      (Em = (e) => `--view-transition-${e}`),
      (Dm = {
        makeKeyframe: (e, t, n) => {
          let r = 0;
          return (
            ((n === `exit` && e.angularDirection === `clockwise` && t === `start`) ||
              (n === `exit` && e.angularDirection === `counter-clockwise` && t === `end`) ||
              (n === `enter` && e.angularDirection === `counter-clockwise` && t === `start`) ||
              (n === `enter` && e.angularDirection === `clockwise` && t === `end`)) &&
              (r = (e.sweepAngle / 360) * 100),
            `${Em(`conic-offset`)}: ${r}%;`
          );
        },
        makeStyles: (e, t) => {
          let n = `var(${Em(`conic-offset`)})`,
            r =
              (t === `exit` && e.angularDirection === `clockwise`) ||
              (t === `enter` && e.angularDirection === `counter-clockwise`),
            i = r ? `transparent` : `black`,
            a = r ? `black` : `transparent`,
            o = `conic-gradient(from `;
          return (
            (o += `${e.angle}deg at ${e.x} ${e.y}, `),
            (o += `${i} 0%, ${i} ${n}, `),
            (o += `${a} ${n}, ${a} 100%)`),
            `mask-image: ${o}; -webkit-mask-image: ${o};`
          );
        },
        makePropertyRules: () => `
        @property ${Em(`conic-offset`)} {
            syntax: '<percentage>';
            initial-value: 0%;
            inherits: false;
        }
    `,
      }),
      (Om = {
        circle: {
          makeKeyframe: (e, t) => `${Em(`circle-progress`)}: ${t === `start` ? 0 : 1};`,
          makeStyles: (e) => {
            let t = `calc(100% * ${`var(${Em(`circle-progress`)})`})`,
              n = `radial-gradient(circle ${Jn(e)}px at ${e.x} ${e.y}, black ${t}, transparent ${t})`;
            return `mask-image: ${n}; -webkit-mask-image: ${n};`;
          },
          makePropertyRules: () => `
        @property ${Em(`circle-progress`)} {
            syntax: '<number>';
            initial-value: 0;
            inherits: false;
        }
    `,
        },
        conic: Dm,
        inset: {
          makeKeyframe: (e, t) =>
            t === `start`
              ? `clip-path: inset(${e.y} ${qn(e.x)} ${qn(e.y)} ${e.x} round ${e.round}px);`
              : `clip-path: inset(0 round 0);`,
        },
        blinds: {
          makeKeyframe: (e, t, n) => {
            let [, r] = Gn(e.width),
              i = `0${r}`;
            return (
              ((t === `start` && n === `exit`) || (t === `end` && n === `enter`)) && (i = e.width),
              `${Em(`blinds-width`)}: ${i};`
            );
          },
          makeStyles: (e, t) => {
            let n = `var(${Em(`blinds-width`)})`,
              r = t === `exit` ? `transparent` : `black`,
              i = t === `exit` ? `black` : `transparent`,
              a = `repeating-linear-gradient(`;
            return (
              (a += e.angle + 90 + `deg, `),
              (a += `${r} 0px, ${r} ${n}, `),
              (a += `${i} ${n}, ${i} ${e.width})`),
              `mask-image: ${a}; -webkit-mask-image: ${a};`
            );
          },
          makePropertyRules: () => `
            @property ${Em(`blinds-width`)} {
                syntax: '<length-percentage>';
                initial-value: 0px;
                inherits: false;
            }
        `,
        },
        wipe: {
          makeKeyframe: (e, t, n) => {
            let r = +((t === `start` && n === `exit`) || (t === `end` && n === `enter`));
            return `${Em(`wipe-offset`)}: ${r};`;
          },
          makeStyles: (e, t) => {
            let n = `var(${Em(`wipe-offset`)})`,
              r = t === `exit` ? `transparent` : `black`,
              i = t === `exit` ? `black` : `transparent`,
              a = `linear-gradient(`;
            return (
              (a += e.angle + 90 + `deg, `),
              (a += `${r} calc(calc(0% - ${e.width}) + calc(calc(100% + ${e.width}) * ${n})), `),
              (a += `${i} calc(calc(100% + ${e.width}) * ${n}))`),
              `mask-image: ${a}; -webkit-mask-image: ${a};`
            );
          },
          makePropertyRules: () => `
            @property ${Em(`wipe-offset`)} {
                syntax: '<number>';
                initial-value: 0;
                inherits: false;
            }
        `,
        },
      }),
      (km = {
        opacity: 1,
        x: `0px`,
        y: `0px`,
        scale: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        mask: void 0,
      }),
      (Am = `view-transition-styles`),
      (jm = {
        x: `0px`,
        y: `0px`,
        scale: 1,
        opacity: 1,
        rotate3d: !1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        mask: void 0,
        transition: {
          type: `tween`,
          delay: 0,
          duration: 0.2,
          ease: [0.27, 0, 0.51, 1],
          stiffness: 400,
          damping: 30,
          mass: 1,
        },
      }),
      (Mm = () => {}),
      (Pm = () => {
        let e = document.title;
        e &&
          (document.ariaNotify
            ? document.ariaNotify(e, { priority: `high` })
            : (Nm ||
                ((Nm = document.createElement(`div`)),
                Nm.setAttribute(`aria-live`, `assertive`),
                Nm.setAttribute(`aria-atomic`, `true`),
                (Nm.style.position = `absolute`),
                (Nm.style.transform = `scale(0)`),
                document.body.append(Nm)),
              setTimeout(() => {
                Nm.textContent = e;
              }, 60)));
      }),
      (Im =
        Xe &&
        typeof s.navigation?.back == `function` &&
        !(
          /* @__PURE__ */ (() => {
            if (o === void 0) return !1;
            let e = o.userAgent,
              t = e.indexOf(`Chrome/`),
              n = +e.slice(t + 7, e.indexOf(`.`, t));
            return n > 101 && n < 128;
          })()
        ) &&
        !pn()),
      (Lm = /[\s?#[\]@!$&'*+,;:="<>%{}|\\^`/]+/gu),
      (Rm = /* @__PURE__ */ h.createContext(null)),
      (zm = /* @__PURE__ */ (() => {
        let e = k(`preview`);
        return ((e.displayName = `RenderTargetEnvironmentContext`), e);
      })()),
      (Bm = typeof document < `u` ? f : A),
      (Vm = /* @__PURE__ */ new Set()),
      (Hm = /* @__PURE__ */ (() => {
        let e = k({ urlSearchParams: new URLSearchParams(), replaceSearchParams: async () => {} });
        return ((e.displayName = `URLSearchParamsContext`), e);
      })()),
      (Um = 46),
      (Wm = 47),
      (Gm = (e, t) => e.charCodeAt(t)),
      (Km = (e, t) => e.lastIndexOf(t)),
      (qm = (e, t, n) => e.slice(t, n)),
      (Jm = `/`),
      (Ym = (e) => e === Wm),
      (Xm = /* @__PURE__ */ new Set([`/404.html`, `/404`, `/404/`])),
      (Zm = `__f_replay`),
      (Qm =
        /* @__PURE__ */ `mousedown.mouseup.touchcancel.touchend.touchstart.auxclick.dblclick.pointercancel.pointerdown.pointerup.dragend.dragstart.drop.compositionend.compositionstart.keydown.keypress.keyup.input.textInput.copy.cut.paste.click.change.contextmenu.reset`.split(
          `.`
        )),
      ($m = (e) => {
        e.target?.closest?.(`#main`) &&
          (qr(e) ||
            (e.stopPropagation(), performance.mark(`framer-react-event-handling-prevented`)));
      }),
      (eh = !1),
      (th = class {
        markRenderStart = Xr(() => {
          performance.mark(`framer-hydration-start`);
        });
        markRenderEnd = Xr(() => {
          (performance.mark(`framer-hydration-render-end`),
            Zr(`framer-hydration-render`, `framer-hydration-start`, `framer-hydration-render-end`));
        });
        markUseInsertionEffectsStart = Xr(() => {
          performance.mark(`framer-hydration-insertion-effects-start`);
        });
        markUseInsertionEffectRouterStart = Xr(() => {
          performance.mark(`framer-hydration-router-insertion-effect`);
        });
        markUseInsertionEffectsEnd = Xr(() => {
          (performance.mark(`framer-hydration-insertion-effects-end`),
            Zr(
              `framer-hydration-insertion-effects`,
              `framer-hydration-insertion-effects-start`,
              `framer-hydration-insertion-effects-end`
            ));
        });
        markUseLayoutEffectsStart = Xr(() => {
          performance.mark(`framer-hydration-layout-effects-start`);
        });
        markRouterUseLayoutEffectStart = Xr(() => {
          performance.mark(`framer-hydration-router-layout-effect`);
        });
        markUseLayoutEffectsEnd = Xr(() => {
          (performance.mark(`framer-hydration-layout-effects-end`),
            Zr(
              `framer-hydration-layout-effects`,
              `framer-hydration-layout-effects-start`,
              `framer-hydration-layout-effects-end`
            ));
        });
        markUseEffectsStart = Xr(() => {
          performance.mark(`framer-hydration-effects-start`);
        });
        markUseEffectsRouterStart = Xr(() => {
          performance.mark(`framer-hydration-router-effect`);
        });
        markUseEffectsAreSynchronous = Xr(() => {
          performance.mark(`framer-hydration-effects-sync`);
        });
        markUseEffectsEnd = Xr(() => {
          (performance.mark(`framer-hydration-effects-end`),
            Zr(
              `framer-hydration-effects`,
              performance.getEntriesByName(`framer-hydration-first-paint`)[0]?.name ??
                performance.getEntriesByName(`framer-hydration-effects-start`)[0]?.name,
              `framer-hydration-effects-end`
            ));
        });
        markRafStart = Xr(() => {
          ((this.browserRendering.hasStarted = !0),
            performance.mark(`framer-hydration-browser-render-start`));
        });
        markRafEnd = Xr(() => {
          (performance.mark(`framer-hydration-browser-raf-end`),
            Zr(
              `framer-hydration-raf`,
              `framer-hydration-browser-render-start`,
              `framer-hydration-browser-raf-end`
            ));
        });
        markLayoutStylePaintEnd = Xr(() => {
          (performance.mark(`framer-hydration-first-paint`),
            Zr(
              `framer-hydration-time-to-first-paint`,
              `framer-hydration-start`,
              `framer-hydration-first-paint`
            ),
            Zr(
              `framer-hydration-browser-render`,
              `framer-hydration-browser-raf-end`,
              `framer-hydration-first-paint`
            ));
        });
        measureMutationEffects = Xr(() => {
          Zr(
            `framer-hydration-commit`,
            `framer-hydration-layout-effects-end`,
            `framer-hydration-effects-start`
          );
        });
        measureUnattributedHydrationOverhead = Xr(() => {
          Zr(
            `framer-hydration-uho`,
            performance.getEntriesByName(`framer-hydration-effects-end`)[0]?.name ??
              performance.getEntriesByName(`framer-hydration-layout-effects-end`)[0]?.name,
            `framer-hydration-browser-render-start`
          );
        });
        render = { markStart: () => this.markRenderStart(), markEnd: () => this.markRenderEnd() };
        mutationEffects = { measure: () => this.measureMutationEffects() };
        useInsertionEffects = {
          markStart: () => this.markUseInsertionEffectsStart(),
          markRouterStart: () => this.markUseInsertionEffectRouterStart(),
          markEnd: () => this.markUseInsertionEffectsEnd(),
        };
        useLayoutEffects = {
          markStart: () => this.markUseLayoutEffectsStart(),
          markRouterStart: () => this.markRouterUseLayoutEffectStart(),
          markEnd: () => this.markUseLayoutEffectsEnd(),
        };
        useEffects = {
          markStart: () => this.markUseEffectsStart(),
          markRouterStart: () => this.markUseEffectsRouterStart(),
          markEnd: () => this.markUseEffectsEnd(),
          markAreSynchronous: () => this.markUseEffectsAreSynchronous(),
        };
        browserRendering = {
          hasStarted: !1,
          requestAnimationFrame: {
            markStart: () => this.markRafStart(),
            markEnd: () => this.markRafEnd(),
          },
          layoutStylePaint: { markEnd: () => this.markLayoutStylePaintEnd() },
        };
        unattributedHydrationOverhead = {
          measure: () => this.measureUnattributedHydrationOverhead(),
        };
      }),
      (nh = !1),
      (rh = { Start: ni, End: ri }),
      (ih = class extends Error {}),
      (ah = class extends v {
        constructor(e) {
          (super(e), (this.state = { error: void 0, routerRenderKey: e.routerRenderKey }));
        }
        static getDerivedStateFromError(e) {
          return { error: e };
        }
        static getDerivedStateFromProps(e, t) {
          if (e.routerRenderKey !== t.routerRenderKey) {
            let n = { routerRenderKey: e.routerRenderKey };
            return (t.error && (n.error = void 0), n);
          }
          return null;
        }
        render() {
          if (this.state.error === void 0) return this.props.children;
          if (!(this.state.error instanceof ih)) throw this.state.error;
          let { notFoundPage: e, defaultPageStyle: t } = this.props;
          if (!e) throw this.state.error;
          return ii(e, t);
        }
      }),
      (oh = /* @__PURE__ */ Object.freeze([])),
      (ch = /* @__PURE__ */ new Set()),
      (lh = class {
        observers = /* @__PURE__ */ new Set();
        transactions = {};
        add(e) {
          this.observers.add(e);
          let t = !1;
          return () => {
            t || ((t = !0), this.remove(e));
          };
        }
        remove(e) {
          this.observers.delete(e);
        }
        notify(e, t) {
          if (t) {
            let n = this.transactions[t] || e;
            ((n.value = e.value), (this.transactions[t] = n));
          } else this.callObservers(e);
        }
        finishTransaction(e) {
          let t = this.transactions[e];
          return (delete this.transactions[e], this.callObservers(t, e));
        }
        callObservers(e, t) {
          let n = [];
          return (
            new Set(this.observers).forEach((r) => {
              typeof r == `function` ? r(e, t) : (r.update(e, t), n.push(r.finish));
            }),
            n
          );
        }
      }),
      (Y = /* @__PURE__ */ (() => {
        function e(e) {
          return (
            Ei(
              `Animatable()`,
              `2.0.0`,
              `the new animation API (https://www.framer.com/api/animation/)`
            ),
            Di(e) ? e : new fh(e)
          );
        }
        return (
          (e.transaction = (e) => {
            let t = Math.random(),
              n = /* @__PURE__ */ new Set();
            e((e, r) => {
              (e.set(r, t), n.add(e));
            }, t);
            let r = [];
            (n.forEach((e) => {
              r.push(...e.finishTransaction(t));
            }),
              r.forEach((e) => {
                e(t);
              }));
          }),
          (e.getNumber = (t, n = 0) => e.get(t, n)),
          (e.get = (e, t) => (e == null ? t : Di(e) ? e.get() : e)),
          (e.objectToValues = (e) => {
            if (!e) return e;
            let t = {};
            for (let n in e) {
              let r = e[n];
              t[n] = Di(r) ? r.get() : r;
            }
            return t;
          }),
          e
        );
      })()),
      (uh = `onUpdate`),
      (dh = `finishTransaction`),
      (fh = class {
        value;
        observers = new lh();
        constructor(e) {
          this.value = e;
        }
        static interpolationFor(e, t) {
          if (Di(e)) return Oi(e, t);
        }
        get() {
          return this.value;
        }
        set(e, t) {
          let n = this.value;
          (Di(e) && (e = e.get()), (this.value = e));
          let r = { value: e, oldValue: n };
          this.observers.notify(r, t);
        }
        finishTransaction(e) {
          return this.observers.finishTransaction(e);
        }
        onUpdate(e) {
          return this.observers.add(e);
        }
      }),
      (function (e) {
        ((e.isQuadrilateralPoints = (e) => e?.length === 4),
          (e.add = (...e) => e.reduce((e, t) => ({ x: e.x + t.x, y: e.y + t.y }), { x: 0, y: 0 })),
          (e.subtract = (e, t) => ({ x: e.x - t.x, y: e.y - t.y })),
          (e.multiply = (e, t) => ({ x: e.x * t, y: e.y * t })),
          (e.divide = (e, t) => ({ x: e.x / t, y: e.y / t })),
          (e.absolute = (e) => ({ x: Math.abs(e.x), y: Math.abs(e.y) })),
          (e.reverse = (e) => ({ x: e.x * -1, y: e.y * -1 })),
          (e.pixelAligned = (e, t = { x: 0, y: 0 }) => ({ x: Ai(e.x, t.x), y: Ai(e.y, t.y) })),
          (e.distance = (e, t) => {
            let n = Math.abs(e.x - t.x),
              r = Math.abs(e.y - t.y);
            return Math.sqrt(n * n + r * r);
          }),
          (e.angle = (e, t) => (Math.atan2(t.y - e.y, t.x - e.x) * 180) / Math.PI - 90),
          (e.angleFromX = (e, t) => (Math.atan2(t.y - e.y, t.x - e.x) * 180) / Math.PI),
          (e.isEqual = (e, t) => e.x === t.x && e.y === t.y),
          (e.rotationNormalizer = () => {
            let e;
            return (t) => {
              typeof e != `number` && (e = t);
              let n = e - t,
                r = Math.abs(n) + 180,
                i = Math.floor(r / 360);
              return (n < 180 && (t -= i * 360), n > 180 && (t += i * 360), (e = t), t);
            };
          }));
        function t(e, t) {
          return { x: (e.x + t.x) / 2, y: (e.y + t.y) / 2 };
        }
        e.center = t;
        function n(e) {
          let t = 0,
            n = 0;
          return (
            e.forEach((e) => {
              ((t += e.x), (n += e.y));
            }),
            { x: t / e.length, y: n / e.length }
          );
        }
        e.centroid = n;
        function r(e) {
          let t = Mi.centroid(e),
            n = /* @__PURE__ */ new Map();
          for (let r = 0; r < e.length; r++) {
            let i = e[r];
            i && n.set(i, Math.atan2(i.y - t.y, i.x - t.x));
          }
          return e.sort((e, t) => (n.get(e) ?? 0) - (n.get(t) ?? 0));
        }
        e.sortClockwise = r;
      })((Mi ||= {})),
      (ph = {
        aliceblue: `f0f8ff`,
        antiquewhite: `faebd7`,
        aqua: `0ff`,
        aquamarine: `7fffd4`,
        azure: `f0ffff`,
        beige: `f5f5dc`,
        bisque: `ffe4c4`,
        black: `000`,
        blanchedalmond: `ffebcd`,
        blue: `00f`,
        blueviolet: `8a2be2`,
        brown: `a52a2a`,
        burlywood: `deb887`,
        burntsienna: `ea7e5d`,
        cadetblue: `5f9ea0`,
        chartreuse: `7fff00`,
        chocolate: `d2691e`,
        coral: `ff7f50`,
        cornflowerblue: `6495ed`,
        cornsilk: `fff8dc`,
        crimson: `dc143c`,
        cyan: `0ff`,
        darkblue: `00008b`,
        darkcyan: `008b8b`,
        darkgoldenrod: `b8860b`,
        darkgray: `a9a9a9`,
        darkgreen: `006400`,
        darkgrey: `a9a9a9`,
        darkkhaki: `bdb76b`,
        darkmagenta: `8b008b`,
        darkolivegreen: `556b2f`,
        darkorange: `ff8c00`,
        darkorchid: `9932cc`,
        darkred: `8b0000`,
        darksalmon: `e9967a`,
        darkseagreen: `8fbc8f`,
        darkslateblue: `483d8b`,
        darkslategray: `2f4f4f`,
        darkslategrey: `2f4f4f`,
        darkturquoise: `00ced1`,
        darkviolet: `9400d3`,
        deeppink: `ff1493`,
        deepskyblue: `00bfff`,
        dimgray: `696969`,
        dimgrey: `696969`,
        dodgerblue: `1e90ff`,
        firebrick: `b22222`,
        floralwhite: `fffaf0`,
        forestgreen: `228b22`,
        fuchsia: `f0f`,
        gainsboro: `dcdcdc`,
        ghostwhite: `f8f8ff`,
        gold: `ffd700`,
        goldenrod: `daa520`,
        gray: `808080`,
        green: `008000`,
        greenyellow: `adff2f`,
        grey: `808080`,
        honeydew: `f0fff0`,
        hotpink: `ff69b4`,
        indianred: `cd5c5c`,
        indigo: `4b0082`,
        ivory: `fffff0`,
        khaki: `f0e68c`,
        lavender: `e6e6fa`,
        lavenderblush: `fff0f5`,
        lawngreen: `7cfc00`,
        lemonchiffon: `fffacd`,
        lightblue: `add8e6`,
        lightcoral: `f08080`,
        lightcyan: `e0ffff`,
        lightgoldenrodyellow: `fafad2`,
        lightgray: `d3d3d3`,
        lightgreen: `90ee90`,
        lightgrey: `d3d3d3`,
        lightpink: `ffb6c1`,
        lightsalmon: `ffa07a`,
        lightseagreen: `20b2aa`,
        lightskyblue: `87cefa`,
        lightslategray: `789`,
        lightslategrey: `789`,
        lightsteelblue: `b0c4de`,
        lightyellow: `ffffe0`,
        lime: `0f0`,
        limegreen: `32cd32`,
        linen: `faf0e6`,
        magenta: `f0f`,
        maroon: `800000`,
        mediumaquamarine: `66cdaa`,
        mediumblue: `0000cd`,
        mediumorchid: `ba55d3`,
        mediumpurple: `9370db`,
        mediumseagreen: `3cb371`,
        mediumslateblue: `7b68ee`,
        mediumspringgreen: `00fa9a`,
        mediumturquoise: `48d1cc`,
        mediumvioletred: `c71585`,
        midnightblue: `191970`,
        mintcream: `f5fffa`,
        mistyrose: `ffe4e1`,
        moccasin: `ffe4b5`,
        navajowhite: `ffdead`,
        navy: `000080`,
        oldlace: `fdf5e6`,
        olive: `808000`,
        olivedrab: `6b8e23`,
        orange: `ffa500`,
        orangered: `ff4500`,
        orchid: `da70d6`,
        palegoldenrod: `eee8aa`,
        palegreen: `98fb98`,
        paleturquoise: `afeeee`,
        palevioletred: `db7093`,
        papayawhip: `ffefd5`,
        peachpuff: `ffdab9`,
        peru: `cd853f`,
        pink: `ffc0cb`,
        plum: `dda0dd`,
        powderblue: `b0e0e6`,
        purple: `800080`,
        rebeccapurple: `663399`,
        red: `f00`,
        rosybrown: `bc8f8f`,
        royalblue: `4169e1`,
        saddlebrown: `8b4513`,
        salmon: `fa8072`,
        sandybrown: `f4a460`,
        seagreen: `2e8b57`,
        seashell: `fff5ee`,
        sienna: `a0522d`,
        silver: `c0c0c0`,
        skyblue: `87ceeb`,
        slateblue: `6a5acd`,
        slategray: `708090`,
        slategrey: `708090`,
        snow: `fffafa`,
        springgreen: `00ff7f`,
        steelblue: `4682b4`,
        tan: `d2b48c`,
        teal: `008080`,
        thistle: `d8bfd8`,
        tomato: `ff6347`,
        turquoise: `40e0d0`,
        violet: `ee82ee`,
        wheat: `f5deb3`,
        white: `fff`,
        whitesmoke: `f5f5f5`,
        yellow: `ff0`,
        yellowgreen: `9acd32`,
      }),
      (mh = class e {
        constructor() {
          ((this.hex = `#000000`),
            (this.rgb_r = 0),
            (this.rgb_g = 0),
            (this.rgb_b = 0),
            (this.xyz_x = 0),
            (this.xyz_y = 0),
            (this.xyz_z = 0),
            (this.luv_l = 0),
            (this.luv_u = 0),
            (this.luv_v = 0),
            (this.lch_l = 0),
            (this.lch_c = 0),
            (this.lch_h = 0),
            (this.hsluv_h = 0),
            (this.hsluv_s = 0),
            (this.hsluv_l = 0),
            (this.hpluv_h = 0),
            (this.hpluv_p = 0),
            (this.hpluv_l = 0),
            (this.r0s = 0),
            (this.r0i = 0),
            (this.r1s = 0),
            (this.r1i = 0),
            (this.g0s = 0),
            (this.g0i = 0),
            (this.g1s = 0),
            (this.g1i = 0),
            (this.b0s = 0),
            (this.b0i = 0),
            (this.b1s = 0),
            (this.b1i = 0));
        }
        static fromLinear(e) {
          return e <= 0.0031308 ? 12.92 * e : 1.055 * e ** (1 / 2.4) - 0.055;
        }
        static toLinear(e) {
          return e > 0.04045 ? ((e + 0.055) / 1.055) ** 2.4 : e / 12.92;
        }
        static yToL(t) {
          return t <= e.epsilon ? (t / e.refY) * e.kappa : 116 * (t / e.refY) ** (1 / 3) - 16;
        }
        static lToY(t) {
          return t <= 8 ? (e.refY * t) / e.kappa : e.refY * ((t + 16) / 116) ** 3;
        }
        static rgbChannelToHex(t) {
          let n = Math.round(t * 255),
            r = n % 16,
            i = ((n - r) / 16) | 0;
          return e.hexChars.charAt(i) + e.hexChars.charAt(r);
        }
        static hexToRgbChannel(t, n) {
          let r = e.hexChars.indexOf(t.charAt(n)),
            i = e.hexChars.indexOf(t.charAt(n + 1));
          return (r * 16 + i) / 255;
        }
        static distanceFromOriginAngle(e, t, n) {
          let r = t / (Math.sin(n) - e * Math.cos(n));
          return r < 0 ? 1 / 0 : r;
        }
        static distanceFromOrigin(e, t) {
          return Math.abs(t) / Math.sqrt(e ** 2 + 1);
        }
        static min6(e, t, n, r, i, a) {
          return Math.min(e, Math.min(t, Math.min(n, Math.min(r, Math.min(i, a)))));
        }
        rgbToHex() {
          ((this.hex = `#`),
            (this.hex += e.rgbChannelToHex(this.rgb_r)),
            (this.hex += e.rgbChannelToHex(this.rgb_g)),
            (this.hex += e.rgbChannelToHex(this.rgb_b)));
        }
        hexToRgb() {
          ((this.hex = this.hex.toLowerCase()),
            (this.rgb_r = e.hexToRgbChannel(this.hex, 1)),
            (this.rgb_g = e.hexToRgbChannel(this.hex, 3)),
            (this.rgb_b = e.hexToRgbChannel(this.hex, 5)));
        }
        xyzToRgb() {
          ((this.rgb_r = e.fromLinear(
            e.m_r0 * this.xyz_x + e.m_r1 * this.xyz_y + e.m_r2 * this.xyz_z
          )),
            (this.rgb_g = e.fromLinear(
              e.m_g0 * this.xyz_x + e.m_g1 * this.xyz_y + e.m_g2 * this.xyz_z
            )),
            (this.rgb_b = e.fromLinear(
              e.m_b0 * this.xyz_x + e.m_b1 * this.xyz_y + e.m_b2 * this.xyz_z
            )));
        }
        rgbToXyz() {
          let t = e.toLinear(this.rgb_r),
            n = e.toLinear(this.rgb_g),
            r = e.toLinear(this.rgb_b);
          ((this.xyz_x = 0.41239079926595 * t + 0.35758433938387 * n + 0.18048078840183 * r),
            (this.xyz_y = 0.21263900587151 * t + 0.71516867876775 * n + 0.072192315360733 * r),
            (this.xyz_z = 0.019330818715591 * t + 0.11919477979462 * n + 0.95053215224966 * r));
        }
        xyzToLuv() {
          let t = this.xyz_x + 15 * this.xyz_y + 3 * this.xyz_z,
            n = 4 * this.xyz_x,
            r = 9 * this.xyz_y;
          (t === 0 ? ((n = NaN), (r = NaN)) : ((n /= t), (r /= t)),
            (this.luv_l = e.yToL(this.xyz_y)),
            this.luv_l === 0
              ? ((this.luv_u = 0), (this.luv_v = 0))
              : ((this.luv_u = 13 * this.luv_l * (n - e.refU)),
                (this.luv_v = 13 * this.luv_l * (r - e.refV))));
        }
        luvToXyz() {
          if (this.luv_l === 0) {
            ((this.xyz_x = 0), (this.xyz_y = 0), (this.xyz_z = 0));
            return;
          }
          let t = this.luv_u / (13 * this.luv_l) + e.refU,
            n = this.luv_v / (13 * this.luv_l) + e.refV;
          ((this.xyz_y = e.lToY(this.luv_l)),
            (this.xyz_x = 0 - (9 * this.xyz_y * t) / ((t - 4) * n - t * n)),
            (this.xyz_z = (9 * this.xyz_y - 15 * n * this.xyz_y - n * this.xyz_x) / (3 * n)));
        }
        luvToLch() {
          if (
            ((this.lch_l = this.luv_l),
            (this.lch_c = Math.sqrt(this.luv_u * this.luv_u + this.luv_v * this.luv_v)),
            this.lch_c < 1e-8)
          )
            this.lch_h = 0;
          else {
            let e = Math.atan2(this.luv_v, this.luv_u);
            ((this.lch_h = (e * 180) / Math.PI), this.lch_h < 0 && (this.lch_h = 360 + this.lch_h));
          }
        }
        lchToLuv() {
          let e = (this.lch_h / 180) * Math.PI;
          ((this.luv_l = this.lch_l),
            (this.luv_u = Math.cos(e) * this.lch_c),
            (this.luv_v = Math.sin(e) * this.lch_c));
        }
        calculateBoundingLines(t) {
          let n = (t + 16) ** 3 / 1560896,
            r = n > e.epsilon ? n : t / e.kappa,
            i = r * (284517 * e.m_r0 - 94839 * e.m_r2),
            a = r * (838422 * e.m_r2 + 769860 * e.m_r1 + 731718 * e.m_r0),
            o = r * (632260 * e.m_r2 - 126452 * e.m_r1),
            s = r * (284517 * e.m_g0 - 94839 * e.m_g2),
            c = r * (838422 * e.m_g2 + 769860 * e.m_g1 + 731718 * e.m_g0),
            l = r * (632260 * e.m_g2 - 126452 * e.m_g1),
            u = r * (284517 * e.m_b0 - 94839 * e.m_b2),
            d = r * (838422 * e.m_b2 + 769860 * e.m_b1 + 731718 * e.m_b0),
            f = r * (632260 * e.m_b2 - 126452 * e.m_b1);
          ((this.r0s = i / o),
            (this.r0i = (a * t) / o),
            (this.r1s = i / (o + 126452)),
            (this.r1i = ((a - 769860) * t) / (o + 126452)),
            (this.g0s = s / l),
            (this.g0i = (c * t) / l),
            (this.g1s = s / (l + 126452)),
            (this.g1i = ((c - 769860) * t) / (l + 126452)),
            (this.b0s = u / f),
            (this.b0i = (d * t) / f),
            (this.b1s = u / (f + 126452)),
            (this.b1i = ((d - 769860) * t) / (f + 126452)));
        }
        calcMaxChromaHpluv() {
          let t = e.distanceFromOrigin(this.r0s, this.r0i),
            n = e.distanceFromOrigin(this.r1s, this.r1i),
            r = e.distanceFromOrigin(this.g0s, this.g0i),
            i = e.distanceFromOrigin(this.g1s, this.g1i),
            a = e.distanceFromOrigin(this.b0s, this.b0i),
            o = e.distanceFromOrigin(this.b1s, this.b1i);
          return e.min6(t, n, r, i, a, o);
        }
        calcMaxChromaHsluv(t) {
          let n = (t / 360) * Math.PI * 2,
            r = e.distanceFromOriginAngle(this.r0s, this.r0i, n),
            i = e.distanceFromOriginAngle(this.r1s, this.r1i, n),
            a = e.distanceFromOriginAngle(this.g0s, this.g0i, n),
            o = e.distanceFromOriginAngle(this.g1s, this.g1i, n),
            s = e.distanceFromOriginAngle(this.b0s, this.b0i, n),
            c = e.distanceFromOriginAngle(this.b1s, this.b1i, n);
          return e.min6(r, i, a, o, s, c);
        }
        hsluvToLch() {
          if (this.hsluv_l > 99.9999999) ((this.lch_l = 100), (this.lch_c = 0));
          else if (this.hsluv_l < 1e-8) ((this.lch_l = 0), (this.lch_c = 0));
          else {
            ((this.lch_l = this.hsluv_l), this.calculateBoundingLines(this.hsluv_l));
            let e = this.calcMaxChromaHsluv(this.hsluv_h);
            this.lch_c = (e / 100) * this.hsluv_s;
          }
          this.lch_h = this.hsluv_h;
        }
        lchToHsluv() {
          if (this.lch_l > 99.9999999) ((this.hsluv_s = 0), (this.hsluv_l = 100));
          else if (this.lch_l < 1e-8) ((this.hsluv_s = 0), (this.hsluv_l = 0));
          else {
            this.calculateBoundingLines(this.lch_l);
            let e = this.calcMaxChromaHsluv(this.lch_h);
            ((this.hsluv_s = (this.lch_c / e) * 100), (this.hsluv_l = this.lch_l));
          }
          this.hsluv_h = this.lch_h;
        }
        hpluvToLch() {
          if (this.hpluv_l > 99.9999999) ((this.lch_l = 100), (this.lch_c = 0));
          else if (this.hpluv_l < 1e-8) ((this.lch_l = 0), (this.lch_c = 0));
          else {
            ((this.lch_l = this.hpluv_l), this.calculateBoundingLines(this.hpluv_l));
            let e = this.calcMaxChromaHpluv();
            this.lch_c = (e / 100) * this.hpluv_p;
          }
          this.lch_h = this.hpluv_h;
        }
        lchToHpluv() {
          if (this.lch_l > 99.9999999) ((this.hpluv_p = 0), (this.hpluv_l = 100));
          else if (this.lch_l < 1e-8) ((this.hpluv_p = 0), (this.hpluv_l = 0));
          else {
            this.calculateBoundingLines(this.lch_l);
            let e = this.calcMaxChromaHpluv();
            ((this.hpluv_p = (this.lch_c / e) * 100), (this.hpluv_l = this.lch_l));
          }
          this.hpluv_h = this.lch_h;
        }
        hsluvToRgb() {
          (this.hsluvToLch(), this.lchToLuv(), this.luvToXyz(), this.xyzToRgb());
        }
        hpluvToRgb() {
          (this.hpluvToLch(), this.lchToLuv(), this.luvToXyz(), this.xyzToRgb());
        }
        hsluvToHex() {
          (this.hsluvToRgb(), this.rgbToHex());
        }
        hpluvToHex() {
          (this.hpluvToRgb(), this.rgbToHex());
        }
        rgbToHsluv() {
          (this.rgbToXyz(), this.xyzToLuv(), this.luvToLch(), this.lchToHpluv(), this.lchToHsluv());
        }
        rgbToHpluv() {
          (this.rgbToXyz(), this.xyzToLuv(), this.luvToLch(), this.lchToHpluv(), this.lchToHpluv());
        }
        hexToHsluv() {
          (this.hexToRgb(), this.rgbToHsluv());
        }
        hexToHpluv() {
          (this.hexToRgb(), this.rgbToHpluv());
        }
      }),
      (mh.hexChars = `0123456789abcdef`),
      (mh.refY = 1),
      (mh.refU = 0.19783000664283),
      (mh.refV = 0.46831999493879),
      (mh.kappa = 903.2962962),
      (mh.epsilon = 0.0088564516),
      (mh.m_r0 = 3.240969941904521),
      (mh.m_r1 = -1.537383177570093),
      (mh.m_r2 = -0.498610760293),
      (mh.m_g0 = -0.96924363628087),
      (mh.m_g1 = 1.87596750150772),
      (mh.m_g2 = 0.041555057407175),
      (mh.m_b0 = 0.055630079696993),
      (mh.m_b1 = -0.20397695888897),
      (mh.m_b2 = 1.056971514242878),
      (hh = /* @__PURE__ */ new mh()),
      (gh = /* @__PURE__ */ (() => {
        let e = `(?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?)`,
          t = `[\\s|\\(]+(` + e + `)[,|\\s]+(` + e + `)[,|\\s]+(` + e + `)\\s*\\)?`,
          n =
            `[\\s|\\(]+(` +
            e +
            `)[,|\\s]+(` +
            e +
            `)[,|\\s]+(` +
            e +
            `)[,|\\s]+(` +
            e +
            `)\\s*\\)?`;
        return {
          rgb: RegExp(`rgb` + t),
          rgba: RegExp(`rgba` + n),
          hsl: RegExp(`hsl` + t),
          hsla: RegExp(`hsla` + n),
          hsv: RegExp(`hsv` + t),
          hsva: RegExp(`hsva` + n),
          hex3: /^([\da-f])([\da-f])([\da-f])$/iu,
          hex6: /^([\da-f]{2})([\da-f]{2})([\da-f]{2})$/iu,
          hex4: /^#?([\da-f])([\da-f])([\da-f])([\da-f])$/iu,
          hex8: /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})([\da-f]{2})$/iu,
        };
      })()),
      (_h =
        /^color\(display-p3\s+(?<r>\d+\.\d+|\d+|\.\d+)\s+(?<g>\d+\.\d+|\d+|\.\d+)\s+(?<b>\d+\.\d+|\d+|\.\d+)(?:\s*\/\s*(?<a>\d+\.\d+|\d+|\.\d+))?\)$/u),
      (vh = (e) => {
        let { r: t, g: n, b: r, a: i } = na(e);
        return {
          x: 0.486570948648216 * t + 0.265667693169093 * n + 0.1982172852343625 * r,
          y: 0.2289745640697487 * t + 0.6917385218365062 * n + 0.079286914093745 * r,
          z: 0 * t + 0.0451133818589026 * n + 1.043944368900976 * r,
          a: i,
        };
      }),
      (yh = ({ x: e = 0, y: t = 0, z: n = 0, a: r = 1 }) =>
        ia({
          r: e * 3.2409699419045226 - t * 1.537383177570094 - 0.4986107602930034 * n,
          g: e * -0.9692436362808796 + t * 1.8759675015077204 + 0.0415550574071756 * n,
          b: e * 0.0556300796969936 - t * 0.2039769588889765 + 1.0569715142428784 * n,
          a: r,
        })),
      (bh = (e) => {
        let { r: t, g: n, b: r, a: i } = na(e);
        return {
          x: 0.4123907992659593 * t + 0.357584339383878 * n + 0.1804807884018343 * r,
          y: 0.2126390058715102 * t + 0.715168678767756 * n + 0.0721923153607337 * r,
          z: 0.0193308187155918 * t + 0.119194779794626 * n + 0.9505321522496607 * r,
          a: i,
        };
      }),
      (xh = ({ x: e = 0, y: t = 0, z: n = 0, a: r = 1 }) =>
        ia({
          r: e * 2.4934969119414263 - t * 0.9313836179191242 - 0.402710784450717 * n,
          g: e * -0.8294889695615749 + t * 1.7626640603183465 + 0.0236246858419436 * n,
          b: e * 0.0358458302437845 - t * 0.0761723892680418 + 0.9568845240076871 * n,
          a: r,
        })),
      (Sh = class e {
        format = `p3`;
        r;
        g;
        b;
        a;
        constructor(e) {
          ((this.r = e.r ?? 0), (this.g = e.g ?? 0), (this.b = e.b ?? 0), (this.a = e.a ?? 1));
        }
        hsv() {
          return aa(this);
        }
        rgb() {
          return la(this);
        }
        hsl() {
          return Hi(this.r, this.g, this.b);
        }
        toString(e = `p3`, t) {
          switch (e) {
            case `p3`: {
              let e = t?.r ?? this.r,
                n = t?.g ?? this.g,
                r = t?.b ?? this.b,
                i = t?.a ?? this.a;
              return i === 1
                ? `color(display-p3 ${e} ${n} ${r})`
                : `color(display-p3 ${e} ${n} ${r} / ${i})`;
            }
            case `srgb`: {
              let e = this.rgb(),
                n = Math.round(Math.max(0, Math.min(e.r, 1)) * 100) / 100,
                r = Math.round(Math.max(0, Math.min(e.g, 1)) * 100) / 100,
                i = Math.round(Math.max(0, Math.min(e.b, 1)) * 100) / 100,
                a = t?.r ?? n * 255,
                o = t?.g ?? r * 255,
                s = t?.b ?? i * 255,
                c = t?.a ?? e.a ?? 1;
              return c === 1 ? `rgb(${a}, ${o}, ${s})` : `rgba(${a}, ${o}, ${s}, ${c})`;
            }
          }
        }
        static isP3String(e) {
          return e.startsWith(`color(display-p3`);
        }
        static fromHSV(t, n = `p3`) {
          switch (n) {
            case `p3`:
              return new e(sa(t));
            case `srgb`:
              return new e(ca(sa(t)));
          }
        }
        static fromRGB(t) {
          return new e(
            ca({
              r: Math.round((t.r / 255) * 1e4) / 1e4,
              g: Math.round((t.g / 255) * 1e4) / 1e4,
              b: Math.round((t.b / 255) * 1e4) / 1e4,
              a: t.a ?? 1,
            })
          );
        }
        static fromRGBString(t) {
          let n = X(t);
          if (n) return e.fromRGB(n);
        }
        static fromString(t) {
          if (!e.isP3String(t)) return;
          let n = ea(t);
          if (n) return new e({ r: n.r, g: n.g, b: n.b, a: n.a });
        }
        static srgbFromValue(t) {
          if (!B(t)) return t;
          let n = e.fromString(t);
          return n ? n.toString(`srgb`) : t;
        }
        static multiplyAlpha(t, n) {
          return new e({ r: t.r, g: t.g, b: t.b, a: t.a * n });
        }
      }),
      (Ch = /* @__PURE__ */ new Map()),
      (X = /* @__PURE__ */ (() => {
        function e(n, r, i, a) {
          if (typeof n == `string`) {
            let r = Ch.get(n);
            return (
              r || ((r = t(n)), r === void 0 ? { ...e(`black`), isValid: !1 } : (Ch.set(n, r), r))
            );
          }
          let o = t(n, r, i, a);
          return o === void 0 ? { ...e(`black`), isValid: !1 } : o;
        }
        function t(t, n, r, i) {
          if (t === ``) return;
          let a = ua(t, n, r, i);
          if (a) {
            let n = {
              r: a.r,
              g: a.g,
              b: a.b,
              a: a.a,
              h: a.h,
              s: a.s,
              l: a.l,
              initialValue: typeof t == `string` && a.format !== `hsv` ? t : void 0,
              roundA: Math.round(100 * a.a) / 100,
              format: a.format,
              mix: e.mix,
              toValue: () => e.toRgbString(n),
            };
            return n;
          }
        }
        let n = {
          isRGB(e) {
            return e === `rgb` || e === `rgba`;
          },
          isHSL(e) {
            return e === `hsl` || e === `hsla`;
          },
        };
        ((e.inspect = (e, t) =>
          e.format === `hsl`
            ? `<${e.constructor.name} h:${e.h} s:${e.s} l:${e.l} a:${e.a}>`
            : e.format === `hex` || e.format === `name`
              ? `<${e.constructor.name} "${t}">`
              : `<${e.constructor.name} r:${e.r} g:${e.g} b:${e.b} a:${e.a}>`),
          (e.isColor = (t) => (typeof t == `string` ? e.isColorString(t) : e.isColorObject(t))),
          (e.isColorString = (e) => typeof e == `string` && Zi(e) !== !1),
          (e.isColorObject = (e) =>
            H(e) &&
            typeof e.r == `number` &&
            typeof e.g == `number` &&
            typeof e.b == `number` &&
            typeof e.h == `number` &&
            typeof e.s == `number` &&
            typeof e.l == `number` &&
            typeof e.a == `number` &&
            typeof e.roundA == `number` &&
            typeof e.format == `string`),
          (e.toString = (t) => e.toRgbString(t)),
          (e.toHex = (e, t = !1) => Vi(e.r, e.g, e.b, t)),
          (e.toHexString = (t, n = !1) => `#${e.toHex(t, n)}`),
          (e.isP3String = (e) => typeof e == `string` && Sh.isP3String(e)),
          (e.toRgbString = (e) =>
            e.a === 1
              ? `rgb(` + Math.round(e.r) + `, ` + Math.round(e.g) + `, ` + Math.round(e.b) + `)`
              : `rgba(` +
                Math.round(e.r) +
                `, ` +
                Math.round(e.g) +
                `, ` +
                Math.round(e.b) +
                `, ` +
                e.roundA +
                `)`),
          (e.toHusl = (e) => ({ ...Li(e.r, e.g, e.b), a: e.roundA })),
          (e.toHslString = (t) => {
            let n = e.toHsl(t),
              r = Math.round(n.h),
              i = Math.round(n.s * 100),
              a = Math.round(n.l * 100);
            return t.a === 1
              ? `hsl(` + r + `, ` + i + `%, ` + a + `%)`
              : `hsla(` + r + `, ` + i + `%, ` + a + `%, ` + t.roundA + `)`;
          }),
          (e.toHsv = (e) => {
            let t = Gi(e.r, e.g, e.b);
            return { h: t.h * 360, s: t.s, v: t.v, a: e.a };
          }),
          (e.toHsvString = (e) => {
            let t = Gi(e.r, e.g, e.b),
              n = Math.round(t.h * 360),
              r = Math.round(t.s * 100),
              i = Math.round(t.v * 100);
            return e.a === 1
              ? `hsv(` + n + `, ` + r + `%, ` + i + `%)`
              : `hsva(` + n + `, ` + r + `%, ` + i + `%, ` + e.roundA + `)`;
          }),
          (e.toName = (e) => {
            if (e.a === 0) return `transparent`;
            if (e.a < 1) return !1;
            let t = Vi(e.r, e.g, e.b, !0);
            for (let e of Object.keys(ph)) if (ph[e] === t) return e;
            return !1;
          }),
          (e.toHsl = (e) => ({ h: Math.round(e.h), s: e.s, l: e.l, a: e.a })),
          (e.toRgb = (e) => ({
            r: Math.round(e.r),
            g: Math.round(e.g),
            b: Math.round(e.b),
            a: e.a,
          })),
          (e.brighten = (t, n = 10) => {
            let r = e.toRgb(t);
            return (
              (r.r = Math.max(0, Math.min(255, r.r - Math.round(255 * -(n / 100))))),
              (r.g = Math.max(0, Math.min(255, r.g - Math.round(255 * -(n / 100))))),
              (r.b = Math.max(0, Math.min(255, r.b - Math.round(255 * -(n / 100))))),
              e(r)
            );
          }),
          (e.lighten = (t, n = 10) => {
            let r = e.toHsl(t);
            return ((r.l += n / 100), (r.l = Math.min(1, Math.max(0, r.l))), e(r));
          }),
          (e.darken = (t, n = 10) => {
            let r = e.toHsl(t);
            return ((r.l -= n / 100), (r.l = Math.min(1, Math.max(0, r.l))), e(r));
          }),
          (e.saturate = (t, n = 10) => {
            let r = e.toHsl(t);
            return ((r.s += n / 100), (r.s = Math.min(1, Math.max(0, r.s))), e(r));
          }),
          (e.desaturate = (t, n = 10) => {
            let r = e.toHsl(t);
            return ((r.s -= n / 100), (r.s = Math.min(1, Math.max(0, r.s))), e(r));
          }),
          (e.grayscale = (t) => e.desaturate(t, 100)),
          (e.hueRotate = (t, n) => {
            let r = e.toHsl(t);
            return ((r.h += n), (r.h = r.h > 360 ? r.h - 360 : r.h), e(r));
          }),
          (e.alpha = (t, n = 1) => e({ r: t.r, g: t.g, b: t.b, a: n })),
          (e.transparent = (t) => e.alpha(t, 0)),
          (e.multiplyAlpha = (t, n = 1) => e({ r: t.r, g: t.g, b: t.b, a: t.a * n })),
          (e.alphaComposite = (t, n) => {
            if (t.a === 1) return t;
            if (n.a < 1)
              throw Error(
                "Bottom color must be fully opaque for alpha blending, you should check and determine your own strategy for resolving alpha bottom layers, ie. `Color.alphaComposite(bottom, Color('white'))`"
              );
            return t.a === 0
              ? n
              : e({
                  r: Math.round(t.r * t.a + n.r * (1 - t.a)),
                  g: Math.round(t.g * t.a + n.g * (1 - t.a)),
                  b: Math.round(t.b * t.a + n.b * (1 - t.a)),
                  a: 1,
                });
          }),
          (e.interpolate = (t, n, r = `rgb`) => {
            if (!e.isColorObject(t) || !e.isColorObject(n))
              throw TypeError(`Both arguments for Color.interpolate must be Color objects`);
            return (i) => e.mixAsColor(t, n, i, !1, r);
          }),
          (e.mix = (t, n, { model: r = `rgb` } = {}) => {
            let i = typeof t == `string` ? e(t) : t,
              a = e.interpolate(i, n, r);
            return (t) => e.toRgbString(a(t));
          }),
          (e.mixAsColor = (t, r, i = 0.5, a = !1, o = `rgb`) => {
            let s = null;
            if (n.isRGB(o))
              s = e({
                r: Ni(i, [0, 1], [t.r, r.r], a),
                g: Ni(i, [0, 1], [t.g, r.g], a),
                b: Ni(i, [0, 1], [t.b, r.b], a),
                a: Ni(i, [0, 1], [t.a, r.a], a),
              });
            else {
              let c, l;
              (n.isHSL(o)
                ? ((c = e.toHsl(t)), (l = e.toHsl(r)))
                : ((c = e.toHusl(t)), (l = e.toHusl(r))),
                c.s === 0 ? (c.h = l.h) : l.s === 0 && (l.h = c.h));
              let u = c.h,
                d = l.h,
                f = d - u;
              f > 180 ? (f = d - 360 - u) : f < -180 && (f = d + 360 - u);
              let p = {
                h: Ni(i, [0, 1], [u, u + f], a),
                s: Ni(i, [0, 1], [c.s, l.s], a),
                l: Ni(i, [0, 1], [c.l, l.l], a),
                a: Ni(i, [0, 1], [t.a, r.a], a),
              };
              s = n.isHSL(o) ? e(p) : e(Ri(p.h, p.s, p.l, p.a));
            }
            return s;
          }),
          (e.random = (t = 1) => {
            function n() {
              return Math.floor(Math.random() * 255);
            }
            return e(`rgba(` + n() + `, ` + n() + `, ` + n() + `, ` + t + `)`);
          }),
          (e.grey = (t = 0.5, n = 1) => (
            (t = Math.floor(t * 255)),
            e(`rgba(` + t + `, ` + t + `, ` + t + `, ` + n + `)`)
          )),
          (e.gray = e.grey),
          (e.rgbToHsl = (e, t, n) => Hi(e, t, n)),
          (e.isValidColorProperty = (t, n) =>
            !(
              (t.toLowerCase().slice(-5) !== `color` && t !== `fill` && t !== `stroke`) ||
              typeof n != `string` ||
              !e.isColorString(n)
            )),
          (e.difference = (e, t) => {
            let n = (e.r + t.r) / 2,
              r = e.r - t.r,
              i = e.g - t.g,
              a = e.b - t.b,
              o = r ** 2,
              s = i ** 2,
              c = a ** 2;
            return Math.sqrt(2 * o + 4 * s + 3 * c + (n * (o - c)) / 256);
          }),
          (e.equal = (e, t, n = 0.1) =>
            !(
              Math.abs(e.r - t.r) >= n ||
              Math.abs(e.g - t.g) >= n ||
              Math.abs(e.b - t.b) >= n ||
              Math.abs(e.a - t.a) * 256 >= n
            )));
        function r(e) {
          e /= 255;
          let t = Math.abs(e);
          return t < 0.04045 ? e / 12.92 : (Math.sign(e) || 1) * ((t + 0.055) / 1.055) ** 2.4;
        }
        return (
          (e.luminance = (t) => {
            let { r: n, g: i, b: a } = e.toRgb(t);
            return 0.2126 * r(n) + 0.7152 * r(i) + 0.0722 * r(a);
          }),
          (e.contrast = (t, n) => {
            let r = e.luminance(t),
              i = e.luminance(n);
            return (Math.max(r, i) + 0.05) / (Math.min(r, i) + 0.05);
          }),
          e
        );
      })()),
      (wh = (e) => e instanceof we),
      (Th = /* @__PURE__ */ me((e, t) => {
        var n = Object.prototype.hasOwnProperty,
          r = `~`;
        function i() {}
        Object.create && ((i.prototype = Object.create(null)), new i().__proto__ || (r = !1));
        function a(e, t, n) {
          ((this.fn = e), (this.context = t), (this.once = n || !1));
        }
        function o(e, t, n, i, o) {
          if (typeof n != `function`) throw TypeError(`The listener must be a function`);
          var s = new a(n, i || e, o),
            c = r ? r + t : t;
          return (
            e._events[c]
              ? e._events[c].fn
                ? (e._events[c] = [e._events[c], s])
                : e._events[c].push(s)
              : ((e._events[c] = s), e._eventsCount++),
            e
          );
        }
        function s(e, t) {
          --e._eventsCount === 0 ? (e._events = new i()) : delete e._events[t];
        }
        function c() {
          ((this._events = new i()), (this._eventsCount = 0));
        }
        ((c.prototype.eventNames = function () {
          var e = [],
            t,
            i;
          if (this._eventsCount === 0) return e;
          for (i in (t = this._events)) n.call(t, i) && e.push(r ? i.slice(1) : i);
          return Object.getOwnPropertySymbols ? e.concat(Object.getOwnPropertySymbols(t)) : e;
        }),
          (c.prototype.listeners = function (e) {
            var t = r ? r + e : e,
              n = this._events[t];
            if (!n) return [];
            if (n.fn) return [n.fn];
            for (var i = 0, a = n.length, o = Array(a); i < a; i++) o[i] = n[i].fn;
            return o;
          }),
          (c.prototype.listenerCount = function (e) {
            var t = r ? r + e : e,
              n = this._events[t];
            return n ? (n.fn ? 1 : n.length) : 0;
          }),
          (c.prototype.emit = function (e, t, n, i, a, o) {
            var s = r ? r + e : e;
            if (!this._events[s]) return !1;
            var c = this._events[s],
              l = arguments.length,
              u,
              d;
            if (c.fn) {
              switch ((c.once && this.removeListener(e, c.fn, void 0, !0), l)) {
                case 1:
                  return (c.fn.call(c.context), !0);
                case 2:
                  return (c.fn.call(c.context, t), !0);
                case 3:
                  return (c.fn.call(c.context, t, n), !0);
                case 4:
                  return (c.fn.call(c.context, t, n, i), !0);
                case 5:
                  return (c.fn.call(c.context, t, n, i, a), !0);
                case 6:
                  return (c.fn.call(c.context, t, n, i, a, o), !0);
              }
              for (d = 1, u = Array(l - 1); d < l; d++) u[d - 1] = arguments[d];
              c.fn.apply(c.context, u);
            } else {
              var f = c.length,
                p;
              for (d = 0; d < f; d++)
                switch ((c[d].once && this.removeListener(e, c[d].fn, void 0, !0), l)) {
                  case 1:
                    c[d].fn.call(c[d].context);
                    break;
                  case 2:
                    c[d].fn.call(c[d].context, t);
                    break;
                  case 3:
                    c[d].fn.call(c[d].context, t, n);
                    break;
                  case 4:
                    c[d].fn.call(c[d].context, t, n, i);
                    break;
                  default:
                    if (!u) for (p = 1, u = Array(l - 1); p < l; p++) u[p - 1] = arguments[p];
                    c[d].fn.apply(c[d].context, u);
                }
            }
            return !0;
          }),
          (c.prototype.on = function (e, t, n) {
            return o(this, e, t, n, !1);
          }),
          (c.prototype.once = function (e, t, n) {
            return o(this, e, t, n, !0);
          }),
          (c.prototype.removeListener = function (e, t, n, i) {
            var a = r ? r + e : e;
            if (!this._events[a]) return this;
            if (!t) return (s(this, a), this);
            var o = this._events[a];
            if (o.fn) o.fn === t && (!i || o.once) && (!n || o.context === n) && s(this, a);
            else {
              for (var c = 0, l = [], u = o.length; c < u; c++)
                (o[c].fn !== t || (i && !o[c].once) || (n && o[c].context !== n)) && l.push(o[c]);
              l.length ? (this._events[a] = l.length === 1 ? l[0] : l) : s(this, a);
            }
            return this;
          }),
          (c.prototype.removeAllListeners = function (e) {
            var t;
            return (
              e
                ? ((t = r ? r + e : e), this._events[t] && s(this, t))
                : ((this._events = new i()), (this._eventsCount = 0)),
              this
            );
          }),
          (c.prototype.off = c.prototype.removeListener),
          (c.prototype.addListener = c.prototype.on),
          (c.prefixed = r),
          (c.EventEmitter = c),
          t !== void 0 && (t.exports = c));
      })),
      (Eh = Th().EventEmitter),
      (Dh = class {
        _emitter = new Eh();
        eventNames() {
          return this._emitter.eventNames();
        }
        eventListeners() {
          let e = {};
          for (let t of this._emitter.eventNames()) e[t] = this._emitter.listeners(t);
          return e;
        }
        on(e, t) {
          this.addEventListener(e, t, !1, !1, this);
        }
        off(e, t) {
          this.removeEventListeners(e, t);
        }
        once(e, t) {
          this.addEventListener(e, t, !0, !1, this);
        }
        unique(e, t) {
          this.addEventListener(e, t, !1, !0, this);
        }
        addEventListener(e, t, n, r, i) {
          if (r) {
            for (let e of this._emitter.eventNames()) if (t === this._emitter.listeners(e)) return;
          }
          n === !0 ? this._emitter.once(e, t, i) : this._emitter.addListener(e, t, i);
        }
        removeEventListeners(e, t) {
          e ? this._emitter.removeListener(e, t) : this.removeAllEventListeners();
        }
        removeAllEventListeners() {
          this._emitter.removeAllListeners();
        }
        countEventListeners(e) {
          if (e) return this._emitter.listeners(e).length;
          {
            let e = 0;
            for (let t of this._emitter.eventNames()) e += this._emitter.listeners(t).length;
            return e;
          }
        }
        emit(e, ...t) {
          this._emitter.emit(e, ...t);
        }
      }),
      (Oh = (e) => {
        setTimeout(e, 1 / 60);
      }),
      (kh = W.requestAnimationFrame || Oh),
      (Ah = (e) => kh(e)),
      (jh = 1 / 60),
      (Mh = class extends Dh {
        _started = !1;
        _frame = 0;
        _frameTasks = [];
        addFrameTask(e) {
          this._frameTasks.push(e);
        }
        _processFrameTasks() {
          let e = this._frameTasks,
            t = e.length;
          if (t !== 0) {
            for (let n = 0; n < t; n++) e[n]?.();
            e.length = 0;
          }
        }
        static set TimeStep(e) {
          jh = e;
        }
        static get TimeStep() {
          return jh;
        }
        constructor(e = !1) {
          (super(), e && this.start());
        }
        start() {
          return (this._started || ((this._frame = 0), (this._started = !0), Ah(this.tick)), this);
        }
        stop() {
          return ((this._started = !1), this);
        }
        get frame() {
          return this._frame;
        }
        get time() {
          return this._frame * jh;
        }
        tick = () => {
          this._started &&
            (Ah(this.tick),
            this.emit(`update`, this._frame, jh),
            this.emit(`render`, this._frame, jh),
            this._processFrameTasks(),
            this._frame++);
        };
      }),
      (Nh = /* @__PURE__ */ new Mh()),
      (Ph = (e) => ({
        correct: (t, { projectionDelta: n, treeScale: r }) => {
          if ((typeof t == `string` && (t = parseFloat(t)), t === 0)) return `0px`;
          let i = t;
          return (
            n && r && ((i = Math.round(t / n[e].scale / r[e])), (i = Math.max(i, 1))),
            i + `px`
          );
        },
      })),
      L({
        borderTopWidth: Ph(`y`),
        borderLeftWidth: Ph(`x`),
        borderRightWidth: Ph(`x`),
        borderBottomWidth: Ph(`y`),
      }),
      (Fh = /* @__PURE__ */ h.createContext({
        getLayoutId: (e) => null,
        persistLayoutIdCache: () => {},
        top: !1,
        enabled: !0,
      })),
      (Ih = {
        background: void 0,
        display: `flex`,
        flexDirection: `column`,
        justifyContent: `center`,
        alignItems: `center`,
        lineHeight: `1.4em`,
        textOverflow: `ellipsis`,
        overflow: `hidden`,
        minHeight: 0,
        width: `100%`,
        height: `100%`,
      }),
      (Lh = {
        ...Ih,
        border: `1px solid rgba(149, 149, 149, 0.15)`,
        borderRadius: 6,
        fontSize: `12px`,
        backgroundColor: `rgba(149, 149, 149, 0.1)`,
        color: `#a5a5a5`,
      }),
      (Rh = {
        overflow: `hidden`,
        whiteSpace: `nowrap`,
        textOverflow: `ellipsis`,
        maxWidth: `100%`,
        flexShrink: 0,
        padding: `0 10px`,
      }),
      (zh = { ...Rh, fontWeight: 500 }),
      (Bh = {
        ...Rh,
        whiteSpace: `pre`,
        maxHeight: `calc(50% - calc(20px * var(--framerInternalCanvas-canvasPlaceholderContentScaleFactor, 1)))`,
        WebkitMaskImage: `linear-gradient(to bottom, black 80%, transparent 100%)`,
      }),
      (Vh = (e) => e),
      (Hh =
        /^(?:children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|download|draggable|encType|enterKeyHint|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|[dkrxyz]|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y1|y2|yChannelSelector|zoomAndPan|for|class|autofocus|(?:[Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*)$/u),
      (Uh = /* #__PURE__ */ wa(
        (e) =>
          Hh.test(e) || (e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) < 91)
      )),
      (Wh = (e) => () => {
        Ti(e);
      }),
      (Gh = () => () => {}),
      (Kh = {
        imagePlaceholderSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="126" height="126"><path id="a" d="M126 0v21.584L21.584 126H0v-17.585L108.415 0H126Zm0 108.414V126h-17.586L126 108.414Zm0-84v39.171L63.585 126H24.414L126 24.414Zm0 42v39.17L105.584 126h-39.17L126 66.414ZM105.586 0 0 105.586V66.415L66.415 0h39.171Zm-42 0L0 63.586V24.415L24.415 0h39.171Zm-42 0L0 21.586V0h21.586Z" fill="rgb(136, 136, 136, 0.2)" fill-rule="evenodd"/></svg>`,
        useImageSource(e) {
          return e.src ?? ``;
        },
        useImageElement(e, n, r) {
          let i = Z.useImageSource(e, n, r);
          return t(() => {
            let t = new Image();
            return ((t.src = i), e.srcSet && (t.srcset = e.srcSet), t);
          }, [i, e.srcSet]);
        },
        canRenderOptimizedCanvasImage() {
          return !1;
        },
        fontStore: {
          isSelectorLoaded() {
            return !0;
          },
          async loadFonts() {
            return { newlyLoadedFontCount: 0 };
          },
          async loadWebFontsFromSelectors() {
            return [];
          },
          async loadMissingFonts() {},
        },
        isOnPageCanvas: !1,
      }),
      (qh = !1),
      (Z = /* @__PURE__ */ new Proxy(Kh, {
        get(e, t, n) {
          return Reflect.has(e, t)
            ? Reflect.get(e, t, n)
            : [`getLogger`].includes(String(t))
              ? Gh()
              : Wh(
                  qh
                    ? `${String(t)} is not available in this version of Framer.`
                    : `${String(t)} is only available inside of Framer. https://www.framer.com/`
                );
        },
      })),
      (Jh = {
        isSelectorLoaded(e) {
          return Z.fontStore.isSelectorLoaded(e);
        },
        loadFonts(e) {
          return Z.fontStore.loadFonts(e);
        },
        loadWebFontsFromSelectors(e) {
          return Z.fontStore.loadWebFontsFromSelectors(e);
        },
        loadMissingFonts(e, t) {
          return Z.fontStore.loadMissingFonts(e, t);
        },
      }),
      (Yh = { borderRadius: `inherit`, cornerShape: `inherit` }),
      (Xh = { position: `absolute`, ...Yh, top: 0, right: 0, bottom: 0, left: 0 }),
      (Zh = `src`),
      (Qh = {
        isImageObject: function (e) {
          return !e || typeof e == `string` ? !1 : typeof e == `object` && Zh in e;
        },
      }),
      ($h = /* @__PURE__ */ (() => {
        function e(e, t) {
          return { a: e, b: t };
        }
        return (
          (e.offset = (t, n) => {
            let r = Va(Mi.angleFromX(t.a, t.b)),
              i = n * Math.sin(r),
              a = n * Math.cos(r);
            return e({ x: t.a.x + i, y: t.a.y - a }, { x: t.b.x + i, y: t.b.y - a });
          }),
          (e.intersection = (e, t, n) => {
            let r = e.a.x,
              i = e.a.y,
              a = e.b.x,
              o = e.b.y,
              s = t.a.x,
              c = t.a.y,
              l = t.b.x,
              u = t.b.y,
              d = (l - s) * (c - i) - (u - c) * (s - r),
              f = (l - s) * (o - i) - (u - c) * (a - r),
              p = (a - r) * (c - i) - (o - i) * (s - r);
            if ((d === 0 && f === 0) || f === 0) return null;
            let m = d / f,
              h = p / f;
            return n && (m < 0 || m > 1 || h < 0 || h > 1)
              ? null
              : { x: r + m * (a - r), y: i + m * (o - i) };
          }),
          (e.intersectionAngle = (e, t) => {
            let n = e.b.x - e.a.x,
              r = e.b.y - e.a.y,
              i = t.b.x - t.a.x,
              a = t.b.y - t.a.y;
            return Math.atan2(n * a - r * i, n * i + r * a) * (180 / Math.PI);
          }),
          (e.isOrthogonal = (e) => e.a.x === e.b.x || e.a.y === e.b.y),
          (e.perpendicular = (t, n) => {
            let r = t.a.x - t.b.x,
              i = t.a.y - t.b.y;
            return e(Mi(n.x - i, n.y + r), n);
          }),
          (e.projectPoint = (t, n) => {
            let r = e.perpendicular(t, n);
            return e.intersection(t, r);
          }),
          (e.pointAtPercentDistance = (t, n) => {
            let r = e.distance(t),
              i = (n * r) / r;
            return { x: i * t.b.x + (1 - i) * t.a.x, y: i * t.b.y + (1 - i) * t.a.y };
          }),
          (e.distance = (e) => Mi.distance(e.a, e.b)),
          e
        );
      })()),
      (Q = {
        equals: function (e, t) {
          return e === t
            ? !0
            : !e || !t
              ? !1
              : e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
        },
        from: (e) => ({ x: e.x, y: e.y, width: e.width, height: e.height }),
        atOrigin: (e) => ({ x: 0, y: 0, width: e.width, height: e.height }),
        fromTwoPoints: (e, t) => ({
          x: Math.min(e.x, t.x),
          y: Math.min(e.y, t.y),
          width: Math.abs(e.x - t.x),
          height: Math.abs(e.y - t.y),
        }),
        fromRect: (e) => ({
          x: e.left,
          y: e.top,
          width: e.right - e.left,
          height: e.bottom - e.top,
        }),
        multiply: (e, t) => ({ x: e.x * t, y: e.y * t, width: e.width * t, height: e.height * t }),
        divide: (e, t) => Q.multiply(e, 1 / t),
        offset: (e, t) => {
          let n = typeof t.x == `number` ? t.x : 0,
            r = typeof t.y == `number` ? t.y : 0;
          return { ...e, x: e.x + n, y: e.y + r };
        },
        inflate: (e, t) => {
          if (t === 0) return e;
          let n = 2 * t;
          return { x: e.x - t, y: e.y - t, width: e.width + n, height: e.height + n };
        },
        pixelAligned: (e) => {
          let t = Math.round(e.x),
            n = Math.round(e.y),
            r = Math.round(e.x + e.width),
            i = Math.round(e.y + e.height);
          return { x: t, y: n, width: Math.max(r - t, 0), height: Math.max(i - n, 0) };
        },
        halfPixelAligned: (e) => {
          let t = Math.round(e.x * 2) / 2,
            n = Math.round(e.y * 2) / 2,
            r = Math.round((e.x + e.width) * 2) / 2,
            i = Math.round((e.y + e.height) * 2) / 2;
          return { x: t, y: n, width: Math.max(r - t, 1), height: Math.max(i - n, 1) };
        },
        round: (e, t = 0) => ({
          x: ki(e.x, t),
          y: ki(e.y, t),
          width: ki(e.width, t),
          height: ki(e.height, t),
        }),
        roundToOutside: (e) => {
          let t = Math.floor(e.x),
            n = Math.floor(e.y),
            r = Math.ceil(e.x + e.width),
            i = Math.ceil(e.y + e.height);
          return { x: t, y: n, width: Math.max(r - t, 0), height: Math.max(i - n, 0) };
        },
        minX: (e) => e.x,
        maxX: (e) => e.x + e.width,
        minY: (e) => e.y,
        maxY: (e) => e.y + e.height,
        positions: (e) => ({
          minX: e.x,
          midX: e.x + e.width / 2,
          maxX: Q.maxX(e),
          minY: e.y,
          midY: e.y + e.height / 2,
          maxY: Q.maxY(e),
        }),
        center: (e) => ({ x: e.x + e.width / 2, y: e.y + e.height / 2 }),
        boundingRectFromPoints: (e) => {
          let t = 1 / 0,
            n = -1 / 0,
            r = 1 / 0,
            i = -1 / 0;
          for (let a = 0; a < e.length; a++) {
            let o = e[a];
            ((t = Math.min(t, o.x)),
              (n = Math.max(n, o.x)),
              (r = Math.min(r, o.y)),
              (i = Math.max(i, o.y)));
          }
          return { x: t, y: r, width: n - t, height: i - r };
        },
        fromPoints: (e) => {
          let [t, n, r, i] = e,
            { x: a, y: o } = t;
          return { x: a, y: o, width: Mi.distance(t, n), height: Mi.distance(t, i) };
        },
        merge: (...e) => {
          let t = { x: Math.min(...e.map(Q.minX)), y: Math.min(...e.map(Q.minY)) },
            n = { x: Math.max(...e.map(Q.maxX)), y: Math.max(...e.map(Q.maxY)) };
          return Q.fromTwoPoints(t, n);
        },
        intersection: (e, t) => {
          let n = Math.max(e.x, t.x),
            r = Math.min(e.x + e.width, t.x + t.width),
            i = Math.max(e.y, t.y),
            a = Math.min(e.y + e.height, t.y + t.height);
          return { x: n, y: i, width: r - n, height: a - i };
        },
        points: (e) => [
          { x: Q.minX(e), y: Q.minY(e) },
          { x: Q.minX(e), y: Q.maxY(e) },
          { x: Q.maxX(e), y: Q.minY(e) },
          { x: Q.maxX(e), y: Q.maxY(e) },
        ],
        pointsAtOrigin: (e) => [
          { x: 0, y: 0 },
          { x: e.width, y: 0 },
          { x: e.width, y: e.height },
          { x: 0, y: e.height },
        ],
        transform: (e, t) => {
          let { x: n, y: r } = t.transformPoint({ x: e.x, y: e.y }),
            { x: i, y: a } = t.transformPoint({ x: e.x + e.width, y: e.y }),
            { x: o, y: s } = t.transformPoint({ x: e.x + e.width, y: e.y + e.height }),
            { x: c, y: l } = t.transformPoint({ x: e.x, y: e.y + e.height }),
            u = Math.min(n, i, o, c),
            d = Math.max(n, i, o, c) - u,
            f = Math.min(r, a, s, l);
          return { x: u, y: f, width: d, height: Math.max(r, a, s, l) - f };
        },
        containsPoint: (e, t) =>
          !(
            t.x < Q.minX(e) ||
            t.x > Q.maxX(e) ||
            t.y < Q.minY(e) ||
            t.y > Q.maxY(e) ||
            Number.isNaN(e.x) ||
            Number.isNaN(e.y)
          ),
        containsRect: (e, t) => {
          for (let n of Q.points(t)) if (!Q.containsPoint(e, n)) return !1;
          return !0;
        },
        toCSS: (e) => ({
          display: `block`,
          transform: `translate(${e.x}px, ${e.y}px)`,
          width: `${e.width}px`,
          height: `${e.height}px`,
        }),
        inset: (e, t) => ({
          x: e.x + t,
          y: e.y + t,
          width: Math.max(0, e.width - 2 * t),
          height: Math.max(0, e.height - 2 * t),
        }),
        intersects: (e, t) =>
          !(t.x >= Q.maxX(e) || Q.maxX(t) <= e.x || t.y >= Q.maxY(e) || Q.maxY(t) <= e.y),
        overlapHorizontally: (e, t) => {
          let n = Q.maxX(e),
            r = Q.maxX(t);
          return n > t.x && r > e.x;
        },
        overlapVertically: (e, t) => {
          let n = Q.maxY(e),
            r = Q.maxY(t);
          return n > t.y && r > e.y;
        },
        doesNotIntersect: (e, t) => !t.some((t) => Q.intersects(t, e)),
        isEqual: (e, t) => Q.equals(e, t),
        cornerPoints: (e) => {
          let t = e.x,
            n = e.x + e.width,
            r = e.y,
            i = e.y + e.height;
          return [
            { x: t, y: r },
            { x: n, y: r },
            { x: n, y: i },
            { x: t, y: i },
          ];
        },
        midPoints: (e) => {
          let t = e.x,
            n = e.x + e.width / 2,
            r = e.x + e.width,
            i = e.y,
            a = e.y + e.height / 2,
            o = e.y + e.height;
          return [
            { x: n, y: i },
            { x: r, y: a },
            { x: n, y: o },
            { x: t, y: a },
          ];
        },
        pointDistance: (e, t) => {
          let n = 0,
            r = 0;
          return (
            t.x < e.x ? (n = e.x - t.x) : t.x > Q.maxX(e) && (n = t.x - Q.maxX(e)),
            t.y < e.y ? (r = e.y - t.y) : t.y > Q.maxY(e) && (r = t.y - Q.maxY(e)),
            Mi.distance({ x: n, y: r }, { x: 0, y: 0 })
          );
        },
        delta: (e, t) => {
          let n = { x: Q.minX(e), y: Q.minY(e) },
            r = { x: Q.minX(t), y: Q.minY(t) };
          return { x: n.x - r.x, y: n.y - r.y };
        },
        withMinSize: (e, t) => {
          let { width: n, height: r } = t,
            i = e.width - n,
            a = e.height - r;
          return {
            width: Math.max(e.width, n),
            height: Math.max(e.height, r),
            x: e.width < n ? e.x + i / 2 : e.x,
            y: e.height < r ? e.y + a / 2 : e.y,
          };
        },
        anyPointsOutsideRect: (e, t) => {
          let n = Q.minX(e),
            r = Q.minY(e),
            i = Q.maxX(e),
            a = Q.maxY(e);
          for (let e of t) if (e.x < n || e.x > i || e.y < r || e.y > a) return !0;
          return !1;
        },
        edges: (e) => {
          let [t, n, r, i] = Q.cornerPoints(e);
          return [$h(t, n), $h(n, r), $h(r, i), $h(i, t)];
        },
        rebaseRectOnto: (e, t, n, r) => {
          let i = { ...e };
          switch (n) {
            case `bottom`:
            case `top`:
              switch (r) {
                case `start`:
                  i.x = t.x;
                  break;
                case `center`:
                  i.x = t.x + t.width / 2 - e.width / 2;
                  break;
                case `end`:
                  i.x = t.x + t.width - e.width;
                  break;
                default:
                  Be(r);
              }
              break;
            case `left`:
              i.x = t.x - e.width;
              break;
            case `right`:
              i.x = t.x + t.width;
              break;
            default:
              Be(n);
          }
          switch (n) {
            case `left`:
            case `right`:
              switch (r) {
                case `start`:
                  i.y = t.y;
                  break;
                case `center`:
                  i.y = t.y + t.height / 2 - e.height / 2;
                  break;
                case `end`:
                  i.y = t.y + t.height - e.height;
                  break;
                default:
                  Be(r);
              }
              break;
            case `top`:
              i.y = t.y - e.height;
              break;
            case `bottom`:
              i.y = t.y + t.height;
              break;
            default:
              Be(n);
          }
          return i;
        },
        constrain: (e, t) => {
          if (!t) return e;
          let n = Math.max(e.y, t.y);
          n = Math.min(n, t.y + t.height - e.height);
          let r = Math.max(e.x, t.x);
          return (
            (r = Math.min(r, t.x + t.width - e.width)),
            { x: r, y: n, width: e.width, height: e.height }
          );
        },
        closestEdge: (e, t) => {
          let n = Q.center(e),
            r = $h(t, n),
            i = Q.edges(e);
          for (let e = 0; e < i.length; e++) {
            let t = i[e];
            if (t && $h.intersection(r, t, !0)) {
              let n = eg[e];
              return (U(n, () => `Invalid edge name: ${JSON.stringify(eg)}`), { edge: t, name: n });
            }
          }
        },
        closestRect: (e, t) => {
          let n = 0,
            r = e[0];
          U(r, `Rect array is empty`);
          let i = Q.pointDistance(r, t);
          for (let a = 1; a < e.length; a += 1) {
            let o = e[a];
            U(o);
            let s = Q.pointDistance(o, t);
            if ((s < i && ((n = a), (r = o), (i = s)), i === 0)) break;
          }
          return { rect: r, index: n };
        },
      }),
      (eg = [`top`, `right`, `bottom`, `left`]),
      (tg = {
        quickfix: (e) => (
          (Ha(e.widthType) || Ha(e.heightType)) && (e.aspectRatio = null),
          K(e.aspectRatio) &&
            (e.left && e.right && (e.widthType = 0),
            e.top && e.bottom && (e.heightType = 0),
            e.left && e.right && e.top && e.bottom && (e.bottom = !1),
            e.widthType !== 0 && e.heightType !== 0 && (e.heightType = 0)),
          e.left &&
            e.right &&
            ((e.fixedSize || Ha(e.widthType) || K(e.maxWidth)) && (e.right = !1),
            (e.widthType = 0)),
          e.top &&
            e.bottom &&
            ((e.fixedSize || Ha(e.heightType) || K(e.maxHeight)) && (e.bottom = !1),
            (e.heightType = 0)),
          e
        ),
      }),
      (ng = {
        fromProperties: (e) => {
          let {
              left: t,
              right: n,
              top: r,
              bottom: i,
              width: a,
              height: o,
              centerX: s,
              centerY: c,
              aspectRatio: l,
              autoSize: u,
            } = e,
            d = tg.quickfix({
              left: K(t) || Di(t),
              right: K(n) || Di(n),
              top: K(r) || Di(r),
              bottom: K(i) || Di(i),
              widthType: Ua(a),
              heightType: Ua(o),
              aspectRatio: l || null,
              fixedSize: u === !0,
            }),
            f = null,
            p = null,
            m = 0,
            h = 0;
          if (d.widthType !== 0 && typeof a == `string`) {
            let e = parseFloat(a);
            a.endsWith(`fr`)
              ? ((m = 3), (f = e))
              : a === `auto`
                ? (m = 2)
                : ((m = 1), (f = e / 100));
          } else a !== void 0 && typeof a != `string` && (f = Y.getNumber(a));
          if (d.heightType !== 0 && typeof o == `string`) {
            let e = parseFloat(o);
            o.endsWith(`fr`)
              ? ((h = 3), (p = e))
              : o === `auto`
                ? (h = 2)
                : ((h = 1), (p = parseFloat(o) / 100));
          } else o !== void 0 && typeof o != `string` && (p = Y.getNumber(o));
          let g = 0.5,
            _ = 0.5;
          return (
            s && (g = parseFloat(s) / 100),
            c && (_ = parseFloat(c) / 100),
            {
              left: d.left ? Y.getNumber(t) : null,
              right: d.right ? Y.getNumber(n) : null,
              top: d.top ? Y.getNumber(r) : null,
              bottom: d.bottom ? Y.getNumber(i) : null,
              widthType: m,
              heightType: h,
              width: f,
              height: p,
              aspectRatio: d.aspectRatio || null,
              centerAnchorX: g,
              centerAnchorY: _,
            }
          );
        },
        toSize: (e, t, n, r) => {
          let i = null,
            a = null,
            o = t?.sizing ? Y.getNumber(t?.sizing.width) : null,
            s = t?.sizing ? Y.getNumber(t?.sizing.height) : null,
            c = Ya(e.left, e.right);
          if (o && K(c)) i = o - c;
          else if (n && Ha(e.widthType)) i = n.width;
          else if (K(e.width))
            switch (e.widthType) {
              case 0:
                i = e.width;
                break;
              case 3:
                i = r ? (r.freeSpaceInParent.width / r.freeSpaceUnitDivisor.width) * e.width : null;
                break;
              case 1:
              case 4:
                o && (i = o * e.width);
                break;
              case 2:
              case 5:
                break;
              default:
                Be(e.widthType);
            }
          let l = Ya(e.top, e.bottom);
          if (s && K(l)) a = s - l;
          else if (n && Ha(e.heightType)) a = n.height;
          else if (K(e.height))
            switch (e.heightType) {
              case 0:
                a = e.height;
                break;
              case 3:
                a = r
                  ? (r.freeSpaceInParent.height / r.freeSpaceUnitDivisor.height) * e.height
                  : null;
                break;
              case 1:
              case 4:
                s && (a = s * e.height);
                break;
              case 2:
              case 5:
                break;
              default:
                Be(e.heightType);
            }
          return Ja(i, a, e, { height: s ?? 0, width: o ?? 0 }, t?.viewport);
        },
        toRect: (e, t = null, n = null, r = !1, i = null) => {
          let a = e.left || 0,
            o = e.top || 0,
            { width: s, height: c } = ng.toSize(e, t, n, i),
            l = t?.positioning ?? null,
            u = l ? Y.getNumber(l.width) : null,
            d = l ? Y.getNumber(l.height) : null;
          (e.left === null
            ? u && e.right !== null
              ? (a = u - e.right - s)
              : u && (a = e.centerAnchorX * u - s / 2)
            : (a = e.left),
            e.top === null
              ? d && e.bottom !== null
                ? (o = d - e.bottom - c)
                : d && (o = e.centerAnchorY * d - c / 2)
              : (o = e.top));
          let f = { x: a, y: o, width: s, height: c };
          return r ? Q.pixelAligned(f) : f;
        },
      }),
      (rg = 200),
      (ig = 200),
      (ag = /* @__PURE__ */ h.createContext({ parentSize: 0 })),
      (og = (e) => {
        let t = ro(),
          { parentSize: n, children: r } = e,
          i = h.useMemo(() => ({ parentSize: n }), [ao(n), oo(n)]);
        return t === 1 ? r || null : /* @__PURE__ */ E(ag.Provider, { value: i, children: r });
      }),
      (sg = /* @__PURE__ */ h.createContext(void 0)),
      (cg = `style[data-framer-css-ssr-minified]`),
      (lg = /* #__PURE__ */ (() => {
        if (!hn()) return /* @__PURE__ */ new Set();
        let e = document.querySelector(cg)?.getAttribute(`data-framer-components`);
        return e ? new Set(e.split(` `)) : /* @__PURE__ */ new Set();
      })()),
      (ug = `data-framer-css-ssr`),
      (dg = (e, t, n) => (
        po() &&
          n !== void 0 &&
          !je(t) &&
          (Array.isArray(t)
            ? t
            : t.split(`
`)
          ).filter(Boolean),
        h.forwardRef((r, i) => {
          let { sheet: a, cache: o } = h.useContext(sg) ?? {},
            s = n;
          if (!hn()) {
            je(t) && (t = t(mo(), r));
            let e = Array.isArray(t)
              ? t.join(`
`)
              : t;
            pg.add(e, s);
          }
          return (
            S(() => {
              (s && lg.has(s)) ||
                (je(t)
                  ? t(mo(), r)
                  : Array.isArray(t)
                    ? t
                    : t.split(`
`)
                ).forEach((e) => e && He(e, a, o));
            }, []),
            /* @__PURE__ */ E(e, { ...r, ref: i })
          );
        })
      )),
      (fg = class {
        styles = /* @__PURE__ */ new Set();
        componentIds = /* @__PURE__ */ new Set();
        add(e, t) {
          (this.styles.add(e), t && this.componentIds.add(t));
        }
        getStyles() {
          return this.styles;
        }
        getComponentIds() {
          return this.componentIds;
        }
        clear() {
          (this.styles.clear(), this.componentIds.clear());
        }
      }),
      (pg = /* @__PURE__ */ new fg()),
      (gg = /* @__PURE__ */ fn()),
      (_g = /* @__PURE__ */ h.createContext(!1)),
      (vg = `0.000001px`),
      (yg = ` translateZ(${vg})`),
      (bg = _n() || pn() || vn()),
      (xg = /* @__PURE__ */ (() => {
        class e extends v {
          static defaultProps = {};
          static applyWillChange(e, t, n) {
            e.willChangeTransform && (n ? Ao(t) : jo(t));
          }
          layerElement = null;
          setLayerElement = (e) => {
            this.layerElement = e;
          };
          shouldComponentUpdate(e, t) {
            return e._needsMeasure || this.state !== t || !Ot(this.props, e);
          }
          componentDidUpdate(e) {
            Vh(this.props).clip &&
              Vh(this.props).radius === 0 &&
              Vh(e).radius !== 0 &&
              No(this.layerElement, `overflow`, `hidden`, !1);
          }
        }
        return e;
      })()),
      (Sg = (e) => {
        let t = 0,
          n,
          r;
        if (e.length === 0) return t;
        for (n = 0; n < e.length; n++) ((r = e.charCodeAt(n)), (t = (t << 5) - t + r), (t |= 0));
        return t;
      }),
      (Cg = {
        hueRotate: (e, t) => X.toHslString(X.hueRotate(X(e), t)),
        setAlpha: (e, t) => X.toRgbString(X.alpha(X(e), t)),
        getAlpha: (e) => {
          let t = Zi(e);
          return t ? t.a : 1;
        },
        multiplyAlpha: (e, t) => X.toRgbString(X.multiplyAlpha(X(e), t)),
        toHexValue: (e) => X.toHex(X(e)).toUpperCase(),
        toHex: (e) => X.toHexString(X(e)).toUpperCase(),
        toRgb: (e) => X.toRgb(X(e)),
        toRgbString: (e) => X.toRgbString(X(e)),
        toHSV: (e) => X.toHsv(X(e)),
        toHSL: (e) => X.toHsl(X(e)),
        toHslString: (e) => X.toHslString(X(e)),
        toHsvString: (e) => X.toHsvString(X(e)),
        hsvToHSLString: (e) => X.toHslString(X(zi(e.h, e.s, e.v, e.a))),
        hsvToHexValue: (e) => X.toHex(X(zi(e.h, e.s, e.v, e.a))).toUpperCase(),
        hsvToHex: (e) => X.toHexString(X(zi(e.h, e.s, e.v, e.a))).toUpperCase(),
        hsvToRgbString: (e) => X.toRgbString(X(zi(e.h, e.s, e.v, e.a))),
        hsvToString: (e) => zi(e.h, e.s, e.v),
        rgbaToString: (e) => X.toRgbString(X(e)),
        rgbToHexValue: (e) => X.toHex(X(e)),
        rgbToHexString: (e) => X.toHexString(X(e)),
        hslToString: (e) => X.toHslString(X(e)),
        hslToRgbString: (e) => X.toRgbString(X(e)),
        toColorPickerSquare: (e) => X.toRgbString(X({ h: e, s: 1, l: 0.5, a: 1 })),
        isValid: (e) => X(e).isValid !== !1,
        equals: (e, t) =>
          X.isP3String(e) || X.isP3String(t)
            ? e === t
            : (typeof e == `string` && (e = X(e)),
              typeof t == `string` && (t = X(t)),
              X.equal(e, t)),
        toHexOrRgbaString: (e) => {
          let t = X(e);
          return t.a === 1 ? X.toHexString(t) : X.toRgbString(t);
        },
        toFormatString: (e) => (X.isP3String(e) ? e : X.toRgbString(X(e))),
      }),
      (wg = /var\(.+\)/u),
      (Tg = /* @__PURE__ */ new Map()),
      (Eg = [`stops`]),
      (Dg = [`start`, `end`]),
      (Og = [`angle`, `alpha`]),
      (kg = {
        isLinearGradient: (e) => H(e) && Og.every((t) => t in e) && (Vo(e) || Bo(e)),
        hash: (e) => e.angle ^ zo(e, e.alpha),
        toCSS: (e, t, n) => {
          let r = Ro(e, e.alpha),
            i = t === void 0 ? e.angle : t;
          return `linear-gradient(${Math.round(i)}deg, ${r.map((e) => `${n?.(e.value) ?? e.value} ${e.position * 100}%`).join(`, `)})`;
        },
      }),
      (Ag = [`widthFactor`, `heightFactor`, `centerAnchorX`, `centerAnchorY`, `alpha`]),
      (jg = {
        isRadialGradient: (e) => H(e) && Ag.every((t) => t in e) && (Vo(e) || Bo(e)),
        hash: (e) =>
          e.centerAnchorX ^ e.centerAnchorY ^ e.widthFactor ^ e.heightFactor ^ zo(e, e.alpha),
        toCSS: (e, t) => {
          let { alpha: n, widthFactor: r, heightFactor: i, centerAnchorX: a, centerAnchorY: o } = e,
            s = Ro(e, n),
            c = s.map((e, n) => {
              let r = s[n + 1],
                i = e.position === 1 && r?.position === 1 ? e.position - 1e-4 : e.position;
              return `${t?.(e.value) ?? e.value} ${i * 100}%`;
            });
          return `radial-gradient(${r * 100}% ${i * 100}% at ${a * 100}% ${o * 100}%, ${c.join(`, `)})`;
        },
      }),
      (Mg = [
        `onClick`,
        `onDoubleClick`,
        `onMouse`,
        `onMouseDown`,
        `onMouseUp`,
        `onTapDown`,
        `onTap`,
        `onTapUp`,
        `onPointer`,
        `onPointerDown`,
        `onPointerUp`,
        `onTouch`,
        `onTouchDown`,
        `onTouchUp`,
      ]),
      (Ng = /* @__PURE__ */ new Set([...Mg, ...Mg.map((e) => `${e}Capture`)])),
      (Pg = `overflow`),
      (Fg = { x: 0, y: 0, width: 200, height: 200 }),
      (Ig = /* @__PURE__ */ new Set([
        `width`,
        `height`,
        `opacity`,
        `overflow`,
        `radius`,
        `background`,
        `color`,
        `x`,
        `y`,
        `z`,
        `rotate`,
        `rotateX`,
        `rotateY`,
        `rotateZ`,
        `scale`,
        `scaleX`,
        `scaleY`,
        `skew`,
        `skewX`,
        `skewY`,
        `originX`,
        `originY`,
        `originZ`,
      ])),
      (Lg = /* @__PURE__ */ D(function (e, t) {
        let { name: n, center: r, border: i, _border: a, __portal: o } = e,
          { props: s, children: c } = xo(e),
          l = Qo(s),
          u = Co(e),
          d = qo(e),
          f = N(null),
          p = t ?? f,
          m = {
            "data-framer-component-type": e.componentType ?? `Frame`,
            "data-framer-cursor": d,
            "data-framer-highlight": d === `pointer` || void 0,
            "data-layoutid": u,
            "data-framer-offset-parent-id": Vh(e)[`data-framer-offset-parent-id`],
          };
        !$o(e) && n && (Vh(m)[`data-framer-name`] = n);
        let [h, _] = Zo(s),
          v = Xo(s),
          y = lo(v),
          b = r && !(_ && !y && Za(v)) ? r : void 0;
        (b ? (l.transformTemplate ||= So(r)) : (l.transformTemplate ||= void 0),
          Object.assign(m, yo(b, s.style)),
          Oo(e, p));
        let x = La(e),
          S = es(s, v, _, C(_g)),
          T = so(
            /* @__PURE__ */ w(g, {
              children: [
                x
                  ? /* @__PURE__ */ E(Na, {
                      alt: e.alt ?? ``,
                      image: x,
                      containerSize: _ ?? void 0,
                      nodeId: e.id && bo(e.id),
                      layoutId: u,
                    })
                  : null,
                c,
                /* @__PURE__ */ E(Fa, { ...a, border: i, layoutId: u }),
              ],
            }),
            S
          ),
          D = fo(e.as),
          O = uo(x);
        return (
          e.fitImageDimension &&
            O &&
            ((h[e.fitImageDimension] = `auto`), (h.aspectRatio = O.width / O.height)),
          /* @__PURE__ */ w(D, { ...m, ...l, layoutId: u, style: h, ref: p, children: [T, o] })
        );
      })),
      (Rg = /* @__PURE__ */ _o(
        /* @__PURE__ */ D(function (e, t) {
          let { visible: n = !0 } = e;
          return n ? /* @__PURE__ */ E(Lg, { ...e, ref: t }) : null;
        })
      )),
      (zg = `__LAYOUT_TREE_ROOT`),
      (Bg = /* @__PURE__ */ h.createContext({
        schedulePromoteTree: () => {},
        scheduleProjectionDidUpdate: () => {},
        initLead: () => {},
      })),
      (Vg = class extends v {
        shouldAnimate = !1;
        transition;
        lead;
        follow;
        scheduledPromotion = !1;
        scheduledDidUpdate = !1;
        getSnapshotBeforeUpdate() {
          if (!this.scheduledPromotion || !this.lead || !this.follow) return null;
          let e = this.lead?.layoutMaybeMutated && !this.shouldAnimate;
          return (
            this.lead.projectionNodes.forEach((t) => {
              t?.promote({
                needsReset: e,
                transition: this.shouldAnimate ? this.transition : void 0,
                preserveFollowOpacity:
                  t.options.layoutId === `__LAYOUT_TREE_ROOT` && !this.follow?.isExiting,
              });
            }),
            this.shouldAnimate
              ? (this.follow.layoutMaybeMutated = !0)
              : this.scheduleProjectionDidUpdate(),
            (this.lead.layoutMaybeMutated = !1),
            (this.transition = void 0),
            (this.scheduledPromotion = !1),
            null
          );
        }
        componentDidUpdate() {
          if (!this.lead) return null;
          this.scheduledDidUpdate &&= (this.lead.rootProjectionNode?.root?.didUpdate(), !1);
        }
        scheduleProjectionDidUpdate = () => {
          this.scheduledDidUpdate = !0;
        };
        schedulePromoteTree = (e, t, n) => {
          ((this.follow = this.lead),
            (this.shouldAnimate = n),
            (this.lead = e),
            (this.transition = t),
            (this.scheduledPromotion = !0));
        };
        initLead = (e, t) => {
          ((this.follow = this.lead),
            (this.lead = e),
            this.follow && t && (this.follow.layoutMaybeMutated = !0));
        };
        sharedLayoutContext = {
          schedulePromoteTree: this.schedulePromoteTree,
          scheduleProjectionDidUpdate: this.scheduleProjectionDidUpdate,
          initLead: this.initLead,
        };
        render() {
          return /* @__PURE__ */ E(Bg.Provider, {
            value: this.sharedLayoutContext,
            children: this.props.children,
          });
        }
      }),
      (Hg = { width: `100%`, height: `100%`, backgroundColor: `none` }),
      (Ug = class {
        sharedIntersectionObserver;
        callbacks = /* @__PURE__ */ new WeakMap();
        constructor(e) {
          this.sharedIntersectionObserver = new IntersectionObserver(
            this.intersectionObserverCallback.bind(this),
            e
          );
        }
        intersectionObserverCallback(e, t) {
          for (let n of e) {
            let e = this.callbacks.get(n.target);
            e && e(n, t);
          }
        }
        observeElementWithCallback(e, t) {
          this.sharedIntersectionObserver &&
            (this.sharedIntersectionObserver.observe(e), this.callbacks.set(e, t));
        }
        unobserve(e) {
          this.sharedIntersectionObserver &&
            (this.sharedIntersectionObserver.unobserve(e), this.callbacks.delete(e));
        }
        get root() {
          return this.sharedIntersectionObserver?.root;
        }
      }),
      (Wg = /* @__PURE__ */ k(/* @__PURE__ */ new Map())),
      (Gg = /* @__PURE__ */ h.createContext(null)),
      (Kg = class extends v {
        layoutMaybeMutated = !1;
        projectionNodes = /* @__PURE__ */ new Map();
        rootProjectionNode;
        isExiting;
        componentDidMount() {
          this.props.isLead &&
            this.props.sharedLayoutContext.initLead(this, !!this.props.animatesLayout);
        }
        shouldComponentUpdate(e) {
          let {
            isLead: t,
            isExiting: n,
            isOverlayed: r,
            animatesLayout: i,
            transition: a,
            sharedLayoutContext: o,
          } = e;
          if (((this.isExiting = n), t === void 0)) return !0;
          let s = !this.props.isLead && t,
            c = this.props.isExiting && !n,
            l = s || c,
            u = !!this.props.isLead && !t,
            d = this.props.isOverlayed !== r;
          return (
            (l || u) && this.projectionNodes.forEach((e) => e?.willUpdate()),
            l ? o.schedulePromoteTree(this, a, !!i) : d && o.scheduleProjectionDidUpdate(),
            !!l && !!i
          );
        }
        shouldPreserveFollowOpacity = (e) =>
          e.options.layoutId === `__LAYOUT_TREE_ROOT` && !this.props.isExiting;
        switchLayoutGroupContext = {
          register: (e) => this.addChild(e),
          deregister: (e) => this.removeChild(e),
          transition:
            this.props.isLead !== void 0 && this.props.animatesLayout
              ? this.props.transition
              : void 0,
          shouldPreserveFollowOpacity: this.shouldPreserveFollowOpacity,
        };
        addChild(e) {
          let t = e.options.layoutId;
          t && (this.projectionNodes.set(t, e), this.setRootChild(e));
        }
        setRootChild(e) {
          if (!this.rootProjectionNode) return (this.rootProjectionNode = e);
          this.rootProjectionNode =
            this.rootProjectionNode.depth < e.depth ? this.rootProjectionNode : e;
        }
        removeChild(e) {
          let t = e.options.layoutId;
          t && this.projectionNodes.delete(t);
        }
        render() {
          return /* @__PURE__ */ E(z.Provider, {
            value: this.switchLayoutGroupContext,
            children: this.props.children,
          });
        }
      }),
      (qg = (e) => {
        let t = h.useContext(Bg);
        return /* @__PURE__ */ E(Kg, { ...e, sharedLayoutContext: t });
      }),
      (Jg = /* @__PURE__ */ h.createContext(!0)),
      (Yg = /* @__PURE__ */ k({ register: () => {}, deregister: () => {} })),
      (Xg = ({ isCurrent: e, isOverlayed: t, children: n }) => {
        let i = us(),
          a = r(
            (e) => {
              i.has(e)
                ? console.warn(`NavigationTargetWrapper: already registered`)
                : i.set(e, void 0);
            },
            [i]
          ),
          o = r(
            (e) => {
              (i.get(e)?.(), i.delete(e));
            },
            [i]
          ),
          s = N({ register: a, deregister: o }).current;
        return (
          A(
            () => (
              i.forEach((n, r) => {
                let a = r(e, t);
                i.set(r, je(a) ? a : void 0);
              }),
              () => {
                i.forEach((e, t) => {
                  e && (e(), i.set(t, void 0));
                });
              }
            ),
            [e, t, i]
          ),
          /* @__PURE__ */ E(Yg.Provider, { value: s, children: n })
        );
      }),
      (Zg = /* @__PURE__ */ h.memo(function ({
        isLayeredContainer: e,
        isCurrent: t,
        isPrevious: n,
        isOverlayed: r = !1,
        visible: i,
        transitionProps: a,
        children: o,
        backdropColor: s,
        onTapBackdrop: c,
        backfaceVisible: l,
        exitBackfaceVisible: u,
        animation: d,
        exitAnimation: f,
        instant: p,
        initialProps: m,
        exitProps: h,
        position: g = { top: 0, right: 0, bottom: 0, left: 0 },
        withMagicMotion: _,
        index: v,
        areMagicMotionLayersPresent: y,
        id: b,
        isInitial: x,
      }) {
        let S = ve(),
          T = C(pe),
          { persistLayoutIdCache: D } = C(Fh),
          O = N({
            wasCurrent: void 0,
            wasPrevious: !1,
            wasBeingRemoved: !1,
            wasReset: !0,
            origins: ps({}, m, a),
          }),
          k = N(null),
          j = T !== null && !T.isPresent;
        (t && O.current.wasCurrent === void 0 && D(),
          A(() => {
            if (e || !S) return;
            if (j) {
              O.current = { ...O.current, wasBeingRemoved: j };
              return;
            }
            let { wasPrevious: r, wasCurrent: i } = O.current,
              o = (t && !i) || (!j && O.current.wasBeingRemoved && t),
              s = n && !r,
              c = ps(O.current.origins, m, a),
              l = O.current.wasReset;
            (o || s
              ? (S.stop(), S.start({ zIndex: v, ...c, ...a }), (l = !1))
              : l === !1 && (S.stop(), S.set({ zIndex: v, ...Qg, opacity: 0 }), (l = !0)),
              (O.current = {
                wasCurrent: !!t,
                wasPrevious: !!n,
                wasBeingRemoved: !1,
                wasReset: l,
                origins: c,
              }));
          }, [t, n, j]));
        let M = p ? { type: !1 } : `velocity` in d ? { ...d, velocity: 0 } : d,
          ee = p ? { type: !1 } : f || d,
          P = { ...g };
        ((P.left === void 0 || P.right === void 0) && (P.width = `auto`),
          (P.top === void 0 || P.bottom === void 0) && (P.height = `auto`));
        let te = (ms(a) || ms(m)) && (e || t || n) ? 1200 : void 0,
          F = { ...Qg, ...O.current.origins },
          ne = e
            ? {
                initial: { ...F, ...m },
                animate: { ...F, ...a, transition: M },
                exit: { ...F, ...h, transition: d },
              }
            : { animate: S, exit: { ...F, ...h, transition: ee } },
          re = !(j || y === !1),
          ie = !!t && re,
          ae = t && x;
        return /* @__PURE__ */ w(Rg, {
          "data-framer-component-type": `NavigationContainerWrapper`,
          width: `100%`,
          height: `100%`,
          style: {
            position: `absolute`,
            transformStyle: `flat`,
            backgroundColor: `transparent`,
            overflow: `hidden`,
            zIndex: e || j || (t && _) ? v : void 0,
            pointerEvents: void 0,
            visibility: i ? `visible` : `hidden`,
            perspective: te,
          },
          children: [
            e &&
              /* @__PURE__ */ E(Rg, {
                width: `100%`,
                height: `100%`,
                "data-framer-component-type": `NavigationContainerBackdrop`,
                transition: d,
                initial: { opacity: p && i ? 1 : 0 },
                animate: { opacity: 1 },
                exit: { opacity: 0 },
                backgroundColor: s || `transparent`,
                onTap: j ? void 0 : c,
              }),
            /* @__PURE__ */ E(Rg, {
              ...P,
              ...ne,
              transition: {
                default: M,
                originX: { type: !1 },
                originY: { type: !1 },
                originZ: { type: !1 },
              },
              backgroundColor: `transparent`,
              backfaceVisible: j ? u : l,
              "data-framer-component-type": `NavigationContainer`,
              "data-framer-is-current-navigation-target": !!t,
              style: { pointerEvents: void 0, opacity: ae || e || (t && _) ? 1 : 0 },
              "data-is-present": re ? void 0 : !1,
              ref: k,
              children: /* @__PURE__ */ E(Gg.Provider, {
                value: k,
                children: /* @__PURE__ */ E(Jg.Provider, {
                  value: ie,
                  children: /* @__PURE__ */ E(Xg, {
                    isCurrent: ie,
                    isOverlayed: r,
                    children: /* @__PURE__ */ E(qg, {
                      isLead: t,
                      animatesLayout: !!_,
                      transition: M,
                      isExiting: !re,
                      isOverlayed: r,
                      id: b,
                      children: o,
                    }),
                  }),
                }),
              }),
            }),
          ],
        });
      }, fs)),
      (Qg = {
        x: 0,
        y: 0,
        z: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        rotateZ: 0,
        scale: 1,
        scaleX: 1,
        scaleY: 1,
        scaleZ: 1,
        skew: 0,
        skewX: 0,
        skewY: 0,
        originX: 0.5,
        originY: 0.5,
        originZ: 0,
        opacity: 1,
      }),
      ($g = class {
        warning = () => {
          Ti(`The Navigator API is only available inside of Framer: https://www.framer.com/`);
        };
        goBack = () => this.warning();
        instant = () => this.warning();
        fade = () => this.warning();
        push = () => this.warning();
        modal = () => this.warning();
        overlay = () => this.warning();
        flip = () => this.warning();
        customTransition = () => this.warning();
        magicMotion = () => this.warning();
      }),
      (e_ = /* @__PURE__ */ k(/* @__PURE__ */ new $g())),
      ($ = {
        Fade: { exit: { opacity: 0 }, enter: { opacity: 0 } },
        PushLeft: { exit: { x: `-30%` }, enter: { x: `100%` } },
        PushRight: { exit: { x: `30%` }, enter: { x: `-100%` } },
        PushUp: { exit: { y: `-30%` }, enter: { y: `100%` } },
        PushDown: { exit: { y: `30%` }, enter: { y: `-100%` } },
        Instant: { animation: { type: !1 }, enter: { opacity: 0 } },
        Modal: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { center: !0 },
          enter: { opacity: 0, scale: 1.2 },
        },
        OverlayLeft: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { right: 0, top: 0, bottom: 0 },
          enter: { x: `100%` },
        },
        OverlayRight: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { left: 0, top: 0, bottom: 0 },
          enter: { x: `-100%` },
        },
        OverlayUp: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { bottom: 0, left: 0, right: 0 },
          enter: { y: `100%` },
        },
        OverlayDown: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { top: 0, left: 0, right: 0 },
          enter: { y: `-100%` },
        },
        FlipLeft: { backfaceVisible: !1, exit: { rotateY: -180 }, enter: { rotateY: 180 } },
        FlipRight: { backfaceVisible: !1, exit: { rotateY: 180 }, enter: { rotateY: -180 } },
        FlipUp: { backfaceVisible: !1, exit: { rotateX: 180 }, enter: { rotateX: -180 } },
        FlipDown: { backfaceVisible: !1, exit: { rotateX: -180 }, enter: { rotateX: 180 } },
        MagicMotion: { withMagicMotion: !0 },
      }),
      (t_ = () => ({
        current: -1,
        previous: -1,
        currentOverlay: -1,
        previousOverlay: -1,
        visualIndex: 0,
        overlayItemId: 0,
        historyItemId: 0,
        history: [],
        overlayStack: [],
        containers: {},
        containerIndex: {},
        containerVisualIndex: {},
        containerIsRemoved: {},
        transitionForContainer: {},
        previousTransition: null,
      })),
      (n_ = /* @__PURE__ */ wp(Qg)),
      (r_ = /* @__PURE__ */ h.createContext(void 0)),
      (i_ = /* @__PURE__ */ h.createContext(void 0)),
      (a_ = /* @__PURE__ */ (() => {
        class e extends v {
          #e = null;
          state = t_();
          static defaultProps = { enabled: !0 };
          static contextType = r_;
          constructor(e) {
            super(e);
            let t = this.props.children;
            if (!t || !Ba(t) || !za(t)) return;
            let n = { ...$.Instant },
              r = {
                type: `add`,
                key: t.key?.toString() || `stack-${this.state.historyItemId + 1}`,
                transition: n,
                component: t,
              },
              i = vs(this.state, r);
            i && (this.state = i);
          }
          componentDidMount() {
            let e = this.state.history[this.state.current];
            e && this.context?.(e.key);
          }
          UNSAFE_componentWillReceiveProps(e) {
            let t = e.children;
            if (!Ba(t) || !za(t)) return;
            let n = t.key?.toString();
            n &&
              (this.state.history.length === 0
                ? this.#i(t, $.Instant)
                : this.#r({ type: `update`, key: n, component: t }));
          }
          componentWillUnmount() {
            this.props.resetProjection?.();
          }
          #t(e) {
            let { current: t, previous: n, currentOverlay: r, previousOverlay: i } = this.state;
            return e.overCurrentContext
              ? { current: r, previous: i, history: this.state.overlayStack }
              : { current: t, previous: n, history: this.state.history };
          }
          #n() {
            return globalThis.event ? this.#e === globalThis.event.timeStamp : !1;
          }
          #r = (e) => {
            if (!this.props.enabled && this.state.history.length > 0) return;
            let t = vs(this.state, e);
            if (!t) return;
            let { skipLayoutAnimation: n } = this.props,
              r = t.history[t.current],
              i =
                (e.type === `add` && e.transition.withMagicMotion) ||
                (e.type === `forward` && r?.transition.withMagicMotion) ||
                (e.type === `remove` && !!t.previousTransition),
              a = () => {
                (this.setState(t), r?.key && this.context?.(r.key));
              };
            n && !i ? n(a) : a();
          };
          #i(e, t, n) {
            if (
              this.#n() ||
              ((this.#e = globalThis.event?.timeStamp || null), !e || !Ba(e) || !za(e))
            )
              return;
            let r = { ...t, ...n };
            if (r.overCurrentContext)
              return this.#r({ type: `addOverlay`, transition: r, component: e });
            let i = e.key?.toString() || `stack-${this.state.historyItemId + 1}`;
            this.#r({ type: `add`, key: i, transition: r, component: e });
          }
          goBack = () => {
            if (!this.#n())
              return (
                (this.#e = globalThis.event?.timeStamp || null),
                this.state.currentOverlay === -1
                  ? this.#r({ type: `remove` })
                  : this.#r({ type: `removeOverlay` })
              );
          };
          instant(e) {
            this.#i(e, $.Instant, void 0);
          }
          fade(e, t) {
            this.#i(e, $.Fade, t);
          }
          push(e, t) {
            this.#i(e, hs(t), t);
          }
          modal(e, t) {
            this.#i(e, $.Modal, t);
          }
          overlay(e, t) {
            this.#i(e, gs(t), t);
          }
          flip(e, t) {
            this.#i(e, _s(t), t);
          }
          magicMotion(e, t) {
            this.#i(e, $.MagicMotion, t);
          }
          customTransition(e, t) {
            this.#i(e, t);
          }
          render() {
            let e = this.#t({ overCurrentContext: !1 }),
              t = this.#t({ overCurrentContext: !0 }),
              n = Ns(t),
              r = t.current > -1,
              i = this.state.history.length === 1,
              a = [];
            for (let [t, n] of Object.entries(this.state.containers)) {
              let o = this.state.containerIndex[t];
              U(o !== void 0, `Container's index must be registered`);
              let s = this.state.containerVisualIndex[t];
              U(s !== void 0, `Container's visual index must be registered`);
              let c = this.state.containerIsRemoved[t],
                l = this.state.history[o],
                u = this.state.transitionForContainer[t],
                d = o === this.state.current,
                f = o === this.state.previous,
                p = !d && c,
                m = l?.transition?.withMagicMotion || (d && !!this.state.previousTransition);
              a.push(
                /* @__PURE__ */ E(
                  Zg,
                  {
                    id: t,
                    index: s,
                    isInitial: i,
                    isCurrent: d,
                    isPrevious: f,
                    isOverlayed: r,
                    visible: d || f,
                    position: l?.transition?.position,
                    instant: Us(o, e),
                    transitionProps: u,
                    animation: Hs(o, e),
                    backfaceVisible: Bs(o, e),
                    exitAnimation: l?.transition?.animation,
                    exitBackfaceVisible: l?.transition?.backfaceVisible,
                    exitProps: l?.transition?.enter,
                    withMagicMotion: m,
                    areMagicMotionLayersPresent: !p && void 0,
                    children: /* @__PURE__ */ E(ts, {
                      children: Gs({ component: n, transition: l?.transition }),
                    }),
                  },
                  t
                )
              );
            }
            let o = this.state.overlayStack.map((e, n) =>
              /* @__PURE__ */ E(
                Zg,
                {
                  isLayeredContainer: !0,
                  isCurrent: n === this.state.currentOverlay,
                  position: e.transition.position,
                  initialProps: zs(n, t),
                  transitionProps: Vs(n, t),
                  instant: Us(n, t, !0),
                  animation: Hs(n, t),
                  exitProps: e.transition.enter,
                  visible: Ws(n, t),
                  backdropColor: Ls(e.transition),
                  backfaceVisible: Rs(n, t),
                  onTapBackdrop: Ks(e.transition, this.goBack),
                  index: this.state.current + 1 + n,
                  children: Gs({ component: e.component, transition: e.transition }),
                },
                e.key
              )
            );
            return /* @__PURE__ */ E(Rg, {
              "data-framer-component-type": `NavigationRoot`,
              top: 0,
              left: 0,
              width: `100%`,
              height: `100%`,
              position: `relative`,
              style: {
                overflow: `hidden`,
                backgroundColor: `unset`,
                pointerEvents: void 0,
                ...this.props.style,
              },
              children: /* @__PURE__ */ E(e_.Provider, {
                value: this,
                children: /* @__PURE__ */ w(i_.Provider, {
                  value: i,
                  children: [
                    /* @__PURE__ */ E(Zg, {
                      isLayeredContainer: !0,
                      position: void 0,
                      initialProps: {},
                      instant: !1,
                      transitionProps: Ps(n),
                      animation: Fs(n),
                      backfaceVisible: Is(n),
                      visible: !0,
                      backdropColor: void 0,
                      onTapBackdrop: void 0,
                      index: 0,
                      children: /* @__PURE__ */ E(ga, {
                        children: /* @__PURE__ */ E(Vg, {
                          children: /* @__PURE__ */ E(be, {
                            presenceAffectsLayout: !1,
                            children: a,
                          }),
                        }),
                      }),
                    }),
                    /* @__PURE__ */ E(be, { children: o }),
                  ],
                }),
              }),
            });
          }
        }
        return e;
      })()),
      (o_ = { stiffness: 500, damping: 50, restDelta: 1, type: `spring` }),
      (s_ = /* @__PURE__ */ _o(/* @__PURE__ */ h.forwardRef(qs))),
      (c_ = /* @__PURE__ */ (function (e) {
        return (
          (e.Boolean = `boolean`),
          (e.Number = `number`),
          (e.MotionValue = `motionvalue`),
          (e.Dimension = `dimension`),
          (e.String = `string`),
          (e.RichText = `richtext`),
          (e.FusedNumber = `fusednumber`),
          (e.Enum = `enum`),
          (e.SegmentedEnum = `segmentedenum`),
          (e.Color = `color`),
          (e.Image = `image`),
          (e.ResponsiveImage = `responsiveimage`),
          (e.File = `file`),
          (e.ComponentInstance = `componentinstance`),
          (e.Slot = `slot`),
          (e.Array = `array`),
          (e.EventHandler = `eventhandler`),
          (e.ChangeHandler = `changehandler`),
          (e.Transition = `transition`),
          (e.BoxShadow = `boxshadow`),
          (e.Link = `link`),
          (e.Date = `date`),
          (e.Object = `object`),
          (e.Font = `font`),
          (e.PageScope = `pagescope`),
          (e.ScrollSectionRef = `scrollsectionref`),
          (e.Ref = `ref`),
          (e.CustomCursor = `customcursor`),
          (e.Border = `border`),
          (e.Cursor = `cursor`),
          (e.Padding = `padding`),
          (e.BorderRadius = `borderradius`),
          (e.Gap = `gap`),
          (e.CollectionReference = `collectionreference`),
          (e.MultiCollectionReference = `multicollectionreference`),
          (e.TrackingId = `trackingid`),
          (e.VectorSetItem = `vectorsetitem`),
          (e.LinkRelValues = `linkrelvalues`),
          (e.Location = `location`),
          (e.SharedType = `sharedtype`),
          e
        );
      })({})),
      (l_ = /* @__PURE__ */ Symbol.for(`framer.sharedEnum`)),
      (u_ = `optional`),
      (d_ = `outputControls`),
      (f_ = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
      (p_ = /* @__PURE__ */ Symbol(`private`)),
      (m_ = /* @__PURE__ */ (() => {
        function e(e = {}, t = !1, n = !0) {
          let r = {
              [p_]: {
                makeAnimatables: t,
                observeAnimatables: n,
                observers: new lh(),
                reset() {
                  for (let t in i)
                    if (f_(i, t)) {
                      let n = f_(e, t) ? Vh(e)[t] : void 0;
                      n === void 0 ? delete i[t] : (i[t] = n);
                    }
                },
                transactions: /* @__PURE__ */ new Set(),
              },
            },
            i = new Proxy(r, g_);
          return (Object.assign(i, e), i);
        }
        return (
          (e.resetObject = (e) => e[p_].reset()),
          (e.addObserver = (e, t) => e[p_].observers.add(t)),
          e
        );
      })()),
      (h_ = class {
        set = (e, t, n, r) => {
          if (t === p_) return !1;
          let i = e[p_],
            a,
            o;
          if (
            (Di(n) ? ((a = n), (o = a.get())) : (o = n),
            i.makeAnimatables && typeof n != `function` && typeof n != `object` && !a && (a = Y(n)),
            i.observeAnimatables && a)
          ) {
            let e = i.transactions;
            a.onUpdate({
              update: (t, n) => {
                (n && e.add(n), i.observers.notify({ value: r }, n));
              },
              finish: (t) => {
                e.delete(t) && i.observers.finishTransaction(t);
              },
            });
          }
          let s = !1,
            c = !0,
            l = Vh(e)[t];
          if (l !== void 0) {
            Di(l) ? ((c = l.get() !== o), l.set(o)) : ((c = l !== o), (Vh(e)[t] = o));
            let n = typeof o == `object` && !!o;
            ((Array.isArray(o) || n) && (c = !0), (s = !0));
          } else (a && (n = a), (s = Reflect.set(e, t, n)));
          return (c && i.observers.notify({ value: r }), s);
        };
        get = (e, t, n) => {
          if (t === p_) return Vh(e)[t];
          let r = Reflect.get(e, t, n);
          return typeof r == `function` ? r.bind(n) : r;
        };
        deleteProperty(e, t) {
          let n = Reflect.deleteProperty(e, t);
          return (e[p_].observers.notify({ value: e }), n);
        }
        ownKeys(e) {
          let t = Reflect.ownKeys(e),
            n = t.indexOf(p_);
          return (n !== -1 && t.splice(n, 1), t);
        }
        getOwnPropertyDescriptor(e, t) {
          if (t !== p_) return Reflect.getOwnPropertyDescriptor(e, t);
        }
      }),
      (g_ = /* @__PURE__ */ new h_()),
      (__ = `opacity`),
      (v_ = /* @__PURE__ */ (() => {
        function e(t = {}) {
          let n = m_(t, !1, !1);
          return (e.addData(n), n);
        }
        return (
          (e._stores = []),
          (e.addData = (t) => {
            e._stores.push(t);
          }),
          (e.reset = () => {
            e._stores.forEach((e) => m_.resetObject(e));
          }),
          (e.addObserver = (e, t) => m_.addObserver(e, t)),
          e
        );
      })()),
      (y_ = { update: 0 }),
      (b_ = /* @__PURE__ */ h.createContext({ update: NaN })),
      (x_ = class extends v {
        observers = [];
        state = y_;
        taskAdded = !1;
        frameTask = () => {
          (this.setState({ update: this.state.update + 1 }), (this.taskAdded = !1));
        };
        observer = () => {
          this.taskAdded || ((this.taskAdded = !0), Nh.addFrameTask(this.frameTask));
        };
        componentWillUnmount() {
          (this.observers.map((e) => e()), v_.reset());
        }
        render() {
          let { children: e } = this.props;
          return (
            this.observers.map((e) => e()),
            (this.observers = []),
            v_._stores.forEach((e) => {
              let t = v_.addObserver(e, this.observer);
              this.observers.push(t);
            }),
            /* @__PURE__ */ E(b_.Provider, { value: { ...this.state }, children: e })
          );
        }
      }),
      (S_ = /* @__PURE__ */ h.createContext(void 0)),
      (C_ = /* @__PURE__ */ h.createContext(void 0)),
      (w_ = `ssr-variant`),
      (T_ = `ssr-variant-group-separator`),
      (E_ = /* @__PURE__ */ h.forwardRef(function (e, t) {
        let n = hc(t),
          r = h.useContext(C_),
          i = h.useSyncExternalStore(et, nt, tt),
          a = ya(() => (i ? (hn() ? 1 : 2) : 0)),
          o = h.useContext(S_);
        return Mr(() => {
          let { breakpoint: t, overrides: i, children: s, ...c } = e;
          if (!o)
            return (
              console.warn(`PropertyOverrides is missing GeneratedComponentContext`),
              n(s, c)
            );
          let { primaryVariantId: l, variantClassNames: u } = o,
            d = r?.primaryVariantId === l ? r?.variants : void 0;
          switch (a) {
            case 0:
              return n(s, Cc(t, c, i));
            case 1:
              return vc(i, s, c, u, l, d, n, t);
            case 2:
              return vc(i, s, c, u, l, d, mc, void 0);
            default:
              Be(a);
          }
        }, [o, r, n, e, a]);
      })),
      (D_ = /* @__PURE__ */ dg(E_, `.${w_} { display: contents }`, `PropertyOverrides`)),
      (O_ = `default`),
      (k_ = /* @__PURE__ */ new Set([O_])),
      (A_ = class {
        entries = /* @__PURE__ */ new Map();
        set(e, t, n, r) {
          switch (t) {
            case `transformTemplate`:
              (U(typeof n == `string`, `transformTemplate must be a string, received: ${n}`),
                this.setHash(e, r, { transformTemplate: n, legacy: !0 }));
              break;
            case `initial`:
            case `animate`:
              (U(typeof n == `object`, `${t} must be a valid object, received: ${n}`),
                this.setHash(e, r, { [t]: n, legacy: !0 }));
          }
        }
        setHash(e, t = O_, n) {
          let r = this.entries.get(e) ?? {},
            i = r[t] ?? {};
          ((r[t] = n === null ? null : { ...i, ...n }), this.entries.set(e, r));
        }
        #e = {};
        variantHash(e, t) {
          if (e === t?.primaryVariantId) return O_;
          let n = this.#e[e];
          if (n) return n;
          let r = t?.variantClassNames[e];
          return r ? (this.#e[e] = yc(r)) : O_;
        }
        setAll(e, t = k_, n, r) {
          if (n === null) {
            for (let n of t) this.setHash(e, this.variantHash(n, r), null);
            return;
          }
          let i = je(n.transformTemplate) ? n.transformTemplate?.({}, M_) : void 0,
            a = n.__framer__presenceInitial ?? n.initial,
            o = n.__framer__presenceAnimate ?? n.animate,
            s = {
              initial: H(a) ? a : void 0,
              animate: H(o) ? o : void 0,
              transformTemplate: B(i) ? i : void 0,
            };
          for (let n of t) this.setHash(e, this.variantHash(n, r), s);
        }
        clear() {
          this.entries.clear();
        }
        toObject() {
          return Object.fromEntries(this.entries);
        }
      }),
      (j_ = /* @__PURE__ */ new A_()),
      (M_ = `__Appear_Animation_Transform__`),
      (N_ = `data-framer-appear-id`),
      (P_ = `data-framer-appear-animation`),
      (F_ = /* @__PURE__ */ h.createContext({})),
      (I_ = /* @__PURE__ */ h.forwardRef(function (
        { width: e, height: t, y: n, children: r, ...i },
        a
      ) {
        let o = h.useMemo(() => ({ width: e, height: t, y: n }), [e, t, n]),
          s = hc(a);
        return /* @__PURE__ */ E(F_.Provider, { value: o, children: s(r, i) });
      })),
      (L_ = (e) =>
        h.forwardRef((t, n) => {
          let r = Tc(t);
          return /* @__PURE__ */ E(e, { ...r, ref: n });
        })),
      (R_ = {}),
      (z_ = () => R_),
      (B_ = (e) => {
        R_ = e;
      }),
      (V_ = !1),
      (H_ = class extends v {
        state = { error: void 0 };
        static getDerivedStateFromError(e) {
          return { error: e };
        }
        componentDidCatch(e, t) {
          if (!Ec(e)) return;
          let n = t?.componentStack;
          console.error(
            `Caught an error in SynchronousSuspenseErrorBoundary:

`,
            e,
            `

Component stack:
`,
            n,
            `

This error indicates a state update wasn’t wrapped with \`startTransition\`. Some of the UI might flash as a result. ` +
              ze(
                `If you are the author of this website, update external components and check recently added custom code or code overrides.`
              )
          );
          let r = e instanceof Error && typeof e.stack == `string` ? e.stack : void 0;
          Kt(`published_site_load_recoverable_error`, {
            message: String(e),
            stack: r,
            componentStack: r ? void 0 : n,
          });
        }
        render() {
          let e = this.state.error;
          if (e === void 0) return this.props.children;
          if (!Ec(e)) throw e;
          return ((V_ = !0), this.props.children);
        }
      }),
      (U_ = s === void 0 ? null : new Promise(() => {})),
      (W_ = /* @__PURE__ */ E(Dc, {})),
      (G_ = /* @__PURE__ */ (() => {
        let e = k(!1);
        return ((e.displayName = `DisableSuspenseSuspenseThatPreservesDomContext`), e);
      })()),
      (K_ = /* @__PURE__ */ E(kc, {})),
      (q_ = class extends v {
        state = { hasError: !1 };
        static getDerivedStateFromError() {
          return { hasError: !0 };
        }
        componentDidCatch(e, t) {
          (jc(this.props.getErrorMessage(), t?.componentStack), Ac(e, t));
        }
        render() {
          let { children: e, fallback: t = K_ } = this.props,
            { hasError: n } = this.state;
          return n ? t : e;
        }
      }),
      (J_ = class extends v {
        state = { hasError: !1 };
        componentDidCatch(e, t) {
          let n = t?.componentStack;
          (console.error(
            `Error in component (see previous log). This component has been hidden. Please check any custom code or code overrides to fix.`,
            n
          ),
            this.setState({ hasError: !0 }),
            Ac(e, t));
        }
        render() {
          let { children: e } = this.props,
            { hasError: t } = this.state;
          return t ? null : e;
        }
      }),
      (Y_ = /* @__PURE__ */ h.createContext(void 0)),
      (X_ = `code-crash:`),
      (Z_ = /* @__PURE__ */ L_(
        /* @__PURE__ */ h.forwardRef(function (
          {
            children: e,
            layoutId: t,
            as: n,
            scopeId: r,
            nodeId: i,
            isAuthoredByUser: a,
            isModuleExternal: o,
            inComponentSlot: s,
            rendersWithMotion: c,
            __withFX: l,
            ...u
          },
          d
        ) {
          let f = ya(() => (t ? `${t}-container` : void 0)),
            p = fo(n),
            m = h.useId(),
            g = Kc(
              h.Children.map(e, (e) =>
                h.isValidElement(e) ? h.cloneElement(e, { layoutId: t ?? e.props.layoutId }) : e
              ),
              r,
              i,
              a,
              o,
              s
            );
          return /* @__PURE__ */ E(p, {
            layoutId: f,
            ...u,
            ref: d,
            children: /* @__PURE__ */ E(_g.Provider, {
              value: !0,
              children: /* @__PURE__ */ E(Rm.Provider, {
                value: i ?? null,
                children: /* @__PURE__ */ E(va, {
                  enabled: !1,
                  children: /* @__PURE__ */ E(Ce, {
                    id: t ?? (s ? m : ``),
                    inherit: u.layout ? !0 : `id`,
                    children: g,
                  }),
                }),
              }),
            }),
          });
        })
      )),
      (Q_ = /* @__PURE__ */ h.forwardRef(function (e, t) {
        let {
            as: n,
            children: r,
            scopeId: i,
            nodeId: a,
            isAuthoredByUser: o,
            rendersWithMotion: s,
            isModuleExternal: c,
            inComponentSlot: l,
            ...u
          } = e,
          d = Kc(r, i, a, o, c, l),
          f = e.as ?? `div`;
        if (e.rendersWithMotion) {
          let n = fo(f);
          return /* @__PURE__ */ E(Rm.Provider, {
            value: a ?? null,
            children: /* @__PURE__ */ E(n, { ...u, ref: t, style: e.style, children: d }),
          });
        }
        {
          let n = f,
            { layoutId: r, layoutDependency: i, ...o } = u;
          return /* @__PURE__ */ E(Rm.Provider, {
            value: a ?? null,
            children: /* @__PURE__ */ E(n, { ...o, ref: t, style: e.style, children: d }),
          });
        }
      })),
      (ev = /* @__PURE__ */ new Set()),
      (tv = /* @__PURE__ */ k({ onRegisterCursors: () => () => {}, registerCursors: () => {} })),
      (nv = `framer-cursor-none`),
      (rv = `framer-pointer-events-none`),
      (iv = /* @__PURE__ */ M(function ({ children: e }) {
        let t = ya(() => {
            let e = /* @__PURE__ */ new Set(),
              t = {},
              n = /* @__PURE__ */ new Map();
            return {
              onRegisterCursors: (n) => (n(t), e.add(n), () => e.delete(n)),
              registerCursors: (r, i) => {
                (n.set(i, Object.keys(r)), (t = Qc(n, t, r)));
                for (let n of e) n(t);
                return () => {
                  n.delete(i);
                };
              },
            };
          }),
          n = se();
        return /* @__PURE__ */ w(tv.Provider, {
          value: t,
          children: [e, !n && /* @__PURE__ */ E(lv, {})],
        });
      })),
      (av = /* @__PURE__ */ dg(
        iv,
        [
          `.${nv}, .${nv} * { cursor: none !important; }`,
          `.${rv}, .${rv} * { pointer-events: none !important; }`,
        ],
        `framer-lib-cursors-host`
      )),
      (ov = { position: `fixed`, top: 0, left: 0, zIndex: 13, pointerEvents: `none` }),
      (sv = `data-framer-portal-id`),
      (cv = `data-framer-lightbox-portal`),
      (lv = /* @__PURE__ */ M(function () {
        let { onRegisterCursors: e } = C(tv),
          t = Zc(!1),
          n = ae(0),
          i = ae(0),
          a = ae(0),
          o = N(null),
          s = N({ cursors: {}, cursorHash: void 0 }),
          c = wo();
        (A(() => {
          if (!t) return;
          let e = 0,
            r = 0;
          function l() {
            (n.set(e), i.set(r), Se(a, 1, { type: `tween`, duration: 0.2 }));
          }
          let u = () => {
            if (Pe(s.current.cursors)) return;
            let t = nl(e, r);
            t !== s.current.cursorHash && ((s.current.cursorHash = t), R.update(() => c()));
          };
          function d(t) {
            t.pointerType === `touch`
              ? ye(u)
              : (R.read(u, !0), (e = t.clientX), (r = t.clientY), R.update(l));
          }
          function f(e) {
            if (e.target === o.current || !o.current) return;
            let t = new PointerEvent(e.type, {
              bubbles: !0,
              cancelable: e.cancelable,
              pointerType: e.pointerType,
              pointerId: e.pointerId,
              composed: e.composed,
              isPrimary: e.isPrimary,
              buttons: e.buttons,
              button: e.button,
            });
            R.update(() => {
              o.current?.dispatchEvent(t);
            });
          }
          return (
            W.addEventListener(`pointermove`, d),
            document.addEventListener(`pointerdown`, f),
            document.addEventListener(`pointerup`, f),
            R.read(u, !0),
            () => {
              (W.removeEventListener(`pointermove`, d),
                document.removeEventListener(`pointerdown`, f),
                document.removeEventListener(`pointerup`, f),
                ye(u));
            }
          );
        }, [a, n, i, c, t]),
          A(() => {
            if (!t) return;
            function e() {
              Se(a, 0, { type: `tween`, duration: 0.2 });
            }
            return (
              document.addEventListener(`mouseleave`, e),
              W.addEventListener(`blur`, e),
              () => {
                (document.removeEventListener(`mouseleave`, e), W.removeEventListener(`blur`, e));
              }
            );
          }, [a, t]),
          f(() => {
            function t(e) {
              ((s.current.cursors = e),
                (s.current.cursorHash = Pe(e) ? null : nl(n.get(), i.get())),
                c());
            }
            let r = e(t);
            return () => {
              (r(), document.body.classList.toggle(nv, !1));
            };
          }, [n, i, e, c]));
        let { cursors: l, cursorHash: u } = s.current,
          d = u ? l[u] : null,
          p = $c(d);
        f(() => {
          t && document.body.classList.toggle(nv, p);
        }, [p, t]);
        let m = d?.component,
          h = d?.transition ?? { duration: 0 },
          g = h.duration === void 0 ? h : { ...h, duration: h.duration * 1e3 },
          _ = ne(n, g),
          v = ne(i, g),
          y = re(() => _.get() + (d?.offset?.x ?? 0)),
          x = re(() => v.get() + (d?.offset?.y ?? 0)),
          S = d?.alignment,
          w = d?.placement,
          T = r((e, t) => `translate(${tl(w, S)}) ${t}`, [S, w]);
        return !t || !d || !m
          ? null
          : /* @__PURE__ */ E(b, {
              children: /* @__PURE__ */ E(m, {
                transformTemplate: T,
                style: { ...ov, x: y, y: x, opacity: a },
                globalTapTarget: !0,
                variant: d?.variant,
                ref: o,
                className: rv,
              }),
            });
      })),
      (uv = `webPageId`),
      (dv = class {
        collectedLinks = /* @__PURE__ */ new Map();
        nestingInfo = /* @__PURE__ */ new Map();
        clear() {
          (this.collectedLinks.clear(), this.nestingInfo.clear());
        }
        getLinks() {
          let e = /* @__PURE__ */ new Map();
          for (let [t, n] of this.nestingInfo) {
            let r = this.collectedLinks.get(t);
            U(r, `Outer link not found: ${t}`);
            let i = Array.from(n).map((e) => {
              let t = this.collectedLinks.get(e);
              return (U(t, `Inner link not found: ${e}`), t);
            });
            e.set(r, i);
          }
          return e;
        }
        collectNestedLink(e, t) {
          if ((Xe && !vn()) || !e.nodeId || !t.nodeId) return;
          (this.collectedLinks.set(ol(e), e), this.collectedLinks.set(ol(t), t));
          let n = this.nestingInfo.get(ol(e)) ?? /* @__PURE__ */ new Set();
          (n.add(ol(t)), this.nestingInfo.set(ol(e), n));
        }
      }),
      (fv = /* @__PURE__ */ new dv()),
      (pv = `element`),
      (mv = `collection`),
      (hv = `collectionItemId`),
      (gv = `pathVariables`),
      (_v = `framer/page-link,`),
      (vv = /* @__PURE__ */ k(void 0)),
      (yv = class extends v {
        state = { error: void 0 };
        message = `Made UI non-interactive due to an error.`;
        messageFatal = `Fatal error.`;
        static getDerivedStateFromError(e) {
          return { error: e };
        }
        componentDidCatch(e) {
          if (
            ((s.__framer_hadFatalError = !0),
            `cause` in e && (e = e.cause),
            console.error(ze(Ze ? this.message : this.messageFatal, e)),
            Math.random() > 0.5)
          )
            return;
          let t = e instanceof Error && typeof e.stack == `string` ? e.stack : null;
          Kt(`published_site_load_error`, { message: String(e), stack: t });
        }
        render() {
          let e = this.state.error;
          if (!e) return this.props.children;
          let t = `cause` in e ? e.cause : e,
            n = /-->/gu,
            r = (Ze && document.getElementById(`main`)?.innerHTML) || ``;
          return /* @__PURE__ */ E(`div`, {
            style: { display: `contents` },
            suppressHydrationWarning: !0,
            dangerouslySetInnerHTML: {
              __html:
                `<!-- DOM replaced by GracefullyDegradingErrorBoundary due to "${t.message.replace(n, `--!>`)}". ${ze()}: --><!-- Stack: ${e.stack?.replace(n, `--!>`)} -->` +
                r,
            },
          });
        }
      }),
      (xv = /:([a-z]\w*)/gi),
      (Sv = /* @__PURE__ */ k(void 0)),
      (Cv = /* @__PURE__ */ new Map()),
      (wv = 500),
      (Tv = 500),
      (Dv = !1),
      (Ov = 500),
      (kv = 0.9),
      (Av = 1.7),
      (jv = 4),
      (Mv = 1 / 0),
      (Nv = /* @__PURE__ */ new WeakMap()),
      (Pv = /* @__PURE__ */ new Set()),
      (Fv = /* @__PURE__ */ new Map()),
      (Iv = !xm || typeof IntersectionObserver > `u` ? null : /* @__PURE__ */ Ul()),
      (Lv = /* @__PURE__ */ Tl(
        /* @__PURE__ */ D(function (
          {
            children: e,
            href: n,
            openInNewTab: r,
            smoothScroll: i,
            clickTrackingId: a,
            relValues: o,
            preserveParams: s,
            nodeId: c,
            scopeId: l,
            motionChild: u,
            ...d
          },
          f
        ) {
          let p = jt(),
            m = Nt(),
            h = kl(),
            { activeLocale: g, locales: _ } = Fn(),
            v = Yl(),
            y = In(),
            b = sl(),
            x = Xl({ nodeId: c, clickTrackingId: a, router: p, href: n, activeLocale: g }),
            S = t(() => {
              if (!n) return {};
              let e = al(n) ? n : ml(n);
              if (!e) return {};
              if (B(e))
                return ou(
                  e,
                  p,
                  m,
                  {
                    openInNewTab: r,
                    trackLinkClick: x,
                    rel: o?.join(` `),
                    preserveParams: s,
                    smoothScroll: i,
                  },
                  y,
                  g?.id,
                  _,
                  h
                );
              let { unresolvedPathSlugs: t, unresolvedHashSlugs: a } = e,
                c = v(t, a, g);
              if (Le(c)) throw c;
              let {
                  routeId: l,
                  href: u,
                  elementId: d,
                  pathVariables: f,
                  locale: b,
                } = El(p, m, e, g, c, h),
                S = Gl(r, !0),
                C = S === `_blank`,
                w = au(u, C, p.siteCanonicalURL),
                T = { pathVariables: f, locale: b },
                E = eu(u, w, (e) =>
                  Ql(
                    p,
                    l,
                    () =>
                      y(l, T, {
                        priority: `user-blocking`,
                        yieldBeforePreload: !1,
                        shouldLoadRouteData: !C,
                      }),
                    d,
                    f,
                    i,
                    e
                  )
                );
              return {
                href: u,
                target: S,
                onClick: $l(u, x, E),
                "data-framer-page-link-current": (m && Al(m, e, h)) || void 0,
                navigate: E,
                preload: () =>
                  y(l, T, {
                    priority: `background`,
                    yieldBeforePreload: !0,
                    shouldLoadRouteData: !C,
                  }),
                _routeId: l,
                _pathVariables: f,
                _locale: b,
                _navigationUrl: w,
              };
            }, [n, p, g, h, r, m, i, x, o, _, s, v, y]),
            C = as(T(e) && `ref` in e ? e.ref : void 0),
            {
              navigate: w,
              preload: E,
              _routeId: D,
              _pathVariables: O,
              _locale: k,
              _navigationUrl: A,
              ...j
            } = S;
          os(
            C,
            (e) => {
              if (e !== null && D && E && A && !b)
                return Iv?.(e, E, `${D}:${k?.id}:${JSON.stringify(O)}`, A);
            },
            [E, D, O, k, A, b]
          );
          let M = !!w;
          return gl(
            hc(f).cloneAsArray(e, (e) => su(e, { ...d, ...lu(j, u, M) }, C)),
            l,
            c,
            n,
            S,
            C
          );
        })
      )),
      (Rv = /* @__PURE__ */ h.createContext(void 0)),
      (zv = `__framer_force_showing_editorbar_since`),
      (Bv = class extends v {
        state = { error: void 0 };
        static getDerivedStateFromError(e) {
          return { error: e };
        }
        render() {
          return this.state.error ? null : this.props.children;
        }
      }),
      (Vv = () => {
        try {
          return !!localStorage[zv];
        } catch {
          return !1;
        }
      }),
      (Hv = () => !Vv()),
      (Uv = /* @__PURE__ */ (() => {
        let e = k(void 0);
        return ((e.displayName = `TriggerStateContext`), e);
      })()),
      (Wv = null),
      (Gv = null),
      $e(_u),
      (Kv = (e, t, n, r, i, a) => {
        let o = C(Rv),
          c = N(),
          l = an(),
          u = N(!0);
        return (
          A(() => {
            function d() {
              (!Wv || !Gv) && _u();
              let s = n ? new URL(n, W.location.href) : W.location,
                c = e?.abTestingVariantId,
                d = {
                  version: 2,
                  abTestId: e?.abTestId,
                  framerSiteId: o ?? null,
                  webPageId: c ?? t,
                  routePath: e?.path || `/`,
                  collectionItemId: null,
                  framerLocale: i?.code || null,
                  referrer: null,
                  url: s.href,
                  hostname: s.hostname,
                  pathname: s.pathname,
                  search: s.search || null,
                  hash: s.hash || null,
                  timezone: Wv,
                  locale: Gv,
                };
              c !== void 0 &&
                ((d.controlWebPageId = t), (d.abTestingVariantName = e?.abTestingVariantName));
              let f = u.current && a !== void 0 ? a : void 0;
              return e?.collectionId && r
                ? (async () => {
                    let t = f ?? null;
                    if (f === void 0) {
                      let n = e.collectionId && l?.get(e.collectionId),
                        [a] = Object.values(r);
                      if (n && B(a)) {
                        let e = n.getRecordIdBySlug(a, i || void 0);
                        t = (Le(e) ? await e : e) ?? null;
                      }
                    }
                    return { ...d, collectionItemId: t };
                  })()
                : d;
            }
            (async () => {
              let e = (c.current = d()),
                t = e instanceof Promise ? await e : e;
              ((c.current = t),
                u.current ? (u.current = !1) : Kt(`published_site_pageview`, t, `eager`));
            })();
            let f = async (e) => {
              if (e.persisted) {
                let e = (c.current = d()),
                  t = e instanceof Promise ? await e : e;
                ((c.current = t), Kt(`published_site_pageview`, t, `eager`));
              }
            };
            return (
              s.addEventListener(`pageshow`, f),
              () => {
                s.removeEventListener(`pageshow`, f);
              }
            );
          }, [e, t, n, r, i, o, l, a]),
          c
        );
      }),
      (qv = 0),
      (Jv = 500),
      (Yv = 200),
      (Xv = `main`),
      (Zv = `framerGeneratedPage`),
      (Qv = `<!-- Start of headStart -->`),
      ($v = `<!-- End of headStart -->`),
      (ey = `<!-- Start of headEnd -->`),
      (ty = `<!-- End of headEnd -->`),
      (ny = `<!-- Start of bodyStart -->`),
      (ry = `<!-- End of bodyStart -->`),
      (iy = `<!-- Start of bodyEnd -->`),
      (ay = `<!-- End of bodyEnd -->`),
      (oy = /* @__PURE__ */ h.createContext(void 0)),
      (sy = { status: `loading`, data: void 0 }),
      (cy = 5e3),
      (ly = () => {}),
      (uy = class e {
        static cacheKey = `framer-fetch-client-cache`;
        responseValues = /* @__PURE__ */ new Map();
        #e = /* @__PURE__ */ new Map();
        #t = /* @__PURE__ */ new Set();
        #n = /* @__PURE__ */ new Map();
        #r = /* @__PURE__ */ new Map();
        #i = /* @__PURE__ */ new Map();
        #a = /* @__PURE__ */ new Map();
        unmount() {
          for (let [e, t] of this.#a) (clearInterval(t), this.#a.delete(e));
        }
        stopQueryRefetching(e) {
          let t = ud(e),
            n = this.#a.get(t);
          n && (clearInterval(n), this.#a.delete(t));
        }
        startQueryRefetching(e) {
          let t = ud(e),
            n = this.#a.get(t),
            r = this.#n.get(t);
          if (n || !r) return;
          let i = Math.min(md(r), 2 ** 31 - 1),
            a = W.setInterval(() => {
              if (document.visibilityState === `hidden`) return;
              let n = this.#r.get(t);
              r && n && this.fetchWithCache({ ...e, cacheDuration: r });
            }, i);
          this.#a.set(t, a);
        }
        hydrateCache() {
          try {
            let t = localStorage.getItem(e.cacheKey);
            if (!t) return;
            let n = JSON.parse(t);
            if (typeof n != `object`) throw Error(`Invalid cache data`);
            for (let e in n) {
              let t = n[e];
              if (!Array.isArray(t) || t.length !== 3) throw Error(`Invalid cache data`);
              let [r, i, a] = t;
              hd(r, i) ||
                (this.#r.set(e, r),
                this.#n.set(e, i),
                this.responseValues.set(e, { status: `success`, data: a }));
            }
          } catch {
            try {
              localStorage.removeItem(e.cacheKey);
            } catch {}
          }
        }
        setResponseValue(e, t) {
          (this.responseValues.set(e, t), this.persistCache());
          let n = this.#e.get(e);
          if (n) for (let e of n) e();
        }
        persistCache = fc(() => {
          let t = {};
          for (let [e, n] of this.responseValues) {
            if (!n || n.status !== `success`) continue;
            let r = this.#n.get(e);
            if (!r || r === 0) continue;
            let i = this.#r.get(e);
            i && ((i && hd(i, r)) || (t[e] = [i, r, n.data]));
          }
          try {
            localStorage.setItem(e.cacheKey, JSON.stringify(t));
          } catch {}
        }, 500);
        async prefetch(e) {
          if (!hn() || !ll(e.url, !1)) return;
          let t = ud(e);
          (this.#t.add(t), await this.fetchWithCache(e));
          let n = this.getValue(t);
          if (!n || n.status === `loading`) throw Error(`Unexpected result status for prefetch`);
          let r = this.#e.get(t);
          for (let e of r ?? []) e();
          let i = pd(n, e);
          return (e.resultOutputType === `image` && B(i) && (await sd(i).catch(ly)), i);
        }
        async fetchWithCache(e) {
          if (!hn()) return;
          let t = ud(e),
            n = this.#i.get(t);
          if (n) return n;
          let r = this.#r.get(t),
            i = r && hd(r, e.cacheDuration);
          if (this.responseValues.has(t) && !i) return;
          this.responseValues.get(t) || this.setResponseValue(t, sy);
          let a = (async () => {
            try {
              let n = await fetch(e.url, { method: `GET`, credentials: e.credentials });
              if (!n.ok) {
                this.setResponseValue(t, {
                  status: `error`,
                  error: /* @__PURE__ */ Error(`Invalid Response Status`),
                  data: void 0,
                });
                return;
              }
              let r = await n.json();
              (this.setResponseValue(t, { status: `success`, data: r }),
                this.#r.set(t, Date.now()));
            } catch (e) {
              this.setResponseValue(t, { status: `error`, error: e, data: void 0 });
            }
          })();
          return (
            this.#i.set(t, a),
            a.finally(() => {
              this.#i.delete(t);
            }),
            a
          );
        }
        getValue(e, t = !1) {
          if (!t || this.#t.has(e)) return this.responseValues.get(e);
        }
        subscribe(e, t, n = !1) {
          let { url: r, cacheDuration: i } = e;
          if (!ll(r, !1)) return ly;
          let a = ud(e),
            o = this.#n.get(a);
          ((!o || i < o) && this.#n.set(a, i),
            n || (this.startQueryRefetching(e), this.fetchWithCache(e)));
          let s = this.#e.get(a) ?? /* @__PURE__ */ new Set();
          return (
            s.add(t),
            this.#e.set(a, s),
            () => {
              let n = this.#e.get(a);
              n && (n.delete(t), n.size === 0 && (this.#e.delete(a), this.stopQueryRefetching(e)));
            }
          );
        }
      }),
      (dy = /* @__PURE__ */ k(void 0)),
      (fy = /* @__PURE__ */ k(!0)),
      (py = ({ children: e, client: t }) => {
        let [n] = y(() => t ?? new uy()),
          [r, i] = y(!0);
        return (
          A(
            () => (
              n.hydrateCache(),
              c(() => {
                i(!1);
              }),
              () => n.unmount()
            ),
            [n]
          ),
          /* @__PURE__ */ E(fy.Provider, {
            value: r,
            children: /* @__PURE__ */ E(dy.Provider, { value: n, children: e }),
          })
        );
      }),
      (my = /* @__PURE__ */ (() => {
        let e = k(void 0);
        return ((e.displayName = `ServerDatabaseClientContext`), e);
      })()),
      (xe.WillChange = class extends Te {
        add(e) {
          e !== `backgroundColor` && super.add(e);
        }
      }),
      (hy = `style[data-framer-breakpoint-css]`),
      (gy = `page`),
      (_y = /* @__PURE__ */ Symbol(`cycle`)),
      (by = /* @__PURE__ */ new WeakMap()),
      (xy = /* @__PURE__ */ (() => {
        let e = k(void 0);
        return ((e.displayName = `TickerContext`), e);
      })()),
      (Sy = /* @__PURE__ */ h.createContext(void 0)),
      (Cy = () => h.useContext(Sy)),
      (wy = {
        x: void 0,
        y: void 0,
        z: 0,
        translateX: void 0,
        translateY: void 0,
        translateZ: 0,
        rotate: void 0,
        rotateX: 0,
        rotateY: 0,
        rotateZ: void 0,
        scale: 1,
        scaleX: 1,
        scaleY: 1,
        scaleZ: 1,
        skew: 0,
        skewX: 0,
        skewY: 0,
        originX: void 0,
        originY: void 0,
        originZ: void 0,
        perspective: 0,
        transformPerspective: 0,
      }),
      (Ty = { opacity: 0 }),
      (Ey = { opacity: 1 }),
      (Dy = /* @__PURE__ */ cf(
        /* @__PURE__ */ h.forwardRef(function (e, n) {
          let {
              background: r,
              children: i,
              alt: a,
              draggable: o,
              fitImageDimension: s,
              style: l,
              ...u
            } = e,
            d = { ...l },
            f = t(() => uo(r), [r]),
            [p, m] = y();
          h.useEffect(() => {
            if (!r?.src || !s || f) return;
            let e = document.createElement(`img`);
            ((e.onload = () => {
              e.naturalWidth &&
                e.naturalHeight &&
                c(() => m({ width: e.naturalWidth, height: e.naturalHeight }));
            }),
              (e.src = r.src));
          }, [r?.src, s, f]);
          let g = f ?? p;
          (s && g && ((d[s] = `auto`), (d.aspectRatio = g.width / g.height)),
            r && delete d.background);
          let _ = fo(e.as);
          return /* @__PURE__ */ w(_, {
            ...u,
            style: d,
            ref: n,
            draggable: o,
            children: [r && /* @__PURE__ */ E(Na, { image: r, alt: a, draggable: o }), i],
          });
        })
      )),
      (ky = !mn() && typeof Document < `u` && typeof Document.parseHTMLUnsafe == `function`),
      (Ay =
        /(<([a-z]+)(?:\s+(?!href[\s=])[^=\s]+=(?:'[^']*'|"[^"]*"))*)(?:(\s+href\s*=)(?:'([^']*)'|"([^"]*)"))?((?:\s+[^=\s]+=(?:'[^']*'|"[^"]*"))*>)/gi),
      (jy = `{{ text-placeholder }}`),
      (My = `rich-text-wrapper`),
      (Ny = /* @__PURE__ */ _o(
        /* @__PURE__ */ D(function (e, n) {
          let {
              id: r,
              name: i,
              html: a,
              htmlFromDesign: o,
              text: s,
              textFromDesign: c,
              fonts: l = [],
              width: u,
              height: d,
              left: f,
              right: p,
              top: m,
              bottom: h,
              center: g,
              className: _,
              stylesPresetsClassName: v,
              visible: y = !0,
              opacity: b,
              rotation: x = 0,
              verticalAlignment: S = `top`,
              isEditable: w = !1,
              environment: T = G.current,
              withExternalLayout: D = !1,
              positionSticky: O,
              positionStickyTop: k,
              positionStickyRight: j,
              positionStickyBottom: M,
              positionStickyLeft: ee,
              __htmlStructure: P,
              __fromCanvasComponent: te = !1,
              _forwardedOverrideId: F,
              _forwardedOverrides: ne,
              _usesDOMRect: re,
              children: ie,
              ...ae
            } = e,
            oe = ro(),
            se = Co(e),
            ce = N(null),
            ue = n ?? ce,
            { navigate: de, getRoute: fe } = jt(),
            I = Nt();
          (Ln(e.preload ?? []), Oo(e, ue));
          let pe = C(_g),
            me = sl(),
            L = s,
            he = F ?? r;
          if (he && ne) {
            let e = ne[he];
            typeof e == `string` && (L = e);
          }
          let R = ``;
          if (L) {
            let e = df(L);
            R = P ? P.replace(jy, e) : `<p>${e}</p>`;
          } else if (a) R = a;
          else if (c) {
            let e = df(c);
            R = P ? P.replace(jy, e) : `<p>${e}</p>`;
          } else o && (R = o);
          let ge = kl(),
            _e = t(() => (me || !fe || !I ? R : ff(R, fe, I, ge)), [R, fe, I, ge]);
          if (
            (A(() => {
              let e = ue.current;
              if (e === null) return;
              function t(e) {
                let t = Cl(e.target, ue.current);
                !xn(e) &&
                  de &&
                  t &&
                  t.getAttribute(`target`) !== `_blank` &&
                  pl(de, t, ge) &&
                  e.preventDefault();
              }
              return (
                e.addEventListener(`click`, t),
                () => {
                  e.removeEventListener(`click`, t);
                }
              );
            }, [de, ge]),
            hf(l, te, ue),
            !y)
          )
            return null;
          let ve = w && T() === G.canvas,
            z = {
              outline: `none`,
              display: `flex`,
              flexDirection: `column`,
              justifyContent: mf(S),
              opacity: ve ? 0 : b,
              flexShrink: 0,
            },
            ye = G.hasRestrictions(),
            be = eo(e, oe || 0, !1),
            xe = re && (u === `auto` || d === `auto`),
            Se = !!e.transformTemplate || !be || !ye || te || xe,
            Ce = Se ? (e.transformTemplate ?? So(g)) : void 0;
          if (!D) {
            if (be && ye && !xe) {
              let e = Y.getNumber(x).toFixed(4);
              ((z.transform = `translate(${be.x}px, ${be.y}px) rotate(${e}deg)`),
                (z.width = be.width),
                (z.minWidth = be.width),
                (z.height = be.height));
            } else
              ((z.left = f),
                (z.right = p),
                (z.top = m),
                (z.bottom = h),
                (z.width = u),
                (z.height = d),
                (z.rotate = x));
            O
              ? (!me || pe) &&
                ((z.position = `sticky`),
                (z.willChange = `transform`),
                (z.top = k),
                (z.right = j),
                (z.bottom = M),
                (z.left = ee))
              : me && (e.positionFixed || e.positionAbsolute) && (z.position = `absolute`);
          }
          return (
            dc(e, z),
            cc(e, z),
            Object.assign(z, e.style),
            /* @__PURE__ */ E(le.div, {
              id: r,
              ref: ue,
              ...lf(Vh(ae)),
              ...yo(Se ? g : void 0, e.style),
              style: z,
              layoutId: se,
              "data-framer-name": i,
              "data-framer-component-type": `DeprecatedRichText`,
              "data-center": g,
              className: pc(_, v, My),
              transformTemplate: Ce,
              dangerouslySetInnerHTML: { __html: _e },
            })
          );
        })
      )),
      (Py = {
        opacity: 1,
        y: 0,
        x: 0,
        scale: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        skewX: 0,
        skewY: 0,
        filter: `none`,
      }),
      (Fy =
        /\p{Regional_Indicator}{2}|\p{Emoji}\p{Emoji_Modifier}?\p{Variation_Selector}?(?:\u{200d}\p{Emoji}\p{Emoji_Modifier}?\p{Variation_Selector}?)*|./gu),
      (Iy = /* @__PURE__ */ D(function (e, t) {
        return /* @__PURE__ */ E(`svg`, { ...e, ref: t, children: e.children });
      })),
      (Ly = /* @__PURE__ */ le.create(Iy)),
      (Ry = /* @__PURE__ */ D(function ({ viewBoxScale: e, viewBox: t, children: n, ...r }, i) {
        return /* @__PURE__ */ E(Ly, {
          ...r,
          ref: i,
          viewBox: t,
          children: /* @__PURE__ */ E(le.foreignObject, {
            width: `100%`,
            height: `100%`,
            className: `framer-fit-text`,
            transform: `scale(${e})`,
            style: { overflow: `visible`, transformOrigin: `center center` },
            children: n,
          }),
        });
      })),
      (zy = []),
      (By = `RichTextContainer`),
      (Vy = /* @__PURE__ */ D(function (e, n) {
        let {
            __fromCanvasComponent: r = !1,
            _forwardedOverrideId: i,
            _forwardedOverrides: a,
            _usesDOMRect: o,
            anchorLinkOffsetY: s,
            as: c,
            bottom: l,
            center: u,
            children: d,
            environment: f = G.current,
            fonts: p = zy,
            height: m,
            isEditable: h = !1,
            left: g,
            name: _,
            opacity: v,
            positionSticky: y,
            positionStickyBottom: b,
            positionStickyLeft: x,
            positionStickyRight: S,
            positionStickyTop: w,
            right: T,
            rotation: D = 0,
            style: O,
            _initialStyle: k,
            stylesPresetsClassNames: A,
            text: j,
            top: M,
            verticalAlignment: ee = `top`,
            visible: P = !0,
            width: te,
            withExternalLayout: F = !1,
            viewBox: ne,
            viewBoxScale: re = 1,
            effect: ie,
            ...ae
          } = e,
          oe = ro(),
          se = f(),
          ce = se === G.canvas,
          le = ce || se === G.export,
          ue = C(_g),
          de = Co(e),
          fe = N(null),
          I = n ?? fe;
        (Oo(e, I), hf(p, r, I));
        let pe = wf(ie, I),
          me = t(() => {
            if (d) return jf(d, A, j, s, void 0, pe.getTokenizer());
          }, [d, A, j, s, pe]);
        if (!P) return null;
        let L = { opacity: h && ce ? 0 : v },
          he = mf(ee);
        he !== st.justifyContent && (L.justifyContent = he);
        let R = {},
          ge = G.hasRestrictions(),
          _e = eo(e, oe || 0, !1),
          ve = o && (te === `auto` || m === `auto`),
          z = !!e.transformTemplate || !_e || !ge || r || ve,
          ye = z ? (e.transformTemplate ?? So(u)) : void 0;
        (F ||
          (_e && ge && !ve
            ? ((R.x = _e.x + (V(O?.x) ? O.x : 0)),
              (R.y = _e.y + (V(O?.y) ? O.y : 0)),
              (R.left = 0),
              (R.top = 0),
              (L.rotate = Y.getNumber(D)),
              (L.width = _e.width),
              (L.minWidth = _e.width),
              (L.height = _e.height))
            : ((L.left = g),
              (L.right = T),
              (L.top = M),
              (L.bottom = l),
              (L.width = te),
              (L.height = m),
              (L.rotate = D)),
          y
            ? (!le || ue) &&
              ((L.position = `sticky`),
              (L.willChange = `transform`),
              (L.top = w),
              (L.right = S),
              (L.bottom = b),
              (L.left = x))
            : ce && (e.positionFixed || e.positionAbsolute) && (L.position = `absolute`)),
          dc(e, L),
          cc(e, L),
          Object.assign(L, k, O, R),
          de && (ae.layout = `preserve-aspect`));
        let be = fo(e.as),
          xe = ae[`data-framer-name`] ?? _,
          Se = lf(Vh(ae)),
          Ce = yo(z ? u : void 0, O);
        return B(e.viewBox)
          ? e.as === void 0
            ? /* @__PURE__ */ E(Ry, {
                ...Se,
                ...Ce,
                ref: I,
                style: L,
                layoutId: de,
                viewBox: ne,
                viewBoxScale: re,
                transformTemplate: ye,
                "data-framer-name": xe,
                "data-framer-component-type": By,
                children: me,
              })
            : /* @__PURE__ */ E(be, {
                ...Se,
                ...Ce,
                ref: I,
                style: L,
                layoutId: de,
                transformTemplate: ye,
                "data-framer-name": xe,
                "data-framer-component-type": By,
                children: /* @__PURE__ */ E(Ry, {
                  viewBox: ne,
                  viewBoxScale: re,
                  style: { width: `100%`, height: `100%` },
                  children: me,
                }),
              })
          : /* @__PURE__ */ E(be, {
              ...Se,
              ...Ce,
              ref: I,
              style: L,
              layoutId: de,
              transformTemplate: ye,
              "data-framer-name": xe,
              "data-framer-component-type": By,
              children: me,
            });
      })),
      (Hy = /* @__PURE__ */ _o(
        /* @__PURE__ */ D(function ({ children: e, html: t, htmlFromDesign: n, ...r }, i) {
          let a = t || e || n;
          if (B(a)) {
            !r.stylesPresetsClassName &&
              H(r.stylesPresetsClassNames) &&
              (r.stylesPresetsClassName = Object.values(r.stylesPresetsClassNames).join(` `));
            let e = { [B(t) ? `html` : `htmlFromDesign`]: a };
            return /* @__PURE__ */ E(Ny, { ...r, ...e, ref: i });
          }
          if (!r.stylesPresetsClassNames && B(r.stylesPresetsClassName)) {
            let [e, t, n, i, a] = r.stylesPresetsClassName.split(` `);
            e === void 0 || t === void 0 || n === void 0 || i === void 0 || a === void 0
              ? console.warn(
                  `Encountered invalid stylesPresetsClassNames: ${r.stylesPresetsClassNames}`
                )
              : (r.stylesPresetsClassNames = { h1: e, h2: t, h3: n, p: i, a });
          }
          return /* @__PURE__ */ E(Vy, { ...r, ref: i, children: T(a) ? a : void 0 });
        })
      )),
      (Uy = `framer/asset-reference,`),
      (Wy = ({
        id: e,
        path: t,
        transform: n,
        repeat: r,
        width: i,
        height: a,
        offsetX: o,
        offsetY: s,
      }) => {
        let c = Wf(t);
        return /* @__PURE__ */ E(`pattern`, {
          id: e,
          width: r ? i : `100%`,
          height: r ? a : `100%`,
          patternContentUnits: r ? void 0 : `objectBoundingBox`,
          patternUnits: r ? `userSpaceOnUse` : void 0,
          x: r ? o : void 0,
          y: r ? s : void 0,
          children: /* @__PURE__ */ E(
            `image`,
            {
              width: r ? i : 1,
              height: r ? a : 1,
              href: c,
              preserveAspectRatio: `none`,
              transform: r ? void 0 : n,
              x: r ? 0 : void 0,
              y: r ? 0 : void 0,
            },
            c
          ),
        });
      }),
      (Gy = /* @__PURE__ */ hn()),
      (Ky = class {
        id;
        svg;
        innerHTML;
        viewBox;
        count;
        constructor(e, t, n, r, i = 0) {
          ((this.id = e),
            (this.svg = t),
            (this.innerHTML = n),
            (this.viewBox = r),
            (this.count = i));
        }
      }),
      (qy = `position: absolute; overflow: hidden; bottom: 0; left: 0; width: 0; height: 0; z-index: 0; contain: strict`),
      (Jy = class {
        entries = /* @__PURE__ */ new Map();
        vectorSetItems = /* @__PURE__ */ new Map();
        debugGetEntries() {
          return this.entries;
        }
        subscribe(e, t, n, r) {
          if (!e || e === ``) return ``;
          let i = this.entries.get(e);
          if (!i) {
            n ||= `svg${String(Sg(e))}_${String(e.length)}`;
            let a = e,
              o,
              s = Kf(e);
            (s &&
              (t && qf(s, n),
              (s.id = n),
              (o = Qf(s)),
              s.removeAttribute(`xmlns`),
              s.removeAttribute(`xlink`),
              s.removeAttribute(`xmlns:xlink`),
              (a = s.outerHTML)),
              (i = this.createDOMElementFor(a, n, o, r)),
              this.entries.set(e, i));
          }
          return ((i.count += 1), i.innerHTML);
        }
        getViewBox(e) {
          if (e && e !== ``) return this.entries.get(e)?.viewBox;
        }
        unsubscribe(e) {
          if (!e || e === ``) return;
          let t = this.entries.get(e);
          t && (--t.count, !(t.count > 0) && setTimeout(() => this.maybeRemoveEntry(e), 5e3));
        }
        maybeRemoveEntry(e) {
          let t = this.entries.get(e);
          t && (t.count > 0 || (this.entries.delete(e), this.removeDOMElement(t)));
        }
        removeDOMElement(e) {
          Gy && document?.getElementById(e.id)?.remove();
        }
        getOrCreateTemplateContainer() {
          let e = document.getElementById(`svg-templates`);
          if (e) return e;
          let t = document.createElement(`div`);
          return (
            (t.id = `svg-templates`),
            (t.ariaHidden = `true`),
            (t.style.cssText = qy),
            document.body.appendChild(t),
            t
          );
        }
        maybeAppendTemplate(e, t) {
          if (document.getElementById(e)) return;
          let n = document.createElement(`div`);
          n.innerHTML = t;
          let r = n.firstElementChild;
          r && ((r.id = e), this.getOrCreateTemplateContainer().appendChild(r));
        }
        createDOMElementFor(e, t, n, r) {
          Gy && this.maybeAppendTemplate(t, e);
          let i = n ? `0 0 ${n.width} ${n.height}` : void 0,
            a = i ? ` viewBox="${i}"` : ``;
          return new Ky(
            t,
            e,
            `<svg style="width:100%;height:100%;${r ? `overflow: visible;` : ``}"${a}><use href="#${t}"/></svg>`,
            i
          );
        }
        template(e, t) {
          return (
            this.vectorSetItems.get(e) ||
              (this.vectorSetItems.set(e, { svg: t, count: 0 }), !Gy) ||
              this.maybeAppendTemplate(e, t),
            `#${e}`
          );
        }
        subscribeToTemplate(e) {
          let t = this.vectorSetItems.get(e);
          if (t)
            return (
              t.count++,
              () => {
                let t = this.vectorSetItems.get(e);
                t &&
                  (t.count--,
                  !(t.count > 0) &&
                    setTimeout(() => {
                      this.vectorSetItems.get(e)?.count ||
                        (this.vectorSetItems.delete(e),
                        Gy && document?.getElementById(e)?.remove());
                    }, 5e3));
              }
            );
        }
        clear() {
          this.entries.clear();
        }
        generateTemplates() {
          let e = [];
          return (
            e.push(`<div id="svg-templates" style="${qy}" aria-hidden="true">`),
            this.entries.forEach((t) => e.push(t.svg)),
            this.vectorSetItems.forEach((t, n) => {
              let r = t.svg;
              e.push(r.includes(`id="${n}"`) ? r : r.replace(/^<svg/u, `<svg id="${n}"`));
            }),
            e.push(`</div>`),
            e.join(`
`)
          );
        }
      }),
      (Yy = /* @__PURE__ */ new Jy()),
      (Xy = {
        cm: 96 / 2.54,
        mm: 96 / 2.54 / 10,
        Q: 96 / 2.54 / 40,
        in: 96,
        pc: 16,
        pt: 96 / 72,
        px: 1,
        em: 16,
        ex: 8,
        ch: 8,
        rem: 16,
      }),
      (Zy = /* @__PURE__ */ D(function (e, t) {
        let n = ro(),
          r = Co(e),
          i = h.useRef(null),
          a = t ?? i,
          o = Cy();
        return (
          Oo(e, i),
          /* @__PURE__ */ E($y, {
            ...e,
            innerRef: a,
            parentSize: n,
            layoutId: r,
            providedWindow: o,
          })
        );
      })),
      (Qy = 5e4),
      ($y = class e extends xg {
        static supportsConstraints = !0;
        static defaultSVGProps = {
          left: void 0,
          right: void 0,
          top: void 0,
          bottom: void 0,
          style: void 0,
          _constraints: { enabled: !0, aspectRatio: null },
          parentSize: 0,
          rotation: 0,
          visible: !0,
          svg: ``,
          shadows: [],
        };
        static defaultProps = { ...xg.defaultProps, ...e.defaultSVGProps };
        static frame(e) {
          return eo(e, e.parentSize || 0);
        }
        container = h.createRef();
        svgElement = null;
        setSVGElement = (e) => {
          ((this.svgElement = e), this.setLayerElement(e));
        };
        previouslyRenderedSVG = ``;
        get frame() {
          return eo(this.props, this.props.parentSize || 0);
        }
        unmountedSVG = ``;
        componentDidMount() {
          if (this.unmountedSVG) {
            let { svgContentId: e } = this.props,
              t = e ? `svg${e}` : null;
            (Yy.subscribe(this.unmountedSVG, !e, t),
              (this.previouslyRenderedSVG = this.unmountedSVG));
          }
          this.props.svgContentId || np(this.container, this.props);
        }
        componentWillUnmount() {
          (Yy.unsubscribe(this.previouslyRenderedSVG),
            (this.unmountedSVG = this.previouslyRenderedSVG),
            (this.previouslyRenderedSVG = ``));
        }
        componentDidUpdate(e) {
          if ((super.componentDidUpdate(e), this.props.svgContentId)) return;
          let { fill: t } = this.props;
          (Qh.isImageObject(t) &&
            Qh.isImageObject(e.fill) &&
            t.src !== e.fill.src &&
            No(this.svgElement, `fill`, null, !1),
            np(this.container, this.props));
        }
        collectLayout(e, t) {
          if (this.props.withExternalLayout) {
            ((t.width = `100%`), (t.height = `100%`), (t.aspectRatio = `inherit`));
            return;
          }
          let n = this.frame,
            {
              rotation: r,
              intrinsicWidth: i,
              intrinsicHeight: a,
              width: o,
              height: s,
            } = this.props,
            c = Y.getNumber(r);
          if (
            ((e.opacity = K(this.props.opacity) ? this.props.opacity : 1), G.hasRestrictions() && n)
          ) {
            (Object.assign(e, {
              transform: `translate(${n.x}px, ${n.y}px) rotate(${c.toFixed(4)}deg)`,
              width: `${n.width}px`,
              height: `${n.height}px`,
            }),
              Za(this.props) && (e.position = `absolute`));
            let r = n.width / (i || 1),
              o = n.height / (a || 1);
            t.transformOrigin = `top left`;
            let { zoom: s, target: l } = rt;
            if (l === G.export) {
              let e = s > 1 ? s : 1;
              ((t.transform = `scale(${r * e}, ${o * e})`), (t.zoom = 1 / e));
            } else t.transform = `scale(${r}, ${o})`;
            i && a && ((t.width = i), (t.height = a));
            return;
          }
          let { left: l, right: u, top: d, bottom: f } = this.props;
          (Object.assign(e, {
            left: l,
            right: u,
            top: d,
            bottom: f,
            width: o,
            height: s,
            rotate: c,
          }),
            Object.assign(t, { left: 0, top: 0, bottom: 0, right: 0, position: `absolute` }));
        }
        render() {
          let {
            id: e,
            visible: t,
            style: n,
            fill: r,
            svg: i,
            intrinsicHeight: a,
            intrinsicWidth: o,
            title: s,
            description: c,
            layoutId: l,
            className: u,
            variants: d,
            withExternalLayout: f,
            innerRef: p,
            svgContentId: m,
            height: h,
            opacity: _,
            width: v,
            requiresOverflowVisible: y,
            ...b
          } = this.props;
          if (!f && (!t || !e)) return null;
          let x = e ?? l ?? `svg`,
            S = this.frame,
            C = S || { width: o || 100, height: a || 100 },
            T = { ...n, imageRendering: `pixelated`, flexShrink: 0 },
            D = {};
          (this.collectLayout(T, D),
            ac(this.props, T),
            dc(this.props, T),
            xg.applyWillChange(this.props, T, !1));
          let O = null;
          if (typeof r == `string` || X.isColorObject(r)) {
            let e = X.isColorObject(r) ? r.initialValue || X.toRgbString(r) : r;
            ((T.fill = e), (T.color = e));
          } else if (kg.isLinearGradient(r)) {
            let t = r,
              n = `${encodeURI(e || ``)}g${kg.hash(t)}`;
            T.fill = `url(#${n})`;
            let { stops: i, x1: a, x2: o, y1: s, y2: c } = If(t, x);
            O = /* @__PURE__ */ E(`svg`, {
              ref: this.setSVGElement,
              width: `100%`,
              height: `100%`,
              style: { position: `absolute` },
              role: `presentation`,
              children: /* @__PURE__ */ E(`linearGradient`, {
                id: n,
                x1: a,
                x2: o,
                y1: s,
                y2: c,
                children: i.map((e, t) =>
                  /* @__PURE__ */ E(
                    `stop`,
                    { offset: e.position, stopColor: e.color, stopOpacity: e.alpha },
                    t
                  )
                ),
              }),
            });
          } else if (jg.isRadialGradient(r)) {
            let t = r,
              n = `${encodeURI(e || ``)}g${jg.hash(t)}`;
            T.fill = `url(#${n})`;
            let i = Lf(t, x);
            O = /* @__PURE__ */ E(`svg`, {
              ref: this.setSVGElement,
              width: `100%`,
              height: `100%`,
              style: { position: `absolute` },
              role: `presentation`,
              children: /* @__PURE__ */ E(`radialGradient`, {
                id: n,
                cy: t.centerAnchorY,
                cx: t.centerAnchorX,
                r: t.widthFactor,
                children: i.stops.map((e, t) =>
                  /* @__PURE__ */ E(
                    `stop`,
                    { offset: e.position, stopColor: e.color, stopOpacity: e.alpha },
                    t
                  )
                ),
              }),
            });
          } else if (Qh.isImageObject(r)) {
            let e = Hf(r, C, x);
            e &&
              ((T.fill = `url(#${e.id})`),
              (O = /* @__PURE__ */ E(`svg`, {
                ref: this.setSVGElement,
                width: `100%`,
                height: `100%`,
                style: { position: `absolute` },
                role: `presentation`,
                children: /* @__PURE__ */ E(`defs`, { children: /* @__PURE__ */ E(Wy, { ...e }) }),
              })));
          }
          let k = { "data-framer-component-type": `SVG` },
            A = !S;
          Object.assign(k, yo(A ? this.props.center : void 0, this.props.style));
          let j =
              !y &&
              !O &&
              !T.fill &&
              !T.background &&
              !T.backgroundImage &&
              i.length < Qy &&
              !$f(i) &&
              !ep(i),
            M = null;
          if (j)
            ((T.backgroundSize = `100% 100%`),
              (T.backgroundImage = Re(i)),
              Yy.unsubscribe(this.previouslyRenderedSVG),
              (this.previouslyRenderedSVG = ``));
          else {
            let e = m ? `svg${m}` : null,
              t = Yy.subscribe(i, !m, e, y);
            (Yy.unsubscribe(this.previouslyRenderedSVG),
              (this.previouslyRenderedSVG = i),
              tp(T) && (T.overflow = `hidden`),
              (M = /* @__PURE__ */ w(g, {
                children: [
                  O,
                  /* @__PURE__ */ E(
                    `div`,
                    {
                      className: `svgContainer`,
                      style: D,
                      ref: this.container,
                      dangerouslySetInnerHTML: { __html: t },
                    },
                    Qh.isImageObject(r) ? r.src : ``
                  ),
                ],
              })));
          }
          let N = fo(this.props.as),
            { href: ee, target: P, rel: te, onClick: F, onTap: ne } = this.props,
            re = s || c;
          return /* @__PURE__ */ E(N, {
            ...k,
            ...lf(Vh(b)),
            layoutId: l,
            transformTemplate: A ? So(this.props.center) : void 0,
            id: e,
            ref: p,
            style: T,
            className: u,
            variants: d,
            tabIndex: this.props.tabIndex,
            role: re ? `img` : void 0,
            "aria-label": s,
            "aria-description": c,
            "aria-hidden": re ? void 0 : `true`,
            onTap: ne,
            onClick: F,
            href: ee,
            target: P,
            rel: te,
            children: M,
          });
        }
      }),
      (eb = /* @__PURE__ */ _o(Zy)),
      (tb = 1e3),
      (nb = `Variable`),
      (rb = `explicitInter`),
      (we.prototype.addChild = function ({ transformer: e = (e) => e }) {
        let t = ee(e(this.get()));
        return (this.onChange((n) => t.set(e(n))), t);
      }));
  }))();
}
export {
  cs as $,
  vd as A,
  Ci as B,
  j_ as C,
  ap as D,
  ug as E,
  gt as F,
  B_ as G,
  fi as H,
  Sp as I,
  Sd as J,
  Yy as K,
  ho as L,
  si as M,
  pt as N,
  op as O,
  ib as P,
  Ed as Q,
  Qr as R,
  P_ as S,
  M_ as T,
  hp as U,
  Ad as V,
  xl as W,
  Nt as X,
  wc as Y,
  il as Z,
  nc as _,
  S_ as a,
  Gf as at,
  Jh as b,
  jp as c,
  Jd as ct,
  _d as d,
  G as dt,
  sl as et,
  D_ as f,
  ot as ft,
  ip as g,
  ct as gt,
  Q_ as h,
  He as ht,
  ba as i,
  jt as it,
  Wp as j,
  rp as k,
  Lv as l,
  mp as lt,
  eb as m,
  ut as mt,
  Z_ as n,
  wi as nt,
  yv as o,
  qd as ot,
  Hy as p,
  st as pt,
  Jr as q,
  c_ as r,
  Lt as rt,
  Dy as s,
  dg as st,
  I_ as t,
  Fn as tt,
  Vn as u,
  mm as ut,
  pg as v,
  N_ as w,
  _p as x,
  pc as y,
  fv as z,
};
//# sourceMappingURL=framer.B6lCkFX8.mjs.map
