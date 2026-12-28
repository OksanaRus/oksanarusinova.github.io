import { t as e } from "./rolldown-runtime.CsN_8e7u.mjs";
import {
  I as t,
  L as n,
  O as r,
  S as i,
  _ as a,
  b as o,
  j as s,
  o as c,
  s as l,
  w as u,
  y as d,
} from "./react.8GfpvW2z.mjs";
import { L as f, i as p, rt as m, vt as h, y as g } from "./framer.CgeXDXIF.mjs";
import { B as _, C as v, t as y } from "./motion.DPgTyaSM.mjs";
var b, x;
function S() {
  return (S = e(() => {
    (f(),
      (b = {
        position: `relative`,
        width: `100%`,
        height: `100%`,
        display: `flex`,
        justifyContent: `center`,
        alignItems: `center`,
      }),
      { ...b },
      (x = {
        onClick: { type: p.EventHandler },
        onMouseEnter: { type: p.EventHandler },
        onMouseLeave: { type: p.EventHandler },
      }),
      p.Number,
      p.Boolean,
      p.String,
      p.Enum);
  }))();
}
function ee(e, t) {
  return C(!0, e, t);
}
function te(e, t) {
  return C(!1, e, t);
}
function C(e, t, n = !0) {
  let r = m();
  d(() => {
    n && r === e && t();
  }, [r]);
}
function w() {
  return (w = e(() => {
    (f(), u());
  }))();
}
function T() {
  return (T = e(() => {
    u();
  }))();
}
function E() {
  return (E = e(() => {
    f();
  }))();
}
function D() {
  return (D = e(() => {
    f();
  }))();
}
function O() {
  return (O = e(() => {
    u();
  }))();
}
function k() {
  return (k = e(() => {
    f();
  }))();
}
var A, j;
function M() {
  return (M = e(() => {
    (t(),
      u(),
      (A = () => {
        if (n !== void 0) {
          let e = n.userAgent.toLowerCase();
          return (
            (e.indexOf(`safari`) > -1 ||
              e.indexOf(`framermobile`) > -1 ||
              e.indexOf(`framerx`) > -1) &&
            e.indexOf(`chrome`) < 0
          );
        }
        return !1;
      }),
      (j = () => s(() => A(), [])));
  }))();
}
function N() {
  return (N = e(() => {
    (u(), D());
  }))();
}
function P() {
  return (P = e(() => {
    (u(), f(), D(), T());
  }))();
}
function F() {
  return (F = e(() => {
    (f(), u(), S());
  }))();
}
function ne() {
  return s(() => h.current(), []);
}
function re() {
  return s(() => h.current() === h.canvas, []);
}
function I() {
  return (I = e(() => {
    (u(), f());
  }))();
}
function L() {
  return (L = e(() => {
    u();
  }))();
}
function ie(e) {
  let {
    borderRadius: t,
    isMixedBorderRadius: n,
    topLeftRadius: r,
    topRightRadius: i,
    bottomRightRadius: a,
    bottomLeftRadius: o,
  } = e;
  return s(() => (n ? `${r}px ${i}px ${a}px ${o}px` : `${t}px`), [t, n, r, i, a, o]);
}
var R;
function z() {
  return (z = e(() => {
    (u(),
      f(),
      (R = {
        borderRadius: {
          title: `Radius`,
          type: p.FusedNumber,
          toggleKey: `isMixedBorderRadius`,
          toggleTitles: [`Radius`, `Radius per corner`],
          valueKeys: [`topLeftRadius`, `topRightRadius`, `bottomRightRadius`, `bottomLeftRadius`],
          valueLabels: [`TL`, `TR`, `BR`, `BL`],
          min: 0,
        },
      }),
      p.FusedNumber);
  }))();
}
function B() {
  return (B = e(() => {
    (S(), w(), T(), E(), D(), O(), k(), M(), N(), P(), F(), I(), L(), z());
  }))();
}
function V(e) {
  let {
    width: t,
    height: n,
    topLeft: r,
    topRight: i,
    bottomRight: a,
    bottomLeft: o,
    id: s,
    children: c,
    ...l
  } = e;
  return l;
}
function H(e) {
  let t = V(e);
  return /*#__PURE__*/ c(J, { ...t });
}
function ae(e) {
  let t = m(),
    n = o(!1),
    i = o(!1),
    a = r((t) => {
      if (!e.current) return;
      let n = (t === 1 ? 0.999 : t) * e.current.duration,
        r = Math.abs(e.current.currentTime - n) < 0.1;
      e.current.duration > 0 && !r && (e.current.currentTime = n);
    }, []);
  return {
    play: r(() => {
      let r = e.current;
      r &&
        ((r.preload = `auto`),
        !(
          r.currentTime > 0 &&
          r.onplaying &&
          !r.paused &&
          !r.ended &&
          r.readyState >= r.HAVE_CURRENT_DATA
        ) &&
          r &&
          !n.current &&
          t &&
          ((n.current = !0),
          (i.current = !0),
          r
            .play()
            .catch((e) => {})
            .finally(() => (n.current = !1))));
    }, []),
    pause: r(() => {
      e.current && !n.current && (e.current.pause(), (i.current = !1));
    }, []),
    setProgress: a,
    isPlaying: i,
  };
}
function oe({ playingProp: e, muted: t, loop: n, playsinline: r, controls: i }) {
  let [o] = a(() => e),
    [s, c] = a(!1);
  return (
    e !== o && !s && c(!0),
    o && t && n && r && !i && !s ? `on-viewport` : o ? `on-mount` : `no-autoplay`
  );
}
function U(e) {
  return e.charAt(0).toUpperCase() + e.slice(1);
}
function W(e) {
  return (e.match(/[A-Z]{2,}|[A-Z][a-z]+|[a-z]+|[A-Z]|\d+/gu) || []).map(U).join(` `);
}
var G, K, q, J, Y;
function X() {
  return (X = e(() => {
    (l(),
      f(),
      y(),
      B(),
      u(),
      (function (e) {
        ((e.Fill = `fill`),
          (e.Contain = `contain`),
          (e.Cover = `cover`),
          (e.None = `none`),
          (e.ScaleDown = `scale-down`));
      })((G ||= {})),
      (function (e) {
        ((e.Video = `Upload`), (e.Url = `URL`));
      })((K ||= {})),
      (q = `https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4`),
      (J = /*#__PURE__*/ i(function (e) {
        let {
            srcType: t = `URL`,
            srcUrl: n,
            srcFile: r = ``,
            posterEnabled: i = !1,
            controls: a = !1,
            playing: l = !0,
            loop: u = !0,
            muted: f = !0,
            playsinline: p = !0,
            restartOnEnter: m = !1,
            objectFit: g = `cover`,
            backgroundColor: y = `rgba(0,0,0,0)`,
            radius: b = 0,
            volume: x = 25,
            startTime: S = 0,
            poster: C,
            playing: w,
            progress: T,
            onSeeked: E,
            onPause: D,
            onPlay: O,
            onEnd: k,
            onClick: A,
            onMouseEnter: M,
            onMouseLeave: N,
            onMouseDown: P,
            onMouseUp: F,
          } = e,
          I = o(),
          L = j(),
          R = o(null),
          z = o(null),
          B = re(),
          V = ne(),
          H = B || V === h.export,
          U = ie(e),
          W = H
            ? `no-autoplay`
            : oe({ playingProp: w, muted: f, loop: u, playsinline: p, controls: a }),
          G = H ? !0 : _(I),
          K = !H && _(I, { margin: `10%`, once: !0 }),
          J = S === 100 ? 99.9 : S,
          { play: Y, pause: X, setProgress: Z, isPlaying: Q } = ae(I);
        (d(() => {
          H || (W !== `on-viewport` && (w ? Y() : X()));
        }, [W, w]),
          d(() => {
            H || (G && w && W !== `no-autoplay` && Y(), W === `on-viewport` && X());
          }, [W, G, w]),
          d(() => {
            !B || C || i || J || !I.current || (I.current.currentTime = 0.01);
          }, [i, C, J]));
        let $ = o(!1);
        (d(() => {
          if (!$.current) {
            $.current = !0;
            return;
          }
          let e = v(T) ? T.get() : (T ?? 0) * 0.01;
          Z((e ?? 0) || (J ?? 0) / 100);
        }, [J, r, n, T]),
          d(() => {
            if (v(T)) return T.on(`change`, (e) => Z(e));
          }, [T]),
          ee(() => {
            R.current !== null && I.current && ((!z && u) || !R.current) && Y();
          }),
          te(() => {
            I.current && ((z.current = I.current.ended), (R.current = I.current.paused), X());
          }));
        let se = s(() => {
          if (t === `URL`) return n + ``;
          if (t === `Upload`) return r + ``;
        }, [t, r, n, J]);
        return (
          d(() => {
            L && I.current && W === `on-mount` && setTimeout(() => Y(), 50);
          }, []),
          d(() => {
            I.current && !f && (I.current.volume = (x ?? 0) / 100);
          }, [x]),
          /*#__PURE__*/ c(`video`, {
            onClick: A,
            onMouseEnter: M,
            onMouseLeave: N,
            onMouseDown: P,
            onMouseUp: F,
            src: se,
            loop: u,
            ref: I,
            onSeeked: (e) => E?.(e),
            onPause: (e) => D?.(e),
            onPlay: (e) => O?.(e),
            onEnded: (e) => k?.(e),
            autoPlay: Q.current || W === `on-mount` || (w && W === `on-viewport` && G),
            preload: Q.current
              ? `auto`
              : H && !C
                ? `metadata`
                : W !== `on-mount` && !K
                  ? `none`
                  : `metadata`,
            poster:
              i && !r && n === q
                ? `https://framerusercontent.com/images/5ILRvlYXf72kHSVHqpa3snGzjU.jpg`
                : i && C
                  ? C
                  : void 0,
            onLoadedData: () => {
              let e = I.current;
              e &&
                (e.currentTime < 0.3 && J > 0 && Z((J ?? 0) * 0.01),
                (Q.current || W === `on-mount` || (w && W === `on-viewport` && G)) && Y());
            },
            controls: a,
            muted: H ? !0 : f,
            playsInline: p,
            style: {
              cursor: A ? `pointer` : `auto`,
              width: `100%`,
              height: `100%`,
              borderRadius: U,
              display: `block`,
              objectFit: g,
              backgroundColor: y,
              objectPosition: `50% 50%`,
            },
          })
        );
      })),
      (H.displayName = `Video`),
      (Y = [`cover`, `fill`, `contain`, `scale-down`, `none`]),
      g(H, {
        srcType: {
          type: p.Enum,
          displaySegmentedControl: !0,
          title: `Source`,
          options: [`URL`, `Upload`],
        },
        srcUrl: {
          type: p.String,
          title: `URL`,
          defaultValue: `https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4`,
          hidden(e) {
            return e.srcType === `Upload`;
          },
        },
        srcFile: {
          type: p.File,
          title: `File`,
          allowedFileTypes: [`mp4`, `webm`],
          hidden(e) {
            return e.srcType === `URL`;
          },
        },
        playing: { type: p.Boolean, title: `Playing`, enabledTitle: `Yes`, disabledTitle: `No` },
        ...R,
        posterEnabled: {
          type: p.Boolean,
          title: `Poster`,
          enabledTitle: `Yes`,
          disabledTitle: `No`,
        },
        poster: {
          type: p.Image,
          title: `Image`,
          hidden: ({ posterEnabled: e }) => !e,
          description: `We recommend adding a poster. [Learn more](https://www.framer.com/help/articles/how-are-videos-optimized-in-framer/).`,
        },
        backgroundColor: { type: p.Color, title: `Background`, defaultValue: `rgba(0,0,0,0)` },
        startTime: { title: `Start Time`, type: p.Number, min: 0, max: 100, step: 0.1, unit: `%` },
        loop: { type: p.Boolean, title: `Loop`, enabledTitle: `Yes`, disabledTitle: `No` },
        objectFit: { type: p.Enum, title: `Fit`, options: Y, optionTitles: Y.map(W) },
        controls: {
          type: p.Boolean,
          title: `Controls`,
          enabledTitle: `Show`,
          disabledTitle: `Hide`,
          defaultValue: !1,
        },
        muted: { type: p.Boolean, title: `Muted`, enabledTitle: `Yes`, disabledTitle: `No` },
        volume: {
          type: p.Number,
          max: 100,
          min: 0,
          unit: `%`,
          hidden: ({ muted: e }) => e,
          defaultValue: 25,
        },
        onEnd: { type: p.EventHandler },
        onSeeked: { type: p.EventHandler },
        onPause: { type: p.EventHandler },
        onPlay: { type: p.EventHandler },
        ...x,
      }));
  }))();
}
export { X as n, H as t };
//# sourceMappingURL=Video.Ce8zbiv9.mjs.map
