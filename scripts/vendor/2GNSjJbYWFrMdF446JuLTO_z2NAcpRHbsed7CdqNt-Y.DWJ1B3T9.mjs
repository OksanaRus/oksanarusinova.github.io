import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  A as t,
  C as n,
  N as r,
  S as ee,
  k as i,
  l as a,
  o,
  p as s,
  s as c,
  y as l,
} from "./react.B4lOa1lM.mjs";
import { S as u, a as te, r as ne, t as re } from "./motion.CcP9hEf_.mjs";
import {
  D as d,
  O as f,
  P as p,
  Q as ie,
  U as m,
  Y as ae,
  Z as oe,
  a as h,
  et as g,
  f as _,
  g as se,
  k as v,
  l as y,
  m as b,
  n as x,
  nt as ce,
  p as S,
  rt as C,
  s as w,
  st as T,
  t as E,
  tt as le,
  x as D,
  y as O,
} from "./framer.B6lCkFX8.mjs";
import {
  a as k,
  c as A,
  d as ue,
  f as de,
  i as j,
  l as M,
  m as N,
  n as P,
  o as F,
  p as I,
  r as fe,
  s as pe,
  t as L,
  u as R,
} from "./A9Wi3tJm7.BjVp9ACl.mjs";
import {
  a as me,
  c as z,
  i as B,
  n as V,
  o as he,
  r as H,
  s as ge,
  t as _e,
} from "./U3NyadGC3.Bzqw-xIi.mjs";
import { i as ve, n as ye, r as be, t as xe } from "./rHJW28QP9.B4HnQf72.mjs";
import { n as Se, t as U } from "./Video.Bhu5gMYd.mjs";
import { i as Ce, n as we, r as Te, t as Ee } from "./h7BtS_2Gk.D52o36nG.mjs";
import { n as De, r as Oe } from "./jFBc0bflX.BJaGN85l.mjs";
var W, G, K, q, J, ke, Ae, je, Y, X, Me, Z, Ne, Pe, Q, Fe;
function $() {
  return ($ = e(() => {
    (c(),
      p(),
      re(),
      n(),
      Se(),
      P(),
      Ce(),
      N(),
      R(),
      ve(),
      z(),
      B(),
      F(),
      De(),
      (W = d(L)),
      (G = d(U)),
      (K = {
        Gb4TINP73: `(min-width: 810px) and (max-width: 1239.98px)`,
        J7gfniKpB: `(max-width: 809.98px)`,
        NUuoiDurc: `(min-width: 1440px)`,
        Xvl2779Qv: `(min-width: 1240px) and (max-width: 1439.98px)`,
      }),
      (q = () => typeof document < `u`),
      (J = []),
      (ke = `framer-xH1gE`),
      (Ae = {
        Gb4TINP73: `framer-v-18sgt68`,
        J7gfniKpB: `framer-v-fcgxpp`,
        NUuoiDurc: `framer-v-1phe3p7`,
        Xvl2779Qv: `framer-v-1l3dfae`,
      }),
      (je = (e, t, n) => (e && t ? `position` : n)),
      (Y = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (X = { Desktop: `NUuoiDurc`, Laptop: `Xvl2779Qv`, Phone: `J7gfniKpB`, Tablet: `Gb4TINP73` }),
      (Me = ({ value: e }) =>
        g()
          ? null
          : /*#__PURE__*/ o(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (Z = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: X[r.variant] ?? r.variant ?? `NUuoiDurc`,
      })),
      (Ne = /*#__PURE__*/ s(function (e, n) {
        let s = l(null),
          c = n ?? s,
          re = ee(),
          { activeLocale: d, setLocale: f } = le(),
          p = ae(),
          { style: m, className: g, layoutId: se, variant: T, ...D } = Z(e),
          k = t(() => Oe({}, d), [d]);
        ce(k);
        let [A, de] = ie(T, K, !1),
          j = O(ke, _e, xe, fe, pe, ue, me, Ee),
          M = i(h)?.isLayoutTemplate,
          N = !!i(te)?.transition?.layout,
          P = je(M, N),
          F = () => !q() || ![`Gb4TINP73`, `J7gfniKpB`].includes(A),
          I = C(`sEeKPetuQ`),
          R = l(null),
          z = C(`CXicQXHyJ`),
          B = l(null),
          V = C(`iKWTngtWU`),
          he = l(null),
          H = () => !(q() && ![`Gb4TINP73`, `J7gfniKpB`].includes(A));
        return (
          oe({}),
          /*#__PURE__*/ o(h.Provider, {
            value: {
              activeVariantId: A,
              humanReadableVariantMap: X,
              primaryVariantId: `NUuoiDurc`,
              variantClassNames: Ae,
            },
            children: /*#__PURE__*/ a(ne, {
              id: se ?? re,
              children: [
                /*#__PURE__*/ o(Me, { value: `html body { background: rgb(253, 251, 248); }` }),
                /*#__PURE__*/ a(u.div, {
                  ...D,
                  className: O(j, `framer-1phe3p7`, g),
                  ref: c,
                  style: { ...m },
                  children: [
                    /*#__PURE__*/ o(_, {
                      breakpoint: A,
                      overrides: {
                        Gb4TINP73: {
                          height: 800,
                          width: p?.width || `100vw`,
                          y: (p?.y || 0) + 0 + 0,
                        },
                        J7gfniKpB: {
                          height: 800,
                          width: p?.width || `100vw`,
                          y: (p?.y || 0) + 0 + 0,
                        },
                      },
                      children: /*#__PURE__*/ o(E, {
                        height: 1e3,
                        y: (p?.y || 0) + 0,
                        children: /*#__PURE__*/ o(x, {
                          className: `framer-1h22k53-container`,
                          layout: P,
                          nodeId: `TOkZaoDxO`,
                          scopeId: `jFBc0bflX`,
                          children: /*#__PURE__*/ o(_, {
                            breakpoint: A,
                            overrides: {
                              Gb4TINP73: { style: { width: `100%` }, variant: Y(`YCYFEcIjL`) },
                              J7gfniKpB: { style: { width: `100%` }, variant: Y(`XJ7hq0Zpp`) },
                            },
                            children: /*#__PURE__*/ o(L, {
                              height: `100%`,
                              id: `TOkZaoDxO`,
                              layoutId: `TOkZaoDxO`,
                              style: { height: `100%` },
                              variant: Y(`IstTIDm1f`),
                              width: `100%`,
                            }),
                          }),
                        }),
                      }),
                    }),
                    /*#__PURE__*/ a(u.div, {
                      className: `framer-dd1p5c`,
                      layout: P,
                      children: [
                        F() &&
                          /*#__PURE__*/ o(`div`, {
                            className: `framer-tk12nu hidden-18sgt68 hidden-fcgxpp`,
                            children: /*#__PURE__*/ a(`div`, {
                              className: `framer-1lvbeco`,
                              children: [
                                /*#__PURE__*/ a(`div`, {
                                  className: `framer-1z0nvzp`,
                                  children: [
                                    /*#__PURE__*/ o(S, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ o(r, {
                                        children: /*#__PURE__*/ o(`h1`, {
                                          className: `framer-styles-preset-p50exy`,
                                          "data-styles-preset": `U3NyadGC3`,
                                          dir: `auto`,
                                          children: `PDF to Digital Form Mapping tool`,
                                        }),
                                      }),
                                      className: `framer-19jc6yq`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ a(`div`, {
                                      className: `framer-by16ai`,
                                      children: [
                                        /*#__PURE__*/ o(S, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ o(r, {
                                            children: /*#__PURE__*/ o(`p`, {
                                              className: `framer-styles-preset-1504gar`,
                                              "data-styles-preset": `rHJW28QP9`,
                                              dir: `auto`,
                                              children: /*#__PURE__*/ o(y, {
                                                href: {
                                                  hash: `:CXicQXHyJ`,
                                                  webPageId: `jFBc0bflX`,
                                                },
                                                motionChild: !0,
                                                nodeId: `sEeKPetuQ`,
                                                openInNewTab: !1,
                                                preserveParams: !1,
                                                relValues: [],
                                                scopeId: `jFBc0bflX`,
                                                smoothScroll: !0,
                                                children: /*#__PURE__*/ o(u.a, {
                                                  className: `framer-styles-preset-fx4193`,
                                                  "data-styles-preset": `uWIEDCuYW`,
                                                  children: /*#__PURE__*/ o(`strong`, {
                                                    children: `Предварительное исследование`,
                                                  }),
                                                }),
                                              }),
                                            }),
                                          }),
                                          className: `framer-11n7w3n`,
                                          fonts: [`Inter`, `Inter-Bold`],
                                          id: I,
                                          ref: R,
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ o(S, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ o(r, {
                                            children: /*#__PURE__*/ o(`p`, {
                                              className: `framer-styles-preset-1504gar`,
                                              "data-styles-preset": `rHJW28QP9`,
                                              dir: `auto`,
                                              children: /*#__PURE__*/ o(y, {
                                                href: {
                                                  hash: `:iKWTngtWU`,
                                                  webPageId: `jFBc0bflX`,
                                                },
                                                motionChild: !0,
                                                nodeId: `uZJ07cSLb`,
                                                openInNewTab: !1,
                                                relValues: [],
                                                scopeId: `jFBc0bflX`,
                                                smoothScroll: !0,
                                                children: /*#__PURE__*/ o(u.a, {
                                                  className: `framer-styles-preset-fx4193`,
                                                  "data-styles-preset": `uWIEDCuYW`,
                                                  children: /*#__PURE__*/ o(`strong`, {
                                                    children: `Прототипы и макеты`,
                                                  }),
                                                }),
                                              }),
                                            }),
                                          }),
                                          className: `framer-xqhm4i`,
                                          fonts: [`Inter`, `Inter-Bold`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ o(`div`, {
                                  className: `framer-1k36lv6`,
                                  children: /*#__PURE__*/ o(y, {
                                    href: { webPageId: `v0NP7rg_A` },
                                    motionChild: !0,
                                    nodeId: `tjMtU5OAL`,
                                    openInNewTab: !1,
                                    scopeId: `jFBc0bflX`,
                                    children: /*#__PURE__*/ o(u.a, {
                                      className: `framer-1jf6end framer-hhcxh`,
                                      "data-framer-name": `Button`,
                                      children: /*#__PURE__*/ o(`div`, {
                                        className: `framer-1qvf12y`,
                                        children: /*#__PURE__*/ a(b, {
                                          className: `framer-fsubnk`,
                                          requiresOverflowVisible: !1,
                                          svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 13.271 12.414" overflow="visible"><path d="M 0 6.207 L 6.207 12.414 L 7.621 11 L 2.828 6.207 L 7.621 1.414 L 6.207 0 Z M 5.65 6.207 L 11.857 12.414 L 13.271 11 L 8.478 6.207 L 13.271 1.414 L 11.857 0 Z" fill="rgb(255, 255, 255)"></path></svg>`,
                                          withExternalLayout: !0,
                                          children: [
                                            /*#__PURE__*/ o(b, {
                                              className: `framer-497ded`,
                                              requiresOverflowVisible: !1,
                                              svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 7.621 12.414" overflow="visible"><path d="M 0 6.207 L 6.207 12.414 L 7.621 11 L 2.828 6.207 L 7.621 1.414 L 6.207 0 Z" fill="transparent"></path></svg>`,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ o(b, {
                                              className: `framer-104gcdu`,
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
                          className: `framer-i8d2l5`,
                          children: [
                            /*#__PURE__*/ a(`div`, {
                              className: `framer-iry5n4`,
                              children: [
                                /*#__PURE__*/ o(S, {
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
                                  className: `framer-g0dqvc`,
                                  fonts: [`Inter`, `Inter-Bold`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ o(S, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ a(r, {
                                    children: [
                                      /*#__PURE__*/ o(`p`, {
                                        className: `framer-styles-preset-12u88cl`,
                                        "data-styles-preset": `HftgEsO0a`,
                                        dir: `auto`,
                                        children: `Form Mapping Tool — это внутренний проект с небольшой командой и быстрыми сроками реализации, направленный на модернизацию устаревшего процесса, используемого в экосистеме Optum Clearinghouse для создания цифровых версий медицинских PDF-форм.`,
                                      }),
                                      /*#__PURE__*/ o(`p`, {
                                        className: `framer-styles-preset-12u88cl`,
                                        "data-styles-preset": `HftgEsO0a`,
                                        dir: `auto`,
                                        children: `Целью было ускорить преобразование статических PDF-документов в структурированные цифровые формы, чтобы сократить повторяющийся ввод данных в процессах регистрации у плательщиков и обработки страховых заявок.`,
                                      }),
                                      /*#__PURE__*/ o(`p`, {
                                        className: `framer-styles-preset-12u88cl`,
                                        "data-styles-preset": `HftgEsO0a`,
                                        dir: `auto`,
                                        children: `Для этого мы разработали плагин-компонент, который можно интегрировать в любое внутреннее приложение, обеспечивая единообразное и эффективное преобразование PDF-форм в цифровой формат.`,
                                      }),
                                    ],
                                  }),
                                  className: `framer-1reqizj`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ o(_, {
                                  breakpoint: A,
                                  overrides: {
                                    Gb4TINP73: {
                                      background: {
                                        alt: ``,
                                        fit: `fill`,
                                        sizes: `calc(${p?.width || `100vw`} - 96px)`,
                                      },
                                    },
                                    J7gfniKpB: {
                                      background: {
                                        alt: ``,
                                        fit: `fill`,
                                        sizes: `calc(${p?.width || `100vw`} - 48px)`,
                                      },
                                    },
                                  },
                                  children: /*#__PURE__*/ o(w, {
                                    background: { alt: ``, fit: `fill` },
                                    className: `framer-1fgkmjz`,
                                    children: /*#__PURE__*/ o(E, {
                                      children: /*#__PURE__*/ o(x, {
                                        className: `framer-15hzw4r-container`,
                                        isAuthoredByUser: !0,
                                        isModuleExternal: !0,
                                        nodeId: `obV_DCKh_`,
                                        scopeId: `jFBc0bflX`,
                                        children: /*#__PURE__*/ o(U, {
                                          backgroundColor: `rgb(253, 251, 249)`,
                                          borderRadius: 12,
                                          bottomLeftRadius: 12,
                                          bottomRightRadius: 12,
                                          controls: !0,
                                          height: `100%`,
                                          id: `obV_DCKh_`,
                                          isMixedBorderRadius: !0,
                                          layoutId: `obV_DCKh_`,
                                          loop: !1,
                                          muted: !1,
                                          objectFit: `scale-down`,
                                          playing: !1,
                                          poster: `../../assets/images/zWkC0ZgOQD5TR08gFF4akURK9hM.png`,
                                          posterEnabled: !0,
                                          srcFile: `../../assets/misc/r0kTwKfTFyjdk8BcovnBWPmbKY.mp4`,
                                          srcType: `Upload`,
                                          srcUrl: `https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4`,
                                          startTime: 0,
                                          style: { width: `100%` },
                                          topLeftRadius: 12,
                                          topRightRadius: 12,
                                          volume: 25,
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                }),
                              ],
                            }),
                            /*#__PURE__*/ a(`div`, {
                              className: `framer-1o1bx81`,
                              children: [
                                /*#__PURE__*/ o(S, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ o(r, {
                                    children: /*#__PURE__*/ o(`h3`, {
                                      className: `framer-styles-preset-bdezu4`,
                                      "data-styles-preset": `TWYWOtjjp`,
                                      dir: `auto`,
                                      children: `Основная задача`,
                                    }),
                                  }),
                                  className: `framer-1sfbyhs`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ o(S, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ a(r, {
                                    children: [
                                      /*#__PURE__*/ o(`p`, {
                                        className: `framer-styles-preset-12u88cl`,
                                        "data-styles-preset": `HftgEsO0a`,
                                        dir: `auto`,
                                        children: `Основная задача заключается в разработке инструмента, выходящего за рамки базовой оцифровки PDF. Традиционные решения для преобразования PDF в формы обрабатывают каждый документ отдельно, вынуждая пользователей многократно вводить одни и те же данные в различных форматах.`,
                                      }),
                                      /*#__PURE__*/ o(`p`, {
                                        className: `framer-styles-preset-12u88cl`,
                                        "data-styles-preset": `HftgEsO0a`,
                                        dir: `auto`,
                                        children: `Нашей целью является создание связи между PDF-документами и их цифровыми аналогами, чтобы данные, введённые один раз в цифровую форму, могли автоматически подставляться в несколько PDF-документов в рамках одного процесса. Система также должна поддерживать разнообразные форматы форм от разных плательщиков, сохраняя при этом высокий уровень точности, необходимый для медицинской документации.`,
                                      }),
                                      /*#__PURE__*/ o(`p`, {
                                        className: `framer-styles-preset-12u88cl`,
                                        "data-styles-preset": `HftgEsO0a`,
                                        dir: `auto`,
                                        children: `Критически важно сбалансировать автоматизацию, гибкость и пользовательский контроль, чтобы инструмент мог масштабироваться на тысячи шаблонов форм от разных плательщиков и при этом оставаться надёжным для операционных команд.`,
                                      }),
                                    ],
                                  }),
                                  className: `framer-1edl8k`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                            /*#__PURE__*/ a(`div`, {
                              className: `framer-1xk34jg`,
                              children: [
                                /*#__PURE__*/ o(S, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ o(r, {
                                    children: /*#__PURE__*/ o(`h3`, {
                                      className: `framer-styles-preset-bdezu4`,
                                      "data-styles-preset": `TWYWOtjjp`,
                                      dir: `auto`,
                                      children: `Моя роль`,
                                    }),
                                  }),
                                  className: `framer-1by85t1`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ o(S, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ a(r, {
                                    children: [
                                      /*#__PURE__*/ o(`p`, {
                                        className: `framer-styles-preset-12u88cl`,
                                        "data-styles-preset": `HftgEsO0a`,
                                        dir: `auto`,
                                        children: `Я выступала в роли ведущего продуктового/UX-дизайнера на проекте, тесно сотрудничая с продакт-менеджером для определения стратегии и структуры пользовательского опыта.`,
                                      }),
                                      /*#__PURE__*/ o(`p`, {
                                        className: `framer-styles-preset-12u88cl`,
                                        "data-styles-preset": `HftgEsO0a`,
                                        dir: `auto`,
                                        children: `Мои ключевые обязанности включали:`,
                                      }),
                                      /*#__PURE__*/ a(`ul`, {
                                        className: `framer-styles-preset-12u88cl`,
                                        "data-styles-preset": `HftgEsO0a`,
                                        dir: `auto`,
                                        children: [
                                          /*#__PURE__*/ o(`li`, {
                                            "data-preset-tag": `p`,
                                            children: /*#__PURE__*/ o(`p`, {
                                              children: `Руководство UX-стратегией и проектированием взаимодействия для работы с формами`,
                                            }),
                                          }),
                                          /*#__PURE__*/ o(`li`, {
                                            "data-preset-tag": `p`,
                                            children: /*#__PURE__*/ o(`p`, {
                                              children: `Участие в анализе рынка и исследовании подходов с поддержкой ИИ`,
                                            }),
                                          }),
                                          /*#__PURE__*/ o(`li`, {
                                            "data-preset-tag": `p`,
                                            children: /*#__PURE__*/ o(`p`, {
                                              children: `Проектирование рабочих процессов конфигурации для администраторов, отвечающих за настройку форм плательщиков`,
                                            }),
                                          }),
                                          /*#__PURE__*/ o(`li`, {
                                            "data-preset-tag": `p`,
                                            children: /*#__PURE__*/ o(`p`, {
                                              children: `Итеративная работа с командой продукта и инженерами для нахождения баланса между автоматизацией и контролем со стороны пользователя`,
                                            }),
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  className: `framer-tcckp7`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                            /*#__PURE__*/ a(`div`, {
                              className: `framer-1yzr5ny`,
                              children: [
                                /*#__PURE__*/ o(S, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ o(r, {
                                    children: /*#__PURE__*/ o(`h3`, {
                                      className: `framer-styles-preset-bdezu4`,
                                      "data-styles-preset": `TWYWOtjjp`,
                                      dir: `auto`,
                                      children: `Ключевые UX-решения`,
                                    }),
                                  }),
                                  className: `framer-1b96ae7`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ o(S, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ a(r, {
                                    children: [
                                      /*#__PURE__*/ a(`p`, {
                                        className: `framer-styles-preset-12u88cl`,
                                        "data-styles-preset": `HftgEsO0a`,
                                        dir: `auto`,
                                        children: [
                                          /*#__PURE__*/ o(`strong`, { children: `Поддержка ИИ` }),
                                          /*#__PURE__*/ o(`br`, {}),
                                          `Система анализирует загруженные PDF и формирует первоначальный список обнаруженных полей с предложенными соответствиями, что значительно сокращает время ручной настройки.`,
                                        ],
                                      }),
                                      /*#__PURE__*/ a(`p`, {
                                        className: `framer-styles-preset-12u88cl`,
                                        "data-styles-preset": `HftgEsO0a`,
                                        dir: `auto`,
                                        children: [
                                          /*#__PURE__*/ o(`strong`, {
                                            children: `Валидация с участием человека`,
                                          }),
                                          /*#__PURE__*/ o(`br`, {}),
                                          `Администраторы могут просматривать, редактировать и уточнять соответствия, созданные ИИ, чтобы обеспечить точность и соответствие требованиям медицинской документации.`,
                                        ],
                                      }),
                                      /*#__PURE__*/ a(`p`, {
                                        className: `framer-styles-preset-12u88cl`,
                                        "data-styles-preset": `HftgEsO0a`,
                                        dir: `auto`,
                                        children: [
                                          /*#__PURE__*/ o(`strong`, {
                                            children: `Двусторонняя связь PDF и цифровой формы`,
                                          }),
                                          /*#__PURE__*/ o(`br`, {}),
                                          `Цифровой слой формы напрямую связан с исходным PDF, позволяя пользователям вводить данные один раз и автоматически заполнять несколько форм плательщиков.`,
                                        ],
                                      }),
                                      /*#__PURE__*/ a(`p`, {
                                        className: `framer-styles-preset-12u88cl`,
                                        "data-styles-preset": `HftgEsO0a`,
                                        dir: `auto`,
                                        children: [
                                          /*#__PURE__*/ o(`strong`, {
                                            children: `Интеллектуальное предварительное заполнение в рабочих процессах`,
                                          }),
                                          /*#__PURE__*/ o(`br`, {}),
                                          `Данные, введённые один раз, могут использоваться повторно в нескольких формах, сокращая повторный ввод при регистрации плательщиков и подаче заявлений на возмещение.`,
                                        ],
                                      }),
                                    ],
                                  }),
                                  className: `framer-16kzyb`,
                                  fonts: [`Inter`, `Inter-Bold`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                            /*#__PURE__*/ a(`div`, {
                              className: `framer-12zpk7x`,
                              children: [
                                /*#__PURE__*/ o(S, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ o(r, {
                                    children: /*#__PURE__*/ o(`h3`, {
                                      className: `framer-styles-preset-bdezu4`,
                                      "data-styles-preset": `TWYWOtjjp`,
                                      dir: `auto`,
                                      children: `Инструменты`,
                                    }),
                                  }),
                                  className: `framer-18oyo33`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ o(S, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ o(r, {
                                    children: /*#__PURE__*/ o(`p`, {
                                      className: `framer-styles-preset-12u88cl`,
                                      "data-styles-preset": `HftgEsO0a`,
                                      dir: `auto`,
                                      children: `Figma, FigJam, Balsamiq, Microsoft Loop, Copilot AI, Figma Make, Codex and Figma MCP`,
                                    }),
                                  }),
                                  className: `framer-7r3rk8`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                          ],
                        }),
                        /*#__PURE__*/ o(`div`, {
                          className: `framer-6km3y1`,
                          children: /*#__PURE__*/ a(`div`, {
                            className: `framer-1d068q3`,
                            "data-border": !0,
                            id: z,
                            ref: B,
                            children: [
                              /*#__PURE__*/ o(S, {
                                __fromCanvasComponent: !0,
                                children: /*#__PURE__*/ o(r, {
                                  children: /*#__PURE__*/ o(`h2`, {
                                    className: `framer-styles-preset-qvrn1k`,
                                    "data-styles-preset": `ksQr_zVQP`,
                                    dir: `auto`,
                                    style: { "--framer-text-alignment": `left` },
                                    children: /*#__PURE__*/ o(`strong`, {
                                      children: `Предварительное исследование, рабочие процессы и низкоуровневые вайрфреймы`,
                                    }),
                                  }),
                                }),
                                className: `framer-198vbwc`,
                                fonts: [`Inter`, `Inter-Bold`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                              /*#__PURE__*/ a(`div`, {
                                className: `framer-lmfz0h`,
                                children: [
                                  /*#__PURE__*/ o(S, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ o(r, {
                                      children: /*#__PURE__*/ o(`p`, {
                                        className: `framer-styles-preset-r40bfx`,
                                        "data-styles-preset": `h7BtS_2Gk`,
                                        dir: `auto`,
                                        children: /*#__PURE__*/ o(`strong`, {
                                          children: `Предварительное исследование`,
                                        }),
                                      }),
                                    }),
                                    className: `framer-fo1v0`,
                                    fonts: [`Inter`, `Inter-Bold`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ o(S, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ a(r, {
                                      children: [
                                        /*#__PURE__*/ o(`p`, {
                                          className: `framer-styles-preset-12u88cl`,
                                          "data-styles-preset": `HftgEsO0a`,
                                          dir: `auto`,
                                          children: `В рамках разведочного исследования мы исходили из чёткой предпосылки: существующие инструменты для преобразования PDF в цифровые формы неэффективны, избыточно сложны и не подходят для повторного использования на уровне всей организации. Наша цель заключалась в том, чтобы определить требования к упрощённому решению в виде плагина, которое можно было бы масштабировать и использовать в разных командах, занимающихся оцифровкой форм.`,
                                        }),
                                        /*#__PURE__*/ o(`p`, {
                                          className: `framer-styles-preset-12u88cl`,
                                          "data-styles-preset": `HftgEsO0a`,
                                          dir: `auto`,
                                          children: `Чтобы обеспечить масштабируемость решения в экосистеме Optum Clearinghouse, мы провели интервью со стейкхолдерами из различных бизнес-подразделений. Это помогло понять, как используются текущие инструменты, какие функции критически важны для повседневной работы, в чём заключаются ограничения существующих решений и какие задачи команды стремятся решить с помощью оцифровки.`,
                                        }),
                                        /*#__PURE__*/ o(`p`, {
                                          className: `framer-styles-preset-12u88cl`,
                                          "data-styles-preset": `HftgEsO0a`,
                                          dir: `auto`,
                                          children: `Параллельно мы провели детальный анализ текущих рабочих процессов, включая пошаговое картирование процесса создания форм на основе записанных демонстраций работы с инструментами. Это позволило выявить ключевые точки трения — в частности, ситуации, где пользователи были вынуждены повторно вводить одни и те же данные в разные формы плательщиков, а также места, где из-за фрагментированных процессов возникали несоответствия.`,
                                        }),
                                        /*#__PURE__*/ o(`p`, {
                                          className: `framer-styles-preset-12u88cl`,
                                          "data-styles-preset": `HftgEsO0a`,
                                          dir: `auto`,
                                          children: `Мы также проанализировали существующие инструменты и решения конкурентов, чтобы определить стандартные возможности и выявить пробелы — в частности, в поддержке повторного использования данных, вариативности шаблонов и валидации итоговых документов.`,
                                        }),
                                        /*#__PURE__*/ o(`p`, {
                                          className: `framer-styles-preset-12u88cl`,
                                          "data-styles-preset": `HftgEsO0a`,
                                          dir: `auto`,
                                          children: `Ключевые выводы:`,
                                        }),
                                        /*#__PURE__*/ a(`ul`, {
                                          className: `framer-styles-preset-12u88cl`,
                                          "data-styles-preset": `HftgEsO0a`,
                                          dir: `auto`,
                                          children: [
                                            /*#__PURE__*/ o(`li`, {
                                              "data-preset-tag": `p`,
                                              children: /*#__PURE__*/ o(`p`, {
                                                children: `Основная неэффективность заключалась не в самой оцифровке форм, а во фрагментации данных. Пользователи были вынуждены повторно вводить одну и ту же информацию в разные формы, поскольку каждый документ рассматривался как независимая сущность. Это подтвердило необходимость создания единого слоя данных, позволяющего вводить информацию один раз и использовать её в нескольких формах.`,
                                              }),
                                            }),
                                            /*#__PURE__*/ o(`li`, {
                                              "data-preset-tag": `p`,
                                              children: /*#__PURE__*/ o(`p`, {
                                                children: `Существовал критический разрыв между вводом данных и проверкой итогового результата. Пользователи вводили информацию в структурированных цифровых формах, но проверка корректности происходила уже в PDF-документах с отличающимися форматами, что усложняло обнаружение ошибок. Это выявило потребность в синхронизированном, параллельном отображении цифровых данных и итоговых документов.`,
                                              }),
                                            }),
                                          ],
                                        }),
                                        /*#__PURE__*/ o(`p`, {
                                          className: `framer-styles-preset-12u88cl`,
                                          "data-styles-preset": `HftgEsO0a`,
                                          dir: `auto`,
                                          children: `На основе этих инсайтов мы определили ключевой функционал для MVP, а также дополнительные возможности для следующей фазы (MVP+). На базе проведённого исследования были созданы вайрфреймы, описывающие пользовательские сценарии и структуру интерфейса. В дальнейшем они были валидированы с реальными пользователями, чтобы убедиться в их соответствии рабочим процессам, и легли в основу последующих макетов и интерактивных прототипов.`,
                                        }),
                                      ],
                                    }),
                                    className: `framer-vf9gkd`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ a(`div`, {
                                className: `framer-1p26lic`,
                                children: [
                                  /*#__PURE__*/ a(`div`, {
                                    className: `framer-1vs2n10`,
                                    children: [
                                      /*#__PURE__*/ o(S, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ o(r, {
                                          children: /*#__PURE__*/ o(`p`, {
                                            className: `framer-styles-preset-r40bfx`,
                                            "data-styles-preset": `h7BtS_2Gk`,
                                            dir: `auto`,
                                            children: /*#__PURE__*/ o(`strong`, {
                                              children: `Создание нового вопроса — версия A`,
                                            }),
                                          }),
                                        }),
                                        className: `framer-68o5wz`,
                                        fonts: [`Inter`, `Inter-Bold`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ o(_, {
                                        breakpoint: A,
                                        overrides: {
                                          Gb4TINP73: {
                                            background: {
                                              alt: ``,
                                              fit: `fill`,
                                              intrinsicHeight: 5335,
                                              intrinsicWidth: 7521,
                                              loading: v(
                                                (p?.y || 0) +
                                                  0 +
                                                  893.2 +
                                                  0 +
                                                  2704.7 +
                                                  0 +
                                                  0 +
                                                  32 +
                                                  1332 +
                                                  0 +
                                                  0 +
                                                  0 +
                                                  170
                                              ),
                                              pixelHeight: 5335,
                                              pixelWidth: 7521,
                                              sizes: `calc(${p?.width || `100vw`} - 96px)`,
                                              src: `../../assets/images/k06ClcnYokhAPBerbXwU23fh7c-3d92d5.png`,
                                              srcSet: `../../assets/images/k06ClcnYokhAPBerbXwU23fh7c-95332b.png 512w,../../assets/images/k06ClcnYokhAPBerbXwU23fh7c-3c5220.png 1024w,../../assets/images/k06ClcnYokhAPBerbXwU23fh7c.png 2048w,../../assets/images/k06ClcnYokhAPBerbXwU23fh7c-c16b0a.png 4096w,../../assets/images/k06ClcnYokhAPBerbXwU23fh7c-3d92d5.png 7521w`,
                                            },
                                          },
                                          J7gfniKpB: {
                                            background: {
                                              alt: ``,
                                              fit: `fill`,
                                              intrinsicHeight: 5335,
                                              intrinsicWidth: 7521,
                                              loading: v(
                                                (p?.y || 0) +
                                                  0 +
                                                  877.2 +
                                                  16 +
                                                  2704.7 +
                                                  0 +
                                                  0 +
                                                  16 +
                                                  1324 +
                                                  0 +
                                                  0 +
                                                  0 +
                                                  170
                                              ),
                                              pixelHeight: 5335,
                                              pixelWidth: 7521,
                                              sizes: `calc(${p?.width || `100vw`} - 48px)`,
                                              src: `../../assets/images/k06ClcnYokhAPBerbXwU23fh7c-3d92d5.png`,
                                              srcSet: `../../assets/images/k06ClcnYokhAPBerbXwU23fh7c-95332b.png 512w,../../assets/images/k06ClcnYokhAPBerbXwU23fh7c-3c5220.png 1024w,../../assets/images/k06ClcnYokhAPBerbXwU23fh7c.png 2048w,../../assets/images/k06ClcnYokhAPBerbXwU23fh7c-c16b0a.png 4096w,../../assets/images/k06ClcnYokhAPBerbXwU23fh7c-3d92d5.png 7521w`,
                                            },
                                          },
                                          Xvl2779Qv: {
                                            background: {
                                              alt: ``,
                                              fit: `fill`,
                                              intrinsicHeight: 5335,
                                              intrinsicWidth: 7521,
                                              loading: v(
                                                (p?.y || 0) +
                                                  0 +
                                                  0 +
                                                  2832.7 +
                                                  0 +
                                                  0 +
                                                  32 +
                                                  1308 +
                                                  0 +
                                                  0 +
                                                  0 +
                                                  170
                                              ),
                                              pixelHeight: 5335,
                                              pixelWidth: 7521,
                                              src: `../../assets/images/k06ClcnYokhAPBerbXwU23fh7c-3d92d5.png`,
                                              srcSet: `../../assets/images/k06ClcnYokhAPBerbXwU23fh7c-95332b.png 512w,../../assets/images/k06ClcnYokhAPBerbXwU23fh7c-3c5220.png 1024w,../../assets/images/k06ClcnYokhAPBerbXwU23fh7c.png 2048w,../../assets/images/k06ClcnYokhAPBerbXwU23fh7c-c16b0a.png 4096w,../../assets/images/k06ClcnYokhAPBerbXwU23fh7c-3d92d5.png 7521w`,
                                            },
                                          },
                                        },
                                        children: /*#__PURE__*/ o(w, {
                                          background: {
                                            alt: ``,
                                            fit: `fill`,
                                            intrinsicHeight: 5335,
                                            intrinsicWidth: 7521,
                                            loading: v(
                                              (p?.y || 0) +
                                                0 +
                                                0 +
                                                2904.7 +
                                                0 +
                                                0 +
                                                32 +
                                                1332 +
                                                0 +
                                                0 +
                                                0 +
                                                170
                                            ),
                                            pixelHeight: 5335,
                                            pixelWidth: 7521,
                                            src: `../../assets/images/k06ClcnYokhAPBerbXwU23fh7c-3d92d5.png`,
                                            srcSet: `../../assets/images/k06ClcnYokhAPBerbXwU23fh7c-95332b.png 512w,../../assets/images/k06ClcnYokhAPBerbXwU23fh7c-3c5220.png 1024w,../../assets/images/k06ClcnYokhAPBerbXwU23fh7c.png 2048w,../../assets/images/k06ClcnYokhAPBerbXwU23fh7c-c16b0a.png 4096w,../../assets/images/k06ClcnYokhAPBerbXwU23fh7c-3d92d5.png 7521w`,
                                          },
                                          className: `framer-1olo9ds`,
                                          "data-framer-name": `Image`,
                                          fitImageDimension: `height`,
                                        }),
                                      }),
                                      /*#__PURE__*/ o(S, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ o(r, {
                                          children: /*#__PURE__*/ o(`p`, {
                                            className: `framer-styles-preset-r40bfx`,
                                            "data-styles-preset": `h7BtS_2Gk`,
                                            dir: `auto`,
                                            children: /*#__PURE__*/ o(`strong`, {
                                              children: `Создание нового вопроса — версия B`,
                                            }),
                                          }),
                                        }),
                                        className: `framer-r8zzoz`,
                                        fonts: [`Inter`, `Inter-Bold`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ o(_, {
                                        breakpoint: A,
                                        overrides: {
                                          Gb4TINP73: {
                                            background: {
                                              alt: ``,
                                              fit: `fill`,
                                              intrinsicHeight: 4035,
                                              intrinsicWidth: 7238,
                                              loading: v(
                                                (p?.y || 0) +
                                                  0 +
                                                  893.2 +
                                                  0 +
                                                  2704.7 +
                                                  0 +
                                                  0 +
                                                  32 +
                                                  1332 +
                                                  0 +
                                                  0 +
                                                  0 +
                                                  653
                                              ),
                                              pixelHeight: 4035,
                                              pixelWidth: 7238,
                                              sizes: `calc(${p?.width || `100vw`} - 96px)`,
                                              src: `../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY-08b330.png`,
                                              srcSet: `../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY-d9e2b6.png 512w,../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY-b307b9.png 1024w,../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY.png 2048w,../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY-42ecfb.png 4096w,../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY-08b330.png 7238w`,
                                            },
                                          },
                                          J7gfniKpB: {
                                            background: {
                                              alt: ``,
                                              fit: `fill`,
                                              intrinsicHeight: 4035,
                                              intrinsicWidth: 7238,
                                              loading: v(
                                                (p?.y || 0) +
                                                  0 +
                                                  877.2 +
                                                  16 +
                                                  2704.7 +
                                                  0 +
                                                  0 +
                                                  16 +
                                                  1324 +
                                                  0 +
                                                  0 +
                                                  0 +
                                                  653
                                              ),
                                              pixelHeight: 4035,
                                              pixelWidth: 7238,
                                              sizes: `calc(${p?.width || `100vw`} - 48px)`,
                                              src: `../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY-08b330.png`,
                                              srcSet: `../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY-d9e2b6.png 512w,../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY-b307b9.png 1024w,../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY.png 2048w,../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY-42ecfb.png 4096w,../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY-08b330.png 7238w`,
                                            },
                                          },
                                          Xvl2779Qv: {
                                            background: {
                                              alt: ``,
                                              fit: `fill`,
                                              intrinsicHeight: 4035,
                                              intrinsicWidth: 7238,
                                              loading: v(
                                                (p?.y || 0) +
                                                  0 +
                                                  0 +
                                                  2832.7 +
                                                  0 +
                                                  0 +
                                                  32 +
                                                  1308 +
                                                  0 +
                                                  0 +
                                                  0 +
                                                  843
                                              ),
                                              pixelHeight: 4035,
                                              pixelWidth: 7238,
                                              src: `../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY-08b330.png`,
                                              srcSet: `../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY-d9e2b6.png 512w,../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY-b307b9.png 1024w,../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY.png 2048w,../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY-42ecfb.png 4096w,../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY-08b330.png 7238w`,
                                            },
                                          },
                                        },
                                        children: /*#__PURE__*/ o(w, {
                                          background: {
                                            alt: ``,
                                            fit: `fill`,
                                            intrinsicHeight: 4035,
                                            intrinsicWidth: 7238,
                                            loading: v(
                                              (p?.y || 0) +
                                                0 +
                                                0 +
                                                2904.7 +
                                                0 +
                                                0 +
                                                32 +
                                                1332 +
                                                0 +
                                                0 +
                                                0 +
                                                985
                                            ),
                                            pixelHeight: 4035,
                                            pixelWidth: 7238,
                                            src: `../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY-08b330.png`,
                                            srcSet: `../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY-d9e2b6.png 512w,../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY-b307b9.png 1024w,../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY.png 2048w,../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY-42ecfb.png 4096w,../../assets/images/KmEKbJoQg5pVeACUVMuxN107AY-08b330.png 7238w`,
                                          },
                                          className: `framer-14ag66c`,
                                          "data-framer-name": `Image`,
                                          fitImageDimension: `height`,
                                        }),
                                      }),
                                    ],
                                  }),
                                  /*#__PURE__*/ a(`div`, {
                                    className: `framer-3nfhw5`,
                                    children: [
                                      /*#__PURE__*/ o(S, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ o(r, {
                                          children: /*#__PURE__*/ o(`p`, {
                                            className: `framer-styles-preset-r40bfx`,
                                            "data-styles-preset": `h7BtS_2Gk`,
                                            dir: `auto`,
                                            children: /*#__PURE__*/ o(`strong`, {
                                              children: `Lo-fi wireframes`,
                                            }),
                                          }),
                                        }),
                                        className: `framer-18k34yv`,
                                        fonts: [`Inter`, `Inter-Bold`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ a(`div`, {
                                        className: `framer-186famw`,
                                        children: [
                                          /*#__PURE__*/ o(S, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ o(r, {
                                              children: /*#__PURE__*/ o(`p`, {
                                                className: `framer-styles-preset-12u88cl`,
                                                "data-styles-preset": `HftgEsO0a`,
                                                dir: `auto`,
                                                children: /*#__PURE__*/ o(`strong`, {
                                                  children: `Главная страница — список форм, к которым у пользователя есть доступ`,
                                                }),
                                              }),
                                            }),
                                            className: `framer-hiebed`,
                                            fonts: [`Inter`, `Inter-Bold`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                          /*#__PURE__*/ o(_, {
                                            breakpoint: A,
                                            overrides: {
                                              Gb4TINP73: {
                                                background: {
                                                  alt: ``,
                                                  fit: `fill`,
                                                  intrinsicHeight: 3262,
                                                  intrinsicWidth: 7066,
                                                  loading: v(
                                                    (p?.y || 0) +
                                                      0 +
                                                      893.2 +
                                                      0 +
                                                      2704.7 +
                                                      0 +
                                                      0 +
                                                      32 +
                                                      1332 +
                                                      0 +
                                                      962 +
                                                      0 +
                                                      178 +
                                                      0 +
                                                      131.5
                                                  ),
                                                  pixelHeight: 3262,
                                                  pixelWidth: 7066,
                                                  sizes: `calc(${p?.width || `100vw`} - 96px)`,
                                                  src: `../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY-036b2e.png`,
                                                  srcSet: `../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY-db3f4e.png 512w,../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY-72f2f0.png 1024w,../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY.png 2048w,../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY-932f6a.png 4096w,../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY-036b2e.png 7066w`,
                                                },
                                              },
                                              J7gfniKpB: {
                                                background: {
                                                  alt: ``,
                                                  fit: `fill`,
                                                  intrinsicHeight: 3262,
                                                  intrinsicWidth: 7066,
                                                  loading: v(
                                                    (p?.y || 0) +
                                                      0 +
                                                      877.2 +
                                                      16 +
                                                      2704.7 +
                                                      0 +
                                                      0 +
                                                      16 +
                                                      1324 +
                                                      0 +
                                                      962 +
                                                      0 +
                                                      178 +
                                                      0 +
                                                      131.5
                                                  ),
                                                  pixelHeight: 3262,
                                                  pixelWidth: 7066,
                                                  sizes: `calc(${p?.width || `100vw`} - 48px)`,
                                                  src: `../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY-036b2e.png`,
                                                  srcSet: `../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY-db3f4e.png 512w,../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY-72f2f0.png 1024w,../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY.png 2048w,../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY-932f6a.png 4096w,../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY-036b2e.png 7066w`,
                                                },
                                              },
                                              Xvl2779Qv: {
                                                background: {
                                                  alt: ``,
                                                  fit: `fill`,
                                                  intrinsicHeight: 3262,
                                                  intrinsicWidth: 7066,
                                                  loading: v(
                                                    (p?.y || 0) +
                                                      0 +
                                                      0 +
                                                      2832.7 +
                                                      0 +
                                                      0 +
                                                      32 +
                                                      1308 +
                                                      0 +
                                                      1238 +
                                                      0 +
                                                      178 +
                                                      0 +
                                                      131.5
                                                  ),
                                                  pixelHeight: 3262,
                                                  pixelWidth: 7066,
                                                  src: `../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY-036b2e.png`,
                                                  srcSet: `../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY-db3f4e.png 512w,../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY-72f2f0.png 1024w,../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY.png 2048w,../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY-932f6a.png 4096w,../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY-036b2e.png 7066w`,
                                                },
                                              },
                                            },
                                            children: /*#__PURE__*/ o(w, {
                                              background: {
                                                alt: ``,
                                                fit: `fill`,
                                                intrinsicHeight: 3262,
                                                intrinsicWidth: 7066,
                                                loading: v(
                                                  (p?.y || 0) +
                                                    0 +
                                                    0 +
                                                    2904.7 +
                                                    0 +
                                                    0 +
                                                    32 +
                                                    1332 +
                                                    0 +
                                                    1507 +
                                                    0 +
                                                    178 +
                                                    0 +
                                                    131.5
                                                ),
                                                pixelHeight: 3262,
                                                pixelWidth: 7066,
                                                src: `../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY-036b2e.png`,
                                                srcSet: `../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY-db3f4e.png 512w,../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY-72f2f0.png 1024w,../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY.png 2048w,../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY-932f6a.png 4096w,../../assets/images/eLuWPrwWS3jEpb54SanEqmC9vcY-036b2e.png 7066w`,
                                              },
                                              className: `framer-1vp2jjt`,
                                              "data-framer-name": `Image`,
                                              fitImageDimension: `height`,
                                            }),
                                          }),
                                        ],
                                      }),
                                      /*#__PURE__*/ a(`div`, {
                                        className: `framer-37z1dq`,
                                        children: [
                                          /*#__PURE__*/ o(S, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ o(r, {
                                              children: /*#__PURE__*/ o(`p`, {
                                                className: `framer-styles-preset-12u88cl`,
                                                "data-styles-preset": `HftgEsO0a`,
                                                dir: `auto`,
                                                children: /*#__PURE__*/ o(`strong`, {
                                                  children: `Создание новой формы`,
                                                }),
                                              }),
                                            }),
                                            className: `framer-119vi86`,
                                            fonts: [`Inter`, `Inter-Bold`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                          /*#__PURE__*/ o(_, {
                                            breakpoint: A,
                                            overrides: {
                                              Gb4TINP73: {
                                                background: {
                                                  alt: ``,
                                                  fit: `fill`,
                                                  intrinsicHeight: 1762,
                                                  intrinsicWidth: 3894,
                                                  loading: v(
                                                    (p?.y || 0) +
                                                      0 +
                                                      893.2 +
                                                      0 +
                                                      2704.7 +
                                                      0 +
                                                      0 +
                                                      32 +
                                                      1332 +
                                                      0 +
                                                      962 +
                                                      0 +
                                                      889.5 +
                                                      0 +
                                                      129.5
                                                  ),
                                                  pixelHeight: 1762,
                                                  pixelWidth: 3894,
                                                  sizes: `calc(${p?.width || `100vw`} - 96px)`,
                                                  src: `../../assets/images/5QfKs2EPscoh47P1luV9oxS3Q-e4380e.png`,
                                                  srcSet: `../../assets/images/5QfKs2EPscoh47P1luV9oxS3Q-36d65d.png 512w,../../assets/images/5QfKs2EPscoh47P1luV9oxS3Q-785e5d.png 1024w,../../assets/images/5QfKs2EPscoh47P1luV9oxS3Q.png 2048w,../../assets/images/5QfKs2EPscoh47P1luV9oxS3Q-e4380e.png 3894w`,
                                                },
                                              },
                                              J7gfniKpB: {
                                                background: {
                                                  alt: ``,
                                                  fit: `fill`,
                                                  intrinsicHeight: 1762,
                                                  intrinsicWidth: 3894,
                                                  loading: v(
                                                    (p?.y || 0) +
                                                      0 +
                                                      877.2 +
                                                      16 +
                                                      2704.7 +
                                                      0 +
                                                      0 +
                                                      16 +
                                                      1324 +
                                                      0 +
                                                      962 +
                                                      0 +
                                                      889.5 +
                                                      0 +
                                                      129.5
                                                  ),
                                                  pixelHeight: 1762,
                                                  pixelWidth: 3894,
                                                  sizes: `calc(${p?.width || `100vw`} - 48px)`,
                                                  src: `../../assets/images/5QfKs2EPscoh47P1luV9oxS3Q-e4380e.png`,
                                                  srcSet: `../../assets/images/5QfKs2EPscoh47P1luV9oxS3Q-36d65d.png 512w,../../assets/images/5QfKs2EPscoh47P1luV9oxS3Q-785e5d.png 1024w,../../assets/images/5QfKs2EPscoh47P1luV9oxS3Q.png 2048w,../../assets/images/5QfKs2EPscoh47P1luV9oxS3Q-e4380e.png 3894w`,
                                                },
                                              },
                                              Xvl2779Qv: {
                                                background: {
                                                  alt: ``,
                                                  fit: `fill`,
                                                  intrinsicHeight: 1762,
                                                  intrinsicWidth: 3894,
                                                  loading: v(
                                                    (p?.y || 0) +
                                                      0 +
                                                      0 +
                                                      2832.7 +
                                                      0 +
                                                      0 +
                                                      32 +
                                                      1308 +
                                                      0 +
                                                      1238 +
                                                      0 +
                                                      650.5 +
                                                      0 +
                                                      129.5
                                                  ),
                                                  pixelHeight: 1762,
                                                  pixelWidth: 3894,
                                                  src: `../../assets/images/5QfKs2EPscoh47P1luV9oxS3Q-e4380e.png`,
                                                  srcSet: `../../assets/images/5QfKs2EPscoh47P1luV9oxS3Q-36d65d.png 512w,../../assets/images/5QfKs2EPscoh47P1luV9oxS3Q-785e5d.png 1024w,../../assets/images/5QfKs2EPscoh47P1luV9oxS3Q.png 2048w,../../assets/images/5QfKs2EPscoh47P1luV9oxS3Q-e4380e.png 3894w`,
                                                },
                                              },
                                            },
                                            children: /*#__PURE__*/ o(w, {
                                              background: {
                                                alt: ``,
                                                fit: `fill`,
                                                intrinsicHeight: 1762,
                                                intrinsicWidth: 3894,
                                                loading: v(
                                                  (p?.y || 0) +
                                                    0 +
                                                    0 +
                                                    2904.7 +
                                                    0 +
                                                    0 +
                                                    32 +
                                                    1332 +
                                                    0 +
                                                    1507 +
                                                    0 +
                                                    742.5 +
                                                    0 +
                                                    129.5
                                                ),
                                                pixelHeight: 1762,
                                                pixelWidth: 3894,
                                                src: `../../assets/images/5QfKs2EPscoh47P1luV9oxS3Q-e4380e.png`,
                                                srcSet: `../../assets/images/5QfKs2EPscoh47P1luV9oxS3Q-36d65d.png 512w,../../assets/images/5QfKs2EPscoh47P1luV9oxS3Q-785e5d.png 1024w,../../assets/images/5QfKs2EPscoh47P1luV9oxS3Q.png 2048w,../../assets/images/5QfKs2EPscoh47P1luV9oxS3Q-e4380e.png 3894w`,
                                              },
                                              className: `framer-1454c90`,
                                              "data-framer-name": `Image`,
                                              fitImageDimension: `height`,
                                            }),
                                          }),
                                        ],
                                      }),
                                      /*#__PURE__*/ a(`div`, {
                                        className: `framer-1l6uk4v`,
                                        children: [
                                          /*#__PURE__*/ o(S, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ o(r, {
                                              children: /*#__PURE__*/ o(`p`, {
                                                className: `framer-styles-preset-12u88cl`,
                                                "data-styles-preset": `HftgEsO0a`,
                                                dir: `auto`,
                                                children: /*#__PURE__*/ o(`strong`, {
                                                  children: `Редактирование существующей формы`,
                                                }),
                                              }),
                                            }),
                                            className: `framer-ht0ony`,
                                            fonts: [`Inter`, `Inter-Bold`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                          /*#__PURE__*/ o(_, {
                                            breakpoint: A,
                                            overrides: {
                                              Gb4TINP73: {
                                                background: {
                                                  alt: ``,
                                                  fit: `fill`,
                                                  intrinsicHeight: 4444,
                                                  intrinsicWidth: 5461,
                                                  loading: v(
                                                    (p?.y || 0) +
                                                      0 +
                                                      893.2 +
                                                      0 +
                                                      2704.7 +
                                                      0 +
                                                      0 +
                                                      32 +
                                                      1332 +
                                                      0 +
                                                      962 +
                                                      0 +
                                                      1599 +
                                                      0 +
                                                      131.5
                                                  ),
                                                  pixelHeight: 4444,
                                                  pixelWidth: 5461,
                                                  sizes: `calc(${p?.width || `100vw`} - 96px)`,
                                                  src: `../../assets/images/uDN5Sw4wW9h55aeVTTuKapZxwI-6f20d5.png`,
                                                  srcSet: `../../assets/images/uDN5Sw4wW9h55aeVTTuKapZxwI-a4c031.png 512w,../../assets/images/uDN5Sw4wW9h55aeVTTuKapZxwI-5247fe.png 1024w,../../assets/images/uDN5Sw4wW9h55aeVTTuKapZxwI.png 2048w,../../assets/images/uDN5Sw4wW9h55aeVTTuKapZxwI-423978.png 4096w,../../assets/images/uDN5Sw4wW9h55aeVTTuKapZxwI-6f20d5.png 5461w`,
                                                },
                                              },
                                              J7gfniKpB: {
                                                background: {
                                                  alt: ``,
                                                  fit: `fill`,
                                                  intrinsicHeight: 4444,
                                                  intrinsicWidth: 5461,
                                                  loading: v(
                                                    (p?.y || 0) +
                                                      0 +
                                                      877.2 +
                                                      16 +
                                                      2704.7 +
                                                      0 +
                                                      0 +
                                                      16 +
                                                      1324 +
                                                      0 +
                                                      962 +
                                                      0 +
                                                      1599 +
                                                      0 +
                                                      131.5
                                                  ),
                                                  pixelHeight: 4444,
                                                  pixelWidth: 5461,
                                                  sizes: `calc(${p?.width || `100vw`} - 48px)`,
                                                  src: `../../assets/images/uDN5Sw4wW9h55aeVTTuKapZxwI-6f20d5.png`,
                                                  srcSet: `../../assets/images/uDN5Sw4wW9h55aeVTTuKapZxwI-a4c031.png 512w,../../assets/images/uDN5Sw4wW9h55aeVTTuKapZxwI-5247fe.png 1024w,../../assets/images/uDN5Sw4wW9h55aeVTTuKapZxwI.png 2048w,../../assets/images/uDN5Sw4wW9h55aeVTTuKapZxwI-423978.png 4096w,../../assets/images/uDN5Sw4wW9h55aeVTTuKapZxwI-6f20d5.png 5461w`,
                                                },
                                              },
                                              Xvl2779Qv: {
                                                background: {
                                                  alt: ``,
                                                  fit: `fill`,
                                                  intrinsicHeight: 4444,
                                                  intrinsicWidth: 5461,
                                                  loading: v(
                                                    (p?.y || 0) +
                                                      0 +
                                                      0 +
                                                      2832.7 +
                                                      0 +
                                                      0 +
                                                      32 +
                                                      1308 +
                                                      0 +
                                                      1238 +
                                                      0 +
                                                      1115 +
                                                      0 +
                                                      131.5
                                                  ),
                                                  pixelHeight: 4444,
                                                  pixelWidth: 5461,
                                                  src: `../../assets/images/uDN5Sw4wW9h55aeVTTuKapZxwI-6f20d5.png`,
                                                  srcSet: `../../assets/images/uDN5Sw4wW9h55aeVTTuKapZxwI-a4c031.png 512w,../../assets/images/uDN5Sw4wW9h55aeVTTuKapZxwI-5247fe.png 1024w,../../assets/images/uDN5Sw4wW9h55aeVTTuKapZxwI.png 2048w,../../assets/images/uDN5Sw4wW9h55aeVTTuKapZxwI-423978.png 4096w,../../assets/images/uDN5Sw4wW9h55aeVTTuKapZxwI-6f20d5.png 5461w`,
                                                },
                                              },
                                            },
                                            children: /*#__PURE__*/ o(w, {
                                              background: {
                                                alt: ``,
                                                fit: `fill`,
                                                intrinsicHeight: 4444,
                                                intrinsicWidth: 5461,
                                                loading: v(
                                                  (p?.y || 0) +
                                                    0 +
                                                    0 +
                                                    2904.7 +
                                                    0 +
                                                    0 +
                                                    32 +
                                                    1332 +
                                                    0 +
                                                    1507 +
                                                    0 +
                                                    1297 +
                                                    0 +
                                                    131.5
                                                ),
                                                pixelHeight: 4444,
                                                pixelWidth: 5461,
                                                src: `../../assets/images/uDN5Sw4wW9h55aeVTTuKapZxwI-6f20d5.png`,
                                                srcSet: `../../assets/images/uDN5Sw4wW9h55aeVTTuKapZxwI-a4c031.png 512w,../../assets/images/uDN5Sw4wW9h55aeVTTuKapZxwI-5247fe.png 1024w,../../assets/images/uDN5Sw4wW9h55aeVTTuKapZxwI.png 2048w,../../assets/images/uDN5Sw4wW9h55aeVTTuKapZxwI-423978.png 4096w,../../assets/images/uDN5Sw4wW9h55aeVTTuKapZxwI-6f20d5.png 5461w`,
                                              },
                                              className: `framer-1n1to8z`,
                                              "data-framer-name": `Image`,
                                              fitImageDimension: `height`,
                                            }),
                                          }),
                                        ],
                                      }),
                                      /*#__PURE__*/ a(`div`, {
                                        className: `framer-803hvi`,
                                        children: [
                                          /*#__PURE__*/ o(S, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ o(r, {
                                              children: /*#__PURE__*/ o(`p`, {
                                                className: `framer-styles-preset-12u88cl`,
                                                "data-styles-preset": `HftgEsO0a`,
                                                dir: `auto`,
                                                children: /*#__PURE__*/ o(`strong`, {
                                                  children: `Сопоставление полей, которые не были определены ИИ или требуют корректировки`,
                                                }),
                                              }),
                                            }),
                                            className: `framer-132sjkw`,
                                            fonts: [`Inter`, `Inter-Bold`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                          /*#__PURE__*/ o(_, {
                                            breakpoint: A,
                                            overrides: {
                                              Gb4TINP73: {
                                                background: {
                                                  alt: ``,
                                                  fit: `fill`,
                                                  intrinsicHeight: 6309,
                                                  intrinsicWidth: 9365,
                                                  loading: v(
                                                    (p?.y || 0) +
                                                      0 +
                                                      893.2 +
                                                      0 +
                                                      2704.7 +
                                                      0 +
                                                      0 +
                                                      32 +
                                                      1332 +
                                                      0 +
                                                      962 +
                                                      0 +
                                                      2310.5 +
                                                      0 +
                                                      131.5
                                                  ),
                                                  pixelHeight: 6309,
                                                  pixelWidth: 9365,
                                                  sizes: `calc(${p?.width || `100vw`} - 96px)`,
                                                  src: `../../assets/images/T9ZryLypQbTbgZ7OmeRdiUPBY-2683eb.png`,
                                                  srcSet: `../../assets/images/T9ZryLypQbTbgZ7OmeRdiUPBY-3ee17f.png 512w,../../assets/images/T9ZryLypQbTbgZ7OmeRdiUPBY-cea359.png 1024w,../../assets/images/T9ZryLypQbTbgZ7OmeRdiUPBY.png 2048w,../../assets/images/T9ZryLypQbTbgZ7OmeRdiUPBY-345605.png 4096w,../../assets/images/T9ZryLypQbTbgZ7OmeRdiUPBY-2683eb.png 9365w`,
                                                },
                                              },
                                              J7gfniKpB: {
                                                background: {
                                                  alt: ``,
                                                  fit: `fill`,
                                                  intrinsicHeight: 6309,
                                                  intrinsicWidth: 9365,
                                                  loading: v(
                                                    (p?.y || 0) +
                                                      0 +
                                                      877.2 +
                                                      16 +
                                                      2704.7 +
                                                      0 +
                                                      0 +
                                                      16 +
                                                      1324 +
                                                      0 +
                                                      962 +
                                                      0 +
                                                      2310.5 +
                                                      0 +
                                                      131.5
                                                  ),
                                                  pixelHeight: 6309,
                                                  pixelWidth: 9365,
                                                  sizes: `calc(${p?.width || `100vw`} - 48px)`,
                                                  src: `../../assets/images/T9ZryLypQbTbgZ7OmeRdiUPBY-2683eb.png`,
                                                  srcSet: `../../assets/images/T9ZryLypQbTbgZ7OmeRdiUPBY-3ee17f.png 512w,../../assets/images/T9ZryLypQbTbgZ7OmeRdiUPBY-cea359.png 1024w,../../assets/images/T9ZryLypQbTbgZ7OmeRdiUPBY.png 2048w,../../assets/images/T9ZryLypQbTbgZ7OmeRdiUPBY-345605.png 4096w,../../assets/images/T9ZryLypQbTbgZ7OmeRdiUPBY-2683eb.png 9365w`,
                                                },
                                              },
                                              Xvl2779Qv: {
                                                background: {
                                                  alt: ``,
                                                  fit: `fill`,
                                                  intrinsicHeight: 6309,
                                                  intrinsicWidth: 9365,
                                                  loading: v(
                                                    (p?.y || 0) +
                                                      0 +
                                                      0 +
                                                      2832.7 +
                                                      0 +
                                                      0 +
                                                      32 +
                                                      1308 +
                                                      0 +
                                                      1238 +
                                                      0 +
                                                      1829.5 +
                                                      0 +
                                                      131.5
                                                  ),
                                                  pixelHeight: 6309,
                                                  pixelWidth: 9365,
                                                  src: `../../assets/images/T9ZryLypQbTbgZ7OmeRdiUPBY-2683eb.png`,
                                                  srcSet: `../../assets/images/T9ZryLypQbTbgZ7OmeRdiUPBY-3ee17f.png 512w,../../assets/images/T9ZryLypQbTbgZ7OmeRdiUPBY-cea359.png 1024w,../../assets/images/T9ZryLypQbTbgZ7OmeRdiUPBY.png 2048w,../../assets/images/T9ZryLypQbTbgZ7OmeRdiUPBY-345605.png 4096w,../../assets/images/T9ZryLypQbTbgZ7OmeRdiUPBY-2683eb.png 9365w`,
                                                },
                                              },
                                            },
                                            children: /*#__PURE__*/ o(w, {
                                              background: {
                                                alt: ``,
                                                fit: `fill`,
                                                intrinsicHeight: 6309,
                                                intrinsicWidth: 9365,
                                                loading: v(
                                                  (p?.y || 0) +
                                                    0 +
                                                    0 +
                                                    2904.7 +
                                                    0 +
                                                    0 +
                                                    32 +
                                                    1332 +
                                                    0 +
                                                    1507 +
                                                    0 +
                                                    2174.5 +
                                                    0 +
                                                    131.5
                                                ),
                                                pixelHeight: 6309,
                                                pixelWidth: 9365,
                                                src: `../../assets/images/T9ZryLypQbTbgZ7OmeRdiUPBY-2683eb.png`,
                                                srcSet: `../../assets/images/T9ZryLypQbTbgZ7OmeRdiUPBY-3ee17f.png 512w,../../assets/images/T9ZryLypQbTbgZ7OmeRdiUPBY-cea359.png 1024w,../../assets/images/T9ZryLypQbTbgZ7OmeRdiUPBY.png 2048w,../../assets/images/T9ZryLypQbTbgZ7OmeRdiUPBY-345605.png 4096w,../../assets/images/T9ZryLypQbTbgZ7OmeRdiUPBY-2683eb.png 9365w`,
                                              },
                                              className: `framer-r1686g`,
                                              "data-framer-name": `Image`,
                                              fitImageDimension: `height`,
                                            }),
                                          }),
                                        ],
                                      }),
                                      /*#__PURE__*/ a(`div`, {
                                        className: `framer-16fci05`,
                                        children: [
                                          /*#__PURE__*/ o(S, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ o(r, {
                                              children: /*#__PURE__*/ o(`p`, {
                                                className: `framer-styles-preset-12u88cl`,
                                                "data-styles-preset": `HftgEsO0a`,
                                                dir: `auto`,
                                                children: /*#__PURE__*/ o(`strong`, {
                                                  children: `Добавление вопросов в форму`,
                                                }),
                                              }),
                                            }),
                                            className: `framer-1f41jwp`,
                                            fonts: [`Inter`, `Inter-Bold`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                          /*#__PURE__*/ o(_, {
                                            breakpoint: A,
                                            overrides: {
                                              Gb4TINP73: {
                                                background: {
                                                  alt: ``,
                                                  fit: `fill`,
                                                  intrinsicHeight: 7825,
                                                  intrinsicWidth: 14499,
                                                  loading: v(
                                                    (p?.y || 0) +
                                                      0 +
                                                      893.2 +
                                                      0 +
                                                      2704.7 +
                                                      0 +
                                                      0 +
                                                      32 +
                                                      1332 +
                                                      0 +
                                                      962 +
                                                      0 +
                                                      3022 +
                                                      0 +
                                                      131.5
                                                  ),
                                                  pixelHeight: 7825,
                                                  pixelWidth: 14499,
                                                  sizes: `calc(${p?.width || `100vw`} - 96px)`,
                                                  src: `../../assets/images/I8aoqIYbgVxJxNs5u5yBaDa9Bk-e3f35f.png`,
                                                  srcSet: `../../assets/images/I8aoqIYbgVxJxNs5u5yBaDa9Bk-4412ac.png 512w,../../assets/images/I8aoqIYbgVxJxNs5u5yBaDa9Bk-1274a3.png 1024w,../../assets/images/I8aoqIYbgVxJxNs5u5yBaDa9Bk.png 2048w,../../assets/images/I8aoqIYbgVxJxNs5u5yBaDa9Bk-f46352.png 4096w,../../assets/images/I8aoqIYbgVxJxNs5u5yBaDa9Bk-e3f35f.png 14499w`,
                                                },
                                              },
                                              J7gfniKpB: {
                                                background: {
                                                  alt: ``,
                                                  fit: `fill`,
                                                  intrinsicHeight: 7825,
                                                  intrinsicWidth: 14499,
                                                  loading: v(
                                                    (p?.y || 0) +
                                                      0 +
                                                      877.2 +
                                                      16 +
                                                      2704.7 +
                                                      0 +
                                                      0 +
                                                      16 +
                                                      1324 +
                                                      0 +
                                                      962 +
                                                      0 +
                                                      3022 +
                                                      0 +
                                                      131.5
                                                  ),
                                                  pixelHeight: 7825,
                                                  pixelWidth: 14499,
                                                  sizes: `calc(${p?.width || `100vw`} - 48px)`,
                                                  src: `../../assets/images/I8aoqIYbgVxJxNs5u5yBaDa9Bk-e3f35f.png`,
                                                  srcSet: `../../assets/images/I8aoqIYbgVxJxNs5u5yBaDa9Bk-4412ac.png 512w,../../assets/images/I8aoqIYbgVxJxNs5u5yBaDa9Bk-1274a3.png 1024w,../../assets/images/I8aoqIYbgVxJxNs5u5yBaDa9Bk.png 2048w,../../assets/images/I8aoqIYbgVxJxNs5u5yBaDa9Bk-f46352.png 4096w,../../assets/images/I8aoqIYbgVxJxNs5u5yBaDa9Bk-e3f35f.png 14499w`,
                                                },
                                              },
                                              Xvl2779Qv: {
                                                background: {
                                                  alt: ``,
                                                  fit: `fill`,
                                                  intrinsicHeight: 7825,
                                                  intrinsicWidth: 14499,
                                                  loading: v(
                                                    (p?.y || 0) +
                                                      0 +
                                                      0 +
                                                      2832.7 +
                                                      0 +
                                                      0 +
                                                      32 +
                                                      1308 +
                                                      0 +
                                                      1238 +
                                                      0 +
                                                      2448 +
                                                      0 +
                                                      131.5
                                                  ),
                                                  pixelHeight: 7825,
                                                  pixelWidth: 14499,
                                                  src: `../../assets/images/I8aoqIYbgVxJxNs5u5yBaDa9Bk-e3f35f.png`,
                                                  srcSet: `../../assets/images/I8aoqIYbgVxJxNs5u5yBaDa9Bk-4412ac.png 512w,../../assets/images/I8aoqIYbgVxJxNs5u5yBaDa9Bk-1274a3.png 1024w,../../assets/images/I8aoqIYbgVxJxNs5u5yBaDa9Bk.png 2048w,../../assets/images/I8aoqIYbgVxJxNs5u5yBaDa9Bk-f46352.png 4096w,../../assets/images/I8aoqIYbgVxJxNs5u5yBaDa9Bk-e3f35f.png 14499w`,
                                                },
                                              },
                                            },
                                            children: /*#__PURE__*/ o(w, {
                                              background: {
                                                alt: ``,
                                                fit: `fill`,
                                                intrinsicHeight: 7825,
                                                intrinsicWidth: 14499,
                                                loading: v(
                                                  (p?.y || 0) +
                                                    0 +
                                                    0 +
                                                    2904.7 +
                                                    0 +
                                                    0 +
                                                    32 +
                                                    1332 +
                                                    0 +
                                                    1507 +
                                                    0 +
                                                    2928 +
                                                    0 +
                                                    131.5
                                                ),
                                                pixelHeight: 7825,
                                                pixelWidth: 14499,
                                                src: `../../assets/images/I8aoqIYbgVxJxNs5u5yBaDa9Bk-e3f35f.png`,
                                                srcSet: `../../assets/images/I8aoqIYbgVxJxNs5u5yBaDa9Bk-4412ac.png 512w,../../assets/images/I8aoqIYbgVxJxNs5u5yBaDa9Bk-1274a3.png 1024w,../../assets/images/I8aoqIYbgVxJxNs5u5yBaDa9Bk.png 2048w,../../assets/images/I8aoqIYbgVxJxNs5u5yBaDa9Bk-f46352.png 4096w,../../assets/images/I8aoqIYbgVxJxNs5u5yBaDa9Bk-e3f35f.png 14499w`,
                                              },
                                              className: `framer-16ial6o`,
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
                            ],
                          }),
                        }),
                        /*#__PURE__*/ o(`div`, {
                          className: `framer-11nej1v`,
                          children: /*#__PURE__*/ o(`div`, {
                            className: `framer-5uplna`,
                            children: /*#__PURE__*/ a(`div`, {
                              className: `framer-ig985f`,
                              "data-border": !0,
                              id: V,
                              ref: he,
                              children: [
                                /*#__PURE__*/ o(S, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ o(r, {
                                    children: /*#__PURE__*/ o(`h2`, {
                                      className: `framer-styles-preset-qvrn1k`,
                                      "data-styles-preset": `ksQr_zVQP`,
                                      dir: `auto`,
                                      style: { "--framer-text-alignment": `left` },
                                      children: /*#__PURE__*/ o(`strong`, {
                                        children: `Hi-fidelity прототип`,
                                      }),
                                    }),
                                  }),
                                  className: `framer-1qgi4z6`,
                                  fonts: [`Inter`, `Inter-Bold`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ o(`div`, {
                                  className: `framer-1j211ob`,
                                  children: /*#__PURE__*/ o(`div`, {
                                    className: `framer-ksh61g`,
                                    children: /*#__PURE__*/ o(E, {
                                      children: /*#__PURE__*/ o(x, {
                                        className: `framer-1uzsykv-container`,
                                        isAuthoredByUser: !0,
                                        isModuleExternal: !0,
                                        nodeId: `LTyJCdXVe`,
                                        scopeId: `jFBc0bflX`,
                                        children: /*#__PURE__*/ o(U, {
                                          backgroundColor: `rgba(0, 0, 0, 0)`,
                                          borderRadius: 8,
                                          bottomLeftRadius: 8,
                                          bottomRightRadius: 8,
                                          controls: !0,
                                          height: `100%`,
                                          id: `LTyJCdXVe`,
                                          isMixedBorderRadius: !1,
                                          layoutId: `LTyJCdXVe`,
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
                                  }),
                                }),
                              ],
                            }),
                          }),
                        }),
                      ],
                    }),
                    H() &&
                      /*#__PURE__*/ a(u.div, {
                        className: `framer-1adhaaf hidden-1phe3p7 hidden-1l3dfae`,
                        layout: P,
                        children: [
                          /*#__PURE__*/ o(`div`, {
                            className: `framer-g611mi`,
                            children: /*#__PURE__*/ o(S, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ o(r, {
                                children: /*#__PURE__*/ o(`h1`, {
                                  className: `framer-styles-preset-p50exy`,
                                  "data-styles-preset": `U3NyadGC3`,
                                  dir: `auto`,
                                  children: /*#__PURE__*/ o(`strong`, {
                                    children: `Customer Connect Hub`,
                                  }),
                                }),
                              }),
                              className: `framer-5qejir`,
                              fonts: [`Inter`, `Inter-Bold`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                          }),
                          /*#__PURE__*/ o(`div`, {
                            className: `framer-1wgm5oh`,
                            children: /*#__PURE__*/ o(y, {
                              href: { webPageId: `v0NP7rg_A` },
                              motionChild: !0,
                              nodeId: `h65kqH5i3`,
                              openInNewTab: !1,
                              scopeId: `jFBc0bflX`,
                              children: /*#__PURE__*/ o(u.a, {
                                className: `framer-a1o386 framer-hhcxh`,
                                "data-framer-name": `Button`,
                                children: /*#__PURE__*/ o(`div`, {
                                  className: `framer-10m9suz`,
                                  children: /*#__PURE__*/ o(_, {
                                    breakpoint: A,
                                    overrides: {
                                      Gb4TINP73: {
                                        svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 13.271 12.414" overflow="visible"><path d="M 0 6.207 L 6.207 12.414 L 7.621 11 L 2.828 6.207 L 7.621 1.414 L 6.207 0 Z M 5.65 6.207 L 11.857 12.414 L 13.271 11 L 8.478 6.207 L 13.271 1.414 L 11.857 0 Z" fill="rgb(255, 255, 255)"></path></svg>`,
                                      },
                                      J7gfniKpB: {
                                        svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 13.271 12.414" overflow="visible"><path d="M 0 6.207 L 6.207 12.414 L 7.621 11 L 2.828 6.207 L 7.621 1.414 L 6.207 0 Z M 5.65 6.207 L 11.857 12.414 L 13.271 11 L 8.478 6.207 L 13.271 1.414 L 11.857 0 Z" fill="rgb(255, 255, 255)"></path></svg>`,
                                      },
                                    },
                                    children: /*#__PURE__*/ a(b, {
                                      className: `framer-1kmikyn`,
                                      requiresOverflowVisible: !1,
                                      svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 13.271 12.414" overflow="visible"><path d="M 0 6.207 L 6.207 12.414 L 7.621 11 L 2.828 6.207 L 7.621 1.414 L 6.207 0 Z M 5.65 6.207 L 11.857 12.414 L 13.271 11 L 8.478 6.207 L 13.271 1.414 L 11.857 0 Z" fill="rgb(0,0,0)"></path></svg>`,
                                      withExternalLayout: !0,
                                      children: [
                                        /*#__PURE__*/ o(b, {
                                          className: `framer-11d7wmh`,
                                          requiresOverflowVisible: !1,
                                          svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 7.621 12.414" overflow="visible"><path d="M 0 6.207 L 6.207 12.414 L 7.621 11 L 2.828 6.207 L 7.621 1.414 L 6.207 0 Z" fill="transparent"></path></svg>`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ o(b, {
                                          className: `framer-14nckqw`,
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
                  ],
                }),
                /*#__PURE__*/ o(`div`, { id: `overlay` }),
              ],
            }),
          })
        );
      })),
      (Pe = [
        `.framer-xH1gE.framer-hhcxh, .framer-xH1gE .framer-hhcxh { display: block; }`,
        `.framer-xH1gE.framer-1phe3p7 { align-content: flex-start; align-items: flex-start; background-color: #fdfbf8; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 1440px; }`,
        `.framer-xH1gE .framer-1h22k53-container { flex: none; height: 100vh; position: sticky; top: 0px; width: auto; z-index: 1; }`,
        `.framer-xH1gE .framer-dd1p5c { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px 0px 64px 32px; position: relative; width: 1px; }`,
        `.framer-xH1gE .framer-tk12nu { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: sticky; top: 0px; width: 100%; z-index: 1; }`,
        `.framer-xH1gE .framer-1lvbeco { align-content: flex-start; align-items: flex-start; background-color: #fdfbf8; box-shadow: 0px 0.3010936508871964px 0.3010936508871964px -1.25px rgba(0, 0, 0, 0.18), 0px 1.1442666516217286px 1.1442666516217286px -2.5px rgba(0, 0, 0, 0.16), 0px 5px 5px -3.75px rgba(0, 0, 0, 0.06); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: visible; padding: 24px 64px 0px 0px; position: relative; width: 100%; z-index: 3; }`,
        `.framer-xH1gE .framer-1z0nvzp, .framer-xH1gE .framer-g611mi { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: hidden; padding: 0px 0px 8px 16px; position: relative; width: 1px; }`,
        `.framer-xH1gE .framer-19jc6yq, .framer-xH1gE .framer-5qejir { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-xH1gE .framer-by16ai { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 4px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; width: min-content; }`,
        `.framer-xH1gE .framer-11n7w3n, .framer-xH1gE .framer-xqhm4i { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-xH1gE .framer-1k36lv6 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 18px 0px 0px 0px; position: relative; width: min-content; }`,
        `.framer-xH1gE .framer-1jf6end { align-content: center; align-items: center; background-color: #341a00; border-bottom-left-radius: 999px; border-bottom-right-radius: 999px; border-top-left-radius: 999px; border-top-right-radius: 999px; box-shadow: 0px 0.6021873017743928px 0.6021873017743928px -1.25px rgba(0, 0, 0, 0.18), 0px 2.288533303243457px 2.288533303243457px -2.5px rgba(0, 0, 0, 0.16), 0px 10px 10px -3.75px rgba(0, 0, 0, 0.06); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; overflow: visible; padding: 4px 18px 4px 16px; position: relative; text-decoration: none; width: min-content; }`,
        `.framer-xH1gE .framer-1qvf12y, .framer-xH1gE .framer-10m9suz { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: min-content; }`,
        `.framer-xH1gE .framer-fsubnk, .framer-xH1gE .framer-1kmikyn { height: 13px; position: relative; width: 14px; }`,
        `.framer-xH1gE .framer-497ded, .framer-xH1gE .framer-11d7wmh { height: 13px; left: 0px; position: absolute; top: 0px; width: 8px; }`,
        `.framer-xH1gE .framer-104gcdu, .framer-xH1gE .framer-14nckqw { height: 13px; left: 6px; position: absolute; top: 0px; width: 8px; }`,
        `.framer-xH1gE .framer-i8d2l5 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px 64px 0px 16px; position: relative; width: 100%; }`,
        `.framer-xH1gE .framer-iry5n4 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,
        `.framer-xH1gE .framer-g0dqvc, .framer-xH1gE .framer-1reqizj, .framer-xH1gE .framer-1sfbyhs, .framer-xH1gE .framer-1edl8k, .framer-xH1gE .framer-1by85t1, .framer-xH1gE .framer-tcckp7, .framer-xH1gE .framer-1b96ae7, .framer-xH1gE .framer-16kzyb, .framer-xH1gE .framer-18oyo33, .framer-xH1gE .framer-7r3rk8, .framer-xH1gE .framer-198vbwc, .framer-xH1gE .framer-vf9gkd { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-xH1gE .framer-1fgkmjz { align-content: flex-end; align-items: flex-end; border-bottom-left-radius: 12px; border-bottom-right-radius: 12px; border-top-left-radius: 12px; border-top-right-radius: 12px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-xH1gE .framer-15hzw4r-container, .framer-xH1gE .framer-1uzsykv-container { flex: none; height: auto; position: relative; width: 100%; }`,
        `.framer-xH1gE .framer-1o1bx81, .framer-xH1gE .framer-12zpk7x { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-xH1gE .framer-1xk34jg, .framer-xH1gE .framer-lmfz0h { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,
        `.framer-xH1gE .framer-1yzr5ny { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-xH1gE .framer-6km3y1, .framer-xH1gE .framer-11nej1v, .framer-xH1gE .framer-5uplna { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-xH1gE .framer-1d068q3 { --border-bottom-width: 0px; --border-color: #81a877; --border-left-width: 0px; --border-right-width: 0px; --border-style: solid; --border-top-width: 6px; align-content: center; align-items: center; border-bottom-left-radius: 16px; border-top-left-radius: 16px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 32px 64px 24px 16px; position: relative; scroll-margin-top: 140px; width: 100%; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-xH1gE .framer-fo1v0, .framer-xH1gE .framer-68o5wz, .framer-xH1gE .framer-r8zzoz, .framer-xH1gE .framer-18k34yv, .framer-xH1gE .framer-hiebed, .framer-xH1gE .framer-119vi86, .framer-xH1gE .framer-ht0ony, .framer-xH1gE .framer-132sjkw, .framer-xH1gE .framer-1f41jwp, .framer-xH1gE .framer-1qgi4z6 { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; z-index: 0; }`,
        `.framer-xH1gE .framer-1p26lic { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-xH1gE .framer-1vs2n10 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: center; overflow: visible; padding: 0px 0px 4px 0px; position: relative; width: 100%; z-index: 0; }`,
        `.framer-xH1gE .framer-1olo9ds, .framer-xH1gE .framer-14ag66c, .framer-xH1gE .framer-1vp2jjt, .framer-xH1gE .framer-1454c90, .framer-xH1gE .framer-1n1to8z, .framer-xH1gE .framer-r1686g, .framer-xH1gE .framer-16ial6o { border-bottom-left-radius: 8px; border-bottom-right-radius: 8px; border-top-left-radius: 8px; border-top-right-radius: 8px; flex: none; height: auto; overflow: visible; position: relative; width: 100%; }`,
        `.framer-xH1gE .framer-3nfhw5 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; overflow: visible; padding: 0px 0px 4px 0px; position: relative; width: 100%; z-index: 0; }`,
        `.framer-xH1gE .framer-186famw, .framer-xH1gE .framer-1l6uk4v, .framer-xH1gE .framer-803hvi, .framer-xH1gE .framer-16fci05 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-xH1gE .framer-37z1dq { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 6px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-xH1gE .framer-ig985f { --border-bottom-width: 0px; --border-color: #222222; --border-left-width: 0px; --border-right-width: 0px; --border-style: solid; --border-top-width: 5px; align-content: center; align-items: center; border-bottom-left-radius: 16px; border-top-left-radius: 16px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 32px 64px 0px 16px; position: relative; scroll-margin-top: 150px; width: 100%; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-xH1gE .framer-1j211ob { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px 0px 4px 0px; position: relative; width: 100%; z-index: 0; }`,
        `.framer-xH1gE .framer-ksh61g { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-xH1gE .framer-1adhaaf { align-content: flex-start; align-items: flex-start; background-color: #fdfbf8; box-shadow: 0px 0.3010936508871964px 0.3010936508871964px -1.25px rgba(0, 0, 0, 0.18), 0px 1.1442666516217286px 1.1442666516217286px -2.5px rgba(0, 0, 0, 0.16), 0px 5px 5px -3.75px rgba(0, 0, 0, 0.06); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: visible; padding: 24px 48px 8px 32px; position: sticky; top: 40px; width: 100%; z-index: 1; }`,
        `.framer-xH1gE .framer-1wgm5oh { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: min-content; }`,
        `.framer-xH1gE .framer-a1o386 { align-content: center; align-items: center; background-color: #341a00; border-bottom-left-radius: 999px; border-bottom-right-radius: 999px; border-top-left-radius: 999px; border-top-right-radius: 999px; box-shadow: 0px 0.6021873017743928px 0.6021873017743928px -1.25px rgba(0, 0, 0, 0.18), 0px 2.288533303243457px 2.288533303243457px -2.5px rgba(0, 0, 0, 0.16), 0px 10px 10px -3.75px rgba(0, 0, 0, 0.06); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; overflow: visible; padding: 1px 10px 0px 9px; position: relative; text-decoration: none; width: min-content; }`,
        ...V,
        ...ye,
        ...j,
        ...A,
        ...de,
        ...he,
        ...we,
        `.framer-xH1gE[data-border="true"]::after, .framer-xH1gE [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        `@media (min-width: 1240px) and (max-width: 1439.98px) { .framer-xH1gE.framer-1phe3p7 { width: 1240px; } .framer-xH1gE .framer-i8d2l5 { gap: 16px; justify-content: flex-start; } .framer-xH1gE .framer-iry5n4, .framer-xH1gE .framer-1o1bx81, .framer-xH1gE .framer-1xk34jg, .framer-xH1gE .framer-1yzr5ny, .framer-xH1gE .framer-lmfz0h, .framer-xH1gE .framer-1p26lic { gap: 8px; } .framer-xH1gE .framer-1d068q3 { gap: 16px; }}`,
        `@media (min-width: 810px) and (max-width: 1239.98px) { .framer-xH1gE.framer-1phe3p7 { flex-direction: column; width: 810px; } .framer-xH1gE .framer-1h22k53-container { height: auto; order: 0; width: 100%; z-index: 2; } .framer-xH1gE .framer-dd1p5c { flex: none; order: 2; overflow: auto; padding: 0px 0px 32px 0px; width: 100%; } .framer-xH1gE .framer-i8d2l5 { padding: 16px 48px 0px 48px; } .framer-xH1gE .framer-iry5n4, .framer-xH1gE .framer-1o1bx81, .framer-xH1gE .framer-1xk34jg, .framer-xH1gE .framer-1yzr5ny, .framer-xH1gE .framer-12zpk7x, .framer-xH1gE .framer-1p26lic { gap: 8px; } .framer-xH1gE .framer-g0dqvc { order: 0; } .framer-xH1gE .framer-1reqizj { order: 1; } .framer-xH1gE .framer-1fgkmjz { order: 2; } .framer-xH1gE .framer-6km3y1 { padding: 0px 0px 0px 32px; } .framer-xH1gE .framer-1d068q3 { padding: 32px 48px 24px 16px; } .framer-xH1gE .framer-11nej1v { flex-direction: row; padding: 0px 0px 0px 32px; } .framer-xH1gE .framer-5uplna { flex: 1 0 0px; width: 1px; } .framer-xH1gE .framer-ig985f { padding: 32px 32px 0px 16px; } .framer-xH1gE .framer-1adhaaf { box-shadow: unset; order: 1; } .framer-xH1gE .framer-a1o386 { padding: 2px 10px 2px 9px; }}`,
        `@media (max-width: 809.98px) { .framer-xH1gE.framer-1phe3p7 { flex-direction: column; width: 390px; } .framer-xH1gE .framer-1h22k53-container { height: auto; order: 0; width: 100%; z-index: 2; } .framer-xH1gE .framer-dd1p5c { flex: none; order: 2; overflow: auto; padding: 16px 0px 32px 0px; width: 100%; } .framer-xH1gE .framer-i8d2l5 { padding: 0px 24px 0px 24px; } .framer-xH1gE .framer-iry5n4, .framer-xH1gE .framer-1o1bx81, .framer-xH1gE .framer-12zpk7x, .framer-xH1gE .framer-lmfz0h, .framer-xH1gE .framer-1p26lic { gap: 8px; } .framer-xH1gE .framer-6km3y1, .framer-xH1gE .framer-11nej1v { padding: 0px 0px 0px 16px; } .framer-xH1gE .framer-1d068q3 { padding: 16px 24px 24px 8px; } .framer-xH1gE .framer-ig985f { padding: 32px 32px 0px 16px; } .framer-xH1gE .framer-1adhaaf { align-content: center; align-items: center; box-shadow: unset; order: 1; padding: 16px 24px 8px 24px; } .framer-xH1gE .framer-g611mi { padding: 0px; } .framer-xH1gE .framer-a1o386 { padding: 2px 10px 2px 8px; }}`,
      ]),
      (Q = T(Ne, Pe, `framer-xH1gE`)),
      (Q.displayName = `Ru / Portfolio 2 / Connecthub 2`),
      (Q.defaultProps = { height: 8557.5, width: 1440 }),
      se(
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
          ...W,
          ...G,
          ...f(H),
          ...f(be),
          ...f(k),
          ...f(M),
          ...f(I),
          ...f(ge),
          ...f(Te),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (Q.loader = { load: (e, t) => m([() => D(L, {}, t)], t) }),
      (Fe = {
        exports: {
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          default: {
            type: `reactComponent`,
            name: `FramerjFBc0bflX`,
            slots: [],
            annotations: {
              framerLayoutTemplateFlowEffect: `true`,
              framerImmutableVariables: `true`,
              framerIntrinsicWidth: `1440`,
              framerComponentViewportWidth: `true`,
              framerDisplayContentsDiv: `false`,
              framerColorSyntax: `true`,
              framerAcceptsLayoutTemplate: `false`,
              framerScrollSections: `{"sEeKPetuQ":{"pattern":":sEeKPetuQ","name":"research"},"CXicQXHyJ":{"pattern":":CXicQXHyJ","name":"research-map"},"iKWTngtWU":{"pattern":":iKWTngtWU","name":"prototype"}}`,
              framerContractVersion: `1`,
              framerAutoSizeImages: `true`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"Xvl2779Qv":{"layout":["fixed","auto"]},"Gb4TINP73":{"layout":["fixed","auto"]},"J7gfniKpB":{"layout":["fixed","auto"]}}}`,
              framerResponsiveScreen: `true`,
              framerIntrinsicHeight: `8557.5`,
            },
          },
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
$();
export { Fe as __FramerMetadata__, Q as default, J as queryParamNames };
//# sourceMappingURL=2GNSjJbYWFrMdF446JuLTO_z2NAcpRHbsed7CdqNt-Y.DWJ1B3T9.mjs.map
