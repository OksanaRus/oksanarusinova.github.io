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
  c as ie,
  dt as m,
  h,
  it as ae,
  j as g,
  m as _,
  n as v,
  nt as oe,
  o as se,
  ot as ce,
  p as y,
  r as b,
  st as x,
  tt as le,
  u as S,
  v as C,
  x as w,
} from "./framer.CgeXDXIF.mjs";
import { T, i as ue, o as de, t as E } from "./motion.DPgTyaSM.mjs";
import { i as D, n as O, r as fe, t as pe } from "./ksQr_zVQP.DmfAKP92.mjs";
import { n as k, t as A } from "./Video.Ce8zbiv9.mjs";
import {
  a as me,
  c as j,
  d as he,
  f as M,
  i as N,
  l as P,
  m as F,
  n as I,
  o as L,
  p as R,
  r as z,
  s as ge,
  t as _e,
  u as ve,
} from "./U3NyadGC3.BLKvCsnc.mjs";
import { i as ye, n as be, r as xe, t as Se } from "./HftgEsO0a.WH2ACQnc.mjs";
import { i as Ce, n as we, r as Te, t as Ee } from "./rHJW28QP9.C8EUd5dn.mjs";
import { n as De, r as Oe } from "./pVjAhsh5N.dJLyr2Ph.mjs";
var B, V, H, U, W, G, K, q, J, Y, X, Z, ke, Ae, Q, je;
function $() {
  return ($ = e(() => {
    (c(),
      f(),
      E(),
      l(),
      k(),
      ve(),
      ye(),
      D(),
      Ce(),
      j(),
      N(),
      F(),
      De(),
      (B = u(P)),
      (V = u(A)),
      (H = {
        sklJvkDHA: `(max-width: 809.98px)`,
        tnB6i87FL: `(min-width: 810px) and (max-width: 1239.98px)`,
        uaL9v0B0w: `(min-width: 1240px) and (max-width: 1439.98px)`,
        zgk0QaDsK: `(min-width: 1440px)`,
      }),
      (U = () => typeof document < `u`),
      (W = []),
      (G = `framer-EbMey`),
      (K = {
        sklJvkDHA: `framer-v-xin06n`,
        tnB6i87FL: `framer-v-m204ki`,
        uaL9v0B0w: `framer-v-1jdl1ak`,
        zgk0QaDsK: `framer-v-1tndy4v`,
      }),
      (q = (e, t, n) => (e && t ? `position` : n)),
      (J = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (Y = { Desktop: `zgk0QaDsK`, Laptop: `uaL9v0B0w`, Phone: `sklJvkDHA`, Tablet: `tnB6i87FL` }),
      (X = ({ value: e }) =>
        ae()
          ? null
          : /*#__PURE__*/ o(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (Z = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: Y[r.variant] ?? r.variant ?? `zgk0QaDsK`,
      })),
      (ke = /*#__PURE__*/ s(function (e, s) {
        let c = i(null),
          l = s ?? c;
        n();
        let { activeLocale: u, contentLocale: d, setLocale: ne } = re(),
          f = te(),
          { style: m, className: ae, layoutId: g, variant: C, ...E } = Z(e),
          D = ee(() => Oe({}, d), [d]);
        ce(D);
        let [O, fe] = oe(C, H, !1),
          k = w(G, _e, Ee, he, pe, Se, me),
          j = t(se)?.isLayoutTemplate,
          M = !!t(de)?.transition?.layout,
          N = q(j, M),
          F = () => !U() || ![`tnB6i87FL`, `sklJvkDHA`].includes(O),
          I = x(`N2qrz6sgb`),
          L = i(null),
          R = x(`PXDWSVpoO`),
          z = i(null);
        return (
          le({}),
          /*#__PURE__*/ o(se.Provider, {
            value: {
              activeVariantId: O,
              humanReadableVariantMap: Y,
              primaryVariantId: `zgk0QaDsK`,
              variantClassNames: K,
            },
            children: /*#__PURE__*/ a(ue, {
              id: g ?? `pVjAhsh5N`,
              children: [
                /*#__PURE__*/ o(X, { value: `html body { background: rgb(253, 251, 248); }` }),
                /*#__PURE__*/ a(T.div, {
                  ...E,
                  className: w(k, `framer-1tndy4v`, ae),
                  ref: l,
                  style: { ...m },
                  children: [
                    /*#__PURE__*/ o(y, {
                      breakpoint: O,
                      overrides: {
                        sklJvkDHA: { height: 800, width: f?.width || `100vw` },
                        tnB6i87FL: { height: 800, width: f?.width || `100vw` },
                      },
                      children: /*#__PURE__*/ o(v, {
                        height: 1e3,
                        y: f?.y || 0,
                        children: /*#__PURE__*/ o(b, {
                          className: `framer-1thhwxq-container`,
                          layout: N,
                          nodeId: `xXv5vxwMh`,
                          scopeId: `pVjAhsh5N`,
                          children: /*#__PURE__*/ o(y, {
                            breakpoint: O,
                            overrides: {
                              sklJvkDHA: { style: { width: `100%` }, variant: J(`XJ7hq0Zpp`) },
                              tnB6i87FL: { style: { width: `100%` }, variant: J(`YCYFEcIjL`) },
                            },
                            children: /*#__PURE__*/ o(P, {
                              height: `100%`,
                              id: `xXv5vxwMh`,
                              layoutId: `xXv5vxwMh`,
                              style: { height: `100%` },
                              variant: J(`IstTIDm1f`),
                              width: `100%`,
                            }),
                          }),
                        }),
                      }),
                    }),
                    /*#__PURE__*/ o(T.div, {
                      className: `framer-225q7t`,
                      layout: N,
                      children: /*#__PURE__*/ a(`div`, {
                        className: `framer-1yzngg8`,
                        children: [
                          /*#__PURE__*/ a(`div`, {
                            className: `framer-jp77ck`,
                            children: [
                              /*#__PURE__*/ a(`div`, {
                                className: `framer-16bm6to`,
                                children: [
                                  /*#__PURE__*/ o(`div`, {
                                    className: `framer-em6n0n`,
                                    children: /*#__PURE__*/ o(_, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ o(r, {
                                        children: /*#__PURE__*/ o(`h1`, {
                                          className: `framer-styles-preset-p50exy`,
                                          "data-styles-preset": `U3NyadGC3`,
                                          dir: `auto`,
                                          children: `Data File Delivery (DFD)`,
                                        }),
                                      }),
                                      className: `framer-nkf0e6`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                  /*#__PURE__*/ o(S, {
                                    href: { webPageId: `v0NP7rg_A` },
                                    motionChild: !0,
                                    nodeId: `P3uAEKvY3`,
                                    openInNewTab: !1,
                                    scopeId: `pVjAhsh5N`,
                                    children: /*#__PURE__*/ o(y, {
                                      breakpoint: O,
                                      overrides: {
                                        sklJvkDHA: { "data-border": !0 },
                                        tnB6i87FL: { "data-border": !0 },
                                      },
                                      children: /*#__PURE__*/ o(T.a, {
                                        className: `framer-73q7jy framer-79m7tg`,
                                        "data-framer-name": `Button`,
                                        children: /*#__PURE__*/ o(`div`, {
                                          className: `framer-in870d`,
                                          children: /*#__PURE__*/ o(y, {
                                            breakpoint: O,
                                            overrides: {
                                              sklJvkDHA: {
                                                svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 13.271 12.414" overflow="visible"><path d="M 0 6.207 L 6.207 12.414 L 7.621 11 L 2.828 6.207 L 7.621 1.414 L 6.207 0 Z M 5.65 6.207 L 11.857 12.414 L 13.271 11 L 8.478 6.207 L 13.271 1.414 L 11.857 0 Z" fill="rgb(0, 0, 0)"></path></svg>`,
                                              },
                                              tnB6i87FL: {
                                                svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 13.271 12.414" overflow="visible"><path d="M 0 6.207 L 6.207 12.414 L 7.621 11 L 2.828 6.207 L 7.621 1.414 L 6.207 0 Z M 5.65 6.207 L 11.857 12.414 L 13.271 11 L 8.478 6.207 L 13.271 1.414 L 11.857 0 Z" fill="rgb(0, 0, 0)"></path></svg>`,
                                              },
                                            },
                                            children: /*#__PURE__*/ a(h, {
                                              className: `framer-1qpsw8y`,
                                              requiresOverflowVisible: !1,
                                              svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 13.271 12.414" overflow="visible"><path d="M 0 6.207 L 6.207 12.414 L 7.621 11 L 2.828 6.207 L 7.621 1.414 L 6.207 0 Z M 5.65 6.207 L 11.857 12.414 L 13.271 11 L 8.478 6.207 L 13.271 1.414 L 11.857 0 Z" fill="rgb(255, 255, 255)"></path></svg>`,
                                              withExternalLayout: !0,
                                              children: [
                                                /*#__PURE__*/ o(h, {
                                                  className: `framer-4ywouf`,
                                                  requiresOverflowVisible: !1,
                                                  svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 7.621 12.414" overflow="visible"><path d="M 0 6.207 L 6.207 12.414 L 7.621 11 L 2.828 6.207 L 7.621 1.414 L 6.207 0 Z" fill="transparent"></path></svg>`,
                                                  withExternalLayout: !0,
                                                }),
                                                /*#__PURE__*/ o(h, {
                                                  className: `framer-1c9admt`,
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
                                  }),
                                ],
                              }),
                              F() &&
                                /*#__PURE__*/ a(`div`, {
                                  className: `framer-1lva40s hidden-m204ki hidden-xin06n`,
                                  children: [
                                    /*#__PURE__*/ o(_, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ o(r, {
                                        children: /*#__PURE__*/ o(`p`, {
                                          className: `framer-styles-preset-1504gar`,
                                          "data-styles-preset": `rHJW28QP9`,
                                          dir: `auto`,
                                          children: /*#__PURE__*/ o(S, {
                                            href: { hash: `:N2qrz6sgb`, webPageId: `pVjAhsh5N` },
                                            motionChild: !0,
                                            nodeId: `BDqgCdG_5`,
                                            openInNewTab: !1,
                                            relValues: [],
                                            scopeId: `pVjAhsh5N`,
                                            smoothScroll: !0,
                                            children: /*#__PURE__*/ o(T.a, {
                                              className: `framer-styles-preset-fx4193`,
                                              "data-styles-preset": `uWIEDCuYW`,
                                              children: /*#__PURE__*/ o(`strong`, {
                                                children: `Системная архитектура`,
                                              }),
                                            }),
                                          }),
                                        }),
                                      }),
                                      className: `framer-1biyn5k`,
                                      fonts: [`Inter`, `Inter-Bold`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ o(_, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ o(r, {
                                        children: /*#__PURE__*/ o(`p`, {
                                          className: `framer-styles-preset-1504gar`,
                                          "data-styles-preset": `rHJW28QP9`,
                                          dir: `auto`,
                                          children: /*#__PURE__*/ o(S, {
                                            href: { hash: `:PXDWSVpoO`, webPageId: `pVjAhsh5N` },
                                            motionChild: !0,
                                            nodeId: `VfXhmjjvD`,
                                            openInNewTab: !1,
                                            relValues: [],
                                            scopeId: `pVjAhsh5N`,
                                            smoothScroll: !0,
                                            children: /*#__PURE__*/ o(T.a, {
                                              className: `framer-styles-preset-fx4193`,
                                              "data-styles-preset": `uWIEDCuYW`,
                                              children: /*#__PURE__*/ o(`strong`, {
                                                children: `Прототип DFD`,
                                              }),
                                            }),
                                          }),
                                        }),
                                      }),
                                      className: `framer-rfc6j1`,
                                      fonts: [`Inter`, `Inter-Bold`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  ],
                                }),
                            ],
                          }),
                          /*#__PURE__*/ a(`div`, {
                            className: `framer-186guu5`,
                            children: [
                              /*#__PURE__*/ a(`div`, {
                                className: `framer-hgfa9k`,
                                children: [
                                  /*#__PURE__*/ o(_, {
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
                                    className: `framer-1xaba0n`,
                                    fonts: [`Inter`, `Inter-Bold`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ o(_, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ o(r, {
                                      children: /*#__PURE__*/ a(`p`, {
                                        className: `framer-styles-preset-12u88cl`,
                                        "data-styles-preset": `HftgEsO0a`,
                                        children: [
                                          /*#__PURE__*/ o(`strong`, {
                                            children: `DFD (Data File Delivery)`,
                                          }),
                                          ` — внутренний административный инструмент, разработанный для замены нескольких разрозненных систем единым централизованным решением. Продукт автоматизирует доставку критически важных файлов, включая инструкции к медицинскому оборудованию, сервисные уведомления и обновления. Доставка осуществляется как по подписке, так и по запросу, в зависимости от сценария использования.`,
                                        ],
                                      }),
                                    }),
                                    className: `framer-qb6q6x`,
                                    fonts: [`Inter`, `Inter-Bold`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ a(`div`, {
                                className: `framer-1jru6ph`,
                                children: [
                                  /*#__PURE__*/ o(_, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ o(r, {
                                      children: /*#__PURE__*/ o(`h3`, {
                                        className: `framer-styles-preset-bdezu4`,
                                        "data-styles-preset": `TWYWOtjjp`,
                                        children: /*#__PURE__*/ o(`strong`, {
                                          children: `Основная задача`,
                                        }),
                                      }),
                                    }),
                                    className: `framer-75jf0w`,
                                    fonts: [`Inter`, `Inter-Bold`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ o(_, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ o(r, {
                                      children: /*#__PURE__*/ o(`p`, {
                                        className: `framer-styles-preset-12u88cl`,
                                        "data-styles-preset": `HftgEsO0a`,
                                        children: `Команды поддержки работали с набором устаревших и несвязанных инструментов, частично выполняя рассылки вручную. Процессы были повторяющимися, подверженными ошибкам и сложными в поддержке, с отдельными потоками настройки для продуктов и клиентов и ручным связыванием коммуникаций. Задача заключалась в том, чтобы объединить эти процессы в единый инструмент, способный поддерживать широкий спектр сценариев доставки при жёстких ограничениях по времени и бюджету.`,
                                      }),
                                    }),
                                    className: `framer-8izra9`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ a(`div`, {
                                className: `framer-165f7`,
                                children: [
                                  /*#__PURE__*/ o(_, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ o(r, {
                                      children: /*#__PURE__*/ o(`h3`, {
                                        className: `framer-styles-preset-bdezu4`,
                                        "data-styles-preset": `TWYWOtjjp`,
                                        children: /*#__PURE__*/ o(`strong`, {
                                          children: `Моя роль`,
                                        }),
                                      }),
                                    }),
                                    className: `framer-11if07f`,
                                    fonts: [`Inter`, `Inter-Bold`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ o(_, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ o(r, {
                                      children: /*#__PURE__*/ o(`p`, {
                                        className: `framer-styles-preset-12u88cl`,
                                        "data-styles-preset": `HftgEsO0a`,
                                        dir: `auto`,
                                        children: `Я выступала в роли единственного UX-дизайнера и вела проект end-to-end. В тесном сотрудничестве с product manager и ключевыми внутренними пользователями я анализировала существующие рабочие процессы, выявляла проблемные зоны и проектировала архитектуру единого приложения. В зону моей ответственности входили картирование рабочих процессов, разработка информационной архитектуры и модели данных, а также проектирование взаимодействий с фокусом на минимизацию времени обучения и операционных затрат.`,
                                      }),
                                    }),
                                    className: `framer-14bafrt`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ a(`div`, {
                                className: `framer-1nuv5wb`,
                                children: [
                                  /*#__PURE__*/ o(_, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ o(r, {
                                      children: /*#__PURE__*/ o(`h3`, {
                                        className: `framer-styles-preset-bdezu4`,
                                        "data-styles-preset": `TWYWOtjjp`,
                                        children: /*#__PURE__*/ o(`strong`, {
                                          children: `Решение`,
                                        }),
                                      }),
                                    }),
                                    className: `framer-4eao9n`,
                                    fonts: [`Inter`, `Inter-Bold`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ o(_, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ o(r, {
                                      children: /*#__PURE__*/ o(`p`, {
                                        className: `framer-styles-preset-12u88cl`,
                                        "data-styles-preset": `HftgEsO0a`,
                                        children: `Мы разработали единое приложение, которое объединяет управление подписками, пользовательскими группами, графиками коммуникаций и лендинг-страницами в одной системе. Важной частью решения стало переосмысление процесса настройки как гибкой, нелинейной системы, в которую пользователи могут входить и вносить изменения на любом этапе. Централизация данных и автоматизация назначения коммуникаций на уровне продукта позволили устранить ручные операции и гарантировать, что нужные пользователи всегда получают соответствующие обновления.`,
                                      }),
                                    }),
                                    className: `framer-eh75rd`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ a(`div`, {
                                className: `framer-16uhfa0`,
                                children: [
                                  /*#__PURE__*/ o(_, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ o(r, {
                                      children: /*#__PURE__*/ o(`h3`, {
                                        className: `framer-styles-preset-bdezu4`,
                                        "data-styles-preset": `TWYWOtjjp`,
                                        children: /*#__PURE__*/ o(`strong`, {
                                          children: `Ключевые UX-решения`,
                                        }),
                                      }),
                                    }),
                                    className: `framer-1q5kd4z`,
                                    fonts: [`Inter`, `Inter-Bold`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ o(_, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ o(r, {
                                      children: /*#__PURE__*/ a(`ul`, {
                                        className: `framer-styles-preset-12u88cl`,
                                        "data-styles-preset": `HftgEsO0a`,
                                        children: [
                                          /*#__PURE__*/ o(`li`, {
                                            "data-preset-tag": `p`,
                                            children: /*#__PURE__*/ o(`p`, {
                                              children: `Внедрение drop-in навигации, позволяющей пользователям начинать настройку или вносить изменения на любом этапе рабочего процесса.`,
                                            }),
                                          }),
                                          /*#__PURE__*/ o(`li`, {
                                            "data-preset-tag": `p`,
                                            children: /*#__PURE__*/ o(`p`, {
                                              children: `Проектирование групп пользователей и коммуникаций, которые могут быть связаны с несколькими продуктами.`,
                                            }),
                                          }),
                                          /*#__PURE__*/ o(`li`, {
                                            "data-preset-tag": `p`,
                                            children: /*#__PURE__*/ o(`p`, {
                                              children: `Переход от линейных структур one-to-many к гибкой круговой модели данных many-to-many.`,
                                            }),
                                          }),
                                          /*#__PURE__*/ o(`li`, {
                                            "data-preset-tag": `p`,
                                            children: /*#__PURE__*/ o(`p`, {
                                              children: `Интеграция встроенных коммуникаций с клиентами, включая планирование сообщений, для сокращения задержек и упрощения процессов поддержки.`,
                                            }),
                                          }),
                                          /*#__PURE__*/ o(`li`, {
                                            "data-preset-tag": `p`,
                                            children: /*#__PURE__*/ o(`p`, {
                                              children: `Фокус на ясности и простоте интерфейса с целью минимизировать время обучения пользователей.`,
                                            }),
                                          }),
                                        ],
                                      }),
                                    }),
                                    className: `framer-y6799l`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ a(`div`, {
                                className: `framer-zs96zs`,
                                children: [
                                  /*#__PURE__*/ o(_, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ o(r, {
                                      children: /*#__PURE__*/ a(`h3`, {
                                        className: `framer-styles-preset-bdezu4`,
                                        "data-styles-preset": `TWYWOtjjp`,
                                        children: [
                                          /*#__PURE__*/ o(`strong`, { children: `Инструменты:` }),
                                          ` `,
                                        ],
                                      }),
                                    }),
                                    className: `framer-1z0nke4`,
                                    fonts: [`Inter`, `Inter-Bold`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ o(_, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ a(r, {
                                      children: [
                                        /*#__PURE__*/ a(`p`, {
                                          className: `framer-styles-preset-12u88cl`,
                                          "data-styles-preset": `HftgEsO0a`,
                                          dir: `auto`,
                                          children: [
                                            /*#__PURE__*/ o(`strong`, { children: `Figma` }),
                                            `: для создания макетов и прототипов.`,
                                          ],
                                        }),
                                        /*#__PURE__*/ a(`p`, {
                                          className: `framer-styles-preset-12u88cl`,
                                          "data-styles-preset": `HftgEsO0a`,
                                          dir: `auto`,
                                          children: [
                                            /*#__PURE__*/ o(`strong`, { children: `FigJam` }),
                                            `: для совместной работы, сбора идей и анализа интервью с пользователями.`,
                                          ],
                                        }),
                                        /*#__PURE__*/ a(`p`, {
                                          className: `framer-styles-preset-12u88cl`,
                                          "data-styles-preset": `HftgEsO0a`,
                                          dir: `auto`,
                                          children: [
                                            /*#__PURE__*/ o(`strong`, {
                                              children: `Microsoft Loop`,
                                            }),
                                            `: для ведения документации, координации команды и организации рабочего процесса.`,
                                          ],
                                        }),
                                      ],
                                    }),
                                    className: `framer-b53oiz`,
                                    fonts: [`Inter`, `Inter-Bold`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ a(`div`, {
                                className: `framer-1dx6uib`,
                                "data-border": !0,
                                id: I,
                                ref: L,
                                children: [
                                  /*#__PURE__*/ o(_, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ o(r, {
                                      children: /*#__PURE__*/ o(`h2`, {
                                        className: `framer-styles-preset-qvrn1k`,
                                        "data-styles-preset": `ksQr_zVQP`,
                                        dir: `auto`,
                                        style: { "--framer-text-alignment": `left` },
                                        children: /*#__PURE__*/ o(`strong`, {
                                          children: `Системная архитектура`,
                                        }),
                                      }),
                                    }),
                                    className: `framer-zzge6p`,
                                    fonts: [`Inter`, `Inter-Bold`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ o(`div`, {
                                    className: `framer-dahpmo`,
                                    children: /*#__PURE__*/ o(_, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ a(r, {
                                        children: [
                                          /*#__PURE__*/ a(`p`, {
                                            className: `framer-styles-preset-12u88cl`,
                                            "data-styles-preset": `HftgEsO0a`,
                                            dir: `auto`,
                                            children: [
                                              `Ключевой особенностью нового инструмента стало внедрение модели `,
                                              /*#__PURE__*/ o(`strong`, {
                                                children: `many-to-many`,
                                              }),
                                              ` и групп как отдельных объектов. Возможность объединять получателей в группы позволила выстроить единый рабочий процесс по цепочке «инструменты → сообщения / группы сообщений → группы пользователей → инструменты» вместо прежних разрозненных связок. В старой системе эти потоки существовали отдельно друг от друга, группы создавались заново в каждом сценарии и использовались только в рамках конкретной настройки. На финальном этапе все элементы приходилось связывать вручную.`,
                                            ],
                                          }),
                                          /*#__PURE__*/ o(`p`, {
                                            className: `framer-styles-preset-12u88cl`,
                                            "data-styles-preset": `HftgEsO0a`,
                                            dir: `auto`,
                                            children: `В новом решении был реализован циклический процесс настройки. Администраторы могут создавать группы пользователей и группы сообщений, связывать их между собой и использовать на протяжении всего жизненного цикла инструмента, а также обновлять состав групп без необходимости изменять другие настройки. Новая архитектура сократила количество ошибок и упростила планирование коммуникаций. Централизация данных в одном приложении позволила назначать коммуникации на уровне продукта и автоматически доставлять обновления нужным пользователям без ручного вмешательства.`,
                                          }),
                                        ],
                                      }),
                                      className: `framer-1ce38dk`,
                                      fonts: [`Inter`, `Inter-Bold`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                  /*#__PURE__*/ a(`div`, {
                                    className: `framer-razyn9`,
                                    children: [
                                      /*#__PURE__*/ o(`div`, {
                                        className: `framer-66c98j`,
                                        children: /*#__PURE__*/ o(_, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ o(r, {
                                            children: /*#__PURE__*/ o(`h3`, {
                                              className: `framer-styles-preset-bdezu4`,
                                              "data-styles-preset": `TWYWOtjjp`,
                                              dir: `auto`,
                                              style: { "--framer-text-alignment": `left` },
                                              children: /*#__PURE__*/ o(`strong`, {
                                                children: `Диаграммы оригинального и нового процессов`,
                                              }),
                                            }),
                                          }),
                                          className: `framer-1ir97jb`,
                                          fonts: [`Inter`, `Inter-Bold`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      }),
                                      /*#__PURE__*/ o(`div`, {
                                        className: `framer-1ybt30p`,
                                        children: /*#__PURE__*/ o(y, {
                                          breakpoint: O,
                                          overrides: {
                                            sklJvkDHA: {
                                              background: {
                                                alt: ``,
                                                fit: `fill`,
                                                intrinsicHeight: 799,
                                                intrinsicWidth: 959,
                                                loading: p((f?.y || 0) + 3287),
                                                pixelHeight: 1490,
                                                pixelWidth: 2093,
                                                positionX: `left`,
                                                positionY: `top`,
                                                sizes: `calc(${f?.width || `100vw`} - 56px)`,
                                                src: `../../assets/images/5hAiTCKsayKPgsNFqGGLtxXUDM-1858da.png`,
                                                srcSet: `../../assets/images/5hAiTCKsayKPgsNFqGGLtxXUDM-ffb01e.png 512w,../../assets/images/5hAiTCKsayKPgsNFqGGLtxXUDM-e38f0f.png 1024w,../../assets/images/5hAiTCKsayKPgsNFqGGLtxXUDM.png 2048w,../../assets/images/5hAiTCKsayKPgsNFqGGLtxXUDM-1858da.png 2093w`,
                                              },
                                            },
                                            tnB6i87FL: {
                                              background: {
                                                alt: ``,
                                                fit: `fill`,
                                                intrinsicHeight: 799,
                                                intrinsicWidth: 959,
                                                loading: p((f?.y || 0) + 3351),
                                                pixelHeight: 1490,
                                                pixelWidth: 2093,
                                                positionX: `left`,
                                                positionY: `top`,
                                                sizes: `calc(${f?.width || `100vw`} - 80px)`,
                                                src: `../../assets/images/5hAiTCKsayKPgsNFqGGLtxXUDM-1858da.png`,
                                                srcSet: `../../assets/images/5hAiTCKsayKPgsNFqGGLtxXUDM-ffb01e.png 512w,../../assets/images/5hAiTCKsayKPgsNFqGGLtxXUDM-e38f0f.png 1024w,../../assets/images/5hAiTCKsayKPgsNFqGGLtxXUDM.png 2048w,../../assets/images/5hAiTCKsayKPgsNFqGGLtxXUDM-1858da.png 2093w`,
                                              },
                                            },
                                            uaL9v0B0w: {
                                              background: {
                                                alt: ``,
                                                fit: `fill`,
                                                intrinsicHeight: 799,
                                                intrinsicWidth: 959,
                                                loading: p((f?.y || 0) + 3575.8),
                                                pixelHeight: 1490,
                                                pixelWidth: 2093,
                                                positionX: `left`,
                                                positionY: `top`,
                                                sizes: `calc(${f?.width || `100vw`} - 128px)`,
                                                src: `../../assets/images/5hAiTCKsayKPgsNFqGGLtxXUDM-1858da.png`,
                                                srcSet: `../../assets/images/5hAiTCKsayKPgsNFqGGLtxXUDM-ffb01e.png 512w,../../assets/images/5hAiTCKsayKPgsNFqGGLtxXUDM-e38f0f.png 1024w,../../assets/images/5hAiTCKsayKPgsNFqGGLtxXUDM.png 2048w,../../assets/images/5hAiTCKsayKPgsNFqGGLtxXUDM-1858da.png 2093w`,
                                              },
                                            },
                                          },
                                          children: /*#__PURE__*/ o(ie, {
                                            background: {
                                              alt: ``,
                                              fit: `fill`,
                                              intrinsicHeight: 799,
                                              intrinsicWidth: 959,
                                              loading: p((f?.y || 0) + 3607.8),
                                              pixelHeight: 1490,
                                              pixelWidth: 2093,
                                              positionX: `left`,
                                              positionY: `top`,
                                              sizes: `calc(${f?.width || `100vw`} - 128px)`,
                                              src: `../../assets/images/5hAiTCKsayKPgsNFqGGLtxXUDM-1858da.png`,
                                              srcSet: `../../assets/images/5hAiTCKsayKPgsNFqGGLtxXUDM-ffb01e.png 512w,../../assets/images/5hAiTCKsayKPgsNFqGGLtxXUDM-e38f0f.png 1024w,../../assets/images/5hAiTCKsayKPgsNFqGGLtxXUDM.png 2048w,../../assets/images/5hAiTCKsayKPgsNFqGGLtxXUDM-1858da.png 2093w`,
                                            },
                                            className: `framer-1o1s4jn`,
                                            "data-framer-name": `Image`,
                                            fitImageDimension: `height`,
                                          }),
                                        }),
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ a(`div`, {
                                className: `framer-12w2lvq`,
                                "data-border": !0,
                                id: R,
                                ref: z,
                                children: [
                                  /*#__PURE__*/ o(_, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ o(r, {
                                      children: /*#__PURE__*/ o(`h2`, {
                                        className: `framer-styles-preset-qvrn1k`,
                                        "data-styles-preset": `ksQr_zVQP`,
                                        dir: `auto`,
                                        style: { "--framer-text-alignment": `left` },
                                        children: /*#__PURE__*/ o(`strong`, {
                                          children: `Прототип DFD`,
                                        }),
                                      }),
                                    }),
                                    className: `framer-1cet5u7`,
                                    fonts: [`Inter`, `Inter-Bold`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ o(_, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ o(r, {
                                      children: /*#__PURE__*/ o(`p`, {
                                        className: `framer-styles-preset-12u88cl`,
                                        "data-styles-preset": `HftgEsO0a`,
                                        dir: `auto`,
                                        children: `Прототип DFD предполагает добавление нового инструмента как отдельной функции к существующему админ-порталу. Через навигацию пользователь может выбрать объект, с которого хочет зайти в инструмент. Далее пользователь может создавать сообщения, формировать группы и разрабатывать лендинги в удобной последовательности, работая в едином рабочем пространстве. Процесс спроектирован как гибкий, цикличный поток, позволяющий в любой момент начинать, корректировать или возвращаться к любому этапу. Каждый элемент функционирует автономно и может быть привязан к продукту или отсоединён от него по мере необходимости. Такой подход существенно упрощает и ускоряет настройку кампаний.`,
                                      }),
                                    }),
                                    className: `framer-xz55m1`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ o(`div`, {
                                    className: `framer-3bv99h`,
                                    children: /*#__PURE__*/ o(v, {
                                      children: /*#__PURE__*/ o(b, {
                                        className: `framer-45jbqb-container`,
                                        isAuthoredByUser: !0,
                                        isModuleExternal: !0,
                                        nodeId: `Gw0bqm_1B`,
                                        scopeId: `pVjAhsh5N`,
                                        children: /*#__PURE__*/ o(A, {
                                          backgroundColor: `rgba(0, 0, 0, 0)`,
                                          borderRadius: 0,
                                          bottomLeftRadius: 0,
                                          bottomRightRadius: 0,
                                          controls: !0,
                                          height: `100%`,
                                          id: `Gw0bqm_1B`,
                                          isMixedBorderRadius: !1,
                                          layoutId: `Gw0bqm_1B`,
                                          loop: !0,
                                          muted: !1,
                                          objectFit: `scale-down`,
                                          playing: !0,
                                          posterEnabled: !0,
                                          srcFile: `../../assets/misc/C56ilr3bBb7KUy0zxrhQZ7CYMk.mp4`,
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
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
                /*#__PURE__*/ o(`div`, { id: `overlay` }),
              ],
            }),
          })
        );
      })),
      (Ae = [
        `.framer-EbMey.framer-79m7tg, .framer-EbMey .framer-79m7tg { display: block; }`,
        `.framer-EbMey.framer-1tndy4v { align-content: center; align-items: center; background-color: #fdfbf8; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 1440px; }`,
        `.framer-EbMey .framer-1thhwxq-container { flex: none; height: 100vh; position: sticky; top: 0px; width: auto; z-index: 1; }`,
        `.framer-EbMey .framer-225q7t { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px 0px 64px 32px; position: relative; width: 100%; }`,
        `.framer-EbMey .framer-1yzngg8 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-EbMey .framer-jp77ck { align-content: flex-start; align-items: flex-start; background-color: #fdfbf9; box-shadow: 0px 0.6021873017743928px 0.6021873017743928px -1.25px rgba(0, 0, 0, 0.18), 0px 2.288533303243457px 2.288533303243457px -2.5px rgba(0, 0, 0, 0.16), 0px 10px 10px -3.75px rgba(0, 0, 0, 0.06); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: hidden; padding: 24px 64px 8px 16px; position: sticky; top: 0px; width: 100%; z-index: 1; }`,
        `.framer-EbMey .framer-16bm6to { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-EbMey .framer-em6n0n { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1px; }`,
        `.framer-EbMey .framer-nkf0e6 { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-EbMey .framer-73q7jy { align-content: center; align-items: center; background-color: #341a00; border-bottom-left-radius: 999px; border-bottom-right-radius: 999px; border-top-left-radius: 999px; border-top-right-radius: 999px; box-shadow: 0px 0.6021873017743928px 0.6021873017743928px -1.25px rgba(0, 0, 0, 0.18), 0px 2.288533303243457px 2.288533303243457px -2.5px rgba(0, 0, 0, 0.16), 0px 10px 10px -3.75px rgba(0, 0, 0, 0.06); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; overflow: visible; padding: 4px 18px 4px 16px; position: relative; text-decoration: none; width: min-content; }`,
        `.framer-EbMey .framer-in870d { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: min-content; }`,
        `.framer-EbMey .framer-1qpsw8y { height: 13px; position: relative; width: 14px; }`,
        `.framer-EbMey .framer-4ywouf { height: 13px; left: 0px; position: absolute; top: 0px; width: 8px; }`,
        `.framer-EbMey .framer-1c9admt { height: 13px; left: 6px; position: absolute; top: 0px; width: 8px; }`,
        `.framer-EbMey .framer-1lva40s { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 4px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; width: min-content; }`,
        `.framer-EbMey .framer-1biyn5k, .framer-EbMey .framer-rfc6j1 { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-EbMey .framer-186guu5 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: flex-start; overflow: auto; padding: 0px 64px 0px 16px; position: relative; width: 100%; }`,
        `.framer-EbMey .framer-hgfa9k, .framer-EbMey .framer-dahpmo { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,
        `.framer-EbMey .framer-1xaba0n, .framer-EbMey .framer-qb6q6x, .framer-EbMey .framer-75jf0w, .framer-EbMey .framer-8izra9, .framer-EbMey .framer-11if07f, .framer-EbMey .framer-14bafrt, .framer-EbMey .framer-4eao9n, .framer-EbMey .framer-eh75rd, .framer-EbMey .framer-1q5kd4z, .framer-EbMey .framer-y6799l, .framer-EbMey .framer-1z0nke4, .framer-EbMey .framer-b53oiz, .framer-EbMey .framer-zzge6p, .framer-EbMey .framer-1ce38dk, .framer-EbMey .framer-xz55m1 { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-EbMey .framer-1jru6ph, .framer-EbMey .framer-165f7, .framer-EbMey .framer-16uhfa0, .framer-EbMey .framer-zs96zs { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-EbMey .framer-1nuv5wb { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-EbMey .framer-1dx6uib { --border-bottom-width: 0px; --border-color: #81a877; --border-left-width: 0px; --border-right-width: 0px; --border-style: solid; --border-top-width: 6px; align-content: center; align-items: center; border-bottom-left-radius: 16px; border-top-left-radius: 16px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 32px 0px 24px 16px; position: relative; scroll-margin-top: 140px; width: 100%; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-EbMey .framer-razyn9 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-EbMey .framer-66c98j { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px 100px 0px 0px; position: relative; width: 100%; }`,
        `.framer-EbMey .framer-1ir97jb, .framer-EbMey .framer-1cet5u7 { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; z-index: 0; }`,
        `.framer-EbMey .framer-1ybt30p { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: center; overflow: visible; padding: 0px 0px 4px 0px; position: relative; width: 100%; z-index: 0; }`,
        `.framer-EbMey .framer-1o1s4jn { flex: none; height: auto; overflow: visible; position: relative; width: 100%; }`,
        `.framer-EbMey .framer-12w2lvq { --border-bottom-width: 0px; --border-color: #222222; --border-left-width: 0px; --border-right-width: 0px; --border-style: solid; --border-top-width: 5px; align-content: center; align-items: center; border-bottom-left-radius: 16px; border-top-left-radius: 16px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 32px 0px 0px 16px; position: relative; scroll-margin-top: 140px; width: 100%; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-EbMey .framer-3bv99h { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-EbMey .framer-45jbqb-container { flex: 1 0 0px; height: auto; position: relative; width: 1px; }`,
        ...I,
        ...we,
        ...M,
        ...O,
        ...be,
        ...L,
        `.framer-EbMey[data-border="true"]::after, .framer-EbMey [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        `@media (min-width: 810px) and (max-width: 1239.98px) { .framer-EbMey.framer-1tndy4v { width: 810px; } .framer-EbMey .framer-1thhwxq-container { height: auto; width: 100%; z-index: 2; } .framer-EbMey .framer-225q7t { overflow: hidden; padding: 32px 0px 64px 32px; } .framer-EbMey .framer-1yzngg8 { gap: 16px; order: 0; } .framer-EbMey .framer-jp77ck { box-shadow: unset; padding: 0px; position: relative; top: unset; z-index: 0; } .framer-EbMey .framer-16bm6to, .framer-EbMey .framer-186guu5 { padding: 0px 32px 0px 0px; } .framer-EbMey .framer-73q7jy { --border-bottom-width: 1px; --border-color: #341a00; --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; background-color: #fdfbf9; padding: 2px 16px 2px 13px; } .framer-EbMey .framer-razyn9 { overflow: var(--overflow-clip-fallback, clip); } .framer-EbMey .framer-3bv99h { flex-direction: column; } .framer-EbMey .framer-45jbqb-container { flex: none; width: 100%; }}`,
        `@media (min-width: 1240px) and (max-width: 1439.98px) { .framer-EbMey.framer-1tndy4v { width: 1240px; } .framer-EbMey .framer-1dx6uib { gap: 16px; } .framer-EbMey .framer-dahpmo, .framer-EbMey .framer-razyn9 { gap: 8px; }}`,
        `@media (max-width: 809.98px) { .framer-EbMey.framer-1tndy4v { width: 390px; } .framer-EbMey .framer-1thhwxq-container { height: auto; width: 100%; z-index: 2; } .framer-EbMey .framer-225q7t { overflow: hidden; padding: 32px 24px 32px 24px; } .framer-EbMey .framer-1yzngg8 { gap: 16px; order: 0; } .framer-EbMey .framer-jp77ck { align-content: center; align-items: center; box-shadow: unset; padding: 0px; position: relative; top: unset; } .framer-EbMey .framer-16bm6to { order: 1; } .framer-EbMey .framer-73q7jy { --border-bottom-width: 1px; --border-color: #341a00; --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; background-color: #fdfbf9; padding: 2px 16px 2px 13px; } .framer-EbMey .framer-186guu5 { gap: 24px; padding: 0px; } .framer-EbMey .framer-1dx6uib { padding: 16px 0px 24px 8px; } .framer-EbMey .framer-dahpmo { gap: 8px; } .framer-EbMey .framer-66c98j { padding: 0px; } .framer-EbMey .framer-12w2lvq { padding: 16px 0px 0px 8px; } .framer-EbMey .framer-3bv99h { flex-direction: column; } .framer-EbMey .framer-45jbqb-container { flex: none; width: 100%; }}`,
      ]),
      (Q = m(ke, Ae, `framer-EbMey`)),
      (Q.displayName = `Portfolio / Dfd`),
      (Q.defaultProps = { height: 3765, width: 1440 }),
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
          ...g(z),
          ...g(Te),
          ...g(R),
          ...g(fe),
          ...g(xe),
          ...g(ge),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (Q.loader = { load: (e, t) => ne([() => d(P, {}, t)], t) }),
      (je = {
        exports: {
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          default: {
            type: `reactComponent`,
            name: `FramerpVjAhsh5N`,
            slots: [],
            annotations: {
              framerContractVersion: `1`,
              framerImmutableVariables: `true`,
              framerColorSyntax: `true`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"tnB6i87FL":{"layout":["fixed","auto"]},"uaL9v0B0w":{"layout":["fixed","auto"]},"sklJvkDHA":{"layout":["fixed","auto"]}}}`,
              framerDisplayContentsDiv: `false`,
              framerAcceptsLayoutTemplate: `true`,
              framerIntrinsicWidth: `1440`,
              framerLayoutTemplateFlowEffect: `true`,
              framerResponsiveScreen: `true`,
              framerComponentViewportWidth: `true`,
              framerAutoSizeImages: `true`,
              framerScrollSections: `{"N2qrz6sgb":{"pattern":":N2qrz6sgb","name":"research"},"PXDWSVpoO":{"pattern":":PXDWSVpoO","name":"prototype"}}`,
              framerIntrinsicHeight: `3765`,
            },
          },
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
$();
export { je as __FramerMetadata__, Q as default, W as queryParamNames };
//# sourceMappingURL=Ppd0lw6h-PQf4UPmDiOGjgVqK2BpL_xvxqRILAToSho.JRQvK6AJ.mjs.map
