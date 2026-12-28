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
  s as te,
  w as l,
} from "./react.8GfpvW2z.mjs";
import {
  $ as ne,
  A as u,
  L as d,
  M as f,
  Q as re,
  Z as ie,
  _ as p,
  at as ae,
  c as m,
  dt as oe,
  gt as h,
  it as g,
  j as _,
  m as v,
  n as y,
  nt as se,
  o as b,
  ot as ce,
  p as x,
  r as S,
  st as le,
  t as C,
  tt as ue,
  u as de,
  v as w,
  x as T,
} from "./framer.CgeXDXIF.mjs";
import { T as E, i as fe, o as pe, t as D } from "./motion.DPgTyaSM.mjs";
import { i as O, n as k, r as A, t as me } from "./HjTx2_1Fe.CxvDGGVX.mjs";
import {
  a as he,
  c as j,
  d as ge,
  f as M,
  g as N,
  h as P,
  i as F,
  l as _e,
  m as I,
  n as L,
  o as R,
  p as ve,
  r as ye,
  s as z,
  t as be,
  u as B,
} from "./VZVtNjtEg.DbmXq4Bq.mjs";
import { n as xe, t as V } from "./Video.Ce8zbiv9.mjs";
import { i as Se, n as Ce, r as we, t as Te } from "./HftgEsO0a.WH2ACQnc.mjs";
import { i as Ee, n as De, r as H, t as U } from "./Ln7UnDpm7.DvGHeBRt.mjs";
import { i as Oe, n as ke, r as Ae, t as je } from "./yWyFH0CN3.DXmlPjU6.mjs";
import { n as Me, r as Ne } from "./VxhmcIrmF.DitFBAlp.mjs";
var W, G, K, q, J, Pe, Fe, Ie, Le, Y, X, Re, ze, Z, Be, Q, Ve;
function $() {
  return ($ = e(() => {
    (te(),
      d(),
      D(),
      l(),
      Ee(),
      xe(),
      De(),
      Se(),
      O(),
      N(),
      M(),
      j(),
      F(),
      Oe(),
      Me(),
      (W = u(H)),
      (G = u(U)),
      (K = h(E.div)),
      (q = u(V)),
      (J = {
        b5jePbHom: `(min-width: 1240px) and (max-width: 1439.98px)`,
        CmtVUKUlt: `(min-width: 810px) and (max-width: 1239.98px)`,
        gA2CNKH2S: `(max-width: 809.98px)`,
        R1IZGmwf7: `(min-width: 1440px)`,
      }),
      (Pe = [`snap`]),
      (Fe = `framer-ENhNj`),
      (Ie = {
        b5jePbHom: `framer-v-7l6o4l`,
        CmtVUKUlt: `framer-v-xaqcjd`,
        gA2CNKH2S: `framer-v-mo881i`,
        R1IZGmwf7: `framer-v-iazlq3`,
      }),
      (Le = (e, t, n) => (e && t ? `position` : n)),
      (Y = (e) => (Array.isArray(e) ? e.length > 0 : e != null && e !== ``)),
      (X = { Desktop: `R1IZGmwf7`, Laptop: `b5jePbHom`, Phone: `gA2CNKH2S`, Tablet: `CmtVUKUlt` }),
      (Re = ({ value: e }) =>
        g()
          ? null
          : /*#__PURE__*/ s(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (ze = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: X[r.variant] ?? r.variant ?? `R1IZGmwf7`,
      })),
      (Z = /*#__PURE__*/ c(function (e, c) {
        let te = i(null),
          l = c ?? te;
        n();
        let { activeLocale: u, contentLocale: d, setLocale: oe } = ae(),
          h = ne(),
          [g] = re({ initialValue: !0, parameterName: `snap` }),
          { style: _, className: w, layoutId: D, variant: O, ...k } = ze(e),
          A = ee(() => Ne({}, d), [d]);
        ce(A);
        let [j, ge] = se(O, J, !1),
          M = T(Fe, be, je, he, me, _e, ve, Te),
          N = t(b)?.isLayoutTemplate,
          P = !!t(pe)?.transition?.layout,
          F = Le(N, P),
          I = le(`mN6OChvT2`),
          L = i(null),
          { activeVariantCallback: R, delay: ye } = ie(void 0),
          z = ({ carouselNextPagecarousel_provider_id: e }) =>
            R(async (...t) => {
              if (e && (await e(...t)) === !1) return !1;
            }),
          B = ({ carouselPreviousPagecarousel_provider_id: e }) =>
            R(async (...t) => {
              if (e && (await e(...t)) === !1) return !1;
            });
        return (
          ue({}),
          /*#__PURE__*/ s(b.Provider, {
            value: {
              activeVariantId: j,
              humanReadableVariantMap: X,
              primaryVariantId: `R1IZGmwf7`,
              variantClassNames: Ie,
            },
            children: /*#__PURE__*/ o(fe, {
              id: D ?? `VxhmcIrmF`,
              children: [
                /*#__PURE__*/ s(Re, { value: `html body { background: rgb(253, 251, 248); }` }),
                /*#__PURE__*/ s(E.div, {
                  ...k,
                  className: T(M, `framer-iazlq3`, w),
                  ref: l,
                  style: { ..._ },
                  children: /*#__PURE__*/ s(E.div, {
                    className: `framer-xlugpt`,
                    layout: F,
                    children: /*#__PURE__*/ o(`div`, {
                      className: `framer-50375q`,
                      children: [
                        /*#__PURE__*/ o(`div`, {
                          className: `framer-13e93n8`,
                          children: [
                            /*#__PURE__*/ s(v, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ s(r, {
                                children: /*#__PURE__*/ s(`h1`, {
                                  className: `framer-styles-preset-biwm4v`,
                                  "data-styles-preset": `VZVtNjtEg`,
                                  dir: `auto`,
                                  children: `Enrollments`,
                                }),
                              }),
                              className: `framer-4t48ik`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            /*#__PURE__*/ s(x, {
                              breakpoint: j,
                              overrides: {
                                CmtVUKUlt: {
                                  children: /*#__PURE__*/ s(r, {
                                    children: /*#__PURE__*/ o(`p`, {
                                      className: `framer-styles-preset-1byqvob`,
                                      "data-styles-preset": `SJ03qI0x6`,
                                      dir: `auto`,
                                      children: [
                                        `В 2025–2026 годах моя команда трансформировала Enrollments из внутреннего инструмента Optum в портал самообслуживания для медицинских организаций и страховых компаний США. Клиенты получили возможность самостоятельно проходить регистрацию, а ключевые этапы настройки и проверки данных мы автоматизировали. `,
                                        /*#__PURE__*/ s(`strong`, {
                                          children: `За первый квартал после запуска число обращений в поддержку по вопросам регистрации снизилось более чем на 40%.`,
                                        }),
                                      ],
                                    }),
                                  }),
                                },
                                gA2CNKH2S: {
                                  children: /*#__PURE__*/ s(r, {
                                    children: /*#__PURE__*/ o(`p`, {
                                      className: `framer-styles-preset-1byqvob`,
                                      "data-styles-preset": `SJ03qI0x6`,
                                      dir: `auto`,
                                      children: [
                                        `В 2025–2026 годах моя команда трансформировала Enrollments из внутреннего инструмента Optum в портал самообслуживания для медицинских организаций и страховых компаний США. Клиенты получили возможность самостоятельно проходить регистрацию, а ключевые этапы настройки и проверки данных мы автоматизировали. `,
                                        /*#__PURE__*/ s(`strong`, {
                                          children: `За первый квартал после запуска число обращений в поддержку по вопросам регистрации снизилось более чем на 40%.`,
                                        }),
                                      ],
                                    }),
                                  }),
                                },
                              },
                              children: /*#__PURE__*/ s(v, {
                                __fromCanvasComponent: !0,
                                children: /*#__PURE__*/ s(r, {
                                  children: /*#__PURE__*/ o(`p`, {
                                    className: `framer-styles-preset-q2pkv6`,
                                    "data-styles-preset": `yWyFH0CN3`,
                                    dir: `auto`,
                                    children: [
                                      `В 2025–2026 годах моя команда трансформировала Enrollments из внутреннего инструмента Optum в портал самообслуживания для медицинских организаций и страховых компаний США. Клиенты получили возможность самостоятельно проходить регистрацию, а ключевые этапы настройки и проверки данных мы автоматизировали. `,
                                      /*#__PURE__*/ s(`strong`, {
                                        children: `За первый квартал после запуска число обращений в поддержку по вопросам регистрации снизилось более чем на 40%.`,
                                      }),
                                    ],
                                  }),
                                }),
                                className: `framer-1e6klny`,
                                fonts: [`Inter`, `Inter-Bold`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                            }),
                            /*#__PURE__*/ s(x, {
                              breakpoint: j,
                              overrides: {
                                CmtVUKUlt: {
                                  children: /*#__PURE__*/ s(r, {
                                    children: /*#__PURE__*/ s(`p`, {
                                      className: `framer-styles-preset-1byqvob`,
                                      "data-styles-preset": `SJ03qI0x6`,
                                      dir: `auto`,
                                      children: `Следующий этап — развитие Enrollments как единой платформы для регистрации, настройки и сопровождения клиентов в продуктах Optum с поддержкой ИИ.`,
                                    }),
                                  }),
                                },
                                gA2CNKH2S: {
                                  children: /*#__PURE__*/ s(r, {
                                    children: /*#__PURE__*/ s(`p`, {
                                      className: `framer-styles-preset-1byqvob`,
                                      "data-styles-preset": `SJ03qI0x6`,
                                      dir: `auto`,
                                      children: `Следующий этап — развитие Enrollments как единой платформы для регистрации, настройки и сопровождения клиентов в продуктах Optum с поддержкой ИИ.`,
                                    }),
                                  }),
                                },
                              },
                              children: /*#__PURE__*/ s(v, {
                                __fromCanvasComponent: !0,
                                children: /*#__PURE__*/ s(r, {
                                  children: /*#__PURE__*/ s(`p`, {
                                    className: `framer-styles-preset-q2pkv6`,
                                    "data-styles-preset": `yWyFH0CN3`,
                                    dir: `auto`,
                                    children: `Следующий этап — развитие Enrollments как единой платформы для регистрации, настройки и сопровождения клиентов в продуктах Optum с поддержкой ИИ.`,
                                  }),
                                }),
                                className: `framer-1j3lxgu`,
                                fonts: [`Inter`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                            }),
                          ],
                        }),
                        /*#__PURE__*/ o(`div`, {
                          className: `framer-1th5xi4`,
                          children: [
                            /*#__PURE__*/ s(v, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ s(r, {
                                children: /*#__PURE__*/ s(`h4`, {
                                  className: `framer-styles-preset-hjfyj5`,
                                  "data-styles-preset": `HjTx2_1Fe`,
                                  dir: `auto`,
                                  children: `Основные макеты`,
                                }),
                              }),
                              className: `framer-1pmci4s`,
                              fonts: [`Inter`],
                              id: I,
                              ref: L,
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            /*#__PURE__*/ s(x, {
                              breakpoint: j,
                              overrides: {
                                CmtVUKUlt: { carouselEffectGap: `8px` },
                                gA2CNKH2S: { carouselEffectGap: `4px` },
                              },
                              children: /*#__PURE__*/ o(K, {
                                carouselEffectAlign: `start`,
                                carouselEffectAutoPlay: !1,
                                carouselEffectControls: /*#__PURE__*/ s(C, {
                                  children: ({
                                    carousel_active_item_index: e,
                                    carouselNextPage: t,
                                    carouselPreviousPage: n,
                                  }) => {
                                    let r = Y(e);
                                    return /*#__PURE__*/ o(a, {
                                      children: [
                                        r !== !1 &&
                                          /*#__PURE__*/ s(E.div, {
                                            className: `framer-1bay50m`,
                                            "data-framer-name": `Next`,
                                            onTap: z({ carouselNextPagecarousel_provider_id: t }),
                                            children: /*#__PURE__*/ s(H, {
                                              animated: !1,
                                              BKVe8Pgvw: !0,
                                              className: `framer-kzrz2n`,
                                              fICyAUQY1: !0,
                                              layoutId: `bPfxI_eb_`,
                                              lKf_CQTz5: !0,
                                            }),
                                          }),
                                        r !== !1 &&
                                          /*#__PURE__*/ s(E.div, {
                                            className: `framer-62g97i`,
                                            "data-framer-name": `Previous`,
                                            onTap: B({
                                              carouselPreviousPagecarousel_provider_id: n,
                                            }),
                                            children: /*#__PURE__*/ s(U, {
                                              animated: !1,
                                              BKVe8Pgvw: !0,
                                              className: `framer-1rh8nnk`,
                                              fICyAUQY1: !0,
                                              layoutId: `vo01f7HyO`,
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
                                carouselEffectSnap: g,
                                carouselEffectStackDirection: `row`,
                                carouselEffectTransition: {
                                  delay: 0,
                                  duration: 0.3,
                                  ease: [0.44, 0, 0.56, 1],
                                  type: `tween`,
                                },
                                className: `framer-1x4qfnv`,
                                children: [
                                  /*#__PURE__*/ s(p, {
                                    height: `auto`,
                                    width: `90%`,
                                    children: /*#__PURE__*/ o(`div`, {
                                      className: `framer-1dm43xl`,
                                      children: [
                                        /*#__PURE__*/ s(x, {
                                          breakpoint: j,
                                          overrides: {
                                            gA2CNKH2S: {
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
                                                      children: `Рабочий список регистраций. `,
                                                    }),
                                                    `Единый список текущих заявок с актуальными статусами и прогрессом заполнения, обеспечивающий быстрый доступ к незавершённым этапам каждого процесса.`,
                                                  ],
                                                }),
                                              }),
                                              fonts: [`BI;Opening Hours Sans/Regular/v0`],
                                            },
                                          },
                                          children: /*#__PURE__*/ s(v, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ s(r, {
                                              children: /*#__PURE__*/ o(`p`, {
                                                className: `framer-styles-preset-1byqvob`,
                                                "data-styles-preset": `SJ03qI0x6`,
                                                dir: `auto`,
                                                children: [
                                                  /*#__PURE__*/ s(`strong`, {
                                                    children: `Рабочий список регистраций. `,
                                                  }),
                                                  `Единый список текущих заявок с актуальными статусами и прогрессом заполнения, обеспечивающий быстрый доступ к незавершённым этапам каждого процесса.`,
                                                ],
                                              }),
                                            }),
                                            className: `framer-xx61yv`,
                                            fonts: [`Inter`, `Inter-Bold`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                        /*#__PURE__*/ s(x, {
                                          breakpoint: j,
                                          overrides: {
                                            b5jePbHom: {
                                              background: {
                                                alt: ``,
                                                fit: `fit`,
                                                intrinsicHeight: 1080,
                                                intrinsicWidth: 1920,
                                                loading: f((h?.y || 0) + 720.6),
                                                pixelHeight: 1080,
                                                pixelWidth: 1920,
                                                positionX: `left`,
                                                positionY: `top`,
                                                sizes: `calc(min(${h?.width || `100vw`}, 1472px) * 0.9 - 196px)`,
                                                src: `../../assets/images/pmgO8tNl137lDqEfwVMfnNbwqvk.png`,
                                                srcSet: `../../assets/images/pmgO8tNl137lDqEfwVMfnNbwqvk-deee83.png 512w,../../assets/images/pmgO8tNl137lDqEfwVMfnNbwqvk-bb866c.png 1024w,../../assets/images/pmgO8tNl137lDqEfwVMfnNbwqvk.png 1920w`,
                                              },
                                            },
                                            CmtVUKUlt: {
                                              background: {
                                                alt: ``,
                                                fit: `fit`,
                                                intrinsicHeight: 1080,
                                                intrinsicWidth: 1920,
                                                loading: f((h?.y || 0) + 608.6),
                                                pixelHeight: 1080,
                                                pixelWidth: 1920,
                                                positionX: `left`,
                                                positionY: `top`,
                                                sizes: `calc(min(${h?.width || `100vw`}, 1472px) * 0.9 - 96px)`,
                                                src: `../../assets/images/pmgO8tNl137lDqEfwVMfnNbwqvk.png`,
                                                srcSet: `../../assets/images/pmgO8tNl137lDqEfwVMfnNbwqvk-deee83.png 512w,../../assets/images/pmgO8tNl137lDqEfwVMfnNbwqvk-bb866c.png 1024w,../../assets/images/pmgO8tNl137lDqEfwVMfnNbwqvk.png 1920w`,
                                              },
                                            },
                                            gA2CNKH2S: {
                                              background: {
                                                alt: ``,
                                                fit: `fit`,
                                                intrinsicHeight: 1080,
                                                intrinsicWidth: 1920,
                                                loading: f((h?.y || 0) + 552.6),
                                                pixelHeight: 1080,
                                                pixelWidth: 1920,
                                                positionX: `left`,
                                                positionY: `top`,
                                                sizes: `calc(min(${h?.width || `100vw`}, 1472px) * 0.9 - 48px)`,
                                                src: `../../assets/images/pmgO8tNl137lDqEfwVMfnNbwqvk.png`,
                                                srcSet: `../../assets/images/pmgO8tNl137lDqEfwVMfnNbwqvk-deee83.png 512w,../../assets/images/pmgO8tNl137lDqEfwVMfnNbwqvk-bb866c.png 1024w,../../assets/images/pmgO8tNl137lDqEfwVMfnNbwqvk.png 1920w`,
                                              },
                                            },
                                          },
                                          children: /*#__PURE__*/ s(m, {
                                            background: {
                                              alt: ``,
                                              fit: `fit`,
                                              intrinsicHeight: 1080,
                                              intrinsicWidth: 1920,
                                              loading: f((h?.y || 0) + 724.6),
                                              pixelHeight: 1080,
                                              pixelWidth: 1920,
                                              positionX: `left`,
                                              positionY: `top`,
                                              sizes: `calc(min(${h?.width || `100vw`}, 1472px) * 0.9 - 196px)`,
                                              src: `../../assets/images/pmgO8tNl137lDqEfwVMfnNbwqvk.png`,
                                              srcSet: `../../assets/images/pmgO8tNl137lDqEfwVMfnNbwqvk-deee83.png 512w,../../assets/images/pmgO8tNl137lDqEfwVMfnNbwqvk-bb866c.png 1024w,../../assets/images/pmgO8tNl137lDqEfwVMfnNbwqvk.png 1920w`,
                                            },
                                            className: `framer-pe3q9j`,
                                            draggable: `false`,
                                            fitImageDimension: `height`,
                                          }),
                                        }),
                                      ],
                                    }),
                                  }),
                                  /*#__PURE__*/ s(p, {
                                    height: `auto`,
                                    width: `90%`,
                                    children: /*#__PURE__*/ o(`div`, {
                                      className: `framer-yum64d`,
                                      children: [
                                        /*#__PURE__*/ s(x, {
                                          breakpoint: j,
                                          overrides: {
                                            gA2CNKH2S: {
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
                                                      children: `Мастер регистрации.`,
                                                    }),
                                                    ` Пошаговый мастер оформления заявки, позволяющий выбрать плательщика, определить тип транзакций и последовательно заполнить все необходимые данные.`,
                                                  ],
                                                }),
                                              }),
                                              fonts: [`BI;Opening Hours Sans/Regular/v0`],
                                            },
                                          },
                                          children: /*#__PURE__*/ s(v, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ s(r, {
                                              children: /*#__PURE__*/ o(`p`, {
                                                className: `framer-styles-preset-1byqvob`,
                                                "data-styles-preset": `SJ03qI0x6`,
                                                dir: `auto`,
                                                children: [
                                                  /*#__PURE__*/ s(`strong`, {
                                                    children: `Мастер регистрации.`,
                                                  }),
                                                  ` Пошаговый мастер оформления заявки, позволяющий выбрать плательщика, определить тип транзакций и последовательно заполнить все необходимые данные.`,
                                                ],
                                              }),
                                            }),
                                            className: `framer-jx79x7`,
                                            fonts: [`Inter`, `Inter-Bold`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                        /*#__PURE__*/ s(x, {
                                          breakpoint: j,
                                          overrides: {
                                            b5jePbHom: {
                                              background: {
                                                alt: ``,
                                                fit: `fit`,
                                                intrinsicHeight: 737,
                                                intrinsicWidth: 1312,
                                                loading: f((h?.y || 0) + 720.6),
                                                pixelHeight: 737,
                                                pixelWidth: 1312,
                                                positionX: `left`,
                                                positionY: `top`,
                                                sizes: `calc(min(${h?.width || `100vw`}, 1472px) * 0.9 - 196px)`,
                                                src: `../../assets/images/u9xmDPI5W3mATSz4wDGa5n0dQE.png`,
                                                srcSet: `../../assets/images/u9xmDPI5W3mATSz4wDGa5n0dQE-270da2.png 512w,../../assets/images/u9xmDPI5W3mATSz4wDGa5n0dQE-be5aa4.png 1024w,../../assets/images/u9xmDPI5W3mATSz4wDGa5n0dQE.png 1312w`,
                                              },
                                            },
                                            CmtVUKUlt: {
                                              background: {
                                                alt: ``,
                                                fit: `fit`,
                                                intrinsicHeight: 737,
                                                intrinsicWidth: 1312,
                                                loading: f((h?.y || 0) + 608.6),
                                                pixelHeight: 737,
                                                pixelWidth: 1312,
                                                positionX: `left`,
                                                positionY: `top`,
                                                sizes: `calc(min(${h?.width || `100vw`}, 1472px) * 0.9 - 96px)`,
                                                src: `../../assets/images/u9xmDPI5W3mATSz4wDGa5n0dQE.png`,
                                                srcSet: `../../assets/images/u9xmDPI5W3mATSz4wDGa5n0dQE-270da2.png 512w,../../assets/images/u9xmDPI5W3mATSz4wDGa5n0dQE-be5aa4.png 1024w,../../assets/images/u9xmDPI5W3mATSz4wDGa5n0dQE.png 1312w`,
                                              },
                                            },
                                            gA2CNKH2S: {
                                              background: {
                                                alt: ``,
                                                fit: `fit`,
                                                intrinsicHeight: 737,
                                                intrinsicWidth: 1312,
                                                loading: f((h?.y || 0) + 552.6),
                                                pixelHeight: 737,
                                                pixelWidth: 1312,
                                                positionX: `left`,
                                                positionY: `top`,
                                                sizes: `calc(min(${h?.width || `100vw`}, 1472px) * 0.9 - 48px)`,
                                                src: `../../assets/images/u9xmDPI5W3mATSz4wDGa5n0dQE.png`,
                                                srcSet: `../../assets/images/u9xmDPI5W3mATSz4wDGa5n0dQE-270da2.png 512w,../../assets/images/u9xmDPI5W3mATSz4wDGa5n0dQE-be5aa4.png 1024w,../../assets/images/u9xmDPI5W3mATSz4wDGa5n0dQE.png 1312w`,
                                              },
                                            },
                                          },
                                          children: /*#__PURE__*/ s(m, {
                                            background: {
                                              alt: ``,
                                              fit: `fit`,
                                              intrinsicHeight: 737,
                                              intrinsicWidth: 1312,
                                              loading: f((h?.y || 0) + 724.6),
                                              pixelHeight: 737,
                                              pixelWidth: 1312,
                                              positionX: `left`,
                                              positionY: `top`,
                                              sizes: `calc(min(${h?.width || `100vw`}, 1472px) * 0.9 - 196px)`,
                                              src: `../../assets/images/u9xmDPI5W3mATSz4wDGa5n0dQE.png`,
                                              srcSet: `../../assets/images/u9xmDPI5W3mATSz4wDGa5n0dQE-270da2.png 512w,../../assets/images/u9xmDPI5W3mATSz4wDGa5n0dQE-be5aa4.png 1024w,../../assets/images/u9xmDPI5W3mATSz4wDGa5n0dQE.png 1312w`,
                                            },
                                            className: `framer-vu8f4v`,
                                            draggable: `false`,
                                            fitImageDimension: `height`,
                                          }),
                                        }),
                                      ],
                                    }),
                                  }),
                                  /*#__PURE__*/ s(p, {
                                    height: `auto`,
                                    width: `90%`,
                                    children: /*#__PURE__*/ o(`div`, {
                                      className: `framer-1y7if0x`,
                                      children: [
                                        /*#__PURE__*/ s(v, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ s(r, {
                                            children: /*#__PURE__*/ o(`p`, {
                                              className: `framer-styles-preset-1byqvob`,
                                              "data-styles-preset": `SJ03qI0x6`,
                                              dir: `auto`,
                                              children: [
                                                /*#__PURE__*/ s(`strong`, {
                                                  children: `Профиль медицинской организации.`,
                                                }),
                                                ` Страница для просмотра и управления данными организации и специалистов, контактной информацией, историей регистраций, транзакциями и платёжными реквизитами.`,
                                              ],
                                            }),
                                          }),
                                          className: `framer-3y6xpw`,
                                          fonts: [`Inter`, `Inter-Bold`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ s(de, {
                                          href: { webPageId: `AgTyDC1r5` },
                                          motionChild: !0,
                                          nodeId: `ul9wZjuVM`,
                                          openInNewTab: !1,
                                          scopeId: `VxhmcIrmF`,
                                          children: /*#__PURE__*/ s(x, {
                                            breakpoint: j,
                                            overrides: {
                                              b5jePbHom: {
                                                background: {
                                                  alt: ``,
                                                  fit: `fill`,
                                                  intrinsicHeight: 1473,
                                                  intrinsicWidth: 2236,
                                                  loading: f((h?.y || 0) + 720.6),
                                                  pixelHeight: 1473,
                                                  pixelWidth: 2236,
                                                  positionX: `left`,
                                                  positionY: `top`,
                                                  sizes: `calc(min(${h?.width || `100vw`}, 1472px) * 0.9 - 124px)`,
                                                  src: `../../assets/images/M3RFZ5AjUTtuR4BOv9ylxczve8-aec3a6.png`,
                                                  srcSet: `../../assets/images/M3RFZ5AjUTtuR4BOv9ylxczve8-2be45e.png 512w,../../assets/images/M3RFZ5AjUTtuR4BOv9ylxczve8.png 1024w,../../assets/images/M3RFZ5AjUTtuR4BOv9ylxczve8-de9e55.png 2048w,../../assets/images/M3RFZ5AjUTtuR4BOv9ylxczve8-aec3a6.png 2236w`,
                                                },
                                              },
                                              CmtVUKUlt: {
                                                background: {
                                                  alt: ``,
                                                  fit: `fill`,
                                                  intrinsicHeight: 1473,
                                                  intrinsicWidth: 2236,
                                                  loading: f((h?.y || 0) + 608.6),
                                                  pixelHeight: 1473,
                                                  pixelWidth: 2236,
                                                  positionX: `left`,
                                                  positionY: `top`,
                                                  sizes: `calc(min(${h?.width || `100vw`}, 1472px) * 0.9 - 96px)`,
                                                  src: `../../assets/images/M3RFZ5AjUTtuR4BOv9ylxczve8-aec3a6.png`,
                                                  srcSet: `../../assets/images/M3RFZ5AjUTtuR4BOv9ylxczve8-2be45e.png 512w,../../assets/images/M3RFZ5AjUTtuR4BOv9ylxczve8.png 1024w,../../assets/images/M3RFZ5AjUTtuR4BOv9ylxczve8-de9e55.png 2048w,../../assets/images/M3RFZ5AjUTtuR4BOv9ylxczve8-aec3a6.png 2236w`,
                                                },
                                              },
                                              gA2CNKH2S: {
                                                background: {
                                                  alt: ``,
                                                  fit: `fill`,
                                                  intrinsicHeight: 1473,
                                                  intrinsicWidth: 2236,
                                                  loading: f((h?.y || 0) + 552.6),
                                                  pixelHeight: 1473,
                                                  pixelWidth: 2236,
                                                  positionX: `left`,
                                                  positionY: `top`,
                                                  sizes: `calc(min(${h?.width || `100vw`}, 1472px) * 0.9 - 48px)`,
                                                  src: `../../assets/images/M3RFZ5AjUTtuR4BOv9ylxczve8-aec3a6.png`,
                                                  srcSet: `../../assets/images/M3RFZ5AjUTtuR4BOv9ylxczve8-2be45e.png 512w,../../assets/images/M3RFZ5AjUTtuR4BOv9ylxczve8.png 1024w,../../assets/images/M3RFZ5AjUTtuR4BOv9ylxczve8-de9e55.png 2048w,../../assets/images/M3RFZ5AjUTtuR4BOv9ylxczve8-aec3a6.png 2236w`,
                                                },
                                              },
                                            },
                                            children: /*#__PURE__*/ s(m, {
                                              as: `a`,
                                              background: {
                                                alt: ``,
                                                fit: `fill`,
                                                intrinsicHeight: 1473,
                                                intrinsicWidth: 2236,
                                                loading: f((h?.y || 0) + 724.6),
                                                pixelHeight: 1473,
                                                pixelWidth: 2236,
                                                positionX: `left`,
                                                positionY: `top`,
                                                sizes: `calc(min(${h?.width || `100vw`}, 1472px) * 0.9 - 196px)`,
                                                src: `../../assets/images/M3RFZ5AjUTtuR4BOv9ylxczve8-aec3a6.png`,
                                                srcSet: `../../assets/images/M3RFZ5AjUTtuR4BOv9ylxczve8-2be45e.png 512w,../../assets/images/M3RFZ5AjUTtuR4BOv9ylxczve8.png 1024w,../../assets/images/M3RFZ5AjUTtuR4BOv9ylxczve8-de9e55.png 2048w,../../assets/images/M3RFZ5AjUTtuR4BOv9ylxczve8-aec3a6.png 2236w`,
                                              },
                                              className: `framer-1nj00r7 framer-1srw3fj`,
                                              "data-framer-name": `Image002`,
                                              draggable: `false`,
                                              fitImageDimension: `height`,
                                            }),
                                          }),
                                        }),
                                      ],
                                    }),
                                  }),
                                  /*#__PURE__*/ s(x, {
                                    breakpoint: j,
                                    overrides: { gA2CNKH2S: { height: `auto` } },
                                    children: /*#__PURE__*/ s(p, {
                                      width: `90%`,
                                      children: /*#__PURE__*/ o(`div`, {
                                        className: `framer-1vo5dvt`,
                                        children: [
                                          /*#__PURE__*/ s(x, {
                                            breakpoint: j,
                                            overrides: {
                                              gA2CNKH2S: {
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
                                                        children: `Профиль страховой компании (Payer). `,
                                                      }),
                                                      `Профиль страховой компании позволяет управлять регистрационными данными и контактами, отслеживать статусы подключения транзакций и создавать новые запросы.`,
                                                    ],
                                                  }),
                                                }),
                                                fonts: [`BI;Opening Hours Sans/Regular/v0`],
                                              },
                                            },
                                            children: /*#__PURE__*/ s(v, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ o(`p`, {
                                                  className: `framer-styles-preset-1byqvob`,
                                                  "data-styles-preset": `SJ03qI0x6`,
                                                  dir: `auto`,
                                                  children: [
                                                    /*#__PURE__*/ s(`strong`, {
                                                      children: `Профиль страховой компании (Payer). `,
                                                    }),
                                                    `Профиль страховой компании позволяет управлять регистрационными данными и контактами, отслеживать статусы подключения транзакций и создавать новые запросы.`,
                                                  ],
                                                }),
                                              }),
                                              className: `framer-1p6nqi3`,
                                              fonts: [`Inter`, `Inter-Bold`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                          /*#__PURE__*/ s(x, {
                                            breakpoint: j,
                                            overrides: {
                                              b5jePbHom: {
                                                background: {
                                                  alt: ``,
                                                  fit: `fill`,
                                                  intrinsicHeight: 921,
                                                  intrinsicWidth: 1398,
                                                  loading: f((h?.y || 0) + 720.6),
                                                  pixelHeight: 921,
                                                  pixelWidth: 1398,
                                                  positionX: `left`,
                                                  positionY: `top`,
                                                  sizes: `calc(min(${h?.width || `100vw`}, 1472px) * 0.9 - 124px)`,
                                                  src: `../../assets/images/dxhoncaVncfVtn8jueequePWvQ.png`,
                                                  srcSet: `../../assets/images/dxhoncaVncfVtn8jueequePWvQ-65c92f.png 512w,../../assets/images/dxhoncaVncfVtn8jueequePWvQ-098b52.png 1024w,../../assets/images/dxhoncaVncfVtn8jueequePWvQ.png 1398w`,
                                                },
                                              },
                                              CmtVUKUlt: {
                                                background: {
                                                  alt: ``,
                                                  fit: `fill`,
                                                  intrinsicHeight: 921,
                                                  intrinsicWidth: 1398,
                                                  loading: f((h?.y || 0) + 608.6),
                                                  pixelHeight: 921,
                                                  pixelWidth: 1398,
                                                  positionX: `left`,
                                                  positionY: `top`,
                                                  sizes: `calc(min(${h?.width || `100vw`}, 1472px) * 0.9 - 96px)`,
                                                  src: `../../assets/images/dxhoncaVncfVtn8jueequePWvQ.png`,
                                                  srcSet: `../../assets/images/dxhoncaVncfVtn8jueequePWvQ-65c92f.png 512w,../../assets/images/dxhoncaVncfVtn8jueequePWvQ-098b52.png 1024w,../../assets/images/dxhoncaVncfVtn8jueequePWvQ.png 1398w`,
                                                },
                                              },
                                              gA2CNKH2S: {
                                                background: {
                                                  alt: ``,
                                                  fit: `fill`,
                                                  intrinsicHeight: 921,
                                                  intrinsicWidth: 1398,
                                                  loading: f((h?.y || 0) + 552.6),
                                                  pixelHeight: 921,
                                                  pixelWidth: 1398,
                                                  positionX: `left`,
                                                  positionY: `top`,
                                                  sizes: `calc(min(${h?.width || `100vw`}, 1472px) * 0.9 - 48px)`,
                                                  src: `../../assets/images/dxhoncaVncfVtn8jueequePWvQ.png`,
                                                  srcSet: `../../assets/images/dxhoncaVncfVtn8jueequePWvQ-65c92f.png 512w,../../assets/images/dxhoncaVncfVtn8jueequePWvQ-098b52.png 1024w,../../assets/images/dxhoncaVncfVtn8jueequePWvQ.png 1398w`,
                                                },
                                              },
                                            },
                                            children: /*#__PURE__*/ s(m, {
                                              background: {
                                                alt: ``,
                                                fit: `fill`,
                                                intrinsicHeight: 921,
                                                intrinsicWidth: 1398,
                                                loading: f((h?.y || 0) + 724.6),
                                                pixelHeight: 921,
                                                pixelWidth: 1398,
                                                positionX: `left`,
                                                positionY: `top`,
                                                sizes: `calc(min(${h?.width || `100vw`}, 1472px) * 0.9 - 196px)`,
                                                src: `../../assets/images/dxhoncaVncfVtn8jueequePWvQ.png`,
                                                srcSet: `../../assets/images/dxhoncaVncfVtn8jueequePWvQ-65c92f.png 512w,../../assets/images/dxhoncaVncfVtn8jueequePWvQ-098b52.png 1024w,../../assets/images/dxhoncaVncfVtn8jueequePWvQ.png 1398w`,
                                              },
                                              className: `framer-x8vcc7`,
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
                          className: `framer-1vyekh4`,
                          children: [
                            /*#__PURE__*/ s(v, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ s(r, {
                                children: /*#__PURE__*/ s(`h2`, {
                                  className: `framer-styles-preset-3dwu7q`,
                                  "data-styles-preset": `PGHdwUOna`,
                                  dir: `auto`,
                                  children: /*#__PURE__*/ s(`strong`, { children: `Задача` }),
                                }),
                              }),
                              className: `framer-1tvcidq`,
                              fonts: [`Inter`, `Inter-Bold`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            /*#__PURE__*/ s(v, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ s(r, {
                                children: /*#__PURE__*/ o(`p`, {
                                  className: `framer-styles-preset-1byqvob`,
                                  "data-styles-preset": `SJ03qI0x6`,
                                  dir: `auto`,
                                  children: [
                                    /*#__PURE__*/ s(`strong`, {
                                      children: `Упростить онбординг и регистрацию провайдеров`,
                                    }),
                                    ` для Medical Network, поэтапно трансформировав сложный легаси-инструмент в интуитивно понятный продукт.`,
                                  ],
                                }),
                              }),
                              className: `framer-7shg4p`,
                              fonts: [`Inter`, `Inter-Bold`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                          ],
                        }),
                        /*#__PURE__*/ o(`div`, {
                          className: `framer-r2eeta`,
                          children: [
                            /*#__PURE__*/ s(v, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ s(r, {
                                children: /*#__PURE__*/ s(`h2`, {
                                  className: `framer-styles-preset-3dwu7q`,
                                  "data-styles-preset": `PGHdwUOna`,
                                  dir: `auto`,
                                  children: /*#__PURE__*/ s(`strong`, { children: `Моя роль` }),
                                }),
                              }),
                              className: `framer-bwm8yo`,
                              fonts: [`Inter`, `Inter-Bold`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            /*#__PURE__*/ s(v, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ o(r, {
                                children: [
                                  /*#__PURE__*/ s(`p`, {
                                    className: `framer-styles-preset-1byqvob`,
                                    "data-styles-preset": `SJ03qI0x6`,
                                    dir: `auto`,
                                    children: `Я присоединилась к проекту в начале 2025 года в роли ведущего UX-дизайнера и лидера команды, включающей младшего UX-дизайнера и UX-исследователя. Мы начали с глубокого анализа существующего продукта, пользовательских сценариев и рабочих процессов, выделив критически важные функции и отделив их от кейс-специфик надстроек. Все процессы были декомпозированы до базовых шагов, что позволило определить ключевые сценарии, покрывающие около 80% повседневных задач. Эти сценарии стали основой первого уровня навигации, тогда как второстепенные функции были перенесены на соответствующие этапы выполнения задач.`,
                                  }),
                                  /*#__PURE__*/ s(`p`, {
                                    className: `framer-styles-preset-1byqvob`,
                                    "data-styles-preset": `SJ03qI0x6`,
                                    dir: `auto`,
                                    children: `Такой подход позволил переосмыслить и существенно упростить ключевые пользовательские сценарии для внешних пользователей, снизить когнитивную нагрузку и логично структурировать функциональность, показывая дополнительные возможности только в тот момент, когда они действительно необходимы.`,
                                  }),
                                  /*#__PURE__*/ s(`p`, {
                                    className: `framer-styles-preset-1byqvob`,
                                    "data-styles-preset": `SJ03qI0x6`,
                                    dir: `auto`,
                                    children: `Целью было создать простой и интуитивно понятный интерфейс, который понятен с первого взгляда и не требует обучения или дополнительной документации.`,
                                  }),
                                ],
                              }),
                              className: `framer-fvnvim`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                          ],
                        }),
                        /*#__PURE__*/ o(`div`, {
                          className: `framer-lmzd5g`,
                          children: [
                            /*#__PURE__*/ s(v, {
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
                              className: `framer-kgcjpd`,
                              fonts: [`Inter`, `Inter-Bold`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            /*#__PURE__*/ s(v, {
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
                                        children: `Фокусировка навигации на ключевых рабочих процессах.`,
                                      }),
                                    }),
                                    /*#__PURE__*/ s(`li`, {
                                      "data-preset-tag": `p`,
                                      children: /*#__PURE__*/ s(`p`, {
                                        children: `Приоритизация информации, отображая её в нужный момент.`,
                                      }),
                                    }),
                                    /*#__PURE__*/ s(`li`, {
                                      "data-preset-tag": `p`,
                                      children: /*#__PURE__*/ s(`p`, {
                                        children: `Устранение лишних шагов и редких пограничных сценариев.`,
                                      }),
                                    }),
                                    /*#__PURE__*/ s(`li`, {
                                      "data-preset-tag": `p`,
                                      children: /*#__PURE__*/ s(`p`, {
                                        children: `Добавление встроенной помощи и контекстных подсказок.`,
                                      }),
                                    }),
                                    /*#__PURE__*/ s(`li`, {
                                      "data-preset-tag": `p`,
                                      children: /*#__PURE__*/ s(`p`, {
                                        children: `Внедрение механизмов обратной связи в реальном времени для поддержки информированности и уверенности пользователей.`,
                                      }),
                                    }),
                                  ],
                                }),
                              }),
                              className: `framer-1izbjy7`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                          ],
                        }),
                        /*#__PURE__*/ o(`div`, {
                          className: `framer-inv112`,
                          children: [
                            /*#__PURE__*/ s(v, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ s(r, {
                                children: /*#__PURE__*/ s(`h2`, {
                                  className: `framer-styles-preset-3dwu7q`,
                                  "data-styles-preset": `PGHdwUOna`,
                                  dir: `auto`,
                                  children: /*#__PURE__*/ s(`strong`, { children: `Инструменты` }),
                                }),
                              }),
                              className: `framer-rpjlyp`,
                              fonts: [`Inter`, `Inter-Bold`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            /*#__PURE__*/ s(v, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ s(r, {
                                children: /*#__PURE__*/ s(`p`, {
                                  className: `framer-styles-preset-1byqvob`,
                                  "data-styles-preset": `SJ03qI0x6`,
                                  dir: `auto`,
                                  children: `Figma, FigJam, Balsamiq, Microsoft Loop, Copilot AI, Figma Make, Codex and Figma MCP`,
                                }),
                              }),
                              className: `framer-18to43g`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                          ],
                        }),
                        /*#__PURE__*/ s(`div`, {
                          className: `framer-1c3zg75`,
                          "data-border": !0,
                          "data-framer-name": `Research section header`,
                          children: /*#__PURE__*/ s(v, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ s(r, {
                              children: /*#__PURE__*/ s(`h2`, {
                                className: `framer-styles-preset-ergzw6`,
                                "data-styles-preset": `nqXGltZbU`,
                                dir: `auto`,
                                children: /*#__PURE__*/ s(`strong`, { children: `Исследования` }),
                              }),
                            }),
                            className: `framer-1ueijfu`,
                            fonts: [`Inter`, `Inter-Bold`],
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                        }),
                        /*#__PURE__*/ o(`div`, {
                          className: `framer-9264xk`,
                          children: [
                            /*#__PURE__*/ s(v, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ o(r, {
                                children: [
                                  /*#__PURE__*/ s(`h2`, {
                                    className: `framer-styles-preset-3dwu7q`,
                                    "data-styles-preset": `PGHdwUOna`,
                                    dir: `auto`,
                                    children: `Что мы хотели выяснить`,
                                  }),
                                  /*#__PURE__*/ o(`ul`, {
                                    className: `framer-styles-preset-1byqvob`,
                                    "data-styles-preset": `SJ03qI0x6`,
                                    dir: `auto`,
                                    children: [
                                      /*#__PURE__*/ s(`li`, {
                                        "data-preset-tag": `p`,
                                        children: /*#__PURE__*/ s(`p`, {
                                          children: `Почему регистрация медицинских организаций занимает столько времени?`,
                                        }),
                                      }),
                                      /*#__PURE__*/ s(`li`, {
                                        "data-preset-tag": `p`,
                                        children: /*#__PURE__*/ s(`p`, {
                                          children: `На каких этапах пользователи сталкиваются с трудностями и что именно мешает им продвигаться дальше?`,
                                        }),
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              className: `framer-1mn6kzq`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            /*#__PURE__*/ s(v, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ o(r, {
                                children: [
                                  /*#__PURE__*/ s(`h2`, {
                                    className: `framer-styles-preset-3dwu7q`,
                                    "data-styles-preset": `PGHdwUOna`,
                                    dir: `auto`,
                                    children: `Что поняли`,
                                  }),
                                  /*#__PURE__*/ o(`ul`, {
                                    className: `framer-styles-preset-1byqvob`,
                                    "data-styles-preset": `SJ03qI0x6`,
                                    dir: `auto`,
                                    children: [
                                      /*#__PURE__*/ s(`li`, {
                                        "data-preset-tag": `p`,
                                        children: /*#__PURE__*/ s(`p`, {
                                          children: `Названия кнопок сбивали с толку. Например, «Создать заявку» открывала экран выбора учреждения.`,
                                        }),
                                      }),
                                      /*#__PURE__*/ s(`li`, {
                                        "data-preset-tag": `p`,
                                        children: /*#__PURE__*/ s(`p`, {
                                          children: `Пользователи пропускали длинные инструкции. В них было сложно найти подсказку для шага, на котором возникала проблема.`,
                                        }),
                                      }),
                                      /*#__PURE__*/ s(`li`, {
                                        "data-preset-tag": `p`,
                                        children: /*#__PURE__*/ s(`p`, {
                                          children: `Пользователи терялись в последовательности шагов и не понимали, как продолжить оформление заявки.`,
                                        }),
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              className: `framer-rpq21`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                          ],
                        }),
                        /*#__PURE__*/ s(x, {
                          breakpoint: j,
                          overrides: {
                            CmtVUKUlt: { carouselEffectGap: `8px` },
                            gA2CNKH2S: { carouselEffectGap: `4px` },
                          },
                          children: /*#__PURE__*/ o(K, {
                            carouselEffectAlign: `start`,
                            carouselEffectAutoPlay: !1,
                            carouselEffectControls: /*#__PURE__*/ s(C, {
                              children: ({
                                carousel_active_item_index: e,
                                carouselNextPage: t,
                                carouselPreviousPage: n,
                              }) => {
                                let r = Y(e);
                                return /*#__PURE__*/ o(a, {
                                  children: [
                                    r !== !1 &&
                                      /*#__PURE__*/ s(E.div, {
                                        className: `framer-1u52f9b`,
                                        "data-framer-name": `Next`,
                                        onTap: z({ carouselNextPagecarousel_provider_id: t }),
                                        children: /*#__PURE__*/ s(H, {
                                          animated: !1,
                                          BKVe8Pgvw: !0,
                                          className: `framer-5b2zfe`,
                                          fICyAUQY1: !0,
                                          layoutId: `LgPqRu2xU`,
                                          lKf_CQTz5: !0,
                                        }),
                                      }),
                                    r !== !1 &&
                                      /*#__PURE__*/ s(E.div, {
                                        className: `framer-1js7upi`,
                                        "data-framer-name": `Previous`,
                                        onTap: B({ carouselPreviousPagecarousel_provider_id: n }),
                                        children: /*#__PURE__*/ s(U, {
                                          animated: !1,
                                          BKVe8Pgvw: !0,
                                          className: `framer-1gbmbl6`,
                                          fICyAUQY1: !0,
                                          layoutId: `wLxFp6ew7`,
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
                            carouselEffectSnap: g,
                            carouselEffectStackDirection: `row`,
                            carouselEffectTransition: {
                              delay: 0,
                              duration: 0.3,
                              ease: [0.44, 0, 0.56, 1],
                              type: `tween`,
                            },
                            className: `framer-10ogx0u`,
                            children: [
                              /*#__PURE__*/ s(x, {
                                breakpoint: j,
                                overrides: { CmtVUKUlt: { height: void 0 } },
                                children: /*#__PURE__*/ s(p, {
                                  height: `auto`,
                                  width: `90%`,
                                  children: /*#__PURE__*/ o(`div`, {
                                    className: `framer-16vfli3`,
                                    children: [
                                      /*#__PURE__*/ s(v, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ s(r, {
                                          children: /*#__PURE__*/ o(`p`, {
                                            className: `framer-styles-preset-1byqvob`,
                                            "data-styles-preset": `SJ03qI0x6`,
                                            dir: `auto`,
                                            children: [
                                              /*#__PURE__*/ s(`strong`, {
                                                children: `Проектная доска Enrollments.`,
                                              }),
                                              ` Сформулировали цель проекта, выделили приоритетные задачи, наметили этапы и сроки работы. Описали основные группы пользователей и задачи каждой из них. Для оценки решения предложили два показателя — долю пользователей, которые справляются с задачей без помощи, и время её выполнения.`,
                                            ],
                                          }),
                                        }),
                                        className: `framer-1prx3zr`,
                                        fonts: [`Inter`, `Inter-Bold`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ s(x, {
                                        breakpoint: j,
                                        overrides: {
                                          b5jePbHom: {
                                            background: {
                                              alt: ``,
                                              fit: `fit`,
                                              intrinsicHeight: 821,
                                              intrinsicWidth: 1244,
                                              loading: f((h?.y || 0) + 4342.08),
                                              pixelHeight: 7392,
                                              pixelWidth: 7751,
                                              positionX: `center`,
                                              positionY: `center`,
                                              sizes: `calc(min(${h?.width || `100vw`}, 1472px) * 0.9 - 124px)`,
                                              src: `../../assets/images/Bwaw3UCD7FvNkAhbhJVMbpCJ0-724240.png`,
                                              srcSet: `../../assets/images/Bwaw3UCD7FvNkAhbhJVMbpCJ0-d12785.png 512w,../../assets/images/Bwaw3UCD7FvNkAhbhJVMbpCJ0-0f1966.png 1024w,../../assets/images/Bwaw3UCD7FvNkAhbhJVMbpCJ0.png 2048w,../../assets/images/Bwaw3UCD7FvNkAhbhJVMbpCJ0-a1c382.png 4096w,../../assets/images/Bwaw3UCD7FvNkAhbhJVMbpCJ0-724240.png 7751w`,
                                            },
                                          },
                                          CmtVUKUlt: {
                                            background: {
                                              alt: ``,
                                              fit: `fit`,
                                              intrinsicHeight: 821,
                                              intrinsicWidth: 1244,
                                              loading: f((h?.y || 0) + 4031.08),
                                              pixelHeight: 7392,
                                              pixelWidth: 7751,
                                              positionX: `center`,
                                              positionY: `center`,
                                              sizes: `calc(min(${h?.width || `100vw`}, 1472px) * 0.9 - 96px)`,
                                              src: `../../assets/images/Bwaw3UCD7FvNkAhbhJVMbpCJ0-724240.png`,
                                              srcSet: `../../assets/images/Bwaw3UCD7FvNkAhbhJVMbpCJ0-d12785.png 512w,../../assets/images/Bwaw3UCD7FvNkAhbhJVMbpCJ0-0f1966.png 1024w,../../assets/images/Bwaw3UCD7FvNkAhbhJVMbpCJ0.png 2048w,../../assets/images/Bwaw3UCD7FvNkAhbhJVMbpCJ0-a1c382.png 4096w,../../assets/images/Bwaw3UCD7FvNkAhbhJVMbpCJ0-724240.png 7751w`,
                                            },
                                          },
                                          gA2CNKH2S: {
                                            background: {
                                              alt: ``,
                                              fit: `fit`,
                                              intrinsicHeight: 821,
                                              intrinsicWidth: 1244,
                                              loading: f((h?.y || 0) + 3246.08),
                                              pixelHeight: 7392,
                                              pixelWidth: 7751,
                                              positionX: `center`,
                                              positionY: `center`,
                                              sizes: `calc(min(${h?.width || `100vw`}, 1472px) * 0.9 - 48px)`,
                                              src: `../../assets/images/Bwaw3UCD7FvNkAhbhJVMbpCJ0-724240.png`,
                                              srcSet: `../../assets/images/Bwaw3UCD7FvNkAhbhJVMbpCJ0-d12785.png 512w,../../assets/images/Bwaw3UCD7FvNkAhbhJVMbpCJ0-0f1966.png 1024w,../../assets/images/Bwaw3UCD7FvNkAhbhJVMbpCJ0.png 2048w,../../assets/images/Bwaw3UCD7FvNkAhbhJVMbpCJ0-a1c382.png 4096w,../../assets/images/Bwaw3UCD7FvNkAhbhJVMbpCJ0-724240.png 7751w`,
                                            },
                                          },
                                        },
                                        children: /*#__PURE__*/ s(m, {
                                          background: {
                                            alt: ``,
                                            fit: `fit`,
                                            intrinsicHeight: 821,
                                            intrinsicWidth: 1244,
                                            loading: f((h?.y || 0) + 4414.08),
                                            pixelHeight: 7392,
                                            pixelWidth: 7751,
                                            positionX: `center`,
                                            positionY: `center`,
                                            sizes: `calc(min(${h?.width || `100vw`}, 1472px) * 0.9 - 196px)`,
                                            src: `../../assets/images/Bwaw3UCD7FvNkAhbhJVMbpCJ0-724240.png`,
                                            srcSet: `../../assets/images/Bwaw3UCD7FvNkAhbhJVMbpCJ0-d12785.png 512w,../../assets/images/Bwaw3UCD7FvNkAhbhJVMbpCJ0-0f1966.png 1024w,../../assets/images/Bwaw3UCD7FvNkAhbhJVMbpCJ0.png 2048w,../../assets/images/Bwaw3UCD7FvNkAhbhJVMbpCJ0-a1c382.png 4096w,../../assets/images/Bwaw3UCD7FvNkAhbhJVMbpCJ0-724240.png 7751w`,
                                          },
                                          className: `framer-2qjtdg`,
                                          "data-framer-name": `Image`,
                                          draggable: `false`,
                                          fitImageDimension: `height`,
                                        }),
                                      }),
                                    ],
                                  }),
                                }),
                              }),
                              /*#__PURE__*/ s(p, {
                                height: `auto`,
                                width: `90%`,
                                children: /*#__PURE__*/ o(`div`, {
                                  className: `framer-ql7tu7`,
                                  children: [
                                    /*#__PURE__*/ s(x, {
                                      breakpoint: j,
                                      overrides: {
                                        gA2CNKH2S: {
                                          children: /*#__PURE__*/ s(r, {
                                            children: /*#__PURE__*/ o(`p`, {
                                              className: `framer-styles-preset-1byqvob`,
                                              "data-styles-preset": `SJ03qI0x6`,
                                              dir: `auto`,
                                              style: { "--framer-text-color": `rgb(61, 61, 61)` },
                                              children: [
                                                /*#__PURE__*/ s(`strong`, {
                                                  children: `Карта ролей и задач в Enrollments.`,
                                                }),
                                                ` Мы описали, кто участвует в регистрации медицинских организаций, за что отвечает и с кем взаимодействует. Сопоставили цели, повседневные задачи и инструменты сотрудников Optum, представителей медорганизаций и страховых компаний.`,
                                              ],
                                            }),
                                          }),
                                          fonts: [`BI;Opening Hours Sans/Regular/v0`],
                                        },
                                      },
                                      children: /*#__PURE__*/ s(v, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ s(r, {
                                          children: /*#__PURE__*/ o(`p`, {
                                            className: `framer-styles-preset-1byqvob`,
                                            "data-styles-preset": `SJ03qI0x6`,
                                            dir: `auto`,
                                            children: [
                                              /*#__PURE__*/ s(`strong`, {
                                                children: `Карта ролей и задач в Enrollments.`,
                                              }),
                                              ` Мы описали, кто участвует в регистрации медицинских организаций, за что отвечает и с кем взаимодействует. Сопоставили цели, повседневные задачи и инструменты сотрудников Optum, представителей медорганизаций и страховых компаний.`,
                                            ],
                                          }),
                                        }),
                                        className: `framer-4ahfnm`,
                                        fonts: [`Inter`, `Inter-Bold`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    }),
                                    /*#__PURE__*/ s(x, {
                                      breakpoint: j,
                                      overrides: {
                                        b5jePbHom: {
                                          background: {
                                            alt: ``,
                                            fit: `fit`,
                                            intrinsicHeight: 821,
                                            intrinsicWidth: 1244,
                                            loading: f((h?.y || 0) + 4342.08),
                                            pixelHeight: 8540,
                                            pixelWidth: 10034,
                                            positionX: `center`,
                                            positionY: `center`,
                                            sizes: `calc(min(${h?.width || `100vw`}, 1472px) * 0.9 - 124px)`,
                                            src: `../../assets/images/4JSg9AEfANXnZY3QqqeK2KTgA-671624.png`,
                                            srcSet: `../../assets/images/4JSg9AEfANXnZY3QqqeK2KTgA-7188c6.png 512w,../../assets/images/4JSg9AEfANXnZY3QqqeK2KTgA-e3d016.png 1024w,../../assets/images/4JSg9AEfANXnZY3QqqeK2KTgA.png 2048w,../../assets/images/4JSg9AEfANXnZY3QqqeK2KTgA-9070a9.png 4096w,../../assets/images/4JSg9AEfANXnZY3QqqeK2KTgA-671624.png 10034w`,
                                          },
                                        },
                                        CmtVUKUlt: {
                                          background: {
                                            alt: ``,
                                            fit: `fit`,
                                            intrinsicHeight: 821,
                                            intrinsicWidth: 1244,
                                            loading: f((h?.y || 0) + 4031.08),
                                            pixelHeight: 8540,
                                            pixelWidth: 10034,
                                            positionX: `center`,
                                            positionY: `center`,
                                            sizes: `calc(min(${h?.width || `100vw`}, 1472px) * 0.9 - 96px)`,
                                            src: `../../assets/images/4JSg9AEfANXnZY3QqqeK2KTgA-671624.png`,
                                            srcSet: `../../assets/images/4JSg9AEfANXnZY3QqqeK2KTgA-7188c6.png 512w,../../assets/images/4JSg9AEfANXnZY3QqqeK2KTgA-e3d016.png 1024w,../../assets/images/4JSg9AEfANXnZY3QqqeK2KTgA.png 2048w,../../assets/images/4JSg9AEfANXnZY3QqqeK2KTgA-9070a9.png 4096w,../../assets/images/4JSg9AEfANXnZY3QqqeK2KTgA-671624.png 10034w`,
                                          },
                                        },
                                        gA2CNKH2S: {
                                          background: {
                                            alt: ``,
                                            fit: `fit`,
                                            intrinsicHeight: 821,
                                            intrinsicWidth: 1244,
                                            loading: f((h?.y || 0) + 3236.08),
                                            pixelHeight: 8540,
                                            pixelWidth: 10034,
                                            positionX: `center`,
                                            positionY: `center`,
                                            sizes: `calc(min(${h?.width || `100vw`}, 1472px) * 0.9 - 48px)`,
                                            src: `../../assets/images/4JSg9AEfANXnZY3QqqeK2KTgA-671624.png`,
                                            srcSet: `../../assets/images/4JSg9AEfANXnZY3QqqeK2KTgA-7188c6.png 512w,../../assets/images/4JSg9AEfANXnZY3QqqeK2KTgA-e3d016.png 1024w,../../assets/images/4JSg9AEfANXnZY3QqqeK2KTgA.png 2048w,../../assets/images/4JSg9AEfANXnZY3QqqeK2KTgA-9070a9.png 4096w,../../assets/images/4JSg9AEfANXnZY3QqqeK2KTgA-671624.png 10034w`,
                                          },
                                        },
                                      },
                                      children: /*#__PURE__*/ s(m, {
                                        background: {
                                          alt: ``,
                                          fit: `fit`,
                                          intrinsicHeight: 821,
                                          intrinsicWidth: 1244,
                                          loading: f((h?.y || 0) + 4414.08),
                                          pixelHeight: 8540,
                                          pixelWidth: 10034,
                                          positionX: `center`,
                                          positionY: `center`,
                                          sizes: `calc(min(${h?.width || `100vw`}, 1472px) * 0.9 - 196px)`,
                                          src: `../../assets/images/4JSg9AEfANXnZY3QqqeK2KTgA-671624.png`,
                                          srcSet: `../../assets/images/4JSg9AEfANXnZY3QqqeK2KTgA-7188c6.png 512w,../../assets/images/4JSg9AEfANXnZY3QqqeK2KTgA-e3d016.png 1024w,../../assets/images/4JSg9AEfANXnZY3QqqeK2KTgA.png 2048w,../../assets/images/4JSg9AEfANXnZY3QqqeK2KTgA-9070a9.png 4096w,../../assets/images/4JSg9AEfANXnZY3QqqeK2KTgA-671624.png 10034w`,
                                        },
                                        className: `framer-1ldz9e9`,
                                        "data-framer-name": `Image`,
                                        draggable: `false`,
                                        fitImageDimension: `height`,
                                      }),
                                    }),
                                  ],
                                }),
                              }),
                              /*#__PURE__*/ s(p, {
                                height: `auto`,
                                width: `90%`,
                                children: /*#__PURE__*/ o(`div`, {
                                  className: `framer-1jy0obk`,
                                  children: [
                                    /*#__PURE__*/ s(v, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ s(r, {
                                        children: /*#__PURE__*/ o(`p`, {
                                          className: `framer-styles-preset-1byqvob`,
                                          "data-styles-preset": `SJ03qI0x6`,
                                          dir: `auto`,
                                          children: [
                                            /*#__PURE__*/ s(`strong`, {
                                              children: `Моделирование объектов и основныx пользовательскиx сценариев. `,
                                            }),
                                            `На основе исследования я наметила путь заявки от черновика до решения страховой организации. На схеме отметила, какие действия нужны на каждом этапе, и зафиксировала вопросы для дальнейшей проверки: где нужна ручная проверка, какие статусы можно объединить и как часто пользователи работают с несколькими заявками одновременно.`,
                                          ],
                                        }),
                                      }),
                                      className: `framer-1r039m1`,
                                      fonts: [`Inter`, `Inter-Bold`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ s(x, {
                                      breakpoint: j,
                                      overrides: {
                                        b5jePbHom: {
                                          background: {
                                            alt: ``,
                                            fit: `fill`,
                                            intrinsicHeight: 2990,
                                            intrinsicWidth: 4096,
                                            loading: f((h?.y || 0) + 4342.08),
                                            pixelHeight: 2990,
                                            pixelWidth: 4096,
                                            positionX: `left`,
                                            positionY: `top`,
                                            sizes: `calc((min(${h?.width || `100vw`}, 1472px) * 0.9 - 124px) * 0.9989)`,
                                            src: `../../assets/images/BtrvPFb3hiPjyd4nTQDiSfLcyCQ.avif`,
                                            srcSet: `../../assets/images/BtrvPFb3hiPjyd4nTQDiSfLcyCQ-c831a7.avif 512w,../../assets/images/BtrvPFb3hiPjyd4nTQDiSfLcyCQ-d1a0f6.avif 1024w,../../assets/images/BtrvPFb3hiPjyd4nTQDiSfLcyCQ-45d645.avif 2048w,../../assets/images/BtrvPFb3hiPjyd4nTQDiSfLcyCQ.avif 4096w`,
                                          },
                                        },
                                        CmtVUKUlt: {
                                          background: {
                                            alt: ``,
                                            fit: `fill`,
                                            intrinsicHeight: 2990,
                                            intrinsicWidth: 4096,
                                            loading: f((h?.y || 0) + 4031.08),
                                            pixelHeight: 2990,
                                            pixelWidth: 4096,
                                            positionX: `left`,
                                            positionY: `top`,
                                            sizes: `calc(min(${h?.width || `100vw`}, 1472px) * 0.9 - 96px)`,
                                            src: `../../assets/images/BtrvPFb3hiPjyd4nTQDiSfLcyCQ.avif`,
                                            srcSet: `../../assets/images/BtrvPFb3hiPjyd4nTQDiSfLcyCQ-c831a7.avif 512w,../../assets/images/BtrvPFb3hiPjyd4nTQDiSfLcyCQ-d1a0f6.avif 1024w,../../assets/images/BtrvPFb3hiPjyd4nTQDiSfLcyCQ-45d645.avif 2048w,../../assets/images/BtrvPFb3hiPjyd4nTQDiSfLcyCQ.avif 4096w`,
                                          },
                                        },
                                        gA2CNKH2S: {
                                          background: {
                                            alt: ``,
                                            fit: `fill`,
                                            intrinsicHeight: 2990,
                                            intrinsicWidth: 4096,
                                            loading: f((h?.y || 0) + 3246.08),
                                            pixelHeight: 2990,
                                            pixelWidth: 4096,
                                            positionX: `left`,
                                            positionY: `top`,
                                            sizes: `calc((min(${h?.width || `100vw`}, 1472px) * 0.9 - 48px) * 0.9989)`,
                                            src: `../../assets/images/BtrvPFb3hiPjyd4nTQDiSfLcyCQ.avif`,
                                            srcSet: `../../assets/images/BtrvPFb3hiPjyd4nTQDiSfLcyCQ-c831a7.avif 512w,../../assets/images/BtrvPFb3hiPjyd4nTQDiSfLcyCQ-d1a0f6.avif 1024w,../../assets/images/BtrvPFb3hiPjyd4nTQDiSfLcyCQ-45d645.avif 2048w,../../assets/images/BtrvPFb3hiPjyd4nTQDiSfLcyCQ.avif 4096w`,
                                          },
                                        },
                                      },
                                      children: /*#__PURE__*/ s(m, {
                                        background: {
                                          alt: ``,
                                          fit: `fill`,
                                          intrinsicHeight: 2990,
                                          intrinsicWidth: 4096,
                                          loading: f((h?.y || 0) + 4414.08),
                                          pixelHeight: 2990,
                                          pixelWidth: 4096,
                                          positionX: `left`,
                                          positionY: `top`,
                                          sizes: `calc((min(${h?.width || `100vw`}, 1472px) * 0.9 - 196px) * 0.9989)`,
                                          src: `../../assets/images/BtrvPFb3hiPjyd4nTQDiSfLcyCQ.avif`,
                                          srcSet: `../../assets/images/BtrvPFb3hiPjyd4nTQDiSfLcyCQ-c831a7.avif 512w,../../assets/images/BtrvPFb3hiPjyd4nTQDiSfLcyCQ-d1a0f6.avif 1024w,../../assets/images/BtrvPFb3hiPjyd4nTQDiSfLcyCQ-45d645.avif 2048w,../../assets/images/BtrvPFb3hiPjyd4nTQDiSfLcyCQ.avif 4096w`,
                                        },
                                        className: `framer-1tdidb3`,
                                        draggable: `false`,
                                      }),
                                    }),
                                  ],
                                }),
                              }),
                              /*#__PURE__*/ s(p, {
                                height: `auto`,
                                width: `90%`,
                                children: /*#__PURE__*/ o(`div`, {
                                  className: `framer-7m7j8q`,
                                  children: [
                                    /*#__PURE__*/ s(v, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ s(r, {
                                        children: /*#__PURE__*/ o(`p`, {
                                          className: `framer-styles-preset-1byqvob`,
                                          "data-styles-preset": `SJ03qI0x6`,
                                          dir: `auto`,
                                          children: [
                                            /*#__PURE__*/ s(`strong`, {
                                              children: `Карта текущего процесса обработки заявок. `,
                                            }),
                                            `На схеме я связала действия участников, уведомления, статусы заявки и правила перехода между ними. Так стало видно, где процесс зависит от ручных действий: запроса недостающих данных у медорганизации, звонка, обработки или проверки формы.`,
                                          ],
                                        }),
                                      }),
                                      className: `framer-1oo31hp`,
                                      fonts: [`Inter`, `Inter-Bold`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ s(x, {
                                      breakpoint: j,
                                      overrides: {
                                        b5jePbHom: {
                                          background: {
                                            alt: ``,
                                            fit: `fill`,
                                            intrinsicHeight: 1781,
                                            intrinsicWidth: 4096,
                                            loading: f((h?.y || 0) + 4342.08),
                                            pixelHeight: 1781,
                                            pixelWidth: 4096,
                                            positionX: `left`,
                                            positionY: `top`,
                                            sizes: `calc((min(${h?.width || `100vw`}, 1472px) * 0.9 - 124px) * 0.9989)`,
                                            src: `../../assets/images/Y1FYhM6UpQBEvQeVQuM7gsOgvfY.avif`,
                                            srcSet: `../../assets/images/Y1FYhM6UpQBEvQeVQuM7gsOgvfY-dc7615.avif 512w,../../assets/images/Y1FYhM6UpQBEvQeVQuM7gsOgvfY-f566ca.avif 1024w,../../assets/images/Y1FYhM6UpQBEvQeVQuM7gsOgvfY-36f0e5.avif 2048w,../../assets/images/Y1FYhM6UpQBEvQeVQuM7gsOgvfY.avif 4096w`,
                                          },
                                        },
                                        CmtVUKUlt: {
                                          background: {
                                            alt: ``,
                                            fit: `fill`,
                                            intrinsicHeight: 1781,
                                            intrinsicWidth: 4096,
                                            loading: f((h?.y || 0) + 4031.08),
                                            pixelHeight: 1781,
                                            pixelWidth: 4096,
                                            positionX: `left`,
                                            positionY: `top`,
                                            sizes: `calc(min(${h?.width || `100vw`}, 1472px) * 0.9 - 96px)`,
                                            src: `../../assets/images/Y1FYhM6UpQBEvQeVQuM7gsOgvfY.avif`,
                                            srcSet: `../../assets/images/Y1FYhM6UpQBEvQeVQuM7gsOgvfY-dc7615.avif 512w,../../assets/images/Y1FYhM6UpQBEvQeVQuM7gsOgvfY-f566ca.avif 1024w,../../assets/images/Y1FYhM6UpQBEvQeVQuM7gsOgvfY-36f0e5.avif 2048w,../../assets/images/Y1FYhM6UpQBEvQeVQuM7gsOgvfY.avif 4096w`,
                                          },
                                        },
                                        gA2CNKH2S: {
                                          background: {
                                            alt: ``,
                                            fit: `fill`,
                                            intrinsicHeight: 1781,
                                            intrinsicWidth: 4096,
                                            loading: f((h?.y || 0) + 3246.08),
                                            pixelHeight: 1781,
                                            pixelWidth: 4096,
                                            positionX: `left`,
                                            positionY: `top`,
                                            sizes: `calc((min(${h?.width || `100vw`}, 1472px) * 0.9 - 48px) * 0.9989)`,
                                            src: `../../assets/images/Y1FYhM6UpQBEvQeVQuM7gsOgvfY.avif`,
                                            srcSet: `../../assets/images/Y1FYhM6UpQBEvQeVQuM7gsOgvfY-dc7615.avif 512w,../../assets/images/Y1FYhM6UpQBEvQeVQuM7gsOgvfY-f566ca.avif 1024w,../../assets/images/Y1FYhM6UpQBEvQeVQuM7gsOgvfY-36f0e5.avif 2048w,../../assets/images/Y1FYhM6UpQBEvQeVQuM7gsOgvfY.avif 4096w`,
                                          },
                                        },
                                      },
                                      children: /*#__PURE__*/ s(m, {
                                        background: {
                                          alt: ``,
                                          fit: `fill`,
                                          intrinsicHeight: 1781,
                                          intrinsicWidth: 4096,
                                          loading: f((h?.y || 0) + 4414.08),
                                          pixelHeight: 1781,
                                          pixelWidth: 4096,
                                          positionX: `left`,
                                          positionY: `top`,
                                          sizes: `calc((min(${h?.width || `100vw`}, 1472px) * 0.9 - 196px) * 0.9989)`,
                                          src: `../../assets/images/Y1FYhM6UpQBEvQeVQuM7gsOgvfY.avif`,
                                          srcSet: `../../assets/images/Y1FYhM6UpQBEvQeVQuM7gsOgvfY-dc7615.avif 512w,../../assets/images/Y1FYhM6UpQBEvQeVQuM7gsOgvfY-f566ca.avif 1024w,../../assets/images/Y1FYhM6UpQBEvQeVQuM7gsOgvfY-36f0e5.avif 2048w,../../assets/images/Y1FYhM6UpQBEvQeVQuM7gsOgvfY.avif 4096w`,
                                        },
                                        className: `framer-1ufmqp6`,
                                        draggable: `false`,
                                      }),
                                    }),
                                  ],
                                }),
                              }),
                            ],
                          }),
                        }),
                        /*#__PURE__*/ s(`div`, {
                          className: `framer-1l34n7s`,
                          "data-border": !0,
                          "data-framer-name": `Research section header`,
                          children: /*#__PURE__*/ s(v, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ s(r, {
                              children: /*#__PURE__*/ s(`h2`, {
                                className: `framer-styles-preset-ergzw6`,
                                "data-styles-preset": `nqXGltZbU`,
                                dir: `auto`,
                                children: /*#__PURE__*/ s(`strong`, { children: `Решения` }),
                              }),
                            }),
                            className: `framer-cqikyk`,
                            fonts: [`Inter`, `Inter-Bold`],
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                        }),
                        /*#__PURE__*/ s(`div`, {
                          className: `framer-k7oda3`,
                          children: /*#__PURE__*/ s(v, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ s(r, {
                              children: /*#__PURE__*/ s(`p`, {
                                className: `framer-styles-preset-1byqvob`,
                                "data-styles-preset": `SJ03qI0x6`,
                                dir: `auto`,
                                children: `Сначала мы устранили путаницу с кнопкой «Создать заявку». Раньше она открывала экран выбора учреждения, из-за чего пользователи часто прерывали оформление. Мы перенесли выбор учреждения на этап входа и добавили возможность сохранить его по умолчанию. Теперь кнопка «Создать заявку» сразу открывает форму, а выбрать другое учреждение можно в разделе «Профиль организации».`,
                              }),
                            }),
                            className: `framer-1wsauzz`,
                            fonts: [`Inter`],
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                        }),
                        /*#__PURE__*/ s(`div`, {
                          className: `framer-1tci1i0`,
                          children: /*#__PURE__*/ s(y, {
                            children: /*#__PURE__*/ s(S, {
                              className: `framer-1wa4qau-container`,
                              isAuthoredByUser: !0,
                              isModuleExternal: !0,
                              nodeId: `YVTygHwv6`,
                              scopeId: `VxhmcIrmF`,
                              children: /*#__PURE__*/ s(V, {
                                backgroundColor: `rgba(0, 0, 0, 0)`,
                                borderRadius: 20,
                                bottomLeftRadius: 20,
                                bottomRightRadius: 20,
                                controls: !0,
                                height: `100%`,
                                id: `YVTygHwv6`,
                                isMixedBorderRadius: !1,
                                layoutId: `YVTygHwv6`,
                                loop: !0,
                                muted: !1,
                                objectFit: `scale-down`,
                                playing: !0,
                                posterEnabled: !0,
                                srcFile: `../../assets/misc/kDLLqBXVDJKpyeMNdCGx4oiMzk.mp4`,
                                srcType: `Upload`,
                                srcUrl: `https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4`,
                                startTime: 0,
                                style: { width: `100%` },
                                topLeftRadius: 20,
                                topRightRadius: 20,
                                volume: 25,
                                width: `100%`,
                              }),
                            }),
                          }),
                        }),
                        /*#__PURE__*/ o(`div`, {
                          className: `framer-5cpi29`,
                          children: [
                            /*#__PURE__*/ s(v, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ o(r, {
                                children: [
                                  /*#__PURE__*/ o(`p`, {
                                    className: `framer-styles-preset-1byqvob`,
                                    "data-styles-preset": `SJ03qI0x6`,
                                    dir: `auto`,
                                    children: [
                                      `Затем мы перестроили Enrollments вокруг двух задач: `,
                                      /*#__PURE__*/ s(`strong`, { children: `создать заявку ` }),
                                      `и`,
                                      /*#__PURE__*/ s(`strong`, {
                                        children: ` управление сушествуюших заявок.`,
                                      }),
                                      ` `,
                                    ],
                                  }),
                                  /*#__PURE__*/ o(`p`, {
                                    className: `framer-styles-preset-1byqvob`,
                                    "data-styles-preset": `SJ03qI0x6`,
                                    dir: `auto`,
                                    children: [
                                      /*#__PURE__*/ s(`strong`, { children: `Создать заявку. ` }),
                                      `В`,
                                      /*#__PURE__*/ s(`strong`, { children: ` ` }),
                                      `управление сушествуюших заявок обновлённом сценарии создание заявки на подключение занимает три шага. Сначала пользователь выбирает сохранённый NPI (идентификатор поставщика медицинских услуг) или добавляет новый, затем указывает нужные типы транзакций. Система формирует единую форму для всех выбранных заявок и подставляет сохранённые данные по NPI, после чего пользователь проверяет заявки, отправляет готовые и сохраняет остальные как черновики.`,
                                    ],
                                  }),
                                  /*#__PURE__*/ s(`h4`, {
                                    className: `framer-styles-preset-hjfyj5`,
                                    "data-styles-preset": `HjTx2_1Fe`,
                                    dir: `auto`,
                                    children: /*#__PURE__*/ s(`strong`, {
                                      children: `Концепция трёхшагового сценария создания заявок в Enrollments.`,
                                    }),
                                  }),
                                ],
                              }),
                              className: `framer-ve5y4a`,
                              fonts: [`Inter`, `Inter-Bold`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            /*#__PURE__*/ s(x, {
                              breakpoint: j,
                              overrides: {
                                b5jePbHom: {
                                  background: {
                                    alt: ``,
                                    fit: `fit`,
                                    intrinsicHeight: 658,
                                    intrinsicWidth: 2400,
                                    loading: f((h?.y || 0) + 4951.76),
                                    pixelHeight: 658,
                                    pixelWidth: 2400,
                                    positionX: `center`,
                                    positionY: `center`,
                                    sizes: `min(${h?.width || `100vw`}, 1472px)`,
                                    src: `../../assets/images/uQ0XM9oEPC37n7UHrVktvsjO9g-597c2f.png`,
                                    srcSet: `../../assets/images/uQ0XM9oEPC37n7UHrVktvsjO9g-16b371.png 512w,../../assets/images/uQ0XM9oEPC37n7UHrVktvsjO9g-840f73.png 1024w,../../assets/images/uQ0XM9oEPC37n7UHrVktvsjO9g.png 2048w,../../assets/images/uQ0XM9oEPC37n7UHrVktvsjO9g-597c2f.png 2400w`,
                                  },
                                },
                                CmtVUKUlt: {
                                  background: {
                                    alt: ``,
                                    fit: `fit`,
                                    intrinsicHeight: 658,
                                    intrinsicWidth: 2400,
                                    loading: f((h?.y || 0) + 5410.76),
                                    pixelHeight: 658,
                                    pixelWidth: 2400,
                                    positionX: `center`,
                                    positionY: `center`,
                                    sizes: `min(${h?.width || `100vw`}, 1472px)`,
                                    src: `../../assets/images/uQ0XM9oEPC37n7UHrVktvsjO9g-597c2f.png`,
                                    srcSet: `../../assets/images/uQ0XM9oEPC37n7UHrVktvsjO9g-16b371.png 512w,../../assets/images/uQ0XM9oEPC37n7UHrVktvsjO9g-840f73.png 1024w,../../assets/images/uQ0XM9oEPC37n7UHrVktvsjO9g.png 2048w,../../assets/images/uQ0XM9oEPC37n7UHrVktvsjO9g-597c2f.png 2400w`,
                                  },
                                },
                                gA2CNKH2S: {
                                  background: {
                                    alt: ``,
                                    fit: `fit`,
                                    intrinsicHeight: 658,
                                    intrinsicWidth: 2400,
                                    loading: f((h?.y || 0) + 3823.76),
                                    pixelHeight: 658,
                                    pixelWidth: 2400,
                                    positionX: `center`,
                                    positionY: `center`,
                                    sizes: `min(${h?.width || `100vw`}, 1472px)`,
                                    src: `../../assets/images/uQ0XM9oEPC37n7UHrVktvsjO9g-597c2f.png`,
                                    srcSet: `../../assets/images/uQ0XM9oEPC37n7UHrVktvsjO9g-16b371.png 512w,../../assets/images/uQ0XM9oEPC37n7UHrVktvsjO9g-840f73.png 1024w,../../assets/images/uQ0XM9oEPC37n7UHrVktvsjO9g.png 2048w,../../assets/images/uQ0XM9oEPC37n7UHrVktvsjO9g-597c2f.png 2400w`,
                                  },
                                },
                              },
                              children: /*#__PURE__*/ s(m, {
                                background: {
                                  alt: ``,
                                  fit: `fit`,
                                  intrinsicHeight: 658,
                                  intrinsicWidth: 2400,
                                  loading: f((h?.y || 0) + 5079.76),
                                  pixelHeight: 658,
                                  pixelWidth: 2400,
                                  positionX: `center`,
                                  positionY: `center`,
                                  sizes: `min(${h?.width || `100vw`}, 1472px)`,
                                  src: `../../assets/images/uQ0XM9oEPC37n7UHrVktvsjO9g-597c2f.png`,
                                  srcSet: `../../assets/images/uQ0XM9oEPC37n7UHrVktvsjO9g-16b371.png 512w,../../assets/images/uQ0XM9oEPC37n7UHrVktvsjO9g-840f73.png 1024w,../../assets/images/uQ0XM9oEPC37n7UHrVktvsjO9g.png 2048w,../../assets/images/uQ0XM9oEPC37n7UHrVktvsjO9g-597c2f.png 2400w`,
                                },
                                className: `framer-15aww4m`,
                                "data-framer-name": `Image`,
                                fitImageDimension: `height`,
                              }),
                            }),
                            /*#__PURE__*/ s(v, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ o(r, {
                                children: [
                                  /*#__PURE__*/ s(`p`, {
                                    className: `framer-styles-preset-12u88cl`,
                                    "data-styles-preset": `HftgEsO0a`,
                                    dir: `auto`,
                                    children: /*#__PURE__*/ s(`br`, {
                                      className: `trailing-break`,
                                    }),
                                  }),
                                  /*#__PURE__*/ o(`p`, {
                                    className: `framer-styles-preset-1byqvob`,
                                    "data-styles-preset": `SJ03qI0x6`,
                                    dir: `auto`,
                                    children: [
                                      /*#__PURE__*/ s(`strong`, {
                                        children: `Управление сушествуюших заявок.`,
                                      }),
                                      ` Все текущие заявки собрали в одном списке, на новой странице Enrollments, где видно, какие заявки уже отправлены и обрабатываются, а какие ещё нужно заполнить и отправить.`,
                                    ],
                                  }),
                                ],
                              }),
                              className: `framer-1n3u67z`,
                              fonts: [`Inter`, `Inter-Bold`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                          ],
                        }),
                        /*#__PURE__*/ s(`div`, {
                          className: `framer-xxlnqu`,
                          children: /*#__PURE__*/ s(x, {
                            breakpoint: j,
                            overrides: {
                              CmtVUKUlt: { carouselEffectGap: `8px` },
                              gA2CNKH2S: { carouselEffectGap: `4px` },
                            },
                            children: /*#__PURE__*/ o(K, {
                              carouselEffectAlign: `start`,
                              carouselEffectAutoPlay: !1,
                              carouselEffectControls: /*#__PURE__*/ s(C, {
                                children: ({
                                  carousel_active_item_index: e,
                                  carouselNextPage: t,
                                  carouselPreviousPage: n,
                                }) => {
                                  let r = Y(e);
                                  return /*#__PURE__*/ o(a, {
                                    children: [
                                      r !== !1 &&
                                        /*#__PURE__*/ s(E.div, {
                                          className: `framer-1mvaio0`,
                                          "data-framer-name": `Next`,
                                          onTap: z({ carouselNextPagecarousel_provider_id: t }),
                                          children: /*#__PURE__*/ s(H, {
                                            animated: !1,
                                            BKVe8Pgvw: !0,
                                            className: `framer-1jkc1ul`,
                                            fICyAUQY1: !0,
                                            layoutId: `rc0wyrF0S`,
                                            lKf_CQTz5: !0,
                                          }),
                                        }),
                                      r !== !1 &&
                                        /*#__PURE__*/ s(E.div, {
                                          className: `framer-18zt5u7`,
                                          "data-framer-name": `Previous`,
                                          onTap: B({ carouselPreviousPagecarousel_provider_id: n }),
                                          children: /*#__PURE__*/ s(U, {
                                            animated: !1,
                                            BKVe8Pgvw: !0,
                                            className: `framer-15zl60k`,
                                            fICyAUQY1: !0,
                                            layoutId: `h_JQt7WCi`,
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
                              carouselEffectSnap: g,
                              carouselEffectStackDirection: `row`,
                              carouselEffectTransition: {
                                delay: 0,
                                duration: 0.3,
                                ease: [0.44, 0, 0.56, 1],
                                type: `tween`,
                              },
                              className: `framer-3yllhx`,
                              children: [
                                /*#__PURE__*/ s(x, {
                                  breakpoint: j,
                                  overrides: {
                                    b5jePbHom: { height: void 0 },
                                    CmtVUKUlt: { height: void 0 },
                                  },
                                  children: /*#__PURE__*/ s(p, {
                                    height: `auto`,
                                    width: `90%`,
                                    children: /*#__PURE__*/ o(`div`, {
                                      className: `framer-5cz2y1`,
                                      children: [
                                        /*#__PURE__*/ s(v, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ s(r, {
                                            children: /*#__PURE__*/ s(`p`, {
                                              className: `framer-styles-preset-1byqvob`,
                                              "data-styles-preset": `SJ03qI0x6`,
                                              dir: `auto`,
                                              children: /*#__PURE__*/ s(`strong`, {
                                                children: `Обновлённый процесс оформления заявки.`,
                                              }),
                                            }),
                                          }),
                                          className: `framer-yg576x`,
                                          fonts: [`Inter`, `Inter-Bold`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ s(y, {
                                          children: /*#__PURE__*/ s(S, {
                                            className: `framer-7j31ia-container`,
                                            isAuthoredByUser: !0,
                                            isModuleExternal: !0,
                                            nodeId: `ShY4pPWF3`,
                                            scopeId: `VxhmcIrmF`,
                                            children: /*#__PURE__*/ s(V, {
                                              backgroundColor: `rgba(0, 0, 0, 0)`,
                                              borderRadius: 4,
                                              bottomLeftRadius: 4,
                                              bottomRightRadius: 4,
                                              controls: !0,
                                              height: `100%`,
                                              id: `ShY4pPWF3`,
                                              isMixedBorderRadius: !1,
                                              layoutId: `ShY4pPWF3`,
                                              loop: !0,
                                              muted: !1,
                                              objectFit: `scale-down`,
                                              playing: !0,
                                              posterEnabled: !0,
                                              srcFile: `../../assets/misc/yKFZSM31Gl8Mn2T7s6Yj4bRisOE.mp4`,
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
                                      ],
                                    }),
                                  }),
                                }),
                                /*#__PURE__*/ s(p, {
                                  height: `auto`,
                                  width: `90%`,
                                  children: /*#__PURE__*/ o(`div`, {
                                    className: `framer-1c33jyl`,
                                    children: [
                                      /*#__PURE__*/ s(v, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ s(r, {
                                          children: /*#__PURE__*/ s(`p`, {
                                            className: `framer-styles-preset-1byqvob`,
                                            "data-styles-preset": `SJ03qI0x6`,
                                            dir: `auto`,
                                            children: /*#__PURE__*/ s(`strong`, {
                                              children: `Новая страница Enrollments`,
                                            }),
                                          }),
                                        }),
                                        className: `framer-1v1xe5h`,
                                        fonts: [`Inter`, `Inter-Bold`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ s(y, {
                                        children: /*#__PURE__*/ s(S, {
                                          className: `framer-2dli6o-container`,
                                          isAuthoredByUser: !0,
                                          isModuleExternal: !0,
                                          nodeId: `IZtaBvbG5`,
                                          scopeId: `VxhmcIrmF`,
                                          children: /*#__PURE__*/ s(V, {
                                            backgroundColor: `rgba(0, 0, 0, 0)`,
                                            borderRadius: 0,
                                            bottomLeftRadius: 0,
                                            bottomRightRadius: 0,
                                            controls: !0,
                                            height: `100%`,
                                            id: `IZtaBvbG5`,
                                            isMixedBorderRadius: !1,
                                            layoutId: `IZtaBvbG5`,
                                            loop: !0,
                                            muted: !1,
                                            objectFit: `scale-down`,
                                            playing: !0,
                                            posterEnabled: !0,
                                            srcFile: `../../assets/misc/rXd8pZgfaTQfIipA99pvEdjcZEs.mp4`,
                                            srcType: `Upload`,
                                            srcUrl: `https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4`,
                                            startTime: 0,
                                            style: { width: `100%` },
                                            topLeftRadius: 0,
                                            topRightRadius: 0,
                                            volume: 25,
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    ],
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
                /*#__PURE__*/ s(`div`, { id: `overlay` }),
              ],
            }),
          })
        );
      })),
      (Be = [
        `.framer-ENhNj.framer-1srw3fj, .framer-ENhNj .framer-1srw3fj { display: block; }`,
        `.framer-ENhNj.framer-iazlq3 { align-content: center; align-items: center; background-color: #fdfbf8; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 6500px; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 1440px; }`,
        `.framer-ENhNj .framer-xlugpt { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; max-width: 1472px; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ENhNj .framer-50375q { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ENhNj .framer-13e93n8, .framer-ENhNj .framer-1vyekh4, .framer-ENhNj .framer-r2eeta, .framer-ENhNj .framer-lmzd5g, .framer-ENhNj .framer-k7oda3, .framer-ENhNj .framer-5cpi29 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ENhNj .framer-4t48ik, .framer-ENhNj .framer-1e6klny, .framer-ENhNj .framer-1j3lxgu, .framer-ENhNj .framer-xx61yv, .framer-ENhNj .framer-jx79x7, .framer-ENhNj .framer-3y6xpw, .framer-ENhNj .framer-1p6nqi3, .framer-ENhNj .framer-1tvcidq, .framer-ENhNj .framer-7shg4p, .framer-ENhNj .framer-bwm8yo, .framer-ENhNj .framer-fvnvim, .framer-ENhNj .framer-kgcjpd, .framer-ENhNj .framer-1izbjy7, .framer-ENhNj .framer-rpjlyp, .framer-ENhNj .framer-18to43g, .framer-ENhNj .framer-1ueijfu, .framer-ENhNj .framer-1mn6kzq, .framer-ENhNj .framer-rpq21, .framer-ENhNj .framer-1prx3zr, .framer-ENhNj .framer-4ahfnm, .framer-ENhNj .framer-1r039m1, .framer-ENhNj .framer-1oo31hp, .framer-ENhNj .framer-cqikyk, .framer-ENhNj .framer-1wsauzz, .framer-ENhNj .framer-ve5y4a, .framer-ENhNj .framer-1n3u67z, .framer-ENhNj .framer-yg576x, .framer-ENhNj .framer-1v1xe5h { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-ENhNj .framer-1th5xi4 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ENhNj .framer-1pmci4s { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre-wrap; width: 887px; word-break: break-word; word-wrap: break-word; }`,
        `.framer-ENhNj .framer-1x4qfnv, .framer-ENhNj .framer-10ogx0u, .framer-ENhNj .framer-3yllhx { align-content: flex-start; align-items: flex-start; border-bottom-left-radius: 20px; border-bottom-right-radius: 20px; border-top-left-radius: 20px; border-top-right-radius: 20px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-ENhNj .framer-1bay50m { align-content: center; align-items: center; background-color: #ffffff; border-bottom-left-radius: 99px; border-bottom-right-radius: 99px; border-top-left-radius: 99px; border-top-right-radius: 99px; bottom: 365px; box-shadow: 0.3010936508871964px 0.6021873017743928px 0.6732658709773609px -1.25px rgba(0, 0, 0, 0.18), 1.1442666516217286px 2.288533303243457px 2.558658017412254px -2.5px rgba(0, 0, 0, 0.16), 5px 10px 11.180339887498945px -3.75px rgba(0, 0, 0, 0.06); cursor: pointer; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: center; padding: 8px; position: absolute; right: 4px; width: min-content; }`,
        `.framer-ENhNj .framer-kzrz2n, .framer-ENhNj .framer-5b2zfe, .framer-ENhNj .framer-1jkc1ul { --1335ju: 2; --18mrqx2: #000000; --3it368: 1; flex: none; height: auto; position: relative; width: 24px; }`,
        `.framer-ENhNj .framer-62g97i { align-content: center; align-items: center; background-color: #ffffff; border-bottom-left-radius: 99px; border-bottom-right-radius: 99px; border-top-left-radius: 99px; border-top-right-radius: 99px; bottom: 363px; box-shadow: 0.3010936508871964px 0.6021873017743928px 0.6732658709773609px -1.25px rgba(0, 0, 0, 0.18), 1.1442666516217286px 2.288533303243457px 2.558658017412254px -2.5px rgba(0, 0, 0, 0.16), 5px 10px 11.180339887498945px -3.75px rgba(0, 0, 0, 0.06); cursor: pointer; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: center; left: 4px; padding: 10px; position: absolute; width: min-content; }`,
        `.framer-ENhNj .framer-1rh8nnk, .framer-ENhNj .framer-1gbmbl6, .framer-ENhNj .framer-15zl60k { --1335ju: 2; --18mrqx2: #000000; --3it368: 1; aspect-ratio: 1 / 1; flex: none; height: auto; position: relative; width: 24px; }`,
        `.framer-ENhNj .framer-1dm43xl, .framer-ENhNj .framer-yum64d, .framer-ENhNj .framer-1y7if0x, .framer-ENhNj .framer-16vfli3, .framer-ENhNj .framer-ql7tu7, .framer-ENhNj .framer-1jy0obk, .framer-ENhNj .framer-7m7j8q, .framer-ENhNj .framer-5cz2y1, .framer-ENhNj .framer-1c33jyl { align-content: center; align-items: center; align-self: stretch; background-color: rgba(226, 237, 255, 0.6); border-bottom-left-radius: 20px; border-bottom-right-radius: 20px; border-top-left-radius: 20px; border-top-right-radius: 20px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: 100%; justify-content: flex-start; padding: 48px 98px 48px 98px; position: relative; width: 100%; }`,
        `.framer-ENhNj .framer-pe3q9j { box-shadow: 0.3010936508871964px 0.6021873017743928px 0.6732658709773609px -1.25px rgba(0, 0, 0, 0.18), 1.1442666516217286px 2.288533303243457px 2.558658017412254px -2.5px rgba(0, 0, 0, 0.16), 5px 10px 11.180339887498945px -3.75px rgba(0, 0, 0, 0.06); flex: none; height: auto; position: relative; width: 100%; }`,
        `.framer-ENhNj .framer-vu8f4v, .framer-ENhNj .framer-x8vcc7 { box-shadow: 0.3010936508871964px 0.6021873017743928px 0.6732658709773609px -1.25px rgba(0, 0, 0, 0.18), 1.1442666516217286px 2.288533303243457px 2.558658017412254px -2.5px rgba(0, 0, 0, 0.16), 5px 10px 11.180339887498945px -3.75px rgba(0, 0, 0, 0.06); flex: none; height: auto; max-height: 555px; position: relative; width: 100%; }`,
        `.framer-ENhNj .framer-1nj00r7 { align-content: flex-end; align-items: flex-end; border-bottom-left-radius: 4px; border-bottom-right-radius: 4px; border-top-left-radius: 4px; border-top-right-radius: 4px; box-shadow: 0.3010936508871964px 0.6021873017743928px 0.6732658709773609px -1.25px rgba(0, 0, 0, 0.18), 1.1442666516217286px 2.288533303243457px 2.558658017412254px -2.5px rgba(0, 0, 0, 0.16), 5px 10px 11.180339887498945px -3.75px rgba(0, 0, 0, 0.06); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: auto; justify-content: flex-end; max-height: 555px; overflow: visible; padding: 0px; position: relative; text-decoration: none; width: 100%; }`,
        `.framer-ENhNj .framer-1vo5dvt { align-content: center; align-items: center; background-color: rgba(226, 237, 255, 0.6); border-bottom-left-radius: 20px; border-bottom-right-radius: 20px; border-top-left-radius: 20px; border-top-right-radius: 20px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; padding: 48px 98px 48px 98px; position: relative; width: 100%; }`,
        `.framer-ENhNj .framer-inv112 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: center; overflow: hidden; padding: 0px 48px 0px 0px; position: relative; width: 100%; }`,
        `.framer-ENhNj .framer-1c3zg75, .framer-ENhNj .framer-1l34n7s { --border-bottom-width: 0px; --border-color: #331a00; --border-left-width: 0px; --border-right-width: 0px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; overflow: visible; padding: 64px 0px 8px 0px; position: relative; width: 100%; }`,
        `.framer-ENhNj .framer-9264xk { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ENhNj .framer-1u52f9b { align-content: center; align-items: center; background-color: #ffffff; border-bottom-left-radius: 99px; border-bottom-right-radius: 99px; border-top-left-radius: 99px; border-top-right-radius: 99px; bottom: 557px; box-shadow: 0.3010936508871964px 0.6021873017743928px 0.6732658709773609px -1.25px rgba(0, 0, 0, 0.18), 1.1442666516217286px 2.288533303243457px 2.558658017412254px -2.5px rgba(0, 0, 0, 0.16), 5px 10px 11.180339887498945px -3.75px rgba(0, 0, 0, 0.06); cursor: pointer; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: center; padding: 8px; position: absolute; right: 4px; width: min-content; }`,
        `.framer-ENhNj .framer-1js7upi { align-content: center; align-items: center; background-color: #ffffff; border-bottom-left-radius: 99px; border-bottom-right-radius: 99px; border-top-left-radius: 99px; border-top-right-radius: 99px; bottom: 555px; box-shadow: 0.3010936508871964px 0.6021873017743928px 0.6732658709773609px -1.25px rgba(0, 0, 0, 0.18), 1.1442666516217286px 2.288533303243457px 2.558658017412254px -2.5px rgba(0, 0, 0, 0.16), 5px 10px 11.180339887498945px -3.75px rgba(0, 0, 0, 0.06); cursor: pointer; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: center; left: 4px; padding: 10px; position: absolute; width: min-content; }`,
        `.framer-ENhNj .framer-2qjtdg, .framer-ENhNj .framer-1ldz9e9, .framer-ENhNj .framer-15aww4m { flex: none; height: auto; overflow: visible; position: relative; width: 100%; }`,
        `.framer-ENhNj .framer-1tdidb3, .framer-ENhNj .framer-1ufmqp6 { aspect-ratio: 1.7866666666666666 / 1; box-shadow: 0.3010936508871964px 0.6021873017743928px 0.6732658709773609px -1.25px rgba(0, 0, 0, 0.18), 1.1442666516217286px 2.288533303243457px 2.558658017412254px -2.5px rgba(0, 0, 0, 0.16), 5px 10px 11.180339887498945px -3.75px rgba(0, 0, 0, 0.06); flex: none; height: auto; position: relative; width: 100%; }`,
        `.framer-ENhNj .framer-1tci1i0 { align-content: center; align-items: center; background-color: rgba(226, 237, 255, 0.6); border-bottom-left-radius: 20px; border-bottom-right-radius: 20px; border-top-left-radius: 20px; border-top-right-radius: 20px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ENhNj .framer-1wa4qau-container, .framer-ENhNj .framer-7j31ia-container, .framer-ENhNj .framer-2dli6o-container { flex: none; height: auto; position: relative; width: 100%; }`,
        `.framer-ENhNj .framer-xxlnqu { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-ENhNj .framer-1mvaio0 { align-content: center; align-items: center; background-color: #ffffff; border-bottom-left-radius: 99px; border-bottom-right-radius: 99px; border-top-left-radius: 99px; border-top-right-radius: 99px; bottom: 371px; box-shadow: 0.3010936508871964px 0.6021873017743928px 0.6732658709773609px -1.25px rgba(0, 0, 0, 0.18), 1.1442666516217286px 2.288533303243457px 2.558658017412254px -2.5px rgba(0, 0, 0, 0.16), 5px 10px 11.180339887498945px -3.75px rgba(0, 0, 0, 0.06); cursor: pointer; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: center; padding: 8px; position: absolute; right: 4px; width: min-content; }`,
        `.framer-ENhNj .framer-18zt5u7 { align-content: center; align-items: center; background-color: #ffffff; border-bottom-left-radius: 99px; border-bottom-right-radius: 99px; border-top-left-radius: 99px; border-top-right-radius: 99px; bottom: 369px; box-shadow: 0.3010936508871964px 0.6021873017743928px 0.6732658709773609px -1.25px rgba(0, 0, 0, 0.18), 1.1442666516217286px 2.288533303243457px 2.558658017412254px -2.5px rgba(0, 0, 0, 0.16), 5px 10px 11.180339887498945px -3.75px rgba(0, 0, 0, 0.06); cursor: pointer; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: center; left: 4px; padding: 10px; position: absolute; width: min-content; }`,
        ...L,
        ...ke,
        ...R,
        ...k,
        ...B,
        ...I,
        ...Ce,
        `.framer-ENhNj[data-border="true"]::after, .framer-ENhNj [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        `@media (min-width: 1240px) and (max-width: 1439.98px) { .framer-ENhNj.framer-iazlq3 { height: 5905px; width: 1240px; } .framer-ENhNj .framer-50375q { gap: 28px; order: 0; } .framer-ENhNj .framer-1y7if0x, .framer-ENhNj .framer-1vo5dvt, .framer-ENhNj .framer-16vfli3, .framer-ENhNj .framer-ql7tu7, .framer-ENhNj .framer-1jy0obk, .framer-ENhNj .framer-7m7j8q, .framer-ENhNj .framer-1c33jyl { padding: 48px 62px 48px 62px; } .framer-ENhNj .framer-1nj00r7 { box-shadow: 0.3010936508871964px 0.6021873017743928px 0.6732658709773609px -1.25px rgba(232, 241, 255, 0.72), 1.1442666516217286px 2.288533303243457px 2.558658017412254px -2.5px rgba(232, 241, 255, 0.64), 5px 10px 11.180339887498945px -3.75px rgba(232, 241, 255, 0.25); } .framer-ENhNj .framer-1c3zg75, .framer-ENhNj .framer-1l34n7s { padding: 24px 0px 8px 0px; } .framer-ENhNj .framer-1u52f9b { bottom: 505px; } .framer-ENhNj .framer-1js7upi { bottom: 503px; } .framer-ENhNj .framer-1mvaio0 { bottom: 335px; } .framer-ENhNj .framer-18zt5u7 { bottom: 333px; } .framer-ENhNj .framer-5cz2y1 { align-self: unset; height: min-content; padding: 48px 62px 48px 62px; }}`,
        `@media (min-width: 810px) and (max-width: 1239.98px) { .framer-ENhNj.framer-iazlq3 { height: 5038px; width: 810px; } .framer-ENhNj .framer-50375q { gap: 24px; order: 0; } .framer-ENhNj .framer-1x4qfnv, .framer-ENhNj .framer-10ogx0u, .framer-ENhNj .framer-3yllhx { gap: 8px; } .framer-ENhNj .framer-1bay50m { bottom: 262px; } .framer-ENhNj .framer-62g97i { bottom: 260px; } .framer-ENhNj .framer-1dm43xl, .framer-ENhNj .framer-yum64d, .framer-ENhNj .framer-1y7if0x, .framer-ENhNj .framer-1vo5dvt, .framer-ENhNj .framer-ql7tu7, .framer-ENhNj .framer-1jy0obk, .framer-ENhNj .framer-7m7j8q, .framer-ENhNj .framer-1c33jyl { padding: 48px; } .framer-ENhNj .framer-1c3zg75, .framer-ENhNj .framer-1l34n7s { padding: 48px 0px 8px 0px; } .framer-ENhNj .framer-1u52f9b { bottom: 367px; } .framer-ENhNj .framer-1js7upi { bottom: 365px; } .framer-ENhNj .framer-16vfli3, .framer-ENhNj .framer-5cz2y1 { align-self: unset; height: min-content; padding: 48px; } .framer-ENhNj .framer-1tdidb3, .framer-ENhNj .framer-1ufmqp6 { width: 100%; } .framer-ENhNj .framer-1mvaio0 { bottom: 226px; } .framer-ENhNj .framer-18zt5u7 { bottom: 224px; }}`,
        `@media (max-width: 809.98px) { .framer-ENhNj.framer-iazlq3 { height: 4705px; width: 390px; } .framer-ENhNj .framer-xlugpt { gap: 16px; } .framer-ENhNj .framer-50375q { gap: 16px; order: 0; } .framer-ENhNj .framer-13e93n8, .framer-ENhNj .framer-1th5xi4, .framer-ENhNj .framer-1vyekh4, .framer-ENhNj .framer-r2eeta, .framer-ENhNj .framer-lmzd5g, .framer-ENhNj .framer-inv112, .framer-ENhNj .framer-9264xk, .framer-ENhNj .framer-k7oda3, .framer-ENhNj .framer-5cpi29 { gap: 8px; } .framer-ENhNj .framer-1x4qfnv, .framer-ENhNj .framer-10ogx0u, .framer-ENhNj .framer-3yllhx { gap: 4px; } .framer-ENhNj .framer-1bay50m, .framer-ENhNj .framer-62g97i { bottom: 175px; padding: 4px; } .framer-ENhNj .framer-1dm43xl, .framer-ENhNj .framer-yum64d, .framer-ENhNj .framer-1y7if0x, .framer-ENhNj .framer-16vfli3, .framer-ENhNj .framer-1jy0obk, .framer-ENhNj .framer-7m7j8q, .framer-ENhNj .framer-5cz2y1 { padding: 24px; } .framer-ENhNj .framer-1vo5dvt { align-self: stretch; height: 100%; padding: 24px; } .framer-ENhNj .framer-1c3zg75, .framer-ENhNj .framer-1l34n7s { gap: 8px; padding: 24px 0px 8px 0px; } .framer-ENhNj .framer-1u52f9b, .framer-ENhNj .framer-1js7upi { bottom: 256px; padding: 4px; } .framer-ENhNj .framer-ql7tu7, .framer-ENhNj .framer-1c33jyl { gap: 0px; padding: 24px; } .framer-ENhNj .framer-1mvaio0, .framer-ENhNj .framer-18zt5u7 { bottom: 121px; padding: 4px; }}`,
      ]),
      (Q = oe(Z, Be, `framer-ENhNj`)),
      (Q.displayName = `Ru / Portfolio 2 / Enrollments`),
      (Q.defaultProps = { height: 6691, width: 1440 }),
      w(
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
          ...W,
          ...G,
          ...q,
          ..._(ye),
          ..._(Ae),
          ..._(z),
          ..._(A),
          ..._(ge),
          ..._(P),
          ..._(we),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (Ve = {
        exports: {
          default: {
            type: `reactComponent`,
            name: `FramerVxhmcIrmF`,
            slots: [],
            annotations: {
              framerLayoutTemplateFlowEffect: `true`,
              framerAutoSizeImages: `true`,
              framerImmutableVariables: `true`,
              framerIntrinsicWidth: `1440`,
              framerDisplayContentsDiv: `false`,
              framerIntrinsicHeight: `6691`,
              framerResponsiveScreen: `true`,
              framerResolvesOwnDefaults: `true`,
              framerScrollSections: `{"mN6OChvT2":{"pattern":":mN6OChvT2","name":"основные-макеты"}}`,
              framerContractVersion: `1`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","fixed"]},"b5jePbHom":{"layout":["fixed","fixed"]},"CmtVUKUlt":{"layout":["fixed","fixed"]},"gA2CNKH2S":{"layout":["fixed","fixed"]}}}`,
              framerAcceptsLayoutTemplate: `true`,
              framerComponentViewportWidth: `true`,
              framerColorSyntax: `true`,
            },
          },
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
$();
export { Ve as __FramerMetadata__, Q as default, Pe as queryParamNames };
//# sourceMappingURL=0X7caMlrmyIQDLVbogM5FGknPu4qLd7aPWzzPJaNX0U.BfqgoXAj.mjs.map
