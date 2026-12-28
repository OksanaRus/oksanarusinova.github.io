import { t as e } from "./rolldown-runtime.CsN_8e7u.mjs";
import {
  A as t,
  C as n,
  P as r,
  b as i,
  c as ee,
  j as te,
  l as a,
  o,
  p as s,
  s as c,
  w as ne,
} from "./react.8GfpvW2z.mjs";
import {
  $ as re,
  A as l,
  L as u,
  M as d,
  Z as ie,
  _ as f,
  at as ae,
  c as p,
  dt as oe,
  gt as m,
  it as se,
  j as h,
  m as g,
  n as _,
  nt as ce,
  o as v,
  ot as le,
  p as y,
  r as b,
  st as ue,
  t as de,
  tt as fe,
  v as x,
  x as S,
} from "./framer.CgeXDXIF.mjs";
import { T as C, i as pe, o as me, t as w } from "./motion.DPgTyaSM.mjs";
import { i as T, n as E, r as D, t as he } from "./HjTx2_1Fe.CxvDGGVX.mjs";
import {
  a as ge,
  c as _e,
  d as O,
  f as k,
  g as A,
  h as j,
  i as M,
  l as ve,
  m as N,
  n as P,
  o as ye,
  p as be,
  r as F,
  s as I,
  t as xe,
  u as Se,
} from "./VZVtNjtEg.DbmXq4Bq.mjs";
import { n as Ce, t as L } from "./Video.Ce8zbiv9.mjs";
import { i as we, n as Te, r as R, t as z } from "./Ln7UnDpm7.DvGHeBRt.mjs";
import { i as Ee, n as De, r as Oe, t as ke } from "./nw1McxAOX.CYtdwPFo.mjs";
import { n as Ae, r as je } from "./TfvKxublX.c30_i3R5.mjs";
var B, V, H, U, W, G, K, q, J, Y, X, Z, Me, Ne, Pe, Q, Fe;
function $() {
  return ($ = e(() => {
    (c(),
      u(),
      w(),
      ne(),
      we(),
      Ce(),
      Te(),
      T(),
      A(),
      Ee(),
      k(),
      _e(),
      M(),
      Ae(),
      (B = l(R)),
      (V = l(z)),
      (H = m(C.div)),
      (U = l(L)),
      (W = {
        aCKCf7bn_: `(min-width: 1240px) and (max-width: 1439.98px)`,
        bBO16AQzs: `(min-width: 1440px)`,
        lfl3ObL5D: `(min-width: 810px) and (max-width: 1239.98px)`,
        lo_fquSvq: `(max-width: 809.98px)`,
      }),
      (G = []),
      (K = `framer-SxspM`),
      (q = {
        aCKCf7bn_: `framer-v-dgyxs0`,
        bBO16AQzs: `framer-v-9r7396`,
        lfl3ObL5D: `framer-v-wu4z7c`,
        lo_fquSvq: `framer-v-16rn5lv`,
      }),
      (J = (e, t, n) => (e && t ? `position` : n)),
      (Y = (e) => (Array.isArray(e) ? e.length > 0 : e != null && e !== ``)),
      (X = { Desktop: `bBO16AQzs`, Laptop: `aCKCf7bn_`, Phone: `lo_fquSvq`, Tablet: `lfl3ObL5D` }),
      (Z = ({ value: e }) =>
        se()
          ? null
          : /*#__PURE__*/ o(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (Me = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: X[r.variant] ?? r.variant ?? `bBO16AQzs`,
      })),
      (Ne = /*#__PURE__*/ s(function (e, s) {
        let c = i(null),
          ne = s ?? c;
        n();
        let { activeLocale: l, contentLocale: u, setLocale: oe } = ae(),
          m = re(),
          { style: se, className: h, layoutId: x, variant: w, ...T } = Me(e),
          E = te(() => je({}, u), [u]);
        le(E);
        let [D, _e] = ce(w, W, !1),
          O = S(K, xe, ke, ge, he, ve, be),
          k = t(v)?.isLayoutTemplate,
          A = !!t(me)?.transition?.layout,
          j = J(k, A),
          M = ue(`Am2tgD1GT`),
          N = i(null),
          { activeVariantCallback: P, delay: ye } = ie(void 0),
          F = ({ carouselNextPagecarousel_provider_id: e }) =>
            P(async (...t) => {
              if (e && (await e(...t)) === !1) return !1;
            }),
          I = ({ carouselPreviousPagecarousel_provider_id: e }) =>
            P(async (...t) => {
              if (e && (await e(...t)) === !1) return !1;
            });
        return (
          fe({}),
          /*#__PURE__*/ o(v.Provider, {
            value: {
              activeVariantId: D,
              humanReadableVariantMap: X,
              primaryVariantId: `bBO16AQzs`,
              variantClassNames: q,
            },
            children: /*#__PURE__*/ a(pe, {
              id: x ?? `TfvKxublX`,
              children: [
                /*#__PURE__*/ o(Z, { value: `html body { background: rgb(253, 251, 248); }` }),
                /*#__PURE__*/ o(C.div, {
                  ...T,
                  className: S(O, `framer-9r7396`, h),
                  ref: ne,
                  style: { ...se },
                  children: /*#__PURE__*/ a(C.div, {
                    className: `framer-1pvhoqv`,
                    layout: j,
                    children: [
                      /*#__PURE__*/ a(`div`, {
                        className: `framer-5t9997`,
                        children: [
                          /*#__PURE__*/ o(g, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ o(r, {
                              children: /*#__PURE__*/ o(`h1`, {
                                className: `framer-styles-preset-biwm4v`,
                                "data-styles-preset": `VZVtNjtEg`,
                                dir: `auto`,
                                children: `RTS (Real Time Settlement)`,
                              }),
                            }),
                            className: `framer-1rw2fmh`,
                            fonts: [`Inter`],
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                          /*#__PURE__*/ o(g, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ o(r, {
                              children: /*#__PURE__*/ o(`h3`, {
                                className: `framer-styles-preset-10e11rc`,
                                "data-styles-preset": `nw1McxAOX`,
                                dir: `auto`,
                                children: `ИИ-ассистенты для клинической документации и проверки страховых заявок`,
                              }),
                            }),
                            className: `framer-58yj0m`,
                            fonts: [`Inter`],
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                        ],
                      }),
                      /*#__PURE__*/ o(`div`, {
                        className: `framer-mjovsq`,
                        children: /*#__PURE__*/ o(g, {
                          __fromCanvasComponent: !0,
                          children: /*#__PURE__*/ a(r, {
                            children: [
                              /*#__PURE__*/ o(`p`, {
                                className: `framer-styles-preset-1byqvob`,
                                "data-styles-preset": `SJ03qI0x6`,
                                dir: `auto`,
                                children: `В 2025 году в Optum я проектировала два инструмента RTS (Real Time Settlement). `,
                              }),
                              /*#__PURE__*/ a(`ul`, {
                                className: `framer-styles-preset-1byqvob`,
                                "data-styles-preset": `SJ03qI0x6`,
                                dir: `auto`,
                                children: [
                                  /*#__PURE__*/ o(`li`, {
                                    "data-preset-tag": `p`,
                                    children: /*#__PURE__*/ a(`p`, {
                                      children: [
                                        /*#__PURE__*/ o(`strong`, { children: `Chart Advisor` }),
                                        ` помогает врачам оформлять медицинские карты на основе записи приёма или диктовки. `,
                                      ],
                                    }),
                                  }),
                                  /*#__PURE__*/ o(`li`, {
                                    "data-preset-tag": `p`,
                                    children: /*#__PURE__*/ a(`p`, {
                                      children: [
                                        /*#__PURE__*/ o(`strong`, { children: `Inquiry Advisor` }),
                                        ` выявляет риск отказа по страховой заявке до её отправки. `,
                                      ],
                                    }),
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ o(`p`, {
                                className: `framer-styles-preset-1byqvob`,
                                "data-styles-preset": `SJ03qI0x6`,
                                dir: `auto`,
                                children: `Вместе инструменты RTS автоматизируют рутинные задачи, минимизируют ошибки и повышают эффективность на всех этапах работы с документацией и оплатой. За первый квартал тестирования RTS мы снизили административную нагрузку и повысили скорость обработки страховых заявок на 28%, а количество отклонённых заявок снизилось до нуля.`,
                              }),
                            ],
                          }),
                          className: `framer-gerl`,
                          fonts: [`Inter`, `Inter-Bold`],
                          verticalAlignment: `top`,
                          withExternalLayout: !0,
                        }),
                      }),
                      /*#__PURE__*/ a(`div`, {
                        className: `framer-p1nexk`,
                        children: [
                          /*#__PURE__*/ o(g, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ o(r, {
                              children: /*#__PURE__*/ o(`h4`, {
                                className: `framer-styles-preset-hjfyj5`,
                                "data-styles-preset": `HjTx2_1Fe`,
                                dir: `auto`,
                                children: `Основные макеты`,
                              }),
                            }),
                            className: `framer-1g6v8un`,
                            fonts: [`Inter`],
                            id: M,
                            ref: N,
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                          /*#__PURE__*/ o(y, {
                            breakpoint: D,
                            overrides: {
                              lfl3ObL5D: { carouselEffectGap: `8px` },
                              lo_fquSvq: { carouselEffectGap: `4px` },
                            },
                            children: /*#__PURE__*/ a(H, {
                              carouselEffectAlign: `start`,
                              carouselEffectAutoPlay: !1,
                              carouselEffectControls: /*#__PURE__*/ o(de, {
                                children: ({
                                  carousel_active_item_index: e,
                                  carouselNextPage: t,
                                  carouselPreviousPage: n,
                                }) => {
                                  let r = Y(e);
                                  return /*#__PURE__*/ a(ee, {
                                    children: [
                                      r !== !1 &&
                                        /*#__PURE__*/ o(C.div, {
                                          className: `framer-m6076b`,
                                          "data-framer-name": `Next`,
                                          onTap: F({ carouselNextPagecarousel_provider_id: t }),
                                          children: /*#__PURE__*/ o(R, {
                                            animated: !1,
                                            BKVe8Pgvw: !0,
                                            className: `framer-pzr492`,
                                            fICyAUQY1: !0,
                                            layoutId: `vdu12y6CF`,
                                            lKf_CQTz5: !0,
                                          }),
                                        }),
                                      r !== !1 &&
                                        /*#__PURE__*/ o(C.div, {
                                          className: `framer-ycb0pc`,
                                          "data-framer-name": `Previous`,
                                          onTap: I({ carouselPreviousPagecarousel_provider_id: n }),
                                          children: /*#__PURE__*/ o(z, {
                                            animated: !1,
                                            BKVe8Pgvw: !0,
                                            className: `framer-15si7nr`,
                                            fICyAUQY1: !0,
                                            layoutId: `DMaIxgBbY`,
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
                              className: `framer-1aw67tu`,
                              children: [
                                /*#__PURE__*/ o(f, {
                                  height: `auto`,
                                  width: `90%`,
                                  children: /*#__PURE__*/ a(`div`, {
                                    className: `framer-16ys9om`,
                                    children: [
                                      /*#__PURE__*/ o(g, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ o(r, {
                                          children: /*#__PURE__*/ a(`p`, {
                                            className: `framer-styles-preset-1byqvob`,
                                            "data-styles-preset": `SJ03qI0x6`,
                                            dir: `auto`,
                                            children: [
                                              /*#__PURE__*/ o(`strong`, {
                                                children: `Рабочий экран врача.`,
                                              }),
                                              ` На главной странице врач видит расписание на день и карточку следующего пациента, из которой можно открыть медкарту для подготовки или начать запись приёма.`,
                                            ],
                                          }),
                                        }),
                                        className: `framer-vpknxf`,
                                        fonts: [`Inter`, `Inter-Bold`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ o(y, {
                                        breakpoint: D,
                                        overrides: {
                                          lfl3ObL5D: {
                                            background: {
                                              alt: ``,
                                              fit: `fill`,
                                              intrinsicHeight: 670,
                                              intrinsicWidth: 1028,
                                              loading: d((m?.y || 0) + 950.2),
                                              pixelHeight: 670,
                                              pixelWidth: 1028,
                                              positionX: `left`,
                                              positionY: `top`,
                                              sizes: `calc((min(${m?.width || `100vw`}, 1472px) * 0.9 - 96px) * 0.9989)`,
                                              src: `../../assets/images/JDtVA3IkgMzwoHtnqET1xJRmsXI.png`,
                                              srcSet: `../../assets/images/JDtVA3IkgMzwoHtnqET1xJRmsXI-2578b5.png 512w,../../assets/images/JDtVA3IkgMzwoHtnqET1xJRmsXI-4acf69.png 1024w,../../assets/images/JDtVA3IkgMzwoHtnqET1xJRmsXI.png 1028w`,
                                            },
                                          },
                                          lo_fquSvq: {
                                            background: {
                                              alt: ``,
                                              fit: `fill`,
                                              intrinsicHeight: 670,
                                              intrinsicWidth: 1028,
                                              loading: d((m?.y || 0) + 918.2),
                                              pixelHeight: 670,
                                              pixelWidth: 1028,
                                              positionX: `left`,
                                              positionY: `top`,
                                              sizes: `calc((min(${m?.width || `100vw`}, 1472px) * 0.9 - 48px) * 0.9989)`,
                                              src: `../../assets/images/JDtVA3IkgMzwoHtnqET1xJRmsXI.png`,
                                              srcSet: `../../assets/images/JDtVA3IkgMzwoHtnqET1xJRmsXI-2578b5.png 512w,../../assets/images/JDtVA3IkgMzwoHtnqET1xJRmsXI-4acf69.png 1024w,../../assets/images/JDtVA3IkgMzwoHtnqET1xJRmsXI.png 1028w`,
                                            },
                                          },
                                        },
                                        children: /*#__PURE__*/ o(p, {
                                          background: {
                                            alt: ``,
                                            fit: `fill`,
                                            intrinsicHeight: 670,
                                            intrinsicWidth: 1028,
                                            loading: d((m?.y || 0) + 950.2),
                                            pixelHeight: 670,
                                            pixelWidth: 1028,
                                            positionX: `left`,
                                            positionY: `top`,
                                            sizes: `calc((min(${m?.width || `100vw`}, 1472px) * 0.9 - 196px) * 0.9989)`,
                                            src: `../../assets/images/JDtVA3IkgMzwoHtnqET1xJRmsXI.png`,
                                            srcSet: `../../assets/images/JDtVA3IkgMzwoHtnqET1xJRmsXI-2578b5.png 512w,../../assets/images/JDtVA3IkgMzwoHtnqET1xJRmsXI-4acf69.png 1024w,../../assets/images/JDtVA3IkgMzwoHtnqET1xJRmsXI.png 1028w`,
                                          },
                                          className: `framer-1pkeism`,
                                          draggable: `false`,
                                          fitImageDimension: `height`,
                                        }),
                                      }),
                                    ],
                                  }),
                                }),
                                /*#__PURE__*/ o(f, {
                                  height: `auto`,
                                  width: `90%`,
                                  children: /*#__PURE__*/ a(`div`, {
                                    className: `framer-1q3m6l7`,
                                    children: [
                                      /*#__PURE__*/ o(g, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ o(r, {
                                          children: /*#__PURE__*/ a(`p`, {
                                            className: `framer-styles-preset-1byqvob`,
                                            "data-styles-preset": `SJ03qI0x6`,
                                            dir: `auto`,
                                            children: [
                                              /*#__PURE__*/ o(`strong`, {
                                                children: `Черновик медицинской записи.`,
                                              }),
                                              ` Chart Advisor формирует структурированную запись по итогам приёма и отмечает, какие данные врачу нужно проверить или дополнить перед утверждением.`,
                                            ],
                                          }),
                                        }),
                                        className: `framer-1x7z1ft`,
                                        fonts: [`Inter`, `Inter-Bold`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ o(y, {
                                        breakpoint: D,
                                        overrides: {
                                          lfl3ObL5D: {
                                            background: {
                                              alt: ``,
                                              fit: `fill`,
                                              intrinsicHeight: 653,
                                              intrinsicWidth: 982,
                                              loading: d((m?.y || 0) + 950.2),
                                              pixelHeight: 653,
                                              pixelWidth: 982,
                                              positionX: `left`,
                                              positionY: `top`,
                                              sizes: `calc((min(${m?.width || `100vw`}, 1472px) * 0.9 - 96px) * 0.9989)`,
                                              src: `../../assets/images/orawJj5QwnoaBDViMaHuHarcVY.png`,
                                              srcSet: `../../assets/images/orawJj5QwnoaBDViMaHuHarcVY-e3858c.png 512w,../../assets/images/orawJj5QwnoaBDViMaHuHarcVY.png 982w`,
                                            },
                                          },
                                          lo_fquSvq: {
                                            background: {
                                              alt: ``,
                                              fit: `fill`,
                                              intrinsicHeight: 653,
                                              intrinsicWidth: 982,
                                              loading: d((m?.y || 0) + 918.2),
                                              pixelHeight: 653,
                                              pixelWidth: 982,
                                              positionX: `left`,
                                              positionY: `top`,
                                              sizes: `calc((min(${m?.width || `100vw`}, 1472px) * 0.9 - 48px) * 0.9989)`,
                                              src: `../../assets/images/orawJj5QwnoaBDViMaHuHarcVY.png`,
                                              srcSet: `../../assets/images/orawJj5QwnoaBDViMaHuHarcVY-e3858c.png 512w,../../assets/images/orawJj5QwnoaBDViMaHuHarcVY.png 982w`,
                                            },
                                          },
                                        },
                                        children: /*#__PURE__*/ o(p, {
                                          background: {
                                            alt: ``,
                                            fit: `fill`,
                                            intrinsicHeight: 653,
                                            intrinsicWidth: 982,
                                            loading: d((m?.y || 0) + 950.2),
                                            pixelHeight: 653,
                                            pixelWidth: 982,
                                            positionX: `left`,
                                            positionY: `top`,
                                            sizes: `calc((min(${m?.width || `100vw`}, 1472px) * 0.9 - 196px) * 0.9989)`,
                                            src: `../../assets/images/orawJj5QwnoaBDViMaHuHarcVY.png`,
                                            srcSet: `../../assets/images/orawJj5QwnoaBDViMaHuHarcVY-e3858c.png 512w,../../assets/images/orawJj5QwnoaBDViMaHuHarcVY.png 982w`,
                                          },
                                          className: `framer-gcul4n`,
                                          draggable: `false`,
                                          fitImageDimension: `height`,
                                        }),
                                      }),
                                    ],
                                  }),
                                }),
                                /*#__PURE__*/ o(f, {
                                  height: `auto`,
                                  width: `90%`,
                                  children: /*#__PURE__*/ a(`div`, {
                                    className: `framer-1yb9nl`,
                                    children: [
                                      /*#__PURE__*/ o(g, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ o(r, {
                                          children: /*#__PURE__*/ a(`p`, {
                                            className: `framer-styles-preset-1byqvob`,
                                            "data-styles-preset": `SJ03qI0x6`,
                                            dir: `auto`,
                                            children: [
                                              /*#__PURE__*/ o(`strong`, {
                                                children: `Расчёт с пациентом после приёма.`,
                                              }),
                                              ` Для заявок, которые, по прогнозу системы, пройдут проверку, экран Checkout показывает ожидаемую выплату страховой компании и сумму к оплате пациентом.`,
                                            ],
                                          }),
                                        }),
                                        className: `framer-6rgcm`,
                                        fonts: [`Inter`, `Inter-Bold`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ o(y, {
                                        breakpoint: D,
                                        overrides: {
                                          aCKCf7bn_: {
                                            background: {
                                              alt: ``,
                                              fit: `fit`,
                                              intrinsicHeight: 632,
                                              intrinsicWidth: 966,
                                              loading: d((m?.y || 0) + 950.2),
                                              pixelHeight: 632,
                                              pixelWidth: 966,
                                              positionX: `left`,
                                              positionY: `top`,
                                              sizes: `calc((min(${m?.width || `100vw`}, 1472px) * 0.9 - 124px) * 0.9989)`,
                                              src: `../../assets/images/2fWnyAQOZUJAyHpbTCjvxROF5Fs.png`,
                                              srcSet: `../../assets/images/2fWnyAQOZUJAyHpbTCjvxROF5Fs-33a753.png 512w,../../assets/images/2fWnyAQOZUJAyHpbTCjvxROF5Fs.png 966w`,
                                            },
                                          },
                                          lfl3ObL5D: {
                                            background: {
                                              alt: ``,
                                              fit: `fit`,
                                              intrinsicHeight: 632,
                                              intrinsicWidth: 966,
                                              loading: d((m?.y || 0) + 950.2),
                                              pixelHeight: 632,
                                              pixelWidth: 966,
                                              positionX: `left`,
                                              positionY: `top`,
                                              sizes: `calc((min(${m?.width || `100vw`}, 1472px) * 0.9 - 96px) * 0.9989)`,
                                              src: `../../assets/images/2fWnyAQOZUJAyHpbTCjvxROF5Fs.png`,
                                              srcSet: `../../assets/images/2fWnyAQOZUJAyHpbTCjvxROF5Fs-33a753.png 512w,../../assets/images/2fWnyAQOZUJAyHpbTCjvxROF5Fs.png 966w`,
                                            },
                                          },
                                          lo_fquSvq: {
                                            background: {
                                              alt: ``,
                                              fit: `fit`,
                                              intrinsicHeight: 632,
                                              intrinsicWidth: 966,
                                              loading: d((m?.y || 0) + 918.2),
                                              pixelHeight: 632,
                                              pixelWidth: 966,
                                              positionX: `left`,
                                              positionY: `top`,
                                              sizes: `calc((min(${m?.width || `100vw`}, 1472px) * 0.9 - 48px) * 0.9989)`,
                                              src: `../../assets/images/2fWnyAQOZUJAyHpbTCjvxROF5Fs.png`,
                                              srcSet: `../../assets/images/2fWnyAQOZUJAyHpbTCjvxROF5Fs-33a753.png 512w,../../assets/images/2fWnyAQOZUJAyHpbTCjvxROF5Fs.png 966w`,
                                            },
                                          },
                                        },
                                        children: /*#__PURE__*/ o(p, {
                                          background: {
                                            alt: ``,
                                            fit: `fit`,
                                            intrinsicHeight: 632,
                                            intrinsicWidth: 966,
                                            loading: d((m?.y || 0) + 950.2),
                                            pixelHeight: 632,
                                            pixelWidth: 966,
                                            positionX: `left`,
                                            positionY: `top`,
                                            sizes: `calc((min(${m?.width || `100vw`}, 1472px) * 0.9 - 196px) * 0.9989)`,
                                            src: `../../assets/images/2fWnyAQOZUJAyHpbTCjvxROF5Fs.png`,
                                            srcSet: `../../assets/images/2fWnyAQOZUJAyHpbTCjvxROF5Fs-33a753.png 512w,../../assets/images/2fWnyAQOZUJAyHpbTCjvxROF5Fs.png 966w`,
                                          },
                                          className: `framer-134lonl`,
                                          draggable: `false`,
                                          fitImageDimension: `height`,
                                        }),
                                      }),
                                    ],
                                  }),
                                }),
                                /*#__PURE__*/ o(f, {
                                  height: `auto`,
                                  width: `90%`,
                                  children: /*#__PURE__*/ a(`div`, {
                                    className: `framer-h51ly9`,
                                    children: [
                                      /*#__PURE__*/ o(g, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ o(r, {
                                          children: /*#__PURE__*/ a(`p`, {
                                            className: `framer-styles-preset-1byqvob`,
                                            "data-styles-preset": `SJ03qI0x6`,
                                            dir: `auto`,
                                            children: [
                                              /*#__PURE__*/ o(`strong`, {
                                                children: `Рабочий список заявок с риском отказа.`,
                                              }),
                                              ` Inquiry Advisor выделяет заявки, которые страховая компания может отклонить, и показывает категории риска, чтобы специалист мог определить, какие заявки проверить в первую очередь.`,
                                            ],
                                          }),
                                        }),
                                        className: `framer-9tp2lj`,
                                        fonts: [`Inter`, `Inter-Bold`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ o(y, {
                                        breakpoint: D,
                                        overrides: {
                                          lfl3ObL5D: {
                                            background: {
                                              alt: ``,
                                              fit: `fit`,
                                              intrinsicHeight: 1664,
                                              intrinsicWidth: 2560,
                                              loading: d((m?.y || 0) + 950.2),
                                              pixelHeight: 1664,
                                              pixelWidth: 2560,
                                              positionX: `left`,
                                              positionY: `top`,
                                              sizes: `calc((min(${m?.width || `100vw`}, 1472px) * 0.9 - 96px) * 0.9989)`,
                                              src: `../../assets/images/cAhf7gUNkORzc8epo8YZylYvyI-051d44.png`,
                                              srcSet: `../../assets/images/cAhf7gUNkORzc8epo8YZylYvyI-05e88d.png 512w,../../assets/images/cAhf7gUNkORzc8epo8YZylYvyI-6f9cba.png 1024w,../../assets/images/cAhf7gUNkORzc8epo8YZylYvyI.png 2048w,../../assets/images/cAhf7gUNkORzc8epo8YZylYvyI-051d44.png 2560w`,
                                            },
                                          },
                                          lo_fquSvq: {
                                            background: {
                                              alt: ``,
                                              fit: `fit`,
                                              intrinsicHeight: 1664,
                                              intrinsicWidth: 2560,
                                              loading: d((m?.y || 0) + 918.2),
                                              pixelHeight: 1664,
                                              pixelWidth: 2560,
                                              positionX: `left`,
                                              positionY: `top`,
                                              sizes: `calc((min(${m?.width || `100vw`}, 1472px) * 0.9 - 48px) * 0.9989)`,
                                              src: `../../assets/images/cAhf7gUNkORzc8epo8YZylYvyI-051d44.png`,
                                              srcSet: `../../assets/images/cAhf7gUNkORzc8epo8YZylYvyI-05e88d.png 512w,../../assets/images/cAhf7gUNkORzc8epo8YZylYvyI-6f9cba.png 1024w,../../assets/images/cAhf7gUNkORzc8epo8YZylYvyI.png 2048w,../../assets/images/cAhf7gUNkORzc8epo8YZylYvyI-051d44.png 2560w`,
                                            },
                                          },
                                        },
                                        children: /*#__PURE__*/ o(p, {
                                          background: {
                                            alt: ``,
                                            fit: `fit`,
                                            intrinsicHeight: 1664,
                                            intrinsicWidth: 2560,
                                            loading: d((m?.y || 0) + 950.2),
                                            pixelHeight: 1664,
                                            pixelWidth: 2560,
                                            positionX: `left`,
                                            positionY: `top`,
                                            sizes: `calc((min(${m?.width || `100vw`}, 1472px) * 0.9 - 196px) * 0.9989)`,
                                            src: `../../assets/images/cAhf7gUNkORzc8epo8YZylYvyI-051d44.png`,
                                            srcSet: `../../assets/images/cAhf7gUNkORzc8epo8YZylYvyI-05e88d.png 512w,../../assets/images/cAhf7gUNkORzc8epo8YZylYvyI-6f9cba.png 1024w,../../assets/images/cAhf7gUNkORzc8epo8YZylYvyI.png 2048w,../../assets/images/cAhf7gUNkORzc8epo8YZylYvyI-051d44.png 2560w`,
                                          },
                                          className: `framer-1alwknh`,
                                          draggable: `false`,
                                          fitImageDimension: `height`,
                                        }),
                                      }),
                                    ],
                                  }),
                                }),
                                /*#__PURE__*/ o(f, {
                                  height: `auto`,
                                  width: `90%`,
                                  children: /*#__PURE__*/ a(`div`, {
                                    className: `framer-tot2tk`,
                                    children: [
                                      /*#__PURE__*/ o(g, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ o(r, {
                                          children: /*#__PURE__*/ a(`p`, {
                                            className: `framer-styles-preset-1byqvob`,
                                            "data-styles-preset": `SJ03qI0x6`,
                                            dir: `auto`,
                                            children: [
                                              /*#__PURE__*/ o(`strong`, {
                                                children: `Карточка заявки с риском отказа.`,
                                              }),
                                              ` В карточке специалист видит причину возможного отказа и рекомендации, какие данные уточнить или исправить до отправки заявки в страховую компанию.`,
                                            ],
                                          }),
                                        }),
                                        className: `framer-wgtcd7`,
                                        fonts: [`Inter`, `Inter-Bold`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ o(y, {
                                        breakpoint: D,
                                        overrides: {
                                          lfl3ObL5D: {
                                            background: {
                                              alt: ``,
                                              fit: `fit`,
                                              intrinsicHeight: 841,
                                              intrinsicWidth: 1176,
                                              loading: d((m?.y || 0) + 950.2),
                                              pixelHeight: 841,
                                              pixelWidth: 1176,
                                              positionX: `left`,
                                              positionY: `top`,
                                              sizes: `calc((min(${m?.width || `100vw`}, 1472px) * 0.9 - 96px) * 0.9989)`,
                                              src: `../../assets/images/2LqIGxJFzc5wIZzgghVnrxwk.png`,
                                              srcSet: `../../assets/images/2LqIGxJFzc5wIZzgghVnrxwk-907d63.png 512w,../../assets/images/2LqIGxJFzc5wIZzgghVnrxwk-1b13f5.png 1024w,../../assets/images/2LqIGxJFzc5wIZzgghVnrxwk.png 1176w`,
                                            },
                                          },
                                          lo_fquSvq: {
                                            background: {
                                              alt: ``,
                                              fit: `fit`,
                                              intrinsicHeight: 841,
                                              intrinsicWidth: 1176,
                                              loading: d((m?.y || 0) + 918.2),
                                              pixelHeight: 841,
                                              pixelWidth: 1176,
                                              positionX: `left`,
                                              positionY: `top`,
                                              sizes: `calc((min(${m?.width || `100vw`}, 1472px) * 0.9 - 48px) * 0.9989)`,
                                              src: `../../assets/images/2LqIGxJFzc5wIZzgghVnrxwk.png`,
                                              srcSet: `../../assets/images/2LqIGxJFzc5wIZzgghVnrxwk-907d63.png 512w,../../assets/images/2LqIGxJFzc5wIZzgghVnrxwk-1b13f5.png 1024w,../../assets/images/2LqIGxJFzc5wIZzgghVnrxwk.png 1176w`,
                                            },
                                          },
                                        },
                                        children: /*#__PURE__*/ o(p, {
                                          background: {
                                            alt: ``,
                                            fit: `fit`,
                                            intrinsicHeight: 841,
                                            intrinsicWidth: 1176,
                                            loading: d((m?.y || 0) + 950.2),
                                            pixelHeight: 841,
                                            pixelWidth: 1176,
                                            positionX: `left`,
                                            positionY: `top`,
                                            sizes: `calc((min(${m?.width || `100vw`}, 1472px) * 0.9 - 196px) * 0.9989)`,
                                            src: `../../assets/images/2LqIGxJFzc5wIZzgghVnrxwk.png`,
                                            srcSet: `../../assets/images/2LqIGxJFzc5wIZzgghVnrxwk-907d63.png 512w,../../assets/images/2LqIGxJFzc5wIZzgghVnrxwk-1b13f5.png 1024w,../../assets/images/2LqIGxJFzc5wIZzgghVnrxwk.png 1176w`,
                                          },
                                          className: `framer-axpj1j`,
                                          draggable: `false`,
                                          fitImageDimension: `height`,
                                        }),
                                      }),
                                    ],
                                  }),
                                }),
                              ],
                            }),
                          }),
                        ],
                      }),
                      /*#__PURE__*/ a(`div`, {
                        className: `framer-i2equo`,
                        children: [
                          /*#__PURE__*/ o(g, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ o(r, {
                              children: /*#__PURE__*/ o(`h2`, {
                                className: `framer-styles-preset-3dwu7q`,
                                "data-styles-preset": `PGHdwUOna`,
                                dir: `auto`,
                                children: /*#__PURE__*/ o(`strong`, { children: `Задача` }),
                              }),
                            }),
                            className: `framer-1r14zut`,
                            fonts: [`Inter`, `Inter-Bold`],
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                          /*#__PURE__*/ o(g, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ o(r, {
                              children: /*#__PURE__*/ o(`p`, {
                                className: `framer-styles-preset-1byqvob`,
                                "data-styles-preset": `SJ03qI0x6`,
                                dir: `auto`,
                                children: `У нас было две недели, чтобы спроектировать прототип полного рабочего сценария Chart Advisor и на его основе создать дизайн-систему для всех остальных продуктов RTS. Бен, наш UI-дизайнер, создал оригинальный визуал. А я работала над интеграцией его визуальных решений в наши вайрфреймы и дизайн-систему.`,
                              }),
                            }),
                            className: `framer-76ntqa`,
                            fonts: [`Inter`],
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                        ],
                      }),
                      /*#__PURE__*/ a(`div`, {
                        className: `framer-ogdimq`,
                        children: [
                          /*#__PURE__*/ o(g, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ o(r, {
                              children: /*#__PURE__*/ o(`h2`, {
                                className: `framer-styles-preset-3dwu7q`,
                                "data-styles-preset": `PGHdwUOna`,
                                dir: `auto`,
                                children: /*#__PURE__*/ o(`strong`, { children: `Моя роль` }),
                              }),
                            }),
                            className: `framer-k9crmj`,
                            fonts: [`Inter`, `Inter-Bold`],
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                          /*#__PURE__*/ o(g, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ o(r, {
                              children: /*#__PURE__*/ o(`p`, {
                                className: `framer-styles-preset-1byqvob`,
                                "data-styles-preset": `SJ03qI0x6`,
                                dir: `auto`,
                                children: `Я работала над Chart Advisor и Inquiry Advisor в роли старшего UX-дизайнера в сотрудничестве с продакт-менеджером и UI-дизайнером. `,
                              }),
                            }),
                            className: `framer-1uyss3f`,
                            fonts: [`Inter`],
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                        ],
                      }),
                      /*#__PURE__*/ a(`div`, {
                        className: `framer-1n9v6q3`,
                        children: [
                          /*#__PURE__*/ o(g, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ o(r, {
                              children: /*#__PURE__*/ o(`h2`, {
                                className: `framer-styles-preset-3dwu7q`,
                                "data-styles-preset": `PGHdwUOna`,
                                dir: `auto`,
                                children: `Ключевые UX-решения`,
                              }),
                            }),
                            className: `framer-150krc5`,
                            fonts: [`Inter`],
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                          /*#__PURE__*/ o(g, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ o(r, {
                              children: /*#__PURE__*/ a(`ul`, {
                                className: `framer-styles-preset-1byqvob`,
                                "data-styles-preset": `SJ03qI0x6`,
                                dir: `auto`,
                                children: [
                                  /*#__PURE__*/ o(`li`, {
                                    "data-preset-tag": `p`,
                                    children: /*#__PURE__*/ a(`p`, {
                                      children: [
                                        /*#__PURE__*/ o(`strong`, {
                                          children: `Сохранили привычную последовательность работы врача.`,
                                        }),
                                        ` Chart Advisor начинается с расписания на день. Врач может открыть карту следующего пациента, подготовиться к визиту, запустить запись приёма и затем проверить черновик. Знакомая последовательность помогает быстрее освоить продукт.`,
                                      ],
                                    }),
                                  }),
                                  /*#__PURE__*/ o(`li`, {
                                    "data-preset-tag": `p`,
                                    children: /*#__PURE__*/ a(`p`, {
                                      children: [
                                        /*#__PURE__*/ o(`strong`, {
                                          children: `Вывели подсказки ИИ туда, где нужно принять решение.`,
                                        }),
                                        ` В медицинской записи Chart Advisor отмечает недостающие сведения, а в списке страховых заявок Inquiry Advisor выделяет заявки с риском отказа. Врач утверждает итоговую запись, а специалист по заявкам видит причину возможного отказа и может исправить данные до отправки.`,
                                      ],
                                    }),
                                  }),
                                  /*#__PURE__*/ o(`li`, {
                                    "data-preset-tag": `p`,
                                    children: /*#__PURE__*/ a(`p`, {
                                      children: [
                                        /*#__PURE__*/ o(`strong`, {
                                          children: `Сократили путь от обзора к действию.`,
                                        }),
                                        ` В расписании действия для ближайшего приёма доступны прямо из карточки пациента. В списке заявок видно, какие из них требуют внимания, а подробности и рекомендации открываются в карточке конкретной заявки.`,
                                      ],
                                    }),
                                  }),
                                  /*#__PURE__*/ o(`li`, {
                                    "data-preset-tag": `p`,
                                    children: /*#__PURE__*/ a(`p`, {
                                      children: [
                                        /*#__PURE__*/ o(`strong`, {
                                          children: `Заложили общие компоненты уже на этапе прототипа.`,
                                        }),
                                        ` Взяли за основу визуальные решения Chart Advisor и собрали первую версию дизайн-системы, чтобы переносить знакомые элементы и способы взаимодействия в другие продукты RTS.`,
                                      ],
                                    }),
                                  }),
                                ],
                              }),
                            }),
                            className: `framer-1x4mw62`,
                            fonts: [`Inter`, `Inter-Bold`],
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                        ],
                      }),
                      /*#__PURE__*/ a(`div`, {
                        className: `framer-tstw2e`,
                        children: [
                          /*#__PURE__*/ o(g, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ o(r, {
                              children: /*#__PURE__*/ o(`h2`, {
                                className: `framer-styles-preset-3dwu7q`,
                                "data-styles-preset": `PGHdwUOna`,
                                dir: `auto`,
                                children: /*#__PURE__*/ o(`strong`, { children: `Инструменты` }),
                              }),
                            }),
                            className: `framer-869ogm`,
                            fonts: [`Inter`, `Inter-Bold`],
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                          /*#__PURE__*/ o(g, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ o(r, {
                              children: /*#__PURE__*/ a(`ul`, {
                                className: `framer-styles-preset-1byqvob`,
                                "data-styles-preset": `SJ03qI0x6`,
                                dir: `auto`,
                                children: [
                                  /*#__PURE__*/ o(`li`, {
                                    "data-preset-tag": `p`,
                                    children: /*#__PURE__*/ a(`p`, {
                                      children: [
                                        /*#__PURE__*/ o(`strong`, { children: `Figma` }),
                                        `: для создания макетов и прототипов.`,
                                      ],
                                    }),
                                  }),
                                  /*#__PURE__*/ o(`li`, {
                                    "data-preset-tag": `p`,
                                    children: /*#__PURE__*/ a(`p`, {
                                      children: [
                                        /*#__PURE__*/ o(`strong`, { children: `FigJam` }),
                                        `: для совместной работы, сбора идей и анализа интервью с пользователями.`,
                                      ],
                                    }),
                                  }),
                                  /*#__PURE__*/ o(`li`, {
                                    "data-preset-tag": `p`,
                                    children: /*#__PURE__*/ a(`p`, {
                                      children: [
                                        /*#__PURE__*/ o(`strong`, { children: `Microsoft Loop` }),
                                        `: для ведения документации, координации команды и организации рабочего процесса.`,
                                      ],
                                    }),
                                  }),
                                ],
                              }),
                            }),
                            className: `framer-1k3n61z`,
                            fonts: [`Inter`, `Inter-Bold`],
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                        ],
                      }),
                      /*#__PURE__*/ a(`div`, {
                        className: `framer-1b677mc`,
                        children: [
                          /*#__PURE__*/ o(`div`, {
                            className: `framer-edpe2p`,
                            "data-border": !0,
                            "data-framer-name": `Research section header`,
                            children: /*#__PURE__*/ o(y, {
                              breakpoint: D,
                              overrides: {
                                aCKCf7bn_: {
                                  children: /*#__PURE__*/ o(r, {
                                    children: /*#__PURE__*/ o(`h2`, {
                                      className: `framer-styles-preset-11y4hc6`,
                                      "data-styles-preset": `rqtijZVQm`,
                                      dir: `auto`,
                                      children: /*#__PURE__*/ o(`strong`, {
                                        children: `Chart Advisor`,
                                      }),
                                    }),
                                  }),
                                },
                                lfl3ObL5D: {
                                  children: /*#__PURE__*/ o(r, {
                                    children: /*#__PURE__*/ o(`h2`, {
                                      className: `framer-styles-preset-11y4hc6`,
                                      "data-styles-preset": `rqtijZVQm`,
                                      dir: `auto`,
                                      children: /*#__PURE__*/ o(`strong`, {
                                        children: `Chart Advisor`,
                                      }),
                                    }),
                                  }),
                                },
                                lo_fquSvq: {
                                  children: /*#__PURE__*/ o(r, {
                                    children: /*#__PURE__*/ o(`h2`, {
                                      className: `framer-styles-preset-11y4hc6`,
                                      "data-styles-preset": `rqtijZVQm`,
                                      dir: `auto`,
                                      children: /*#__PURE__*/ o(`strong`, {
                                        children: `Chart Advisor`,
                                      }),
                                    }),
                                  }),
                                },
                              },
                              children: /*#__PURE__*/ o(g, {
                                __fromCanvasComponent: !0,
                                children: /*#__PURE__*/ o(r, {
                                  children: /*#__PURE__*/ o(`h2`, {
                                    className: `framer-styles-preset-ergzw6`,
                                    "data-styles-preset": `nqXGltZbU`,
                                    dir: `auto`,
                                    children: /*#__PURE__*/ o(`strong`, {
                                      children: `Chart Advisor`,
                                    }),
                                  }),
                                }),
                                className: `framer-7jp35n`,
                                fonts: [`Inter`, `Inter-Bold`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                            }),
                          }),
                          /*#__PURE__*/ o(g, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ a(r, {
                              children: [
                                /*#__PURE__*/ o(`p`, {
                                  className: `framer-styles-preset-1byqvob`,
                                  "data-styles-preset": `SJ03qI0x6`,
                                  dir: `auto`,
                                  children: `Chart Advisor это ключевой продукт RTS, который помогает врачам создавать и систематизировать клинические записи. Врач может записать приём или надиктовать заметки, а ИИ на их основе формирует структурированный черновик в нужном формате. Это сокращает время на оформление документации после каждого приёма.`,
                                }),
                                /*#__PURE__*/ o(`p`, {
                                  className: `framer-styles-preset-1byqvob`,
                                  "data-styles-preset": `SJ03qI0x6`,
                                  dir: `auto`,
                                  children: `Мы спроектировали Chart Advisor так, чтобы ИИ брал на себя рутинную подготовку документации, а врач проверял и утверждал итоговую запись. Принцип постепенного раскрытия информации позволяет просматривать и редактировать черновик по разделам. Подсказки и предупреждения появляются там, где нужно уточнить или исправить данные. Система предлагает медицинские коды только после того, как врач завершит работу над записью.`,
                                }),
                              ],
                            }),
                            className: `framer-1lbu9y6`,
                            fonts: [`Inter`],
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                          /*#__PURE__*/ a(`div`, {
                            className: `framer-m3isk4`,
                            children: [
                              /*#__PURE__*/ o(g, {
                                __fromCanvasComponent: !0,
                                children: /*#__PURE__*/ o(r, {
                                  children: /*#__PURE__*/ o(`h2`, {
                                    className: `framer-styles-preset-3dwu7q`,
                                    "data-styles-preset": `PGHdwUOna`,
                                    dir: `auto`,
                                    children: /*#__PURE__*/ o(`strong`, {
                                      children: `Прототип Chart Advisor`,
                                    }),
                                  }),
                                }),
                                className: `framer-hd7al4`,
                                fonts: [`Inter`, `Inter-Bold`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                              /*#__PURE__*/ o(g, {
                                __fromCanvasComponent: !0,
                                children: /*#__PURE__*/ a(r, {
                                  children: [
                                    /*#__PURE__*/ o(`p`, {
                                      className: `framer-styles-preset-1byqvob`,
                                      "data-styles-preset": `SJ03qI0x6`,
                                      dir: `auto`,
                                      children: `Врач начинает работу с расписания на день, где выделен ближайший приём. С согласия пациента врач может записать разговор. Если пациент отказывается от записи, врач может надиктовать или ввести заметки вручную после приёма.`,
                                    }),
                                    /*#__PURE__*/ o(`p`, {
                                      className: `framer-styles-preset-1byqvob`,
                                      "data-styles-preset": `SJ03qI0x6`,
                                      dir: `auto`,
                                      children: `Chart Advisor формирует структурированный черновик на основе записи приёма или заметок и отмечает сведения, которые нужно проверить. Врач редактирует медицинскую запись, выбирает подходящий код для выставления счёта и отправляет запись на оплату.`,
                                    }),
                                  ],
                                }),
                                className: `framer-lch9v8`,
                                fonts: [`Inter`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                              /*#__PURE__*/ o(_, {
                                children: /*#__PURE__*/ o(b, {
                                  className: `framer-1y1fbr3-container`,
                                  isAuthoredByUser: !0,
                                  isModuleExternal: !0,
                                  nodeId: `jruknsU2p`,
                                  scopeId: `TfvKxublX`,
                                  children: /*#__PURE__*/ o(L, {
                                    backgroundColor: `rgba(0, 0, 0, 0)`,
                                    borderRadius: 4,
                                    bottomLeftRadius: 4,
                                    bottomRightRadius: 4,
                                    controls: !0,
                                    height: `100%`,
                                    id: `jruknsU2p`,
                                    isMixedBorderRadius: !1,
                                    layoutId: `jruknsU2p`,
                                    loop: !1,
                                    muted: !1,
                                    objectFit: `scale-down`,
                                    playing: !0,
                                    posterEnabled: !1,
                                    srcFile: `../../assets/misc/A0gpAJiVvoGjjXOENoPJcLpcg.mp4`,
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
                        ],
                      }),
                      /*#__PURE__*/ a(`div`, {
                        className: `framer-1mdxkf1`,
                        children: [
                          /*#__PURE__*/ o(`div`, {
                            className: `framer-1af9c2x`,
                            "data-border": !0,
                            "data-framer-name": `Research section header`,
                            children: /*#__PURE__*/ o(y, {
                              breakpoint: D,
                              overrides: {
                                aCKCf7bn_: {
                                  children: /*#__PURE__*/ o(r, {
                                    children: /*#__PURE__*/ o(`h2`, {
                                      className: `framer-styles-preset-11y4hc6`,
                                      "data-styles-preset": `rqtijZVQm`,
                                      dir: `auto`,
                                      children: /*#__PURE__*/ o(`strong`, {
                                        children: `Inquiry Advisor`,
                                      }),
                                    }),
                                  }),
                                },
                                lfl3ObL5D: {
                                  children: /*#__PURE__*/ o(r, {
                                    children: /*#__PURE__*/ o(`h2`, {
                                      className: `framer-styles-preset-11y4hc6`,
                                      "data-styles-preset": `rqtijZVQm`,
                                      dir: `auto`,
                                      children: /*#__PURE__*/ o(`strong`, {
                                        children: `Inquiry Advisor`,
                                      }),
                                    }),
                                  }),
                                },
                                lo_fquSvq: {
                                  children: /*#__PURE__*/ o(r, {
                                    children: /*#__PURE__*/ o(`h2`, {
                                      className: `framer-styles-preset-11y4hc6`,
                                      "data-styles-preset": `rqtijZVQm`,
                                      dir: `auto`,
                                      children: /*#__PURE__*/ o(`strong`, {
                                        children: `Inquiry Advisor`,
                                      }),
                                    }),
                                  }),
                                },
                              },
                              children: /*#__PURE__*/ o(g, {
                                __fromCanvasComponent: !0,
                                children: /*#__PURE__*/ o(r, {
                                  children: /*#__PURE__*/ o(`h2`, {
                                    className: `framer-styles-preset-ergzw6`,
                                    "data-styles-preset": `nqXGltZbU`,
                                    dir: `auto`,
                                    children: /*#__PURE__*/ o(`strong`, {
                                      children: `Inquiry Advisor`,
                                    }),
                                  }),
                                }),
                                className: `framer-eo59gs`,
                                fonts: [`Inter`, `Inter-Bold`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                            }),
                          }),
                          /*#__PURE__*/ o(g, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ a(r, {
                              children: [
                                /*#__PURE__*/ a(`p`, {
                                  className: `framer-styles-preset-1byqvob`,
                                  "data-styles-preset": `SJ03qI0x6`,
                                  dir: `auto`,
                                  children: [
                                    `Inquiry Advisor, ещё один инструмент RTS, использует ИИ для проверки страхового покрытия и выявления проблем в заявках до их отправки. Проверка встроена в привычный рабочий процесс. После приёма система автоматически анализирует документацию и выявляет недостающие сведения и расхождения с предыдущими записями. Если проблема может привести к отказу, Inquiry Advisor присваивает заявке статус `,
                                    /*#__PURE__*/ o(`strong`, { children: `«Вероятный отказ»` }),
                                    `, объясняет причину и подсказывает, что нужно исправить перед отправкой.`,
                                  ],
                                }),
                                /*#__PURE__*/ o(`p`, {
                                  className: `framer-styles-preset-1byqvob`,
                                  "data-styles-preset": `SJ03qI0x6`,
                                  dir: `auto`,
                                  children: `Мы создали единый рабочий список с фильтрами, чтобы специалисты могли быстро увидеть, какие заявки требуют внимания и почему. Индикаторы рядом с полями показывают, где возникла проблема, а контекстные подсказки помогают устранить её прямо в карточке заявки.`,
                                }),
                                /*#__PURE__*/ o(`p`, {
                                  className: `framer-styles-preset-1byqvob`,
                                  "data-styles-preset": `SJ03qI0x6`,
                                  dir: `auto`,
                                  children: `Первые пользователи отметили, что типичные ошибки, такие как опечатки в именах и неверные данные о страховке, стали встречаться значительно реже. Страховые компании одобряли больше заявок, а специалисты тратили меньше времени на административную работу. Проверка до отправки позволила исправлять ошибки до того, как они приводили к отказу.`,
                                }),
                              ],
                            }),
                            className: `framer-7wsck6`,
                            fonts: [`Inter`, `Inter-Bold`],
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                          /*#__PURE__*/ o(g, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ o(r, {
                              children: /*#__PURE__*/ o(`h2`, {
                                className: `framer-styles-preset-3dwu7q`,
                                "data-styles-preset": `PGHdwUOna`,
                                dir: `auto`,
                                children: /*#__PURE__*/ o(`strong`, {
                                  children: `Прототип Inquiry Advisor`,
                                }),
                              }),
                            }),
                            className: `framer-12ggbpi`,
                            fonts: [`Inter`, `Inter-Bold`],
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                          /*#__PURE__*/ o(g, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ a(r, {
                              children: [
                                /*#__PURE__*/ a(`p`, {
                                  className: `framer-styles-preset-1byqvob`,
                                  "data-styles-preset": `SJ03qI0x6`,
                                  dir: `auto`,
                                  children: [
                                    /*#__PURE__*/ o(`strong`, {
                                      children: `Прототип Inquiry Advisor`,
                                    }),
                                    ` показывает весь рабочий сценарий, от входа в систему и открытия инструмента до проверки отдельной страховой заявки. В рабочем списке пользователи могут быстро найти заявки со статусом `,
                                    /*#__PURE__*/ o(`strong`, { children: `«Вероятный отказ»` }),
                                    ` и отфильтровать их по статусу ответа страховщика, этапу обслуживания (до или после оказания услуги), виду услуги или типу страхования. Сводные показатели отображают количество заявок с риском отказа, их оценочную сумму и общую сумму ожидаемых выплат.`,
                                  ],
                                }),
                                /*#__PURE__*/ o(`p`, {
                                  className: `framer-styles-preset-1byqvob`,
                                  "data-styles-preset": `SJ03qI0x6`,
                                  dir: `auto`,
                                  children: `В карточке заявки видны оказанные услуги, отмеченные системой проблемы, заметки и история заявки. Это помогает специалистам определить, какие заявки проверить в первую очередь, и устранить проблемы до отправки.`,
                                }),
                              ],
                            }),
                            className: `framer-1hg4o0r`,
                            fonts: [`Inter`, `Inter-Bold`],
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                          /*#__PURE__*/ o(_, {
                            children: /*#__PURE__*/ o(b, {
                              className: `framer-1dnysrc-container`,
                              isAuthoredByUser: !0,
                              isModuleExternal: !0,
                              nodeId: `UXePxPXvd`,
                              scopeId: `TfvKxublX`,
                              children: /*#__PURE__*/ o(L, {
                                backgroundColor: `rgba(0, 0, 0, 0)`,
                                borderRadius: 4,
                                bottomLeftRadius: 4,
                                bottomRightRadius: 4,
                                controls: !0,
                                height: `100%`,
                                id: `UXePxPXvd`,
                                isMixedBorderRadius: !1,
                                layoutId: `UXePxPXvd`,
                                loop: !1,
                                muted: !1,
                                objectFit: `scale-down`,
                                playing: !0,
                                posterEnabled: !0,
                                srcFile: `../../assets/misc/NJoecsyzBqLLMIqVVb9Tra9NFl0.mp4`,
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
                      /*#__PURE__*/ a(`div`, {
                        className: `framer-9fwbns`,
                        children: [
                          /*#__PURE__*/ o(`div`, {
                            className: `framer-1io7u3r`,
                            "data-border": !0,
                            "data-framer-name": `Research section header`,
                            children: /*#__PURE__*/ o(y, {
                              breakpoint: D,
                              overrides: {
                                aCKCf7bn_: {
                                  children: /*#__PURE__*/ o(r, {
                                    children: /*#__PURE__*/ a(`h2`, {
                                      className: `framer-styles-preset-11y4hc6`,
                                      "data-styles-preset": `rqtijZVQm`,
                                      dir: `auto`,
                                      children: [
                                        `RTS `,
                                        /*#__PURE__*/ o(`strong`, { children: `Лэндинг` }),
                                      ],
                                    }),
                                  }),
                                },
                                lfl3ObL5D: {
                                  children: /*#__PURE__*/ o(r, {
                                    children: /*#__PURE__*/ a(`h2`, {
                                      className: `framer-styles-preset-11y4hc6`,
                                      "data-styles-preset": `rqtijZVQm`,
                                      dir: `auto`,
                                      children: [
                                        `RTS `,
                                        /*#__PURE__*/ o(`strong`, { children: `Лэндинг` }),
                                      ],
                                    }),
                                  }),
                                },
                                lo_fquSvq: {
                                  children: /*#__PURE__*/ o(r, {
                                    children: /*#__PURE__*/ a(`h2`, {
                                      className: `framer-styles-preset-11y4hc6`,
                                      "data-styles-preset": `rqtijZVQm`,
                                      dir: `auto`,
                                      children: [
                                        `RTS `,
                                        /*#__PURE__*/ o(`strong`, { children: `Лэндинг` }),
                                      ],
                                    }),
                                  }),
                                },
                              },
                              children: /*#__PURE__*/ o(g, {
                                __fromCanvasComponent: !0,
                                children: /*#__PURE__*/ o(r, {
                                  children: /*#__PURE__*/ a(`h2`, {
                                    className: `framer-styles-preset-ergzw6`,
                                    "data-styles-preset": `nqXGltZbU`,
                                    dir: `auto`,
                                    children: [
                                      `RTS `,
                                      /*#__PURE__*/ o(`strong`, { children: `Лэндинг` }),
                                    ],
                                  }),
                                }),
                                className: `framer-11h6fii`,
                                fonts: [`Inter`, `Inter-Bold`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                            }),
                          }),
                          /*#__PURE__*/ o(g, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ a(r, {
                              children: [
                                /*#__PURE__*/ o(`p`, {
                                  className: `framer-styles-preset-1byqvob`,
                                  "data-styles-preset": `SJ03qI0x6`,
                                  dir: `auto`,
                                  children: `Стартовая страница — единая точка входа в продукты RTS. Здесь пользователи могут ознакомиться с доступными продуктами и выбрать, какие из них включить в подписку.`,
                                }),
                                /*#__PURE__*/ o(`p`, {
                                  className: `framer-styles-preset-1byqvob`,
                                  "data-styles-preset": `SJ03qI0x6`,
                                  dir: `auto`,
                                  children: `Если подключено несколько продуктов, пользователь может оставить стартовую страницу главной или выбрать продукт, который будет открываться по умолчанию. Переключаться между продуктами можно через общее меню навигации.`,
                                }),
                              ],
                            }),
                            className: `framer-133xkf6`,
                            fonts: [`Inter`],
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                          /*#__PURE__*/ o(`div`, {
                            className: `framer-wj9nog`,
                            children: /*#__PURE__*/ o(y, {
                              breakpoint: D,
                              overrides: {
                                aCKCf7bn_: {
                                  background: {
                                    alt: ``,
                                    fit: `fill`,
                                    intrinsicHeight: 669,
                                    intrinsicWidth: 1018,
                                    loading: d((m?.y || 0) + 4753.2),
                                    pixelHeight: 1024,
                                    pixelWidth: 1440,
                                    sizes: `min(${m?.width || `100vw`}, 1472px)`,
                                    src: `../../assets/images/S0MqqIo9bByHaaEvBwMiv816M.png`,
                                    srcSet: `../../assets/images/S0MqqIo9bByHaaEvBwMiv816M-e9ad42.png 512w,../../assets/images/S0MqqIo9bByHaaEvBwMiv816M-ddfa5e.png 1024w,../../assets/images/S0MqqIo9bByHaaEvBwMiv816M.png 1440w`,
                                  },
                                },
                                lfl3ObL5D: {
                                  background: {
                                    alt: ``,
                                    fit: `fill`,
                                    intrinsicHeight: 669,
                                    intrinsicWidth: 1018,
                                    loading: d((m?.y || 0) + 4753.2),
                                    pixelHeight: 1024,
                                    pixelWidth: 1440,
                                    sizes: `min(${m?.width || `100vw`}, 1472px)`,
                                    src: `../../assets/images/S0MqqIo9bByHaaEvBwMiv816M.png`,
                                    srcSet: `../../assets/images/S0MqqIo9bByHaaEvBwMiv816M-e9ad42.png 512w,../../assets/images/S0MqqIo9bByHaaEvBwMiv816M-ddfa5e.png 1024w,../../assets/images/S0MqqIo9bByHaaEvBwMiv816M.png 1440w`,
                                  },
                                },
                                lo_fquSvq: {
                                  background: {
                                    alt: ``,
                                    fit: `fill`,
                                    intrinsicHeight: 669,
                                    intrinsicWidth: 1018,
                                    loading: d((m?.y || 0) + 4673.2),
                                    pixelHeight: 1024,
                                    pixelWidth: 1440,
                                    sizes: `min(${m?.width || `100vw`}, 1472px)`,
                                    src: `../../assets/images/S0MqqIo9bByHaaEvBwMiv816M.png`,
                                    srcSet: `../../assets/images/S0MqqIo9bByHaaEvBwMiv816M-e9ad42.png 512w,../../assets/images/S0MqqIo9bByHaaEvBwMiv816M-ddfa5e.png 1024w,../../assets/images/S0MqqIo9bByHaaEvBwMiv816M.png 1440w`,
                                  },
                                },
                              },
                              children: /*#__PURE__*/ o(p, {
                                background: {
                                  alt: ``,
                                  fit: `fill`,
                                  intrinsicHeight: 669,
                                  intrinsicWidth: 1018,
                                  loading: d((m?.y || 0) + 4881.84),
                                  pixelHeight: 1024,
                                  pixelWidth: 1440,
                                  sizes: `min(${m?.width || `100vw`}, 1472px)`,
                                  src: `../../assets/images/S0MqqIo9bByHaaEvBwMiv816M.png`,
                                  srcSet: `../../assets/images/S0MqqIo9bByHaaEvBwMiv816M-e9ad42.png 512w,../../assets/images/S0MqqIo9bByHaaEvBwMiv816M-ddfa5e.png 1024w,../../assets/images/S0MqqIo9bByHaaEvBwMiv816M.png 1440w`,
                                },
                                className: `framer-11jj4nt`,
                                "data-framer-name": `Image`,
                                fitImageDimension: `height`,
                              }),
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
                /*#__PURE__*/ o(`div`, { id: `overlay` }),
              ],
            }),
          })
        );
      })),
      (Pe = [
        `.framer-SxspM.framer-1fe3nj8, .framer-SxspM .framer-1fe3nj8 { display: block; }`,
        `.framer-SxspM.framer-9r7396 { align-content: center; align-items: center; background-color: #fdfbf8; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 6698px; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 1440px; }`,
        `.framer-SxspM .framer-1pvhoqv { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; max-width: 1472px; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-SxspM .framer-5t9997 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-SxspM .framer-1rw2fmh { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-SxspM .framer-58yj0m, .framer-SxspM .framer-gerl, .framer-SxspM .framer-vpknxf, .framer-SxspM .framer-1x7z1ft, .framer-SxspM .framer-6rgcm, .framer-SxspM .framer-9tp2lj, .framer-SxspM .framer-wgtcd7, .framer-SxspM .framer-1r14zut, .framer-SxspM .framer-76ntqa, .framer-SxspM .framer-k9crmj, .framer-SxspM .framer-1uyss3f, .framer-SxspM .framer-150krc5, .framer-SxspM .framer-1x4mw62, .framer-SxspM .framer-869ogm, .framer-SxspM .framer-1k3n61z, .framer-SxspM .framer-7jp35n, .framer-SxspM .framer-1lbu9y6, .framer-SxspM .framer-eo59gs, .framer-SxspM .framer-7wsck6, .framer-SxspM .framer-11h6fii, .framer-SxspM .framer-133xkf6 { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-SxspM .framer-mjovsq { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,
        `.framer-SxspM .framer-p1nexk, .framer-SxspM .framer-1mdxkf1 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-SxspM .framer-1g6v8un { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre-wrap; width: 887px; word-break: break-word; word-wrap: break-word; }`,
        `.framer-SxspM .framer-1aw67tu { align-content: flex-start; align-items: flex-start; border-bottom-left-radius: 20px; border-bottom-right-radius: 20px; border-top-left-radius: 20px; border-top-right-radius: 20px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-SxspM .framer-m6076b { align-content: center; align-items: center; background-color: #ffffff; border-bottom-left-radius: 99px; border-bottom-right-radius: 99px; border-top-left-radius: 99px; border-top-right-radius: 99px; bottom: 412px; box-shadow: 0.3010936508871964px 0.6021873017743928px 0.6732658709773609px -1.25px rgba(0, 0, 0, 0.18), 1.1442666516217286px 2.288533303243457px 2.558658017412254px -2.5px rgba(0, 0, 0, 0.16), 5px 10px 11.180339887498945px -3.75px rgba(0, 0, 0, 0.06); cursor: pointer; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: center; padding: 8px; position: absolute; right: 4px; width: min-content; }`,
        `.framer-SxspM .framer-pzr492 { --1335ju: 2; --18mrqx2: #000000; --3it368: 1; flex: none; height: auto; position: relative; width: 24px; }`,
        `.framer-SxspM .framer-ycb0pc { align-content: center; align-items: center; background-color: #ffffff; border-bottom-left-radius: 99px; border-bottom-right-radius: 99px; border-top-left-radius: 99px; border-top-right-radius: 99px; bottom: 410px; box-shadow: 0.3010936508871964px 0.6021873017743928px 0.6732658709773609px -1.25px rgba(0, 0, 0, 0.18), 1.1442666516217286px 2.288533303243457px 2.558658017412254px -2.5px rgba(0, 0, 0, 0.16), 5px 10px 11.180339887498945px -3.75px rgba(0, 0, 0, 0.06); cursor: pointer; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: center; left: 4px; padding: 10px; position: absolute; width: min-content; }`,
        `.framer-SxspM .framer-15si7nr { --1335ju: 2; --18mrqx2: #000000; --3it368: 1; aspect-ratio: 1 / 1; flex: none; height: auto; position: relative; width: 24px; }`,
        `.framer-SxspM .framer-16ys9om, .framer-SxspM .framer-1q3m6l7, .framer-SxspM .framer-1yb9nl, .framer-SxspM .framer-h51ly9, .framer-SxspM .framer-tot2tk { align-content: center; align-items: center; align-self: stretch; background-color: rgba(242, 242, 242, 0.6); border-bottom-left-radius: 20px; border-bottom-right-radius: 20px; border-top-left-radius: 20px; border-top-right-radius: 20px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: 100%; justify-content: flex-start; padding: 48px 98px 48px 98px; position: relative; width: 100%; }`,
        `.framer-SxspM .framer-1pkeism, .framer-SxspM .framer-gcul4n, .framer-SxspM .framer-134lonl, .framer-SxspM .framer-1alwknh, .framer-SxspM .framer-axpj1j, .framer-SxspM .framer-1y1fbr3-container, .framer-SxspM .framer-1dnysrc-container { flex: none; height: auto; position: relative; width: 100%; }`,
        `.framer-SxspM .framer-i2equo, .framer-SxspM .framer-ogdimq, .framer-SxspM .framer-1n9v6q3, .framer-SxspM .framer-tstw2e { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,
        `.framer-SxspM .framer-1b677mc { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; overflow: hidden; padding: 16px 0px 0px 0px; position: relative; width: 100%; }`,
        `.framer-SxspM .framer-edpe2p, .framer-SxspM .framer-1af9c2x, .framer-SxspM .framer-1io7u3r { --border-bottom-width: 0px; --border-color: #331a00; --border-left-width: 0px; --border-right-width: 0px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; overflow: visible; padding: 64px 0px 8px 0px; position: relative; width: 100%; }`,
        `.framer-SxspM .framer-m3isk4 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-SxspM .framer-hd7al4, .framer-SxspM .framer-lch9v8, .framer-SxspM .framer-12ggbpi, .framer-SxspM .framer-1hg4o0r { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; z-index: 0; }`,
        `.framer-SxspM .framer-9fwbns { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: center; overflow: hidden; padding: 16px 0px 0px 0px; position: relative; width: 100%; }`,
        `.framer-SxspM .framer-wj9nog { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 4px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,
        `.framer-SxspM .framer-11jj4nt { border-bottom-left-radius: 4px; border-bottom-right-radius: 4px; border-top-left-radius: 4px; border-top-right-radius: 4px; box-shadow: 0.3010936508871964px 0.6021873017743928px 0.6732658709773609px -1.25px rgba(0, 0, 0, 0.18), 1.1442666516217286px 2.288533303243457px 2.558658017412254px -2.5px rgba(0, 0, 0, 0.16), 5px 10px 11.180339887498945px -3.75px rgba(0, 0, 0, 0.06); flex: none; height: auto; overflow: visible; position: relative; width: 100%; }`,
        ...P,
        ...De,
        ...ye,
        ...E,
        ...Se,
        ...N,
        `.framer-SxspM[data-border="true"]::after, .framer-SxspM [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        `@media (min-width: 1240px) and (max-width: 1439.98px) { .framer-SxspM.framer-9r7396 { height: 1600px; width: 1240px; } .framer-SxspM .framer-m6076b { bottom: 365px; } .framer-SxspM .framer-ycb0pc { bottom: 363px; } .framer-SxspM .framer-1yb9nl { padding: 48px 62px 48px 62px; } .framer-SxspM .framer-edpe2p, .framer-SxspM .framer-1af9c2x, .framer-SxspM .framer-1io7u3r { padding: 48px 0px 8px 0px; }}`,
        `@media (min-width: 810px) and (max-width: 1239.98px) { .framer-SxspM.framer-9r7396 { height: 1600px; width: 810px; } .framer-SxspM .framer-1aw67tu { gap: 8px; } .framer-SxspM .framer-m6076b { bottom: 262px; } .framer-SxspM .framer-ycb0pc { bottom: 260px; } .framer-SxspM .framer-16ys9om, .framer-SxspM .framer-1q3m6l7, .framer-SxspM .framer-1yb9nl, .framer-SxspM .framer-h51ly9, .framer-SxspM .framer-tot2tk { padding: 48px; } .framer-SxspM .framer-edpe2p, .framer-SxspM .framer-1af9c2x, .framer-SxspM .framer-1io7u3r { padding: 48px 0px 8px 0px; }}`,
        `@media (max-width: 809.98px) { .framer-SxspM.framer-9r7396 { height: 1600px; width: 390px; } .framer-SxspM .framer-1rw2fmh { white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; } .framer-SxspM .framer-p1nexk { gap: 8px; } .framer-SxspM .framer-1aw67tu { gap: 4px; } .framer-SxspM .framer-m6076b, .framer-SxspM .framer-ycb0pc { bottom: 175px; padding: 4px; } .framer-SxspM .framer-16ys9om, .framer-SxspM .framer-1q3m6l7, .framer-SxspM .framer-1yb9nl, .framer-SxspM .framer-h51ly9, .framer-SxspM .framer-tot2tk { padding: 24px; } .framer-SxspM .framer-edpe2p, .framer-SxspM .framer-1af9c2x, .framer-SxspM .framer-1io7u3r { gap: 8px; padding: 24px 0px 8px 0px; }}`,
      ]),
      (Q = oe(Ne, Pe, `framer-SxspM`)),
      (Q.displayName = `Page`),
      (Q.defaultProps = { height: 6698, width: 1440 }),
      x(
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
            ],
          },
          ...B,
          ...V,
          ...U,
          ...h(F),
          ...h(Oe),
          ...h(I),
          ...h(D),
          ...h(O),
          ...h(j),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (Fe = {
        exports: {
          default: {
            type: `reactComponent`,
            name: `FramerTfvKxublX`,
            slots: [],
            annotations: {
              framerAutoSizeImages: `true`,
              framerContractVersion: `1`,
              framerScrollSections: `{"Am2tgD1GT":{"pattern":":Am2tgD1GT","name":"основные-макеты"}}`,
              framerColorSyntax: `true`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","fixed"]},"aCKCf7bn_":{"layout":["fixed","fixed"]},"lfl3ObL5D":{"layout":["fixed","fixed"]},"lo_fquSvq":{"layout":["fixed","fixed"]}}}`,
              framerAcceptsLayoutTemplate: `true`,
              framerResponsiveScreen: `true`,
              framerImmutableVariables: `true`,
              framerIntrinsicWidth: `1440`,
              framerComponentViewportWidth: `true`,
              framerLayoutTemplateFlowEffect: `true`,
              framerDisplayContentsDiv: `false`,
              framerIntrinsicHeight: `6698`,
              framerResolvesOwnDefaults: `true`,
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
export { Fe as __FramerMetadata__, Q as default, G as queryParamNames };
//# sourceMappingURL=KCXY-IzBCWAg5u37CVSNaBD36CEO73El4Yx2Yu2NHAs.Cf8Fka6i.mjs.map
