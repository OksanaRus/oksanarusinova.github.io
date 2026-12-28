import { t as e } from "./rolldown-runtime.CsN_8e7u.mjs";
import {
  E as t,
  I as n,
  L as r,
  N as i,
  O as a,
  P as o,
  R as s,
  S as c,
  _ as l,
  a as u,
  b as d,
  d as f,
  g as p,
  h as m,
  i as h,
  n as g,
  r as _,
  t as v,
  w as y,
  y as b,
} from "./react.8GfpvW2z.mjs";
import {
  B as x,
  F as S,
  G as C,
  I as w,
  J as ee,
  L as te,
  R as T,
  U as E,
  V as ne,
  W as D,
  X as O,
  _t as k,
  a as A,
  at as j,
  ct as re,
  d as ie,
  et as ae,
  f as oe,
  ht as M,
  k as N,
  l as P,
  q as F,
  s as I,
} from "./framer.CgeXDXIF.mjs";
import { n as L, t as R } from "./toplevel-deps.Csx_85qA.mjs";
function z({ webPageId: e, children: t, style: n, ...r }) {
  let i = {}[e] ?? {};
  switch (e) {
    case `EjG37zR9H`:
    case `v0NP7rg_A`:
    case `aQL_eOTAm`:
    case `jFBc0bflX`:
    case `QAGl8HQm8`:
    case `pVjAhsh5N`:
    case `CuKpzzXMb`:
    case `Q70j7ZVMn`:
    case `yNWqB1Ufr`:
    case `VxhmcIrmF`:
    case `TfvKxublX`:
    case `QijvxGXqd`:
    case `ZZVh6lBF_`:
      return f(R, { ...i, key: `PersonalSiteMasthead`, style: n }, t(!0));
    default:
      return t(!1);
  }
}
function B(e) {
  switch (e) {
    case `EjG37zR9H`:
    case `v0NP7rg_A`:
    case `aQL_eOTAm`:
    case `jFBc0bflX`:
    case `QAGl8HQm8`:
    case `pVjAhsh5N`:
    case `CuKpzzXMb`:
    case `Q70j7ZVMn`:
    case `yNWqB1Ufr`:
    case `VxhmcIrmF`:
    case `TfvKxublX`:
    case `QijvxGXqd`:
    case `ZZVh6lBF_`:
      return [
        { hash: `omptj`, mediaQuery: `(min-width: 1440px)` },
        { hash: `jytzzm`, mediaQuery: `(min-width: 1240px) and (max-width: 1439.98px)` },
        { hash: `fybtl0`, mediaQuery: `(min-width: 810px) and (max-width: 1239.98px)` },
        { hash: `1w43qtx`, mediaQuery: `(max-width: 809.98px)` },
      ];
    default:
      return;
  }
}
function V({ routeId: e, pathVariables: t, localeId: n, collectionUtils: r }) {
  return (se ??= C({
    routes: G,
    routeId: e,
    pathVariables: t,
    localeId: n,
    locales: K,
    collectionUtils: r,
  }));
}
async function H({
  routeId: e,
  pathVariables: n,
  canonicalPathVariables: r,
  localeId: i,
  collectionItemId: u,
  contentLocaleId: p,
  shouldResolveInitialRouteContentState: m = !1,
  serverDatabaseClient: g,
}) {
  (ee({
    checkServerSideRouter: !0,
    disableCustomCode: !1,
    disableHoverOnMobile: !1,
    editorBarDisableFrameAncestorsSecurity: !1,
    scrollRestoration: !0,
    yieldOnTap: !0,
  }),
    F(Y));
  let _ = !X && G[e].abTestingParentId ? { ...G } : G;
  _ !== G && E(_, e);
  let v = J(g),
    y = G[e].page.preload(),
    x = G[e];
  if (m && u === void 0 && x.collectionId) {
    let t = await V({ routeId: e, pathVariables: n, localeId: i, collectionUtils: v });
    ((p ??= t.contentLocaleId), (r ??= t.canonicalPathVariables));
  }
  let S = f(oe, {
      isWebsite: !0,
      environment: `site`,
      routeId: e,
      pathVariables: n,
      canonicalPathVariables: r,
      routes: _,
      collectionUtils: v,
      serverDatabaseClient: g,
      framerSiteId: Y,
      formFieldSchemaHashes: Q,
      notFoundPage: T(() => import(`./SitesNotFoundPage.js@1.4.CgbPI1i_.mjs`)),
      isReducedMotion: void 0,
      localeId: i,
      locales: K,
      preserveQueryParams: void 0,
      siteCanonicalURL: `https://spinning-stack-510745.framer.app`,
      EditorBar:
        s === void 0
          ? void 0
          : (() => {
              if (Z) console.log(`[Framer On-Page Editing] Unavailable because navigator is bot`);
              else
                return T(async () => {
                  s.__framer_editorBarDependencies = {
                    __version: 3,
                    framer: {
                      getChainedLocaleIds: N,
                      useCurrentRoute: ae,
                      useLocaleInfo: j,
                      useRouter: re,
                    },
                    react: {
                      createElement: f,
                      Fragment: o,
                      memo: c,
                      useCallback: a,
                      useEffect: b,
                      useRef: d,
                      useState: l,
                      useLayoutEffect: t,
                    },
                    "react-dom": { createPortal: h },
                    serverDatabaseClient: g,
                  };
                  let { createEditorBar: e } = await import(
                    `data:text/javascript,export%20const%20createEditorBar=()=>()=>null`
                  );
                  return { default: e() };
                });
            })(),
      adaptLayoutToTextDirection: !1,
      LayoutTemplate: z,
      loadSnippetsModule: new P(
        () => import("./XnaRtcwei7L-cbPqu_PXqfvj_sWbaixlEBBiFN_F8iY.DlJvARqE.mjs")
      ),
      initialCollectionItemId: u,
      initialContentLocaleIdOverride: p,
    }),
    C = f(I, { children: S }),
    w = f(ie, { children: C, value: { routes: {} } });
  return (await y, w);
}
function U() {
  X && s.__framer_events.push(arguments);
}
async function W(e, t) {
  function n(e, t, n = !0) {
    if (e.caught || s.__framer_hadFatalError) return;
    let r = t?.componentStack;
    if (n) {
      if (
        (console.warn(
          `Caught a recoverable error. The site is still functional, but might have some UI flickering or degraded page load performance. If you are the author of this website, update external components and check recently added custom code or code overrides to fix the following server/client mismatches:
`,
          e,
          r
        ),
        Math.random() > 0.01)
      )
        return;
    } else
      console.error(
        `Caught a fatal error. Please report the following to the Framer team via https://www.framer.com/contact/:
`,
        e,
        r
      );
    U(n ? `published_site_load_recoverable_error` : `published_site_load_error`, {
      message: String(e),
      componentStack: r,
      stack: r ? void 0 : e instanceof Error && typeof e.stack == `string` ? e.stack : null,
    });
  }
  try {
    let r, a, o, c, l, u, d;
    if (e)
      ((d = JSON.parse(t.dataset.framerHydrateV2)),
        (r = d.routeId),
        (a = d.localeId),
        (o = d.contentLocaleId),
        (c = d.pathVariables),
        (l = d.canonicalPathVariables),
        (u = d.breakpoints),
        (r = E(G, r)));
    else {
      E(G, void 0);
      let e = performance
        .getEntriesByType(`navigation`)[0]
        ?.serverTiming?.find((e) => e.name === `route`)?.description;
      if (e) {
        let t = new URLSearchParams(e);
        ((r = t.get(`id`)), (a = t.get(`locale`)));
        for (let [e, n] of t.entries()) e.startsWith(`var.`) && ((c ??= {}), (c[e.slice(4)] = n));
      }
      if (!r || !a) {
        let e = S(G, decodeURIComponent(location.pathname), !0, K);
        ((r = e.routeId), (a = e.localeId), (c = e.pathVariables));
      }
    }
    let f = q(),
      p = J(f),
      m = H({
        routeId: r,
        localeId: a,
        contentLocaleId: o,
        pathVariables: c,
        canonicalPathVariables: l,
        collectionItemId: e ? d?.collectionItemId : void 0,
        shouldResolveInitialRouteContentState: !e,
        serverDatabaseClient: f,
      });
    s !== void 0 &&
      (async () => {
        let e = G[r],
          t = K.find(({ id: e }) => (a ? e === a : e === "default")).code,
          n;
        n =
          d?.collectionItemId === void 0
            ? e?.collectionId
              ? await (
                  await V({ routeId: r, pathVariables: c, localeId: a, collectionUtils: p })
                ).collectionItemId
              : null
            : d.collectionItemId;
        let i = Intl.DateTimeFormat().resolvedOptions(),
          o = i.timeZone,
          l = i.locale;
        (await new Promise((e) => {
          document.prerendering
            ? document.addEventListener(`prerenderingchange`, e, { once: !0 })
            : e();
        }),
          s.__framer_events.push([
            `published_site_pageview`,
            {
              framerSiteId: Y,
              version: 2,
              routePath: e?.path || `/`,
              collectionItemId: n,
              framerLocale: t || null,
              webPageId: e?.abTestingVariantId ?? r,
              abTestId: e?.abTestId,
              referrer: document.referrer || null,
              url: s.location.href,
              hostname: s.location.hostname || null,
              pathname: s.location.pathname || null,
              hash: s.location.hash || null,
              search: s.location.search || null,
              timezone: o,
              locale: l,
            },
            `eager`,
          ]),
          await k({
            priority: `background`,
            ensureContinueBeforeUnload: !0,
            continueAfter: `paint`,
          }),
          document.dispatchEvent(
            new CustomEvent(`framer:pageview`, {
              detail: {
                framerLocale: t || null,
                abTestId: e?.abTestId,
                abTestingVariantId: e?.abTestingVariantId,
                abTestingVariantName: e?.abTestingVariantName,
                webPageId: r,
              },
            })
          ));
      })();
    let h = await m;
    e
      ? (M(`framer-rewrite-breakpoints`, () => {
          (D(u), s.__framer_onRewriteBreakpoints?.(u));
        }),
        (Z ? (e) => e() : i)(() => {
          (ne(), O(), v(t, h, { onRecoverableError: n }));
        }))
      : (await x(), _(t, { onRecoverableError: n }).render(h));
  } catch (e) {
    throw (n(e, void 0, !1), e);
  }
}
var G, K, q, J, Y, X, Z, se, Q;
function $() {
  return ($ = e(() => {
    if (
      (n(),
      te(),
      y(),
      u(),
      g(),
      L(),
      (G = {
        EjG37zR9H: {
          elements: {},
          page: T(() => import("./3DxM_ZPbyyp_P1U-VIIYNBwIuO5YgqYArym9ShO15IM.C09Uaim9.mjs")),
          path: `/`,
        },
        v0NP7rg_A: {
          elements: { eAQ3ktVHP: `portfolio` },
          page: T(() => import("./XfmxDkfsN2OoDIICIbFRpXc6ZfHSbc5Pcx3GjcW1pLA.7AK_WYeE.mjs")),
          path: `/portfolio`,
        },
        aQL_eOTAm: {
          elements: { LzK9Rer8f: `research-1`, mEW_aRsFW: `research`, XnacIMfmh: `prototype` },
          page: T(() => import("./0JRCJ8-JT6RVlJvUouq2ynufisOh3sWPClQTk3Ud8rk.D8dmKk3R.mjs")),
          path: `/old/connecthub-2`,
        },
        jFBc0bflX: {
          elements: {
            CXicQXHyJ: `research-map`,
            iKWTngtWU: `prototype`,
            sEeKPetuQ: `research`,
            WCKLuUHte: `research-1`,
          },
          page: T(() => import("./6HO1tenxFw_eV4maeBVXr5SYPgvaihPxkd2Rh5dGG9U.DI6pomve.mjs")),
          path: `/old/mappingtool-2`,
        },
        pVjAhsh5N: {
          elements: { N2qrz6sgb: `research`, PXDWSVpoO: `prototype` },
          page: T(() => import("./Ppd0lw6h-PQf4UPmDiOGjgVqK2BpL_xvxqRILAToSho.JRQvK6AJ.mjs")),
          path: `/old/dfd-2`,
        },
        CuKpzzXMb: {
          elements: { LVMJdOstt: `research2`, vCiuHYrzF: `naviagtion` },
          page: T(() => import("./xXgP48XB1qnKHuYMf7C-q7G_tLvr2L5Ts6UPBlQuMd4.B_8RLIWF.mjs")),
          path: `/old/enrollments-2`,
        },
        Q70j7ZVMn: {
          elements: { SOKv0e65U: `основные-макеты` },
          page: T(() => import("./KHsdc4Q9_yZh4WGuXt3dUWKBLtyv-x4RPO-TmwPl7u0.BJhSE-0e.mjs")),
          path: `/old/rts-2`,
        },
        yNWqB1Ufr: {
          elements: { pgATl2aPl: `основные-макеты` },
          page: T(() => import("./6BnoVSFHPu4ygyZX9h7b_oTKQJLxyh97DHD6LdFLI8s.B34cRgp1.mjs")),
          path: `/portfolio/connecthub`,
        },
        VxhmcIrmF: {
          elements: { mN6OChvT2: `основные-макеты` },
          page: T(() => import("./0X7caMlrmyIQDLVbogM5FGknPu4qLd7aPWzzPJaNX0U.BfqgoXAj.mjs")),
          path: `/portfolio/enrollments-2`,
        },
        TfvKxublX: {
          elements: { Am2tgD1GT: `основные-макеты` },
          page: T(() => import("./KCXY-IzBCWAg5u37CVSNaBD36CEO73El4Yx2Yu2NHAs.Cf8Fka6i.mjs")),
          path: `/portfolio/rts`,
        },
        QijvxGXqd: {
          elements: {},
          page: T(() => import("./k4Znsm8zDDLF1Qjgd_gqEik1OuuTPa2twJr5NOC5wac.WKkYteR6.mjs")),
          path: `/portfolio/dfd`,
        },
        ZZVh6lBF_: {
          elements: { QIxgoHa8f: `основные-макеты` },
          page: T(() => import("./seYkGZs5ZdWk9W5t4ttVY6w7x3UIU4YyWyDnAe5x87k.sJNB2sCP.mjs")),
          path: `/portfolio/mappingtool`,
        },
        QTvFjcQ1S: {
          elements: {},
          page: T(() => import("./NHwOtSKVR6f1D9qTMT9Pi4co1qrZFhujBcf7Sk8U5EU.DofaXwvJ.mjs")),
          path: `/pdf`,
        },
        WtabpgjeG: {
          elements: {},
          page: T(() => import("./RD_wW1Yh3gizCSvDoirc7ym7QREWv3eZtEnsBjwQKu0.P_BWZ4EK.mjs")),
          path: `/pdf-ru`,
        },
      }),
      (K = [{ code: `ru`, id: `default`, name: `Russian`, slug: ``, textDirection: `ltr` }]),
      (q = () => void 0),
      (J = (e) => ({})),
      (Y = `235494f6b8b87cdc6bdfd4b27aa8bcad0ba86c35f14404358bac283870c9a96a`),
      (X = typeof document < `u`),
      (Z = X && /bot|-google|google-|yandex|ia_archiver|crawl|spider/iu.test(r.userAgent)),
      (Q = void 0),
      X)
    ) {
      ((s.__framer_importFromPackage = (e, t) => () =>
        f(A, { error: `Package component not supported: "` + t + `" in "` + e + `"` })),
        (s.__framer_events = s.__framer_events || []),
        w());
      let e = document.getElementById(`main`);
      `framerHydrateV2` in e.dataset ? W(!0, e) : W(!1, e);
    }
  }))();
}
$();
export { q as createServerDatabaseClient, B as getLayoutTemplateBreakpoints, H as getPageRoot };
//# sourceMappingURL=script_main.DkD07zuc.mjs.map
