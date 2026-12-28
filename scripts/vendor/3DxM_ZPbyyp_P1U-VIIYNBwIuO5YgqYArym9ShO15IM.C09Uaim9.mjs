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
  L as f,
  at as p,
  c as m,
  dt as h,
  it as g,
  j as _,
  m as v,
  nt as y,
  o as b,
  ot as x,
  p as S,
  tt as C,
  u as w,
  v as T,
  x as E,
} from "./framer.CgeXDXIF.mjs";
import { T as D, i as O, o as k, t as A } from "./motion.DPgTyaSM.mjs";
import { a as j, i as M, o as N, r as P } from "./toplevel-deps.Csx_85qA.mjs";
import { i as F, n as I, r as L, t as R } from "./HjTx2_1Fe.CxvDGGVX.mjs";
import { n as z, r as ee } from "./EjG37zR9H.B5UWyJwA.mjs";
var B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (l(),
      f(),
      A(),
      u(),
      N(),
      F(),
      z(),
      (B = {
        mjZiJpFHE: `(min-width: 1440px)`,
        QHMxVGfug: `(min-width: 810px) and (max-width: 1239.98px)`,
        wLDX437tG: `(max-width: 809.98px)`,
        xLe_8WOlV: `(min-width: 1240px) and (max-width: 1439.98px)`,
      }),
      (V = () => typeof document < `u`),
      (H = []),
      (U = `framer-72OWI`),
      (W = {
        mjZiJpFHE: `framer-v-zydxns`,
        QHMxVGfug: `framer-v-sycz6b`,
        wLDX437tG: `framer-v-l5s8v4`,
        xLe_8WOlV: `framer-v-1gunzgs`,
      }),
      (G = (e, t, n) => (e && t ? `position` : n)),
      (K = { Desktop: `mjZiJpFHE`, Laptop: `xLe_8WOlV`, Phone: `wLDX437tG`, Tablet: `QHMxVGfug` }),
      (q = ({ value: e }) =>
        g()
          ? null
          : /*#__PURE__*/ s(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (J = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: K[r.variant] ?? r.variant ?? `mjZiJpFHE`,
      })),
      (Y = /*#__PURE__*/ c(function (e, c) {
        let l = i(null),
          u = c ?? l;
        n();
        let { activeLocale: f, contentLocale: h, setLocale: g } = p();
        d();
        let { style: _, className: T, layoutId: A, variant: j, ...M } = J(e),
          N = a(() => ee({}, h), [h]);
        x(N);
        let [F, I] = y(j, B, !1),
          L = E(U, R, P),
          z = t(b)?.isLayoutTemplate,
          H = !!t(k)?.transition?.layout,
          Y = G(z, H),
          X = () => !V() || ![`QHMxVGfug`, `wLDX437tG`].includes(F),
          Z = () => !V() || F !== `wLDX437tG`;
        return (
          C({}),
          /*#__PURE__*/ s(b.Provider, {
            value: {
              activeVariantId: F,
              humanReadableVariantMap: K,
              primaryVariantId: `mjZiJpFHE`,
              variantClassNames: W,
            },
            children: /*#__PURE__*/ o(O, {
              id: A ?? `EjG37zR9H`,
              children: [
                /*#__PURE__*/ s(q, { value: `html body { background: rgb(253, 251, 248); }` }),
                /*#__PURE__*/ s(D.div, {
                  ...M,
                  className: E(L, `framer-zydxns`, T),
                  ref: u,
                  style: { ..._ },
                  children: /*#__PURE__*/ o(D.div, {
                    className: `framer-9ho63c`,
                    "data-framer-name": `Frame 31`,
                    layout: Y,
                    children: [
                      /*#__PURE__*/ s(`div`, {
                        className: `framer-zlxs7z`,
                        "data-framer-name": `Intro`,
                        children: /*#__PURE__*/ o(`div`, {
                          className: `framer-1y507o4`,
                          children: [
                            /*#__PURE__*/ o(`div`, {
                              className: `framer-xayplg`,
                              "data-framer-name": `Editorial profile`,
                              children: [
                                /*#__PURE__*/ s(S, {
                                  breakpoint: F,
                                  overrides: {
                                    wLDX437tG: {
                                      children: /*#__PURE__*/ s(r, {
                                        children: /*#__PURE__*/ s(`p`, {
                                          dir: `auto`,
                                          style: {
                                            "--font-selector": `R0Y7VmFyZWxhIFJvdW5kLXJlZ3VsYXI=`,
                                            "--framer-font-family": `"Varela Round", "Varela Round Placeholder", sans-serif`,
                                            "--framer-font-open-type-features": `'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on`,
                                            "--framer-font-size": `22px`,
                                            "--framer-letter-spacing": `0.02em`,
                                            "--framer-line-height": `1.3em`,
                                            "--framer-text-alignment": `center`,
                                            "--framer-text-color": `rgb(20, 20, 20)`,
                                          },
                                          children: `Проектирую B2B- и B2B2C-продукты, создаю интуитивные рабочие процессы, внедряю ИИ.`,
                                        }),
                                      }),
                                    },
                                  },
                                  children: /*#__PURE__*/ s(v, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ s(r, {
                                      children: /*#__PURE__*/ s(`p`, {
                                        dir: `auto`,
                                        style: {
                                          "--font-selector": `R0Y7VmFyZWxhIFJvdW5kLXJlZ3VsYXI=`,
                                          "--framer-font-family": `"Varela Round", "Varela Round Placeholder", sans-serif`,
                                          "--framer-font-open-type-features": `'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on`,
                                          "--framer-font-size": `28px`,
                                          "--framer-letter-spacing": `-0.02em`,
                                          "--framer-line-height": `1.35em`,
                                          "--framer-text-alignment": `center`,
                                          "--framer-text-color": `#331a00`,
                                        },
                                        children: `Проектирую B2B- и B2B2C-продукты, создаю интуитивные рабочие процессы, внедряю ИИ.`,
                                      }),
                                    }),
                                    className: `framer-brue2m`,
                                    "data-framer-name": `An Enterprise UX professional with 10+ years of experience. Passionate about finding simple and elegant solutions to solve complex problems. I design products that are user friendly, have intuitive interface and drive business goals. Currently, working on streamlining, simplifying and generally improving Healthcare-related products in US as part of Optum’s (United Healthcare Group) UX team. \u2028I specialize in creative design solutions, focusing on product strategy, visual design, and interaction design. Additionally, I have expertise in design thinking, content strategy, responsive design, accessibility design, design systems, and various aspects of user research.`,
                                    fonts: [`GF;Varela Round-regular`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                }),
                                X() &&
                                  /*#__PURE__*/ o(`div`, {
                                    className: `framer-1ts68m6 hidden-sycz6b hidden-l5s8v4`,
                                    "data-framer-name": `Expertise`,
                                    children: [
                                      /*#__PURE__*/ s(v, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ s(r, {
                                          children: /*#__PURE__*/ s(`h4`, {
                                            className: `framer-styles-preset-hjfyj5`,
                                            "data-styles-preset": `HjTx2_1Fe`,
                                            dir: `auto`,
                                            children: /*#__PURE__*/ s(`strong`, {
                                              children: `Ключевые навыки`,
                                            }),
                                          }),
                                        }),
                                        className: `framer-1urzpld`,
                                        "data-framer-name": `An Enterprise UX professional with 10+ years of experience. Passionate about finding simple and elegant solutions to solve complex problems. I design products that are user friendly, have intuitive interface and drive business goals. Currently, working on streamlining, simplifying and generally improving Healthcare-related products in US as part of Optum’s (United Healthcare Group) UX team. \u2028I specialize in creative design solutions, focusing on product strategy, visual design, and interaction design. Additionally, I have expertise in design thinking, content strategy, responsive design, accessibility design, design systems, and various aspects of user research.`,
                                        fonts: [`Inter`, `Inter-Bold`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ s(v, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ s(r, {
                                          children: /*#__PURE__*/ o(`ul`, {
                                            dir: `auto`,
                                            style: {
                                              "--font-selector": `R0Y7VmFyZWxhIFJvdW5kLXJlZ3VsYXI=`,
                                              "--framer-font-family": `"Varela Round", "Varela Round Placeholder", sans-serif`,
                                              "--framer-font-open-type-features": `'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on`,
                                              "--framer-font-size": `20px`,
                                              "--framer-letter-spacing": `-0.02em`,
                                              "--framer-line-height": `1.35em`,
                                              "--framer-text-color": `#331a00`,
                                            },
                                            children: [
                                              /*#__PURE__*/ s(`li`, {
                                                "data-preset-tag": `p`,
                                                children: /*#__PURE__*/ s(`p`, {
                                                  children: `Сложные пользовательские сценарии в B2B и B2B2C-продуктах`,
                                                }),
                                              }),
                                              /*#__PURE__*/ s(`li`, {
                                                "data-preset-tag": `p`,
                                                children: /*#__PURE__*/ s(`p`, {
                                                  children: `AI-интеграция в существующие и новые продукты`,
                                                }),
                                              }),
                                              /*#__PURE__*/ s(`li`, {
                                                "data-preset-tag": `p`,
                                                children: /*#__PURE__*/ s(`p`, {
                                                  children: `Системное мышление и дизайн-системы`,
                                                }),
                                              }),
                                            ],
                                          }),
                                        }),
                                        className: `framer-10m41pe`,
                                        "data-framer-name": `An Enterprise UX professional with 10+ years of experience. Passionate about finding simple and elegant solutions to solve complex problems. I design products that are user friendly, have intuitive interface and drive business goals. Currently, working on streamlining, simplifying and generally improving Healthcare-related products in US as part of Optum’s (United Healthcare Group) UX team. \u2028I specialize in creative design solutions, focusing on product strategy, visual design, and interaction design. Additionally, I have expertise in design thinking, content strategy, responsive design, accessibility design, design systems, and various aspects of user research.`,
                                        fonts: [`GF;Varela Round-regular`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                              ],
                            }),
                            Z() &&
                              /*#__PURE__*/ s(`div`, {
                                className: `framer-5ukuyp hidden-l5s8v4`,
                                "data-framer-name": `Frame 3`,
                                children: /*#__PURE__*/ s(S, {
                                  breakpoint: F,
                                  overrides: {
                                    QHMxVGfug: {
                                      background: {
                                        alt: ``,
                                        fit: `fill`,
                                        pixelHeight: 913,
                                        pixelWidth: 874,
                                        positionX: `center`,
                                        positionY: `top`,
                                        sizes: `282.8773px`,
                                        src: `../../assets/images/hJPUTXodnM8nITCe8m4V9ZHYvaQ.png`,
                                        srcSet: `../../assets/images/hJPUTXodnM8nITCe8m4V9ZHYvaQ.png 874w`,
                                      },
                                      fitImageDimension: `width`,
                                    },
                                    xLe_8WOlV: {
                                      background: {
                                        alt: ``,
                                        fit: `fill`,
                                        pixelHeight: 913,
                                        pixelWidth: 874,
                                        positionX: `center`,
                                        positionY: `top`,
                                        sizes: `648.6554px`,
                                        src: `../../assets/images/hJPUTXodnM8nITCe8m4V9ZHYvaQ.png`,
                                        srcSet: `../../assets/images/hJPUTXodnM8nITCe8m4V9ZHYvaQ.png 874w`,
                                      },
                                      fitImageDimension: `width`,
                                    },
                                  },
                                  children: /*#__PURE__*/ s(m, {
                                    background: {
                                      alt: ``,
                                      fit: `fit`,
                                      pixelHeight: 913,
                                      pixelWidth: 874,
                                      positionX: `center`,
                                      positionY: `top`,
                                      sizes: `283px`,
                                      src: `../../assets/images/hJPUTXodnM8nITCe8m4V9ZHYvaQ.png`,
                                      srcSet: `../../assets/images/hJPUTXodnM8nITCe8m4V9ZHYvaQ.png 874w`,
                                    },
                                    className: `framer-1cdko0x`,
                                    "data-border": !0,
                                  }),
                                }),
                              }),
                          ],
                        }),
                      }),
                      /*#__PURE__*/ o(`div`, {
                        className: `framer-5tkcsy`,
                        "data-framer-name": `Body`,
                        children: [
                          /*#__PURE__*/ o(`div`, {
                            className: `framer-99fpp8`,
                            "data-framer-name": `Experience`,
                            children: [
                              /*#__PURE__*/ s(v, {
                                __fromCanvasComponent: !0,
                                children: /*#__PURE__*/ s(r, {
                                  children: /*#__PURE__*/ s(`h1`, {
                                    dir: `auto`,
                                    style: {
                                      "--font-selector": `R0Y7U3RhY2sgU2FucyBIZWFkbGluZS03MDA=`,
                                      "--framer-font-family": `"Stack Sans Headline", "Stack Sans Headline Placeholder", sans-serif`,
                                      "--framer-font-size": `calc(var(--framer-root-font-size, 1rem) * 2.4)`,
                                      "--framer-font-weight": `700`,
                                      "--framer-line-height": `1.4em`,
                                      "--framer-text-color": `rgb(51, 26, 0)`,
                                      "--framer-text-transform": `capitalize`,
                                    },
                                    children: `Опыт`,
                                  }),
                                }),
                                className: `framer-1uc9pha`,
                                "data-framer-name": `Experience`,
                                fonts: [`GF;Stack Sans Headline-700`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                              /*#__PURE__*/ o(`div`, {
                                className: `framer-1nrlq8a`,
                                "data-framer-name": `Frame 6`,
                                children: [
                                  Z() &&
                                    /*#__PURE__*/ s(m, {
                                      background: {
                                        alt: ``,
                                        fit: `fill`,
                                        pixelHeight: 88,
                                        pixelWidth: 92,
                                        sizes: `46px`,
                                        src: `../../assets/images/r7bC0IDXaduJs1ya3dBMlgdYc.png`,
                                      },
                                      className: `framer-o5yydd hidden-l5s8v4`,
                                      "data-framer-name": `image 1`,
                                    }),
                                  /*#__PURE__*/ o(`div`, {
                                    className: `framer-1pd5999`,
                                    "data-framer-name": `Frame 7`,
                                    children: [
                                      /*#__PURE__*/ o(`div`, {
                                        className: `framer-4f3f9p`,
                                        "data-framer-name": `Frame 4`,
                                        children: [
                                          /*#__PURE__*/ s(v, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ s(r, {
                                              children: /*#__PURE__*/ o(`p`, {
                                                dir: `auto`,
                                                style: {
                                                  "--font-selector": `R0Y7VmFyZWxhIFJvdW5kLXJlZ3VsYXI=`,
                                                  "--framer-font-family": `"Varela Round", "Varela Round Placeholder", sans-serif`,
                                                  "--framer-font-open-type-features": `'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on`,
                                                  "--framer-letter-spacing": `0.02em`,
                                                  "--framer-line-height": `1.3em`,
                                                  "--framer-text-color": `rgb(20, 20, 20)`,
                                                },
                                                children: [
                                                  /*#__PURE__*/ s(`span`, {
                                                    style: {
                                                      "--framer-font-size": `calc(var(--framer-root-font-size, 1rem) * 1.2)`,
                                                    },
                                                    children: /*#__PURE__*/ s(`strong`, {
                                                      children: `Sr. Product UX Designer`,
                                                    }),
                                                  }),
                                                  /*#__PURE__*/ s(`br`, {}),
                                                  /*#__PURE__*/ s(`span`, {
                                                    style: {
                                                      "--framer-font-size": `calc(var(--framer-root-font-size, 1rem) * 1.2)`,
                                                    },
                                                    children: `Optum (Subsidiary of United Healthcare Group)`,
                                                  }),
                                                ],
                                              }),
                                            }),
                                            className: `framer-1g0hcvm`,
                                            "data-framer-name": `Optum (United Healthcare Group) - Principal Enterprise UX Designer`,
                                            fonts: [`GF;Varela Round-regular`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                          /*#__PURE__*/ s(v, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ s(r, {
                                              children: /*#__PURE__*/ s(`p`, {
                                                dir: `auto`,
                                                style: {
                                                  "--font-selector": `R0Y7VmFyZWxhIFJvdW5kLXJlZ3VsYXI=`,
                                                  "--framer-font-family": `"Varela Round", "Varela Round Placeholder", sans-serif`,
                                                  "--framer-font-open-type-features": `'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on`,
                                                  "--framer-font-size": `calc(var(--framer-root-font-size, 1rem) * 1.2)`,
                                                  "--framer-letter-spacing": `0.02em`,
                                                  "--framer-line-height": `1.3em`,
                                                  "--framer-text-color": `rgb(20, 20, 20)`,
                                                },
                                                children: `09.2022 – по настоящее время`,
                                              }),
                                            }),
                                            className: `framer-17ygzcf`,
                                            "data-framer-name": `Sep 2022 - Present / Full-time`,
                                            fonts: [`GF;Varela Round-regular`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        ],
                                      }),
                                      /*#__PURE__*/ s(v, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ o(r, {
                                          children: [
                                            /*#__PURE__*/ s(`p`, {
                                              dir: `auto`,
                                              style: {
                                                "--font-selector": `R0Y7VmFyZWxhIFJvdW5kLXJlZ3VsYXI=`,
                                                "--framer-font-family": `"Varela Round", "Varela Round Placeholder", sans-serif`,
                                                "--framer-font-open-type-features": `'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on`,
                                                "--framer-font-size": `calc(var(--framer-root-font-size, 1rem) * 1.2)`,
                                                "--framer-letter-spacing": `0.02em`,
                                                "--framer-line-height": `1.3em`,
                                                "--framer-text-color": `rgb(20, 20, 20)`,
                                              },
                                              children: `Трансформирую сложные B2B-системы в современные, масштабируемые порталы с консистентным UI. `,
                                            }),
                                            /*#__PURE__*/ s(`p`, {
                                              dir: `auto`,
                                              style: {
                                                "--font-selector": `R0Y7VmFyZWxhIFJvdW5kLXJlZ3VsYXI=`,
                                                "--framer-font-family": `"Varela Round", "Varela Round Placeholder", sans-serif`,
                                                "--framer-font-open-type-features": `'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on`,
                                                "--framer-font-size": `calc(var(--framer-root-font-size, 1rem) * 1.2)`,
                                                "--framer-letter-spacing": `0.02em`,
                                                "--framer-line-height": `1.3em`,
                                                "--framer-text-color": `rgb(20, 20, 20)`,
                                              },
                                              children: `Последние два года я работала над тремя ключевыми проектами:`,
                                            }),
                                            /*#__PURE__*/ o(`ul`, {
                                              dir: `auto`,
                                              style: {
                                                "--font-selector": `R0Y7VmFyZWxhIFJvdW5kLXJlZ3VsYXI=`,
                                                "--framer-font-family": `"Varela Round", "Varela Round Placeholder", sans-serif`,
                                                "--framer-font-open-type-features": `'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on`,
                                                "--framer-font-size": `calc(var(--framer-root-font-size, 1rem) * 1.2)`,
                                                "--framer-letter-spacing": `0.02em`,
                                                "--framer-line-height": `1.3em`,
                                                "--framer-text-color": `rgb(20, 20, 20)`,
                                              },
                                              children: [
                                                /*#__PURE__*/ s(`li`, {
                                                  "data-preset-tag": `p`,
                                                  children: /*#__PURE__*/ o(`p`, {
                                                    children: [
                                                      /*#__PURE__*/ s(`strong`, {
                                                        children: `Enrollments:`,
                                                      }),
                                                      ` Веду поэтапную трансформацию legacy-систем онбординга в интуитивно понятный портал самообслуживания, не требующий дополнительного обучения пользователей. После первого релиза количество обращений в поддержку по вопросам регистрации снизилось более чем на 40%. (`,
                                                      /*#__PURE__*/ s(w, {
                                                        href: { webPageId: `VxhmcIrmF` },
                                                        motionChild: !0,
                                                        nodeId: `Z7LidUuh6`,
                                                        openInNewTab: !1,
                                                        relValues: [],
                                                        scopeId: `EjG37zR9H`,
                                                        smoothScroll: !1,
                                                        children: /*#__PURE__*/ s(D.a, {
                                                          className: `framer-styles-preset-5o0yrv`,
                                                          "data-styles-preset": `dnqfQO1cP`,
                                                          children: `Смотреть кейс`,
                                                        }),
                                                      }),
                                                      `.)`,
                                                    ],
                                                  }),
                                                }),
                                                /*#__PURE__*/ s(`li`, {
                                                  "data-preset-tag": `p`,
                                                  children: /*#__PURE__*/ o(`p`, {
                                                    children: [
                                                      /*#__PURE__*/ s(`strong`, {
                                                        children: `AI-powered PDF Mapping:`,
                                                      }),
                                                      ` Совместно с командой разработала AI-плагин для автоматизации настройки Enrollments, позволяющий объединять данные из множества PDF-форм в единую цифровую форму регистрации и поддерживать сценарий many-to-one. (`,
                                                      /*#__PURE__*/ s(w, {
                                                        href: { webPageId: `ZZVh6lBF_` },
                                                        motionChild: !0,
                                                        nodeId: `Z7LidUuh6`,
                                                        openInNewTab: !1,
                                                        relValues: [],
                                                        scopeId: `EjG37zR9H`,
                                                        smoothScroll: !1,
                                                        children: /*#__PURE__*/ s(D.a, {
                                                          className: `framer-styles-preset-5o0yrv`,
                                                          "data-styles-preset": `dnqfQO1cP`,
                                                          children: `Смотреть кейс`,
                                                        }),
                                                      }),
                                                      `.)`,
                                                    ],
                                                  }),
                                                }),
                                                /*#__PURE__*/ s(`li`, {
                                                  "data-preset-tag": `p`,
                                                  children: /*#__PURE__*/ o(`p`, {
                                                    children: [
                                                      /*#__PURE__*/ s(`strong`, {
                                                        children: `Connect Center Hub:`,
                                                      }),
                                                      ` Объединяю несколько legacy-продуктов в единый портал с общим логином и консистентным пользовательским интерфейсом. (`,
                                                      /*#__PURE__*/ s(w, {
                                                        href: { webPageId: `yNWqB1Ufr` },
                                                        motionChild: !0,
                                                        nodeId: `Z7LidUuh6`,
                                                        openInNewTab: !1,
                                                        relValues: [],
                                                        scopeId: `EjG37zR9H`,
                                                        smoothScroll: !1,
                                                        children: /*#__PURE__*/ s(D.a, {
                                                          className: `framer-styles-preset-5o0yrv`,
                                                          "data-styles-preset": `dnqfQO1cP`,
                                                          children: `Смотреть кейс`,
                                                        }),
                                                      }),
                                                      `.)`,
                                                    ],
                                                  }),
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                        className: `framer-rn0h17`,
                                        "data-framer-name": `As a\xA0Principal Enterprise UX Designer\xA0at Optum, I led the design of innovative and user-centered solutions for both new and legacy healthcare products, directly impacting the experiences of healthcare professionals and patients. I spearheaded multiple projects, conducting user research, analyzing data, and collaborating with cross-functional teams to define and deliver intuitive, accessible, and scalable designs. By creating wireframes, prototypes, and design specifications, I effectively communicated solutions that balanced user needs with business goals. I also mentored junior designers, advocated for user-centered design principles, and presented design strategies to stakeholders, ensuring alignment and buy-in. My work contributed to improving healthcare workflows and enhancing patient outcomes, while staying ahead of industry trends and regulatory requirements.`,
                                        fonts: [`GF;Varela Round-regular`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ o(`div`, {
                                className: `framer-uz9yxx`,
                                "data-framer-name": `Frame 5`,
                                children: [
                                  Z() &&
                                    /*#__PURE__*/ s(m, {
                                      background: {
                                        alt: ``,
                                        fit: `fill`,
                                        pixelHeight: 96,
                                        pixelWidth: 96,
                                        sizes: `48px`,
                                        src: `../../assets/images/qHjkpmP5eOpfBDvzmrgj0sA.png`,
                                      },
                                      className: `framer-tmeeqy hidden-l5s8v4`,
                                      "data-framer-name": `image 2`,
                                    }),
                                  /*#__PURE__*/ o(`div`, {
                                    className: `framer-1nr9ryq`,
                                    "data-framer-name": `Frame 9`,
                                    children: [
                                      /*#__PURE__*/ o(`div`, {
                                        className: `framer-1y2sdc7`,
                                        "data-framer-name": `Frame 8`,
                                        children: [
                                          /*#__PURE__*/ s(v, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ s(r, {
                                              children: /*#__PURE__*/ o(`p`, {
                                                dir: `auto`,
                                                style: {
                                                  "--font-selector": `R0Y7VmFyZWxhIFJvdW5kLXJlZ3VsYXI=`,
                                                  "--framer-font-family": `"Varela Round", "Varela Round Placeholder", sans-serif`,
                                                  "--framer-font-open-type-features": `'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on`,
                                                  "--framer-font-size": `calc(var(--framer-root-font-size, 1rem) * 1.2)`,
                                                  "--framer-letter-spacing": `0.02em`,
                                                  "--framer-line-height": `1.3em`,
                                                  "--framer-text-color": `rgb(20, 20, 20)`,
                                                },
                                                children: [
                                                  /*#__PURE__*/ s(`strong`, {
                                                    children: `Sr. UX, UI Application Designer`,
                                                  }),
                                                  /*#__PURE__*/ s(`br`, {}),
                                                  `TransUnion`,
                                                ],
                                              }),
                                            }),
                                            className: `framer-10cx6sp`,
                                            "data-framer-name": `Optum (United Healthcare Group) - Principal Enterprise UX Designer`,
                                            fonts: [`GF;Varela Round-regular`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                          /*#__PURE__*/ s(v, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ s(r, {
                                              children: /*#__PURE__*/ s(`p`, {
                                                dir: `auto`,
                                                style: {
                                                  "--font-selector": `R0Y7VmFyZWxhIFJvdW5kLXJlZ3VsYXI=`,
                                                  "--framer-font-family": `"Varela Round", "Varela Round Placeholder", sans-serif`,
                                                  "--framer-font-open-type-features": `'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on`,
                                                  "--framer-font-size": `calc(var(--framer-root-font-size, 1rem) * 1.2)`,
                                                  "--framer-letter-spacing": `0.02em`,
                                                  "--framer-line-height": `1.3em`,
                                                  "--framer-text-color": `rgb(20, 20, 20)`,
                                                },
                                                children: `10.2016 - 09.2022`,
                                              }),
                                            }),
                                            className: `framer-1iyj4g9`,
                                            "data-framer-name": `Oct 2016 - Sep 2022 / Full-time`,
                                            fonts: [`GF;Varela Round-regular`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        ],
                                      }),
                                      /*#__PURE__*/ s(v, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ s(r, {
                                          children: /*#__PURE__*/ o(`ul`, {
                                            dir: `auto`,
                                            style: {
                                              "--font-selector": `R0Y7VmFyZWxhIFJvdW5kLXJlZ3VsYXI=`,
                                              "--framer-font-family": `"Varela Round", "Varela Round Placeholder", sans-serif`,
                                              "--framer-font-open-type-features": `'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on`,
                                              "--framer-font-size": `calc(var(--framer-root-font-size, 1rem) * 1.2)`,
                                              "--framer-letter-spacing": `0.02em`,
                                              "--framer-line-height": `1.3em`,
                                              "--framer-text-color": `rgb(20, 20, 20)`,
                                            },
                                            children: [
                                              /*#__PURE__*/ s(`li`, {
                                                "data-preset-tag": `p`,
                                                children: /*#__PURE__*/ s(`p`, {
                                                  children: `Руководила объединением нескольких Salesforce-порталов поддержки в единую корпоративную тикетинговую платформу с консистентным UX.`,
                                                }),
                                              }),
                                              /*#__PURE__*/ s(`li`, {
                                                "data-preset-tag": `p`,
                                                children: /*#__PURE__*/ s(`p`, {
                                                  children: `Проводила исследования и проектировала сложные пользовательские сценарии.`,
                                                }),
                                              }),
                                              /*#__PURE__*/ s(`li`, {
                                                "data-preset-tag": `p`,
                                                children: /*#__PURE__*/ s(`p`, {
                                                  children: `Сотрудничала с кросс-функциональными командами и контролировала качество реализации на разных платформах и рынках.`,
                                                }),
                                              }),
                                              /*#__PURE__*/ s(`li`, {
                                                "data-preset-tag": `p`,
                                                children: /*#__PURE__*/ s(`p`, {
                                                  children: `Развивала UX-практики и стандартизировала дизайн-процессы компании.`,
                                                }),
                                              }),
                                            ],
                                          }),
                                        }),
                                        className: `framer-1z0m8c5`,
                                        "data-framer-name": `At TransUnion I conducted research, analysis, and interpretation of diverse inputs to define and document user experience requirements. Advocated for user needs to guide and enhance design decisions. Developed comprehensive design deliverables, including wireframes, prototypes, site maps, feature lists, and specifications. Collaborated closely with cross-functional teams, including visual designers, content specialists, and developers, throughout ideation, design, and development stages. Provided ongoing consultation during development and rollout to ensure accurate implementation and communication of designs. Contributed to internal innovation initiatives focused on advancing user experience practices.`,
                                        fonts: [`GF;Varela Round-regular`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ o(`div`, {
                                className: `framer-gjfouf`,
                                "data-framer-name": `Frame 6`,
                                children: [
                                  Z() &&
                                    /*#__PURE__*/ s(m, {
                                      background: {
                                        alt: ``,
                                        fit: `fit`,
                                        pixelHeight: 54,
                                        pixelWidth: 110,
                                        positionX: `center`,
                                        positionY: `center`,
                                        sizes: `48px`,
                                        src: `../../assets/images/lYRDD06wj5Ko5r9wQu8G04GTFnA.png`,
                                      },
                                      className: `framer-56r56h hidden-l5s8v4`,
                                      "data-framer-name": `image 2`,
                                    }),
                                  /*#__PURE__*/ o(`div`, {
                                    className: `framer-158s5kx`,
                                    "data-framer-name": `Frame 9`,
                                    children: [
                                      /*#__PURE__*/ o(`div`, {
                                        className: `framer-8t8iis`,
                                        "data-framer-name": `Frame 8`,
                                        children: [
                                          /*#__PURE__*/ o(`div`, {
                                            className: `framer-1n3s4h1`,
                                            children: [
                                              /*#__PURE__*/ s(v, {
                                                __fromCanvasComponent: !0,
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    dir: `auto`,
                                                    style: {
                                                      "--font-selector": `R0Y7VmFyZWxhIFJvdW5kLXJlZ3VsYXI=`,
                                                      "--framer-font-family": `"Varela Round", "Varela Round Placeholder", sans-serif`,
                                                      "--framer-font-open-type-features": `'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on`,
                                                      "--framer-font-size": `calc(var(--framer-root-font-size, 1rem) * 1.2)`,
                                                      "--framer-letter-spacing": `0.02em`,
                                                      "--framer-line-height": `1.3em`,
                                                      "--framer-text-color": `rgb(20, 20, 20)`,
                                                    },
                                                    children: /*#__PURE__*/ s(`strong`, {
                                                      children: `UX Architect`,
                                                    }),
                                                  }),
                                                }),
                                                className: `framer-xpnsyz`,
                                                "data-framer-name": `Optum (United Healthcare Group) - Principal Enterprise UX Designer`,
                                                fonts: [`GF;Varela Round-regular`],
                                                verticalAlignment: `top`,
                                                withExternalLayout: !0,
                                              }),
                                              /*#__PURE__*/ s(v, {
                                                __fromCanvasComponent: !0,
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    dir: `auto`,
                                                    style: {
                                                      "--font-selector": `R0Y7VmFyZWxhIFJvdW5kLXJlZ3VsYXI=`,
                                                      "--framer-font-family": `"Varela Round", "Varela Round Placeholder", sans-serif`,
                                                      "--framer-font-open-type-features": `'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on`,
                                                      "--framer-font-size": `calc(var(--framer-root-font-size, 1rem) * 1.2)`,
                                                      "--framer-letter-spacing": `0.02em`,
                                                      "--framer-line-height": `1.3em`,
                                                      "--framer-text-color": `rgb(20, 20, 20)`,
                                                    },
                                                    children: `Premier Farnell`,
                                                  }),
                                                }),
                                                className: `framer-1ezed3g`,
                                                "data-framer-name": `Optum (United Healthcare Group) - Principal Enterprise UX Designer`,
                                                fonts: [`GF;Varela Round-regular`],
                                                verticalAlignment: `top`,
                                                withExternalLayout: !0,
                                              }),
                                            ],
                                          }),
                                          /*#__PURE__*/ s(v, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ s(r, {
                                              children: /*#__PURE__*/ s(`p`, {
                                                dir: `auto`,
                                                style: {
                                                  "--font-selector": `R0Y7VmFyZWxhIFJvdW5kLXJlZ3VsYXI=`,
                                                  "--framer-font-family": `"Varela Round", "Varela Round Placeholder", sans-serif`,
                                                  "--framer-font-open-type-features": `'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on`,
                                                  "--framer-font-size": `calc(var(--framer-root-font-size, 1rem) * 1.2)`,
                                                  "--framer-letter-spacing": `0.02em`,
                                                  "--framer-line-height": `1.3em`,
                                                  "--framer-text-color": `rgb(20, 20, 20)`,
                                                },
                                                children: `01.2016 - 06.2016`,
                                              }),
                                            }),
                                            className: `framer-1fjf8fq`,
                                            "data-framer-name": `Oct 2016 - Sep 2022 / Full-time`,
                                            fonts: [`GF;Varela Round-regular`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        ],
                                      }),
                                      /*#__PURE__*/ s(v, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ s(r, {
                                          children: /*#__PURE__*/ o(`ul`, {
                                            dir: `auto`,
                                            style: {
                                              "--font-selector": `R0Y7VmFyZWxhIFJvdW5kLXJlZ3VsYXI=`,
                                              "--framer-font-family": `"Varela Round", "Varela Round Placeholder", sans-serif`,
                                              "--framer-font-open-type-features": `'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on`,
                                              "--framer-font-size": `calc(var(--framer-root-font-size, 1rem) * 1.2)`,
                                              "--framer-letter-spacing": `0.02em`,
                                              "--framer-line-height": `1.3em`,
                                              "--framer-text-color": `rgb(20, 20, 20)`,
                                            },
                                            children: [
                                              /*#__PURE__*/ s(`li`, {
                                                "data-preset-tag": `p`,
                                                children: /*#__PURE__*/ s(`p`, {
                                                  children: `Руководила дизайном B2C-продуктов, оптимизируя пользовательские сценарии, CJM и конверсию.`,
                                                }),
                                              }),
                                              /*#__PURE__*/ s(`li`, {
                                                "data-preset-tag": `p`,
                                                children: /*#__PURE__*/ s(`p`, {
                                                  children: `Совместно с маркетингом и контент-командой улучшала UX посадочных страниц и вовлечённость пользователей.`,
                                                }),
                                              }),
                                              /*#__PURE__*/ s(`li`, {
                                                "data-preset-tag": `p`,
                                                children: /*#__PURE__*/ s(`p`, {
                                                  children: `Анализировала веб- и продуктовые метрики для выявления точек роста и устранения барьеров в пользовательских сценариях.`,
                                                }),
                                              }),
                                            ],
                                          }),
                                        }),
                                        className: `framer-1eruyh0`,
                                        "data-framer-name": `At Premier Farnell I led the development of data-driven products aimed at improving operational efficiencies through advanced analytics and automation. Our focus on enhancing usability ensured intuitive experiences tailored to stakeholders and end-users. Additionally, we modernized legacy products by integrating cutting-edge technologies, aligning them with industry standards, and enhancing their long-term capabilities. These efforts aimed to drive innovation, efficiency, and user satisfaction across diverse domains and applications.`,
                                        fonts: [`GF;Varela Round-regular`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ o(`div`, {
                                className: `framer-1ii0wlc`,
                                "data-framer-name": `Frame 7`,
                                children: [
                                  Z() &&
                                    /*#__PURE__*/ s(m, {
                                      background: {
                                        alt: ``,
                                        fit: `fill`,
                                        pixelHeight: 96,
                                        pixelWidth: 96,
                                        sizes: `48px`,
                                        src: `../../assets/images/qHjkpmP5eOpfBDvzmrgj0sA.png`,
                                      },
                                      className: `framer-1120suc hidden-l5s8v4`,
                                      "data-framer-name": `image 2`,
                                    }),
                                  /*#__PURE__*/ o(`div`, {
                                    className: `framer-9juxuv`,
                                    "data-framer-name": `Frame 9`,
                                    children: [
                                      /*#__PURE__*/ o(`div`, {
                                        className: `framer-1g4u3qr`,
                                        "data-framer-name": `Frame 8`,
                                        children: [
                                          /*#__PURE__*/ o(`div`, {
                                            className: `framer-k47big`,
                                            children: [
                                              /*#__PURE__*/ s(v, {
                                                __fromCanvasComponent: !0,
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    dir: `auto`,
                                                    style: {
                                                      "--font-selector": `R0Y7VmFyZWxhIFJvdW5kLXJlZ3VsYXI=`,
                                                      "--framer-font-family": `"Varela Round", "Varela Round Placeholder", sans-serif`,
                                                      "--framer-font-open-type-features": `'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on`,
                                                      "--framer-font-size": `calc(var(--framer-root-font-size, 1rem) * 1.2)`,
                                                      "--framer-letter-spacing": `0.02em`,
                                                      "--framer-line-height": `1.3em`,
                                                      "--framer-text-color": `rgb(20, 20, 20)`,
                                                    },
                                                    children: /*#__PURE__*/ s(`strong`, {
                                                      children: `Business Analyst (Product Owner/UX Designer)`,
                                                    }),
                                                  }),
                                                }),
                                                className: `framer-1wnefdr`,
                                                "data-framer-name": `Optum (United Healthcare Group) - Principal Enterprise UX Designer`,
                                                fonts: [`GF;Varela Round-regular`],
                                                verticalAlignment: `top`,
                                                withExternalLayout: !0,
                                              }),
                                              /*#__PURE__*/ s(v, {
                                                __fromCanvasComponent: !0,
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    dir: `auto`,
                                                    style: {
                                                      "--font-selector": `R0Y7VmFyZWxhIFJvdW5kLXJlZ3VsYXI=`,
                                                      "--framer-font-family": `"Varela Round", "Varela Round Placeholder", sans-serif`,
                                                      "--framer-font-open-type-features": `'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on`,
                                                      "--framer-font-size": `calc(var(--framer-root-font-size, 1rem) * 1.2)`,
                                                      "--framer-letter-spacing": `0.02em`,
                                                      "--framer-line-height": `1.3em`,
                                                      "--framer-text-color": `rgb(20, 20, 20)`,
                                                    },
                                                    children: `TransUnion`,
                                                  }),
                                                }),
                                                className: `framer-1esojuv`,
                                                "data-framer-name": `Optum (United Healthcare Group) - Principal Enterprise UX Designer`,
                                                fonts: [`GF;Varela Round-regular`],
                                                verticalAlignment: `top`,
                                                withExternalLayout: !0,
                                              }),
                                            ],
                                          }),
                                          /*#__PURE__*/ s(v, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ s(r, {
                                              children: /*#__PURE__*/ s(`p`, {
                                                dir: `auto`,
                                                style: {
                                                  "--font-selector": `R0Y7VmFyZWxhIFJvdW5kLXJlZ3VsYXI=`,
                                                  "--framer-font-family": `"Varela Round", "Varela Round Placeholder", sans-serif`,
                                                  "--framer-font-open-type-features": `'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on`,
                                                  "--framer-font-size": `calc(var(--framer-root-font-size, 1rem) * 1.2)`,
                                                  "--framer-letter-spacing": `0.02em`,
                                                  "--framer-line-height": `1.3em`,
                                                  "--framer-text-color": `rgb(20, 20, 20)`,
                                                },
                                                children: `02.2008 - 10.2015`,
                                              }),
                                            }),
                                            className: `framer-vsyanl`,
                                            "data-framer-name": `Oct 2016 - Sep 2022 / Full-time`,
                                            fonts: [`GF;Varela Round-regular`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        ],
                                      }),
                                      /*#__PURE__*/ s(v, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ s(r, {
                                          children: /*#__PURE__*/ o(`ul`, {
                                            dir: `auto`,
                                            style: {
                                              "--font-selector": `R0Y7VmFyZWxhIFJvdW5kLXJlZ3VsYXI=`,
                                              "--framer-font-family": `"Varela Round", "Varela Round Placeholder", sans-serif`,
                                              "--framer-font-open-type-features": `'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on`,
                                              "--framer-font-size": `calc(var(--framer-root-font-size, 1rem) * 1.2)`,
                                              "--framer-letter-spacing": `0.02em`,
                                              "--framer-line-height": `1.3em`,
                                              "--framer-text-color": `rgb(20, 20, 20)`,
                                            },
                                            children: [
                                              /*#__PURE__*/ s(`li`, {
                                                "data-preset-tag": `p`,
                                                children: /*#__PURE__*/ s(`p`, {
                                                  children: `Работала в глобальной команде Shared Services, отвечая за развитие цифрового присутствия TransUnion на международных рынках.`,
                                                }),
                                              }),
                                              /*#__PURE__*/ s(`li`, {
                                                "data-preset-tag": `p`,
                                                children: /*#__PURE__*/ s(`p`, {
                                                  children: `Управляла развитием TransUnion.com и международных версий сайта: UX/UI, веб-аналитика и контент.`,
                                                }),
                                              }),
                                              /*#__PURE__*/ s(`li`, {
                                                "data-preset-tag": `p`,
                                                children: /*#__PURE__*/ s(`p`, {
                                                  children: `Спроектировала с нуля первый полностью онлайн-продукт TransUnion: CJM, информационную архитектуру, вайрфреймы и прототипы.`,
                                                }),
                                              }),
                                              /*#__PURE__*/ s(`li`, {
                                                "data-preset-tag": `p`,
                                                children: /*#__PURE__*/ s(`p`, {
                                                  children: `Участвовала в редизайне бренда (2012–2014), обновляя интерфейсы в соответствии с новой визуальной стратегией.`,
                                                }),
                                              }),
                                            ],
                                          }),
                                        }),
                                        className: `framer-27k2tt`,
                                        "data-framer-name": `I fulfilled a hybrid role encompassing Product Owner, Product Analyst, and UX Designer responsibilities. My duties included defining project objectives and requirements, conducting usability testing, analyzing findings, and refining design solutions based on UX study results. I created site maps, wireframes, high-fidelity mockups, and interactive prototypes. Through collaborative efforts with business units and IT, I ensured the seamless integration of new developments with existing web platforms, thereby optimizing functionality and operational efficiency.`,
                                        fonts: [`GF;Varela Round-regular`],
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
                            className: `framer-sf9b9g`,
                            "data-framer-name": `Education`,
                            children: [
                              /*#__PURE__*/ s(v, {
                                __fromCanvasComponent: !0,
                                children: /*#__PURE__*/ s(r, {
                                  children: /*#__PURE__*/ s(`h1`, {
                                    dir: `auto`,
                                    style: {
                                      "--font-selector": `R0Y7U3RhY2sgU2FucyBIZWFkbGluZS03MDA=`,
                                      "--framer-font-family": `"Stack Sans Headline", "Stack Sans Headline Placeholder", sans-serif`,
                                      "--framer-font-size": `calc(var(--framer-root-font-size, 1rem) * 2.4)`,
                                      "--framer-font-weight": `700`,
                                      "--framer-line-height": `1.4em`,
                                      "--framer-text-color": `rgb(51, 26, 0)`,
                                      "--framer-text-transform": `capitalize`,
                                    },
                                    children: /*#__PURE__*/ s(`strong`, {
                                      children: `Образование`,
                                    }),
                                  }),
                                }),
                                className: `framer-16gdc3u`,
                                "data-framer-name": `Education`,
                                fonts: [`GF;Stack Sans Headline-700`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                              /*#__PURE__*/ o(`div`, {
                                className: `framer-ebyrxg`,
                                "data-framer-name": `Frame 29`,
                                children: [
                                  /*#__PURE__*/ o(`div`, {
                                    className: `framer-1vjhmy7`,
                                    "data-framer-name": `Frame 7`,
                                    children: [
                                      /*#__PURE__*/ s(m, {
                                        background: {
                                          alt: ``,
                                          fit: `fill`,
                                          pixelHeight: 78,
                                          pixelWidth: 70,
                                          sizes: `46px`,
                                          src: `../../assets/images/ZqWKuXSlyYsXMTTbmDmcl3Xt6ao.png`,
                                        },
                                        className: `framer-lfn6mu`,
                                        "data-framer-name": `image 1`,
                                      }),
                                      /*#__PURE__*/ o(`div`, {
                                        className: `framer-p7uwfp`,
                                        "data-framer-name": `Frame 7`,
                                        children: [
                                          /*#__PURE__*/ o(`div`, {
                                            className: `framer-12rknq3`,
                                            "data-framer-name": `Frame 4`,
                                            children: [
                                              /*#__PURE__*/ s(v, {
                                                __fromCanvasComponent: !0,
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    dir: `auto`,
                                                    style: {
                                                      "--font-selector": `R0Y7VmFyZWxhIFJvdW5kLXJlZ3VsYXI=`,
                                                      "--framer-font-family": `"Varela Round", "Varela Round Placeholder", sans-serif`,
                                                      "--framer-font-open-type-features": `'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on`,
                                                      "--framer-font-size": `calc(var(--framer-root-font-size, 1rem) * 1.2)`,
                                                      "--framer-letter-spacing": `0.02em`,
                                                      "--framer-line-height": `1.3em`,
                                                      "--framer-text-color": `rgb(20, 20, 20)`,
                                                    },
                                                    children: /*#__PURE__*/ s(`strong`, {
                                                      children: `DePaul University`,
                                                    }),
                                                  }),
                                                }),
                                                className: `framer-w6wyjl`,
                                                "data-framer-name": `DePaul University`,
                                                fonts: [`GF;Varela Round-regular`],
                                                verticalAlignment: `top`,
                                                withExternalLayout: !0,
                                              }),
                                              /*#__PURE__*/ s(v, {
                                                __fromCanvasComponent: !0,
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    dir: `auto`,
                                                    style: {
                                                      "--font-selector": `R0Y7VmFyZWxhIFJvdW5kLXJlZ3VsYXI=`,
                                                      "--framer-font-family": `"Varela Round", "Varela Round Placeholder", sans-serif`,
                                                      "--framer-font-open-type-features": `'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on`,
                                                      "--framer-font-size": `calc(var(--framer-root-font-size, 1rem) * 1.2)`,
                                                      "--framer-letter-spacing": `0.02em`,
                                                      "--framer-line-height": `1.3em`,
                                                      "--framer-text-color": `rgb(20, 20, 20)`,
                                                    },
                                                    children: `2009 - 2012`,
                                                  }),
                                                }),
                                                className: `framer-1d0pyj0`,
                                                "data-framer-name": `2009 - 2012`,
                                                fonts: [`GF;Varela Round-regular`],
                                                verticalAlignment: `top`,
                                                withExternalLayout: !0,
                                              }),
                                            ],
                                          }),
                                          /*#__PURE__*/ s(v, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ s(r, {
                                              children: /*#__PURE__*/ s(`p`, {
                                                dir: `auto`,
                                                style: {
                                                  "--font-selector": `R0Y7VmFyZWxhIFJvdW5kLXJlZ3VsYXI=`,
                                                  "--framer-font-family": `"Varela Round", "Varela Round Placeholder", sans-serif`,
                                                  "--framer-font-open-type-features": `'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on`,
                                                  "--framer-font-size": `calc(var(--framer-root-font-size, 1rem) * 1.2)`,
                                                  "--framer-letter-spacing": `0.02em`,
                                                  "--framer-line-height": `1.3em`,
                                                  "--framer-text-color": `rgb(20, 20, 20)`,
                                                },
                                                children: `Магистр наук в области бизнес-информационных технологий из высшей школы бизнеса Кэлстадт`,
                                              }),
                                            }),
                                            className: `framer-10lajab`,
                                            "data-framer-name": `MS, Business Information Technology from Kellstadt Graduate School of Business`,
                                            fonts: [`GF;Varela Round-regular`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  /*#__PURE__*/ o(`div`, {
                                    className: `framer-i0p7wd`,
                                    "data-framer-name": `Frame 8`,
                                    children: [
                                      /*#__PURE__*/ s(m, {
                                        background: {
                                          alt: ``,
                                          fit: `fill`,
                                          pixelHeight: 80,
                                          pixelWidth: 82,
                                          sizes: `46px`,
                                          src: `../../assets/images/OrtU87EjvOJK0wG296SAy6rYk4.png`,
                                        },
                                        className: `framer-1gu4a8t`,
                                        "data-framer-name": `image 1`,
                                      }),
                                      /*#__PURE__*/ o(`div`, {
                                        className: `framer-x7dye`,
                                        "data-framer-name": `Frame 7`,
                                        children: [
                                          /*#__PURE__*/ o(`div`, {
                                            className: `framer-dd8hq8`,
                                            "data-framer-name": `Frame 4`,
                                            children: [
                                              /*#__PURE__*/ s(v, {
                                                __fromCanvasComponent: !0,
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    dir: `auto`,
                                                    style: {
                                                      "--font-selector": `R0Y7VmFyZWxhIFJvdW5kLXJlZ3VsYXI=`,
                                                      "--framer-font-family": `"Varela Round", "Varela Round Placeholder", sans-serif`,
                                                      "--framer-font-open-type-features": `'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on`,
                                                      "--framer-font-size": `calc(var(--framer-root-font-size, 1rem) * 1.2)`,
                                                      "--framer-letter-spacing": `0.02em`,
                                                      "--framer-line-height": `1.3em`,
                                                      "--framer-text-color": `rgb(20, 20, 20)`,
                                                    },
                                                    children: /*#__PURE__*/ s(`strong`, {
                                                      children: `Grand Valley State University`,
                                                    }),
                                                  }),
                                                }),
                                                className: `framer-10fzh6q`,
                                                "data-framer-name": `Grand Valley State University`,
                                                fonts: [`GF;Varela Round-regular`],
                                                verticalAlignment: `top`,
                                                withExternalLayout: !0,
                                              }),
                                              /*#__PURE__*/ s(v, {
                                                __fromCanvasComponent: !0,
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    dir: `auto`,
                                                    style: {
                                                      "--font-selector": `R0Y7VmFyZWxhIFJvdW5kLXJlZ3VsYXI=`,
                                                      "--framer-font-family": `"Varela Round", "Varela Round Placeholder", sans-serif`,
                                                      "--framer-font-open-type-features": `'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on`,
                                                      "--framer-font-size": `calc(var(--framer-root-font-size, 1rem) * 1.2)`,
                                                      "--framer-letter-spacing": `0.02em`,
                                                      "--framer-line-height": `1.3em`,
                                                      "--framer-text-color": `rgb(20, 20, 20)`,
                                                    },
                                                    children: `2003 - 2007`,
                                                  }),
                                                }),
                                                className: `framer-1aosyjz`,
                                                "data-framer-name": `2003 - 2007`,
                                                fonts: [`GF;Varela Round-regular`],
                                                verticalAlignment: `top`,
                                                withExternalLayout: !0,
                                              }),
                                            ],
                                          }),
                                          /*#__PURE__*/ s(v, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ s(r, {
                                              children: /*#__PURE__*/ s(`p`, {
                                                dir: `auto`,
                                                style: {
                                                  "--font-selector": `R0Y7VmFyZWxhIFJvdW5kLXJlZ3VsYXI=`,
                                                  "--framer-font-family": `"Varela Round", "Varela Round Placeholder", sans-serif`,
                                                  "--framer-font-open-type-features": `'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on`,
                                                  "--framer-font-size": `calc(var(--framer-root-font-size, 1rem) * 1.2)`,
                                                  "--framer-letter-spacing": `0.02em`,
                                                  "--framer-line-height": `1.3em`,
                                                  "--framer-text-color": `rgb(20, 20, 20)`,
                                                },
                                                children: `Бакалавр делового администрирования, международного бизнеса и маркетинга в Колледже бизнеса Сейдмана`,
                                              }),
                                            }),
                                            className: `framer-8iknk9`,
                                            "data-framer-name": `BBA, International Business and Marketing from Seidman College of Business`,
                                            fonts: [`GF;Varela Round-regular`],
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
      (X = [
        `.framer-72OWI.framer-1g29zvu, .framer-72OWI .framer-1g29zvu { display: block; }`,
        `.framer-72OWI.framer-zydxns { align-content: center; align-items: center; background-color: #fdfbf8; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 1600px; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 1440px; }`,
        `.framer-72OWI .framer-9ho63c { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 48px; height: min-content; justify-content: flex-start; max-width: 1472px; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-72OWI .framer-zlxs7z, .framer-72OWI .framer-1ts68m6 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-72OWI .framer-1y507o4 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-72OWI .framer-xayplg { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 36px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 1px; }`,
        `.framer-72OWI .framer-brue2m { --framer-paragraph-spacing: 0px; --framer-text-wrap: pretty; flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-72OWI .framer-1urzpld, .framer-72OWI .framer-rn0h17, .framer-72OWI .framer-1z0m8c5, .framer-72OWI .framer-1eruyh0, .framer-72OWI .framer-27k2tt, .framer-72OWI .framer-16gdc3u, .framer-72OWI .framer-10lajab, .framer-72OWI .framer-8iknk9 { --framer-paragraph-spacing: 0px; flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-72OWI .framer-10m41pe { --framer-paragraph-spacing: 8px; --framer-text-wrap: pretty; flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-72OWI .framer-5ukuyp { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 15px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: min-content; }`,
        `.framer-72OWI .framer-1cdko0x { --border-bottom-width: 4px; --border-color: #222222; --border-left-width: 4px; --border-right-width: 4px; --border-style: double; --border-top-width: 4px; border-bottom-left-radius: 24px; border-bottom-right-radius: 24px; border-top-left-radius: 24px; border-top-right-radius: 24px; flex: none; height: 295px; position: relative; width: 283px; }`,
        `.framer-72OWI .framer-5tkcsy { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 48px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px 64px 0px 0px; position: relative; width: 100%; }`,
        `.framer-72OWI .framer-99fpp8 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,
        `.framer-72OWI .framer-1uc9pha, .framer-72OWI .framer-1g0hcvm, .framer-72OWI .framer-17ygzcf, .framer-72OWI .framer-10cx6sp, .framer-72OWI .framer-1iyj4g9, .framer-72OWI .framer-xpnsyz, .framer-72OWI .framer-1ezed3g, .framer-72OWI .framer-1fjf8fq, .framer-72OWI .framer-1wnefdr, .framer-72OWI .framer-1esojuv, .framer-72OWI .framer-vsyanl, .framer-72OWI .framer-w6wyjl, .framer-72OWI .framer-1d0pyj0, .framer-72OWI .framer-10fzh6q, .framer-72OWI .framer-1aosyjz { --framer-paragraph-spacing: 0px; flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-72OWI .framer-1nrlq8a, .framer-72OWI .framer-uz9yxx, .framer-72OWI .framer-gjfouf, .framer-72OWI .framer-1ii0wlc { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: wrap; gap: 15px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-72OWI .framer-o5yydd, .framer-72OWI .framer-lfn6mu, .framer-72OWI .framer-1gu4a8t { aspect-ratio: 1.0454545454545454 / 1; border-bottom-left-radius: 4px; border-bottom-right-radius: 4px; border-top-left-radius: 4px; border-top-right-radius: 4px; flex: none; height: auto; position: relative; width: 46px; }`,
        `.framer-72OWI .framer-1pd5999 { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 1px; }`,
        `.framer-72OWI .framer-4f3f9p, .framer-72OWI .framer-1y2sdc7, .framer-72OWI .framer-8t8iis, .framer-72OWI .framer-1g4u3qr { align-content: flex-end; align-items: flex-end; display: flex; flex: none; flex-direction: row; flex-wrap: wrap; height: min-content; justify-content: space-between; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-72OWI .framer-tmeeqy, .framer-72OWI .framer-1120suc { aspect-ratio: 1 / 1; border-bottom-left-radius: 4px; border-bottom-right-radius: 4px; border-top-left-radius: 4px; border-top-right-radius: 4px; flex: none; height: auto; position: relative; width: 48px; }`,
        `.framer-72OWI .framer-1nr9ryq, .framer-72OWI .framer-158s5kx, .framer-72OWI .framer-9juxuv { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 15px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 1px; }`,
        `.framer-72OWI .framer-56r56h { aspect-ratio: 1.7142857142857142 / 1; border-bottom-left-radius: 4px; border-bottom-right-radius: 4px; border-top-left-radius: 4px; border-top-right-radius: 4px; flex: none; height: auto; position: relative; width: 48px; }`,
        `.framer-72OWI .framer-1n3s4h1, .framer-72OWI .framer-k47big { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 4px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: min-content; }`,
        `.framer-72OWI .framer-sf9b9g { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-72OWI .framer-ebyrxg { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-72OWI .framer-1vjhmy7, .framer-72OWI .framer-i0p7wd { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 15px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-72OWI .framer-p7uwfp, .framer-72OWI .framer-x7dye { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 4px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 1px; }`,
        `.framer-72OWI .framer-12rknq3, .framer-72OWI .framer-dd8hq8 { align-content: flex-end; align-items: flex-end; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 15px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: min-content; }`,
        ...I,
        ...M,
        `.framer-72OWI[data-border="true"]::after, .framer-72OWI [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        `@media (min-width: 1240px) and (max-width: 1439.98px) { .framer-72OWI.framer-zydxns { width: 1240px; } .framer-72OWI .framer-1y507o4 { gap: unset; justify-content: space-between; } .framer-72OWI .framer-xayplg { flex: none; gap: 24px; width: 611px; } .framer-72OWI .framer-5ukuyp { align-content: flex-end; align-items: flex-end; align-self: stretch; height: auto; } .framer-72OWI .framer-1cdko0x { flex: 1 0 0px; height: 1px; width: auto; }}`,
        `@media (min-width: 810px) and (max-width: 1239.98px) { .framer-72OWI.framer-zydxns { width: 810px; } .framer-72OWI .framer-1y507o4 { gap: 48px; } .framer-72OWI .framer-xayplg { align-content: center; align-items: center; gap: 24px; justify-content: center; } .framer-72OWI .framer-5ukuyp { align-self: stretch; height: auto; width: 283px; } .framer-72OWI .framer-1cdko0x { height: 296px; width: auto; } .framer-72OWI .framer-5tkcsy { padding: 0px; } .framer-72OWI .framer-99fpp8, .framer-72OWI .framer-sf9b9g { gap: 24px; }}`,
        `@media (max-width: 809.98px) { .framer-72OWI.framer-zydxns { width: 390px; } .framer-72OWI .framer-9ho63c { gap: 24px; } .framer-72OWI .framer-xayplg { align-content: center; align-items: center; gap: 24px; justify-content: center; } .framer-72OWI .framer-5tkcsy { gap: 24px; padding: 0px; } .framer-72OWI .framer-99fpp8, .framer-72OWI .framer-sf9b9g { gap: 16px; } .framer-72OWI .framer-4f3f9p { flex-direction: column; } .framer-72OWI .framer-1g0hcvm, .framer-72OWI .framer-17ygzcf { white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; } .framer-72OWI .framer-12rknq3 { align-content: flex-start; align-items: flex-start; flex-direction: column; gap: 0px; } .framer-72OWI .framer-dd8hq8 { align-content: flex-start; align-items: flex-start; flex-direction: column; gap: 0px; width: 100%; }}`,
      ]),
      (Z = h(Y, X, `framer-72OWI`)),
      (Z.displayName = `Home`),
      (Z.defaultProps = { height: 2007, width: 1440 }),
      T(
        Z,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Varela Round`,
                openType: !0,
                source: `google`,
                style: `normal`,
                uiFamilyName: `Varela Round`,
                url: `../../assets/fonts/w8gdH283Tvk__Lua32TysjIvpcGOD9gxZw.woff2`,
                weight: `400`,
              },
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
                cssFamilyName: `Stack Sans Headline`,
                source: `google`,
                style: `normal`,
                uiFamilyName: `Stack Sans Headline`,
                url: `../../assets/fonts/1PtFg9jZXvmMnkLnuURbaukKZJTyrDV326uH6mSinjBIwc6KJQFCqgUA3ZCX.woff2`,
                weight: `700`,
              },
            ],
          },
          ..._(L),
          ..._(j),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (Q = {
        exports: {
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          default: {
            type: `reactComponent`,
            name: `FramerEjG37zR9H`,
            slots: [],
            annotations: {
              framerLayoutTemplateFlowEffect: `true`,
              framerComponentViewportWidth: `true`,
              framerDisplayContentsDiv: `false`,
              framerAcceptsLayoutTemplate: `true`,
              framerAutoSizeImages: `true`,
              framerColorSyntax: `true`,
              framerResolvesOwnDefaults: `true`,
              framerImmutableVariables: `true`,
              framerScrollSections: `false`,
              framerIntrinsicHeight: `2007`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","fixed"]},"xLe_8WOlV":{"layout":["fixed","fixed"]},"QHMxVGfug":{"layout":["fixed","fixed"]},"wLDX437tG":{"layout":["fixed","fixed"]}}}`,
              framerResponsiveScreen: `true`,
              framerIntrinsicWidth: `1440`,
              framerContractVersion: `1`,
            },
          },
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
$();
export { Q as __FramerMetadata__, Z as default, H as queryParamNames };
//# sourceMappingURL=3DxM_ZPbyyp_P1U-VIIYNBwIuO5YgqYArym9ShO15IM.C09Uaim9.mjs.map
