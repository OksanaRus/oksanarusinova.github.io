import { t as e } from "./rolldown-runtime.CsN_8e7u.mjs";
import {
  A as t,
  C as n,
  P as r,
  b as i,
  j as a,
  l as o,
  o as s,
  p as c,
  s as l,
  w as u,
} from "./react.8GfpvW2z.mjs";
import {
  $ as d,
  A as ee,
  L as f,
  M as p,
  at as te,
  c as m,
  dt as ne,
  i as h,
  it as g,
  j as _,
  lt as v,
  m as y,
  nt as re,
  o as b,
  ot as ie,
  p as x,
  st as ae,
  tt as oe,
  u as S,
  v as C,
  x as w,
  y as T,
} from "./framer.CgeXDXIF.mjs";
import { T as E, i as se, o as ce, t as D } from "./motion.DPgTyaSM.mjs";
import { a as O, i as le, o as k, r as ue } from "./toplevel-deps.Csx_85qA.mjs";
import { i as A, n as j, r as M, t as de } from "./HjTx2_1Fe.CxvDGGVX.mjs";
import { i as N, n as P, r as F, t as fe } from "./FZfftxcm3.Kr1XzTJ_.mjs";
import { i as pe, n as me, r as he, t as ge } from "./ksQr_zVQP.DmfAKP92.mjs";
import {
  a as _e,
  c as ve,
  d as ye,
  f as be,
  g as xe,
  h as Se,
  i as Ce,
  l as we,
  m as Te,
  n as Ee,
  o as De,
  p as Oe,
  r as ke,
  s as Ae,
  t as je,
  u as Me,
} from "./VZVtNjtEg.DbmXq4Bq.mjs";
import { n as Ne, r as Pe } from "./v0NP7rg_A.CyYypH3W.mjs";
var I, L, R, Fe, z, B, V;
function H() {
  return (H = e(() => {
    (l(),
      f(),
      u(),
      (I = `var(--framer-icon-mask)`),
      (L = /*#__PURE__*/ c(function (e, t) {
        return /*#__PURE__*/ s(`svg`, { ...e, ref: t, children: e.children });
      })),
      (R = E.create(L)),
      (Fe = /*#__PURE__*/ c((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n
          ? /*#__PURE__*/ s(R, { ...a, layoutId: r, ref: t, children: i })
          : /*#__PURE__*/ s(`svg`, { ...a, ref: t, children: i });
      })),
      (z = `<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 0 0 L 5.5 5.25 L 0 10.5" fill="transparent" height="10.5px" id="pTO_zwTXv" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--1335ju, 1.5)" stroke="var(--18mrqx2, rgb(0, 0, 0))" transform="translate(13.75 6.75)" width="5.5px"/><path d="M 14.25 0 L 0 0" fill="transparent" height="1px" id="Jh7NTfV71" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--1335ju, 1.5)" stroke="var(--18mrqx2, rgb(0, 0, 0))" transform="translate(4.75 12)" width="14.25px"/></svg>`),
      (B = ({ dots: e, height: t, id: n, stroke: r, width: i, width1: a, ...o }) => ({
        ...o,
        BKVe8Pgvw: e ?? o.BKVe8Pgvw ?? 1,
        fICyAUQY1: r ?? o.fICyAUQY1 ?? `rgb(0, 0, 0)`,
        lKf_CQTz5: a ?? o.lKf_CQTz5 ?? 1.5,
      })),
      (V = ne(
        /* @__PURE__ */ c(function (e, t) {
          let {
              style: n,
              className: r,
              layoutId: i,
              variant: a,
              fICyAUQY1: o,
              lKf_CQTz5: c,
              BKVe8Pgvw: l,
              ...u
            } = B(e),
            d = v(`1173457374`, z);
          return /*#__PURE__*/ s(Fe, {
            ...u,
            className: w(`framer-EcgqK`, r),
            layoutId: i,
            ref: t,
            role: `presentation`,
            style: { "--1335ju": c, "--18mrqx2": o, ...n },
            viewBox: `0 0 24 24`,
            children: /*#__PURE__*/ s(`use`, { href: d }),
          });
        }),
        [
          `.framer-EcgqK { -webkit-mask: ${I}; aspect-ratio: 1; display: block; mask: ${I}; width: 24px; }`,
        ],
        `framer-EcgqK`
      )),
      (V.displayName = `Arrow Right`),
      T(V, {
        fICyAUQY1: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Stroke`, type: h.Color },
        lKf_CQTz5: {
          defaultValue: 1.5,
          displayStepper: !0,
          hidden: !1,
          max: 4,
          min: 0,
          step: 0.5,
          title: `Width`,
          type: h.Number,
        },
        BKVe8Pgvw: {
          defaultValue: 1,
          displayStepper: !0,
          hidden: !0,
          max: 4,
          min: 1,
          title: `Dots`,
          type: h.Number,
        },
      }));
  }))();
}
var U, W, G, K, q, J, Y, X, Z, Ie, Le, Re, Q, ze;
function $() {
  return ($ = e(() => {
    (l(),
      f(),
      D(),
      u(),
      H(),
      k(),
      N(),
      A(),
      pe(),
      xe(),
      be(),
      ve(),
      Ce(),
      Ne(),
      (U = ee(V)),
      (W = {
        SCkkeNSqb: `(max-width: 809.98px)`,
        TtioI8JsX: `(min-width: 810px) and (max-width: 1239.98px)`,
        Ug3rjEteN: `(min-width: 1440px)`,
        XH_2l4cqu: `(min-width: 1240px) and (max-width: 1439.98px)`,
      }),
      (G = () => typeof document < `u`),
      (K = []),
      (q = `framer-ZI4es`),
      (J = {
        SCkkeNSqb: `framer-v-klacin`,
        TtioI8JsX: `framer-v-mz7iub`,
        Ug3rjEteN: `framer-v-10aqqr8`,
        XH_2l4cqu: `framer-v-hh77jc`,
      }),
      (Y = (e, t, n) => (e && t ? `position` : n)),
      (X = { Desktop: `Ug3rjEteN`, Laptop: `XH_2l4cqu`, Phone: `SCkkeNSqb`, Tablet: `TtioI8JsX` }),
      (Z = ({ value: e }) =>
        g()
          ? null
          : /*#__PURE__*/ s(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (Ie = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: X[r.variant] ?? r.variant ?? `Ug3rjEteN`,
      })),
      (Le = /*#__PURE__*/ c(function (e, c) {
        let l = i(null),
          u = c ?? l;
        n();
        let { activeLocale: ee, contentLocale: f, setLocale: ne } = te(),
          h = d(),
          { style: g, className: _, layoutId: v, variant: C, ...T } = Ie(e),
          D = a(() => Pe({}, f), [f]);
        ie(D);
        let [O, le] = re(C, W, !1),
          k = w(q, je, _e, Oe, fe, we, ue, de, ge),
          A = t(b)?.isLayoutTemplate,
          j = !!t(ce)?.transition?.layout,
          M = Y(A, j),
          N = () => !G() || O !== `SCkkeNSqb`,
          P = ae(`eAQ3ktVHP`),
          F = i(null);
        return (
          oe({}),
          /*#__PURE__*/ s(b.Provider, {
            value: {
              activeVariantId: O,
              humanReadableVariantMap: X,
              primaryVariantId: `Ug3rjEteN`,
              variantClassNames: J,
            },
            children: /*#__PURE__*/ o(se, {
              id: v ?? `v0NP7rg_A`,
              children: [
                /*#__PURE__*/ s(Z, { value: `html body { background: rgb(253, 251, 248); }` }),
                /*#__PURE__*/ s(E.div, {
                  ...T,
                  className: w(k, `framer-10aqqr8`, _),
                  ref: u,
                  style: { ...g },
                  children: /*#__PURE__*/ o(E.div, {
                    className: `framer-yhuj1y`,
                    id: `yhuj1y`,
                    layout: M,
                    children: [
                      /*#__PURE__*/ s(`div`, {
                        className: `framer-1gf42oi`,
                        children: /*#__PURE__*/ s(x, {
                          breakpoint: O,
                          overrides: {
                            SCkkeNSqb: {
                              children: /*#__PURE__*/ s(r, {
                                children: /*#__PURE__*/ o(`h1`, {
                                  className: `framer-styles-preset-biwm4v`,
                                  "data-styles-preset": `VZVtNjtEg`,
                                  dir: `auto`,
                                  children: [
                                    /*#__PURE__*/ s(`span`, {
                                      style: { "--framer-text-color": `rgb(51, 26, 0)` },
                                      children: `Веду дизайн сложных продуктов, `,
                                    }),
                                    /*#__PURE__*/ s(`br`, {}),
                                    /*#__PURE__*/ s(`span`, {
                                      style: { "--framer-text-color": `rgb(51, 26, 0)` },
                                      children: `развиваю дизайн-команды`,
                                    }),
                                  ],
                                }),
                              }),
                              fonts: [`GF;Stack Sans Headline-300`],
                            },
                            TtioI8JsX: {
                              children: /*#__PURE__*/ s(r, {
                                children: /*#__PURE__*/ o(`h1`, {
                                  className: `framer-styles-preset-biwm4v`,
                                  "data-styles-preset": `VZVtNjtEg`,
                                  dir: `auto`,
                                  children: [
                                    /*#__PURE__*/ s(`span`, {
                                      style: { "--framer-text-color": `rgb(51, 26, 0)` },
                                      children: `Веду дизайн сложных продуктов, `,
                                    }),
                                    /*#__PURE__*/ s(`br`, {}),
                                    /*#__PURE__*/ s(`span`, {
                                      style: { "--framer-text-color": `rgb(51, 26, 0)` },
                                      children: `развиваю дизайн-команды`,
                                    }),
                                  ],
                                }),
                              }),
                              fonts: [`GF;Stack Sans Headline-300`],
                            },
                            XH_2l4cqu: {
                              children: /*#__PURE__*/ s(r, {
                                children: /*#__PURE__*/ o(`h1`, {
                                  className: `framer-styles-preset-biwm4v`,
                                  "data-styles-preset": `VZVtNjtEg`,
                                  dir: `auto`,
                                  children: [
                                    /*#__PURE__*/ s(`span`, {
                                      style: { "--framer-text-color": `rgb(51, 26, 0)` },
                                      children: `Веду дизайн сложных продуктов, `,
                                    }),
                                    /*#__PURE__*/ s(`br`, {}),
                                    /*#__PURE__*/ s(`span`, {
                                      style: { "--framer-text-color": `rgb(51, 26, 0)` },
                                      children: `развиваю дизайн-команды`,
                                    }),
                                  ],
                                }),
                              }),
                              fonts: [`GF;Stack Sans Headline-300`],
                            },
                          },
                          children: /*#__PURE__*/ s(y, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ s(r, {
                              children: /*#__PURE__*/ o(`h1`, {
                                className: `framer-styles-preset-biwm4v`,
                                "data-styles-preset": `VZVtNjtEg`,
                                dir: `auto`,
                                children: [
                                  `Веду дизайн сложных продуктов, `,
                                  /*#__PURE__*/ s(`br`, {}),
                                  `развиваю дизайн-команды`,
                                ],
                              }),
                            }),
                            className: `framer-5vp5k6`,
                            fonts: [`Inter`],
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                        }),
                      }),
                      /*#__PURE__*/ o(`div`, {
                        className: `framer-jx8u8u`,
                        children: [
                          N() &&
                            /*#__PURE__*/ s(`div`, {
                              className: `framer-1jay2tx hidden-klacin`,
                              children: /*#__PURE__*/ s(x, {
                                breakpoint: O,
                                overrides: {
                                  TtioI8JsX: {
                                    background: {
                                      alt: ``,
                                      fit: `fit`,
                                      intrinsicHeight: 724,
                                      intrinsicWidth: 2172,
                                      loading: p((h?.y || 0) + 78),
                                      pixelHeight: 724,
                                      pixelWidth: 2172,
                                      positionX: `left`,
                                      positionY: `top`,
                                      sizes: `max(min(${h?.width || `100vw`}, 1472px) - 96px, 1px)`,
                                      src: `../../assets/images/uJfRL9M5erktZdvq7vaKA8CA-e781d5.png`,
                                      srcSet: `../../assets/images/uJfRL9M5erktZdvq7vaKA8CA-889580.png 512w,../../assets/images/uJfRL9M5erktZdvq7vaKA8CA.png 1024w,../../assets/images/uJfRL9M5erktZdvq7vaKA8CA-0b277d.png 2048w,../../assets/images/uJfRL9M5erktZdvq7vaKA8CA-e781d5.png 2172w`,
                                    },
                                  },
                                  XH_2l4cqu: {
                                    background: {
                                      alt: ``,
                                      fit: `fill`,
                                      intrinsicHeight: 724,
                                      intrinsicWidth: 2172,
                                      loading: p((h?.y || 0) + 114),
                                      pixelHeight: 724,
                                      pixelWidth: 2172,
                                      sizes: `calc(min(${h?.width || `100vw`}, 1472px) * 0.7)`,
                                      src: `../../assets/images/uJfRL9M5erktZdvq7vaKA8CA-e781d5.png`,
                                      srcSet: `../../assets/images/uJfRL9M5erktZdvq7vaKA8CA-889580.png 512w,../../assets/images/uJfRL9M5erktZdvq7vaKA8CA.png 1024w,../../assets/images/uJfRL9M5erktZdvq7vaKA8CA-0b277d.png 2048w,../../assets/images/uJfRL9M5erktZdvq7vaKA8CA-e781d5.png 2172w`,
                                    },
                                  },
                                },
                                children: /*#__PURE__*/ s(m, {
                                  background: {
                                    alt: ``,
                                    fit: `fill`,
                                    intrinsicHeight: 724,
                                    intrinsicWidth: 2172,
                                    loading: p((h?.y || 0) + 126),
                                    pixelHeight: 724,
                                    pixelWidth: 2172,
                                    sizes: `calc(min(${h?.width || `100vw`}, 1472px) * 0.7)`,
                                    src: `../../assets/images/uJfRL9M5erktZdvq7vaKA8CA-e781d5.png`,
                                    srcSet: `../../assets/images/uJfRL9M5erktZdvq7vaKA8CA-889580.png 512w,../../assets/images/uJfRL9M5erktZdvq7vaKA8CA.png 1024w,../../assets/images/uJfRL9M5erktZdvq7vaKA8CA-0b277d.png 2048w,../../assets/images/uJfRL9M5erktZdvq7vaKA8CA-e781d5.png 2172w`,
                                  },
                                  className: `framer-1kn9sho`,
                                  fitImageDimension: `height`,
                                }),
                              }),
                            }),
                          /*#__PURE__*/ s(y, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ s(r, {
                              children: /*#__PURE__*/ s(`p`, {
                                className: `framer-styles-preset-1byqvob`,
                                "data-styles-preset": `SJ03qI0x6`,
                                dir: `auto`,
                                children: `В Optum я модернизировала корпоративные системы в здравоохранении, упрощала рабочие процессы и проектировала AI-инструменты для клинической документации и проверки страховых заявок.`,
                              }),
                            }),
                            className: `framer-9chp14`,
                            fonts: [`Inter`],
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                        ],
                      }),
                      /*#__PURE__*/ s(x, {
                        breakpoint: O,
                        overrides: {
                          SCkkeNSqb: {
                            children: /*#__PURE__*/ s(r, {
                              children: /*#__PURE__*/ s(`h2`, {
                                className: `framer-styles-preset-ergzw6`,
                                "data-styles-preset": `nqXGltZbU`,
                                dir: `auto`,
                                style: { "--framer-text-color": `rgb(51, 26, 0)` },
                                children: /*#__PURE__*/ s(`strong`, {
                                  children: `Избранные проекты`,
                                }),
                              }),
                            }),
                            fonts: [`GF;Stack Sans Headline-700`],
                          },
                          TtioI8JsX: {
                            children: /*#__PURE__*/ s(r, {
                              children: /*#__PURE__*/ s(`h2`, {
                                className: `framer-styles-preset-ergzw6`,
                                "data-styles-preset": `nqXGltZbU`,
                                dir: `auto`,
                                style: { "--framer-text-color": `rgb(51, 26, 0)` },
                                children: /*#__PURE__*/ s(`strong`, {
                                  children: `Избранные проекты`,
                                }),
                              }),
                            }),
                            fonts: [`GF;Stack Sans Headline-700`],
                          },
                          XH_2l4cqu: {
                            children: /*#__PURE__*/ s(r, {
                              children: /*#__PURE__*/ s(`h2`, {
                                className: `framer-styles-preset-ergzw6`,
                                "data-styles-preset": `nqXGltZbU`,
                                dir: `auto`,
                                style: { "--framer-text-color": `rgb(51, 26, 0)` },
                                children: /*#__PURE__*/ s(`strong`, {
                                  children: `Избранные проекты`,
                                }),
                              }),
                            }),
                            fonts: [`GF;Stack Sans Headline-700`],
                          },
                        },
                        children: /*#__PURE__*/ s(y, {
                          __fromCanvasComponent: !0,
                          children: /*#__PURE__*/ s(r, {
                            children: /*#__PURE__*/ s(`h2`, {
                              className: `framer-styles-preset-ergzw6`,
                              "data-styles-preset": `nqXGltZbU`,
                              dir: `auto`,
                              children: /*#__PURE__*/ s(`strong`, {
                                children: `Избранные проекты`,
                              }),
                            }),
                          }),
                          className: `framer-1bsrc96`,
                          "data-framer-name": `Experience`,
                          fonts: [`Inter`, `Inter-Bold`],
                          verticalAlignment: `top`,
                          withExternalLayout: !0,
                        }),
                      }),
                      /*#__PURE__*/ s(`div`, {
                        className: `framer-18621u7`,
                        id: P,
                        ref: F,
                        children: /*#__PURE__*/ o(`div`, {
                          className: `framer-1eqv5wb`,
                          children: [
                            /*#__PURE__*/ o(`div`, {
                              className: `framer-14yylgs`,
                              children: [
                                /*#__PURE__*/ s(`div`, {
                                  className: `framer-lqh62j`,
                                  children: /*#__PURE__*/ s(y, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ s(r, {
                                      children: /*#__PURE__*/ s(`h6`, {
                                        className: `framer-styles-preset-1uytke0`,
                                        "data-styles-preset": `FZfftxcm3`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-alignment": `start`,
                                          "--framer-text-color": `rgb(0, 0, 0)`,
                                        },
                                        children: /*#__PURE__*/ s(`strong`, {
                                          children: `Optum · Lead Product Designer`,
                                        }),
                                      }),
                                    }),
                                    className: `framer-1txlvuq`,
                                    fonts: [`Inter`, `Inter-Bold`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                }),
                                /*#__PURE__*/ s(`div`, {
                                  className: `framer-frk27b`,
                                  children: /*#__PURE__*/ s(x, {
                                    breakpoint: O,
                                    overrides: {
                                      SCkkeNSqb: {
                                        children: /*#__PURE__*/ s(r, {
                                          children: /*#__PURE__*/ s(`h2`, {
                                            className: `framer-styles-preset-3dwu7q`,
                                            "data-styles-preset": `PGHdwUOna`,
                                            dir: `auto`,
                                            children: /*#__PURE__*/ s(`mark`, {
                                              style: { "--framer-text-background-radius": `0px` },
                                              children: `Enrollments`,
                                            }),
                                          }),
                                        }),
                                      },
                                      TtioI8JsX: {
                                        children: /*#__PURE__*/ s(r, {
                                          children: /*#__PURE__*/ s(`h2`, {
                                            className: `framer-styles-preset-3dwu7q`,
                                            "data-styles-preset": `PGHdwUOna`,
                                            dir: `auto`,
                                            children: /*#__PURE__*/ s(`mark`, {
                                              style: { "--framer-text-background-radius": `0px` },
                                              children: `Enrollments`,
                                            }),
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
                                          children: `Enrollments`,
                                        }),
                                      }),
                                      className: `framer-7k1qen`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                }),
                                /*#__PURE__*/ s(y, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ s(r, {
                                    children: /*#__PURE__*/ s(`p`, {
                                      className: `framer-styles-preset-1byqvob`,
                                      "data-styles-preset": `SJ03qI0x6`,
                                      dir: `auto`,
                                      children: `Руководила дизайном портала Optum, который позволил медицинским организациям самостоятельно подавать заявки на регистрацию и отслеживать их статус.`,
                                    }),
                                  }),
                                  className: `framer-bsiun7`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ s(y, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ s(r, {
                                    children: /*#__PURE__*/ o(`p`, {
                                      className: `framer-styles-preset-1byqvob`,
                                      "data-styles-preset": `SJ03qI0x6`,
                                      dir: `auto`,
                                      children: [
                                        `На `,
                                        /*#__PURE__*/ s(`strong`, {
                                          children: `40% меньше обращений `,
                                        }),
                                        `по вопросам регистрации за первые три месяца.`,
                                      ],
                                    }),
                                  }),
                                  className: `framer-1apej2z`,
                                  fonts: [`Inter`, `Inter-Bold`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ o(`div`, {
                                  className: `framer-o67ant`,
                                  children: [
                                    /*#__PURE__*/ s(y, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ s(r, {
                                        children: /*#__PURE__*/ s(`p`, {
                                          className: `framer-styles-preset-1byqvob`,
                                          "data-styles-preset": `SJ03qI0x6`,
                                          dir: `auto`,
                                          children: /*#__PURE__*/ s(S, {
                                            href: { webPageId: `VxhmcIrmF` },
                                            motionChild: !0,
                                            nodeId: `eZow0hdle`,
                                            openInNewTab: !1,
                                            relValues: [],
                                            scopeId: `v0NP7rg_A`,
                                            smoothScroll: !1,
                                            children: /*#__PURE__*/ s(E.a, {
                                              className: `framer-styles-preset-5o0yrv`,
                                              "data-styles-preset": `dnqfQO1cP`,
                                              children: `Смотреть кейс`,
                                            }),
                                          }),
                                        }),
                                      }),
                                      className: `framer-chc12v`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ s(V, {
                                      animated: !1,
                                      BKVe8Pgvw: !0,
                                      className: `framer-1oscw3`,
                                      fICyAUQY1: !0,
                                      layoutId: `aSGLcoRxO`,
                                      lKf_CQTz5: !0,
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            /*#__PURE__*/ s(S, {
                              href: { webPageId: `VxhmcIrmF` },
                              motionChild: !0,
                              nodeId: `MVchrpCsl`,
                              openInNewTab: !1,
                              scopeId: `v0NP7rg_A`,
                              children: /*#__PURE__*/ s(E.a, {
                                className: `framer-10zxvpq framer-197ogg6`,
                                children: /*#__PURE__*/ s(x, {
                                  breakpoint: O,
                                  overrides: {
                                    SCkkeNSqb: {
                                      background: {
                                        alt: ``,
                                        fit: `fit`,
                                        intrinsicHeight: 1473,
                                        intrinsicWidth: 2236,
                                        loading: p((h?.y || 0) + 754.68),
                                        pixelHeight: 1473,
                                        pixelWidth: 2236,
                                        positionX: `center`,
                                        positionY: `center`,
                                        sizes: `calc(min(${h?.width || `100vw`}, 1472px) - 96px)`,
                                        src: `../../assets/images/M3RFZ5AjUTtuR4BOv9ylxczve8-aec3a6.png`,
                                        srcSet: `../../assets/images/M3RFZ5AjUTtuR4BOv9ylxczve8-2be45e.png 512w,../../assets/images/M3RFZ5AjUTtuR4BOv9ylxczve8.png 1024w,../../assets/images/M3RFZ5AjUTtuR4BOv9ylxczve8-de9e55.png 2048w,../../assets/images/M3RFZ5AjUTtuR4BOv9ylxczve8-aec3a6.png 2236w`,
                                      },
                                    },
                                    TtioI8JsX: {
                                      background: {
                                        alt: ``,
                                        fit: `fit`,
                                        intrinsicHeight: 1473,
                                        intrinsicWidth: 2236,
                                        loading: p((h?.y || 0) + 438.58),
                                        pixelHeight: 1473,
                                        pixelWidth: 2236,
                                        positionX: `center`,
                                        positionY: `center`,
                                        sizes: `calc(max(min(${h?.width || `100vw`}, 1472px) - 96px, 1px) * 0.6 - 96px)`,
                                        src: `../../assets/images/M3RFZ5AjUTtuR4BOv9ylxczve8-aec3a6.png`,
                                        srcSet: `../../assets/images/M3RFZ5AjUTtuR4BOv9ylxczve8-2be45e.png 512w,../../assets/images/M3RFZ5AjUTtuR4BOv9ylxczve8.png 1024w,../../assets/images/M3RFZ5AjUTtuR4BOv9ylxczve8-de9e55.png 2048w,../../assets/images/M3RFZ5AjUTtuR4BOv9ylxczve8-aec3a6.png 2236w`,
                                      },
                                    },
                                    XH_2l4cqu: {
                                      background: {
                                        alt: ``,
                                        fit: `fit`,
                                        intrinsicHeight: 1473,
                                        intrinsicWidth: 2236,
                                        loading: p((h?.y || 0) + 479.08),
                                        pixelHeight: 1473,
                                        pixelWidth: 2236,
                                        positionX: `center`,
                                        positionY: `center`,
                                        sizes: `calc(max(min(${h?.width || `100vw`}, 1472px), 1px) * 0.6 - 96px)`,
                                        src: `../../assets/images/M3RFZ5AjUTtuR4BOv9ylxczve8-aec3a6.png`,
                                        srcSet: `../../assets/images/M3RFZ5AjUTtuR4BOv9ylxczve8-2be45e.png 512w,../../assets/images/M3RFZ5AjUTtuR4BOv9ylxczve8.png 1024w,../../assets/images/M3RFZ5AjUTtuR4BOv9ylxczve8-de9e55.png 2048w,../../assets/images/M3RFZ5AjUTtuR4BOv9ylxczve8-aec3a6.png 2236w`,
                                      },
                                    },
                                  },
                                  children: /*#__PURE__*/ s(m, {
                                    background: {
                                      alt: ``,
                                      fit: `fit`,
                                      intrinsicHeight: 1473,
                                      intrinsicWidth: 2236,
                                      loading: p((h?.y || 0) + 497.58),
                                      pixelHeight: 1473,
                                      pixelWidth: 2236,
                                      positionX: `center`,
                                      positionY: `center`,
                                      sizes: `calc(max(min(${h?.width || `100vw`}, 1472px), 1px) * 0.6 - 96px)`,
                                      src: `../../assets/images/M3RFZ5AjUTtuR4BOv9ylxczve8-aec3a6.png`,
                                      srcSet: `../../assets/images/M3RFZ5AjUTtuR4BOv9ylxczve8-2be45e.png 512w,../../assets/images/M3RFZ5AjUTtuR4BOv9ylxczve8.png 1024w,../../assets/images/M3RFZ5AjUTtuR4BOv9ylxczve8-de9e55.png 2048w,../../assets/images/M3RFZ5AjUTtuR4BOv9ylxczve8-aec3a6.png 2236w`,
                                    },
                                    className: `framer-dwe04u`,
                                    "data-framer-name": `Image002`,
                                    fitImageDimension: `height`,
                                  }),
                                }),
                              }),
                            }),
                          ],
                        }),
                      }),
                      /*#__PURE__*/ o(`div`, {
                        className: `framer-1hgk69g`,
                        children: [
                          /*#__PURE__*/ o(`div`, {
                            className: `framer-n1ut1k`,
                            children: [
                              /*#__PURE__*/ s(S, {
                                href: { webPageId: `ZZVh6lBF_` },
                                motionChild: !0,
                                nodeId: `Os6eeO_TH`,
                                openInNewTab: !1,
                                scopeId: `v0NP7rg_A`,
                                children: /*#__PURE__*/ s(E.a, {
                                  className: `framer-94g433 framer-197ogg6`,
                                  children: /*#__PURE__*/ s(x, {
                                    breakpoint: O,
                                    overrides: {
                                      SCkkeNSqb: {
                                        background: {
                                          alt: ``,
                                          fit: `fit`,
                                          intrinsicHeight: 756,
                                          intrinsicWidth: 1170,
                                          loading: p((h?.y || 0) + 980.68),
                                          pixelHeight: 756,
                                          pixelWidth: 1170,
                                          positionX: `center`,
                                          positionY: `center`,
                                          sizes: `calc(min(${h?.width || `100vw`}, 1472px) - 144px)`,
                                          src: `../../assets/images/hMurWJ6mgwPm1PGai2DHBMAOV0-055b30.png`,
                                          srcSet: `../../assets/images/hMurWJ6mgwPm1PGai2DHBMAOV0-c1a94e.png 512w,../../assets/images/hMurWJ6mgwPm1PGai2DHBMAOV0.png 1024w,../../assets/images/hMurWJ6mgwPm1PGai2DHBMAOV0-055b30.png 1170w`,
                                        },
                                      },
                                      TtioI8JsX: {
                                        background: {
                                          alt: ``,
                                          fit: `fill`,
                                          intrinsicHeight: 756,
                                          intrinsicWidth: 1170,
                                          loading: p((h?.y || 0) + 577.08),
                                          pixelHeight: 756,
                                          pixelWidth: 1170,
                                          sizes: `max(max((min(${h?.width || `100vw`}, 1472px) - 144px) / 2, 1px) - 96px, 1px)`,
                                          src: `../../assets/images/hMurWJ6mgwPm1PGai2DHBMAOV0-055b30.png`,
                                          srcSet: `../../assets/images/hMurWJ6mgwPm1PGai2DHBMAOV0-c1a94e.png 512w,../../assets/images/hMurWJ6mgwPm1PGai2DHBMAOV0.png 1024w,../../assets/images/hMurWJ6mgwPm1PGai2DHBMAOV0-055b30.png 1170w`,
                                        },
                                      },
                                      XH_2l4cqu: {
                                        background: {
                                          alt: ``,
                                          fit: `fill`,
                                          intrinsicHeight: 756,
                                          intrinsicWidth: 1170,
                                          loading: p((h?.y || 0) + 739.08),
                                          pixelHeight: 756,
                                          pixelWidth: 1170,
                                          sizes: `max(max((min(${h?.width || `100vw`}, 1472px) - 48px) / 2, 1px) - 96px, 1px)`,
                                          src: `../../assets/images/hMurWJ6mgwPm1PGai2DHBMAOV0-055b30.png`,
                                          srcSet: `../../assets/images/hMurWJ6mgwPm1PGai2DHBMAOV0-c1a94e.png 512w,../../assets/images/hMurWJ6mgwPm1PGai2DHBMAOV0.png 1024w,../../assets/images/hMurWJ6mgwPm1PGai2DHBMAOV0-055b30.png 1170w`,
                                        },
                                      },
                                    },
                                    children: /*#__PURE__*/ s(m, {
                                      background: {
                                        alt: ``,
                                        fit: `fill`,
                                        intrinsicHeight: 756,
                                        intrinsicWidth: 1170,
                                        loading: p((h?.y || 0) + 797.08),
                                        pixelHeight: 756,
                                        pixelWidth: 1170,
                                        sizes: `max(max((min(${h?.width || `100vw`}, 1472px) - 48px) / 2, 1px) - 96px, 1px)`,
                                        src: `../../assets/images/hMurWJ6mgwPm1PGai2DHBMAOV0-055b30.png`,
                                        srcSet: `../../assets/images/hMurWJ6mgwPm1PGai2DHBMAOV0-c1a94e.png 512w,../../assets/images/hMurWJ6mgwPm1PGai2DHBMAOV0.png 1024w,../../assets/images/hMurWJ6mgwPm1PGai2DHBMAOV0-055b30.png 1170w`,
                                      },
                                      className: `framer-7ue5vs`,
                                      "data-framer-name": `Image002`,
                                      fitImageDimension: `height`,
                                    }),
                                  }),
                                }),
                              }),
                              /*#__PURE__*/ o(`div`, {
                                className: `framer-9459qr`,
                                children: [
                                  /*#__PURE__*/ s(`div`, {
                                    className: `framer-hh5sy9`,
                                    children: /*#__PURE__*/ s(y, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ s(r, {
                                        children: /*#__PURE__*/ s(`h4`, {
                                          className: `framer-styles-preset-hjfyj5`,
                                          "data-styles-preset": `HjTx2_1Fe`,
                                          dir: `auto`,
                                          style: {
                                            "--framer-text-alignment": `start`,
                                            "--framer-text-color": `rgb(0, 0, 0)`,
                                          },
                                          children: /*#__PURE__*/ s(`strong`, {
                                            children: `Optum · Lead Product Designer`,
                                          }),
                                        }),
                                      }),
                                      className: `framer-14vyub`,
                                      fonts: [`Inter`, `Inter-Bold`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                  /*#__PURE__*/ s(`div`, {
                                    className: `framer-he7d3f`,
                                    children: /*#__PURE__*/ s(x, {
                                      breakpoint: O,
                                      overrides: {
                                        SCkkeNSqb: {
                                          children: /*#__PURE__*/ s(r, {
                                            children: /*#__PURE__*/ s(`h2`, {
                                              className: `framer-styles-preset-3dwu7q`,
                                              "data-styles-preset": `PGHdwUOna`,
                                              dir: `auto`,
                                              children: /*#__PURE__*/ s(`mark`, {
                                                style: { "--framer-text-background-radius": `0px` },
                                                children: `AI Form Mapping (плагин)`,
                                              }),
                                            }),
                                          }),
                                        },
                                        TtioI8JsX: {
                                          children: /*#__PURE__*/ s(r, {
                                            children: /*#__PURE__*/ s(`h2`, {
                                              className: `framer-styles-preset-3dwu7q`,
                                              "data-styles-preset": `PGHdwUOna`,
                                              dir: `auto`,
                                              children: /*#__PURE__*/ s(`mark`, {
                                                style: { "--framer-text-background-radius": `0px` },
                                                children: `AI Form Mapping (плагин)`,
                                              }),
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
                                            children: `AI Form Mapping (плагин)`,
                                          }),
                                        }),
                                        className: `framer-n91pie`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ s(y, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ s(r, {
                                      children: /*#__PURE__*/ o(`p`, {
                                        className: `framer-styles-preset-1byqvob`,
                                        "data-styles-preset": `SJ03qI0x6`,
                                        dir: `auto`,
                                        children: [
                                          `ИИ-плагин для настройки регистрационных форм. Он анализирует PDF-формы и сопоставляет их поля с полями единой цифровой формы. Плагин `,
                                          /*#__PURE__*/ s(`strong`, {
                                            children: `автоматизирует работу, которую раньше вручную выполняла команда из трёх человек`,
                                          }),
                                          `, и снижает риск ошибок.`,
                                        ],
                                      }),
                                    }),
                                    className: `framer-1n9j4gr`,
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
                                        children: /*#__PURE__*/ s(S, {
                                          href: { webPageId: `ZZVh6lBF_` },
                                          motionChild: !0,
                                          nodeId: `cHpMNIDeH`,
                                          openInNewTab: !1,
                                          relValues: [],
                                          scopeId: `v0NP7rg_A`,
                                          smoothScroll: !1,
                                          children: /*#__PURE__*/ s(E.a, {
                                            className: `framer-styles-preset-5o0yrv`,
                                            "data-styles-preset": `dnqfQO1cP`,
                                            children: /*#__PURE__*/ s(`strong`, {
                                              children: `Смотреть кейс >`,
                                            }),
                                          }),
                                        }),
                                      }),
                                    }),
                                    className: `framer-i3amxc`,
                                    fonts: [`Inter`, `Inter-Bold`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                ],
                              }),
                            ],
                          }),
                          /*#__PURE__*/ o(`div`, {
                            className: `framer-1224qqw`,
                            children: [
                              /*#__PURE__*/ s(S, {
                                href: { webPageId: `yNWqB1Ufr` },
                                motionChild: !0,
                                nodeId: `hiOnLRVVq`,
                                openInNewTab: !1,
                                scopeId: `v0NP7rg_A`,
                                children: /*#__PURE__*/ s(E.a, {
                                  className: `framer-z5t1sg framer-197ogg6`,
                                  children: /*#__PURE__*/ s(x, {
                                    breakpoint: O,
                                    overrides: {
                                      SCkkeNSqb: {
                                        background: {
                                          alt: ``,
                                          fit: `fit`,
                                          intrinsicHeight: 875,
                                          intrinsicWidth: 1397,
                                          loading: p((h?.y || 0) + 1618.68),
                                          pixelHeight: 1194,
                                          pixelWidth: 1846,
                                          positionX: `center`,
                                          positionY: `center`,
                                          sizes: `calc(min(${h?.width || `100vw`}, 1472px) - 144px)`,
                                          src: `../../assets/images/JNg0ERRJlpczJZJ5QaJd9nnSH0-d7f35c.png`,
                                          srcSet: `../../assets/images/JNg0ERRJlpczJZJ5QaJd9nnSH0-0aea27.png 512w,../../assets/images/JNg0ERRJlpczJZJ5QaJd9nnSH0.png 1024w,../../assets/images/JNg0ERRJlpczJZJ5QaJd9nnSH0-d7f35c.png 1846w`,
                                        },
                                      },
                                      TtioI8JsX: {
                                        background: {
                                          alt: ``,
                                          fit: `fit`,
                                          intrinsicHeight: 875,
                                          intrinsicWidth: 1397,
                                          loading: p((h?.y || 0) + 577.08),
                                          pixelHeight: 1194,
                                          pixelWidth: 1846,
                                          positionX: `center`,
                                          positionY: `center`,
                                          sizes: `max(max((min(${h?.width || `100vw`}, 1472px) - 144px) / 2, 1px) - 96px, 1px)`,
                                          src: `../../assets/images/JNg0ERRJlpczJZJ5QaJd9nnSH0-d7f35c.png`,
                                          srcSet: `../../assets/images/JNg0ERRJlpczJZJ5QaJd9nnSH0-0aea27.png 512w,../../assets/images/JNg0ERRJlpczJZJ5QaJd9nnSH0.png 1024w,../../assets/images/JNg0ERRJlpczJZJ5QaJd9nnSH0-d7f35c.png 1846w`,
                                        },
                                      },
                                      XH_2l4cqu: {
                                        background: {
                                          alt: ``,
                                          fit: `fit`,
                                          intrinsicHeight: 875,
                                          intrinsicWidth: 1397,
                                          loading: p((h?.y || 0) + 739.08),
                                          pixelHeight: 1194,
                                          pixelWidth: 1846,
                                          positionX: `center`,
                                          positionY: `center`,
                                          sizes: `max(max((min(${h?.width || `100vw`}, 1472px) - 48px) / 2, 1px) - 96px, 1px)`,
                                          src: `../../assets/images/JNg0ERRJlpczJZJ5QaJd9nnSH0-d7f35c.png`,
                                          srcSet: `../../assets/images/JNg0ERRJlpczJZJ5QaJd9nnSH0-0aea27.png 512w,../../assets/images/JNg0ERRJlpczJZJ5QaJd9nnSH0.png 1024w,../../assets/images/JNg0ERRJlpczJZJ5QaJd9nnSH0-d7f35c.png 1846w`,
                                        },
                                      },
                                    },
                                    children: /*#__PURE__*/ s(m, {
                                      background: {
                                        alt: ``,
                                        fit: `fit`,
                                        intrinsicHeight: 875,
                                        intrinsicWidth: 1397,
                                        loading: p((h?.y || 0) + 797.08),
                                        pixelHeight: 1194,
                                        pixelWidth: 1846,
                                        positionX: `center`,
                                        positionY: `center`,
                                        sizes: `max(max((min(${h?.width || `100vw`}, 1472px) - 48px) / 2, 1px) - 96px, 1px)`,
                                        src: `../../assets/images/JNg0ERRJlpczJZJ5QaJd9nnSH0-d7f35c.png`,
                                        srcSet: `../../assets/images/JNg0ERRJlpczJZJ5QaJd9nnSH0-0aea27.png 512w,../../assets/images/JNg0ERRJlpczJZJ5QaJd9nnSH0.png 1024w,../../assets/images/JNg0ERRJlpczJZJ5QaJd9nnSH0-d7f35c.png 1846w`,
                                      },
                                      className: `framer-1k77kql`,
                                      "data-framer-name": `Image002`,
                                      fitImageDimension: `height`,
                                    }),
                                  }),
                                }),
                              }),
                              /*#__PURE__*/ o(`div`, {
                                className: `framer-12nuvmh`,
                                children: [
                                  /*#__PURE__*/ s(y, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ s(r, {
                                      children: /*#__PURE__*/ s(`h4`, {
                                        className: `framer-styles-preset-hjfyj5`,
                                        "data-styles-preset": `HjTx2_1Fe`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-alignment": `start`,
                                          "--framer-text-color": `rgb(0, 0, 0)`,
                                        },
                                        children: /*#__PURE__*/ s(`strong`, {
                                          children: `Optum · Lead Product Designer`,
                                        }),
                                      }),
                                    }),
                                    className: `framer-1rfhx6s`,
                                    fonts: [`Inter`, `Inter-Bold`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ s(`div`, {
                                    className: `framer-kk56nw`,
                                    children: /*#__PURE__*/ s(y, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ s(r, {
                                        children: /*#__PURE__*/ s(`h2`, {
                                          className: `framer-styles-preset-3dwu7q`,
                                          "data-styles-preset": `PGHdwUOna`,
                                          dir: `auto`,
                                          children: `Customer Connect Hub `,
                                        }),
                                      }),
                                      className: `framer-1crrpj2`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                  /*#__PURE__*/ s(`div`, {
                                    className: `framer-1oijoti`,
                                    children: /*#__PURE__*/ s(y, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ s(r, {
                                        children: /*#__PURE__*/ o(`p`, {
                                          className: `framer-styles-preset-1byqvob`,
                                          "data-styles-preset": `SJ03qI0x6`,
                                          dir: `auto`,
                                          style: { "--framer-text-alignment": `start` },
                                          children: [
                                            `Customer Connect Hub объединяет два существующих инструмента для работы со страховыми заявками в одной платформе. Она рассчитана на две группы клиентов со схожими целями, но разными рабочими процессами. На первом этапе мы создали `,
                                            /*#__PURE__*/ s(`strong`, {
                                              children: `единую точку входа в оба портала`,
                                            }),
                                            `, чтобы пользователи могли продолжать работать привычным способом, пока мы поэтапно объединяли функциональность двух систем.`,
                                          ],
                                        }),
                                      }),
                                      className: `framer-10c7wri`,
                                      fonts: [`Inter`, `Inter-Bold`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                  /*#__PURE__*/ s(y, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ s(r, {
                                      children: /*#__PURE__*/ s(`p`, {
                                        className: `framer-styles-preset-1byqvob`,
                                        "data-styles-preset": `SJ03qI0x6`,
                                        dir: `auto`,
                                        children: /*#__PURE__*/ s(S, {
                                          href: { webPageId: `yNWqB1Ufr` },
                                          motionChild: !0,
                                          nodeId: `mrmQsV9hR`,
                                          openInNewTab: !1,
                                          relValues: [],
                                          scopeId: `v0NP7rg_A`,
                                          smoothScroll: !1,
                                          children: /*#__PURE__*/ s(E.a, {
                                            className: `framer-styles-preset-5o0yrv`,
                                            "data-styles-preset": `dnqfQO1cP`,
                                            children: /*#__PURE__*/ s(`strong`, {
                                              children: `Смотреть кейс >`,
                                            }),
                                          }),
                                        }),
                                      }),
                                    }),
                                    className: `framer-1gxg6vo`,
                                    fonts: [`Inter`, `Inter-Bold`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                      /*#__PURE__*/ o(`div`, {
                        className: `framer-14idj13`,
                        children: [
                          /*#__PURE__*/ o(`div`, {
                            className: `framer-1f7gxcj`,
                            children: [
                              /*#__PURE__*/ s(S, {
                                href: { webPageId: `TfvKxublX` },
                                motionChild: !0,
                                nodeId: `TZTRcbJ2R`,
                                openInNewTab: !1,
                                scopeId: `v0NP7rg_A`,
                                children: /*#__PURE__*/ s(E.a, {
                                  className: `framer-pzntrq framer-197ogg6`,
                                  children: /*#__PURE__*/ s(x, {
                                    breakpoint: O,
                                    overrides: {
                                      SCkkeNSqb: {
                                        background: {
                                          alt: ``,
                                          fit: `fill`,
                                          intrinsicHeight: 875,
                                          intrinsicWidth: 1397,
                                          loading: p((h?.y || 0) + 2240.68),
                                          pixelHeight: 1664,
                                          pixelWidth: 2560,
                                          sizes: `calc(min(${h?.width || `100vw`}, 1472px) - 144px)`,
                                          src: `../../assets/images/82hktWvz1Cnyh8TUu4ggHad3AM-dcfc6b.png`,
                                          srcSet: `../../assets/images/82hktWvz1Cnyh8TUu4ggHad3AM-c76a97.png 512w,../../assets/images/82hktWvz1Cnyh8TUu4ggHad3AM.png 1024w,../../assets/images/82hktWvz1Cnyh8TUu4ggHad3AM-31db44.png 2048w,../../assets/images/82hktWvz1Cnyh8TUu4ggHad3AM-dcfc6b.png 2560w`,
                                        },
                                      },
                                      TtioI8JsX: {
                                        background: {
                                          alt: ``,
                                          fit: `fill`,
                                          intrinsicHeight: 875,
                                          intrinsicWidth: 1397,
                                          loading: p((h?.y || 0) + 1217.08),
                                          pixelHeight: 1664,
                                          pixelWidth: 2560,
                                          sizes: `max(max((min(${h?.width || `100vw`}, 1472px) - 144px) / 2, 1px) - 96px, 1px)`,
                                          src: `../../assets/images/82hktWvz1Cnyh8TUu4ggHad3AM-dcfc6b.png`,
                                          srcSet: `../../assets/images/82hktWvz1Cnyh8TUu4ggHad3AM-c76a97.png 512w,../../assets/images/82hktWvz1Cnyh8TUu4ggHad3AM.png 1024w,../../assets/images/82hktWvz1Cnyh8TUu4ggHad3AM-31db44.png 2048w,../../assets/images/82hktWvz1Cnyh8TUu4ggHad3AM-dcfc6b.png 2560w`,
                                        },
                                      },
                                      XH_2l4cqu: {
                                        background: {
                                          alt: ``,
                                          fit: `fill`,
                                          intrinsicHeight: 875,
                                          intrinsicWidth: 1397,
                                          loading: p((h?.y || 0) + 1563.08),
                                          pixelHeight: 1664,
                                          pixelWidth: 2560,
                                          sizes: `max(max((min(${h?.width || `100vw`}, 1472px) - 48px) / 2, 1px) - 96px, 1px)`,
                                          src: `../../assets/images/82hktWvz1Cnyh8TUu4ggHad3AM-dcfc6b.png`,
                                          srcSet: `../../assets/images/82hktWvz1Cnyh8TUu4ggHad3AM-c76a97.png 512w,../../assets/images/82hktWvz1Cnyh8TUu4ggHad3AM.png 1024w,../../assets/images/82hktWvz1Cnyh8TUu4ggHad3AM-31db44.png 2048w,../../assets/images/82hktWvz1Cnyh8TUu4ggHad3AM-dcfc6b.png 2560w`,
                                        },
                                      },
                                    },
                                    children: /*#__PURE__*/ s(m, {
                                      background: {
                                        alt: ``,
                                        fit: `fill`,
                                        intrinsicHeight: 875,
                                        intrinsicWidth: 1397,
                                        loading: p((h?.y || 0) + 1685.08),
                                        pixelHeight: 1664,
                                        pixelWidth: 2560,
                                        sizes: `max(max((min(${h?.width || `100vw`}, 1472px) - 48px) / 2, 1px) - 96px, 1px)`,
                                        src: `../../assets/images/82hktWvz1Cnyh8TUu4ggHad3AM-dcfc6b.png`,
                                        srcSet: `../../assets/images/82hktWvz1Cnyh8TUu4ggHad3AM-c76a97.png 512w,../../assets/images/82hktWvz1Cnyh8TUu4ggHad3AM.png 1024w,../../assets/images/82hktWvz1Cnyh8TUu4ggHad3AM-31db44.png 2048w,../../assets/images/82hktWvz1Cnyh8TUu4ggHad3AM-dcfc6b.png 2560w`,
                                      },
                                      className: `framer-tu6s6l`,
                                      "data-framer-name": `Image002`,
                                      fitImageDimension: `height`,
                                    }),
                                  }),
                                }),
                              }),
                              /*#__PURE__*/ o(`div`, {
                                className: `framer-ksv3qx`,
                                children: [
                                  /*#__PURE__*/ s(`div`, {
                                    className: `framer-13ovibi`,
                                    children: /*#__PURE__*/ s(y, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ s(r, {
                                        children: /*#__PURE__*/ s(`h4`, {
                                          className: `framer-styles-preset-hjfyj5`,
                                          "data-styles-preset": `HjTx2_1Fe`,
                                          dir: `auto`,
                                          style: {
                                            "--framer-text-alignment": `start`,
                                            "--framer-text-color": `rgb(0, 0, 0)`,
                                          },
                                          children: /*#__PURE__*/ s(`strong`, {
                                            children: `Optum · Senior Product/UX Designer`,
                                          }),
                                        }),
                                      }),
                                      className: `framer-jnq1hr`,
                                      fonts: [`Inter`, `Inter-Bold`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                  /*#__PURE__*/ s(`div`, {
                                    className: `framer-1s0orfm`,
                                    children: /*#__PURE__*/ s(x, {
                                      breakpoint: O,
                                      overrides: {
                                        SCkkeNSqb: {
                                          children: /*#__PURE__*/ s(r, {
                                            children: /*#__PURE__*/ s(`h2`, {
                                              className: `framer-styles-preset-3dwu7q`,
                                              "data-styles-preset": `PGHdwUOna`,
                                              dir: `auto`,
                                              children: /*#__PURE__*/ s(`mark`, {
                                                style: { "--framer-text-background-radius": `0px` },
                                                children: `Real Time Settlement (RTS) `,
                                              }),
                                            }),
                                          }),
                                        },
                                        TtioI8JsX: {
                                          children: /*#__PURE__*/ s(r, {
                                            children: /*#__PURE__*/ s(`h2`, {
                                              className: `framer-styles-preset-3dwu7q`,
                                              "data-styles-preset": `PGHdwUOna`,
                                              dir: `auto`,
                                              children: /*#__PURE__*/ s(`mark`, {
                                                style: { "--framer-text-background-radius": `0px` },
                                                children: `Real Time Settlement (RTS) `,
                                              }),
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
                                            children: `Real Time Settlement (RTS) `,
                                          }),
                                        }),
                                        className: `framer-15ikpzj`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ s(y, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ s(r, {
                                      children: /*#__PURE__*/ o(`p`, {
                                        className: `framer-styles-preset-1byqvob`,
                                        "data-styles-preset": `SJ03qI0x6`,
                                        dir: `auto`,
                                        children: [
                                          `ИИ-агенты, которые помогают медицинским специалистам вести клиническую документацию и проверять страховые заявки. В пилоте заявки обрабатывались `,
                                          /*#__PURE__*/ s(`strong`, { children: `на 28% быстрее` }),
                                          `, а доля отказов снизилась `,
                                          /*#__PURE__*/ s(`strong`, {
                                            children: `с 20% почти до нуля`,
                                          }),
                                          `.`,
                                        ],
                                      }),
                                    }),
                                    className: `framer-mg1f4r`,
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
                                        children: /*#__PURE__*/ s(S, {
                                          href: { webPageId: `TfvKxublX` },
                                          motionChild: !0,
                                          nodeId: `N6ksRPsj9`,
                                          openInNewTab: !1,
                                          relValues: [],
                                          scopeId: `v0NP7rg_A`,
                                          smoothScroll: !1,
                                          children: /*#__PURE__*/ s(E.a, {
                                            className: `framer-styles-preset-5o0yrv`,
                                            "data-styles-preset": `dnqfQO1cP`,
                                            children: /*#__PURE__*/ s(`strong`, {
                                              children: `Смотреть кейс >`,
                                            }),
                                          }),
                                        }),
                                      }),
                                    }),
                                    className: `framer-1d1jxe6`,
                                    fonts: [`Inter`, `Inter-Bold`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                ],
                              }),
                            ],
                          }),
                          /*#__PURE__*/ o(`div`, {
                            className: `framer-12n7sp9`,
                            children: [
                              /*#__PURE__*/ s(S, {
                                href: { webPageId: `QijvxGXqd` },
                                motionChild: !0,
                                nodeId: `yGFH2_CVa`,
                                openInNewTab: !1,
                                scopeId: `v0NP7rg_A`,
                                children: /*#__PURE__*/ s(E.a, {
                                  className: `framer-1ho1dnn framer-197ogg6`,
                                  children: /*#__PURE__*/ s(x, {
                                    breakpoint: O,
                                    overrides: {
                                      SCkkeNSqb: {
                                        background: {
                                          alt: ``,
                                          fit: `fit`,
                                          intrinsicHeight: 875,
                                          intrinsicWidth: 1397,
                                          loading: p((h?.y || 0) + 2879.68),
                                          pixelHeight: 1488,
                                          pixelWidth: 2644,
                                          positionX: `left`,
                                          positionY: `top`,
                                          sizes: `calc(min(${h?.width || `100vw`}, 1472px) - 144px)`,
                                          src: `../../assets/images/7sPAhkq9OaZaKdBNi8pOjkEZXA-33a593.png`,
                                          srcSet: `../../assets/images/7sPAhkq9OaZaKdBNi8pOjkEZXA-67b95e.png 512w,../../assets/images/7sPAhkq9OaZaKdBNi8pOjkEZXA.png 1024w,../../assets/images/7sPAhkq9OaZaKdBNi8pOjkEZXA-89442d.png 2048w,../../assets/images/7sPAhkq9OaZaKdBNi8pOjkEZXA-33a593.png 2644w`,
                                        },
                                      },
                                      TtioI8JsX: {
                                        background: {
                                          alt: ``,
                                          fit: `fit`,
                                          intrinsicHeight: 875,
                                          intrinsicWidth: 1397,
                                          loading: p((h?.y || 0) + 1217.08),
                                          pixelHeight: 1488,
                                          pixelWidth: 2644,
                                          positionX: `left`,
                                          positionY: `top`,
                                          sizes: `max(max((min(${h?.width || `100vw`}, 1472px) - 144px) / 2, 1px) - 96px, 1px)`,
                                          src: `../../assets/images/7sPAhkq9OaZaKdBNi8pOjkEZXA-33a593.png`,
                                          srcSet: `../../assets/images/7sPAhkq9OaZaKdBNi8pOjkEZXA-67b95e.png 512w,../../assets/images/7sPAhkq9OaZaKdBNi8pOjkEZXA.png 1024w,../../assets/images/7sPAhkq9OaZaKdBNi8pOjkEZXA-89442d.png 2048w,../../assets/images/7sPAhkq9OaZaKdBNi8pOjkEZXA-33a593.png 2644w`,
                                        },
                                      },
                                      XH_2l4cqu: {
                                        background: {
                                          alt: ``,
                                          fit: `fit`,
                                          intrinsicHeight: 875,
                                          intrinsicWidth: 1397,
                                          loading: p((h?.y || 0) + 1563.08),
                                          pixelHeight: 1488,
                                          pixelWidth: 2644,
                                          positionX: `left`,
                                          positionY: `top`,
                                          sizes: `max(max((min(${h?.width || `100vw`}, 1472px) - 48px) / 2, 1px) - 96px, 1px)`,
                                          src: `../../assets/images/7sPAhkq9OaZaKdBNi8pOjkEZXA-33a593.png`,
                                          srcSet: `../../assets/images/7sPAhkq9OaZaKdBNi8pOjkEZXA-67b95e.png 512w,../../assets/images/7sPAhkq9OaZaKdBNi8pOjkEZXA.png 1024w,../../assets/images/7sPAhkq9OaZaKdBNi8pOjkEZXA-89442d.png 2048w,../../assets/images/7sPAhkq9OaZaKdBNi8pOjkEZXA-33a593.png 2644w`,
                                        },
                                      },
                                    },
                                    children: /*#__PURE__*/ s(m, {
                                      background: {
                                        alt: ``,
                                        fit: `fit`,
                                        intrinsicHeight: 875,
                                        intrinsicWidth: 1397,
                                        loading: p((h?.y || 0) + 1685.08),
                                        pixelHeight: 1488,
                                        pixelWidth: 2644,
                                        positionX: `left`,
                                        positionY: `top`,
                                        sizes: `max(max((min(${h?.width || `100vw`}, 1472px) - 48px) / 2, 1px) - 96px, 1px)`,
                                        src: `../../assets/images/7sPAhkq9OaZaKdBNi8pOjkEZXA-33a593.png`,
                                        srcSet: `../../assets/images/7sPAhkq9OaZaKdBNi8pOjkEZXA-67b95e.png 512w,../../assets/images/7sPAhkq9OaZaKdBNi8pOjkEZXA.png 1024w,../../assets/images/7sPAhkq9OaZaKdBNi8pOjkEZXA-89442d.png 2048w,../../assets/images/7sPAhkq9OaZaKdBNi8pOjkEZXA-33a593.png 2644w`,
                                      },
                                      className: `framer-1ltdnco`,
                                      "data-border": !0,
                                      "data-framer-name": `Image002`,
                                      fitImageDimension: `height`,
                                    }),
                                  }),
                                }),
                              }),
                              /*#__PURE__*/ o(`div`, {
                                className: `framer-hdhddu`,
                                children: [
                                  /*#__PURE__*/ s(`div`, {
                                    className: `framer-zzwdwg`,
                                    children: /*#__PURE__*/ s(y, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ s(r, {
                                        children: /*#__PURE__*/ s(`h4`, {
                                          className: `framer-styles-preset-hjfyj5`,
                                          "data-styles-preset": `HjTx2_1Fe`,
                                          dir: `auto`,
                                          style: {
                                            "--framer-text-alignment": `start`,
                                            "--framer-text-color": `rgb(0, 0, 0)`,
                                          },
                                          children: /*#__PURE__*/ s(`strong`, {
                                            children: `Optum · Senior Product/UX Designer`,
                                          }),
                                        }),
                                      }),
                                      className: `framer-1lg1oq1`,
                                      fonts: [`Inter`, `Inter-Bold`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                  /*#__PURE__*/ s(`div`, {
                                    className: `framer-16ad9kh`,
                                    children: /*#__PURE__*/ s(x, {
                                      breakpoint: O,
                                      overrides: {
                                        SCkkeNSqb: {
                                          children: /*#__PURE__*/ s(r, {
                                            children: /*#__PURE__*/ s(`h2`, {
                                              className: `framer-styles-preset-qvrn1k`,
                                              "data-styles-preset": `ksQr_zVQP`,
                                              dir: `auto`,
                                              children: /*#__PURE__*/ s(`mark`, {
                                                style: { "--framer-text-background-radius": `0px` },
                                                children: `Data File Delivery`,
                                              }),
                                            }),
                                          }),
                                        },
                                        TtioI8JsX: {
                                          children: /*#__PURE__*/ s(r, {
                                            children: /*#__PURE__*/ s(`h2`, {
                                              className: `framer-styles-preset-qvrn1k`,
                                              "data-styles-preset": `ksQr_zVQP`,
                                              dir: `auto`,
                                              children: /*#__PURE__*/ s(`mark`, {
                                                style: { "--framer-text-background-radius": `0px` },
                                                children: `Data File Delivery`,
                                              }),
                                            }),
                                          }),
                                        },
                                      },
                                      children: /*#__PURE__*/ s(y, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ s(r, {
                                          children: /*#__PURE__*/ s(`h2`, {
                                            className: `framer-styles-preset-qvrn1k`,
                                            "data-styles-preset": `ksQr_zVQP`,
                                            dir: `auto`,
                                            children: `Data File Delivery`,
                                          }),
                                        }),
                                        className: `framer-nmnuuc`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ s(y, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ s(r, {
                                      children: /*#__PURE__*/ o(`p`, {
                                        className: `framer-styles-preset-1byqvob`,
                                        "data-styles-preset": `SJ03qI0x6`,
                                        dir: `auto`,
                                        children: [
                                          `Внутренний инструмент для настройки доставки продуктовой документации клиентам. `,
                                          /*#__PURE__*/ s(`strong`, {
                                            children: `Время настройки сократилось с 2–5 дней до нескольких минут.`,
                                          }),
                                        ],
                                      }),
                                    }),
                                    className: `framer-eun0ch`,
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
                                        children: /*#__PURE__*/ s(S, {
                                          href: { webPageId: `QijvxGXqd` },
                                          motionChild: !0,
                                          nodeId: `qJ6fhwMg5`,
                                          openInNewTab: !1,
                                          relValues: [],
                                          scopeId: `v0NP7rg_A`,
                                          smoothScroll: !1,
                                          children: /*#__PURE__*/ s(E.a, {
                                            className: `framer-styles-preset-5o0yrv`,
                                            "data-styles-preset": `dnqfQO1cP`,
                                            children: /*#__PURE__*/ s(`strong`, {
                                              children: `Смотреть кейс >`,
                                            }),
                                          }),
                                        }),
                                      }),
                                    }),
                                    className: `framer-4tffkn`,
                                    fonts: [`Inter`, `Inter-Bold`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                ],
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
      (Re = [
        `.framer-ZI4es.framer-197ogg6, .framer-ZI4es .framer-197ogg6 { display: block; }`,
        `.framer-ZI4es.framer-10aqqr8 { align-content: center; align-items: center; background-color: #fdfbf8; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 1600px; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 1440px; }`,
        `.framer-ZI4es .framer-yhuj1y { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 48px; height: min-content; justify-content: flex-start; max-width: 1472px; overflow: visible; padding: 24px 0px 64px 0px; position: relative; width: 100%; }`,
        `.framer-ZI4es .framer-1gf42oi { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ZI4es .framer-5vp5k6 { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-ZI4es .framer-jx8u8u { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-ZI4es .framer-1jay2tx { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-end; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-ZI4es .framer-1kn9sho { box-shadow: 0.3184767494094558px 0.39809593676181976px 0.5098115483006286px -0.9375px rgba(0, 0, 0, 0.73), 0.9658024572418071px 1.207253071552259px 1.5460382806343045px -1.875px rgba(0, 0, 0, 0.69), 2.5530614085937846px 3.1913267607422307px 4.086892346255328px -2.8125px rgba(0, 0, 0, 0.59), 8px 10px 12.806248474865697px -3.75px rgba(0, 0, 0, 0.25); flex: none; height: auto; position: relative; width: 70%; }`,
        `.framer-ZI4es .framer-9chp14, .framer-ZI4es .framer-7k1qen, .framer-ZI4es .framer-n91pie, .framer-ZI4es .framer-1crrpj2, .framer-ZI4es .framer-15ikpzj, .framer-ZI4es .framer-nmnuuc { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-ZI4es .framer-1bsrc96 { --framer-paragraph-spacing: 0px; flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-ZI4es .framer-18621u7 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ZI4es .framer-1eqv5wb { align-content: center; align-items: center; align-self: stretch; background-color: #ffffff; border-bottom-left-radius: 20px; border-bottom-right-radius: 20px; border-top-left-radius: 20px; border-top-right-radius: 20px; box-shadow: 0.3010936508871964px 0.6021873017743928px 0.6732658709773609px -1.25px rgba(0, 0, 0, 0.29), 1.1442666516217286px 2.288533303243457px 2.558658017412254px -2.5px rgba(0, 0, 0, 0.25), 5px 10px 11.180339887498945px -3.75px rgba(0, 0, 0, 0.1); display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: auto; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 1px; }`,
        `.framer-ZI4es .framer-14yylgs { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; overflow: visible; padding: 24px 24px 24px 48px; position: relative; width: 1px; }`,
        `.framer-ZI4es .framer-lqh62j, .framer-ZI4es .framer-hh5sy9, .framer-ZI4es .framer-1oijoti, .framer-ZI4es .framer-13ovibi, .framer-ZI4es .framer-zzwdwg { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ZI4es .framer-1txlvuq, .framer-ZI4es .framer-bsiun7, .framer-ZI4es .framer-1apej2z, .framer-ZI4es .framer-14vyub, .framer-ZI4es .framer-1n9j4gr, .framer-ZI4es .framer-i3amxc, .framer-ZI4es .framer-1rfhx6s, .framer-ZI4es .framer-10c7wri, .framer-ZI4es .framer-1gxg6vo, .framer-ZI4es .framer-jnq1hr, .framer-ZI4es .framer-mg1f4r, .framer-ZI4es .framer-1d1jxe6, .framer-ZI4es .framer-1lg1oq1, .framer-ZI4es .framer-eun0ch, .framer-ZI4es .framer-4tffkn { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-ZI4es .framer-frk27b, .framer-ZI4es .framer-he7d3f, .framer-ZI4es .framer-kk56nw, .framer-ZI4es .framer-1s0orfm, .framer-ZI4es .framer-16ad9kh { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-ZI4es .framer-o67ant { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: min-content; }`,
        `.framer-ZI4es .framer-chc12v { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-ZI4es .framer-1oscw3 { --1335ju: 1.5; --18mrqx2: #438ffa; --3it368: 1; aspect-ratio: 1 / 1; flex: none; height: auto; position: relative; width: 24px; }`,
        `.framer-ZI4es .framer-10zxvpq { align-content: center; align-items: center; background: linear-gradient(180deg, var(--token-17a84af7-a50f-4a01-8a68-a7f02ac471fc, rgba(226, 237, 255, 0.4)) 0%, rgba(191, 217, 255, 0.49) 0%, rgb(191, 216, 255) 100%); border-bottom-right-radius: 20px; border-top-right-radius: 20px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: 100%; justify-content: center; overflow: visible; padding: 24px 48px 24px 48px; position: relative; text-decoration: none; width: 60%; }`,
        `.framer-ZI4es .framer-dwe04u { align-content: flex-end; align-items: flex-end; border-bottom-left-radius: 4px; border-bottom-right-radius: 4px; border-top-left-radius: 4px; border-top-right-radius: 4px; box-shadow: 0.3010936508871964px 0.6021873017743928px 0.6732658709773609px -1.25px rgba(0, 0, 0, 0.18), 1.1442666516217286px 2.288533303243457px 2.558658017412254px -2.5px rgba(0, 0, 0, 0.16), 5px 10px 11.180339887498945px -3.75px rgba(0, 0, 0, 0.06); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: auto; justify-content: flex-end; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ZI4es .framer-1hgk69g, .framer-ZI4es .framer-14idj13 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 48px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ZI4es .framer-n1ut1k { align-content: center; align-items: center; background-color: #ffffff; border-bottom-left-radius: 20px; border-bottom-right-radius: 20px; border-top-left-radius: 20px; border-top-right-radius: 20px; box-shadow: 0.3010936508871964px 0.6021873017743928px 0.6732658709773609px -1.25px rgba(0, 0, 0, 0.29), 1.1442666516217286px 2.288533303243457px 2.558658017412254px -2.5px rgba(0, 0, 0, 0.25), 5px 10px 11.180339887498945px -3.75px rgba(0, 0, 0, 0.1); display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 1px; }`,
        `.framer-ZI4es .framer-94g433 { align-content: center; align-items: center; background-color: #f5eee3; border-top-left-radius: 20px; border-top-right-radius: 20px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: center; overflow: visible; padding: 24px 48px 24px 48px; position: relative; text-decoration: none; width: 100%; }`,
        `.framer-ZI4es .framer-7ue5vs, .framer-ZI4es .framer-1k77kql, .framer-ZI4es .framer-tu6s6l { align-content: flex-end; align-items: flex-end; border-bottom-left-radius: 4px; border-bottom-right-radius: 4px; border-top-left-radius: 4px; border-top-right-radius: 4px; box-shadow: 0.3010936508871964px 0.6021873017743928px 0.6732658709773609px -1.25px rgba(0, 0, 0, 0.18), 1.1442666516217286px 2.288533303243457px 2.558658017412254px -2.5px rgba(0, 0, 0, 0.16), 5px 10px 11.180339887498945px -3.75px rgba(0, 0, 0, 0.06); display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: auto; justify-content: flex-end; overflow: visible; padding: 0px; position: relative; width: 1px; }`,
        `.framer-ZI4es .framer-9459qr, .framer-ZI4es .framer-ksv3qx { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; overflow: visible; padding: 24px 48px 24px 48px; position: relative; width: 100%; }`,
        `.framer-ZI4es .framer-1224qqw { align-content: center; align-items: center; align-self: stretch; background-color: #ffffff; border-bottom-left-radius: 20px; border-bottom-right-radius: 20px; border-top-left-radius: 20px; border-top-right-radius: 20px; box-shadow: 0.3010936508871964px 0.6021873017743928px 0.6732658709773609px -1.25px rgba(0, 0, 0, 0.29), 1.1442666516217286px 2.288533303243457px 2.558658017412254px -2.5px rgba(0, 0, 0, 0.25), 5px 10px 11.180339887498945px -3.75px rgba(0, 0, 0, 0.1); display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: auto; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 1px; }`,
        `.framer-ZI4es .framer-z5t1sg { align-content: center; align-items: center; background-color: #e7f0f8; border-top-left-radius: 20px; border-top-right-radius: 20px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: center; overflow: visible; padding: 24px 48px 24px 48px; position: relative; text-decoration: none; width: 100%; }`,
        `.framer-ZI4es .framer-12nuvmh { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; overflow: visible; padding: 24px 48px 32px 48px; position: relative; width: 100%; }`,
        `.framer-ZI4es .framer-1f7gxcj { align-content: center; align-items: center; background-color: #ffffff; border-bottom-left-radius: 20px; border-bottom-right-radius: 20px; border-top-left-radius: 20px; border-top-right-radius: 20px; box-shadow: 0.3010936508871964px 0.6021873017743928px 0.6732658709773609px -1.25px rgba(0, 0, 0, 0.29), 1.1442666516217286px 2.288533303243457px 2.558658017412254px -2.5px rgba(0, 0, 0, 0.25), 5px 10px 11.180339887498945px -3.75px rgba(0, 0, 0, 0.1); display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1px; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-ZI4es .framer-pzntrq { align-content: center; align-items: center; background-color: #f2f2f2; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: center; overflow: visible; padding: 24px 48px 24px 48px; position: relative; text-decoration: none; width: 100%; }`,
        `.framer-ZI4es .framer-12n7sp9 { align-content: center; align-items: center; align-self: stretch; background-color: #ffffff; border-bottom-left-radius: 20px; border-bottom-right-radius: 20px; border-top-left-radius: 20px; border-top-right-radius: 20px; box-shadow: 0.3010936508871964px 0.6021873017743928px 0.6732658709773609px -1.25px rgba(0, 0, 0, 0.29), 1.1442666516217286px 2.288533303243457px 2.558658017412254px -2.5px rgba(0, 0, 0, 0.25), 5px 10px 11.180339887498945px -3.75px rgba(0, 0, 0, 0.1); display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: auto; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1px; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-ZI4es .framer-1ho1dnn { align-content: center; align-items: center; background-color: #edf0f4; border-top-left-radius: 20px; border-top-right-radius: 20px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: center; overflow: visible; padding: 24px 48px 24px 48px; position: relative; text-decoration: none; width: 100%; }`,
        `.framer-ZI4es .framer-1ltdnco { --border-bottom-width: 1px; --border-color: #ffffff; --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: flex-end; align-items: flex-end; border-bottom-left-radius: 4px; border-bottom-right-radius: 4px; border-top-left-radius: 4px; border-top-right-radius: 4px; box-shadow: 0.3010936508871964px 0.6021873017743928px 0.6732658709773609px -1.25px rgba(0, 0, 0, 0.29), 1.1442666516217286px 2.288533303243457px 2.558658017412254px -2.5px rgba(0, 0, 0, 0.25), 5px 10px 11.180339887498945px -3.75px rgba(0, 0, 0, 0.1); display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: auto; justify-content: flex-end; overflow: visible; padding: 0px; position: relative; width: 1px; }`,
        `.framer-ZI4es .framer-hdhddu { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; overflow: visible; padding: 24px; position: relative; width: 100%; }`,
        ...Ee,
        ...De,
        ...Te,
        ...P,
        ...Me,
        ...le,
        ...j,
        ...me,
        `.framer-ZI4es[data-border="true"]::after, .framer-ZI4es [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        `@media (min-width: 810px) and (max-width: 1239.98px) { .framer-ZI4es.framer-10aqqr8 { width: 810px; } .framer-ZI4es .framer-yhuj1y { gap: 24px; order: 0; padding: 0px 48px 64px 48px; } .framer-ZI4es .framer-1kn9sho { flex: 1 0 0px; width: 1px; }}`,
        `@media (max-width: 809.98px) { .framer-ZI4es.framer-10aqqr8 { width: 390px; } .framer-ZI4es .framer-yhuj1y { gap: 16px; order: 0; padding: 0px 24px 24px 24px; } .framer-ZI4es .framer-18621u7, .framer-ZI4es .framer-1hgk69g, .framer-ZI4es .framer-14idj13 { flex-direction: column; } .framer-ZI4es .framer-1eqv5wb { align-self: unset; flex: none; flex-direction: column; height: min-content; width: 100%; } .framer-ZI4es .framer-14yylgs { flex: none; gap: 16px; padding: 24px 24px 16px 24px; width: 100%; } .framer-ZI4es .framer-10zxvpq { border-bottom-left-radius: 20px; border-top-right-radius: unset; gap: 16px; height: min-content; padding: 16px 24px 24px 24px; width: 100%; } .framer-ZI4es .framer-n1ut1k, .framer-ZI4es .framer-7ue5vs, .framer-ZI4es .framer-1k77kql, .framer-ZI4es .framer-1f7gxcj, .framer-ZI4es .framer-tu6s6l, .framer-ZI4es .framer-1ltdnco { flex: none; width: 100%; } .framer-ZI4es .framer-94g433, .framer-ZI4es .framer-z5t1sg, .framer-ZI4es .framer-pzntrq, .framer-ZI4es .framer-1ho1dnn { flex-direction: column; gap: 16px; } .framer-ZI4es .framer-9459qr, .framer-ZI4es .framer-ksv3qx, .framer-ZI4es .framer-hdhddu { gap: 16px; padding: 24px 24px 16px 24px; } .framer-ZI4es .framer-1224qqw, .framer-ZI4es .framer-12n7sp9 { align-self: unset; flex: none; height: min-content; width: 100%; } .framer-ZI4es .framer-12nuvmh { gap: 16px; }}`,
        `@media (min-width: 1240px) and (max-width: 1439.98px) { .framer-ZI4es.framer-10aqqr8 { width: 1240px; } .framer-ZI4es .framer-yhuj1y { padding: 12px 0px 64px 0px; } .framer-ZI4es .framer-dwe04u { box-shadow: 0.3010936508871964px 0.6021873017743928px 0.6732658709773609px -1.25px rgba(232, 241, 255, 0.72), 1.1442666516217286px 2.288533303243457px 2.558658017412254px -2.5px rgba(232, 241, 255, 0.64), 5px 10px 11.180339887498945px -3.75px rgba(232, 241, 255, 0.25); } .framer-ZI4es .framer-7ue5vs { box-shadow: 0.3010936508871964px 0.6021873017743928px 0.6732658709773609px -1.25px rgba(238, 238, 238, 0.72), 1.1442666516217286px 2.288533303243457px 2.558658017412254px -2.5px rgba(238, 238, 238, 0.64), 5px 10px 11.180339887498945px -3.75px rgba(238, 238, 238, 0.25); } .framer-ZI4es .framer-1k77kql { box-shadow: 0.3010936508871964px 0.6021873017743928px 0.6732658709773609px -1.25px rgba(250, 250, 250, 0.72), 1.1442666516217286px 2.288533303243457px 2.558658017412254px -2.5px rgba(250, 250, 250, 0.64), 5px 10px 11.180339887498945px -3.75px rgba(250, 250, 250, 0.25); } .framer-ZI4es .framer-1f7gxcj { align-self: stretch; height: auto; } .framer-ZI4es .framer-tu6s6l { box-shadow: 0.3010936508871964px 0.6021873017743928px 0.6732658709773609px -1.25px rgba(206, 229, 247, 0.72), 1.1442666516217286px 2.288533303243457px 2.558658017412254px -2.5px rgba(206, 229, 247, 0.64), 5px 10px 11.180339887498945px -3.75px rgba(206, 229, 247, 0.25); }}`,
      ]),
      (Q = ne(Le, Re, `framer-ZI4es`)),
      (Q.displayName = `Portfolio`),
      (Q.defaultProps = { height: 3228, width: 1440 }),
      C(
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
                cssFamilyName: `Stack Sans Headline`,
                source: `google`,
                style: `normal`,
                uiFamilyName: `Stack Sans Headline`,
                url: `../../assets/fonts/1PtFg9jZXvmMnkLnuURbaukKZJTyrDV326uH6mSinjBIwc4zIgFCqgUA3ZCX.woff2`,
                weight: `300`,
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
                cssFamilyName: `Stack Sans Headline`,
                source: `google`,
                style: `normal`,
                uiFamilyName: `Stack Sans Headline`,
                url: `../../assets/fonts/1PtFg9jZXvmMnkLnuURbaukKZJTyrDV326uH6mSinjBIwc6KJQFCqgUA3ZCX.woff2`,
                weight: `700`,
              },
            ],
          },
          ...U,
          ..._(ke),
          ..._(Ae),
          ..._(Se),
          ..._(F),
          ..._(ye),
          ..._(O),
          ..._(M),
          ..._(he),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (ze = {
        exports: {
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          default: {
            type: `reactComponent`,
            name: `Framerv0NP7rg_A`,
            slots: [],
            annotations: {
              framerLayoutTemplateFlowEffect: `true`,
              framerIntrinsicHeight: `3228`,
              framerImmutableVariables: `true`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","fixed"]},"TtioI8JsX":{"layout":["fixed","fixed"]},"SCkkeNSqb":{"layout":["fixed","fixed"]},"XH_2l4cqu":{"layout":["fixed","fixed"]}}}`,
              framerComponentViewportWidth: `true`,
              framerResponsiveScreen: `true`,
              framerContractVersion: `1`,
              framerAutoSizeImages: `true`,
              framerResolvesOwnDefaults: `true`,
              framerScrollSections: `{"eAQ3ktVHP":{"pattern":":eAQ3ktVHP","name":"portfolio"}}`,
              framerColorSyntax: `true`,
              framerIntrinsicWidth: `1440`,
              framerDisplayContentsDiv: `false`,
              framerAcceptsLayoutTemplate: `true`,
            },
          },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
$();
export { ze as __FramerMetadata__, Q as default, K as queryParamNames };
//# sourceMappingURL=XfmxDkfsN2OoDIICIbFRpXc6ZfHSbc5Pcx3GjcW1pLA.7AK_WYeE.mjs.map
