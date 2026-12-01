import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  C as t,
  b as n,
  g as r,
  k as i,
  l as a,
  o,
  p as s,
  s as c,
  u as l,
  v as u,
  y as d,
} from "./react.B4lOa1lM.mjs";
import { P as f, _ as p } from "./framer.B6lCkFX8.mjs";
function m(e, t) {
  if (e == null) return {};
  for (var n = {}, r = Object.keys(e), i, a = 0; a < r.length; a++)
    ((i = r[a]), t.indexOf(i) >= 0 || (n[i] = e[i]));
  return n;
}
var h, g, _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    (t(),
      (h = l({ color: `currentColor`, size: `1em`, weight: `regular`, mirrored: !1 })),
      (g = function (e, t, n) {
        var r = n.get(e);
        return r
          ? r(t)
          : (console.error(
              `Unsupported icon weight. Choose from "thin", "light", "regular", "bold", "fill", or "duotone".`
            ),
            null);
      }),
      (_ = /*#__PURE__*/ Object.assign(
        /*#__PURE__*/ s(function (e, t) {
          var r = e.alt,
            a = e.color,
            o = e.size,
            s = e.weight,
            c = e.mirrored,
            l = e.children,
            u = e.renderPath,
            d = m(e, [`alt`, `color`, `size`, `weight`, `mirrored`, `children`, `renderPath`]),
            f = i(h),
            p = f.color,
            g = p === void 0 ? `currentColor` : p,
            _ = f.size,
            v = f.weight,
            y = v === void 0 ? `regular` : v,
            b = f.mirrored,
            x = b !== void 0 && b,
            S = m(f, [`color`, `size`, `weight`, `mirrored`]);
          return n.createElement(
            `svg`,
            Object.assign(
              {
                ref: t,
                xmlns: `http://www.w3.org/2000/svg`,
                width: o ?? _,
                height: o ?? _,
                fill: a ?? g,
                viewBox: `0 0 256 256`,
                transform: c || x ? `scale(-1, 1)` : void 0,
              },
              S,
              d
            ),
            !!r && n.createElement(`title`, null, r),
            l,
            n.createElement(`rect`, { width: `256`, height: `256`, fill: `none` }),
            u(s ?? y, a ?? g)
          );
        }),
        { displayName: `IconBase` }
      )),
      (v = /*#__PURE__*/ new Map([
        [
          `bold`,
          function (e) {
            return n.createElement(
              n.Fragment,
              null,
              n.createElement(`polyline`, {
                points: `80 136 32 88 80 40`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `24`,
              }),
              n.createElement(`path`, {
                d: `M80,200h88a56,56,0,0,0,56-56h0a56,56,0,0,0-56-56H32`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `24`,
              })
            );
          },
        ],
        [
          `duotone`,
          function (e) {
            return n.createElement(
              n.Fragment,
              null,
              n.createElement(`polyline`, {
                points: `80 136 32 88 80 40`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `16`,
              }),
              n.createElement(`path`, {
                d: `M80,200h88a56,56,0,0,0,56-56h0a56,56,0,0,0-56-56H32`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `16`,
              })
            );
          },
        ],
        [
          `fill`,
          function () {
            return n.createElement(
              n.Fragment,
              null,
              n.createElement(`path`, {
                d: `M232,144a64.1,64.1,0,0,1-64,64H80a8,8,0,0,1,0-16h88a48,48,0,0,0,0-96H88v40a8,8,0,0,1-4.9,7.4,8.5,8.5,0,0,1-3.1.6,8.3,8.3,0,0,1-5.7-2.3l-48-48a8.1,8.1,0,0,1,0-11.4l48-48a8.4,8.4,0,0,1,8.8-1.7A8,8,0,0,1,88,40V80h80A64.1,64.1,0,0,1,232,144Z`,
              })
            );
          },
        ],
        [
          `light`,
          function (e) {
            return n.createElement(
              n.Fragment,
              null,
              n.createElement(`polyline`, {
                points: `80 136 32 88 80 40`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `12`,
              }),
              n.createElement(`path`, {
                d: `M80,200h88a56,56,0,0,0,56-56h0a56,56,0,0,0-56-56H32`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `12`,
              })
            );
          },
        ],
        [
          `thin`,
          function (e) {
            return n.createElement(
              n.Fragment,
              null,
              n.createElement(`polyline`, {
                points: `80 136 32 88 80 40`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `8`,
              }),
              n.createElement(`path`, {
                d: `M80,200h88a56,56,0,0,0,56-56h0a56,56,0,0,0-56-56H32`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `8`,
              })
            );
          },
        ],
        [
          `regular`,
          function (e) {
            return n.createElement(
              n.Fragment,
              null,
              n.createElement(`polyline`, {
                points: `80 136 32 88 80 40`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `16`,
              }),
              n.createElement(`path`, {
                d: `M80,200h88a56,56,0,0,0,56-56h0a56,56,0,0,0-56-56H32`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `16`,
              })
            );
          },
        ],
      ])),
      (y = function (e, t) {
        return g(e, t, v);
      }),
      (b = /*#__PURE__*/ Object.assign(
        /*#__PURE__*/ s(function (e, t) {
          return n.createElement(_, Object.assign({ ref: t }, e, { renderPath: y }));
        }),
        { displayName: `ArrowUUpLeft` }
      )),
      (x = /*#__PURE__*/ new Map([
        [
          `bold`,
          function (e) {
            return n.createElement(
              n.Fragment,
              null,
              n.createElement(`path`, {
                d: `M128,56C48,56,16,128,16,128s32,72,112,72,112-72,112-72S208,56,128,56Z`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `24`,
              }),
              n.createElement(`circle`, {
                cx: `128`,
                cy: `128`,
                r: `32`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `24`,
              })
            );
          },
        ],
        [
          `duotone`,
          function (e) {
            return n.createElement(
              n.Fragment,
              null,
              n.createElement(`path`, {
                d: `M128,56C48,56,16,128,16,128s32,72,112,72,112-72,112-72S208,56,128,56Zm0,112a40,40,0,1,1,40-40A40,40,0,0,1,128,168Z`,
                opacity: `0.2`,
              }),
              n.createElement(`path`, {
                d: `M128,56C48,56,16,128,16,128s32,72,112,72,112-72,112-72S208,56,128,56Z`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `16`,
              }),
              n.createElement(`circle`, {
                cx: `128`,
                cy: `128`,
                r: `40`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `16`,
              })
            );
          },
        ],
        [
          `fill`,
          function () {
            return n.createElement(
              n.Fragment,
              null,
              n.createElement(`path`, {
                d: `M247.3,124.8c-.3-.8-8.8-19.6-27.6-38.5C194.6,61.3,162.9,48,128,48S61.4,61.3,36.3,86.3C17.5,105.2,9,124,8.7,124.8a7.9,7.9,0,0,0,0,6.4c.3.8,8.8,19.6,27.6,38.5C61.4,194.7,93.1,208,128,208s66.6-13.3,91.7-38.3c18.8-18.9,27.3-37.7,27.6-38.5A7.9,7.9,0,0,0,247.3,124.8ZM128,92a36,36,0,1,1-36,36A36,36,0,0,1,128,92Z`,
              })
            );
          },
        ],
        [
          `light`,
          function (e) {
            return n.createElement(
              n.Fragment,
              null,
              n.createElement(`path`, {
                d: `M128,56C48,56,16,128,16,128s32,72,112,72,112-72,112-72S208,56,128,56Z`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `12`,
              }),
              n.createElement(`circle`, {
                cx: `128`,
                cy: `128`,
                r: `40`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `12`,
              })
            );
          },
        ],
        [
          `thin`,
          function (e) {
            return n.createElement(
              n.Fragment,
              null,
              n.createElement(`path`, {
                d: `M128,56C48,56,16,128,16,128s32,72,112,72,112-72,112-72S208,56,128,56Z`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `8`,
              }),
              n.createElement(`circle`, {
                cx: `128`,
                cy: `128`,
                r: `40`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `8`,
              })
            );
          },
        ],
        [
          `regular`,
          function (e) {
            return n.createElement(
              n.Fragment,
              null,
              n.createElement(`path`, {
                d: `M128,56C48,56,16,128,16,128s32,72,112,72,112-72,112-72S208,56,128,56Z`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `16`,
              }),
              n.createElement(`circle`, {
                cx: `128`,
                cy: `128`,
                r: `40`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `16`,
              })
            );
          },
        ],
      ])),
      (S = function (e, t) {
        return g(e, t, x);
      }),
      (C = /*#__PURE__*/ Object.assign(
        /*#__PURE__*/ s(function (e, t) {
          return n.createElement(_, Object.assign({ ref: t }, e, { renderPath: S }));
        }),
        { displayName: `Eye` }
      )),
      (w = /*#__PURE__*/ new Map([
        [
          `bold`,
          function (e) {
            return n.createElement(
              n.Fragment,
              null,
              n.createElement(`line`, {
                x1: `48`,
                y1: `40`,
                x2: `208`,
                y2: `216`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `24`,
              }),
              n.createElement(`path`, {
                d: `M74,68.6C33.2,89.2,16,128,16,128s32,72,112,72a117.9,117.9,0,0,0,54-12.6`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `24`,
              }),
              n.createElement(`path`, {
                d: `M214.4,163.6C232.1,145.7,240,128,240,128S208,56,128,56c-3.8,0-7.4.2-11,.5`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `24`,
              })
            );
          },
        ],
        [
          `duotone`,
          function (e) {
            return n.createElement(
              n.Fragment,
              null,
              n.createElement(`path`, {
                d: `M128,56C48,56,16,128,16,128s32,72,112,72,112-72,112-72S208,56,128,56Zm0,112a40,40,0,1,1,40-40A40,40,0,0,1,128,168Z`,
                opacity: `0.2`,
              }),
              n.createElement(`line`, {
                x1: `48`,
                y1: `40`,
                x2: `208`,
                y2: `216`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `16`,
              }),
              n.createElement(`path`, {
                d: `M154.9,157.6A39.6,39.6,0,0,1,128,168a40,40,0,0,1-26.9-69.6`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `16`,
              }),
              n.createElement(`path`, {
                d: `M74,68.6C33.2,89.2,16,128,16,128s32,72,112,72a117.9,117.9,0,0,0,54-12.6`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `16`,
              }),
              n.createElement(`path`, {
                d: `M208.6,169.1C230.4,149.6,240,128,240,128S208,56,128,56a123.9,123.9,0,0,0-20.7,1.7`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `16`,
              }),
              n.createElement(`path`, {
                d: `M135.5,88.7a39.9,39.9,0,0,1,32.3,35.5`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `16`,
              })
            );
          },
        ],
        [
          `fill`,
          function () {
            return n.createElement(
              n.Fragment,
              null,
              n.createElement(`path`, {
                d: `M247.3,124.8c-.3-.8-8.8-19.6-27.6-38.5C194.6,61.3,162.9,48,128,48a132.4,132.4,0,0,0-22,1.8,8.1,8.1,0,0,0-4.6,13.3L202.7,174.5a8,8,0,0,0,5.9,2.6,8.6,8.6,0,0,0,5.4-2c22.8-20.5,32.9-42.9,33.3-43.8A8.2,8.2,0,0,0,247.3,124.8Z`,
              }),
              n.createElement(`path`, {
                d: `M53.9,34.6A8,8,0,0,0,42.1,45.4L61.3,66.5C25,88.8,9.4,123.2,8.7,124.8a8.2,8.2,0,0,0,0,6.5c.3.7,8.8,19.5,27.6,38.4C61.4,194.7,93.1,208,128,208a126.9,126.9,0,0,0,52.1-10.8l22,24.2A8,8,0,0,0,208,224a8.2,8.2,0,0,0,5.4-2.1,7.9,7.9,0,0,0,.5-11.3ZM128,164a36,36,0,0,1-29.5-56.6l47.2,51.9A35.4,35.4,0,0,1,128,164Z`,
              })
            );
          },
        ],
        [
          `light`,
          function (e) {
            return n.createElement(
              n.Fragment,
              null,
              n.createElement(`line`, {
                x1: `48`,
                y1: `40`,
                x2: `208`,
                y2: `216`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `12`,
              }),
              n.createElement(`path`, {
                d: `M154.9,157.6A39.6,39.6,0,0,1,128,168a40,40,0,0,1-26.9-69.6`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `12`,
              }),
              n.createElement(`path`, {
                d: `M74,68.6C33.2,89.2,16,128,16,128s32,72,112,72a117.9,117.9,0,0,0,54-12.6`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `12`,
              }),
              n.createElement(`path`, {
                d: `M208.6,169.1C230.4,149.6,240,128,240,128S208,56,128,56a123.9,123.9,0,0,0-20.7,1.7`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `12`,
              }),
              n.createElement(`path`, {
                d: `M135.5,88.7a39.9,39.9,0,0,1,32.3,35.5`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `12`,
              })
            );
          },
        ],
        [
          `thin`,
          function (e) {
            return n.createElement(
              n.Fragment,
              null,
              n.createElement(`line`, {
                x1: `48`,
                y1: `40`,
                x2: `208`,
                y2: `216`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `8`,
              }),
              n.createElement(`path`, {
                d: `M154.9,157.6A39.6,39.6,0,0,1,128,168a40,40,0,0,1-26.9-69.6`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `8`,
              }),
              n.createElement(`path`, {
                d: `M74,68.6C33.2,89.2,16,128,16,128s32,72,112,72a117.9,117.9,0,0,0,54-12.6`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `8`,
              }),
              n.createElement(`path`, {
                d: `M208.6,169.1C230.4,149.6,240,128,240,128S208,56,128,56a123.9,123.9,0,0,0-20.7,1.7`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `8`,
              }),
              n.createElement(`path`, {
                d: `M135.5,88.7a39.9,39.9,0,0,1,32.3,35.5`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `8`,
              })
            );
          },
        ],
        [
          `regular`,
          function (e) {
            return n.createElement(
              n.Fragment,
              null,
              n.createElement(`line`, {
                x1: `48`,
                y1: `40`,
                x2: `208`,
                y2: `216`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `16`,
              }),
              n.createElement(`path`, {
                d: `M154.9,157.6A39.6,39.6,0,0,1,128,168a40,40,0,0,1-26.9-69.6`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `16`,
              }),
              n.createElement(`path`, {
                d: `M74,68.6C33.2,89.2,16,128,16,128s32,72,112,72a117.9,117.9,0,0,0,54-12.6`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `16`,
              }),
              n.createElement(`path`, {
                d: `M208.6,169.1C230.4,149.6,240,128,240,128S208,56,128,56a123.9,123.9,0,0,0-20.7,1.7`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `16`,
              }),
              n.createElement(`path`, {
                d: `M135.5,88.7a39.9,39.9,0,0,1,32.3,35.5`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `16`,
              })
            );
          },
        ],
      ])),
      (T = function (e, t) {
        return g(e, t, w);
      }),
      (E = /*#__PURE__*/ Object.assign(
        /*#__PURE__*/ s(function (e, t) {
          return n.createElement(_, Object.assign({ ref: t }, e, { renderPath: T }));
        }),
        { displayName: `EyeSlash` }
      )),
      (D = /*#__PURE__*/ new Map([
        [
          `bold`,
          function (e) {
            return n.createElement(
              n.Fragment,
              null,
              n.createElement(`rect`, {
                x: `40`,
                y: `88`,
                width: `176`,
                height: `128`,
                rx: `8`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `24`,
              }),
              n.createElement(`path`, {
                d: `M92,88V52a36,36,0,0,1,72,0V88`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `24`,
              })
            );
          },
        ],
        [
          `duotone`,
          function (e) {
            return n.createElement(
              n.Fragment,
              null,
              n.createElement(`rect`, {
                x: `40`,
                y: `88`,
                width: `176`,
                height: `128`,
                rx: `8`,
                opacity: `0.2`,
              }),
              n.createElement(`rect`, {
                x: `40`,
                y: `88`,
                width: `176`,
                height: `128`,
                rx: `8`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `16`,
              }),
              n.createElement(`path`, {
                d: `M92,88V52a36,36,0,0,1,72,0V88`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `16`,
              })
            );
          },
        ],
        [
          `fill`,
          function () {
            return n.createElement(
              n.Fragment,
              null,
              n.createElement(`path`, {
                d: `M208,80H172V52a44,44,0,0,0-88,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM100,52a28,28,0,0,1,56,0V80H100Z`,
              })
            );
          },
        ],
        [
          `light`,
          function (e) {
            return n.createElement(
              n.Fragment,
              null,
              n.createElement(`rect`, {
                x: `40`,
                y: `88`,
                width: `176`,
                height: `128`,
                rx: `8`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `12`,
              }),
              n.createElement(`path`, {
                d: `M92,88V52a36,36,0,0,1,72,0V88`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `12`,
              })
            );
          },
        ],
        [
          `thin`,
          function (e) {
            return n.createElement(
              n.Fragment,
              null,
              n.createElement(`rect`, {
                x: `40`,
                y: `88`,
                width: `176`,
                height: `128`,
                rx: `8`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `8`,
              }),
              n.createElement(`path`, {
                d: `M92,88V52a36,36,0,0,1,72,0V88`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `8`,
              })
            );
          },
        ],
        [
          `regular`,
          function (e) {
            return n.createElement(
              n.Fragment,
              null,
              n.createElement(`rect`, {
                x: `40`,
                y: `88`,
                width: `176`,
                height: `128`,
                rx: `8`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `16`,
              }),
              n.createElement(`path`, {
                d: `M92,88V52a36,36,0,0,1,72,0V88`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `16`,
              })
            );
          },
        ],
      ])),
      (O = function (e, t) {
        return g(e, t, D);
      }),
      (k = /*#__PURE__*/ Object.assign(
        /*#__PURE__*/ s(function (e, t) {
          return n.createElement(_, Object.assign({ ref: t }, e, { renderPath: O }));
        }),
        { displayName: `LockSimple` }
      )),
      (A = /*#__PURE__*/ new Map([
        [
          `bold`,
          function (e) {
            return n.createElement(
              n.Fragment,
              null,
              n.createElement(`rect`, {
                x: `40`,
                y: `88`,
                width: `176`,
                height: `128`,
                rx: `8`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `24`,
              }),
              n.createElement(`path`, {
                d: `M92,88V52a36,36,0,0,1,71.8-4`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `24`,
              })
            );
          },
        ],
        [
          `duotone`,
          function (e) {
            return n.createElement(
              n.Fragment,
              null,
              n.createElement(`rect`, {
                x: `40`,
                y: `88`,
                width: `176`,
                height: `128`,
                rx: `8`,
                opacity: `0.2`,
              }),
              n.createElement(`rect`, {
                x: `40`,
                y: `88`,
                width: `176`,
                height: `128`,
                rx: `8`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `16`,
              }),
              n.createElement(`path`, {
                d: `M92,88V52a36,36,0,0,1,72,0`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `16`,
              })
            );
          },
        ],
        [
          `fill`,
          function () {
            return n.createElement(
              n.Fragment,
              null,
              n.createElement(`path`, {
                d: `M208,80H100V52a28,28,0,0,1,56,0,8,8,0,0,0,16,0,44,44,0,0,0-88,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80Z`,
              })
            );
          },
        ],
        [
          `light`,
          function (e) {
            return n.createElement(
              n.Fragment,
              null,
              n.createElement(`rect`, {
                x: `40`,
                y: `88`,
                width: `176`,
                height: `128`,
                rx: `8`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `12`,
              }),
              n.createElement(`path`, {
                d: `M92,88V52a36,36,0,0,1,72,0`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `12`,
              })
            );
          },
        ],
        [
          `thin`,
          function (e) {
            return n.createElement(
              n.Fragment,
              null,
              n.createElement(`rect`, {
                x: `40`,
                y: `88`,
                width: `176`,
                height: `128`,
                rx: `8`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `8`,
              }),
              n.createElement(`path`, {
                d: `M92,88V52a36,36,0,0,1,72,0`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `8`,
              })
            );
          },
        ],
        [
          `regular`,
          function (e) {
            return n.createElement(
              n.Fragment,
              null,
              n.createElement(`rect`, {
                x: `40`,
                y: `88`,
                width: `176`,
                height: `128`,
                rx: `8`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `16`,
              }),
              n.createElement(`path`, {
                d: `M92,88V52a36,36,0,0,1,72,0`,
                fill: `none`,
                stroke: e,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `16`,
              })
            );
          },
        ],
      ])),
      (j = function (e, t) {
        return g(e, t, A);
      }),
      (M = /*#__PURE__*/ Object.assign(
        /*#__PURE__*/ s(function (e, t) {
          return n.createElement(_, Object.assign({ ref: t }, e, { renderPath: j }));
        }),
        { displayName: `LockSimpleOpen` }
      )));
  }))();
}
function P(e) {
  return (t) => {
    let [n, i] = r(!1),
      [s, c] = r(!1),
      [l, f] = r(``),
      [p, m] = r(!0),
      [h, g] = r(!1),
      _ = d(null);
    (u(() => {
      (() => {
        let e = localStorage.getItem(F);
        if (e)
          try {
            let t = JSON.parse(e),
              n = Date.now() < t.expiresAt,
              r = I.includes(t.password);
            n && r ? i(!0) : (localStorage.removeItem(F), i(!1));
          } catch {
            (localStorage.removeItem(F), i(!1));
          }
        m(!1);
      })();
    }, []),
      u(() => {
        _.current && _.current.focus();
      }, []));
    let v = (e) => {
      let t = Date.now() + 864e5;
      localStorage.setItem(F, JSON.stringify({ authenticated: !0, expiresAt: t, password: e }));
    };
    return p
      ? null
      : n
        ? /*#__PURE__*/ o(e, { ...t })
        : /*#__PURE__*/ a(`div`, {
            style: B.container,
            children: [
              /*#__PURE__*/ a(`div`, {
                style: B.header,
                children: [
                  /*#__PURE__*/ o(`h1`, { style: B.title, children: L.title }),
                  /*#__PURE__*/ o(`p`, { style: B.subtitle, children: L.subtitle }),
                ],
              }),
              /*#__PURE__*/ a(`form`, {
                onSubmit: (e) => {
                  e.preventDefault();
                  let t = e.target.elements.password.value;
                  (I.includes(t) ? (i(!0), v(t), f(``)) : (i(!1), f(L.errorMessage)),
                    (e.target.elements.password.value = ``));
                },
                style: B.form,
                children: [
                  /*#__PURE__*/ a(`div`, {
                    style: B.inputContainer,
                    children: [
                      /*#__PURE__*/ o(`input`, {
                        type: s ? `text` : `password`,
                        name: `password`,
                        ref: _,
                        style: { ...B.input, ...(l ? B.inputError : {}) },
                        onFocus: (e) => (e.target.style.borderColor = z.colors.inputBorderFocus),
                        onBlur: (e) =>
                          (e.target.style.borderColor = l
                            ? z.colors.inputBorderError
                            : z.colors.inputBorder),
                        autoComplete: `new-password`,
                      }),
                      /*#__PURE__*/ o(`button`, {
                        type: `button`,
                        onClick: () => c(!s),
                        style: B.showPasswordButton,
                        children: o(s ? E : C, { size: 20, color: z.colors.secondaryText }),
                      }),
                    ],
                  }),
                  l && /*#__PURE__*/ o(`p`, { style: B.error, children: l }),
                  /*#__PURE__*/ a(`button`, {
                    type: `submit`,
                    style: { ...B.button, ...(h ? B.buttonHovered : {}) },
                    onMouseEnter: () => g(!0),
                    onMouseLeave: () => g(!1),
                    children: [
                      o(h ? M : k, { size: 20 }),
                      /*#__PURE__*/ o(`span`, {
                        style: { marginLeft: z.spacing.sm },
                        children: L.buttonText,
                      }),
                    ],
                  }),
                ],
              }),
              /*#__PURE__*/ a(`a`, {
                href: R,
                style: B.returnLink,
                onMouseEnter: (e) => (e.currentTarget.style.color = z.colors.linkHover),
                onMouseOut: (e) => (e.currentTarget.style.color = z.colors.text),
                children: [
                  /*#__PURE__*/ o(b, { size: 16, style: { marginRight: z.spacing.sm } }),
                  L.returnButtonText,
                ],
              }),
            ],
          });
  };
}
var F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    (c(),
      t(),
      f(),
      N(),
      (F = `framer_auth_session`),
      (I = [`112233`, `uxcases`, `Smile`]),
      (L = {
        title: `Private Content`,
        subtitle: `Enter passcode to continue`,
        errorMessage: `Incorrect passcode. Please try again.`,
        buttonText: `Unlock`,
        returnButtonText: `Return to Projects`,
      }),
      (R = `https://oksanarusinova.framer.website/portfolio`),
      (z = {
        colors: {
          background: `#F8FBFF`,
          text: `#3d3d3d`,
          primary: `#1B3A64`,
          secondaryText: `#605D64`,
          buttonText: `#FFFFFF`,
          error: `#D8512A`,
          inputBorder: `#CCCCCC`,
          inputBorderFocus: `#000000`,
          inputBorderError: `#D8512A`,
          buttonBackground: `#438FFA`,
          buttonHover: `#1B3A64`,
          linkHover: `#333333`,
          buttonTextHover: `#FFFFFF`,
        },
        fonts: {
          heading: `Space Grotesk, sans-serif`,
          body: `Inter, sans-serif`,
          button: `Space Grotesk, sans-serif`,
        },
        fontSizes: {
          title: `clamp(1.25rem, 1.586vw + 1.151rem, 2rem)`,
          paragraph: `18px`,
          link: `14px`,
          input: `16px`,
          button: `16px`,
          small: `14px`,
        },
        fontWeights: { normal: `500`, medium: `600`, bold: `800` },
        spacing: {
          xs: `4px`,
          sm: `8px`,
          md: `12px`,
          lg: `24px`,
          xl: `32px`,
          xxl: `48px`,
          xxxl: `56px`,
        },
        borderRadius: { small: `25px` },
        container: { maxWidth: `400px` },
      }),
      (B = {
        container: {
          display: `flex`,
          flexDirection: `column`,
          alignItems: `center`,
          justifyContent: `center`,
          minHeight: `100vh`,
          backgroundColor: z.colors.background,
          fontFamily: z.fonts.body,
          color: z.colors.text,
          padding: z.spacing.md,
        },
        header: { marginBottom: z.spacing.lg, textAlign: `center` },
        title: {
          fontSize: z.fontSizes.title,
          fontWeight: z.fontWeights.bold,
          fontFamily: z.fonts.heading,
          lineHeight: `125%`,
          marginBottom: z.spacing.xs,
        },
        subtitle: {
          fontFamily: z.fonts.body,
          fontWeight: z.fontWeights.normal,
          fontSize: z.fontSizes.paragraph,
          lineHeight: `150%`,
          margin: `0px`,
          color: z.colors.secondaryText,
        },
        link: {
          fontFamily: z.fonts.body,
          fontWeight: z.fontWeights.medium,
          fontSize: z.fontSizes.link,
          lineHeight: `150%`,
          margin: `0px`,
          color: z.colors.secondaryText,
        },
        form: { width: `100%`, maxWidth: z.container.maxWidth },
        inputContainer: { position: `relative` },
        input: {
          width: `100%`,
          fontFamily: z.fonts.body,
          fontSize: z.fontSizes.paragraph,
          fontWeight: z.fontWeights.normal,
          paddingTop: z.spacing.md,
          paddingBottom: z.spacing.md,
          paddingLeft: z.spacing.md,
          paddingRight: z.spacing.xxxl,
          fontSize: z.fontSizes.input,
          border: `1px solid ${z.colors.inputBorder}`,
          borderRadius: z.borderRadius.small,
          outline: `none`,
          transition: `border-color 0.3s`,
          WebkitAppearance: `none`,
          MozAppearance: `none`,
          appearance: `none`,
        },
        inputError: { borderColor: z.colors.inputBorderError },
        showPasswordButton: {
          position: `absolute`,
          right: z.spacing.md,
          top: `50%`,
          transform: `translateY(-50%)`,
          background: `none`,
          border: `none`,
          cursor: `pointer`,
          padding: `0`,
        },
        button: {
          width: `100%`,
          padding: z.spacing.md,
          marginTop: z.spacing.lg,
          fontFamily: z.fonts.button,
          fontSize: z.fontSizes.button,
          fontWeight: z.fontWeights.medium,
          color: z.colors.buttonText,
          backgroundColor: z.colors.buttonBackground,
          border: `none`,
          borderRadius: z.borderRadius.small,
          cursor: `pointer`,
          transition: `background-color 0.3s`,
          display: `flex`,
          alignItems: `center`,
          justifyContent: `center`,
        },
        buttonHovered: { backgroundColor: z.colors.buttonHover, color: z.colors.buttonTextHover },
        error: { color: z.colors.error, marginTop: z.spacing.md, fontSize: z.fontSizes.small },
        returnLink: {
          marginTop: z.spacing.xxl,
          color: z.colors.text,
          textDecoration: `none`,
          fontSize: z.fontSizes.small,
          display: `flex`,
          alignItems: `center`,
        },
        returnLinkHovered: { color: z.colors.linkHover },
      }),
      p(P, {}));
  }))();
}
export { P as n, V as t };
//# sourceMappingURL=Auth.BAhCwmzy.mjs.map
