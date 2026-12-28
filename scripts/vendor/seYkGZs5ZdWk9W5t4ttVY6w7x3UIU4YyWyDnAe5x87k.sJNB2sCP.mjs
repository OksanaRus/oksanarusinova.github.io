import { t as e } from "./rolldown-runtime.CsN_8e7u.mjs";
import {
  A as t,
  C as n,
  P as r,
  b as i,
  c as a,
  j as ee,
  l as o,
  o as s,
  p as c,
  s as l,
  w as u,
} from "./react.8GfpvW2z.mjs";
import {
  $ as te,
  A as d,
  L as f,
  M as p,
  Z as ne,
  _ as m,
  at as re,
  c as h,
  dt as ie,
  gt as g,
  it as _,
  j as v,
  m as y,
  n as ae,
  nt as oe,
  o as se,
  ot as ce,
  p as b,
  r as le,
  st as ue,
  t as x,
  tt as de,
  v as S,
  x as C,
} from "./framer.CgeXDXIF.mjs";
import { T as w, i as fe, o as pe, t as T } from "./motion.DPgTyaSM.mjs";
import { i as E, n as D, r as O, t as me } from "./HjTx2_1Fe.CxvDGGVX.mjs";
import {
  a as he,
  c as ge,
  d as k,
  f as A,
  g as j,
  h as M,
  i as N,
  l as _e,
  m as P,
  n as F,
  o as ve,
  p as ye,
  r as I,
  s as L,
  t as be,
  u as xe,
} from "./VZVtNjtEg.DbmXq4Bq.mjs";
import { n as Se, t as R } from "./Video.Ce8zbiv9.mjs";
import { i as Ce, n as we, r as z, t as B } from "./Ln7UnDpm7.DvGHeBRt.mjs";
import { i as Te, n as Ee, r as De, t as Oe } from "./yWyFH0CN3.DXmlPjU6.mjs";
import { i as ke, n as Ae, r as je, t as Me } from "./nw1McxAOX.CYtdwPFo.mjs";
import { n as Ne, r as Pe } from "./ZZVh6lBF_.BVA3cEF-.mjs";
var V, H, U, W, G, K, q, J, Y, X, Fe, Z, Ie, Le, Re, ze, Q, Be;
function $() {
  return ($ = e(() => {
    (l(),
      f(),
      T(),
      u(),
      Ce(),
      Se(),
      we(),
      E(),
      j(),
      ke(),
      A(),
      ge(),
      N(),
      Te(),
      Ne(),
      (V = d(z)),
      (H = d(B)),
      (U = g(w.div)),
      (W = d(R)),
      (G = {
        NSea9AHFk: `(min-width: 810px) and (max-width: 1239.98px)`,
        QPpL2DTwT: `(min-width: 1240px) and (max-width: 1439.98px)`,
        x9gEsqjVR: `(min-width: 1440px)`,
        Z4GU1z0GR: `(max-width: 809.98px)`,
      }),
      (K = []),
      (q = `framer-UUQYz`),
      (J = {
        NSea9AHFk: `framer-v-1vaazca`,
        QPpL2DTwT: `framer-v-1itcmyr`,
        x9gEsqjVR: `framer-v-1dhwzcq`,
        Z4GU1z0GR: `framer-v-w24uk8`,
      }),
      (Y = (e, t, n) => (e && t ? `position` : n)),
      (X = (e) => (Array.isArray(e) ? e.length > 0 : e != null && e !== ``)),
      (Fe = (e, t) => `translate(-50%, -50%) ${t}`),
      (Z = { Desktop: `x9gEsqjVR`, Laptop: `QPpL2DTwT`, Phone: `Z4GU1z0GR`, Tablet: `NSea9AHFk` }),
      (Ie = ({ value: e }) =>
        _()
          ? null
          : /*#__PURE__*/ s(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (Le = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: Z[r.variant] ?? r.variant ?? `x9gEsqjVR`,
      })),
      (Re = /*#__PURE__*/ c(function (e, c) {
        let l = i(null),
          u = c ?? l;
        n();
        let { activeLocale: d, contentLocale: f, setLocale: ie } = re(),
          g = te(),
          { style: _, className: v, layoutId: S, variant: T, ...E } = Le(e),
          D = ee(() => Pe({}, f), [f]);
        ce(D);
        let [O, ge] = oe(T, G, !1),
          k = C(q, be, Oe, me, he, _e, ye, Me),
          A = t(se)?.isLayoutTemplate,
          j = !!t(pe)?.transition?.layout,
          M = Y(A, j),
          N = ue(`QIxgoHa8f`),
          P = i(null),
          { activeVariantCallback: F, delay: ve } = ne(void 0),
          I = ({ carouselNextPagecarousel_provider_id: e }) =>
            F(async (...t) => {
              if (e && (await e(...t)) === !1) return !1;
            }),
          L = ({ carouselPreviousPagecarousel_provider_id: e }) =>
            F(async (...t) => {
              if (e && (await e(...t)) === !1) return !1;
            });
        return (
          de({}),
          /*#__PURE__*/ s(se.Provider, {
            value: {
              activeVariantId: O,
              humanReadableVariantMap: Z,
              primaryVariantId: `x9gEsqjVR`,
              variantClassNames: J,
            },
            children: /*#__PURE__*/ o(fe, {
              id: S ?? `ZZVh6lBF_`,
              children: [
                /*#__PURE__*/ s(Ie, { value: `html body { background: rgb(253, 251, 248); }` }),
                /*#__PURE__*/ s(w.div, {
                  ...E,
                  className: C(k, `framer-1dhwzcq`, v),
                  ref: u,
                  style: { ..._ },
                  children: /*#__PURE__*/ o(w.div, {
                    className: `framer-17x3ob0`,
                    layout: M,
                    children: [
                      /*#__PURE__*/ o(`div`, {
                        className: `framer-1gg52u2`,
                        children: [
                          /*#__PURE__*/ s(y, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ s(r, {
                              children: /*#__PURE__*/ s(`h1`, {
                                className: `framer-styles-preset-biwm4v`,
                                "data-styles-preset": `VZVtNjtEg`,
                                dir: `auto`,
                                children: /*#__PURE__*/ s(`strong`, {
                                  children: `AI Form Mapping Tool`,
                                }),
                              }),
                            }),
                            className: `framer-1eiqtdq`,
                            fonts: [`Inter`, `Inter-Bold`],
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                          /*#__PURE__*/ s(y, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ o(r, {
                              children: [
                                /*#__PURE__*/ s(`p`, {
                                  className: `framer-styles-preset-q2pkv6`,
                                  "data-styles-preset": `yWyFH0CN3`,
                                  dir: `auto`,
                                  children: `В 2025 году мы разработали AI-плагин для автоматизации преобразования медицинских PDF-документов в цифровые формы. ИИ анализирует загруженные документы и автоматически сопоставляет их поля с единой структурой данных, оставляя специалисту проверку и корректировку результата. Решение позволяет пользователям вводить данные один раз и автоматически заполнять множество форм страховых компаний, сокращая объём ручной работы и снижая вероятность ошибок.`,
                                }),
                                /*#__PURE__*/ s(`p`, {
                                  className: `framer-styles-preset-q2pkv6`,
                                  "data-styles-preset": `yWyFH0CN3`,
                                  dir: `auto`,
                                  children: `Плагин спроектирован как универсальный компонент, который можно интегрировать в различные продукты экосистемы Optum.`,
                                }),
                              ],
                            }),
                            className: `framer-1y4gshm`,
                            fonts: [`Inter`],
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                          /*#__PURE__*/ o(`div`, {
                            className: `framer-gq0xbw`,
                            children: [
                              /*#__PURE__*/ s(y, {
                                __fromCanvasComponent: !0,
                                children: /*#__PURE__*/ s(r, {
                                  children: /*#__PURE__*/ s(`h4`, {
                                    className: `framer-styles-preset-hjfyj5`,
                                    "data-styles-preset": `HjTx2_1Fe`,
                                    dir: `auto`,
                                    children: `Основные макеты`,
                                  }),
                                }),
                                className: `framer-f4csk7`,
                                fonts: [`Inter`],
                                id: N,
                                ref: P,
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                              /*#__PURE__*/ s(b, {
                                breakpoint: O,
                                overrides: {
                                  NSea9AHFk: { carouselEffectGap: `8px` },
                                  Z4GU1z0GR: { carouselEffectGap: `4px` },
                                },
                                children: /*#__PURE__*/ o(U, {
                                  carouselEffectAlign: `start`,
                                  carouselEffectAutoPlay: !1,
                                  carouselEffectControls: /*#__PURE__*/ s(x, {
                                    children: ({
                                      carousel_active_item_index: e,
                                      carouselNextPage: t,
                                      carouselPreviousPage: n,
                                    }) => {
                                      let r = X(e);
                                      return /*#__PURE__*/ o(a, {
                                        children: [
                                          r !== !1 &&
                                            /*#__PURE__*/ s(w.div, {
                                              className: `framer-1ml599k`,
                                              "data-framer-name": `Next`,
                                              onTap: I({ carouselNextPagecarousel_provider_id: t }),
                                              children: /*#__PURE__*/ s(z, {
                                                animated: !1,
                                                BKVe8Pgvw: !0,
                                                className: `framer-1nn9e4`,
                                                fICyAUQY1: !0,
                                                layoutId: `bBCw7TJsf`,
                                                lKf_CQTz5: !0,
                                              }),
                                            }),
                                          r !== !1 &&
                                            /*#__PURE__*/ s(w.div, {
                                              className: `framer-1se7i9c`,
                                              "data-framer-name": `Previous`,
                                              onTap: L({
                                                carouselPreviousPagecarousel_provider_id: n,
                                              }),
                                              children: /*#__PURE__*/ s(B, {
                                                animated: !1,
                                                BKVe8Pgvw: !0,
                                                className: `framer-1vt4hpv`,
                                                fICyAUQY1: !0,
                                                layoutId: `SBy_QiXBG`,
                                                lKf_CQTz5: !0,
                                              }),
                                            }),
                                        ],
                                      });
                                    },
                                  }),
                                  carouselEffectEnabled: !0,
                                  carouselEffectGap: `20px`,
                                  carouselEffectInterval: 1.5,
                                  carouselEffectLoop: !0,
                                  carouselEffectOverflow: `clip`,
                                  carouselEffectSnap: !0,
                                  carouselEffectStackDirection: `row`,
                                  carouselEffectTransition: {
                                    delay: 0,
                                    duration: 0.3,
                                    ease: [0.44, 0, 0.56, 1],
                                    type: `tween`,
                                  },
                                  className: `framer-47he9x`,
                                  children: [
                                    /*#__PURE__*/ s(m, {
                                      height: `auto`,
                                      width: `90%`,
                                      children: /*#__PURE__*/ o(`div`, {
                                        className: `framer-1xkqdko`,
                                        children: [
                                          /*#__PURE__*/ s(b, {
                                            breakpoint: O,
                                            overrides: {
                                              Z4GU1z0GR: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ o(`p`, {
                                                    className: `framer-styles-preset-1byqvob`,
                                                    "data-styles-preset": `SJ03qI0x6`,
                                                    dir: `auto`,
                                                    style: {
                                                      "--framer-text-color": `rgb(61, 61, 61)`,
                                                    },
                                                    children: [
                                                      /*#__PURE__*/ s(`strong`, {
                                                        children: `Библиотека цифровых форм.`,
                                                      }),
                                                      ` Единое пространство для создания и редактирования продуктовых форм, а также управления ими.`,
                                                    ],
                                                  }),
                                                }),
                                                fonts: [`BI;Opening Hours Sans/Regular/v0`],
                                              },
                                            },
                                            children: /*#__PURE__*/ s(y, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ o(`p`, {
                                                  className: `framer-styles-preset-1byqvob`,
                                                  "data-styles-preset": `SJ03qI0x6`,
                                                  dir: `auto`,
                                                  children: [
                                                    /*#__PURE__*/ s(`strong`, {
                                                      children: `Библиотека цифровых форм.`,
                                                    }),
                                                    ` Единое пространство для создания и редактирования продуктовых форм, а также управления ими.`,
                                                  ],
                                                }),
                                              }),
                                              className: `framer-1kd5wi7`,
                                              fonts: [`Inter`, `Inter-Bold`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                          /*#__PURE__*/ s(b, {
                                            breakpoint: O,
                                            overrides: {
                                              NSea9AHFk: {
                                                background: {
                                                  alt: ``,
                                                  fit: `fit`,
                                                  intrinsicHeight: 1117,
                                                  intrinsicWidth: 1728,
                                                  loading: p((g?.y || 0) + 728.6),
                                                  pixelHeight: 1117,
                                                  pixelWidth: 1728,
                                                  positionX: `left`,
                                                  positionY: `top`,
                                                  sizes: `calc(min(${g?.width || `100vw`}, 1472px) * 0.9 - 96px)`,
                                                  src: `../../assets/images/s8bh6xVeULA1ZFg0eScaHNthzhI.png`,
                                                  srcSet: `../../assets/images/s8bh6xVeULA1ZFg0eScaHNthzhI-33277a.png 512w,../../assets/images/s8bh6xVeULA1ZFg0eScaHNthzhI-235ed1.png 1024w,../../assets/images/s8bh6xVeULA1ZFg0eScaHNthzhI.png 1728w`,
                                                },
                                              },
                                              QPpL2DTwT: {
                                                background: {
                                                  alt: ``,
                                                  fit: `fit`,
                                                  intrinsicHeight: 1117,
                                                  intrinsicWidth: 1728,
                                                  loading: p((g?.y || 0) + 712.6),
                                                  pixelHeight: 1117,
                                                  pixelWidth: 1728,
                                                  positionX: `left`,
                                                  positionY: `top`,
                                                  sizes: `calc(min(${g?.width || `100vw`}, 1472px) * 0.9 - 196px)`,
                                                  src: `../../assets/images/s8bh6xVeULA1ZFg0eScaHNthzhI.png`,
                                                  srcSet: `../../assets/images/s8bh6xVeULA1ZFg0eScaHNthzhI-33277a.png 512w,../../assets/images/s8bh6xVeULA1ZFg0eScaHNthzhI-235ed1.png 1024w,../../assets/images/s8bh6xVeULA1ZFg0eScaHNthzhI.png 1728w`,
                                                },
                                              },
                                              Z4GU1z0GR: {
                                                background: {
                                                  alt: ``,
                                                  fit: `fit`,
                                                  intrinsicHeight: 1117,
                                                  intrinsicWidth: 1728,
                                                  loading: p((g?.y || 0) + 696.6),
                                                  pixelHeight: 1117,
                                                  pixelWidth: 1728,
                                                  positionX: `left`,
                                                  positionY: `top`,
                                                  sizes: `calc(min(${g?.width || `100vw`}, 1472px) * 0.9 - 48px)`,
                                                  src: `../../assets/images/s8bh6xVeULA1ZFg0eScaHNthzhI.png`,
                                                  srcSet: `../../assets/images/s8bh6xVeULA1ZFg0eScaHNthzhI-33277a.png 512w,../../assets/images/s8bh6xVeULA1ZFg0eScaHNthzhI-235ed1.png 1024w,../../assets/images/s8bh6xVeULA1ZFg0eScaHNthzhI.png 1728w`,
                                                },
                                              },
                                            },
                                            children: /*#__PURE__*/ s(h, {
                                              background: {
                                                alt: ``,
                                                fit: `fit`,
                                                intrinsicHeight: 1117,
                                                intrinsicWidth: 1728,
                                                loading: p((g?.y || 0) + 728.6),
                                                pixelHeight: 1117,
                                                pixelWidth: 1728,
                                                positionX: `left`,
                                                positionY: `top`,
                                                sizes: `calc(min(${g?.width || `100vw`}, 1472px) * 0.9 - 196px)`,
                                                src: `../../assets/images/s8bh6xVeULA1ZFg0eScaHNthzhI.png`,
                                                srcSet: `../../assets/images/s8bh6xVeULA1ZFg0eScaHNthzhI-33277a.png 512w,../../assets/images/s8bh6xVeULA1ZFg0eScaHNthzhI-235ed1.png 1024w,../../assets/images/s8bh6xVeULA1ZFg0eScaHNthzhI.png 1728w`,
                                              },
                                              className: `framer-n9544i`,
                                              draggable: `false`,
                                              fitImageDimension: `height`,
                                            }),
                                          }),
                                        ],
                                      }),
                                    }),
                                    /*#__PURE__*/ s(m, {
                                      height: `auto`,
                                      width: `90%`,
                                      children: /*#__PURE__*/ o(`div`, {
                                        className: `framer-1pvpkj9`,
                                        children: [
                                          /*#__PURE__*/ s(b, {
                                            breakpoint: O,
                                            overrides: {
                                              Z4GU1z0GR: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ o(`p`, {
                                                    className: `framer-styles-preset-1byqvob`,
                                                    "data-styles-preset": `SJ03qI0x6`,
                                                    dir: `auto`,
                                                    style: {
                                                      "--framer-text-color": `rgb(61, 61, 61)`,
                                                    },
                                                    children: [
                                                      /*#__PURE__*/ s(`strong`, {
                                                        children: `Автоматическое сопоставление полей.`,
                                                      }),
                                                      ` ИИ анализирует загруженный PDF-документ и сопоставляет его поля с существующей структурой данных.`,
                                                    ],
                                                  }),
                                                }),
                                                fonts: [`BI;Opening Hours Sans/Regular/v0`],
                                              },
                                            },
                                            children: /*#__PURE__*/ s(y, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ o(`p`, {
                                                  className: `framer-styles-preset-1byqvob`,
                                                  "data-styles-preset": `SJ03qI0x6`,
                                                  dir: `auto`,
                                                  children: [
                                                    /*#__PURE__*/ s(`strong`, {
                                                      children: `Автоматическое сопоставление полей.`,
                                                    }),
                                                    ` ИИ анализирует загруженный PDF-документ и сопоставляет его поля с существующей структурой данных.`,
                                                  ],
                                                }),
                                              }),
                                              className: `framer-1cp82rx`,
                                              fonts: [`Inter`, `Inter-Bold`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                          /*#__PURE__*/ s(b, {
                                            breakpoint: O,
                                            overrides: {
                                              NSea9AHFk: {
                                                background: {
                                                  alt: ``,
                                                  fit: `fill`,
                                                  intrinsicHeight: 831,
                                                  intrinsicWidth: 1286,
                                                  loading: p((g?.y || 0) + 728.6),
                                                  pixelHeight: 831,
                                                  pixelWidth: 1286,
                                                  positionX: `left`,
                                                  positionY: `top`,
                                                  sizes: `calc(min(${g?.width || `100vw`}, 1472px) * 0.9 - 96px)`,
                                                  src: `../../assets/images/bmZvCmmZnoeBzB8jP2bNkOefmY.png`,
                                                  srcSet: `../../assets/images/bmZvCmmZnoeBzB8jP2bNkOefmY-91dd4f.png 512w,../../assets/images/bmZvCmmZnoeBzB8jP2bNkOefmY-54f956.png 1024w,../../assets/images/bmZvCmmZnoeBzB8jP2bNkOefmY.png 1286w`,
                                                },
                                              },
                                              QPpL2DTwT: {
                                                background: {
                                                  alt: ``,
                                                  fit: `fill`,
                                                  intrinsicHeight: 831,
                                                  intrinsicWidth: 1286,
                                                  loading: p((g?.y || 0) + 712.6),
                                                  pixelHeight: 831,
                                                  pixelWidth: 1286,
                                                  positionX: `left`,
                                                  positionY: `top`,
                                                  sizes: `calc(min(${g?.width || `100vw`}, 1472px) * 0.9 - 196px)`,
                                                  src: `../../assets/images/bmZvCmmZnoeBzB8jP2bNkOefmY.png`,
                                                  srcSet: `../../assets/images/bmZvCmmZnoeBzB8jP2bNkOefmY-91dd4f.png 512w,../../assets/images/bmZvCmmZnoeBzB8jP2bNkOefmY-54f956.png 1024w,../../assets/images/bmZvCmmZnoeBzB8jP2bNkOefmY.png 1286w`,
                                                },
                                              },
                                              Z4GU1z0GR: {
                                                background: {
                                                  alt: ``,
                                                  fit: `fill`,
                                                  intrinsicHeight: 831,
                                                  intrinsicWidth: 1286,
                                                  loading: p((g?.y || 0) + 696.6),
                                                  pixelHeight: 831,
                                                  pixelWidth: 1286,
                                                  positionX: `left`,
                                                  positionY: `top`,
                                                  sizes: `calc(min(${g?.width || `100vw`}, 1472px) * 0.9 - 48px)`,
                                                  src: `../../assets/images/bmZvCmmZnoeBzB8jP2bNkOefmY.png`,
                                                  srcSet: `../../assets/images/bmZvCmmZnoeBzB8jP2bNkOefmY-91dd4f.png 512w,../../assets/images/bmZvCmmZnoeBzB8jP2bNkOefmY-54f956.png 1024w,../../assets/images/bmZvCmmZnoeBzB8jP2bNkOefmY.png 1286w`,
                                                },
                                              },
                                            },
                                            children: /*#__PURE__*/ s(h, {
                                              background: {
                                                alt: ``,
                                                fit: `fill`,
                                                intrinsicHeight: 831,
                                                intrinsicWidth: 1286,
                                                loading: p((g?.y || 0) + 728.6),
                                                pixelHeight: 831,
                                                pixelWidth: 1286,
                                                positionX: `left`,
                                                positionY: `top`,
                                                sizes: `calc(min(${g?.width || `100vw`}, 1472px) * 0.9 - 196px)`,
                                                src: `../../assets/images/bmZvCmmZnoeBzB8jP2bNkOefmY.png`,
                                                srcSet: `../../assets/images/bmZvCmmZnoeBzB8jP2bNkOefmY-91dd4f.png 512w,../../assets/images/bmZvCmmZnoeBzB8jP2bNkOefmY-54f956.png 1024w,../../assets/images/bmZvCmmZnoeBzB8jP2bNkOefmY.png 1286w`,
                                              },
                                              className: `framer-ylwf9f`,
                                              draggable: `false`,
                                              fitImageDimension: `height`,
                                            }),
                                          }),
                                        ],
                                      }),
                                    }),
                                    /*#__PURE__*/ s(m, {
                                      height: `auto`,
                                      width: `90%`,
                                      children: /*#__PURE__*/ o(`div`, {
                                        className: `framer-crfiqx`,
                                        children: [
                                          /*#__PURE__*/ s(y, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ s(r, {
                                              children: /*#__PURE__*/ o(`p`, {
                                                className: `framer-styles-preset-1byqvob`,
                                                "data-styles-preset": `SJ03qI0x6`,
                                                dir: `auto`,
                                                children: [
                                                  /*#__PURE__*/ s(`strong`, {
                                                    children: `Проверка и редактирование вопросов формы.`,
                                                  }),
                                                  ` Специалист проверяет предложенные ИИ соответствия, редактирует формулировки вопросов, настраивает параметры полей и добавляет недостающие вопросы.`,
                                                ],
                                              }),
                                            }),
                                            className: `framer-t7m4zk`,
                                            fonts: [`Inter`, `Inter-Bold`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                          /*#__PURE__*/ s(b, {
                                            breakpoint: O,
                                            overrides: {
                                              NSea9AHFk: {
                                                background: {
                                                  alt: ``,
                                                  fit: `fill`,
                                                  intrinsicHeight: 831,
                                                  intrinsicWidth: 1286,
                                                  loading: p((g?.y || 0) + 728.6),
                                                  pixelHeight: 831,
                                                  pixelWidth: 1286,
                                                  positionX: `left`,
                                                  positionY: `top`,
                                                  sizes: `calc(min(${g?.width || `100vw`}, 1472px) * 0.9 - 96px)`,
                                                  src: `../../assets/images/H6Vn4Ro8b4WHAkp7lhZWNRTws.png`,
                                                  srcSet: `../../assets/images/H6Vn4Ro8b4WHAkp7lhZWNRTws-0a3c0f.png 512w,../../assets/images/H6Vn4Ro8b4WHAkp7lhZWNRTws-52e631.png 1024w,../../assets/images/H6Vn4Ro8b4WHAkp7lhZWNRTws.png 1286w`,
                                                },
                                              },
                                              QPpL2DTwT: {
                                                background: {
                                                  alt: ``,
                                                  fit: `fill`,
                                                  intrinsicHeight: 831,
                                                  intrinsicWidth: 1286,
                                                  loading: p((g?.y || 0) + 712.6),
                                                  pixelHeight: 831,
                                                  pixelWidth: 1286,
                                                  positionX: `left`,
                                                  positionY: `top`,
                                                  sizes: `calc(min(${g?.width || `100vw`}, 1472px) * 0.9 - 124px)`,
                                                  src: `../../assets/images/H6Vn4Ro8b4WHAkp7lhZWNRTws.png`,
                                                  srcSet: `../../assets/images/H6Vn4Ro8b4WHAkp7lhZWNRTws-0a3c0f.png 512w,../../assets/images/H6Vn4Ro8b4WHAkp7lhZWNRTws-52e631.png 1024w,../../assets/images/H6Vn4Ro8b4WHAkp7lhZWNRTws.png 1286w`,
                                                },
                                              },
                                              Z4GU1z0GR: {
                                                background: {
                                                  alt: ``,
                                                  fit: `fill`,
                                                  intrinsicHeight: 831,
                                                  intrinsicWidth: 1286,
                                                  loading: p((g?.y || 0) + 696.6),
                                                  pixelHeight: 831,
                                                  pixelWidth: 1286,
                                                  positionX: `left`,
                                                  positionY: `top`,
                                                  sizes: `calc(min(${g?.width || `100vw`}, 1472px) * 0.9 - 48px)`,
                                                  src: `../../assets/images/H6Vn4Ro8b4WHAkp7lhZWNRTws.png`,
                                                  srcSet: `../../assets/images/H6Vn4Ro8b4WHAkp7lhZWNRTws-0a3c0f.png 512w,../../assets/images/H6Vn4Ro8b4WHAkp7lhZWNRTws-52e631.png 1024w,../../assets/images/H6Vn4Ro8b4WHAkp7lhZWNRTws.png 1286w`,
                                                },
                                              },
                                            },
                                            children: /*#__PURE__*/ s(h, {
                                              background: {
                                                alt: ``,
                                                fit: `fill`,
                                                intrinsicHeight: 831,
                                                intrinsicWidth: 1286,
                                                loading: p((g?.y || 0) + 728.6),
                                                pixelHeight: 831,
                                                pixelWidth: 1286,
                                                positionX: `left`,
                                                positionY: `top`,
                                                sizes: `calc(min(${g?.width || `100vw`}, 1472px) * 0.9 - 196px)`,
                                                src: `../../assets/images/H6Vn4Ro8b4WHAkp7lhZWNRTws.png`,
                                                srcSet: `../../assets/images/H6Vn4Ro8b4WHAkp7lhZWNRTws-0a3c0f.png 512w,../../assets/images/H6Vn4Ro8b4WHAkp7lhZWNRTws-52e631.png 1024w,../../assets/images/H6Vn4Ro8b4WHAkp7lhZWNRTws.png 1286w`,
                                              },
                                              className: `framer-1ki05vl`,
                                              "data-framer-name": `Image002`,
                                              draggable: `false`,
                                              fitImageDimension: `height`,
                                            }),
                                          }),
                                        ],
                                      }),
                                    }),
                                    /*#__PURE__*/ s(b, {
                                      breakpoint: O,
                                      overrides: {
                                        NSea9AHFk: { height: void 0 },
                                        QPpL2DTwT: { height: void 0 },
                                      },
                                      children: /*#__PURE__*/ s(m, {
                                        height: `auto`,
                                        width: `90%`,
                                        children: /*#__PURE__*/ o(`div`, {
                                          className: `framer-14gwckp`,
                                          children: [
                                            /*#__PURE__*/ s(y, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ o(`p`, {
                                                  className: `framer-styles-preset-1byqvob`,
                                                  "data-styles-preset": `SJ03qI0x6`,
                                                  dir: `auto`,
                                                  children: [
                                                    /*#__PURE__*/ s(`strong`, {
                                                      children: `Тестирование и предпросмотр формы.`,
                                                    }),
                                                    ` Администратор может выбрать любую форму и протестировать её в том виде, в котором она будет доступна конечному пользователю.`,
                                                  ],
                                                }),
                                              }),
                                              className: `framer-g9qa4v`,
                                              fonts: [`Inter`, `Inter-Bold`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ s(b, {
                                              breakpoint: O,
                                              overrides: {
                                                NSea9AHFk: {
                                                  background: {
                                                    alt: ``,
                                                    fit: `fill`,
                                                    intrinsicHeight: 831,
                                                    intrinsicWidth: 1400,
                                                    loading: p((g?.y || 0) + 728.6),
                                                    pixelHeight: 831,
                                                    pixelWidth: 1400,
                                                    positionX: `left`,
                                                    positionY: `top`,
                                                    sizes: `calc(min(${g?.width || `100vw`}, 1472px) * 0.9 - 96px)`,
                                                    src: `../../assets/images/OgqRZSvCSAFJ2KqDw6slXJclpQ.png`,
                                                    srcSet: `../../assets/images/OgqRZSvCSAFJ2KqDw6slXJclpQ-2c78a9.png 512w,../../assets/images/OgqRZSvCSAFJ2KqDw6slXJclpQ-b77a9a.png 1024w,../../assets/images/OgqRZSvCSAFJ2KqDw6slXJclpQ.png 1400w`,
                                                  },
                                                },
                                                QPpL2DTwT: {
                                                  background: {
                                                    alt: ``,
                                                    fit: `fill`,
                                                    intrinsicHeight: 831,
                                                    intrinsicWidth: 1400,
                                                    loading: p((g?.y || 0) + 712.6),
                                                    pixelHeight: 831,
                                                    pixelWidth: 1400,
                                                    positionX: `left`,
                                                    positionY: `top`,
                                                    sizes: `calc(min(${g?.width || `100vw`}, 1472px) * 0.9 - 124px)`,
                                                    src: `../../assets/images/OgqRZSvCSAFJ2KqDw6slXJclpQ.png`,
                                                    srcSet: `../../assets/images/OgqRZSvCSAFJ2KqDw6slXJclpQ-2c78a9.png 512w,../../assets/images/OgqRZSvCSAFJ2KqDw6slXJclpQ-b77a9a.png 1024w,../../assets/images/OgqRZSvCSAFJ2KqDw6slXJclpQ.png 1400w`,
                                                  },
                                                },
                                                Z4GU1z0GR: {
                                                  background: {
                                                    alt: ``,
                                                    fit: `fill`,
                                                    intrinsicHeight: 831,
                                                    intrinsicWidth: 1400,
                                                    loading: p((g?.y || 0) + 696.6),
                                                    pixelHeight: 831,
                                                    pixelWidth: 1400,
                                                    positionX: `left`,
                                                    positionY: `top`,
                                                    sizes: `calc(min(${g?.width || `100vw`}, 1472px) * 0.9 - 48px)`,
                                                    src: `../../assets/images/OgqRZSvCSAFJ2KqDw6slXJclpQ.png`,
                                                    srcSet: `../../assets/images/OgqRZSvCSAFJ2KqDw6slXJclpQ-2c78a9.png 512w,../../assets/images/OgqRZSvCSAFJ2KqDw6slXJclpQ-b77a9a.png 1024w,../../assets/images/OgqRZSvCSAFJ2KqDw6slXJclpQ.png 1400w`,
                                                  },
                                                },
                                              },
                                              children: /*#__PURE__*/ s(h, {
                                                background: {
                                                  alt: ``,
                                                  fit: `fill`,
                                                  intrinsicHeight: 831,
                                                  intrinsicWidth: 1400,
                                                  loading: p((g?.y || 0) + 728.6),
                                                  pixelHeight: 831,
                                                  pixelWidth: 1400,
                                                  positionX: `left`,
                                                  positionY: `top`,
                                                  sizes: `calc(min(${g?.width || `100vw`}, 1472px) * 0.9 - 196px)`,
                                                  src: `../../assets/images/OgqRZSvCSAFJ2KqDw6slXJclpQ.png`,
                                                  srcSet: `../../assets/images/OgqRZSvCSAFJ2KqDw6slXJclpQ-2c78a9.png 512w,../../assets/images/OgqRZSvCSAFJ2KqDw6slXJclpQ-b77a9a.png 1024w,../../assets/images/OgqRZSvCSAFJ2KqDw6slXJclpQ.png 1400w`,
                                                },
                                                className: `framer-obkad9`,
                                                draggable: `false`,
                                                fitImageDimension: `height`,
                                              }),
                                            }),
                                          ],
                                        }),
                                      }),
                                    }),
                                  ],
                                }),
                              }),
                            ],
                          }),
                          /*#__PURE__*/ o(`div`, {
                            className: `framer-1kaet6k`,
                            children: [
                              /*#__PURE__*/ s(`div`, {
                                className: `framer-4ffncl`,
                                children: /*#__PURE__*/ s(b, {
                                  breakpoint: O,
                                  overrides: {
                                    QPpL2DTwT: {
                                      children: /*#__PURE__*/ s(r, {
                                        children: /*#__PURE__*/ s(`h2`, {
                                          className: `framer-styles-preset-3dwu7q`,
                                          "data-styles-preset": `PGHdwUOna`,
                                          dir: `auto`,
                                          children: `Задача`,
                                        }),
                                      }),
                                    },
                                  },
                                  children: /*#__PURE__*/ s(y, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ s(r, {
                                      children: /*#__PURE__*/ s(`h2`, {
                                        className: `framer-styles-preset-3dwu7q`,
                                        "data-styles-preset": `PGHdwUOna`,
                                        dir: `auto`,
                                        children: `Основная задача`,
                                      }),
                                    }),
                                    className: `framer-1odcnrd`,
                                    fonts: [`Inter`],
                                    transformTemplate: Fe,
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                }),
                              }),
                              /*#__PURE__*/ s(b, {
                                breakpoint: O,
                                overrides: {
                                  QPpL2DTwT: {
                                    children: /*#__PURE__*/ s(r, {
                                      children: /*#__PURE__*/ s(`p`, {
                                        className: `framer-styles-preset-1byqvob`,
                                        "data-styles-preset": `SJ03qI0x6`,
                                        dir: `auto`,
                                        children: `Автоматизировать процесс преобразования медицинских PDF-документов в цифровые формы и создать единый механизм работы с данными, позволяющий пользователям вводить информацию один раз для заполнения множества документов.`,
                                      }),
                                    }),
                                  },
                                },
                                children: /*#__PURE__*/ s(y, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ o(r, {
                                    children: [
                                      /*#__PURE__*/ s(`p`, {
                                        className: `framer-styles-preset-1byqvob`,
                                        "data-styles-preset": `SJ03qI0x6`,
                                        dir: `auto`,
                                        children: `Основная задача заключается в разработке инструмента, выходящего за рамки базовой оцифровки PDF. Традиционные решения для преобразования PDF в формы обрабатывают каждый документ отдельно, вынуждая пользователей многократно вводить одни и те же данные в различных форматах.`,
                                      }),
                                      /*#__PURE__*/ s(`p`, {
                                        className: `framer-styles-preset-1byqvob`,
                                        "data-styles-preset": `SJ03qI0x6`,
                                        dir: `auto`,
                                        children: `Нашей целью является создание связи между PDF-документами и их цифровыми аналогами, чтобы данные, введённые один раз в цифровую форму, могли автоматически подставляться в несколько PDF-документов в рамках одного процесса. Система также должна поддерживать разнообразные форматы форм от разных плательщиков, сохраняя при этом высокий уровень точности, необходимый для медицинской документации.`,
                                      }),
                                      /*#__PURE__*/ s(`p`, {
                                        className: `framer-styles-preset-1byqvob`,
                                        "data-styles-preset": `SJ03qI0x6`,
                                        dir: `auto`,
                                        children: `Критически важно сбалансировать автоматизацию, гибкость и пользовательский контроль, чтобы инструмент мог масштабироваться на тысячи шаблонов форм от разных плательщиков и при этом оставаться надёжным для операционных команд.`,
                                      }),
                                    ],
                                  }),
                                  className: `framer-1xij0ij`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              }),
                            ],
                          }),
                          /*#__PURE__*/ o(`div`, {
                            className: `framer-ofglc4`,
                            children: [
                              /*#__PURE__*/ s(b, {
                                breakpoint: O,
                                overrides: {
                                  QPpL2DTwT: {
                                    children: /*#__PURE__*/ s(r, {
                                      children: /*#__PURE__*/ s(`h2`, {
                                        className: `framer-styles-preset-3dwu7q`,
                                        "data-styles-preset": `PGHdwUOna`,
                                        dir: `auto`,
                                        children: /*#__PURE__*/ s(`strong`, {
                                          children: `Моя роль`,
                                        }),
                                      }),
                                    }),
                                    fonts: [`Inter`, `Inter-Bold`],
                                  },
                                },
                                children: /*#__PURE__*/ s(y, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ s(r, {
                                    children: /*#__PURE__*/ s(`h2`, {
                                      className: `framer-styles-preset-3dwu7q`,
                                      "data-styles-preset": `PGHdwUOna`,
                                      dir: `auto`,
                                      children: `Моя роль`,
                                    }),
                                  }),
                                  className: `framer-1nyq5f7`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              }),
                              /*#__PURE__*/ s(y, {
                                __fromCanvasComponent: !0,
                                children: /*#__PURE__*/ o(r, {
                                  children: [
                                    /*#__PURE__*/ s(`p`, {
                                      className: `framer-styles-preset-1byqvob`,
                                      "data-styles-preset": `SJ03qI0x6`,
                                      dir: `auto`,
                                      children: `Я выступала в роли ведущего продуктового дизайнера, тесно сотрудничая с продакт-менеджером и командой разработки. Мы начали с анализа существующих инструментов, рабочих процессов и потребностей различных подразделений Optum.`,
                                    }),
                                    /*#__PURE__*/ s(`p`, {
                                      className: `framer-styles-preset-1byqvob`,
                                      "data-styles-preset": `SJ03qI0x6`,
                                      dir: `auto`,
                                      children: `Моей задачей было спроектировать архитектуру продукта и пользовательские сценарии, интегрировать возможности ИИ в процесс создания цифровых форм и найти оптимальный баланс между автоматизацией и контролем со стороны пользователя.`,
                                    }),
                                    /*#__PURE__*/ s(`p`, {
                                      className: `framer-styles-preset-1byqvob`,
                                      "data-styles-preset": `SJ03qI0x6`,
                                      dir: `auto`,
                                      children: `Особое внимание я уделила универсальности решения, чтобы разработанный плагин можно было интегрировать в различные продукты экосистемы Optum.`,
                                    }),
                                  ],
                                }),
                                className: `framer-z6wmd9`,
                                fonts: [`Inter`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                            ],
                          }),
                          /*#__PURE__*/ o(`div`, {
                            className: `framer-y2gxsl`,
                            children: [
                              /*#__PURE__*/ s(y, {
                                __fromCanvasComponent: !0,
                                children: /*#__PURE__*/ s(r, {
                                  children: /*#__PURE__*/ s(`h2`, {
                                    className: `framer-styles-preset-3dwu7q`,
                                    "data-styles-preset": `PGHdwUOna`,
                                    dir: `auto`,
                                    children: /*#__PURE__*/ s(`strong`, {
                                      children: `Ключевые UX-решения`,
                                    }),
                                  }),
                                }),
                                className: `framer-5mp2il`,
                                fonts: [`Inter`, `Inter-Bold`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                              /*#__PURE__*/ s(y, {
                                __fromCanvasComponent: !0,
                                children: /*#__PURE__*/ s(r, {
                                  children: /*#__PURE__*/ o(`ul`, {
                                    className: `framer-styles-preset-1byqvob`,
                                    "data-styles-preset": `SJ03qI0x6`,
                                    dir: `auto`,
                                    children: [
                                      /*#__PURE__*/ s(`li`, {
                                        "data-preset-tag": `p`,
                                        children: /*#__PURE__*/ s(`p`, {
                                          children: `Автоматизация анализа PDF-документов и сопоставления полей с помощью ИИ.`,
                                        }),
                                      }),
                                      /*#__PURE__*/ s(`li`, {
                                        "data-preset-tag": `p`,
                                        children: /*#__PURE__*/ s(`p`, {
                                          children: `Создание единой структуры данных для заполнения множества PDF-форм.`,
                                        }),
                                      }),
                                      /*#__PURE__*/ s(`li`, {
                                        "data-preset-tag": `p`,
                                        children: /*#__PURE__*/ s(`p`, {
                                          children: `Внедрение механизмов проверки и корректировки результатов работы ИИ (Human-in-the-loop).`,
                                        }),
                                      }),
                                      /*#__PURE__*/ s(`li`, {
                                        "data-preset-tag": `p`,
                                        children: /*#__PURE__*/ s(`p`, {
                                          children: `Гибкая настройка и повторное использование вопросов цифровых форм.`,
                                        }),
                                      }),
                                      /*#__PURE__*/ s(`li`, {
                                        "data-preset-tag": `p`,
                                        children: /*#__PURE__*/ s(`p`, {
                                          children: `Синхронизированное отображение цифровой формы и исходного PDF-документа.`,
                                        }),
                                      }),
                                      /*#__PURE__*/ s(`li`, {
                                        "data-preset-tag": `p`,
                                        children: /*#__PURE__*/ s(`p`, {
                                          children: `Возможность тестирования форм с позиции конечного пользователя перед их публикацией.`,
                                        }),
                                      }),
                                      /*#__PURE__*/ s(`li`, {
                                        "data-preset-tag": `p`,
                                        children: /*#__PURE__*/ s(`p`, {
                                          children: `Проектирование универсального, переиспользуемого плагина.`,
                                        }),
                                      }),
                                    ],
                                  }),
                                }),
                                className: `framer-zrfbw1`,
                                fonts: [`Inter`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                            ],
                          }),
                          /*#__PURE__*/ o(`div`, {
                            className: `framer-1kh9j93`,
                            children: [
                              /*#__PURE__*/ s(y, {
                                __fromCanvasComponent: !0,
                                children: /*#__PURE__*/ s(r, {
                                  children: /*#__PURE__*/ s(`h2`, {
                                    className: `framer-styles-preset-3dwu7q`,
                                    "data-styles-preset": `PGHdwUOna`,
                                    dir: `auto`,
                                    children: /*#__PURE__*/ s(`strong`, {
                                      children: `Инструменты`,
                                    }),
                                  }),
                                }),
                                className: `framer-3opxhs`,
                                fonts: [`Inter`, `Inter-Bold`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                              /*#__PURE__*/ s(y, {
                                __fromCanvasComponent: !0,
                                children: /*#__PURE__*/ s(r, {
                                  children: /*#__PURE__*/ s(`p`, {
                                    className: `framer-styles-preset-1byqvob`,
                                    "data-styles-preset": `SJ03qI0x6`,
                                    dir: `auto`,
                                    children: `Figma, FigJam, Balsamiq, Microsoft Loop, Copilot AI, Figma Make, Codex и Figma MCP.`,
                                  }),
                                }),
                                className: `framer-1y6bf32`,
                                fonts: [`Inter`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                            ],
                          }),
                        ],
                      }),
                      /*#__PURE__*/ o(`div`, {
                        className: `framer-1j9akhs`,
                        children: [
                          /*#__PURE__*/ s(`div`, {
                            className: `framer-1qm3ryh`,
                            "data-border": !0,
                            "data-framer-name": `Research section header`,
                            children: /*#__PURE__*/ s(y, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ s(r, {
                                children: /*#__PURE__*/ s(`h2`, {
                                  className: `framer-styles-preset-ergzw6`,
                                  "data-styles-preset": `nqXGltZbU`,
                                  dir: `auto`,
                                  children: /*#__PURE__*/ s(`strong`, {
                                    children: `Анализ требований и разработка концепции`,
                                  }),
                                }),
                              }),
                              className: `framer-msrkxw`,
                              fonts: [`Inter`, `Inter-Bold`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                          }),
                          /*#__PURE__*/ o(`div`, {
                            className: `framer-9sy7i`,
                            children: [
                              /*#__PURE__*/ s(b, {
                                breakpoint: O,
                                overrides: {
                                  QPpL2DTwT: {
                                    children: /*#__PURE__*/ s(r, {
                                      children: /*#__PURE__*/ s(`h2`, {
                                        className: `framer-styles-preset-3dwu7q`,
                                        "data-styles-preset": `PGHdwUOna`,
                                        dir: `auto`,
                                        children: `Задача`,
                                      }),
                                    }),
                                    fonts: [`Inter`],
                                  },
                                },
                                children: /*#__PURE__*/ s(y, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ s(r, {
                                    children: /*#__PURE__*/ s(`h2`, {
                                      className: `framer-styles-preset-3dwu7q`,
                                      "data-styles-preset": `PGHdwUOna`,
                                      dir: `auto`,
                                      children: /*#__PURE__*/ s(`strong`, {
                                        children: `Что мы хотели выяснить`,
                                      }),
                                    }),
                                  }),
                                  className: `framer-1gh1lge`,
                                  fonts: [`Inter`, `Inter-Bold`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              }),
                              /*#__PURE__*/ s(b, {
                                breakpoint: O,
                                overrides: {
                                  QPpL2DTwT: {
                                    children: /*#__PURE__*/ s(r, {
                                      children: /*#__PURE__*/ s(`p`, {
                                        className: `framer-styles-preset-1byqvob`,
                                        "data-styles-preset": `SJ03qI0x6`,
                                        dir: `auto`,
                                        children: `Автоматизировать процесс преобразования медицинских PDF-документов в цифровые формы и создать единый механизм работы с данными, позволяющий пользователям вводить информацию один раз для заполнения множества документов.`,
                                      }),
                                    }),
                                  },
                                },
                                children: /*#__PURE__*/ s(y, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ s(r, {
                                    children: /*#__PURE__*/ o(`ul`, {
                                      className: `framer-styles-preset-1byqvob`,
                                      "data-styles-preset": `SJ03qI0x6`,
                                      dir: `auto`,
                                      children: [
                                        /*#__PURE__*/ s(`li`, {
                                          "data-preset-tag": `p`,
                                          children: /*#__PURE__*/ s(`p`, {
                                            children: `Какие функции необходимо сохранить, упростить или автоматизировать?`,
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`li`, {
                                          "data-preset-tag": `p`,
                                          children: /*#__PURE__*/ s(`p`, {
                                            children: `Какие рыночные решения можно использовать при разработке концепции?`,
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`li`, {
                                          "data-preset-tag": `p`,
                                          children: /*#__PURE__*/ s(`p`, {
                                            children: `Какой функционал необходимо включить в MVP?`,
                                          }),
                                        }),
                                      ],
                                    }),
                                  }),
                                  className: `framer-1i6vmv7`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              }),
                            ],
                          }),
                          /*#__PURE__*/ o(`div`, {
                            className: `framer-xx2z8t`,
                            children: [
                              /*#__PURE__*/ s(b, {
                                breakpoint: O,
                                overrides: {
                                  QPpL2DTwT: {
                                    children: /*#__PURE__*/ s(r, {
                                      children: /*#__PURE__*/ s(`h2`, {
                                        className: `framer-styles-preset-3dwu7q`,
                                        "data-styles-preset": `PGHdwUOna`,
                                        dir: `auto`,
                                        children: `Задача`,
                                      }),
                                    }),
                                    fonts: [`Inter`],
                                  },
                                },
                                children: /*#__PURE__*/ s(y, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ s(r, {
                                    children: /*#__PURE__*/ s(`h2`, {
                                      className: `framer-styles-preset-3dwu7q`,
                                      "data-styles-preset": `PGHdwUOna`,
                                      dir: `auto`,
                                      children: /*#__PURE__*/ s(`strong`, {
                                        children: `Что поняли`,
                                      }),
                                    }),
                                  }),
                                  className: `framer-3fkuq1`,
                                  fonts: [`Inter`, `Inter-Bold`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              }),
                              /*#__PURE__*/ s(b, {
                                breakpoint: O,
                                overrides: {
                                  QPpL2DTwT: {
                                    children: /*#__PURE__*/ s(r, {
                                      children: /*#__PURE__*/ s(`p`, {
                                        className: `framer-styles-preset-1byqvob`,
                                        "data-styles-preset": `SJ03qI0x6`,
                                        dir: `auto`,
                                        children: `Автоматизировать процесс преобразования медицинских PDF-документов в цифровые формы и создать единый механизм работы с данными, позволяющий пользователям вводить информацию один раз для заполнения множества документов.`,
                                      }),
                                    }),
                                    fonts: [`Inter`],
                                  },
                                },
                                children: /*#__PURE__*/ s(y, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ s(r, {
                                    children: /*#__PURE__*/ o(`ol`, {
                                      className: `framer-styles-preset-1byqvob`,
                                      "data-styles-preset": `SJ03qI0x6`,
                                      dir: `auto`,
                                      children: [
                                        /*#__PURE__*/ s(`li`, {
                                          "data-preset-tag": `p`,
                                          children: /*#__PURE__*/ o(`p`, {
                                            children: [
                                              /*#__PURE__*/ s(`strong`, {
                                                children: `Основная проблема заключалась не в оцифровке форм, а во фрагментации данных.`,
                                              }),
                                              ` Каждый PDF-документ рассматривался как отдельная сущность, из-за чего пользователи многократно вводили одну и ту же информацию. Необходим был единый слой данных, позволяющий использовать введённую информацию для заполнения нескольких документов.`,
                                            ],
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`li`, {
                                          "data-preset-tag": `p`,
                                          children: /*#__PURE__*/ o(`p`, {
                                            children: [
                                              /*#__PURE__*/ s(`strong`, {
                                                children: `Между вводом данных и проверкой результата существовал разрыв.`,
                                              }),
                                              ` Пользователи вводили информацию в структурированных цифровых формах, а проверяли её в PDF-документах с другой структурой и форматом. Это усложняло выявление ошибок и показало необходимость синхронизированного отображения цифровой формы и соответствующего PDF-документа.`,
                                            ],
                                          }),
                                        }),
                                      ],
                                    }),
                                  }),
                                  className: `framer-z317bl`,
                                  fonts: [`Inter`, `Inter-Bold`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              }),
                            ],
                          }),
                          /*#__PURE__*/ s(`div`, {
                            className: `framer-1uy5x1x`,
                            children: /*#__PURE__*/ s(b, {
                              breakpoint: O,
                              overrides: {
                                NSea9AHFk: { carouselEffectGap: `8px` },
                                Z4GU1z0GR: { carouselEffectGap: `4px` },
                              },
                              children: /*#__PURE__*/ o(U, {
                                carouselEffectAlign: `start`,
                                carouselEffectAutoPlay: !1,
                                carouselEffectControls: /*#__PURE__*/ s(x, {
                                  children: ({
                                    carousel_active_item_index: e,
                                    carouselNextPage: t,
                                    carouselPreviousPage: n,
                                  }) => {
                                    let r = X(e);
                                    return /*#__PURE__*/ o(a, {
                                      children: [
                                        r !== !1 &&
                                          /*#__PURE__*/ s(w.div, {
                                            className: `framer-rruidf`,
                                            "data-framer-name": `Next`,
                                            onTap: I({ carouselNextPagecarousel_provider_id: t }),
                                            children: /*#__PURE__*/ s(z, {
                                              animated: !1,
                                              BKVe8Pgvw: !0,
                                              className: `framer-1ix252i`,
                                              fICyAUQY1: !0,
                                              layoutId: `ZgNXMbFNz`,
                                              lKf_CQTz5: !0,
                                            }),
                                          }),
                                        r !== !1 &&
                                          /*#__PURE__*/ s(w.div, {
                                            className: `framer-1rxy67a`,
                                            "data-framer-name": `Previous`,
                                            onTap: L({
                                              carouselPreviousPagecarousel_provider_id: n,
                                            }),
                                            children: /*#__PURE__*/ s(B, {
                                              animated: !1,
                                              BKVe8Pgvw: !0,
                                              className: `framer-1tq9ndc`,
                                              fICyAUQY1: !0,
                                              layoutId: `RdOBqmBiv`,
                                              lKf_CQTz5: !0,
                                            }),
                                          }),
                                      ],
                                    });
                                  },
                                }),
                                carouselEffectEnabled: !0,
                                carouselEffectGap: `20px`,
                                carouselEffectInterval: 1.5,
                                carouselEffectLoop: !0,
                                carouselEffectOverflow: `clip`,
                                carouselEffectSnap: !0,
                                carouselEffectStackDirection: `row`,
                                carouselEffectTransition: {
                                  delay: 0,
                                  duration: 0.3,
                                  ease: [0.44, 0, 0.56, 1],
                                  type: `tween`,
                                },
                                className: `framer-mgfyvz`,
                                children: [
                                  /*#__PURE__*/ s(b, {
                                    breakpoint: O,
                                    overrides: {
                                      QPpL2DTwT: { height: `auto` },
                                      Z4GU1z0GR: { height: `auto` },
                                    },
                                    children: /*#__PURE__*/ s(m, {
                                      width: `90%`,
                                      children: /*#__PURE__*/ o(`div`, {
                                        className: `framer-5ihc9o`,
                                        children: [
                                          /*#__PURE__*/ s(y, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ s(r, {
                                              children: /*#__PURE__*/ s(`p`, {
                                                className: `framer-styles-preset-1byqvob`,
                                                "data-styles-preset": `SJ03qI0x6`,
                                                dir: `auto`,
                                                style: { "--framer-text-color": `rgb(0, 0, 0)` },
                                                children: /*#__PURE__*/ s(`mark`, {
                                                  style: {
                                                    "--framer-text-background-radius": `0px`,
                                                  },
                                                  children: /*#__PURE__*/ s(`strong`, {
                                                    children: `Создание нового вопроса`,
                                                  }),
                                                }),
                                              }),
                                            }),
                                            className: `framer-8u9m0a`,
                                            fonts: [`Inter`, `Inter-Bold`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                          /*#__PURE__*/ s(b, {
                                            breakpoint: O,
                                            overrides: {
                                              NSea9AHFk: {
                                                background: {
                                                  alt: ``,
                                                  fit: `fill`,
                                                  intrinsicHeight: 4035,
                                                  intrinsicWidth: 7238,
                                                  loading: p((g?.y || 0) + 4726.68),
                                                  pixelHeight: 4035,
                                                  pixelWidth: 7238,
                                                  sizes: `calc(min(${g?.width || `100vw`}, 1472px) * 0.9 - 96px)`,
                                                  src: `../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY-08b330.png`,
                                                  srcSet: `../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY-d9e2b6.png 512w,../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY-b307b9.png 1024w,../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY.png 2048w,../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY-42ecfb.png 4096w,../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY-08b330.png 7238w`,
                                                },
                                              },
                                              QPpL2DTwT: {
                                                background: {
                                                  alt: ``,
                                                  fit: `fill`,
                                                  intrinsicHeight: 4035,
                                                  intrinsicWidth: 7238,
                                                  loading: p((g?.y || 0) + 4075.68),
                                                  pixelHeight: 4035,
                                                  pixelWidth: 7238,
                                                  sizes: `calc(min(${g?.width || `100vw`}, 1472px) * 0.9 - 196px)`,
                                                  src: `../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY-08b330.png`,
                                                  srcSet: `../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY-d9e2b6.png 512w,../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY-b307b9.png 1024w,../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY.png 2048w,../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY-42ecfb.png 4096w,../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY-08b330.png 7238w`,
                                                },
                                              },
                                              Z4GU1z0GR: {
                                                background: {
                                                  alt: ``,
                                                  fit: `fill`,
                                                  intrinsicHeight: 4035,
                                                  intrinsicWidth: 7238,
                                                  loading: p((g?.y || 0) + 4113.68),
                                                  pixelHeight: 4035,
                                                  pixelWidth: 7238,
                                                  sizes: `calc(min(${g?.width || `100vw`}, 1472px) * 0.9 - 48px)`,
                                                  src: `../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY-08b330.png`,
                                                  srcSet: `../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY-d9e2b6.png 512w,../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY-b307b9.png 1024w,../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY.png 2048w,../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY-42ecfb.png 4096w,../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY-08b330.png 7238w`,
                                                },
                                              },
                                            },
                                            children: /*#__PURE__*/ s(h, {
                                              background: {
                                                alt: ``,
                                                fit: `fill`,
                                                intrinsicHeight: 4035,
                                                intrinsicWidth: 7238,
                                                loading: p((g?.y || 0) + 4209.68),
                                                pixelHeight: 4035,
                                                pixelWidth: 7238,
                                                sizes: `calc(min(${g?.width || `100vw`}, 1472px) * 0.9 - 196px)`,
                                                src: `../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY-08b330.png`,
                                                srcSet: `../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY-d9e2b6.png 512w,../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY-b307b9.png 1024w,../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY.png 2048w,../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY-42ecfb.png 4096w,../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY-08b330.png 7238w`,
                                              },
                                              className: `framer-1j0h7po`,
                                              "data-framer-name": `Image`,
                                              draggable: `false`,
                                              fitImageDimension: `height`,
                                            }),
                                          }),
                                        ],
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ s(m, {
                                    height: `auto`,
                                    width: `90%`,
                                    children: /*#__PURE__*/ o(`div`, {
                                      className: `framer-4whomp`,
                                      children: [
                                        /*#__PURE__*/ s(y, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ s(r, {
                                            children: /*#__PURE__*/ s(`p`, {
                                              className: `framer-styles-preset-1byqvob`,
                                              "data-styles-preset": `SJ03qI0x6`,
                                              dir: `auto`,
                                              style: { "--framer-text-color": `rgb(20, 20, 20)` },
                                              children: /*#__PURE__*/ s(`strong`, {
                                                children: `Главная страница — список форм, к которым у пользователя есть доступ`,
                                              }),
                                            }),
                                          }),
                                          className: `framer-3pahj4`,
                                          fonts: [`Inter`, `Inter-Bold`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ s(b, {
                                          breakpoint: O,
                                          overrides: {
                                            NSea9AHFk: {
                                              background: {
                                                alt: ``,
                                                fit: `fill`,
                                                intrinsicHeight: 3262,
                                                intrinsicWidth: 7066,
                                                loading: p((g?.y || 0) + 4726.68),
                                                pixelHeight: 3262,
                                                pixelWidth: 7066,
                                                sizes: `calc(min(${g?.width || `100vw`}, 1472px) * 0.9 - 96px)`,
                                                src: `../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY-036b2e.png`,
                                                srcSet: `../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY-db3f4e.png 512w,../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY-72f2f0.png 1024w,../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY.png 2048w,../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY-932f6a.png 4096w,../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY-036b2e.png 7066w`,
                                              },
                                            },
                                            QPpL2DTwT: {
                                              background: {
                                                alt: ``,
                                                fit: `fill`,
                                                intrinsicHeight: 3262,
                                                intrinsicWidth: 7066,
                                                loading: p((g?.y || 0) + 4075.68),
                                                pixelHeight: 3262,
                                                pixelWidth: 7066,
                                                sizes: `calc(min(${g?.width || `100vw`}, 1472px) * 0.9 - 196px)`,
                                                src: `../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY-036b2e.png`,
                                                srcSet: `../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY-db3f4e.png 512w,../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY-72f2f0.png 1024w,../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY.png 2048w,../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY-932f6a.png 4096w,../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY-036b2e.png 7066w`,
                                              },
                                            },
                                            Z4GU1z0GR: {
                                              background: {
                                                alt: ``,
                                                fit: `fill`,
                                                intrinsicHeight: 3262,
                                                intrinsicWidth: 7066,
                                                loading: p((g?.y || 0) + 4113.68),
                                                pixelHeight: 3262,
                                                pixelWidth: 7066,
                                                sizes: `calc(min(${g?.width || `100vw`}, 1472px) * 0.9 - 48px)`,
                                                src: `../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY-036b2e.png`,
                                                srcSet: `../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY-db3f4e.png 512w,../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY-72f2f0.png 1024w,../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY.png 2048w,../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY-932f6a.png 4096w,../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY-036b2e.png 7066w`,
                                              },
                                            },
                                          },
                                          children: /*#__PURE__*/ s(h, {
                                            background: {
                                              alt: ``,
                                              fit: `fill`,
                                              intrinsicHeight: 3262,
                                              intrinsicWidth: 7066,
                                              loading: p((g?.y || 0) + 4209.68),
                                              pixelHeight: 3262,
                                              pixelWidth: 7066,
                                              sizes: `calc(min(${g?.width || `100vw`}, 1472px) * 0.9 - 196px)`,
                                              src: `../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY-036b2e.png`,
                                              srcSet: `../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY-db3f4e.png 512w,../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY-72f2f0.png 1024w,../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY.png 2048w,../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY-932f6a.png 4096w,../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY-036b2e.png 7066w`,
                                            },
                                            className: `framer-1u9eony`,
                                            "data-framer-name": `Image`,
                                            draggable: `false`,
                                            fitImageDimension: `height`,
                                          }),
                                        }),
                                      ],
                                    }),
                                  }),
                                  /*#__PURE__*/ s(m, {
                                    height: `auto`,
                                    width: `90%`,
                                    children: /*#__PURE__*/ o(`div`, {
                                      className: `framer-nxfgov`,
                                      children: [
                                        /*#__PURE__*/ s(y, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ s(r, {
                                            children: /*#__PURE__*/ s(`p`, {
                                              className: `framer-styles-preset-1byqvob`,
                                              "data-styles-preset": `SJ03qI0x6`,
                                              dir: `auto`,
                                              style: { "--framer-text-color": `rgb(20, 20, 20)` },
                                              children: /*#__PURE__*/ s(`strong`, {
                                                children: `Создание новой формы`,
                                              }),
                                            }),
                                          }),
                                          className: `framer-1ti23oz`,
                                          fonts: [`Inter`, `Inter-Bold`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ s(b, {
                                          breakpoint: O,
                                          overrides: {
                                            NSea9AHFk: {
                                              background: {
                                                alt: ``,
                                                fit: `fill`,
                                                intrinsicHeight: 1762,
                                                intrinsicWidth: 3894,
                                                loading: p((g?.y || 0) + 4726.68),
                                                pixelHeight: 1762,
                                                pixelWidth: 3894,
                                                sizes: `calc(min(${g?.width || `100vw`}, 1472px) * 0.9 - 96px)`,
                                                src: `../../assets/images/5QfKs2EPscoh47P1luV9oxS3Q.png`,
                                                srcSet: `../../assets/images/5QfKs2EPscoh47P1luV9oxS3Q-36d65d.png 512w,../../assets/images/5QfKs2EPscoh47P1luV9oxS3Q-785e5d.png 1024w,../../assets/images/5QfKs2EPscoh47P1luV9oxS3Q-386104.png 2048w,../../assets/images/5QfKs2EPscoh47P1luV9oxS3Q.png 3894w`,
                                              },
                                            },
                                            QPpL2DTwT: {
                                              background: {
                                                alt: ``,
                                                fit: `fill`,
                                                intrinsicHeight: 1762,
                                                intrinsicWidth: 3894,
                                                loading: p((g?.y || 0) + 4075.68),
                                                pixelHeight: 1762,
                                                pixelWidth: 3894,
                                                sizes: `calc(min(${g?.width || `100vw`}, 1472px) * 0.9 - 124px)`,
                                                src: `../../assets/images/5QfKs2EPscoh47P1luV9oxS3Q.png`,
                                                srcSet: `../../assets/images/5QfKs2EPscoh47P1luV9oxS3Q-36d65d.png 512w,../../assets/images/5QfKs2EPscoh47P1luV9oxS3Q-785e5d.png 1024w,../../assets/images/5QfKs2EPscoh47P1luV9oxS3Q-386104.png 2048w,../../assets/images/5QfKs2EPscoh47P1luV9oxS3Q.png 3894w`,
                                              },
                                            },
                                            Z4GU1z0GR: {
                                              background: {
                                                alt: ``,
                                                fit: `fill`,
                                                intrinsicHeight: 1762,
                                                intrinsicWidth: 3894,
                                                loading: p((g?.y || 0) + 4113.68),
                                                pixelHeight: 1762,
                                                pixelWidth: 3894,
                                                sizes: `calc(min(${g?.width || `100vw`}, 1472px) * 0.9 - 48px)`,
                                                src: `../../assets/images/5QfKs2EPscoh47P1luV9oxS3Q.png`,
                                                srcSet: `../../assets/images/5QfKs2EPscoh47P1luV9oxS3Q-36d65d.png 512w,../../assets/images/5QfKs2EPscoh47P1luV9oxS3Q-785e5d.png 1024w,../../assets/images/5QfKs2EPscoh47P1luV9oxS3Q-386104.png 2048w,../../assets/images/5QfKs2EPscoh47P1luV9oxS3Q.png 3894w`,
                                              },
                                            },
                                          },
                                          children: /*#__PURE__*/ s(h, {
                                            background: {
                                              alt: ``,
                                              fit: `fill`,
                                              intrinsicHeight: 1762,
                                              intrinsicWidth: 3894,
                                              loading: p((g?.y || 0) + 4209.68),
                                              pixelHeight: 1762,
                                              pixelWidth: 3894,
                                              sizes: `calc(min(${g?.width || `100vw`}, 1472px) * 0.9 - 196px)`,
                                              src: `../../assets/images/5QfKs2EPscoh47P1luV9oxS3Q.png`,
                                              srcSet: `../../assets/images/5QfKs2EPscoh47P1luV9oxS3Q-36d65d.png 512w,../../assets/images/5QfKs2EPscoh47P1luV9oxS3Q-785e5d.png 1024w,../../assets/images/5QfKs2EPscoh47P1luV9oxS3Q-386104.png 2048w,../../assets/images/5QfKs2EPscoh47P1luV9oxS3Q.png 3894w`,
                                            },
                                            className: `framer-1jlnm9z`,
                                            "data-framer-name": `Image`,
                                            draggable: `false`,
                                            fitImageDimension: `height`,
                                          }),
                                        }),
                                      ],
                                    }),
                                  }),
                                  /*#__PURE__*/ s(b, {
                                    breakpoint: O,
                                    overrides: {
                                      NSea9AHFk: { height: void 0 },
                                      QPpL2DTwT: { height: void 0 },
                                    },
                                    children: /*#__PURE__*/ s(m, {
                                      height: `auto`,
                                      width: `90%`,
                                      children: /*#__PURE__*/ o(`div`, {
                                        className: `framer-r6255s`,
                                        children: [
                                          /*#__PURE__*/ s(y, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ s(r, {
                                              children: /*#__PURE__*/ s(`p`, {
                                                className: `framer-styles-preset-1byqvob`,
                                                "data-styles-preset": `SJ03qI0x6`,
                                                dir: `auto`,
                                                style: { "--framer-text-color": `rgb(20, 20, 20)` },
                                                children: /*#__PURE__*/ s(`strong`, {
                                                  children: `Сопоставление полей, которые не были определены ИИ или требуют корректировки`,
                                                }),
                                              }),
                                            }),
                                            className: `framer-1gt36mi`,
                                            fonts: [`Inter`, `Inter-Bold`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                          /*#__PURE__*/ s(b, {
                                            breakpoint: O,
                                            overrides: {
                                              NSea9AHFk: {
                                                background: {
                                                  alt: ``,
                                                  fit: `fill`,
                                                  intrinsicHeight: 3654,
                                                  intrinsicWidth: 9365,
                                                  loading: p((g?.y || 0) + 4726.68),
                                                  pixelHeight: 3654,
                                                  pixelWidth: 9365,
                                                  sizes: `calc(min(${g?.width || `100vw`}, 1472px) * 0.9 - 96px)`,
                                                  src: `../../assets/images/nZoS7hMfRbKj0vSGY8gKCUhe3Jw.png`,
                                                  srcSet: `../../assets/images/nZoS7hMfRbKj0vSGY8gKCUhe3Jw-c5ba0b.png 512w,../../assets/images/nZoS7hMfRbKj0vSGY8gKCUhe3Jw-dca601.png 1024w,../../assets/images/nZoS7hMfRbKj0vSGY8gKCUhe3Jw-976fea.png 2048w,../../assets/images/nZoS7hMfRbKj0vSGY8gKCUhe3Jw-819494.png 4096w,../../assets/images/nZoS7hMfRbKj0vSGY8gKCUhe3Jw.png 9365w`,
                                                },
                                              },
                                              QPpL2DTwT: {
                                                background: {
                                                  alt: ``,
                                                  fit: `fill`,
                                                  intrinsicHeight: 3654,
                                                  intrinsicWidth: 9365,
                                                  loading: p((g?.y || 0) + 4075.68),
                                                  pixelHeight: 3654,
                                                  pixelWidth: 9365,
                                                  sizes: `calc(min(${g?.width || `100vw`}, 1472px) * 0.9 - 124px)`,
                                                  src: `../../assets/images/nZoS7hMfRbKj0vSGY8gKCUhe3Jw.png`,
                                                  srcSet: `../../assets/images/nZoS7hMfRbKj0vSGY8gKCUhe3Jw-c5ba0b.png 512w,../../assets/images/nZoS7hMfRbKj0vSGY8gKCUhe3Jw-dca601.png 1024w,../../assets/images/nZoS7hMfRbKj0vSGY8gKCUhe3Jw-976fea.png 2048w,../../assets/images/nZoS7hMfRbKj0vSGY8gKCUhe3Jw-819494.png 4096w,../../assets/images/nZoS7hMfRbKj0vSGY8gKCUhe3Jw.png 9365w`,
                                                },
                                              },
                                              Z4GU1z0GR: {
                                                background: {
                                                  alt: ``,
                                                  fit: `fill`,
                                                  intrinsicHeight: 3654,
                                                  intrinsicWidth: 9365,
                                                  loading: p((g?.y || 0) + 4113.68),
                                                  pixelHeight: 3654,
                                                  pixelWidth: 9365,
                                                  sizes: `calc(min(${g?.width || `100vw`}, 1472px) * 0.9 - 48px)`,
                                                  src: `../../assets/images/nZoS7hMfRbKj0vSGY8gKCUhe3Jw.png`,
                                                  srcSet: `../../assets/images/nZoS7hMfRbKj0vSGY8gKCUhe3Jw-c5ba0b.png 512w,../../assets/images/nZoS7hMfRbKj0vSGY8gKCUhe3Jw-dca601.png 1024w,../../assets/images/nZoS7hMfRbKj0vSGY8gKCUhe3Jw-976fea.png 2048w,../../assets/images/nZoS7hMfRbKj0vSGY8gKCUhe3Jw-819494.png 4096w,../../assets/images/nZoS7hMfRbKj0vSGY8gKCUhe3Jw.png 9365w`,
                                                },
                                              },
                                            },
                                            children: /*#__PURE__*/ s(h, {
                                              background: {
                                                alt: ``,
                                                fit: `fill`,
                                                intrinsicHeight: 3654,
                                                intrinsicWidth: 9365,
                                                loading: p((g?.y || 0) + 4209.68),
                                                pixelHeight: 3654,
                                                pixelWidth: 9365,
                                                sizes: `calc(min(${g?.width || `100vw`}, 1472px) * 0.9 - 196px)`,
                                                src: `../../assets/images/nZoS7hMfRbKj0vSGY8gKCUhe3Jw.png`,
                                                srcSet: `../../assets/images/nZoS7hMfRbKj0vSGY8gKCUhe3Jw-c5ba0b.png 512w,../../assets/images/nZoS7hMfRbKj0vSGY8gKCUhe3Jw-dca601.png 1024w,../../assets/images/nZoS7hMfRbKj0vSGY8gKCUhe3Jw-976fea.png 2048w,../../assets/images/nZoS7hMfRbKj0vSGY8gKCUhe3Jw-819494.png 4096w,../../assets/images/nZoS7hMfRbKj0vSGY8gKCUhe3Jw.png 9365w`,
                                              },
                                              className: `framer-k6fnm2`,
                                              "data-framer-name": `Image`,
                                              draggable: `false`,
                                              fitImageDimension: `height`,
                                            }),
                                          }),
                                        ],
                                      }),
                                    }),
                                  }),
                                ],
                              }),
                            }),
                          }),
                          /*#__PURE__*/ o(`div`, {
                            className: `framer-1udjrx1`,
                            "data-border": !0,
                            "data-framer-name": `Research section header`,
                            children: [
                              /*#__PURE__*/ s(y, {
                                __fromCanvasComponent: !0,
                                children: /*#__PURE__*/ s(r, {
                                  children: /*#__PURE__*/ s(`h2`, {
                                    className: `framer-styles-preset-ergzw6`,
                                    "data-styles-preset": `nqXGltZbU`,
                                    dir: `auto`,
                                    children: /*#__PURE__*/ s(`strong`, { children: `Решение` }),
                                  }),
                                }),
                                className: `framer-sov8p9`,
                                fonts: [`Inter`, `Inter-Bold`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                              /*#__PURE__*/ s(b, {
                                breakpoint: O,
                                overrides: {
                                  QPpL2DTwT: {
                                    children: /*#__PURE__*/ s(r, {
                                      children: /*#__PURE__*/ s(`p`, {
                                        className: `framer-styles-preset-1byqvob`,
                                        "data-styles-preset": `SJ03qI0x6`,
                                        dir: `auto`,
                                        children: `Автоматизировать процесс преобразования медицинских PDF-документов в цифровые формы и создать единый механизм работы с данными, позволяющий пользователям вводить информацию один раз для заполнения множества документов.`,
                                      }),
                                    }),
                                    fonts: [`Inter`],
                                  },
                                },
                                children: /*#__PURE__*/ s(y, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ s(r, {
                                    children: /*#__PURE__*/ o(`p`, {
                                      className: `framer-styles-preset-1byqvob`,
                                      "data-styles-preset": `SJ03qI0x6`,
                                      dir: `auto`,
                                      children: [
                                        /*#__PURE__*/ s(`strong`, {
                                          children: `Интерактивный прототип AI-плагина.`,
                                        }),
                                        ` Демонстрирует полный процесс создания цифровой формы: от загрузки и автоматического анализа PDF-документа с помощью ИИ до проверки, корректировки и тестирования формы перед её активацией.`,
                                      ],
                                    }),
                                  }),
                                  className: `framer-19xgecg`,
                                  fonts: [`Inter`, `Inter-Bold`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              }),
                            ],
                          }),
                          /*#__PURE__*/ o(`div`, {
                            className: `framer-1sl7scv`,
                            children: [
                              /*#__PURE__*/ s(y, {
                                __fromCanvasComponent: !0,
                                children: /*#__PURE__*/ s(r, {
                                  children: /*#__PURE__*/ s(`h3`, {
                                    className: `framer-styles-preset-10e11rc`,
                                    "data-styles-preset": `nw1McxAOX`,
                                    dir: `auto`,
                                    children: /*#__PURE__*/ s(`strong`, {
                                      children: `Hi-fidelity прототип`,
                                    }),
                                  }),
                                }),
                                className: `framer-1op9s6e`,
                                fonts: [`Inter`, `Inter-Bold`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                              /*#__PURE__*/ s(ae, {
                                children: /*#__PURE__*/ s(le, {
                                  className: `framer-tx3o3g-container`,
                                  isAuthoredByUser: !0,
                                  isModuleExternal: !0,
                                  nodeId: `FzNuMpkKO`,
                                  scopeId: `ZZVh6lBF_`,
                                  children: /*#__PURE__*/ s(R, {
                                    backgroundColor: `rgba(0, 0, 0, 0)`,
                                    borderRadius: 8,
                                    bottomLeftRadius: 8,
                                    bottomRightRadius: 8,
                                    controls: !0,
                                    height: `100%`,
                                    id: `FzNuMpkKO`,
                                    isMixedBorderRadius: !1,
                                    layoutId: `FzNuMpkKO`,
                                    loop: !1,
                                    muted: !0,
                                    objectFit: `scale-down`,
                                    playing: !1,
                                    posterEnabled: !1,
                                    srcFile: `../../assets/misc/zan6zovDacrXwXtQIBrlo9ujcI4.mp4`,
                                    srcType: `Upload`,
                                    srcUrl: `https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4`,
                                    startTime: 0,
                                    style: { width: `100%` },
                                    topLeftRadius: 8,
                                    topRightRadius: 8,
                                    volume: 25,
                                    width: `100%`,
                                  }),
                                }),
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
                /*#__PURE__*/ s(`div`, { id: `overlay` }),
              ],
            }),
          })
        );
      })),
      (ze = [
        `.framer-UUQYz.framer-9uhszv, .framer-UUQYz .framer-9uhszv { display: block; }`,
        `.framer-UUQYz.framer-1dhwzcq { align-content: center; align-items: center; background-color: #fdfbf8; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 4958px; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 1440px; }`,
        `.framer-UUQYz .framer-17x3ob0 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 64px; height: min-content; justify-content: center; max-width: 1472px; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-UUQYz .framer-1gg52u2 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-UUQYz .framer-1eiqtdq { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-UUQYz .framer-1y4gshm, .framer-UUQYz .framer-1kd5wi7, .framer-UUQYz .framer-1cp82rx, .framer-UUQYz .framer-t7m4zk, .framer-UUQYz .framer-g9qa4v, .framer-UUQYz .framer-1xij0ij, .framer-UUQYz .framer-1nyq5f7, .framer-UUQYz .framer-z6wmd9, .framer-UUQYz .framer-5mp2il, .framer-UUQYz .framer-zrfbw1, .framer-UUQYz .framer-3opxhs, .framer-UUQYz .framer-1y6bf32, .framer-UUQYz .framer-msrkxw, .framer-UUQYz .framer-1gh1lge, .framer-UUQYz .framer-1i6vmv7, .framer-UUQYz .framer-3fkuq1, .framer-UUQYz .framer-z317bl, .framer-UUQYz .framer-8u9m0a, .framer-UUQYz .framer-3pahj4, .framer-UUQYz .framer-1ti23oz, .framer-UUQYz .framer-1gt36mi, .framer-UUQYz .framer-sov8p9, .framer-UUQYz .framer-19xgecg { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-UUQYz .framer-gq0xbw, .framer-UUQYz .framer-1uy5x1x, .framer-UUQYz .framer-1sl7scv { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-UUQYz .framer-f4csk7 { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre-wrap; width: 887px; word-break: break-word; word-wrap: break-word; }`,
        `.framer-UUQYz .framer-47he9x, .framer-UUQYz .framer-mgfyvz { align-content: flex-start; align-items: flex-start; border-bottom-left-radius: 20px; border-bottom-right-radius: 20px; border-top-left-radius: 20px; border-top-right-radius: 20px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-UUQYz .framer-1ml599k { align-content: center; align-items: center; background-color: #ffffff; border-bottom-left-radius: 99px; border-bottom-right-radius: 99px; border-top-left-radius: 99px; border-top-right-radius: 99px; bottom: 365px; box-shadow: 0.3010936508871964px 0.6021873017743928px 0.6732658709773609px -1.25px rgba(0, 0, 0, 0.18), 1.1442666516217286px 2.288533303243457px 2.558658017412254px -2.5px rgba(0, 0, 0, 0.16), 5px 10px 11.180339887498945px -3.75px rgba(0, 0, 0, 0.06); cursor: pointer; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: center; padding: 8px; position: absolute; right: 4px; width: min-content; }`,
        `.framer-UUQYz .framer-1nn9e4, .framer-UUQYz .framer-1ix252i { --1335ju: 2; --18mrqx2: #000000; --3it368: 1; flex: none; height: auto; position: relative; width: 24px; }`,
        `.framer-UUQYz .framer-1se7i9c { align-content: center; align-items: center; background-color: #ffffff; border-bottom-left-radius: 99px; border-bottom-right-radius: 99px; border-top-left-radius: 99px; border-top-right-radius: 99px; bottom: 363px; box-shadow: 0.3010936508871964px 0.6021873017743928px 0.6732658709773609px -1.25px rgba(0, 0, 0, 0.18), 1.1442666516217286px 2.288533303243457px 2.558658017412254px -2.5px rgba(0, 0, 0, 0.16), 5px 10px 11.180339887498945px -3.75px rgba(0, 0, 0, 0.06); cursor: pointer; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: center; left: 4px; padding: 10px; position: absolute; width: min-content; }`,
        `.framer-UUQYz .framer-1vt4hpv, .framer-UUQYz .framer-1tq9ndc { --1335ju: 2; --18mrqx2: #000000; --3it368: 1; aspect-ratio: 1 / 1; flex: none; height: auto; position: relative; width: 24px; }`,
        `.framer-UUQYz .framer-1xkqdko, .framer-UUQYz .framer-1pvpkj9, .framer-UUQYz .framer-crfiqx, .framer-UUQYz .framer-14gwckp, .framer-UUQYz .framer-4whomp, .framer-UUQYz .framer-nxfgov, .framer-UUQYz .framer-r6255s { align-content: center; align-items: center; align-self: stretch; background: linear-gradient(180deg, #f5eee3 0%, rgb(245, 228, 201) 100%); border-bottom-left-radius: 20px; border-bottom-right-radius: 20px; border-top-left-radius: 20px; border-top-right-radius: 20px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: 100%; justify-content: flex-start; padding: 48px 98px 48px 98px; position: relative; width: 100%; }`,
        `.framer-UUQYz .framer-n9544i { box-shadow: 0.3010936508871964px 0.6021873017743928px 0.6732658709773609px -1.25px rgba(0, 0, 0, 0.18), 1.1442666516217286px 2.288533303243457px 2.558658017412254px -2.5px rgba(0, 0, 0, 0.16), 5px 10px 11.180339887498945px -3.75px rgba(0, 0, 0, 0.06); flex: none; height: auto; position: relative; width: 100%; }`,
        `.framer-UUQYz .framer-ylwf9f, .framer-UUQYz .framer-obkad9 { box-shadow: 0.3010936508871964px 0.6021873017743928px 0.6732658709773609px -1.25px rgba(0, 0, 0, 0.18), 1.1442666516217286px 2.288533303243457px 2.558658017412254px -2.5px rgba(0, 0, 0, 0.16), 5px 10px 11.180339887498945px -3.75px rgba(0, 0, 0, 0.06); flex: none; height: auto; max-height: 100vh; position: relative; width: 100%; }`,
        `.framer-UUQYz .framer-1ki05vl { align-content: flex-end; align-items: flex-end; border-bottom-left-radius: 4px; border-bottom-right-radius: 4px; border-top-left-radius: 4px; border-top-right-radius: 4px; box-shadow: 0.3010936508871964px 0.6021873017743928px 0.6732658709773609px -1.25px rgba(0, 0, 0, 0.18), 1.1442666516217286px 2.288533303243457px 2.558658017412254px -2.5px rgba(0, 0, 0, 0.16), 5px 10px 11.180339887498945px -3.75px rgba(0, 0, 0, 0.06); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: auto; justify-content: flex-end; max-height: 100vh; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-UUQYz .framer-1kaet6k, .framer-UUQYz .framer-1kh9j93, .framer-UUQYz .framer-9sy7i, .framer-UUQYz .framer-xx2z8t { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-UUQYz .framer-4ffncl { flex: none; height: 36px; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 100%; }`,
        `.framer-UUQYz .framer-1odcnrd { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; left: 50%; position: absolute; top: 50%; transform: translate(-50%, -50%); white-space: pre-wrap; width: 1312px; word-break: break-word; word-wrap: break-word; }`,
        `.framer-UUQYz .framer-ofglc4 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,
        `.framer-UUQYz .framer-y2gxsl { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-UUQYz .framer-1j9akhs { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-UUQYz .framer-1qm3ryh, .framer-UUQYz .framer-1udjrx1 { --border-bottom-width: 0px; --border-color: #331a00; --border-left-width: 0px; --border-right-width: 0px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; overflow: visible; padding: 64px 0px 8px 0px; position: relative; width: 100%; }`,
        `.framer-UUQYz .framer-rruidf { align-content: center; align-items: center; background-color: #ffffff; border-bottom-left-radius: 99px; border-bottom-right-radius: 99px; border-top-left-radius: 99px; border-top-right-radius: 99px; bottom: 321px; box-shadow: 0.3010936508871964px 0.6021873017743928px 0.6732658709773609px -1.25px rgba(0, 0, 0, 0.18), 1.1442666516217286px 2.288533303243457px 2.558658017412254px -2.5px rgba(0, 0, 0, 0.16), 5px 10px 11.180339887498945px -3.75px rgba(0, 0, 0, 0.06); cursor: pointer; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: center; padding: 8px; position: absolute; right: 4px; width: min-content; }`,
        `.framer-UUQYz .framer-1rxy67a { align-content: center; align-items: center; background-color: #ffffff; border-bottom-left-radius: 99px; border-bottom-right-radius: 99px; border-top-left-radius: 99px; border-top-right-radius: 99px; bottom: 319px; box-shadow: 0.3010936508871964px 0.6021873017743928px 0.6732658709773609px -1.25px rgba(0, 0, 0, 0.18), 1.1442666516217286px 2.288533303243457px 2.558658017412254px -2.5px rgba(0, 0, 0, 0.16), 5px 10px 11.180339887498945px -3.75px rgba(0, 0, 0, 0.06); cursor: pointer; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: center; left: 4px; padding: 10px; position: absolute; width: min-content; }`,
        `.framer-UUQYz .framer-5ihc9o { align-content: center; align-items: center; background: linear-gradient(180deg, #f5eee3 0%, rgb(245, 228, 201) 100%); border-bottom-left-radius: 20px; border-bottom-right-radius: 20px; border-top-left-radius: 20px; border-top-right-radius: 20px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; padding: 48px 98px 48px 98px; position: relative; width: 100%; }`,
        `.framer-UUQYz .framer-1j0h7po, .framer-UUQYz .framer-1u9eony, .framer-UUQYz .framer-1jlnm9z, .framer-UUQYz .framer-k6fnm2 { border-bottom-left-radius: 8px; border-bottom-right-radius: 8px; border-top-left-radius: 8px; border-top-right-radius: 8px; flex: none; height: auto; overflow: visible; position: relative; width: 100%; }`,
        `.framer-UUQYz .framer-1op9s6e { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; z-index: 0; }`,
        `.framer-UUQYz .framer-tx3o3g-container { flex: none; height: auto; position: relative; width: 100%; }`,
        ...F,
        ...Ee,
        ...D,
        ...ve,
        ...xe,
        ...P,
        ...Ae,
        `.framer-UUQYz[data-border="true"]::after, .framer-UUQYz [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        `@media (min-width: 1240px) and (max-width: 1439.98px) { .framer-UUQYz.framer-1dhwzcq { height: 1600px; width: 1240px; } .framer-UUQYz .framer-1gg52u2 { gap: 16px; justify-content: flex-start; } .framer-UUQYz .framer-crfiqx, .framer-UUQYz .framer-nxfgov { padding: 48px 62px 48px 62px; } .framer-UUQYz .framer-1ki05vl { box-shadow: 0.3010936508871964px 0.6021873017743928px 0.6732658709773609px -1.25px rgba(232, 241, 255, 0.72), 1.1442666516217286px 2.288533303243457px 2.558658017412254px -2.5px rgba(232, 241, 255, 0.64), 5px 10px 11.180339887498945px -3.75px rgba(232, 241, 255, 0.25); } .framer-UUQYz .framer-14gwckp, .framer-UUQYz .framer-r6255s { align-self: unset; height: min-content; padding: 48px 62px 48px 62px; } .framer-UUQYz .framer-1kaet6k, .framer-UUQYz .framer-ofglc4, .framer-UUQYz .framer-9sy7i, .framer-UUQYz .framer-xx2z8t { gap: 8px; } .framer-UUQYz .framer-1qm3ryh, .framer-UUQYz .framer-1udjrx1 { padding: 24px 0px 8px 0px; } .framer-UUQYz .framer-rruidf { bottom: 271px; } .framer-UUQYz .framer-1rxy67a { bottom: 269px; } .framer-UUQYz .framer-5ihc9o { align-self: stretch; height: 100%; }}`,
        `@media (min-width: 810px) and (max-width: 1239.98px) { .framer-UUQYz.framer-1dhwzcq { height: 1600px; width: 810px; } .framer-UUQYz .framer-17x3ob0 { order: 1; } .framer-UUQYz .framer-47he9x, .framer-UUQYz .framer-1kaet6k, .framer-UUQYz .framer-ofglc4, .framer-UUQYz .framer-9sy7i, .framer-UUQYz .framer-xx2z8t, .framer-UUQYz .framer-mgfyvz { gap: 8px; } .framer-UUQYz .framer-1ml599k { bottom: 259px; } .framer-UUQYz .framer-1se7i9c { bottom: 257px; } .framer-UUQYz .framer-1xkqdko, .framer-UUQYz .framer-1pvpkj9, .framer-UUQYz .framer-crfiqx, .framer-UUQYz .framer-5ihc9o, .framer-UUQYz .framer-4whomp, .framer-UUQYz .framer-nxfgov { padding: 48px; } .framer-UUQYz .framer-14gwckp, .framer-UUQYz .framer-r6255s { align-self: unset; height: min-content; padding: 48px; } .framer-UUQYz .framer-1qm3ryh, .framer-UUQYz .framer-1udjrx1 { padding: 48px 0px 8px 0px; } .framer-UUQYz .framer-rruidf { bottom: 198px; } .framer-UUQYz .framer-1rxy67a { bottom: 196px; }}`,
        `@media (max-width: 809.98px) { .framer-UUQYz.framer-1dhwzcq { height: 1600px; width: 390px; } .framer-UUQYz .framer-17x3ob0 { order: 1; } .framer-UUQYz .framer-1eiqtdq { white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; } .framer-UUQYz .framer-gq0xbw, .framer-UUQYz .framer-1kaet6k, .framer-UUQYz .framer-9sy7i, .framer-UUQYz .framer-xx2z8t, .framer-UUQYz .framer-1uy5x1x { gap: 8px; } .framer-UUQYz .framer-47he9x, .framer-UUQYz .framer-mgfyvz { gap: 4px; } .framer-UUQYz .framer-1ml599k, .framer-UUQYz .framer-1se7i9c { bottom: 175px; padding: 4px; } .framer-UUQYz .framer-1xkqdko, .framer-UUQYz .framer-1pvpkj9, .framer-UUQYz .framer-crfiqx, .framer-UUQYz .framer-14gwckp, .framer-UUQYz .framer-4whomp, .framer-UUQYz .framer-nxfgov, .framer-UUQYz .framer-r6255s { padding: 24px; } .framer-UUQYz .framer-1qm3ryh, .framer-UUQYz .framer-1udjrx1 { gap: 8px; padding: 24px 0px 8px 0px; } .framer-UUQYz .framer-rruidf, .framer-UUQYz .framer-1rxy67a { bottom: 107px; padding: 4px; } .framer-UUQYz .framer-5ihc9o { align-self: stretch; height: 100%; padding: 24px; }}`,
      ]),
      (Q = ie(Re, ze, `framer-UUQYz`)),
      (Q.displayName = `Page`),
      (Q.defaultProps = { height: 4957, width: 1440 }),
      S(
        Q,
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
              {
                cssFamilyName: `Opening Hours Sans`,
                source: `builtIn`,
                style: `normal`,
                uiFamilyName: `Opening Hours Sans`,
                url: `../../assets/fonts/cRqYdMfI2ReRe9YpkZxDs3FRvhA.woff2`,
                weight: `400`,
              },
            ],
          },
          ...V,
          ...H,
          ...W,
          ...v(I),
          ...v(De),
          ...v(O),
          ...v(L),
          ...v(k),
          ...v(M),
          ...v(je),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (Be = {
        exports: {
          default: {
            type: `reactComponent`,
            name: `FramerZZVh6lBF_`,
            slots: [],
            annotations: {
              framerColorSyntax: `true`,
              framerResponsiveScreen: `true`,
              framerDisplayContentsDiv: `false`,
              framerAcceptsLayoutTemplate: `true`,
              framerContractVersion: `1`,
              framerIntrinsicWidth: `1440`,
              framerImmutableVariables: `true`,
              framerComponentViewportWidth: `true`,
              framerResolvesOwnDefaults: `true`,
              framerAutoSizeImages: `true`,
              framerScrollSections: `{"QIxgoHa8f":{"pattern":":QIxgoHa8f","name":"основные-макеты"}}`,
              framerIntrinsicHeight: `4957`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","fixed"]},"QPpL2DTwT":{"layout":["fixed","fixed"]},"NSea9AHFk":{"layout":["fixed","fixed"]},"Z4GU1z0GR":{"layout":["fixed","fixed"]}}}`,
              framerLayoutTemplateFlowEffect: `true`,
            },
          },
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
$();
export { Be as __FramerMetadata__, Q as default, K as queryParamNames };
//# sourceMappingURL=seYkGZs5ZdWk9W5t4ttVY6w7x3UIU4YyWyDnAe5x87k.sJNB2sCP.mjs.map
