import { t as e } from "./rolldown-runtime.CsN_8e7u.mjs";
import {
  A as t,
  C as n,
  P as r,
  b as i,
  j as ee,
  l as a,
  o,
  p as s,
  s as c,
  w as l,
} from "./react.8GfpvW2z.mjs";
import {
  $ as te,
  A as u,
  C as d,
  K as ne,
  L as f,
  M as p,
  at as re,
  c as m,
  dt as h,
  h as g,
  it as _,
  j as v,
  m as y,
  n as b,
  nt as ie,
  o as ae,
  ot as oe,
  p as x,
  r as S,
  st as C,
  tt as se,
  u as w,
  v as T,
  x as E,
} from "./framer.CgeXDXIF.mjs";
import { T as D, i as ce, o as le, t as O } from "./motion.DPgTyaSM.mjs";
import { i as k, n as A, r as ue, t as de } from "./FZfftxcm3.Kr1XzTJ_.mjs";
import { i as j, n as M, r as N, t as fe } from "./ksQr_zVQP.DmfAKP92.mjs";
import { n as P, t as F } from "./Video.Ce8zbiv9.mjs";
import {
  a as pe,
  c as I,
  d as me,
  f as L,
  i as R,
  l as z,
  m as B,
  n as he,
  o as V,
  p as H,
  r as U,
  s as W,
  t as ge,
  u as G,
} from "./U3NyadGC3.BLKvCsnc.mjs";
import { i as _e, n as ve, r as ye, t as be } from "./HftgEsO0a.WH2ACQnc.mjs";
import { i as xe, n as Se, r as Ce, t as we } from "./rHJW28QP9.C8EUd5dn.mjs";
import { i as Te, n as Ee, r as De, t as Oe } from "./SDQdvccR0.pxfzuliq.mjs";
import { n as ke, r as Ae } from "./aQL_eOTAm.BGji2DwU.mjs";
var K, q, J, Y, X, je, Me, Ne, Z, Q, Pe, Fe, Ie, Le, $, Re;
function ze() {
  return (ze = e(() => {
    (c(),
      f(),
      O(),
      l(),
      P(),
      G(),
      k(),
      _e(),
      j(),
      xe(),
      Te(),
      I(),
      R(),
      B(),
      ke(),
      (K = u(z)),
      (q = u(F)),
      (J = {
        kRIcmfdc9: `(min-width: 1240px) and (max-width: 1439.98px)`,
        mSSArEkuf: `(min-width: 1440px)`,
        OKBdZqY9U: `(min-width: 810px) and (max-width: 1239.98px)`,
        ulIRTz2D_: `(max-width: 809.98px)`,
      }),
      (Y = () => typeof document < `u`),
      (X = []),
      (je = `framer-FkGN0`),
      (Me = {
        kRIcmfdc9: `framer-v-10wtumm`,
        mSSArEkuf: `framer-v-1na5ixm`,
        OKBdZqY9U: `framer-v-1as8k83`,
        ulIRTz2D_: `framer-v-q3g0ln`,
      }),
      (Ne = (e, t, n) => (e && t ? `position` : n)),
      (Z = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (Q = { Desktop: `mSSArEkuf`, Laptop: `kRIcmfdc9`, Phone: `ulIRTz2D_`, Tablet: `OKBdZqY9U` }),
      (Pe = ({ value: e }) =>
        _()
          ? null
          : /*#__PURE__*/ o(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (Fe = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: Q[r.variant] ?? r.variant ?? `mSSArEkuf`,
      })),
      (Ie = /*#__PURE__*/ s(function (e, s) {
        let c = i(null),
          l = s ?? c;
        n();
        let { activeLocale: u, contentLocale: d, setLocale: ne } = re(),
          f = te(),
          { style: h, className: _, layoutId: v, variant: T, ...O } = Fe(e),
          k = ee(() => Ae({}, d), [d]);
        oe(k);
        let [A, ue] = ie(T, J, !1),
          j = E(je, ge, we, me, fe, be, pe, de, Oe),
          M = t(ae)?.isLayoutTemplate,
          N = !!t(le)?.transition?.layout,
          P = Ne(M, N),
          I = () => !Y() || ![`OKBdZqY9U`, `ulIRTz2D_`].includes(A),
          L = C(`mEW_aRsFW`),
          R = i(null),
          B = () => !Y() || A === `OKBdZqY9U`,
          he = () => !Y() || A !== `OKBdZqY9U`,
          V = () => !Y() || A === `ulIRTz2D_`,
          H = C(`LzK9Rer8f`),
          U = i(null),
          W = C(`XnacIMfmh`),
          G = i(null);
        return (
          se({}),
          /*#__PURE__*/ o(ae.Provider, {
            value: {
              activeVariantId: A,
              humanReadableVariantMap: Q,
              primaryVariantId: `mSSArEkuf`,
              variantClassNames: Me,
            },
            children: /*#__PURE__*/ a(ce, {
              id: v ?? `aQL_eOTAm`,
              children: [
                /*#__PURE__*/ o(Pe, { value: `html body { background: rgb(253, 251, 248); }` }),
                /*#__PURE__*/ a(D.div, {
                  ...O,
                  className: E(j, `framer-1na5ixm`, _),
                  ref: l,
                  style: { ...h },
                  children: [
                    /*#__PURE__*/ o(x, {
                      breakpoint: A,
                      overrides: {
                        OKBdZqY9U: { height: 800, width: f?.width || `100vw` },
                        ulIRTz2D_: { height: 800, width: f?.width || `100vw` },
                      },
                      children: /*#__PURE__*/ o(b, {
                        height: 1e3,
                        y: f?.y || 0,
                        children: /*#__PURE__*/ o(S, {
                          className: `framer-yuhbxu-container`,
                          layout: P,
                          nodeId: `LrYHa4sh9`,
                          scopeId: `aQL_eOTAm`,
                          children: /*#__PURE__*/ o(x, {
                            breakpoint: A,
                            overrides: {
                              OKBdZqY9U: { style: { width: `100%` }, variant: Z(`YCYFEcIjL`) },
                              ulIRTz2D_: { style: { width: `100%` }, variant: Z(`XJ7hq0Zpp`) },
                            },
                            children: /*#__PURE__*/ o(z, {
                              height: `100%`,
                              id: `LrYHa4sh9`,
                              layoutId: `LrYHa4sh9`,
                              style: { height: `100%` },
                              variant: Z(`IstTIDm1f`),
                              width: `100%`,
                            }),
                          }),
                        }),
                      }),
                    }),
                    /*#__PURE__*/ a(D.div, {
                      className: `framer-65ewut`,
                      layout: P,
                      children: [
                        I() &&
                          /*#__PURE__*/ o(`div`, {
                            className: `framer-12b4j7y hidden-1as8k83 hidden-q3g0ln`,
                            children: /*#__PURE__*/ a(`div`, {
                              className: `framer-1ubohen`,
                              children: [
                                /*#__PURE__*/ a(`div`, {
                                  className: `framer-1vi9fta`,
                                  children: [
                                    /*#__PURE__*/ o(y, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ o(r, {
                                        children: /*#__PURE__*/ o(`h1`, {
                                          className: `framer-styles-preset-p50exy`,
                                          "data-styles-preset": `U3NyadGC3`,
                                          dir: `auto`,
                                          children: `Customer Connect Hub`,
                                        }),
                                      }),
                                      className: `framer-1p69018`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ a(`div`, {
                                      className: `framer-1fu46tx`,
                                      children: [
                                        /*#__PURE__*/ o(y, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ o(r, {
                                            children: /*#__PURE__*/ o(`p`, {
                                              className: `framer-styles-preset-1504gar`,
                                              "data-styles-preset": `rHJW28QP9`,
                                              dir: `auto`,
                                              children: /*#__PURE__*/ o(w, {
                                                href: {
                                                  hash: `:LzK9Rer8f`,
                                                  webPageId: `aQL_eOTAm`,
                                                },
                                                motionChild: !0,
                                                nodeId: `mEW_aRsFW`,
                                                openInNewTab: !1,
                                                preserveParams: !1,
                                                relValues: [],
                                                scopeId: `aQL_eOTAm`,
                                                smoothScroll: !0,
                                                children: /*#__PURE__*/ o(D.a, {
                                                  className: `framer-styles-preset-fx4193`,
                                                  "data-styles-preset": `uWIEDCuYW`,
                                                  children: /*#__PURE__*/ o(`strong`, {
                                                    children: `Пользовательские исследования`,
                                                  }),
                                                }),
                                              }),
                                            }),
                                          }),
                                          className: `framer-ajsyt9`,
                                          fonts: [`Inter`, `Inter-Bold`],
                                          id: L,
                                          ref: R,
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ o(y, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ o(r, {
                                            children: /*#__PURE__*/ o(`p`, {
                                              className: `framer-styles-preset-1504gar`,
                                              "data-styles-preset": `rHJW28QP9`,
                                              dir: `auto`,
                                              children: /*#__PURE__*/ o(w, {
                                                href: {
                                                  hash: `:XnacIMfmh`,
                                                  webPageId: `aQL_eOTAm`,
                                                },
                                                motionChild: !0,
                                                nodeId: `eLiCKYnsG`,
                                                openInNewTab: !1,
                                                relValues: [],
                                                scopeId: `aQL_eOTAm`,
                                                smoothScroll: !0,
                                                children: /*#__PURE__*/ o(D.a, {
                                                  className: `framer-styles-preset-fx4193`,
                                                  "data-styles-preset": `uWIEDCuYW`,
                                                  children: /*#__PURE__*/ o(`strong`, {
                                                    children: `Прототипы и макеты`,
                                                  }),
                                                }),
                                              }),
                                            }),
                                          }),
                                          className: `framer-1bv4lv8`,
                                          fonts: [`Inter`, `Inter-Bold`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ o(`div`, {
                                  className: `framer-hq9oh3`,
                                  children: /*#__PURE__*/ o(w, {
                                    href: { webPageId: `v0NP7rg_A` },
                                    motionChild: !0,
                                    nodeId: `BaZx7EEBe`,
                                    openInNewTab: !1,
                                    scopeId: `aQL_eOTAm`,
                                    children: /*#__PURE__*/ o(D.a, {
                                      className: `framer-1425qjy framer-1i8cw8e`,
                                      "data-framer-name": `Button`,
                                      children: /*#__PURE__*/ o(`div`, {
                                        className: `framer-7aia9y`,
                                        children: /*#__PURE__*/ a(g, {
                                          className: `framer-1ikp9ft`,
                                          requiresOverflowVisible: !1,
                                          svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 13.271 12.414" overflow="visible"><path d="M 0 6.207 L 6.207 12.414 L 7.621 11 L 2.828 6.207 L 7.621 1.414 L 6.207 0 Z M 5.65 6.207 L 11.857 12.414 L 13.271 11 L 8.478 6.207 L 13.271 1.414 L 11.857 0 Z" fill="rgb(255, 255, 255)"></path></svg>`,
                                          withExternalLayout: !0,
                                          children: [
                                            /*#__PURE__*/ o(g, {
                                              className: `framer-1546ewt`,
                                              requiresOverflowVisible: !1,
                                              svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 7.621 12.414" overflow="visible"><path d="M 0 6.207 L 6.207 12.414 L 7.621 11 L 2.828 6.207 L 7.621 1.414 L 6.207 0 Z" fill="transparent"></path></svg>`,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ o(g, {
                                              className: `framer-14cv0b4`,
                                              requiresOverflowVisible: !1,
                                              svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 7.621 12.414" overflow="visible"><path d="M 0 6.207 L 6.207 12.414 L 7.621 11 L 2.828 6.207 L 7.621 1.414 L 6.207 0 Z" fill="transparent"></path></svg>`,
                                              withExternalLayout: !0,
                                            }),
                                          ],
                                        }),
                                      }),
                                    }),
                                  }),
                                }),
                              ],
                            }),
                          }),
                        /*#__PURE__*/ a(`div`, {
                          className: `framer-1fo02nk`,
                          children: [
                            B() &&
                              /*#__PURE__*/ a(`div`, {
                                className: `framer-gtfho6 hidden-1na5ixm hidden-10wtumm hidden-q3g0ln`,
                                children: [
                                  /*#__PURE__*/ o(`div`, {
                                    className: `framer-y88u7r`,
                                    children: /*#__PURE__*/ o(y, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ o(r, {
                                        children: /*#__PURE__*/ o(`h1`, {
                                          className: `framer-styles-preset-p50exy`,
                                          "data-styles-preset": `U3NyadGC3`,
                                          dir: `auto`,
                                          children: `Customer Connect Hub`,
                                        }),
                                      }),
                                      className: `framer-wpsku9`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                  /*#__PURE__*/ o(w, {
                                    href: { webPageId: `v0NP7rg_A` },
                                    motionChild: !0,
                                    nodeId: `guDY3yk69`,
                                    openInNewTab: !1,
                                    scopeId: `aQL_eOTAm`,
                                    children: /*#__PURE__*/ o(D.a, {
                                      className: `framer-18zjtti framer-1i8cw8e`,
                                      "data-border": !0,
                                      "data-framer-name": `Button`,
                                      children: /*#__PURE__*/ o(`div`, {
                                        className: `framer-5v2bvz`,
                                        children: /*#__PURE__*/ a(g, {
                                          className: `framer-kadg2t`,
                                          requiresOverflowVisible: !1,
                                          svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 13.271 12.414" overflow="visible"><path d="M 0 6.207 L 6.207 12.414 L 7.621 11 L 2.828 6.207 L 7.621 1.414 L 6.207 0 Z M 5.65 6.207 L 11.857 12.414 L 13.271 11 L 8.478 6.207 L 13.271 1.414 L 11.857 0 Z" fill="rgb(0,0,0)"></path></svg>`,
                                          withExternalLayout: !0,
                                          children: [
                                            /*#__PURE__*/ o(g, {
                                              className: `framer-8v25a9`,
                                              requiresOverflowVisible: !1,
                                              svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 7.621 12.414" overflow="visible"><path d="M 0 6.207 L 6.207 12.414 L 7.621 11 L 2.828 6.207 L 7.621 1.414 L 6.207 0 Z" fill="transparent"></path></svg>`,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ o(g, {
                                              className: `framer-egaqrn`,
                                              requiresOverflowVisible: !1,
                                              svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 7.621 12.414" overflow="visible"><path d="M 0 6.207 L 6.207 12.414 L 7.621 11 L 2.828 6.207 L 7.621 1.414 L 6.207 0 Z" fill="transparent"></path></svg>`,
                                              withExternalLayout: !0,
                                            }),
                                          ],
                                        }),
                                      }),
                                    }),
                                  }),
                                ],
                              }),
                            /*#__PURE__*/ a(`div`, {
                              className: `framer-1xs21xk`,
                              children: [
                                he() &&
                                  /*#__PURE__*/ o(x, {
                                    breakpoint: A,
                                    overrides: {
                                      ulIRTz2D_: {
                                        children: /*#__PURE__*/ o(r, {
                                          children: /*#__PURE__*/ o(`h2`, {
                                            className: `framer-styles-preset-qvrn1k`,
                                            "data-styles-preset": `ksQr_zVQP`,
                                            dir: `auto`,
                                            children: /*#__PURE__*/ o(`strong`, {
                                              children: `Обзор проекта`,
                                            }),
                                          }),
                                        }),
                                      },
                                    },
                                    children: /*#__PURE__*/ o(y, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ o(r, {
                                        children: /*#__PURE__*/ o(`h2`, {
                                          className: `framer-styles-preset-qvrn1k`,
                                          "data-styles-preset": `ksQr_zVQP`,
                                          children: /*#__PURE__*/ o(`strong`, {
                                            children: `Обзор проекта`,
                                          }),
                                        }),
                                      }),
                                      className: `framer-c7qg20 hidden-1as8k83`,
                                      fonts: [`Inter`, `Inter-Bold`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                /*#__PURE__*/ o(y, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ a(r, {
                                    children: [
                                      /*#__PURE__*/ o(`p`, {
                                        className: `framer-styles-preset-12u88cl`,
                                        "data-styles-preset": `HftgEsO0a`,
                                        dir: `auto`,
                                        children: `Customer Connect Hub — многолетний проект, направленный на консолидацию двух зрелых продуктов: iEDI Clearinghouse и Optum Connect Center. Изначально разработанные для разных ниш одной индустрии, со временем продукты эволюционировали, их функциональность пересеклась, и они начали конкурировать между собой, создавая фрагментированный пользовательский опыт и дублирование решений.`,
                                      }),
                                      /*#__PURE__*/ o(`p`, {
                                        className: `framer-styles-preset-12u88cl`,
                                        "data-styles-preset": `HftgEsO0a`,
                                        dir: `auto`,
                                        children: `В этом кейсе рассматриваются UX-стратегия и ключевые дизайнерские решения, лежащие в основе создания целостной платформы с сохранением существующего пользовательского поведения.`,
                                      }),
                                    ],
                                  }),
                                  className: `framer-g0ugjq`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                B() &&
                                  /*#__PURE__*/ o(y, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ o(r, {
                                      children: /*#__PURE__*/ o(`h2`, {
                                        className: `framer-styles-preset-qvrn1k`,
                                        "data-styles-preset": `ksQr_zVQP`,
                                        dir: `auto`,
                                        children: /*#__PURE__*/ o(`strong`, {
                                          children: `Обзор проекта`,
                                        }),
                                      }),
                                    }),
                                    className: `framer-4ajm5s hidden-1na5ixm hidden-10wtumm hidden-q3g0ln`,
                                    fonts: [`Inter`, `Inter-Bold`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                              ],
                            }),
                            /*#__PURE__*/ o(y, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ o(r, {
                                children: /*#__PURE__*/ o(`h3`, {
                                  className: `framer-styles-preset-bdezu4`,
                                  "data-styles-preset": `TWYWOtjjp`,
                                  dir: `auto`,
                                  children: `Основные Макеты`,
                                }),
                              }),
                              className: `framer-alg1zx`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            /*#__PURE__*/ a(`div`, {
                              className: `framer-10iaog5`,
                              children: [
                                /*#__PURE__*/ a(`div`, {
                                  className: `framer-17m0ba0`,
                                  children: [
                                    /*#__PURE__*/ a(`div`, {
                                      className: `framer-rbdi59`,
                                      children: [
                                        /*#__PURE__*/ o(x, {
                                          breakpoint: A,
                                          overrides: {
                                            ulIRTz2D_: {
                                              children: /*#__PURE__*/ o(r, {
                                                children: /*#__PURE__*/ o(`h6`, {
                                                  className: `framer-styles-preset-yhn7fw`,
                                                  "data-styles-preset": `SDQdvccR0`,
                                                  dir: `auto`,
                                                  style: { "--framer-text-color": `rgb(0, 0, 0)` },
                                                  children: /*#__PURE__*/ o(`strong`, {
                                                    children: `Landing`,
                                                  }),
                                                }),
                                              }),
                                            },
                                          },
                                          children: /*#__PURE__*/ o(y, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ o(r, {
                                              children: /*#__PURE__*/ o(`h6`, {
                                                className: `framer-styles-preset-1uytke0`,
                                                "data-styles-preset": `FZfftxcm3`,
                                                dir: `auto`,
                                                style: { "--framer-text-color": `rgb(0, 0, 0)` },
                                                children: /*#__PURE__*/ o(`strong`, {
                                                  children: `Landing`,
                                                }),
                                              }),
                                            }),
                                            className: `framer-lwfxto`,
                                            fonts: [`Inter`, `Inter-Bold`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                        /*#__PURE__*/ o(`div`, {
                                          className: `framer-z3nmgz`,
                                          children: /*#__PURE__*/ o(x, {
                                            breakpoint: A,
                                            overrides: {
                                              kRIcmfdc9: {
                                                background: {
                                                  alt: ``,
                                                  fit: `fit`,
                                                  intrinsicHeight: 1080,
                                                  intrinsicWidth: 1920,
                                                  loading: p((f?.y || 0) + 1568.4701),
                                                  pixelHeight: 1080,
                                                  pixelWidth: 1920,
                                                  positionX: `left`,
                                                  positionY: `top`,
                                                  sizes: `calc(max((${f?.width || `100vw`} - 124px) / 2, 1px) * 0.9989)`,
                                                  src: `../../assets/images/i0LvIiCzwhuxRlm80JSS3rAGA8.png`,
                                                  srcSet: `../../assets/images/i0LvIiCzwhuxRlm80JSS3rAGA8-1e71cb.png 512w,../../assets/images/i0LvIiCzwhuxRlm80JSS3rAGA8-fc07cc.png 1024w,../../assets/images/i0LvIiCzwhuxRlm80JSS3rAGA8.png 1920w`,
                                                },
                                              },
                                              OKBdZqY9U: {
                                                background: {
                                                  alt: ``,
                                                  fit: `fit`,
                                                  intrinsicHeight: 1080,
                                                  intrinsicWidth: 1920,
                                                  loading: p((f?.y || 0) + 1309.6701),
                                                  pixelHeight: 1080,
                                                  pixelWidth: 1920,
                                                  positionX: `left`,
                                                  positionY: `top`,
                                                  sizes: `calc(max((${f?.width || `100vw`} - 108px) / 2, 1px) * 0.9989)`,
                                                  src: `../../assets/images/i0LvIiCzwhuxRlm80JSS3rAGA8.png`,
                                                  srcSet: `../../assets/images/i0LvIiCzwhuxRlm80JSS3rAGA8-1e71cb.png 512w,../../assets/images/i0LvIiCzwhuxRlm80JSS3rAGA8-fc07cc.png 1024w,../../assets/images/i0LvIiCzwhuxRlm80JSS3rAGA8.png 1920w`,
                                                },
                                              },
                                              ulIRTz2D_: {
                                                background: {
                                                  alt: ``,
                                                  fit: `fit`,
                                                  intrinsicHeight: 1080,
                                                  intrinsicWidth: 1920,
                                                  loading: p((f?.y || 0) + 955.4701),
                                                  pixelHeight: 1080,
                                                  pixelWidth: 1920,
                                                  positionX: `left`,
                                                  positionY: `top`,
                                                  sizes: `calc(max((${f?.width || `100vw`} - 60px) / 2, 1px) * 0.9989)`,
                                                  src: `../../assets/images/i0LvIiCzwhuxRlm80JSS3rAGA8.png`,
                                                  srcSet: `../../assets/images/i0LvIiCzwhuxRlm80JSS3rAGA8-1e71cb.png 512w,../../assets/images/i0LvIiCzwhuxRlm80JSS3rAGA8-fc07cc.png 1024w,../../assets/images/i0LvIiCzwhuxRlm80JSS3rAGA8.png 1920w`,
                                                },
                                              },
                                            },
                                            children: /*#__PURE__*/ o(m, {
                                              background: {
                                                alt: ``,
                                                fit: `fit`,
                                                intrinsicHeight: 1080,
                                                intrinsicWidth: 1920,
                                                loading: p((f?.y || 0) + 1592.4701),
                                                pixelHeight: 1080,
                                                pixelWidth: 1920,
                                                positionX: `left`,
                                                positionY: `top`,
                                                sizes: `calc(max((${f?.width || `100vw`} - 124px) / 2, 1px) * 0.9989)`,
                                                src: `../../assets/images/i0LvIiCzwhuxRlm80JSS3rAGA8.png`,
                                                srcSet: `../../assets/images/i0LvIiCzwhuxRlm80JSS3rAGA8-1e71cb.png 512w,../../assets/images/i0LvIiCzwhuxRlm80JSS3rAGA8-fc07cc.png 1024w,../../assets/images/i0LvIiCzwhuxRlm80JSS3rAGA8.png 1920w`,
                                              },
                                              className: `framer-ip90u7`,
                                            }),
                                          }),
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ a(`div`, {
                                      className: `framer-l6iaq`,
                                      children: [
                                        /*#__PURE__*/ o(x, {
                                          breakpoint: A,
                                          overrides: {
                                            ulIRTz2D_: {
                                              children: /*#__PURE__*/ o(r, {
                                                children: /*#__PURE__*/ o(`h6`, {
                                                  className: `framer-styles-preset-yhn7fw`,
                                                  "data-styles-preset": `SDQdvccR0`,
                                                  dir: `auto`,
                                                  style: { "--framer-text-color": `rgb(0, 0, 0)` },
                                                  children: /*#__PURE__*/ a(`strong`, {
                                                    children: [
                                                      `Основной режим `,
                                                      /*#__PURE__*/ o(`br`, {}),
                                                      `редактирования`,
                                                    ],
                                                  }),
                                                }),
                                              }),
                                            },
                                          },
                                          children: /*#__PURE__*/ o(y, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ o(r, {
                                              children: /*#__PURE__*/ o(`h6`, {
                                                className: `framer-styles-preset-1uytke0`,
                                                "data-styles-preset": `FZfftxcm3`,
                                                dir: `auto`,
                                                style: { "--framer-text-color": `rgb(0, 0, 0)` },
                                                children: /*#__PURE__*/ o(`strong`, {
                                                  children: `Основной экран редактирования`,
                                                }),
                                              }),
                                            }),
                                            className: `framer-11evksh`,
                                            fonts: [`Inter`, `Inter-Bold`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                        /*#__PURE__*/ o(`div`, {
                                          className: `framer-1eor35a`,
                                          children: /*#__PURE__*/ o(x, {
                                            breakpoint: A,
                                            overrides: {
                                              kRIcmfdc9: {
                                                background: {
                                                  alt: ``,
                                                  fit: `fit`,
                                                  intrinsicHeight: 1787,
                                                  intrinsicWidth: 3192,
                                                  loading: p((f?.y || 0) + 1856.6701),
                                                  pixelHeight: 1787,
                                                  pixelWidth: 3192,
                                                  positionX: `left`,
                                                  positionY: `top`,
                                                  sizes: `calc(max((${f?.width || `100vw`} - 124px) / 2, 1px) * 0.9989)`,
                                                  src: `../../assets/images/x0yP8wNnTCQCXEWqQgWRzNSb7U-9342d4.png`,
                                                  srcSet: `../../assets/images/x0yP8wNnTCQCXEWqQgWRzNSb7U-cbb266.png 512w,../../assets/images/x0yP8wNnTCQCXEWqQgWRzNSb7U-044cb1.png 1024w,../../assets/images/x0yP8wNnTCQCXEWqQgWRzNSb7U.png 2048w,../../assets/images/x0yP8wNnTCQCXEWqQgWRzNSb7U-9342d4.png 3192w`,
                                                },
                                              },
                                              OKBdZqY9U: {
                                                background: {
                                                  alt: ``,
                                                  fit: `fit`,
                                                  intrinsicHeight: 1787,
                                                  intrinsicWidth: 3192,
                                                  loading: p((f?.y || 0) + 1597.8701),
                                                  pixelHeight: 1787,
                                                  pixelWidth: 3192,
                                                  positionX: `left`,
                                                  positionY: `top`,
                                                  sizes: `calc(max((${f?.width || `100vw`} - 108px) / 2, 1px) * 0.9989)`,
                                                  src: `../../assets/images/x0yP8wNnTCQCXEWqQgWRzNSb7U-9342d4.png`,
                                                  srcSet: `../../assets/images/x0yP8wNnTCQCXEWqQgWRzNSb7U-cbb266.png 512w,../../assets/images/x0yP8wNnTCQCXEWqQgWRzNSb7U-044cb1.png 1024w,../../assets/images/x0yP8wNnTCQCXEWqQgWRzNSb7U.png 2048w,../../assets/images/x0yP8wNnTCQCXEWqQgWRzNSb7U-9342d4.png 3192w`,
                                                },
                                              },
                                              ulIRTz2D_: {
                                                background: {
                                                  alt: ``,
                                                  fit: `fit`,
                                                  intrinsicHeight: 1787,
                                                  intrinsicWidth: 3192,
                                                  loading: p((f?.y || 0) + 1238.4701),
                                                  pixelHeight: 1787,
                                                  pixelWidth: 3192,
                                                  positionX: `left`,
                                                  positionY: `top`,
                                                  sizes: `calc(max((${f?.width || `100vw`} - 60px) / 2, 1px) * 0.9989)`,
                                                  src: `../../assets/images/x0yP8wNnTCQCXEWqQgWRzNSb7U-9342d4.png`,
                                                  srcSet: `../../assets/images/x0yP8wNnTCQCXEWqQgWRzNSb7U-cbb266.png 512w,../../assets/images/x0yP8wNnTCQCXEWqQgWRzNSb7U-044cb1.png 1024w,../../assets/images/x0yP8wNnTCQCXEWqQgWRzNSb7U.png 2048w,../../assets/images/x0yP8wNnTCQCXEWqQgWRzNSb7U-9342d4.png 3192w`,
                                                },
                                              },
                                            },
                                            children: /*#__PURE__*/ o(m, {
                                              background: {
                                                alt: ``,
                                                fit: `fit`,
                                                intrinsicHeight: 1787,
                                                intrinsicWidth: 3192,
                                                loading: p((f?.y || 0) + 1880.6701),
                                                pixelHeight: 1787,
                                                pixelWidth: 3192,
                                                positionX: `left`,
                                                positionY: `top`,
                                                sizes: `calc(max((${f?.width || `100vw`} - 124px) / 2, 1px) * 0.9989)`,
                                                src: `../../assets/images/x0yP8wNnTCQCXEWqQgWRzNSb7U-9342d4.png`,
                                                srcSet: `../../assets/images/x0yP8wNnTCQCXEWqQgWRzNSb7U-cbb266.png 512w,../../assets/images/x0yP8wNnTCQCXEWqQgWRzNSb7U-044cb1.png 1024w,../../assets/images/x0yP8wNnTCQCXEWqQgWRzNSb7U.png 2048w,../../assets/images/x0yP8wNnTCQCXEWqQgWRzNSb7U-9342d4.png 3192w`,
                                              },
                                              className: `framer-6scud1`,
                                            }),
                                          }),
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ a(`div`, {
                                  className: `framer-1dyvxpw`,
                                  children: [
                                    /*#__PURE__*/ o(x, {
                                      breakpoint: A,
                                      overrides: {
                                        ulIRTz2D_: {
                                          children: /*#__PURE__*/ o(r, {
                                            children: /*#__PURE__*/ o(`h6`, {
                                              className: `framer-styles-preset-yhn7fw`,
                                              "data-styles-preset": `SDQdvccR0`,
                                              dir: `auto`,
                                              style: { "--framer-text-color": `rgb(0, 0, 0)` },
                                              children: /*#__PURE__*/ o(`strong`, {
                                                children: `Claims Dashboard`,
                                              }),
                                            }),
                                          }),
                                        },
                                      },
                                      children: /*#__PURE__*/ o(y, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ o(r, {
                                          children: /*#__PURE__*/ o(`h6`, {
                                            className: `framer-styles-preset-1uytke0`,
                                            "data-styles-preset": `FZfftxcm3`,
                                            dir: `auto`,
                                            style: { "--framer-text-color": `rgb(0, 0, 0)` },
                                            children: /*#__PURE__*/ o(`strong`, {
                                              children: `Claims Dashboard`,
                                            }),
                                          }),
                                        }),
                                        className: `framer-829akw`,
                                        fonts: [`Inter`, `Inter-Bold`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    }),
                                    /*#__PURE__*/ o(x, {
                                      breakpoint: A,
                                      overrides: {
                                        kRIcmfdc9: {
                                          background: {
                                            alt: ``,
                                            fit: `fit`,
                                            intrinsicHeight: 2134,
                                            intrinsicWidth: 1920,
                                            loading: p((f?.y || 0) + 1570),
                                            pixelHeight: 2134,
                                            pixelWidth: 1920,
                                            positionX: `left`,
                                            positionY: `top`,
                                            sizes: `max((${f?.width || `100vw`} - 124px) / 2, 1px)`,
                                            src: `https://framerusercontent.com/images/nbYhmIOz2TZ9YhrKQJyCPZfA0MU.png?width=1920&height=2134`,
                                            srcSet: `https://framerusercontent.com/images/nbYhmIOz2TZ9YhrKQJyCPZfA0MU.png?scale-down-to=1024&width=1920&height=2134 921w,https://framerusercontent.com/images/nbYhmIOz2TZ9YhrKQJyCPZfA0MU.png?scale-down-to=2048&width=1920&height=2134 1842w,https://framerusercontent.com/images/nbYhmIOz2TZ9YhrKQJyCPZfA0MU.png?width=1920&height=2134 1920w`,
                                          },
                                        },
                                        OKBdZqY9U: {
                                          background: {
                                            alt: ``,
                                            fit: `fit`,
                                            intrinsicHeight: 2134,
                                            intrinsicWidth: 1920,
                                            loading: p((f?.y || 0) + 1311.2),
                                            pixelHeight: 2134,
                                            pixelWidth: 1920,
                                            positionX: `left`,
                                            positionY: `top`,
                                            sizes: `max((${f?.width || `100vw`} - 108px) / 2, 1px)`,
                                            src: `https://framerusercontent.com/images/nbYhmIOz2TZ9YhrKQJyCPZfA0MU.png?width=1920&height=2134`,
                                            srcSet: `https://framerusercontent.com/images/nbYhmIOz2TZ9YhrKQJyCPZfA0MU.png?scale-down-to=1024&width=1920&height=2134 921w,https://framerusercontent.com/images/nbYhmIOz2TZ9YhrKQJyCPZfA0MU.png?scale-down-to=2048&width=1920&height=2134 1842w,https://framerusercontent.com/images/nbYhmIOz2TZ9YhrKQJyCPZfA0MU.png?width=1920&height=2134 1920w`,
                                          },
                                        },
                                        ulIRTz2D_: {
                                          background: {
                                            alt: ``,
                                            fit: `fit`,
                                            intrinsicHeight: 2134,
                                            intrinsicWidth: 1920,
                                            loading: p((f?.y || 0) + 957),
                                            pixelHeight: 2134,
                                            pixelWidth: 1920,
                                            positionX: `left`,
                                            positionY: `top`,
                                            sizes: `max((${f?.width || `100vw`} - 60px) / 2, 1px)`,
                                            src: `https://framerusercontent.com/images/nbYhmIOz2TZ9YhrKQJyCPZfA0MU.png?width=1920&height=2134`,
                                            srcSet: `https://framerusercontent.com/images/nbYhmIOz2TZ9YhrKQJyCPZfA0MU.png?scale-down-to=1024&width=1920&height=2134 921w,https://framerusercontent.com/images/nbYhmIOz2TZ9YhrKQJyCPZfA0MU.png?scale-down-to=2048&width=1920&height=2134 1842w,https://framerusercontent.com/images/nbYhmIOz2TZ9YhrKQJyCPZfA0MU.png?width=1920&height=2134 1920w`,
                                          },
                                        },
                                      },
                                      children: /*#__PURE__*/ o(m, {
                                        background: {
                                          alt: ``,
                                          fit: `fit`,
                                          intrinsicHeight: 2134,
                                          intrinsicWidth: 1920,
                                          loading: p((f?.y || 0) + 1594),
                                          pixelHeight: 2134,
                                          pixelWidth: 1920,
                                          positionX: `left`,
                                          positionY: `top`,
                                          sizes: `max((${f?.width || `100vw`} - 124px) / 2, 1px)`,
                                          src: `https://framerusercontent.com/images/nbYhmIOz2TZ9YhrKQJyCPZfA0MU.png?width=1920&height=2134`,
                                          srcSet: `https://framerusercontent.com/images/nbYhmIOz2TZ9YhrKQJyCPZfA0MU.png?scale-down-to=1024&width=1920&height=2134 921w,https://framerusercontent.com/images/nbYhmIOz2TZ9YhrKQJyCPZfA0MU.png?scale-down-to=2048&width=1920&height=2134 1842w,https://framerusercontent.com/images/nbYhmIOz2TZ9YhrKQJyCPZfA0MU.png?width=1920&height=2134 1920w`,
                                        },
                                        className: `framer-17igxe5`,
                                        fitImageDimension: `height`,
                                      }),
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            /*#__PURE__*/ a(`div`, {
                              className: `framer-1gjnhny`,
                              children: [
                                /*#__PURE__*/ o(y, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ o(r, {
                                    children: /*#__PURE__*/ o(`h3`, {
                                      className: `framer-styles-preset-bdezu4`,
                                      "data-styles-preset": `TWYWOtjjp`,
                                      dir: `auto`,
                                      children: `Основная задача`,
                                    }),
                                  }),
                                  className: `framer-h0iteq`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ o(y, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ o(r, {
                                    children: /*#__PURE__*/ o(`p`, {
                                      className: `framer-styles-preset-12u88cl`,
                                      "data-styles-preset": `HftgEsO0a`,
                                      dir: `auto`,
                                      children: `Customer Connect Hub объединяет два зрелых и популярных продукта, iEDI Clearinghouse и Connect Center, которые глубоко интегрированы в повседневные рабочие процессы пользователей. Основная задача UX, объединить эти платформы без нарушения привычных процессов, обеспечивая постепенную миграцию функциональности и создавая прочную основу для дальнейшего развития и углубленной интеграции продукта.`,
                                    }),
                                  }),
                                  className: `framer-1f578n7`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                            /*#__PURE__*/ a(`div`, {
                              className: `framer-1qhtwfx`,
                              children: [
                                /*#__PURE__*/ o(y, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ o(r, {
                                    children: /*#__PURE__*/ o(`h3`, {
                                      className: `framer-styles-preset-bdezu4`,
                                      "data-styles-preset": `TWYWOtjjp`,
                                      children: `Моя роль`,
                                    }),
                                  }),
                                  className: `framer-1mb20wb`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ o(y, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ a(r, {
                                    children: [
                                      /*#__PURE__*/ o(`p`, {
                                        className: `framer-styles-preset-12u88cl`,
                                        "data-styles-preset": `HftgEsO0a`,
                                        children: `Я присоединилась к проекту в Q4 2025 года в роли Sr. UX-дизайнера и лидера команды, включающей младшего UX-дизайнера и UX-исследователя. Моей задачей было разработать UX-стратегию объединения двух продуктов, создать единый дизайн и общую информационную архитектуру, которая учитывает существующие рабочие процессы и долгосрочное видение продукта.`,
                                      }),
                                      /*#__PURE__*/ o(`p`, {
                                        className: `framer-styles-preset-12u88cl`,
                                        "data-styles-preset": `HftgEsO0a`,
                                        children: `Мы начали с проведения UX-исследования для определения ключевых пользовательских персон, основных рабочих потоков и областей для быстрых улучшений с высоким эффектом. Результаты исследования позволили сформировать стратегию плавного перехода пользователей на новую платформу к концу 2026 года, сохранив их продуктивность и доверие к продукту.`,
                                      }),
                                    ],
                                  }),
                                  className: `framer-xw6zgk`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                            /*#__PURE__*/ a(`div`, {
                              className: `framer-1ph23fq`,
                              children: [
                                /*#__PURE__*/ o(y, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ o(r, {
                                    children: /*#__PURE__*/ o(`h3`, {
                                      className: `framer-styles-preset-bdezu4`,
                                      "data-styles-preset": `TWYWOtjjp`,
                                      children: `Ключевые UX-решения`,
                                    }),
                                  }),
                                  className: `framer-142x7tp`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ o(x, {
                                  breakpoint: A,
                                  overrides: {
                                    kRIcmfdc9: {
                                      children: /*#__PURE__*/ o(r, {
                                        children: /*#__PURE__*/ a(`ul`, {
                                          className: `framer-styles-preset-12u88cl`,
                                          "data-styles-preset": `HftgEsO0a`,
                                          children: [
                                            /*#__PURE__*/ o(`li`, {
                                              "data-preset-tag": `p`,
                                              children: /*#__PURE__*/ o(`p`, {
                                                dir: `auto`,
                                                children: `Внедрение лендинга Customer Connect Hub как нейтральной, централизованной точки входа.`,
                                              }),
                                            }),
                                            /*#__PURE__*/ o(`li`, {
                                              "data-preset-tag": `p`,
                                              children: /*#__PURE__*/ o(`p`, {
                                                dir: `auto`,
                                                children: `Разработка общего dashboard и рабочего списка для отображения статусов и активности вне зависимости от исходного продукта.`,
                                              }),
                                            }),
                                            /*#__PURE__*/ o(`li`, {
                                              "data-preset-tag": `p`,
                                              children: /*#__PURE__*/ o(`p`, {
                                                dir: `auto`,
                                                children: `Настройка прямых переходов в знакомые пользователю инструменты.`,
                                              }),
                                            }),
                                            /*#__PURE__*/ o(`li`, {
                                              "data-preset-tag": `p`,
                                              children: /*#__PURE__*/ o(`p`, {
                                                dir: `auto`,
                                                children: `Сохранение существующих рабочих процессов, чтобы избежать сбоев и сохранить доверие пользователей.`,
                                              }),
                                            }),
                                          ],
                                        }),
                                      }),
                                    },
                                  },
                                  children: /*#__PURE__*/ o(y, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ o(r, {
                                      children: /*#__PURE__*/ a(`ul`, {
                                        className: `framer-styles-preset-12u88cl`,
                                        "data-styles-preset": `HftgEsO0a`,
                                        children: [
                                          /*#__PURE__*/ o(`li`, {
                                            "data-preset-tag": `p`,
                                            children: /*#__PURE__*/ o(`p`, {
                                              children: `Внедрение лендинга Customer Connect Hub как нейтральной, централизованной точки входа.`,
                                            }),
                                          }),
                                          /*#__PURE__*/ o(`li`, {
                                            "data-preset-tag": `p`,
                                            children: /*#__PURE__*/ o(`p`, {
                                              children: `Разработка общего dashboard и рабочего списка для отображения статусов и активности вне зависимости от исходного продукта.`,
                                            }),
                                          }),
                                          /*#__PURE__*/ o(`li`, {
                                            "data-preset-tag": `p`,
                                            children: /*#__PURE__*/ o(`p`, {
                                              children: `Настройка прямых переходов в знакомые пользователю инструменты.`,
                                            }),
                                          }),
                                          /*#__PURE__*/ o(`li`, {
                                            "data-preset-tag": `p`,
                                            children: /*#__PURE__*/ o(`p`, {
                                              children: `Сохранение существующих рабочих процессов, чтобы избежать сбоев и сохранить доверие пользователей.`,
                                            }),
                                          }),
                                        ],
                                      }),
                                    }),
                                    className: `framer-693un`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                }),
                              ],
                            }),
                            /*#__PURE__*/ a(`div`, {
                              className: `framer-1ix2s6k`,
                              children: [
                                /*#__PURE__*/ o(y, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ o(r, {
                                    children: /*#__PURE__*/ o(`h3`, {
                                      className: `framer-styles-preset-bdezu4`,
                                      "data-styles-preset": `TWYWOtjjp`,
                                      children: `Инструменты`,
                                    }),
                                  }),
                                  className: `framer-26y8j1`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ o(y, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ o(r, {
                                    children: /*#__PURE__*/ o(`p`, {
                                      className: `framer-styles-preset-12u88cl`,
                                      "data-styles-preset": `HftgEsO0a`,
                                      dir: `auto`,
                                      children: `Figma, FigJam, Balsamiq, Microsoft Loop, Copilot AI, Figma Make, Codex and Figma MCP`,
                                    }),
                                  }),
                                  className: `framer-ip2adg`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                            V() &&
                              /*#__PURE__*/ a(`div`, {
                                className: `framer-1srp7n8 hidden-1na5ixm hidden-10wtumm hidden-1as8k83`,
                                children: [
                                  /*#__PURE__*/ o(`div`, {
                                    className: `framer-1vzxhf3`,
                                    children: /*#__PURE__*/ o(y, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ o(r, {
                                        children: /*#__PURE__*/ o(`h1`, {
                                          className: `framer-styles-preset-p50exy`,
                                          "data-styles-preset": `U3NyadGC3`,
                                          dir: `auto`,
                                          children: `Customer Connect Hub`,
                                        }),
                                      }),
                                      className: `framer-1ueb92z`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                  /*#__PURE__*/ o(w, {
                                    href: { webPageId: `v0NP7rg_A` },
                                    motionChild: !0,
                                    nodeId: `VDZ0J7_3q`,
                                    openInNewTab: !1,
                                    scopeId: `aQL_eOTAm`,
                                    children: /*#__PURE__*/ o(D.a, {
                                      className: `framer-13sug3o framer-1i8cw8e`,
                                      "data-border": !0,
                                      "data-framer-name": `Button`,
                                      children: /*#__PURE__*/ o(`div`, {
                                        className: `framer-1hnqihk`,
                                        children: /*#__PURE__*/ a(g, {
                                          className: `framer-1c406rk`,
                                          requiresOverflowVisible: !1,
                                          svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 13.271 12.414" overflow="visible"><path d="M 0 6.207 L 6.207 12.414 L 7.621 11 L 2.828 6.207 L 7.621 1.414 L 6.207 0 Z M 5.65 6.207 L 11.857 12.414 L 13.271 11 L 8.478 6.207 L 13.271 1.414 L 11.857 0 Z" fill="rgb(0,0,0)"></path></svg>`,
                                          withExternalLayout: !0,
                                          children: [
                                            /*#__PURE__*/ o(g, {
                                              className: `framer-97nbpe`,
                                              requiresOverflowVisible: !1,
                                              svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 7.621 12.414" overflow="visible"><path d="M 0 6.207 L 6.207 12.414 L 7.621 11 L 2.828 6.207 L 7.621 1.414 L 6.207 0 Z" fill="transparent"></path></svg>`,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ o(g, {
                                              className: `framer-iabdmw`,
                                              requiresOverflowVisible: !1,
                                              svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 7.621 12.414" overflow="visible"><path d="M 0 6.207 L 6.207 12.414 L 7.621 11 L 2.828 6.207 L 7.621 1.414 L 6.207 0 Z" fill="transparent"></path></svg>`,
                                              withExternalLayout: !0,
                                            }),
                                          ],
                                        }),
                                      }),
                                    }),
                                  }),
                                ],
                              }),
                          ],
                        }),
                        /*#__PURE__*/ o(`div`, {
                          className: `framer-nhn5nl`,
                          children: /*#__PURE__*/ a(`div`, {
                            className: `framer-9ph3xp`,
                            "data-border": !0,
                            id: H,
                            ref: U,
                            children: [
                              /*#__PURE__*/ o(y, {
                                __fromCanvasComponent: !0,
                                children: /*#__PURE__*/ o(r, {
                                  children: /*#__PURE__*/ o(`h2`, {
                                    className: `framer-styles-preset-qvrn1k`,
                                    "data-styles-preset": `ksQr_zVQP`,
                                    dir: `auto`,
                                    style: { "--framer-text-alignment": `left` },
                                    children: /*#__PURE__*/ o(`strong`, {
                                      children: `Пользовательские исследования`,
                                    }),
                                  }),
                                }),
                                className: `framer-4ih330`,
                                fonts: [`Inter`, `Inter-Bold`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                              /*#__PURE__*/ o(`div`, {
                                className: `framer-1g0f2du`,
                                children: /*#__PURE__*/ o(y, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ o(r, {
                                    children: /*#__PURE__*/ o(`p`, {
                                      className: `framer-styles-preset-12u88cl`,
                                      "data-styles-preset": `HftgEsO0a`,
                                      dir: `auto`,
                                      children: `С самого начала проекта моя команда тесно сотрудничала с проектным менеджером, чтобы понять инструмент и существующие рабочие процессы. Мы анализировали поведение пользователей на обеих существующих платформах, выявляли болевые точки и шаблоны использования, а также возможности для улучшения. В рамках исследования мы провели анализ существующих пользовательских данных, конкурентный анализ и интервью с пользователями, чтобы глубже понять текущие продукты, их аудиторию и определить наилучший способ их объединения. Эти исследования заложили прочную основу для формирования требований пользователей и проектирования решений, которые учитывают как потребности пользователей, так и бизнес-цели.`,
                                    }),
                                  }),
                                  className: `framer-kaisdo`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              }),
                              /*#__PURE__*/ a(`div`, {
                                className: `framer-wo507k`,
                                children: [
                                  /*#__PURE__*/ a(`div`, {
                                    className: `framer-11u9wnk`,
                                    children: [
                                      /*#__PURE__*/ o(y, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ o(r, {
                                          children: /*#__PURE__*/ o(`p`, {
                                            className: `framer-styles-preset-12u88cl`,
                                            "data-styles-preset": `HftgEsO0a`,
                                            dir: `auto`,
                                            children: /*#__PURE__*/ o(`strong`, {
                                              children: `Скриншот рабочей сессии: детальный анализ существующих пользовательских данных`,
                                            }),
                                          }),
                                        }),
                                        className: `framer-1jeui5m`,
                                        fonts: [`Inter`, `Inter-Bold`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ o(x, {
                                        breakpoint: A,
                                        overrides: {
                                          kRIcmfdc9: {
                                            background: {
                                              alt: ``,
                                              fit: `fill`,
                                              intrinsicHeight: 821,
                                              intrinsicWidth: 1244,
                                              loading: p((f?.y || 0) + 3830.2),
                                              pixelHeight: 3078,
                                              pixelWidth: 8767,
                                              sizes: `calc(${f?.width || `100vw`} - 128px)`,
                                              src: `https://framerusercontent.com/images/dGWbKFE2DPgMgBiA9pJiiL8fP4.png?width=8767&height=3078`,
                                              srcSet: `https://framerusercontent.com/images/dGWbKFE2DPgMgBiA9pJiiL8fP4.png?scale-down-to=512&width=8767&height=3078 512w,https://framerusercontent.com/images/dGWbKFE2DPgMgBiA9pJiiL8fP4.png?scale-down-to=1024&width=8767&height=3078 1024w,https://framerusercontent.com/images/dGWbKFE2DPgMgBiA9pJiiL8fP4.png?scale-down-to=2048&width=8767&height=3078 2048w,https://framerusercontent.com/images/dGWbKFE2DPgMgBiA9pJiiL8fP4.png?scale-down-to=4096&width=8767&height=3078 4096w,https://framerusercontent.com/images/dGWbKFE2DPgMgBiA9pJiiL8fP4.png?width=8767&height=3078 8767w`,
                                            },
                                          },
                                          OKBdZqY9U: {
                                            background: {
                                              alt: ``,
                                              fit: `fill`,
                                              intrinsicHeight: 821,
                                              intrinsicWidth: 1244,
                                              loading: p((f?.y || 0) + 3611.4),
                                              pixelHeight: 3078,
                                              pixelWidth: 8767,
                                              sizes: `690px`,
                                              src: `https://framerusercontent.com/images/dGWbKFE2DPgMgBiA9pJiiL8fP4.png?width=8767&height=3078`,
                                              srcSet: `https://framerusercontent.com/images/dGWbKFE2DPgMgBiA9pJiiL8fP4.png?scale-down-to=512&width=8767&height=3078 512w,https://framerusercontent.com/images/dGWbKFE2DPgMgBiA9pJiiL8fP4.png?scale-down-to=1024&width=8767&height=3078 1024w,https://framerusercontent.com/images/dGWbKFE2DPgMgBiA9pJiiL8fP4.png?scale-down-to=2048&width=8767&height=3078 2048w,https://framerusercontent.com/images/dGWbKFE2DPgMgBiA9pJiiL8fP4.png?scale-down-to=4096&width=8767&height=3078 4096w,https://framerusercontent.com/images/dGWbKFE2DPgMgBiA9pJiiL8fP4.png?width=8767&height=3078 8767w`,
                                            },
                                          },
                                          ulIRTz2D_: {
                                            background: {
                                              alt: ``,
                                              fit: `fill`,
                                              intrinsicHeight: 821,
                                              intrinsicWidth: 1244,
                                              loading: p((f?.y || 0) + 3550.2),
                                              pixelHeight: 3078,
                                              pixelWidth: 8767,
                                              sizes: `calc(${f?.width || `100vw`} - 64px)`,
                                              src: `https://framerusercontent.com/images/dGWbKFE2DPgMgBiA9pJiiL8fP4.png?width=8767&height=3078`,
                                              srcSet: `https://framerusercontent.com/images/dGWbKFE2DPgMgBiA9pJiiL8fP4.png?scale-down-to=512&width=8767&height=3078 512w,https://framerusercontent.com/images/dGWbKFE2DPgMgBiA9pJiiL8fP4.png?scale-down-to=1024&width=8767&height=3078 1024w,https://framerusercontent.com/images/dGWbKFE2DPgMgBiA9pJiiL8fP4.png?scale-down-to=2048&width=8767&height=3078 2048w,https://framerusercontent.com/images/dGWbKFE2DPgMgBiA9pJiiL8fP4.png?scale-down-to=4096&width=8767&height=3078 4096w,https://framerusercontent.com/images/dGWbKFE2DPgMgBiA9pJiiL8fP4.png?width=8767&height=3078 8767w`,
                                            },
                                          },
                                        },
                                        children: /*#__PURE__*/ o(m, {
                                          background: {
                                            alt: ``,
                                            fit: `fill`,
                                            intrinsicHeight: 821,
                                            intrinsicWidth: 1244,
                                            loading: p((f?.y || 0) + 3926.2),
                                            pixelHeight: 3078,
                                            pixelWidth: 8767,
                                            sizes: `calc(${f?.width || `100vw`} - 128px)`,
                                            src: `https://framerusercontent.com/images/dGWbKFE2DPgMgBiA9pJiiL8fP4.png?width=8767&height=3078`,
                                            srcSet: `https://framerusercontent.com/images/dGWbKFE2DPgMgBiA9pJiiL8fP4.png?scale-down-to=512&width=8767&height=3078 512w,https://framerusercontent.com/images/dGWbKFE2DPgMgBiA9pJiiL8fP4.png?scale-down-to=1024&width=8767&height=3078 1024w,https://framerusercontent.com/images/dGWbKFE2DPgMgBiA9pJiiL8fP4.png?scale-down-to=2048&width=8767&height=3078 2048w,https://framerusercontent.com/images/dGWbKFE2DPgMgBiA9pJiiL8fP4.png?scale-down-to=4096&width=8767&height=3078 4096w,https://framerusercontent.com/images/dGWbKFE2DPgMgBiA9pJiiL8fP4.png?width=8767&height=3078 8767w`,
                                          },
                                          className: `framer-4i55bg`,
                                          "data-framer-name": `Image`,
                                          fitImageDimension: `height`,
                                        }),
                                      }),
                                    ],
                                  }),
                                  /*#__PURE__*/ a(`div`, {
                                    className: `framer-wcthk1`,
                                    children: [
                                      /*#__PURE__*/ o(y, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ o(r, {
                                          children: /*#__PURE__*/ o(`p`, {
                                            className: `framer-styles-preset-12u88cl`,
                                            "data-styles-preset": `HftgEsO0a`,
                                            dir: `auto`,
                                            children: /*#__PURE__*/ o(`strong`, {
                                              children: `Организация ключевых функций по типам пользователей`,
                                            }),
                                          }),
                                        }),
                                        className: `framer-1ol3640`,
                                        fonts: [`Inter`, `Inter-Bold`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ o(x, {
                                        breakpoint: A,
                                        overrides: {
                                          kRIcmfdc9: {
                                            background: {
                                              alt: ``,
                                              fit: `fill`,
                                              intrinsicHeight: 821,
                                              intrinsicWidth: 1244,
                                              loading: p((f?.y || 0) + 4278.7),
                                              pixelHeight: 11199,
                                              pixelWidth: 12568,
                                              sizes: `calc(${f?.width || `100vw`} - 128px)`,
                                              src: `https://framerusercontent.com/images/zQENHjlzOwB9a3wXkOkXmnPaXo.png?width=12568&height=11199`,
                                              srcSet: `https://framerusercontent.com/images/zQENHjlzOwB9a3wXkOkXmnPaXo.png?scale-down-to=512&width=12568&height=11199 512w,https://framerusercontent.com/images/zQENHjlzOwB9a3wXkOkXmnPaXo.png?scale-down-to=1024&width=12568&height=11199 1024w,https://framerusercontent.com/images/zQENHjlzOwB9a3wXkOkXmnPaXo.png?scale-down-to=2048&width=12568&height=11199 2048w,https://framerusercontent.com/images/zQENHjlzOwB9a3wXkOkXmnPaXo.png?scale-down-to=4096&width=12568&height=11199 4096w,https://framerusercontent.com/images/zQENHjlzOwB9a3wXkOkXmnPaXo.png?width=12568&height=11199 12568w`,
                                            },
                                          },
                                          OKBdZqY9U: {
                                            background: {
                                              alt: ``,
                                              fit: `fill`,
                                              intrinsicHeight: 821,
                                              intrinsicWidth: 1244,
                                              loading: p((f?.y || 0) + 4020.9),
                                              pixelHeight: 11199,
                                              pixelWidth: 12568,
                                              sizes: `690px`,
                                              src: `https://framerusercontent.com/images/zQENHjlzOwB9a3wXkOkXmnPaXo.png?width=12568&height=11199`,
                                              srcSet: `https://framerusercontent.com/images/zQENHjlzOwB9a3wXkOkXmnPaXo.png?scale-down-to=512&width=12568&height=11199 512w,https://framerusercontent.com/images/zQENHjlzOwB9a3wXkOkXmnPaXo.png?scale-down-to=1024&width=12568&height=11199 1024w,https://framerusercontent.com/images/zQENHjlzOwB9a3wXkOkXmnPaXo.png?scale-down-to=2048&width=12568&height=11199 2048w,https://framerusercontent.com/images/zQENHjlzOwB9a3wXkOkXmnPaXo.png?scale-down-to=4096&width=12568&height=11199 4096w,https://framerusercontent.com/images/zQENHjlzOwB9a3wXkOkXmnPaXo.png?width=12568&height=11199 12568w`,
                                            },
                                          },
                                          ulIRTz2D_: {
                                            background: {
                                              alt: ``,
                                              fit: `fill`,
                                              intrinsicHeight: 821,
                                              intrinsicWidth: 1244,
                                              loading: p((f?.y || 0) + 4014.7),
                                              pixelHeight: 11199,
                                              pixelWidth: 12568,
                                              sizes: `calc(${f?.width || `100vw`} - 64px)`,
                                              src: `https://framerusercontent.com/images/zQENHjlzOwB9a3wXkOkXmnPaXo.png?width=12568&height=11199`,
                                              srcSet: `https://framerusercontent.com/images/zQENHjlzOwB9a3wXkOkXmnPaXo.png?scale-down-to=512&width=12568&height=11199 512w,https://framerusercontent.com/images/zQENHjlzOwB9a3wXkOkXmnPaXo.png?scale-down-to=1024&width=12568&height=11199 1024w,https://framerusercontent.com/images/zQENHjlzOwB9a3wXkOkXmnPaXo.png?scale-down-to=2048&width=12568&height=11199 2048w,https://framerusercontent.com/images/zQENHjlzOwB9a3wXkOkXmnPaXo.png?scale-down-to=4096&width=12568&height=11199 4096w,https://framerusercontent.com/images/zQENHjlzOwB9a3wXkOkXmnPaXo.png?width=12568&height=11199 12568w`,
                                            },
                                          },
                                        },
                                        children: /*#__PURE__*/ o(m, {
                                          background: {
                                            alt: ``,
                                            fit: `fill`,
                                            intrinsicHeight: 821,
                                            intrinsicWidth: 1244,
                                            loading: p((f?.y || 0) + 4390.7),
                                            pixelHeight: 11199,
                                            pixelWidth: 12568,
                                            sizes: `calc(${f?.width || `100vw`} - 128px)`,
                                            src: `https://framerusercontent.com/images/zQENHjlzOwB9a3wXkOkXmnPaXo.png?width=12568&height=11199`,
                                            srcSet: `https://framerusercontent.com/images/zQENHjlzOwB9a3wXkOkXmnPaXo.png?scale-down-to=512&width=12568&height=11199 512w,https://framerusercontent.com/images/zQENHjlzOwB9a3wXkOkXmnPaXo.png?scale-down-to=1024&width=12568&height=11199 1024w,https://framerusercontent.com/images/zQENHjlzOwB9a3wXkOkXmnPaXo.png?scale-down-to=2048&width=12568&height=11199 2048w,https://framerusercontent.com/images/zQENHjlzOwB9a3wXkOkXmnPaXo.png?scale-down-to=4096&width=12568&height=11199 4096w,https://framerusercontent.com/images/zQENHjlzOwB9a3wXkOkXmnPaXo.png?width=12568&height=11199 12568w`,
                                          },
                                          className: `framer-1nkwod5`,
                                          "data-framer-name": `Image`,
                                          fitImageDimension: `height`,
                                        }),
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ a(`div`, {
                                className: `framer-pabe1s`,
                                children: [
                                  /*#__PURE__*/ o(`div`, {
                                    className: `framer-14x9qlf`,
                                    children: /*#__PURE__*/ o(y, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ o(r, {
                                        children: /*#__PURE__*/ o(`h3`, {
                                          className: `framer-styles-preset-bdezu4`,
                                          "data-styles-preset": `TWYWOtjjp`,
                                          dir: `auto`,
                                          style: { "--framer-text-alignment": `left` },
                                          children: /*#__PURE__*/ o(`strong`, {
                                            children: `Ключевые инсайты юзабилити, сгруппированные по темам`,
                                          }),
                                        }),
                                      }),
                                      className: `framer-rsetb1`,
                                      fonts: [`Inter`, `Inter-Bold`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                  /*#__PURE__*/ a(`div`, {
                                    className: `framer-109e68`,
                                    children: [
                                      /*#__PURE__*/ o(y, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ o(r, {
                                          children: /*#__PURE__*/ o(`p`, {
                                            className: `framer-styles-preset-12u88cl`,
                                            "data-styles-preset": `HftgEsO0a`,
                                            dir: `auto`,
                                            children: /*#__PURE__*/ o(`strong`, {
                                              children: `Доступ`,
                                            }),
                                          }),
                                        }),
                                        className: `framer-13mu1e5`,
                                        fonts: [`Inter`, `Inter-Bold`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ o(x, {
                                        breakpoint: A,
                                        overrides: {
                                          kRIcmfdc9: {
                                            background: {
                                              alt: ``,
                                              fit: `fill`,
                                              intrinsicHeight: 821,
                                              intrinsicWidth: 1244,
                                              loading: p((f?.y || 0) + 4934.2),
                                              pixelHeight: 1282,
                                              pixelWidth: 2282,
                                              sizes: `calc(${f?.width || `100vw`} - 128px)`,
                                              src: `../../assets/images/vmEoEDEtdUNvwS9qADctKgs3LE.png`,
                                              srcSet: `../../assets/images/vmEoEDEtdUNvwS9qADctKgs3LE-e8e4e2.png 512w,../../assets/images/vmEoEDEtdUNvwS9qADctKgs3LE-25c4d3.png 1024w,../../assets/images/vmEoEDEtdUNvwS9qADctKgs3LE-a0235a.png 2048w,../../assets/images/vmEoEDEtdUNvwS9qADctKgs3LE.png 2282w`,
                                            },
                                          },
                                          OKBdZqY9U: {
                                            background: {
                                              alt: ``,
                                              fit: `fill`,
                                              intrinsicHeight: 821,
                                              intrinsicWidth: 1244,
                                              loading: p((f?.y || 0) + 4759.4),
                                              pixelHeight: 1282,
                                              pixelWidth: 2282,
                                              sizes: `calc(${f?.width || `100vw`} - 112px)`,
                                              src: `../../assets/images/vmEoEDEtdUNvwS9qADctKgs3LE.png`,
                                              srcSet: `../../assets/images/vmEoEDEtdUNvwS9qADctKgs3LE-e8e4e2.png 512w,../../assets/images/vmEoEDEtdUNvwS9qADctKgs3LE-25c4d3.png 1024w,../../assets/images/vmEoEDEtdUNvwS9qADctKgs3LE-a0235a.png 2048w,../../assets/images/vmEoEDEtdUNvwS9qADctKgs3LE.png 2282w`,
                                            },
                                          },
                                          ulIRTz2D_: {
                                            background: {
                                              alt: ``,
                                              fit: `fill`,
                                              intrinsicHeight: 821,
                                              intrinsicWidth: 1244,
                                              loading: p((f?.y || 0) + 4694.2),
                                              pixelHeight: 1282,
                                              pixelWidth: 2282,
                                              sizes: `calc(${f?.width || `100vw`} - 64px)`,
                                              src: `../../assets/images/vmEoEDEtdUNvwS9qADctKgs3LE.png`,
                                              srcSet: `../../assets/images/vmEoEDEtdUNvwS9qADctKgs3LE-e8e4e2.png 512w,../../assets/images/vmEoEDEtdUNvwS9qADctKgs3LE-25c4d3.png 1024w,../../assets/images/vmEoEDEtdUNvwS9qADctKgs3LE-a0235a.png 2048w,../../assets/images/vmEoEDEtdUNvwS9qADctKgs3LE.png 2282w`,
                                            },
                                          },
                                        },
                                        children: /*#__PURE__*/ o(m, {
                                          background: {
                                            alt: ``,
                                            fit: `fill`,
                                            intrinsicHeight: 821,
                                            intrinsicWidth: 1244,
                                            loading: p((f?.y || 0) + 5070.2),
                                            pixelHeight: 1282,
                                            pixelWidth: 2282,
                                            sizes: `calc(${f?.width || `100vw`} - 128px)`,
                                            src: `../../assets/images/vmEoEDEtdUNvwS9qADctKgs3LE.png`,
                                            srcSet: `../../assets/images/vmEoEDEtdUNvwS9qADctKgs3LE-e8e4e2.png 512w,../../assets/images/vmEoEDEtdUNvwS9qADctKgs3LE-25c4d3.png 1024w,../../assets/images/vmEoEDEtdUNvwS9qADctKgs3LE-a0235a.png 2048w,../../assets/images/vmEoEDEtdUNvwS9qADctKgs3LE.png 2282w`,
                                          },
                                          className: `framer-l3njby`,
                                          "data-framer-name": `Image`,
                                          fitImageDimension: `height`,
                                        }),
                                      }),
                                    ],
                                  }),
                                  /*#__PURE__*/ a(`div`, {
                                    className: `framer-1m357mx`,
                                    children: [
                                      /*#__PURE__*/ o(y, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ o(r, {
                                          children: /*#__PURE__*/ o(`p`, {
                                            className: `framer-styles-preset-12u88cl`,
                                            "data-styles-preset": `HftgEsO0a`,
                                            dir: `auto`,
                                            children: /*#__PURE__*/ o(`strong`, {
                                              children: `Коммуникации`,
                                            }),
                                          }),
                                        }),
                                        className: `framer-1mgwcem`,
                                        fonts: [`Inter`, `Inter-Bold`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ o(x, {
                                        breakpoint: A,
                                        overrides: {
                                          kRIcmfdc9: {
                                            background: {
                                              alt: ``,
                                              fit: `fill`,
                                              intrinsicHeight: 821,
                                              intrinsicWidth: 1244,
                                              loading: p((f?.y || 0) + 5542.9),
                                              pixelHeight: 1278,
                                              pixelWidth: 2282,
                                              sizes: `calc(${f?.width || `100vw`} - 128px)`,
                                              src: `https://framerusercontent.com/images/qI7z0sG1MiJWR0N8SuFYNp4.png?width=2282&height=1278`,
                                              srcSet: `https://framerusercontent.com/images/qI7z0sG1MiJWR0N8SuFYNp4.png?scale-down-to=512&width=2282&height=1278 512w,https://framerusercontent.com/images/qI7z0sG1MiJWR0N8SuFYNp4.png?scale-down-to=1024&width=2282&height=1278 1024w,https://framerusercontent.com/images/qI7z0sG1MiJWR0N8SuFYNp4.png?scale-down-to=2048&width=2282&height=1278 2048w,https://framerusercontent.com/images/qI7z0sG1MiJWR0N8SuFYNp4.png?width=2282&height=1278 2282w`,
                                            },
                                          },
                                          OKBdZqY9U: {
                                            background: {
                                              alt: ``,
                                              fit: `fill`,
                                              intrinsicHeight: 821,
                                              intrinsicWidth: 1244,
                                              loading: p((f?.y || 0) + 5384.1),
                                              pixelHeight: 1278,
                                              pixelWidth: 2282,
                                              sizes: `calc(${f?.width || `100vw`} - 112px)`,
                                              src: `https://framerusercontent.com/images/qI7z0sG1MiJWR0N8SuFYNp4.png?width=2282&height=1278`,
                                              srcSet: `https://framerusercontent.com/images/qI7z0sG1MiJWR0N8SuFYNp4.png?scale-down-to=512&width=2282&height=1278 512w,https://framerusercontent.com/images/qI7z0sG1MiJWR0N8SuFYNp4.png?scale-down-to=1024&width=2282&height=1278 1024w,https://framerusercontent.com/images/qI7z0sG1MiJWR0N8SuFYNp4.png?scale-down-to=2048&width=2282&height=1278 2048w,https://framerusercontent.com/images/qI7z0sG1MiJWR0N8SuFYNp4.png?width=2282&height=1278 2282w`,
                                            },
                                          },
                                          ulIRTz2D_: {
                                            background: {
                                              alt: ``,
                                              fit: `fill`,
                                              intrinsicHeight: 821,
                                              intrinsicWidth: 1244,
                                              loading: p((f?.y || 0) + 5318.9),
                                              pixelHeight: 1278,
                                              pixelWidth: 2282,
                                              sizes: `calc(${f?.width || `100vw`} - 64px)`,
                                              src: `https://framerusercontent.com/images/qI7z0sG1MiJWR0N8SuFYNp4.png?width=2282&height=1278`,
                                              srcSet: `https://framerusercontent.com/images/qI7z0sG1MiJWR0N8SuFYNp4.png?scale-down-to=512&width=2282&height=1278 512w,https://framerusercontent.com/images/qI7z0sG1MiJWR0N8SuFYNp4.png?scale-down-to=1024&width=2282&height=1278 1024w,https://framerusercontent.com/images/qI7z0sG1MiJWR0N8SuFYNp4.png?scale-down-to=2048&width=2282&height=1278 2048w,https://framerusercontent.com/images/qI7z0sG1MiJWR0N8SuFYNp4.png?width=2282&height=1278 2282w`,
                                            },
                                          },
                                        },
                                        children: /*#__PURE__*/ o(m, {
                                          background: {
                                            alt: ``,
                                            fit: `fill`,
                                            intrinsicHeight: 821,
                                            intrinsicWidth: 1244,
                                            loading: p((f?.y || 0) + 5694.9),
                                            pixelHeight: 1278,
                                            pixelWidth: 2282,
                                            sizes: `calc(${f?.width || `100vw`} - 128px)`,
                                            src: `https://framerusercontent.com/images/qI7z0sG1MiJWR0N8SuFYNp4.png?width=2282&height=1278`,
                                            srcSet: `https://framerusercontent.com/images/qI7z0sG1MiJWR0N8SuFYNp4.png?scale-down-to=512&width=2282&height=1278 512w,https://framerusercontent.com/images/qI7z0sG1MiJWR0N8SuFYNp4.png?scale-down-to=1024&width=2282&height=1278 1024w,https://framerusercontent.com/images/qI7z0sG1MiJWR0N8SuFYNp4.png?scale-down-to=2048&width=2282&height=1278 2048w,https://framerusercontent.com/images/qI7z0sG1MiJWR0N8SuFYNp4.png?width=2282&height=1278 2282w`,
                                          },
                                          className: `framer-13bh7wp`,
                                          "data-framer-name": `Image`,
                                          fitImageDimension: `height`,
                                        }),
                                      }),
                                    ],
                                  }),
                                  /*#__PURE__*/ a(`div`, {
                                    className: `framer-ccakx8`,
                                    children: [
                                      /*#__PURE__*/ o(y, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ o(r, {
                                          children: /*#__PURE__*/ o(`p`, {
                                            className: `framer-styles-preset-12u88cl`,
                                            "data-styles-preset": `HftgEsO0a`,
                                            dir: `auto`,
                                            children: /*#__PURE__*/ o(`strong`, {
                                              children: `Инновации`,
                                            }),
                                          }),
                                        }),
                                        className: `framer-jzu9sb`,
                                        fonts: [`Inter`, `Inter-Bold`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ o(x, {
                                        breakpoint: A,
                                        overrides: {
                                          kRIcmfdc9: {
                                            background: {
                                              alt: ``,
                                              fit: `fill`,
                                              intrinsicHeight: 821,
                                              intrinsicWidth: 1244,
                                              loading: p((f?.y || 0) + 5633.1),
                                              pixelHeight: 1276,
                                              pixelWidth: 2274,
                                              sizes: `calc(${f?.width || `100vw`} - 112px)`,
                                              src: `https://framerusercontent.com/images/Jp1C89s01cIUM0oPvS920u1pdpk.png?width=2274&height=1276`,
                                              srcSet: `https://framerusercontent.com/images/Jp1C89s01cIUM0oPvS920u1pdpk.png?scale-down-to=512&width=2274&height=1276 512w,https://framerusercontent.com/images/Jp1C89s01cIUM0oPvS920u1pdpk.png?scale-down-to=1024&width=2274&height=1276 1024w,https://framerusercontent.com/images/Jp1C89s01cIUM0oPvS920u1pdpk.png?scale-down-to=2048&width=2274&height=1276 2048w,https://framerusercontent.com/images/Jp1C89s01cIUM0oPvS920u1pdpk.png?width=2274&height=1276 2274w`,
                                            },
                                          },
                                          OKBdZqY9U: {
                                            background: {
                                              alt: ``,
                                              fit: `fill`,
                                              intrinsicHeight: 821,
                                              intrinsicWidth: 1244,
                                              loading: p((f?.y || 0) + 5490.3),
                                              pixelHeight: 1276,
                                              pixelWidth: 2274,
                                              sizes: `calc(${f?.width || `100vw`} - 96px)`,
                                              src: `https://framerusercontent.com/images/Jp1C89s01cIUM0oPvS920u1pdpk.png?width=2274&height=1276`,
                                              srcSet: `https://framerusercontent.com/images/Jp1C89s01cIUM0oPvS920u1pdpk.png?scale-down-to=512&width=2274&height=1276 512w,https://framerusercontent.com/images/Jp1C89s01cIUM0oPvS920u1pdpk.png?scale-down-to=1024&width=2274&height=1276 1024w,https://framerusercontent.com/images/Jp1C89s01cIUM0oPvS920u1pdpk.png?scale-down-to=2048&width=2274&height=1276 2048w,https://framerusercontent.com/images/Jp1C89s01cIUM0oPvS920u1pdpk.png?width=2274&height=1276 2274w`,
                                            },
                                          },
                                          ulIRTz2D_: {
                                            background: {
                                              alt: ``,
                                              fit: `fill`,
                                              intrinsicHeight: 821,
                                              intrinsicWidth: 1244,
                                              loading: p((f?.y || 0) + 5425.1),
                                              pixelHeight: 1276,
                                              pixelWidth: 2274,
                                              sizes: `calc(${f?.width || `100vw`} - 48px)`,
                                              src: `https://framerusercontent.com/images/Jp1C89s01cIUM0oPvS920u1pdpk.png?width=2274&height=1276`,
                                              srcSet: `https://framerusercontent.com/images/Jp1C89s01cIUM0oPvS920u1pdpk.png?scale-down-to=512&width=2274&height=1276 512w,https://framerusercontent.com/images/Jp1C89s01cIUM0oPvS920u1pdpk.png?scale-down-to=1024&width=2274&height=1276 1024w,https://framerusercontent.com/images/Jp1C89s01cIUM0oPvS920u1pdpk.png?scale-down-to=2048&width=2274&height=1276 2048w,https://framerusercontent.com/images/Jp1C89s01cIUM0oPvS920u1pdpk.png?width=2274&height=1276 2274w`,
                                            },
                                          },
                                        },
                                        children: /*#__PURE__*/ o(m, {
                                          background: {
                                            alt: ``,
                                            fit: `fill`,
                                            intrinsicHeight: 821,
                                            intrinsicWidth: 1244,
                                            loading: p((f?.y || 0) + 5801.1),
                                            pixelHeight: 1276,
                                            pixelWidth: 2274,
                                            sizes: `calc(${f?.width || `100vw`} - 112px)`,
                                            src: `https://framerusercontent.com/images/Jp1C89s01cIUM0oPvS920u1pdpk.png?width=2274&height=1276`,
                                            srcSet: `https://framerusercontent.com/images/Jp1C89s01cIUM0oPvS920u1pdpk.png?scale-down-to=512&width=2274&height=1276 512w,https://framerusercontent.com/images/Jp1C89s01cIUM0oPvS920u1pdpk.png?scale-down-to=1024&width=2274&height=1276 1024w,https://framerusercontent.com/images/Jp1C89s01cIUM0oPvS920u1pdpk.png?scale-down-to=2048&width=2274&height=1276 2048w,https://framerusercontent.com/images/Jp1C89s01cIUM0oPvS920u1pdpk.png?width=2274&height=1276 2274w`,
                                          },
                                          className: `framer-1r52ipz`,
                                          "data-framer-name": `Image`,
                                          fitImageDimension: `height`,
                                        }),
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                        }),
                        /*#__PURE__*/ o(`div`, {
                          className: `framer-zyblju`,
                          children: /*#__PURE__*/ a(`div`, {
                            className: `framer-1vy4wwp`,
                            "data-border": !0,
                            id: W,
                            ref: G,
                            children: [
                              /*#__PURE__*/ o(y, {
                                __fromCanvasComponent: !0,
                                children: /*#__PURE__*/ o(r, {
                                  children: /*#__PURE__*/ o(`h2`, {
                                    className: `framer-styles-preset-qvrn1k`,
                                    "data-styles-preset": `ksQr_zVQP`,
                                    dir: `auto`,
                                    style: { "--framer-text-alignment": `left` },
                                    children: /*#__PURE__*/ o(`strong`, {
                                      children: `Прототипы и макеты`,
                                    }),
                                  }),
                                }),
                                className: `framer-rzoyij`,
                                fonts: [`Inter`, `Inter-Bold`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                              /*#__PURE__*/ o(y, {
                                __fromCanvasComponent: !0,
                                children: /*#__PURE__*/ o(r, {
                                  children: /*#__PURE__*/ o(`p`, {
                                    className: `framer-styles-preset-12u88cl`,
                                    "data-styles-preset": `HftgEsO0a`,
                                    dir: `auto`,
                                    children: `Мы спроектировали лендинг Customer Connect Hub как персонализированную точку входа. В верхней части страницы отображаются ключевые показатели дашборда, дающие пользователю наглядный обзор его claims. В нижней части размещены быстрые ссылки на наиболее часто используемые инструменты для управления claims.`,
                                  }),
                                }),
                                className: `framer-ba7trh`,
                                fonts: [`Inter`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                              /*#__PURE__*/ a(`div`, {
                                className: `framer-fs74so`,
                                children: [
                                  /*#__PURE__*/ a(`div`, {
                                    className: `framer-6inntu`,
                                    children: [
                                      /*#__PURE__*/ o(y, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ o(r, {
                                          children: /*#__PURE__*/ o(`h3`, {
                                            className: `framer-styles-preset-bdezu4`,
                                            "data-styles-preset": `TWYWOtjjp`,
                                            dir: `auto`,
                                            children: /*#__PURE__*/ o(`strong`, {
                                              children: `Customer Connect Hub Landing`,
                                            }),
                                          }),
                                        }),
                                        className: `framer-1lrtla1`,
                                        fonts: [`Inter`, `Inter-Bold`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ o(y, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ a(r, {
                                          children: [
                                            /*#__PURE__*/ o(`p`, {
                                              className: `framer-styles-preset-12u88cl`,
                                              "data-styles-preset": `HftgEsO0a`,
                                              dir: `auto`,
                                              children: `В первой итерации лендинга Customer Connect Hub мы сосредоточились на демонстрации нового дашборда. Дашборд показывает ключевые тенденции данных и предоставляет высокоуровневые сводки по всем типам claims, независимо от используемого основного инструмента.`,
                                            }),
                                            /*#__PURE__*/ o(`p`, {
                                              className: `framer-styles-preset-12u88cl`,
                                              "data-styles-preset": `HftgEsO0a`,
                                              dir: `auto`,
                                              children: `В нижней части экрана пользователи могут воспользоваться быстрыми ссылками для доступа к наиболее часто используемым инструментам управления claims или перейти напрямую в Connect Center или iEDI.`,
                                            }),
                                          ],
                                        }),
                                        className: `framer-83flvx`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                  /*#__PURE__*/ o(`div`, {
                                    className: `framer-17qjf8l`,
                                    children: /*#__PURE__*/ o(b, {
                                      children: /*#__PURE__*/ o(S, {
                                        className: `framer-1240azu-container`,
                                        isAuthoredByUser: !0,
                                        isModuleExternal: !0,
                                        nodeId: `JfzriZvt5`,
                                        scopeId: `aQL_eOTAm`,
                                        children: /*#__PURE__*/ o(F, {
                                          backgroundColor: `rgba(0, 0, 0, 0)`,
                                          borderRadius: 4,
                                          bottomLeftRadius: 4,
                                          bottomRightRadius: 4,
                                          controls: !0,
                                          height: `100%`,
                                          id: `JfzriZvt5`,
                                          isMixedBorderRadius: !1,
                                          layoutId: `JfzriZvt5`,
                                          loop: !0,
                                          muted: !0,
                                          objectFit: `scale-down`,
                                          playing: !0,
                                          posterEnabled: !0,
                                          srcFile: `../../assets/misc/HMV0Je3ipj3Q0Fuo2DlYIa6zw7w.mp4`,
                                          srcType: `Upload`,
                                          srcUrl: `https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4`,
                                          startTime: 0,
                                          style: { width: `100%` },
                                          topLeftRadius: 4,
                                          topRightRadius: 4,
                                          volume: 25,
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ a(`div`, {
                                className: `framer-982uqb`,
                                children: [
                                  /*#__PURE__*/ o(y, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ o(r, {
                                      children: /*#__PURE__*/ o(`h3`, {
                                        className: `framer-styles-preset-bdezu4`,
                                        "data-styles-preset": `TWYWOtjjp`,
                                        dir: `auto`,
                                        children: /*#__PURE__*/ o(`strong`, {
                                          children: `Customer Connect Hub Dashboard`,
                                        }),
                                      }),
                                    }),
                                    className: `framer-123h415`,
                                    fonts: [`Inter`, `Inter-Bold`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ o(y, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ a(r, {
                                      children: [
                                        /*#__PURE__*/ o(`p`, {
                                          className: `framer-styles-preset-12u88cl`,
                                          "data-styles-preset": `HftgEsO0a`,
                                          dir: `auto`,
                                          children: `Дашборд Customer Connect Hub выступает как инструмент быстрого сканирования текущей работы на уровне менеджера, предоставляя целостную картину состояния claims и позволяя оперативно оценить ситуацию без погружения в детали. Одновременно он служит мощным инструментом поиска и фильтрации, позволяя менеджерам и аналитикам быстро находить конкретные заявки или сегментировать claims по любым релевантным критериям.`,
                                        }),
                                        /*#__PURE__*/ o(`p`, {
                                          className: `framer-styles-preset-12u88cl`,
                                          "data-styles-preset": `HftgEsO0a`,
                                          dir: `auto`,
                                          children: `В первой итерации мы сфокусировались на отображении наиболее критичной информации для управления процессом: дашборд дает наглядный обзор текущей нагрузки, помогает быстро выявлять приоритетные зоны и обеспечивает прямой доступ к нужным заявкам, значительно ускоряя их обработку и принятие решений.`,
                                        }),
                                      ],
                                    }),
                                    className: `framer-hssf6e`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ o(`div`, {
                                    className: `framer-1rbd7mv`,
                                    children: /*#__PURE__*/ o(b, {
                                      children: /*#__PURE__*/ o(S, {
                                        className: `framer-39mjs0-container`,
                                        isAuthoredByUser: !0,
                                        isModuleExternal: !0,
                                        nodeId: `B2wArY7oi`,
                                        scopeId: `aQL_eOTAm`,
                                        children: /*#__PURE__*/ o(F, {
                                          backgroundColor: `rgba(0, 0, 0, 0)`,
                                          borderRadius: 4,
                                          bottomLeftRadius: 4,
                                          bottomRightRadius: 4,
                                          controls: !0,
                                          height: `100%`,
                                          id: `B2wArY7oi`,
                                          isMixedBorderRadius: !1,
                                          layoutId: `B2wArY7oi`,
                                          loop: !0,
                                          muted: !1,
                                          objectFit: `scale-down`,
                                          playing: !0,
                                          posterEnabled: !0,
                                          srcFile: `../../assets/misc/ltjaiLjvFFg7dDPssiqtshHMzNQ.mp4`,
                                          srcType: `Upload`,
                                          srcUrl: `https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4`,
                                          startTime: 0,
                                          style: { width: `100%` },
                                          topLeftRadius: 4,
                                          topRightRadius: 4,
                                          volume: 25,
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                ],
                              }),
                            ],
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
                /*#__PURE__*/ o(`div`, { id: `overlay` }),
              ],
            }),
          })
        );
      })),
      (Le = [
        `.framer-FkGN0.framer-1i8cw8e, .framer-FkGN0 .framer-1i8cw8e { display: block; }`,
        `.framer-FkGN0.framer-1na5ixm { align-content: center; align-items: center; background-color: #fdfbf8; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 1440px; }`,
        `.framer-FkGN0 .framer-yuhbxu-container { flex: none; height: 100vh; position: sticky; top: 0px; width: auto; z-index: 1; }`,
        `.framer-FkGN0 .framer-65ewut { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px 0px 64px 32px; position: relative; width: 100%; }`,
        `.framer-FkGN0 .framer-12b4j7y { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: sticky; top: 0px; width: 100%; z-index: 1; }`,
        `.framer-FkGN0 .framer-1ubohen { align-content: flex-start; align-items: flex-start; background-color: #fdfbf8; box-shadow: 0px 0.3010936508871964px 0.3010936508871964px -1.25px rgba(0, 0, 0, 0.18), 0px 1.1442666516217286px 1.1442666516217286px -2.5px rgba(0, 0, 0, 0.16), 0px 5px 5px -3.75px rgba(0, 0, 0, 0.06); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: visible; padding: 24px 64px 0px 0px; position: relative; width: 100%; z-index: 3; }`,
        `.framer-FkGN0 .framer-1vi9fta { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: hidden; padding: 0px 0px 8px 16px; position: relative; width: 1px; }`,
        `.framer-FkGN0 .framer-1p69018, .framer-FkGN0 .framer-wpsku9, .framer-FkGN0 .framer-lwfxto, .framer-FkGN0 .framer-11evksh, .framer-FkGN0 .framer-829akw, .framer-FkGN0 .framer-1ueb92z { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-FkGN0 .framer-1fu46tx { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 4px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; width: min-content; }`,
        `.framer-FkGN0 .framer-ajsyt9, .framer-FkGN0 .framer-1bv4lv8 { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-FkGN0 .framer-hq9oh3 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: min-content; }`,
        `.framer-FkGN0 .framer-1425qjy { align-content: center; align-items: center; background-color: #341a00; border-bottom-left-radius: 999px; border-bottom-right-radius: 999px; border-top-left-radius: 999px; border-top-right-radius: 999px; box-shadow: 0px 0.6021873017743928px 0.6021873017743928px -1.25px rgba(0, 0, 0, 0.18), 0px 2.288533303243457px 2.288533303243457px -2.5px rgba(0, 0, 0, 0.16), 0px 10px 10px -3.75px rgba(0, 0, 0, 0.06); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; overflow: visible; padding: 4px 18px 4px 16px; position: relative; text-decoration: none; width: min-content; }`,
        `.framer-FkGN0 .framer-7aia9y, .framer-FkGN0 .framer-5v2bvz, .framer-FkGN0 .framer-1hnqihk { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: min-content; }`,
        `.framer-FkGN0 .framer-1ikp9ft, .framer-FkGN0 .framer-kadg2t, .framer-FkGN0 .framer-1c406rk { height: 13px; position: relative; width: 14px; }`,
        `.framer-FkGN0 .framer-1546ewt, .framer-FkGN0 .framer-8v25a9, .framer-FkGN0 .framer-97nbpe { height: 13px; left: 0px; position: absolute; top: 0px; width: 8px; }`,
        `.framer-FkGN0 .framer-14cv0b4, .framer-FkGN0 .framer-egaqrn, .framer-FkGN0 .framer-iabdmw { height: 13px; left: 6px; position: absolute; top: 0px; width: 8px; }`,
        `.framer-FkGN0 .framer-1fo02nk { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px 64px 0px 16px; position: relative; width: 100%; }`,
        `.framer-FkGN0 .framer-gtfho6, .framer-FkGN0 .framer-1srp7n8 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: sticky; width: 100%; z-index: 1; }`,
        `.framer-FkGN0 .framer-y88u7r, .framer-FkGN0 .framer-1vzxhf3 { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1px; }`,
        `.framer-FkGN0 .framer-18zjtti, .framer-FkGN0 .framer-13sug3o { --border-bottom-width: 1px; --border-color: #351a00; --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: center; align-items: center; background-color: #fdfbf9; border-bottom-left-radius: 999px; border-bottom-right-radius: 999px; border-top-left-radius: 999px; border-top-right-radius: 999px; box-shadow: 0px 0.6021873017743928px 0.6021873017743928px -1.25px rgba(0, 0, 0, 0.18), 0px 2.288533303243457px 2.288533303243457px -2.5px rgba(0, 0, 0, 0.16), 0px 10px 10px -3.75px rgba(0, 0, 0, 0.06); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; overflow: visible; padding: 4px 18px 4px 16px; position: relative; text-decoration: none; width: min-content; }`,
        `.framer-FkGN0 .framer-1xs21xk { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,
        `.framer-FkGN0 .framer-c7qg20, .framer-FkGN0 .framer-g0ugjq, .framer-FkGN0 .framer-4ajm5s, .framer-FkGN0 .framer-alg1zx, .framer-FkGN0 .framer-h0iteq, .framer-FkGN0 .framer-1f578n7, .framer-FkGN0 .framer-1mb20wb, .framer-FkGN0 .framer-xw6zgk, .framer-FkGN0 .framer-142x7tp, .framer-FkGN0 .framer-693un, .framer-FkGN0 .framer-26y8j1, .framer-FkGN0 .framer-ip2adg, .framer-FkGN0 .framer-4ih330, .framer-FkGN0 .framer-kaisdo, .framer-FkGN0 .framer-ba7trh { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-FkGN0 .framer-10iaog5 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-FkGN0 .framer-17m0ba0 { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1px; }`,
        `.framer-FkGN0 .framer-rbdi59, .framer-FkGN0 .framer-l6iaq { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-FkGN0 .framer-z3nmgz, .framer-FkGN0 .framer-1eor35a { aspect-ratio: 1.7866666666666666 / 1; flex: none; height: auto; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 100%; }`,
        `.framer-FkGN0 .framer-ip90u7, .framer-FkGN0 .framer-6scud1 { aspect-ratio: 1.7866666666666666 / 1; bottom: 0px; flex: none; height: auto; left: 0px; position: absolute; width: 100%; }`,
        `.framer-FkGN0 .framer-1dyvxpw { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1px; }`,
        `.framer-FkGN0 .framer-17igxe5 { flex: none; height: auto; position: relative; width: 100%; }`,
        `.framer-FkGN0 .framer-1gjnhny, .framer-FkGN0 .framer-1ix2s6k { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-FkGN0 .framer-1qhtwfx, .framer-FkGN0 .framer-1g0f2du { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,
        `.framer-FkGN0 .framer-1ph23fq { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-FkGN0 .framer-nhn5nl, .framer-FkGN0 .framer-zyblju { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-FkGN0 .framer-9ph3xp { --border-bottom-width: 0px; --border-color: #81a877; --border-left-width: 0px; --border-right-width: 0px; --border-style: solid; --border-top-width: 6px; align-content: center; align-items: center; border-bottom-left-radius: 16px; border-top-left-radius: 16px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 32px 64px 24px 16px; position: relative; scroll-margin-top: 140px; width: 100%; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-FkGN0 .framer-wo507k, .framer-FkGN0 .framer-pabe1s { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-FkGN0 .framer-11u9wnk, .framer-FkGN0 .framer-wcthk1 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: center; overflow: visible; padding: 0px 16px 4px 0px; position: relative; width: 100%; z-index: 0; }`,
        `.framer-FkGN0 .framer-1jeui5m, .framer-FkGN0 .framer-1ol3640, .framer-FkGN0 .framer-rsetb1, .framer-FkGN0 .framer-rzoyij, .framer-FkGN0 .framer-1lrtla1, .framer-FkGN0 .framer-123h415 { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; z-index: 0; }`,
        `.framer-FkGN0 .framer-4i55bg, .framer-FkGN0 .framer-l3njby, .framer-FkGN0 .framer-13bh7wp, .framer-FkGN0 .framer-1r52ipz { flex: none; height: auto; overflow: visible; position: relative; width: 100%; }`,
        `.framer-FkGN0 .framer-1nkwod5 { border-bottom-left-radius: 16px; border-bottom-right-radius: 16px; border-top-left-radius: 16px; border-top-right-radius: 16px; flex: none; height: auto; overflow: visible; position: relative; width: 100%; }`,
        `.framer-FkGN0 .framer-14x9qlf { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px 100px 0px 0px; position: relative; width: 100%; }`,
        `.framer-FkGN0 .framer-109e68, .framer-FkGN0 .framer-1m357mx { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px 16px 4px 0px; position: relative; width: 100%; z-index: 0; }`,
        `.framer-FkGN0 .framer-13mu1e5, .framer-FkGN0 .framer-1mgwcem, .framer-FkGN0 .framer-jzu9sb { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre; width: auto; z-index: 0; }`,
        `.framer-FkGN0 .framer-ccakx8, .framer-FkGN0 .framer-982uqb { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: center; overflow: visible; padding: 0px 0px 4px 0px; position: relative; width: 100%; z-index: 0; }`,
        `.framer-FkGN0 .framer-1vy4wwp { --border-bottom-width: 0px; --border-color: #222222; --border-left-width: 0px; --border-right-width: 0px; --border-style: solid; --border-top-width: 5px; align-content: center; align-items: center; border-bottom-left-radius: 16px; border-top-left-radius: 16px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 32px 64px 0px 16px; position: relative; scroll-margin-top: 140px; width: 100%; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-FkGN0 .framer-fs74so { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px 0px 4px 0px; position: relative; width: 100%; z-index: 0; }`,
        `.framer-FkGN0 .framer-6inntu { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px 24px 0px 0px; position: relative; width: 100%; }`,
        `.framer-FkGN0 .framer-83flvx, .framer-FkGN0 .framer-hssf6e { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-FkGN0 .framer-17qjf8l, .framer-FkGN0 .framer-1rbd7mv { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-FkGN0 .framer-1240azu-container, .framer-FkGN0 .framer-39mjs0-container { flex: 1 0 0px; height: auto; position: relative; width: 1px; }`,
        ...he,
        ...Se,
        ...L,
        ...M,
        ...ve,
        ...V,
        ...A,
        ...Ee,
        `.framer-FkGN0[data-border="true"]::after, .framer-FkGN0 [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        `@media (min-width: 1240px) and (max-width: 1439.98px) { .framer-FkGN0.framer-1na5ixm { width: 1240px; } .framer-FkGN0 .framer-1fo02nk { gap: 16px; justify-content: flex-start; } .framer-FkGN0 .framer-1xs21xk, .framer-FkGN0 .framer-1gjnhny, .framer-FkGN0 .framer-1qhtwfx, .framer-FkGN0 .framer-1ph23fq, .framer-FkGN0 .framer-1g0f2du, .framer-FkGN0 .framer-wo507k, .framer-FkGN0 .framer-pabe1s { gap: 8px; } .framer-FkGN0 .framer-9ph3xp { gap: 16px; }}`,
        `@media (min-width: 810px) and (max-width: 1239.98px) { .framer-FkGN0.framer-1na5ixm { width: 810px; } .framer-FkGN0 .framer-yuhbxu-container { height: auto; order: 0; width: 100%; z-index: 2; } .framer-FkGN0 .framer-65ewut { order: 1; overflow: auto; padding: 0px 0px 32px 0px; } .framer-FkGN0 .framer-1fo02nk { order: 1; padding: 16px 48px 0px 48px; } .framer-FkGN0 .framer-1xs21xk, .framer-FkGN0 .framer-1gjnhny, .framer-FkGN0 .framer-1qhtwfx, .framer-FkGN0 .framer-1ph23fq, .framer-FkGN0 .framer-1ix2s6k { gap: 8px; } .framer-FkGN0 .framer-g0ugjq { order: 2; } .framer-FkGN0 .framer-4ajm5s { order: 1; } .framer-FkGN0 .framer-nhn5nl { order: 2; padding: 0px 0px 0px 32px; } .framer-FkGN0 .framer-9ph3xp { padding: 32px 48px 24px 16px; } .framer-FkGN0 .framer-wo507k, .framer-FkGN0 .framer-pabe1s { overflow: var(--overflow-clip-fallback, clip); } .framer-FkGN0 .framer-4i55bg, .framer-FkGN0 .framer-1nkwod5 { width: 690px; } .framer-FkGN0 .framer-zyblju { flex-direction: row; order: 3; padding: 0px 0px 0px 32px; } .framer-FkGN0 .framer-1vy4wwp { flex: 1 0 0px; padding: 32px 48px 0px 16px; width: 1px; } .framer-FkGN0 .framer-17qjf8l, .framer-FkGN0 .framer-1rbd7mv { flex-direction: column; } .framer-FkGN0 .framer-1240azu-container, .framer-FkGN0 .framer-39mjs0-container { flex: none; width: 100%; }}`,
        `@media (max-width: 809.98px) { .framer-FkGN0.framer-1na5ixm { width: 390px; } .framer-FkGN0 .framer-yuhbxu-container { height: auto; order: 0; width: 100%; z-index: 2; } .framer-FkGN0 .framer-65ewut { order: 1; overflow: auto; padding: 16px 0px 32px 0px; } .framer-FkGN0 .framer-1fo02nk { gap: 16px; padding: 0px 24px 0px 24px; } .framer-FkGN0 .framer-1xs21xk { gap: 8px; order: 4; } .framer-FkGN0 .framer-alg1zx { order: 2; } .framer-FkGN0 .framer-10iaog5 { order: 3; } .framer-FkGN0 .framer-1gjnhny { gap: 8px; order: 5; } .framer-FkGN0 .framer-1qhtwfx { order: 6; } .framer-FkGN0 .framer-1ph23fq { order: 7; } .framer-FkGN0 .framer-1ix2s6k { gap: 8px; order: 8; } .framer-FkGN0 .framer-1srp7n8 { order: 1; } .framer-FkGN0 .framer-nhn5nl, .framer-FkGN0 .framer-zyblju { padding: 0px 0px 0px 16px; } .framer-FkGN0 .framer-9ph3xp { padding: 16px 24px 24px 8px; } .framer-FkGN0 .framer-1g0f2du { gap: 8px; } .framer-FkGN0 .framer-14x9qlf { padding: 0px; } .framer-FkGN0 .framer-1vy4wwp { padding: 16px 24px 0px 8px; } .framer-FkGN0 .framer-17qjf8l, .framer-FkGN0 .framer-1rbd7mv { flex-direction: column; } .framer-FkGN0 .framer-1240azu-container, .framer-FkGN0 .framer-39mjs0-container { flex: none; width: 100%; }}`,
      ]),
      ($ = h(Ie, Le, `framer-FkGN0`)),
      ($.displayName = `Portfolio / Connecthub`),
      ($.defaultProps = { height: 7343, width: 1440 }),
      T(
        $,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `../../assets/fonts/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `../../assets/fonts/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `../../assets/fonts/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `../../assets/fonts/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `../../assets/fonts/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `../../assets/fonts/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `../../assets/fonts/b6Y37FthZeALduNqHicBT6FutY.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `../../assets/fonts/DpPBYI0sL4fYLgAkX8KXOPVt7c.woff2`,
                weight: `700`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `../../assets/fonts/4RAEQdEOrcnDkhHiiCbJOw92Lk.woff2`,
                weight: `700`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `../../assets/fonts/1K3W8DizY3v4emK8Mb08YHxTbs.woff2`,
                weight: `700`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `../../assets/fonts/tUSCtfYVM1I1IchuyCwz9gDdQ.woff2`,
                weight: `700`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `../../assets/fonts/VgYFWiwsAC5OYxAycRXXvhze58.woff2`,
                weight: `700`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `../../assets/fonts/syRNPWzAMIrcJ3wIlPIP43KjQs.woff2`,
                weight: `700`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `../../assets/fonts/GIryZETIX4IFypco5pYZONKhJIo.woff2`,
                weight: `700`,
              },
            ],
          },
          ...K,
          ...q,
          ...v(U),
          ...v(Ce),
          ...v(H),
          ...v(N),
          ...v(ye),
          ...v(W),
          ...v(ue),
          ...v(De),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      ($.loader = { load: (e, t) => ne([() => d(z, {}, t)], t) }),
      (Re = {
        exports: {
          default: {
            type: `reactComponent`,
            name: `FrameraQL_eOTAm`,
            slots: [],
            annotations: {
              framerLayoutTemplateFlowEffect: `true`,
              framerAutoSizeImages: `true`,
              framerResponsiveScreen: `true`,
              framerIntrinsicWidth: `1440`,
              framerImmutableVariables: `true`,
              framerAcceptsLayoutTemplate: `true`,
              framerComponentViewportWidth: `true`,
              framerIntrinsicHeight: `7343`,
              framerContractVersion: `1`,
              framerScrollSections: `{"mEW_aRsFW":{"pattern":":mEW_aRsFW","name":"research"},"LzK9Rer8f":{"pattern":":LzK9Rer8f","name":"research"},"XnacIMfmh":{"pattern":":XnacIMfmh","name":"prototype"}}`,
              framerDisplayContentsDiv: `false`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"kRIcmfdc9":{"layout":["fixed","auto"]},"OKBdZqY9U":{"layout":["fixed","auto"]},"ulIRTz2D_":{"layout":["fixed","auto"]}}}`,
              framerColorSyntax: `true`,
            },
          },
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
ze();
export { Re as __FramerMetadata__, $ as default, X as queryParamNames };
//# sourceMappingURL=0JRCJ8-JT6RVlJvUouq2ynufisOh3sWPClQTk3Ud8rk.D8dmKk3R.mjs.map
