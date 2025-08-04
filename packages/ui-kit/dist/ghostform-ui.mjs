import Os, { createContext as Ft, useRef as de, useContext as H, useId as Bo, useEffect as vn, useCallback as ks, useLayoutEffect as Io, useMemo as Ae, useInsertionEffect as No, forwardRef as Uo, Fragment as Fs, createElement as $o, Component as Wo } from "react";
var tn = { exports: {} }, Ut = {};
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var mi;
function Ko() {
  if (mi) return Ut;
  mi = 1;
  var t = Os, e = Symbol.for("react.element"), n = Symbol.for("react.fragment"), i = Object.prototype.hasOwnProperty, s = t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, o = { key: !0, ref: !0, __self: !0, __source: !0 };
  function r(a, l, u) {
    var c, h = {}, d = null, p = null;
    u !== void 0 && (d = "" + u), l.key !== void 0 && (d = "" + l.key), l.ref !== void 0 && (p = l.ref);
    for (c in l) i.call(l, c) && !o.hasOwnProperty(c) && (h[c] = l[c]);
    if (a && a.defaultProps) for (c in l = a.defaultProps, l) h[c] === void 0 && (h[c] = l[c]);
    return { $$typeof: e, type: a, key: d, ref: p, props: h, _owner: s.current };
  }
  return Ut.Fragment = n, Ut.jsx = r, Ut.jsxs = r, Ut;
}
var $t = {};
/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var gi;
function Go() {
  return gi || (gi = 1, process.env.NODE_ENV !== "production" && function() {
    var t = Os, e = Symbol.for("react.element"), n = Symbol.for("react.portal"), i = Symbol.for("react.fragment"), s = Symbol.for("react.strict_mode"), o = Symbol.for("react.profiler"), r = Symbol.for("react.provider"), a = Symbol.for("react.context"), l = Symbol.for("react.forward_ref"), u = Symbol.for("react.suspense"), c = Symbol.for("react.suspense_list"), h = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), p = Symbol.for("react.offscreen"), g = Symbol.iterator, y = "@@iterator";
    function b(f) {
      if (f === null || typeof f != "object")
        return null;
      var m = g && f[g] || f[y];
      return typeof m == "function" ? m : null;
    }
    var v = t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
    function T(f) {
      {
        for (var m = arguments.length, x = new Array(m > 1 ? m - 1 : 0), A = 1; A < m; A++)
          x[A - 1] = arguments[A];
        P("error", f, x);
      }
    }
    function P(f, m, x) {
      {
        var A = v.ReactDebugCurrentFrame, D = A.getStackAddendum();
        D !== "" && (m += "%s", x = x.concat([D]));
        var L = x.map(function(R) {
          return String(R);
        });
        L.unshift("Warning: " + m), Function.prototype.apply.call(console[f], console, L);
      }
    }
    var C = !1, w = !1, M = !1, I = !1, V = !1, U;
    U = Symbol.for("react.module.reference");
    function Y(f) {
      return !!(typeof f == "string" || typeof f == "function" || f === i || f === o || V || f === s || f === u || f === c || I || f === p || C || w || M || typeof f == "object" && f !== null && (f.$$typeof === d || f.$$typeof === h || f.$$typeof === r || f.$$typeof === a || f.$$typeof === l || // This needs to include all possible module reference object
      // types supported by any Flight configuration anywhere since
      // we don't know which Flight build this will end up being used
      // with.
      f.$$typeof === U || f.getModuleId !== void 0));
    }
    function ut(f, m, x) {
      var A = f.displayName;
      if (A)
        return A;
      var D = m.displayName || m.name || "";
      return D !== "" ? x + "(" + D + ")" : x;
    }
    function It(f) {
      return f.displayName || "Context";
    }
    function nt(f) {
      if (f == null)
        return null;
      if (typeof f.tag == "number" && T("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), typeof f == "function")
        return f.displayName || f.name || null;
      if (typeof f == "string")
        return f;
      switch (f) {
        case i:
          return "Fragment";
        case n:
          return "Portal";
        case o:
          return "Profiler";
        case s:
          return "StrictMode";
        case u:
          return "Suspense";
        case c:
          return "SuspenseList";
      }
      if (typeof f == "object")
        switch (f.$$typeof) {
          case a:
            var m = f;
            return It(m) + ".Consumer";
          case r:
            var x = f;
            return It(x._context) + ".Provider";
          case l:
            return ut(f, f.render, "ForwardRef");
          case h:
            var A = f.displayName || null;
            return A !== null ? A : nt(f.type) || "Memo";
          case d: {
            var D = f, L = D._payload, R = D._init;
            try {
              return nt(R(L));
            } catch {
              return null;
            }
          }
        }
      return null;
    }
    var it = Object.assign, Pt = 0, Le, N, Z, St, wt, Zn, Jn;
    function Qn() {
    }
    Qn.__reactDisabledLog = !0;
    function co() {
      {
        if (Pt === 0) {
          Le = console.log, N = console.info, Z = console.warn, St = console.error, wt = console.group, Zn = console.groupCollapsed, Jn = console.groupEnd;
          var f = {
            configurable: !0,
            enumerable: !0,
            value: Qn,
            writable: !0
          };
          Object.defineProperties(console, {
            info: f,
            log: f,
            warn: f,
            error: f,
            group: f,
            groupCollapsed: f,
            groupEnd: f
          });
        }
        Pt++;
      }
    }
    function fo() {
      {
        if (Pt--, Pt === 0) {
          var f = {
            configurable: !0,
            enumerable: !0,
            writable: !0
          };
          Object.defineProperties(console, {
            log: it({}, f, {
              value: Le
            }),
            info: it({}, f, {
              value: N
            }),
            warn: it({}, f, {
              value: Z
            }),
            error: it({}, f, {
              value: St
            }),
            group: it({}, f, {
              value: wt
            }),
            groupCollapsed: it({}, f, {
              value: Zn
            }),
            groupEnd: it({}, f, {
              value: Jn
            })
          });
        }
        Pt < 0 && T("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
      }
    }
    var Oe = v.ReactCurrentDispatcher, ke;
    function oe(f, m, x) {
      {
        if (ke === void 0)
          try {
            throw Error();
          } catch (D) {
            var A = D.stack.trim().match(/\n( *(at )?)/);
            ke = A && A[1] || "";
          }
        return `
` + ke + f;
      }
    }
    var Fe = !1, ae;
    {
      var ho = typeof WeakMap == "function" ? WeakMap : Map;
      ae = new ho();
    }
    function ti(f, m) {
      if (!f || Fe)
        return "";
      {
        var x = ae.get(f);
        if (x !== void 0)
          return x;
      }
      var A;
      Fe = !0;
      var D = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      var L;
      L = Oe.current, Oe.current = null, co();
      try {
        if (m) {
          var R = function() {
            throw Error();
          };
          if (Object.defineProperty(R.prototype, "props", {
            set: function() {
              throw Error();
            }
          }), typeof Reflect == "object" && Reflect.construct) {
            try {
              Reflect.construct(R, []);
            } catch (z) {
              A = z;
            }
            Reflect.construct(f, [], R);
          } else {
            try {
              R.call();
            } catch (z) {
              A = z;
            }
            f.call(R.prototype);
          }
        } else {
          try {
            throw Error();
          } catch (z) {
            A = z;
          }
          f();
        }
      } catch (z) {
        if (z && A && typeof z.stack == "string") {
          for (var E = z.stack.split(`
`), G = A.stack.split(`
`), j = E.length - 1, B = G.length - 1; j >= 1 && B >= 0 && E[j] !== G[B]; )
            B--;
          for (; j >= 1 && B >= 0; j--, B--)
            if (E[j] !== G[B]) {
              if (j !== 1 || B !== 1)
                do
                  if (j--, B--, B < 0 || E[j] !== G[B]) {
                    var J = `
` + E[j].replace(" at new ", " at ");
                    return f.displayName && J.includes("<anonymous>") && (J = J.replace("<anonymous>", f.displayName)), typeof f == "function" && ae.set(f, J), J;
                  }
                while (j >= 1 && B >= 0);
              break;
            }
        }
      } finally {
        Fe = !1, Oe.current = L, fo(), Error.prepareStackTrace = D;
      }
      var Vt = f ? f.displayName || f.name : "", mt = Vt ? oe(Vt) : "";
      return typeof f == "function" && ae.set(f, mt), mt;
    }
    function po(f, m, x) {
      return ti(f, !1);
    }
    function mo(f) {
      var m = f.prototype;
      return !!(m && m.isReactComponent);
    }
    function le(f, m, x) {
      if (f == null)
        return "";
      if (typeof f == "function")
        return ti(f, mo(f));
      if (typeof f == "string")
        return oe(f);
      switch (f) {
        case u:
          return oe("Suspense");
        case c:
          return oe("SuspenseList");
      }
      if (typeof f == "object")
        switch (f.$$typeof) {
          case l:
            return po(f.render);
          case h:
            return le(f.type, m, x);
          case d: {
            var A = f, D = A._payload, L = A._init;
            try {
              return le(L(D), m, x);
            } catch {
            }
          }
        }
      return "";
    }
    var Nt = Object.prototype.hasOwnProperty, ei = {}, ni = v.ReactDebugCurrentFrame;
    function ue(f) {
      if (f) {
        var m = f._owner, x = le(f.type, f._source, m ? m.type : null);
        ni.setExtraStackFrame(x);
      } else
        ni.setExtraStackFrame(null);
    }
    function go(f, m, x, A, D) {
      {
        var L = Function.call.bind(Nt);
        for (var R in f)
          if (L(f, R)) {
            var E = void 0;
            try {
              if (typeof f[R] != "function") {
                var G = Error((A || "React class") + ": " + x + " type `" + R + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof f[R] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`.");
                throw G.name = "Invariant Violation", G;
              }
              E = f[R](m, R, A, x, null, "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED");
            } catch (j) {
              E = j;
            }
            E && !(E instanceof Error) && (ue(D), T("%s: type specification of %s `%s` is invalid; the type checker function must return `null` or an `Error` but returned a %s. You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument).", A || "React class", x, R, typeof E), ue(null)), E instanceof Error && !(E.message in ei) && (ei[E.message] = !0, ue(D), T("Failed %s type: %s", x, E.message), ue(null));
          }
      }
    }
    var yo = Array.isArray;
    function je(f) {
      return yo(f);
    }
    function vo(f) {
      {
        var m = typeof Symbol == "function" && Symbol.toStringTag, x = m && f[Symbol.toStringTag] || f.constructor.name || "Object";
        return x;
      }
    }
    function To(f) {
      try {
        return ii(f), !1;
      } catch {
        return !0;
      }
    }
    function ii(f) {
      return "" + f;
    }
    function si(f) {
      if (To(f))
        return T("The provided key is an unsupported type %s. This value must be coerced to a string before before using it here.", vo(f)), ii(f);
    }
    var ri = v.ReactCurrentOwner, xo = {
      key: !0,
      ref: !0,
      __self: !0,
      __source: !0
    }, oi, ai;
    function bo(f) {
      if (Nt.call(f, "ref")) {
        var m = Object.getOwnPropertyDescriptor(f, "ref").get;
        if (m && m.isReactWarning)
          return !1;
      }
      return f.ref !== void 0;
    }
    function Po(f) {
      if (Nt.call(f, "key")) {
        var m = Object.getOwnPropertyDescriptor(f, "key").get;
        if (m && m.isReactWarning)
          return !1;
      }
      return f.key !== void 0;
    }
    function So(f, m) {
      typeof f.ref == "string" && ri.current;
    }
    function wo(f, m) {
      {
        var x = function() {
          oi || (oi = !0, T("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", m));
        };
        x.isReactWarning = !0, Object.defineProperty(f, "key", {
          get: x,
          configurable: !0
        });
      }
    }
    function Ao(f, m) {
      {
        var x = function() {
          ai || (ai = !0, T("%s: `ref` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", m));
        };
        x.isReactWarning = !0, Object.defineProperty(f, "ref", {
          get: x,
          configurable: !0
        });
      }
    }
    var Vo = function(f, m, x, A, D, L, R) {
      var E = {
        // This tag allows us to uniquely identify this as a React Element
        $$typeof: e,
        // Built-in properties that belong on the element
        type: f,
        key: m,
        ref: x,
        props: R,
        // Record the component responsible for creating this element.
        _owner: L
      };
      return E._store = {}, Object.defineProperty(E._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: !1
      }), Object.defineProperty(E, "_self", {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: A
      }), Object.defineProperty(E, "_source", {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: D
      }), Object.freeze && (Object.freeze(E.props), Object.freeze(E)), E;
    };
    function Eo(f, m, x, A, D) {
      {
        var L, R = {}, E = null, G = null;
        x !== void 0 && (si(x), E = "" + x), Po(m) && (si(m.key), E = "" + m.key), bo(m) && (G = m.ref, So(m, D));
        for (L in m)
          Nt.call(m, L) && !xo.hasOwnProperty(L) && (R[L] = m[L]);
        if (f && f.defaultProps) {
          var j = f.defaultProps;
          for (L in j)
            R[L] === void 0 && (R[L] = j[L]);
        }
        if (E || G) {
          var B = typeof f == "function" ? f.displayName || f.name || "Unknown" : f;
          E && wo(R, B), G && Ao(R, B);
        }
        return Vo(f, E, G, D, A, ri.current, R);
      }
    }
    var _e = v.ReactCurrentOwner, li = v.ReactDebugCurrentFrame;
    function At(f) {
      if (f) {
        var m = f._owner, x = le(f.type, f._source, m ? m.type : null);
        li.setExtraStackFrame(x);
      } else
        li.setExtraStackFrame(null);
    }
    var Be;
    Be = !1;
    function Ie(f) {
      return typeof f == "object" && f !== null && f.$$typeof === e;
    }
    function ui() {
      {
        if (_e.current) {
          var f = nt(_e.current.type);
          if (f)
            return `

Check the render method of \`` + f + "`.";
        }
        return "";
      }
    }
    function Ro(f) {
      return "";
    }
    var ci = {};
    function Co(f) {
      {
        var m = ui();
        if (!m) {
          var x = typeof f == "string" ? f : f.displayName || f.name;
          x && (m = `

Check the top-level render call using <` + x + ">.");
        }
        return m;
      }
    }
    function fi(f, m) {
      {
        if (!f._store || f._store.validated || f.key != null)
          return;
        f._store.validated = !0;
        var x = Co(m);
        if (ci[x])
          return;
        ci[x] = !0;
        var A = "";
        f && f._owner && f._owner !== _e.current && (A = " It was passed a child from " + nt(f._owner.type) + "."), At(f), T('Each child in a list should have a unique "key" prop.%s%s See https://reactjs.org/link/warning-keys for more information.', x, A), At(null);
      }
    }
    function hi(f, m) {
      {
        if (typeof f != "object")
          return;
        if (je(f))
          for (var x = 0; x < f.length; x++) {
            var A = f[x];
            Ie(A) && fi(A, m);
          }
        else if (Ie(f))
          f._store && (f._store.validated = !0);
        else if (f) {
          var D = b(f);
          if (typeof D == "function" && D !== f.entries)
            for (var L = D.call(f), R; !(R = L.next()).done; )
              Ie(R.value) && fi(R.value, m);
        }
      }
    }
    function Do(f) {
      {
        var m = f.type;
        if (m == null || typeof m == "string")
          return;
        var x;
        if (typeof m == "function")
          x = m.propTypes;
        else if (typeof m == "object" && (m.$$typeof === l || // Note: Memo only checks outer props here.
        // Inner props are checked in the reconciler.
        m.$$typeof === h))
          x = m.propTypes;
        else
          return;
        if (x) {
          var A = nt(m);
          go(x, f.props, "prop", A, f);
        } else if (m.PropTypes !== void 0 && !Be) {
          Be = !0;
          var D = nt(m);
          T("Component %s declared `PropTypes` instead of `propTypes`. Did you misspell the property assignment?", D || "Unknown");
        }
        typeof m.getDefaultProps == "function" && !m.getDefaultProps.isReactClassApproved && T("getDefaultProps is only used on classic React.createClass definitions. Use a static property named `defaultProps` instead.");
      }
    }
    function Mo(f) {
      {
        for (var m = Object.keys(f.props), x = 0; x < m.length; x++) {
          var A = m[x];
          if (A !== "children" && A !== "key") {
            At(f), T("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key` and `children` props.", A), At(null);
            break;
          }
        }
        f.ref !== null && (At(f), T("Invalid attribute `ref` supplied to `React.Fragment`."), At(null));
      }
    }
    var di = {};
    function pi(f, m, x, A, D, L) {
      {
        var R = Y(f);
        if (!R) {
          var E = "";
          (f === void 0 || typeof f == "object" && f !== null && Object.keys(f).length === 0) && (E += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports.");
          var G = Ro();
          G ? E += G : E += ui();
          var j;
          f === null ? j = "null" : je(f) ? j = "array" : f !== void 0 && f.$$typeof === e ? (j = "<" + (nt(f.type) || "Unknown") + " />", E = " Did you accidentally export a JSX literal instead of a component?") : j = typeof f, T("React.jsx: type is invalid -- expected a string (for built-in components) or a class/function (for composite components) but got: %s.%s", j, E);
        }
        var B = Eo(f, m, x, D, L);
        if (B == null)
          return B;
        if (R) {
          var J = m.children;
          if (J !== void 0)
            if (A)
              if (je(J)) {
                for (var Vt = 0; Vt < J.length; Vt++)
                  hi(J[Vt], f);
                Object.freeze && Object.freeze(J);
              } else
                T("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
            else
              hi(J, f);
        }
        if (Nt.call(m, "key")) {
          var mt = nt(f), z = Object.keys(m).filter(function(_o) {
            return _o !== "key";
          }), Ne = z.length > 0 ? "{key: someKey, " + z.join(": ..., ") + ": ...}" : "{key: someKey}";
          if (!di[mt + Ne]) {
            var jo = z.length > 0 ? "{" + z.join(": ..., ") + ": ...}" : "{}";
            T(`A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`, Ne, mt, jo, mt), di[mt + Ne] = !0;
          }
        }
        return f === i ? Mo(B) : Do(B), B;
      }
    }
    function Lo(f, m, x) {
      return pi(f, m, x, !0);
    }
    function Oo(f, m, x) {
      return pi(f, m, x, !1);
    }
    var ko = Oo, Fo = Lo;
    $t.Fragment = i, $t.jsx = ko, $t.jsxs = Fo;
  }()), $t;
}
process.env.NODE_ENV === "production" ? tn.exports = Ko() : tn.exports = Go();
var ye = tn.exports;
const js = Ft({});
function Yo(t) {
  const e = de(null);
  return e.current === null && (e.current = t()), e.current;
}
const Tn = Ft(null), _s = Ft({
  transformPagePoint: (t) => t,
  isStatic: !1,
  reducedMotion: "never"
});
function zo(t = !0) {
  const e = H(Tn);
  if (e === null)
    return [!0, null];
  const { isPresent: n, onExitComplete: i, register: s } = e, o = Bo();
  vn(() => {
    t && s(o);
  }, [t]);
  const r = ks(() => t && i && i(o), [o, i, t]);
  return !n && i ? [!1, r] : [!0];
}
const xn = typeof window < "u", Ho = xn ? Io : vn, X = /* @__NO_SIDE_EFFECTS__ */ (t) => t;
let jt = X, ft = X;
process.env.NODE_ENV !== "production" && (jt = (t, e) => {
  !t && typeof console < "u" && console.warn(e);
}, ft = (t, e) => {
  if (!t)
    throw new Error(e);
});
// @__NO_SIDE_EFFECTS__
function bn(t) {
  let e;
  return () => (e === void 0 && (e = t()), e);
}
const Lt = /* @__NO_SIDE_EFFECTS__ */ (t, e, n) => {
  const i = e - t;
  return i === 0 ? 1 : (n - t) / i;
}, st = /* @__NO_SIDE_EFFECTS__ */ (t) => t * 1e3, at = /* @__NO_SIDE_EFFECTS__ */ (t) => t / 1e3, Xo = {
  useManualTiming: !1
};
function qo(t) {
  let e = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set(), i = !1, s = !1;
  const o = /* @__PURE__ */ new WeakSet();
  let r = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  };
  function a(u) {
    o.has(u) && (l.schedule(u), t()), u(r);
  }
  const l = {
    /**
     * Schedule a process to run on the next frame.
     */
    schedule: (u, c = !1, h = !1) => {
      const p = h && i ? e : n;
      return c && o.add(u), p.has(u) || p.add(u), u;
    },
    /**
     * Cancel the provided callback from running on the next frame.
     */
    cancel: (u) => {
      n.delete(u), o.delete(u);
    },
    /**
     * Execute all schedule callbacks.
     */
    process: (u) => {
      if (r = u, i) {
        s = !0;
        return;
      }
      i = !0, [e, n] = [n, e], e.forEach(a), e.clear(), i = !1, s && (s = !1, l.process(u));
    }
  };
  return l;
}
const ce = [
  "read",
  // Read
  "resolveKeyframes",
  // Write/Read/Write/Read
  "update",
  // Compute
  "preRender",
  // Compute
  "render",
  // Write
  "postRender"
  // Compute
], Zo = 40;
function Bs(t, e) {
  let n = !1, i = !0;
  const s = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  }, o = () => n = !0, r = ce.reduce((v, T) => (v[T] = qo(o), v), {}), { read: a, resolveKeyframes: l, update: u, preRender: c, render: h, postRender: d } = r, p = () => {
    const v = performance.now();
    n = !1, s.delta = i ? 1e3 / 60 : Math.max(Math.min(v - s.timestamp, Zo), 1), s.timestamp = v, s.isProcessing = !0, a.process(s), l.process(s), u.process(s), c.process(s), h.process(s), d.process(s), s.isProcessing = !1, n && e && (i = !1, t(p));
  }, g = () => {
    n = !0, i = !0, s.isProcessing || t(p);
  };
  return { schedule: ce.reduce((v, T) => {
    const P = r[T];
    return v[T] = (C, w = !1, M = !1) => (n || g(), P.schedule(C, w, M)), v;
  }, {}), cancel: (v) => {
    for (let T = 0; T < ce.length; T++)
      r[ce[T]].cancel(v);
  }, state: s, steps: r };
}
const { schedule: O, cancel: ht, state: $, steps: Ue } = Bs(typeof requestAnimationFrame < "u" ? requestAnimationFrame : X, !0), Is = Ft({ strict: !1 }), yi = {
  animation: [
    "animate",
    "variants",
    "whileHover",
    "whileTap",
    "exit",
    "whileInView",
    "whileFocus",
    "whileDrag"
  ],
  exit: ["exit"],
  drag: ["drag", "dragControls"],
  focus: ["whileFocus"],
  hover: ["whileHover", "onHoverStart", "onHoverEnd"],
  tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
  pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
  inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
  layout: ["layout", "layoutId"]
}, Ot = {};
for (const t in yi)
  Ot[t] = {
    isEnabled: (e) => yi[t].some((n) => !!e[n])
  };
function Jo(t) {
  for (const e in t)
    Ot[e] = {
      ...Ot[e],
      ...t[e]
    };
}
const Qo = /* @__PURE__ */ new Set([
  "animate",
  "exit",
  "variants",
  "initial",
  "style",
  "values",
  "variants",
  "transition",
  "transformTemplate",
  "custom",
  "inherit",
  "onBeforeLayoutMeasure",
  "onAnimationStart",
  "onAnimationComplete",
  "onUpdate",
  "onDragStart",
  "onDrag",
  "onDragEnd",
  "onMeasureDragConstraints",
  "onDirectionLock",
  "onDragTransitionEnd",
  "_dragX",
  "_dragY",
  "onHoverStart",
  "onHoverEnd",
  "onViewportEnter",
  "onViewportLeave",
  "globalTapTarget",
  "ignoreStrict",
  "viewport"
]);
function ve(t) {
  return t.startsWith("while") || t.startsWith("drag") && t !== "draggable" || t.startsWith("layout") || t.startsWith("onTap") || t.startsWith("onPan") || t.startsWith("onLayout") || Qo.has(t);
}
let Ns = (t) => !ve(t);
function ta(t) {
  t && (Ns = (e) => e.startsWith("on") ? !ve(e) : t(e));
}
try {
  ta(require("@emotion/is-prop-valid").default);
} catch {
}
function ea(t, e, n) {
  const i = {};
  for (const s in t)
    s === "values" && typeof t.values == "object" || (Ns(s) || n === !0 && ve(s) || !e && !ve(s) || // If trying to use native HTML drag events, forward drag listeners
    t.draggable && s.startsWith("onDrag")) && (i[s] = t[s]);
  return i;
}
const vi = /* @__PURE__ */ new Set();
function Ve(t, e, n) {
  t || vi.has(e) || (console.warn(e), vi.add(e));
}
function na(t) {
  if (typeof Proxy > "u")
    return t;
  const e = /* @__PURE__ */ new Map(), n = (...i) => (process.env.NODE_ENV !== "production" && Ve(!1, "motion() is deprecated. Use motion.create() instead."), t(...i));
  return new Proxy(n, {
    /**
     * Called when `motion` is referenced with a prop: `motion.div`, `motion.input` etc.
     * The prop name is passed through as `key` and we can use that to generate a `motion`
     * DOM component with that name.
     */
    get: (i, s) => s === "create" ? t : (e.has(s) || e.set(s, t(s)), e.get(s))
  });
}
const Ee = Ft({});
function Zt(t) {
  return typeof t == "string" || Array.isArray(t);
}
function Re(t) {
  return t !== null && typeof t == "object" && typeof t.start == "function";
}
const Pn = [
  "animate",
  "whileInView",
  "whileFocus",
  "whileHover",
  "whileTap",
  "whileDrag",
  "exit"
], Sn = ["initial", ...Pn];
function Ce(t) {
  return Re(t.animate) || Sn.some((e) => Zt(t[e]));
}
function Us(t) {
  return !!(Ce(t) || t.variants);
}
function ia(t, e) {
  if (Ce(t)) {
    const { initial: n, animate: i } = t;
    return {
      initial: n === !1 || Zt(n) ? n : void 0,
      animate: Zt(i) ? i : void 0
    };
  }
  return t.inherit !== !1 ? e : {};
}
function sa(t) {
  const { initial: e, animate: n } = ia(t, H(Ee));
  return Ae(() => ({ initial: e, animate: n }), [Ti(e), Ti(n)]);
}
function Ti(t) {
  return Array.isArray(t) ? t.join(" ") : t;
}
const ra = Symbol.for("motionComponentSymbol");
function Et(t) {
  return t && typeof t == "object" && Object.prototype.hasOwnProperty.call(t, "current");
}
function oa(t, e, n) {
  return ks(
    (i) => {
      i && t.onMount && t.onMount(i), e && (i ? e.mount(i) : e.unmount()), n && (typeof n == "function" ? n(i) : Et(n) && (n.current = i));
    },
    /**
     * Only pass a new ref callback to React if we've received a visual element
     * factory. Otherwise we'll be mounting/remounting every time externalRef
     * or other dependencies change.
     */
    [e]
  );
}
const wn = (t) => t.replace(/([a-z])([A-Z])/gu, "$1-$2").toLowerCase(), aa = "framerAppearId", $s = "data-" + wn(aa), { schedule: An } = Bs(queueMicrotask, !1), Ws = Ft({});
function la(t, e, n, i, s) {
  var o, r;
  const { visualElement: a } = H(Ee), l = H(Is), u = H(Tn), c = H(_s).reducedMotion, h = de(null);
  i = i || l.renderer, !h.current && i && (h.current = i(t, {
    visualState: e,
    parent: a,
    props: n,
    presenceContext: u,
    blockInitialAnimation: u ? u.initial === !1 : !1,
    reducedMotionConfig: c
  }));
  const d = h.current, p = H(Ws);
  d && !d.projection && s && (d.type === "html" || d.type === "svg") && ua(h.current, n, s, p);
  const g = de(!1);
  No(() => {
    d && g.current && d.update(n, u);
  });
  const y = n[$s], b = de(!!y && !(!((o = window.MotionHandoffIsComplete) === null || o === void 0) && o.call(window, y)) && ((r = window.MotionHasOptimisedAnimation) === null || r === void 0 ? void 0 : r.call(window, y)));
  return Ho(() => {
    d && (g.current = !0, window.MotionIsMounted = !0, d.updateFeatures(), An.render(d.render), b.current && d.animationState && d.animationState.animateChanges());
  }), vn(() => {
    d && (!b.current && d.animationState && d.animationState.animateChanges(), b.current && (queueMicrotask(() => {
      var v;
      (v = window.MotionHandoffMarkAsComplete) === null || v === void 0 || v.call(window, y);
    }), b.current = !1));
  }), d;
}
function ua(t, e, n, i) {
  const { layoutId: s, layout: o, drag: r, dragConstraints: a, layoutScroll: l, layoutRoot: u } = e;
  t.projection = new n(t.latestValues, e["data-framer-portal-id"] ? void 0 : Ks(t.parent)), t.projection.setOptions({
    layoutId: s,
    layout: o,
    alwaysMeasureLayout: !!r || a && Et(a),
    visualElement: t,
    /**
     * TODO: Update options in an effect. This could be tricky as it'll be too late
     * to update by the time layout animations run.
     * We also need to fix this safeToRemove by linking it up to the one returned by usePresence,
     * ensuring it gets called if there's no potential layout animations.
     *
     */
    animationType: typeof o == "string" ? o : "both",
    initialPromotionConfig: i,
    layoutScroll: l,
    layoutRoot: u
  });
}
function Ks(t) {
  if (t)
    return t.options.allowProjection !== !1 ? t.projection : Ks(t.parent);
}
function ca({ preloadedFeatures: t, createVisualElement: e, useRender: n, useVisualState: i, Component: s }) {
  var o, r;
  t && Jo(t);
  function a(u, c) {
    let h;
    const d = {
      ...H(_s),
      ...u,
      layoutId: fa(u)
    }, { isStatic: p } = d, g = sa(u), y = i(u, p);
    if (!p && xn) {
      ha(d, t);
      const b = da(d);
      h = b.MeasureLayout, g.visualElement = la(s, y, d, e, b.ProjectionNode);
    }
    return ye.jsxs(Ee.Provider, { value: g, children: [h && g.visualElement ? ye.jsx(h, { visualElement: g.visualElement, ...d }) : null, n(s, u, oa(y, g.visualElement, c), y, p, g.visualElement)] });
  }
  a.displayName = `motion.${typeof s == "string" ? s : `create(${(r = (o = s.displayName) !== null && o !== void 0 ? o : s.name) !== null && r !== void 0 ? r : ""})`}`;
  const l = Uo(a);
  return l[ra] = s, l;
}
function fa({ layoutId: t }) {
  const e = H(js).id;
  return e && t !== void 0 ? e + "-" + t : t;
}
function ha(t, e) {
  const n = H(Is).strict;
  if (process.env.NODE_ENV !== "production" && e && n) {
    const i = "You have rendered a `motion` component within a `LazyMotion` component. This will break tree shaking. Import and render a `m` component instead.";
    t.ignoreStrict ? jt(!1, i) : ft(!1, i);
  }
}
function da(t) {
  const { drag: e, layout: n } = Ot;
  if (!e && !n)
    return {};
  const i = { ...e, ...n };
  return {
    MeasureLayout: e != null && e.isEnabled(t) || n != null && n.isEnabled(t) ? i.MeasureLayout : void 0,
    ProjectionNode: i.ProjectionNode
  };
}
const pa = [
  "animate",
  "circle",
  "defs",
  "desc",
  "ellipse",
  "g",
  "image",
  "line",
  "filter",
  "marker",
  "mask",
  "metadata",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "rect",
  "stop",
  "switch",
  "symbol",
  "svg",
  "text",
  "tspan",
  "use",
  "view"
];
function Vn(t) {
  return (
    /**
     * If it's not a string, it's a custom React component. Currently we only support
     * HTML custom React components.
     */
    typeof t != "string" || /**
     * If it contains a dash, the element is a custom HTML webcomponent.
     */
    t.includes("-") ? !1 : (
      /**
       * If it's in our list of lowercase SVG tags, it's an SVG component
       */
      !!(pa.indexOf(t) > -1 || /**
       * If it contains a capital letter, it's an SVG component
       */
      /[A-Z]/u.test(t))
    )
  );
}
function xi(t) {
  const e = [{}, {}];
  return t == null || t.values.forEach((n, i) => {
    e[0][i] = n.get(), e[1][i] = n.getVelocity();
  }), e;
}
function En(t, e, n, i) {
  if (typeof e == "function") {
    const [s, o] = xi(i);
    e = e(n !== void 0 ? n : t.custom, s, o);
  }
  if (typeof e == "string" && (e = t.variants && t.variants[e]), typeof e == "function") {
    const [s, o] = xi(i);
    e = e(n !== void 0 ? n : t.custom, s, o);
  }
  return e;
}
const en = (t) => Array.isArray(t), ma = (t) => !!(t && typeof t == "object" && t.mix && t.toValue), ga = (t) => en(t) ? t[t.length - 1] || 0 : t, K = (t) => !!(t && t.getVelocity);
function pe(t) {
  const e = K(t) ? t.get() : t;
  return ma(e) ? e.toValue() : e;
}
function ya({ scrapeMotionValuesFromProps: t, createRenderState: e, onUpdate: n }, i, s, o) {
  const r = {
    latestValues: va(i, s, o, t),
    renderState: e()
  };
  return n && (r.onMount = (a) => n({ props: i, current: a, ...r }), r.onUpdate = (a) => n(a)), r;
}
const Gs = (t) => (e, n) => {
  const i = H(Ee), s = H(Tn), o = () => ya(t, e, i, s);
  return n ? o() : Yo(o);
};
function va(t, e, n, i) {
  const s = {}, o = i(t, {});
  for (const d in o)
    s[d] = pe(o[d]);
  let { initial: r, animate: a } = t;
  const l = Ce(t), u = Us(t);
  e && u && !l && t.inherit !== !1 && (r === void 0 && (r = e.initial), a === void 0 && (a = e.animate));
  let c = n ? n.initial === !1 : !1;
  c = c || r === !1;
  const h = c ? a : r;
  if (h && typeof h != "boolean" && !Re(h)) {
    const d = Array.isArray(h) ? h : [h];
    for (let p = 0; p < d.length; p++) {
      const g = En(t, d[p]);
      if (g) {
        const { transitionEnd: y, transition: b, ...v } = g;
        for (const T in v) {
          let P = v[T];
          if (Array.isArray(P)) {
            const C = c ? P.length - 1 : 0;
            P = P[C];
          }
          P !== null && (s[T] = P);
        }
        for (const T in y)
          s[T] = y[T];
      }
    }
  }
  return s;
}
const _t = [
  "transformPerspective",
  "x",
  "y",
  "z",
  "translateX",
  "translateY",
  "translateZ",
  "scale",
  "scaleX",
  "scaleY",
  "rotate",
  "rotateX",
  "rotateY",
  "rotateZ",
  "skew",
  "skewX",
  "skewY"
], bt = new Set(_t), Ys = (t) => (e) => typeof e == "string" && e.startsWith(t), zs = /* @__PURE__ */ Ys("--"), Ta = /* @__PURE__ */ Ys("var(--"), Rn = (t) => Ta(t) ? xa.test(t.split("/*")[0].trim()) : !1, xa = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu, Hs = (t, e) => e && typeof t == "number" ? e.transform(t) : t, lt = (t, e, n) => n > e ? e : n < t ? t : n, Bt = {
  test: (t) => typeof t == "number",
  parse: parseFloat,
  transform: (t) => t
}, Jt = {
  ...Bt,
  transform: (t) => lt(0, 1, t)
}, fe = {
  ...Bt,
  default: 1
}, ne = (t) => ({
  test: (e) => typeof e == "string" && e.endsWith(t) && e.split(" ").length === 1,
  parse: parseFloat,
  transform: (e) => `${e}${t}`
}), ct = /* @__PURE__ */ ne("deg"), rt = /* @__PURE__ */ ne("%"), S = /* @__PURE__ */ ne("px"), ba = /* @__PURE__ */ ne("vh"), Pa = /* @__PURE__ */ ne("vw"), bi = {
  ...rt,
  parse: (t) => rt.parse(t) / 100,
  transform: (t) => rt.transform(t * 100)
}, Sa = {
  // Border props
  borderWidth: S,
  borderTopWidth: S,
  borderRightWidth: S,
  borderBottomWidth: S,
  borderLeftWidth: S,
  borderRadius: S,
  radius: S,
  borderTopLeftRadius: S,
  borderTopRightRadius: S,
  borderBottomRightRadius: S,
  borderBottomLeftRadius: S,
  // Positioning props
  width: S,
  maxWidth: S,
  height: S,
  maxHeight: S,
  top: S,
  right: S,
  bottom: S,
  left: S,
  // Spacing props
  padding: S,
  paddingTop: S,
  paddingRight: S,
  paddingBottom: S,
  paddingLeft: S,
  margin: S,
  marginTop: S,
  marginRight: S,
  marginBottom: S,
  marginLeft: S,
  // Misc
  backgroundPositionX: S,
  backgroundPositionY: S
}, wa = {
  rotate: ct,
  rotateX: ct,
  rotateY: ct,
  rotateZ: ct,
  scale: fe,
  scaleX: fe,
  scaleY: fe,
  scaleZ: fe,
  skew: ct,
  skewX: ct,
  skewY: ct,
  distance: S,
  translateX: S,
  translateY: S,
  translateZ: S,
  x: S,
  y: S,
  z: S,
  perspective: S,
  transformPerspective: S,
  opacity: Jt,
  originX: bi,
  originY: bi,
  originZ: S
}, Pi = {
  ...Bt,
  transform: Math.round
}, Cn = {
  ...Sa,
  ...wa,
  zIndex: Pi,
  size: S,
  // SVG
  fillOpacity: Jt,
  strokeOpacity: Jt,
  numOctaves: Pi
}, Aa = {
  x: "translateX",
  y: "translateY",
  z: "translateZ",
  transformPerspective: "perspective"
}, Va = _t.length;
function Ea(t, e, n) {
  let i = "", s = !0;
  for (let o = 0; o < Va; o++) {
    const r = _t[o], a = t[r];
    if (a === void 0)
      continue;
    let l = !0;
    if (typeof a == "number" ? l = a === (r.startsWith("scale") ? 1 : 0) : l = parseFloat(a) === 0, !l || n) {
      const u = Hs(a, Cn[r]);
      if (!l) {
        s = !1;
        const c = Aa[r] || r;
        i += `${c}(${u}) `;
      }
      n && (e[r] = u);
    }
  }
  return i = i.trim(), n ? i = n(e, s ? "" : i) : s && (i = "none"), i;
}
function Dn(t, e, n) {
  const { style: i, vars: s, transformOrigin: o } = t;
  let r = !1, a = !1;
  for (const l in e) {
    const u = e[l];
    if (bt.has(l)) {
      r = !0;
      continue;
    } else if (zs(l)) {
      s[l] = u;
      continue;
    } else {
      const c = Hs(u, Cn[l]);
      l.startsWith("origin") ? (a = !0, o[l] = c) : i[l] = c;
    }
  }
  if (e.transform || (r || n ? i.transform = Ea(e, t.transform, n) : i.transform && (i.transform = "none")), a) {
    const { originX: l = "50%", originY: u = "50%", originZ: c = 0 } = o;
    i.transformOrigin = `${l} ${u} ${c}`;
  }
}
const Ra = {
  offset: "stroke-dashoffset",
  array: "stroke-dasharray"
}, Ca = {
  offset: "strokeDashoffset",
  array: "strokeDasharray"
};
function Da(t, e, n = 1, i = 0, s = !0) {
  t.pathLength = 1;
  const o = s ? Ra : Ca;
  t[o.offset] = S.transform(-i);
  const r = S.transform(e), a = S.transform(n);
  t[o.array] = `${r} ${a}`;
}
function Si(t, e, n) {
  return typeof t == "string" ? t : S.transform(e + n * t);
}
function Ma(t, e, n) {
  const i = Si(e, t.x, t.width), s = Si(n, t.y, t.height);
  return `${i} ${s}`;
}
function Mn(t, {
  attrX: e,
  attrY: n,
  attrScale: i,
  originX: s,
  originY: o,
  pathLength: r,
  pathSpacing: a = 1,
  pathOffset: l = 0,
  // This is object creation, which we try to avoid per-frame.
  ...u
}, c, h) {
  if (Dn(t, u, h), c) {
    t.style.viewBox && (t.attrs.viewBox = t.style.viewBox);
    return;
  }
  t.attrs = t.style, t.style = {};
  const { attrs: d, style: p, dimensions: g } = t;
  d.transform && (g && (p.transform = d.transform), delete d.transform), g && (s !== void 0 || o !== void 0 || p.transform) && (p.transformOrigin = Ma(g, s !== void 0 ? s : 0.5, o !== void 0 ? o : 0.5)), e !== void 0 && (d.x = e), n !== void 0 && (d.y = n), i !== void 0 && (d.scale = i), r !== void 0 && Da(d, r, a, l, !1);
}
const Ln = () => ({
  style: {},
  transform: {},
  transformOrigin: {},
  vars: {}
}), Xs = () => ({
  ...Ln(),
  attrs: {}
}), On = (t) => typeof t == "string" && t.toLowerCase() === "svg";
function qs(t, { style: e, vars: n }, i, s) {
  Object.assign(t.style, e, s && s.getProjectionStyles(i));
  for (const o in n)
    t.style.setProperty(o, n[o]);
}
const Zs = /* @__PURE__ */ new Set([
  "baseFrequency",
  "diffuseConstant",
  "kernelMatrix",
  "kernelUnitLength",
  "keySplines",
  "keyTimes",
  "limitingConeAngle",
  "markerHeight",
  "markerWidth",
  "numOctaves",
  "targetX",
  "targetY",
  "surfaceScale",
  "specularConstant",
  "specularExponent",
  "stdDeviation",
  "tableValues",
  "viewBox",
  "gradientTransform",
  "pathLength",
  "startOffset",
  "textLength",
  "lengthAdjust"
]);
function Js(t, e, n, i) {
  qs(t, e, void 0, i);
  for (const s in e.attrs)
    t.setAttribute(Zs.has(s) ? s : wn(s), e.attrs[s]);
}
const Te = {};
function La(t) {
  Object.assign(Te, t);
}
function Qs(t, { layout: e, layoutId: n }) {
  return bt.has(t) || t.startsWith("origin") || (e || n !== void 0) && (!!Te[t] || t === "opacity");
}
function kn(t, e, n) {
  var i;
  const { style: s } = t, o = {};
  for (const r in s)
    (K(s[r]) || e.style && K(e.style[r]) || Qs(r, t) || ((i = n == null ? void 0 : n.getValue(r)) === null || i === void 0 ? void 0 : i.liveStyle) !== void 0) && (o[r] = s[r]);
  return o;
}
function tr(t, e, n) {
  const i = kn(t, e, n);
  for (const s in t)
    if (K(t[s]) || K(e[s])) {
      const o = _t.indexOf(s) !== -1 ? "attr" + s.charAt(0).toUpperCase() + s.substring(1) : s;
      i[o] = t[s];
    }
  return i;
}
function Oa(t, e) {
  try {
    e.dimensions = typeof t.getBBox == "function" ? t.getBBox() : t.getBoundingClientRect();
  } catch {
    e.dimensions = {
      x: 0,
      y: 0,
      width: 0,
      height: 0
    };
  }
}
const wi = ["x", "y", "width", "height", "cx", "cy", "r"], ka = {
  useVisualState: Gs({
    scrapeMotionValuesFromProps: tr,
    createRenderState: Xs,
    onUpdate: ({ props: t, prevProps: e, current: n, renderState: i, latestValues: s }) => {
      if (!n)
        return;
      let o = !!t.drag;
      if (!o) {
        for (const a in s)
          if (bt.has(a)) {
            o = !0;
            break;
          }
      }
      if (!o)
        return;
      let r = !e;
      if (e)
        for (let a = 0; a < wi.length; a++) {
          const l = wi[a];
          t[l] !== e[l] && (r = !0);
        }
      r && O.read(() => {
        Oa(n, i), O.render(() => {
          Mn(i, s, On(n.tagName), t.transformTemplate), Js(n, i);
        });
      });
    }
  })
}, Fa = {
  useVisualState: Gs({
    scrapeMotionValuesFromProps: kn,
    createRenderState: Ln
  })
};
function er(t, e, n) {
  for (const i in e)
    !K(e[i]) && !Qs(i, n) && (t[i] = e[i]);
}
function ja({ transformTemplate: t }, e) {
  return Ae(() => {
    const n = Ln();
    return Dn(n, e, t), Object.assign({}, n.vars, n.style);
  }, [e]);
}
function _a(t, e) {
  const n = t.style || {}, i = {};
  return er(i, n, t), Object.assign(i, ja(t, e)), i;
}
function Ba(t, e) {
  const n = {}, i = _a(t, e);
  return t.drag && t.dragListener !== !1 && (n.draggable = !1, i.userSelect = i.WebkitUserSelect = i.WebkitTouchCallout = "none", i.touchAction = t.drag === !0 ? "none" : `pan-${t.drag === "x" ? "y" : "x"}`), t.tabIndex === void 0 && (t.onTap || t.onTapStart || t.whileTap) && (n.tabIndex = 0), n.style = i, n;
}
function Ia(t, e, n, i) {
  const s = Ae(() => {
    const o = Xs();
    return Mn(o, e, On(i), t.transformTemplate), {
      ...o.attrs,
      style: { ...o.style }
    };
  }, [e]);
  if (t.style) {
    const o = {};
    er(o, t.style, t), s.style = { ...o, ...s.style };
  }
  return s;
}
function Na(t = !1) {
  return (n, i, s, { latestValues: o }, r) => {
    const l = (Vn(n) ? Ia : Ba)(i, o, r, n), u = ea(i, typeof n == "string", t), c = n !== Fs ? { ...u, ...l, ref: s } : {}, { children: h } = i, d = Ae(() => K(h) ? h.get() : h, [h]);
    return $o(n, {
      ...c,
      children: d
    });
  };
}
function Ua(t, e) {
  return function(i, { forwardMotionProps: s } = { forwardMotionProps: !1 }) {
    const r = {
      ...Vn(i) ? ka : Fa,
      preloadedFeatures: t,
      useRender: Na(s),
      createVisualElement: e,
      Component: i
    };
    return ca(r);
  };
}
function nr(t, e) {
  if (!Array.isArray(e))
    return !1;
  const n = e.length;
  if (n !== t.length)
    return !1;
  for (let i = 0; i < n; i++)
    if (e[i] !== t[i])
      return !1;
  return !0;
}
function De(t, e, n) {
  const i = t.getProps();
  return En(i, e, n !== void 0 ? n : i.custom, t);
}
const $a = /* @__PURE__ */ bn(() => window.ScrollTimeline !== void 0);
class Wa {
  constructor(e) {
    this.stop = () => this.runAll("stop"), this.animations = e.filter(Boolean);
  }
  get finished() {
    return Promise.all(this.animations.map((e) => "finished" in e ? e.finished : e));
  }
  /**
   * TODO: Filter out cancelled or stopped animations before returning
   */
  getAll(e) {
    return this.animations[0][e];
  }
  setAll(e, n) {
    for (let i = 0; i < this.animations.length; i++)
      this.animations[i][e] = n;
  }
  attachTimeline(e, n) {
    const i = this.animations.map((s) => {
      if ($a() && s.attachTimeline)
        return s.attachTimeline(e);
      if (typeof n == "function")
        return n(s);
    });
    return () => {
      i.forEach((s, o) => {
        s && s(), this.animations[o].stop();
      });
    };
  }
  get time() {
    return this.getAll("time");
  }
  set time(e) {
    this.setAll("time", e);
  }
  get speed() {
    return this.getAll("speed");
  }
  set speed(e) {
    this.setAll("speed", e);
  }
  get startTime() {
    return this.getAll("startTime");
  }
  get duration() {
    let e = 0;
    for (let n = 0; n < this.animations.length; n++)
      e = Math.max(e, this.animations[n].duration);
    return e;
  }
  runAll(e) {
    this.animations.forEach((n) => n[e]());
  }
  flatten() {
    this.runAll("flatten");
  }
  play() {
    this.runAll("play");
  }
  pause() {
    this.runAll("pause");
  }
  cancel() {
    this.runAll("cancel");
  }
  complete() {
    this.runAll("complete");
  }
}
class Ka extends Wa {
  then(e, n) {
    return Promise.all(this.animations).then(e).catch(n);
  }
}
function Fn(t, e) {
  return t ? t[e] || t.default || t : void 0;
}
const nn = 2e4;
function ir(t) {
  let e = 0;
  const n = 50;
  let i = t.next(e);
  for (; !i.done && e < nn; )
    e += n, i = t.next(e);
  return e >= nn ? 1 / 0 : e;
}
function jn(t) {
  return typeof t == "function";
}
function Ai(t, e) {
  t.timeline = e, t.onfinish = null;
}
const _n = (t) => Array.isArray(t) && typeof t[0] == "number", Ga = {
  linearEasing: void 0
};
function Ya(t, e) {
  const n = /* @__PURE__ */ bn(t);
  return () => {
    var i;
    return (i = Ga[e]) !== null && i !== void 0 ? i : n();
  };
}
const xe = /* @__PURE__ */ Ya(() => {
  try {
    document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch {
    return !1;
  }
  return !0;
}, "linearEasing"), sr = (t, e, n = 10) => {
  let i = "";
  const s = Math.max(Math.round(e / n), 2);
  for (let o = 0; o < s; o++)
    i += t(/* @__PURE__ */ Lt(0, s - 1, o)) + ", ";
  return `linear(${i.substring(0, i.length - 2)})`;
};
function rr(t) {
  return !!(typeof t == "function" && xe() || !t || typeof t == "string" && (t in sn || xe()) || _n(t) || Array.isArray(t) && t.every(rr));
}
const Kt = ([t, e, n, i]) => `cubic-bezier(${t}, ${e}, ${n}, ${i})`, sn = {
  linear: "linear",
  ease: "ease",
  easeIn: "ease-in",
  easeOut: "ease-out",
  easeInOut: "ease-in-out",
  circIn: /* @__PURE__ */ Kt([0, 0.65, 0.55, 1]),
  circOut: /* @__PURE__ */ Kt([0.55, 0, 1, 0.45]),
  backIn: /* @__PURE__ */ Kt([0.31, 0.01, 0.66, -0.59]),
  backOut: /* @__PURE__ */ Kt([0.33, 1.53, 0.69, 0.99])
};
function or(t, e) {
  if (t)
    return typeof t == "function" && xe() ? sr(t, e) : _n(t) ? Kt(t) : Array.isArray(t) ? t.map((n) => or(n, e) || sn.easeOut) : sn[t];
}
const et = {
  x: !1,
  y: !1
};
function ar() {
  return et.x || et.y;
}
function za(t, e, n) {
  var i;
  if (t instanceof Element)
    return [t];
  if (typeof t == "string") {
    let s = document;
    const o = (i = void 0) !== null && i !== void 0 ? i : s.querySelectorAll(t);
    return o ? Array.from(o) : [];
  }
  return Array.from(t);
}
function lr(t, e) {
  const n = za(t), i = new AbortController(), s = {
    passive: !0,
    ...e,
    signal: i.signal
  };
  return [n, s, () => i.abort()];
}
function Vi(t) {
  return (e) => {
    e.pointerType === "touch" || ar() || t(e);
  };
}
function Ha(t, e, n = {}) {
  const [i, s, o] = lr(t, n), r = Vi((a) => {
    const { target: l } = a, u = e(a);
    if (typeof u != "function" || !l)
      return;
    const c = Vi((h) => {
      u(h), l.removeEventListener("pointerleave", c);
    });
    l.addEventListener("pointerleave", c, s);
  });
  return i.forEach((a) => {
    a.addEventListener("pointerenter", r, s);
  }), o;
}
const ur = (t, e) => e ? t === e ? !0 : ur(t, e.parentElement) : !1, Bn = (t) => t.pointerType === "mouse" ? typeof t.button != "number" || t.button <= 0 : t.isPrimary !== !1, Xa = /* @__PURE__ */ new Set([
  "BUTTON",
  "INPUT",
  "SELECT",
  "TEXTAREA",
  "A"
]);
function qa(t) {
  return Xa.has(t.tagName) || t.tabIndex !== -1;
}
const Gt = /* @__PURE__ */ new WeakSet();
function Ei(t) {
  return (e) => {
    e.key === "Enter" && t(e);
  };
}
function $e(t, e) {
  t.dispatchEvent(new PointerEvent("pointer" + e, { isPrimary: !0, bubbles: !0 }));
}
const Za = (t, e) => {
  const n = t.currentTarget;
  if (!n)
    return;
  const i = Ei(() => {
    if (Gt.has(n))
      return;
    $e(n, "down");
    const s = Ei(() => {
      $e(n, "up");
    }), o = () => $e(n, "cancel");
    n.addEventListener("keyup", s, e), n.addEventListener("blur", o, e);
  });
  n.addEventListener("keydown", i, e), n.addEventListener("blur", () => n.removeEventListener("keydown", i), e);
};
function Ri(t) {
  return Bn(t) && !ar();
}
function Ja(t, e, n = {}) {
  const [i, s, o] = lr(t, n), r = (a) => {
    const l = a.currentTarget;
    if (!Ri(a) || Gt.has(l))
      return;
    Gt.add(l);
    const u = e(a), c = (p, g) => {
      window.removeEventListener("pointerup", h), window.removeEventListener("pointercancel", d), !(!Ri(p) || !Gt.has(l)) && (Gt.delete(l), typeof u == "function" && u(p, { success: g }));
    }, h = (p) => {
      c(p, n.useGlobalTarget || ur(l, p.target));
    }, d = (p) => {
      c(p, !1);
    };
    window.addEventListener("pointerup", h, s), window.addEventListener("pointercancel", d, s);
  };
  return i.forEach((a) => {
    !qa(a) && a.getAttribute("tabindex") === null && (a.tabIndex = 0), (n.useGlobalTarget ? window : a).addEventListener("pointerdown", r, s), a.addEventListener("focus", (u) => Za(u, s), s);
  }), o;
}
function Qa(t) {
  return t === "x" || t === "y" ? et[t] ? null : (et[t] = !0, () => {
    et[t] = !1;
  }) : et.x || et.y ? null : (et.x = et.y = !0, () => {
    et.x = et.y = !1;
  });
}
const cr = /* @__PURE__ */ new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  ..._t
]);
let me;
function tl() {
  me = void 0;
}
const ot = {
  now: () => (me === void 0 && ot.set($.isProcessing || Xo.useManualTiming ? $.timestamp : performance.now()), me),
  set: (t) => {
    me = t, queueMicrotask(tl);
  }
};
function In(t, e) {
  t.indexOf(e) === -1 && t.push(e);
}
function Nn(t, e) {
  const n = t.indexOf(e);
  n > -1 && t.splice(n, 1);
}
class Un {
  constructor() {
    this.subscriptions = [];
  }
  add(e) {
    return In(this.subscriptions, e), () => Nn(this.subscriptions, e);
  }
  notify(e, n, i) {
    const s = this.subscriptions.length;
    if (s)
      if (s === 1)
        this.subscriptions[0](e, n, i);
      else
        for (let o = 0; o < s; o++) {
          const r = this.subscriptions[o];
          r && r(e, n, i);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
function fr(t, e) {
  return e ? t * (1e3 / e) : 0;
}
const Ci = 30, el = (t) => !isNaN(parseFloat(t));
class nl {
  /**
   * @param init - The initiating value
   * @param config - Optional configuration options
   *
   * -  `transformer`: A function to transform incoming values with.
   *
   * @internal
   */
  constructor(e, n = {}) {
    this.version = "11.18.2", this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (i, s = !0) => {
      const o = ot.now();
      this.updatedAt !== o && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(i), this.current !== this.prev && this.events.change && this.events.change.notify(this.current), s && this.events.renderRequest && this.events.renderRequest.notify(this.current);
    }, this.hasAnimated = !1, this.setCurrent(e), this.owner = n.owner;
  }
  setCurrent(e) {
    this.current = e, this.updatedAt = ot.now(), this.canTrackVelocity === null && e !== void 0 && (this.canTrackVelocity = el(this.current));
  }
  setPrevFrameValue(e = this.current) {
    this.prevFrameValue = e, this.prevUpdatedAt = this.updatedAt;
  }
  /**
   * Adds a function that will be notified when the `MotionValue` is updated.
   *
   * It returns a function that, when called, will cancel the subscription.
   *
   * When calling `onChange` inside a React component, it should be wrapped with the
   * `useEffect` hook. As it returns an unsubscribe function, this should be returned
   * from the `useEffect` function to ensure you don't add duplicate subscribers..
   *
   * ```jsx
   * export const MyComponent = () => {
   *   const x = useMotionValue(0)
   *   const y = useMotionValue(0)
   *   const opacity = useMotionValue(1)
   *
   *   useEffect(() => {
   *     function updateOpacity() {
   *       const maxXY = Math.max(x.get(), y.get())
   *       const newOpacity = transform(maxXY, [0, 100], [1, 0])
   *       opacity.set(newOpacity)
   *     }
   *
   *     const unsubscribeX = x.on("change", updateOpacity)
   *     const unsubscribeY = y.on("change", updateOpacity)
   *
   *     return () => {
   *       unsubscribeX()
   *       unsubscribeY()
   *     }
   *   }, [])
   *
   *   return <motion.div style={{ x }} />
   * }
   * ```
   *
   * @param subscriber - A function that receives the latest value.
   * @returns A function that, when called, will cancel this subscription.
   *
   * @deprecated
   */
  onChange(e) {
    return process.env.NODE_ENV !== "production" && Ve(!1, 'value.onChange(callback) is deprecated. Switch to value.on("change", callback).'), this.on("change", e);
  }
  on(e, n) {
    this.events[e] || (this.events[e] = new Un());
    const i = this.events[e].add(n);
    return e === "change" ? () => {
      i(), O.read(() => {
        this.events.change.getSize() || this.stop();
      });
    } : i;
  }
  clearListeners() {
    for (const e in this.events)
      this.events[e].clear();
  }
  /**
   * Attaches a passive effect to the `MotionValue`.
   *
   * @internal
   */
  attach(e, n) {
    this.passiveEffect = e, this.stopPassiveEffect = n;
  }
  /**
   * Sets the state of the `MotionValue`.
   *
   * @remarks
   *
   * ```jsx
   * const x = useMotionValue(0)
   * x.set(10)
   * ```
   *
   * @param latest - Latest value to set.
   * @param render - Whether to notify render subscribers. Defaults to `true`
   *
   * @public
   */
  set(e, n = !0) {
    !n || !this.passiveEffect ? this.updateAndNotify(e, n) : this.passiveEffect(e, this.updateAndNotify);
  }
  setWithVelocity(e, n, i) {
    this.set(n), this.prev = void 0, this.prevFrameValue = e, this.prevUpdatedAt = this.updatedAt - i;
  }
  /**
   * Set the state of the `MotionValue`, stopping any active animations,
   * effects, and resets velocity to `0`.
   */
  jump(e, n = !0) {
    this.updateAndNotify(e), this.prev = e, this.prevUpdatedAt = this.prevFrameValue = void 0, n && this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
  }
  /**
   * Returns the latest state of `MotionValue`
   *
   * @returns - The latest state of `MotionValue`
   *
   * @public
   */
  get() {
    return this.current;
  }
  /**
   * @public
   */
  getPrevious() {
    return this.prev;
  }
  /**
   * Returns the latest velocity of `MotionValue`
   *
   * @returns - The latest velocity of `MotionValue`. Returns `0` if the state is non-numerical.
   *
   * @public
   */
  getVelocity() {
    const e = ot.now();
    if (!this.canTrackVelocity || this.prevFrameValue === void 0 || e - this.updatedAt > Ci)
      return 0;
    const n = Math.min(this.updatedAt - this.prevUpdatedAt, Ci);
    return fr(parseFloat(this.current) - parseFloat(this.prevFrameValue), n);
  }
  /**
   * Registers a new animation to control this `MotionValue`. Only one
   * animation can drive a `MotionValue` at one time.
   *
   * ```jsx
   * value.start()
   * ```
   *
   * @param animation - A function that starts the provided animation
   *
   * @internal
   */
  start(e) {
    return this.stop(), new Promise((n) => {
      this.hasAnimated = !0, this.animation = e(n), this.events.animationStart && this.events.animationStart.notify();
    }).then(() => {
      this.events.animationComplete && this.events.animationComplete.notify(), this.clearAnimation();
    });
  }
  /**
   * Stop the currently active animation.
   *
   * @public
   */
  stop() {
    this.animation && (this.animation.stop(), this.events.animationCancel && this.events.animationCancel.notify()), this.clearAnimation();
  }
  /**
   * Returns `true` if this value is currently animating.
   *
   * @public
   */
  isAnimating() {
    return !!this.animation;
  }
  clearAnimation() {
    delete this.animation;
  }
  /**
   * Destroy and clean up subscribers to this `MotionValue`.
   *
   * The `MotionValue` hooks like `useMotionValue` and `useTransform` automatically
   * handle the lifecycle of the returned `MotionValue`, so this method is only necessary if you've manually
   * created a `MotionValue` via the `motionValue` function.
   *
   * @public
   */
  destroy() {
    this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
  }
}
function Qt(t, e) {
  return new nl(t, e);
}
function il(t, e, n) {
  t.hasValue(e) ? t.getValue(e).set(n) : t.addValue(e, Qt(n));
}
function sl(t, e) {
  const n = De(t, e);
  let { transitionEnd: i = {}, transition: s = {}, ...o } = n || {};
  o = { ...o, ...i };
  for (const r in o) {
    const a = ga(o[r]);
    il(t, r, a);
  }
}
function rl(t) {
  return !!(K(t) && t.add);
}
function rn(t, e) {
  const n = t.getValue("willChange");
  if (rl(n))
    return n.add(e);
}
function hr(t) {
  return t.props[$s];
}
const dr = (t, e, n) => (((1 - 3 * n + 3 * e) * t + (3 * n - 6 * e)) * t + 3 * e) * t, ol = 1e-7, al = 12;
function ll(t, e, n, i, s) {
  let o, r, a = 0;
  do
    r = e + (n - e) / 2, o = dr(r, i, s) - t, o > 0 ? n = r : e = r;
  while (Math.abs(o) > ol && ++a < al);
  return r;
}
function ie(t, e, n, i) {
  if (t === e && n === i)
    return X;
  const s = (o) => ll(o, 0, 1, t, n);
  return (o) => o === 0 || o === 1 ? o : dr(s(o), e, i);
}
const pr = (t) => (e) => e <= 0.5 ? t(2 * e) / 2 : (2 - t(2 * (1 - e))) / 2, mr = (t) => (e) => 1 - t(1 - e), gr = /* @__PURE__ */ ie(0.33, 1.53, 0.69, 0.99), $n = /* @__PURE__ */ mr(gr), yr = /* @__PURE__ */ pr($n), vr = (t) => (t *= 2) < 1 ? 0.5 * $n(t) : 0.5 * (2 - Math.pow(2, -10 * (t - 1))), Wn = (t) => 1 - Math.sin(Math.acos(t)), Tr = mr(Wn), xr = pr(Wn), br = (t) => /^0[^.\s]+$/u.test(t);
function ul(t) {
  return typeof t == "number" ? t === 0 : t !== null ? t === "none" || t === "0" || br(t) : !0;
}
const zt = (t) => Math.round(t * 1e5) / 1e5, Kn = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function cl(t) {
  return t == null;
}
const fl = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, Gn = (t, e) => (n) => !!(typeof n == "string" && fl.test(n) && n.startsWith(t) || e && !cl(n) && Object.prototype.hasOwnProperty.call(n, e)), Pr = (t, e, n) => (i) => {
  if (typeof i != "string")
    return i;
  const [s, o, r, a] = i.match(Kn);
  return {
    [t]: parseFloat(s),
    [e]: parseFloat(o),
    [n]: parseFloat(r),
    alpha: a !== void 0 ? parseFloat(a) : 1
  };
}, hl = (t) => lt(0, 255, t), We = {
  ...Bt,
  transform: (t) => Math.round(hl(t))
}, Tt = {
  test: /* @__PURE__ */ Gn("rgb", "red"),
  parse: /* @__PURE__ */ Pr("red", "green", "blue"),
  transform: ({ red: t, green: e, blue: n, alpha: i = 1 }) => "rgba(" + We.transform(t) + ", " + We.transform(e) + ", " + We.transform(n) + ", " + zt(Jt.transform(i)) + ")"
};
function dl(t) {
  let e = "", n = "", i = "", s = "";
  return t.length > 5 ? (e = t.substring(1, 3), n = t.substring(3, 5), i = t.substring(5, 7), s = t.substring(7, 9)) : (e = t.substring(1, 2), n = t.substring(2, 3), i = t.substring(3, 4), s = t.substring(4, 5), e += e, n += n, i += i, s += s), {
    red: parseInt(e, 16),
    green: parseInt(n, 16),
    blue: parseInt(i, 16),
    alpha: s ? parseInt(s, 16) / 255 : 1
  };
}
const on = {
  test: /* @__PURE__ */ Gn("#"),
  parse: dl,
  transform: Tt.transform
}, Rt = {
  test: /* @__PURE__ */ Gn("hsl", "hue"),
  parse: /* @__PURE__ */ Pr("hue", "saturation", "lightness"),
  transform: ({ hue: t, saturation: e, lightness: n, alpha: i = 1 }) => "hsla(" + Math.round(t) + ", " + rt.transform(zt(e)) + ", " + rt.transform(zt(n)) + ", " + zt(Jt.transform(i)) + ")"
}, W = {
  test: (t) => Tt.test(t) || on.test(t) || Rt.test(t),
  parse: (t) => Tt.test(t) ? Tt.parse(t) : Rt.test(t) ? Rt.parse(t) : on.parse(t),
  transform: (t) => typeof t == "string" ? t : t.hasOwnProperty("red") ? Tt.transform(t) : Rt.transform(t)
}, pl = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function ml(t) {
  var e, n;
  return isNaN(t) && typeof t == "string" && (((e = t.match(Kn)) === null || e === void 0 ? void 0 : e.length) || 0) + (((n = t.match(pl)) === null || n === void 0 ? void 0 : n.length) || 0) > 0;
}
const Sr = "number", wr = "color", gl = "var", yl = "var(", Di = "${}", vl = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function te(t) {
  const e = t.toString(), n = [], i = {
    color: [],
    number: [],
    var: []
  }, s = [];
  let o = 0;
  const a = e.replace(vl, (l) => (W.test(l) ? (i.color.push(o), s.push(wr), n.push(W.parse(l))) : l.startsWith(yl) ? (i.var.push(o), s.push(gl), n.push(l)) : (i.number.push(o), s.push(Sr), n.push(parseFloat(l))), ++o, Di)).split(Di);
  return { values: n, split: a, indexes: i, types: s };
}
function Ar(t) {
  return te(t).values;
}
function Vr(t) {
  const { split: e, types: n } = te(t), i = e.length;
  return (s) => {
    let o = "";
    for (let r = 0; r < i; r++)
      if (o += e[r], s[r] !== void 0) {
        const a = n[r];
        a === Sr ? o += zt(s[r]) : a === wr ? o += W.transform(s[r]) : o += s[r];
      }
    return o;
  };
}
const Tl = (t) => typeof t == "number" ? 0 : t;
function xl(t) {
  const e = Ar(t);
  return Vr(t)(e.map(Tl));
}
const dt = {
  test: ml,
  parse: Ar,
  createTransformer: Vr,
  getAnimatableNone: xl
}, bl = /* @__PURE__ */ new Set(["brightness", "contrast", "saturate", "opacity"]);
function Pl(t) {
  const [e, n] = t.slice(0, -1).split("(");
  if (e === "drop-shadow")
    return t;
  const [i] = n.match(Kn) || [];
  if (!i)
    return t;
  const s = n.replace(i, "");
  let o = bl.has(e) ? 1 : 0;
  return i !== n && (o *= 100), e + "(" + o + s + ")";
}
const Sl = /\b([a-z-]*)\(.*?\)/gu, an = {
  ...dt,
  getAnimatableNone: (t) => {
    const e = t.match(Sl);
    return e ? e.map(Pl).join(" ") : t;
  }
}, wl = {
  ...Cn,
  // Color props
  color: W,
  backgroundColor: W,
  outlineColor: W,
  fill: W,
  stroke: W,
  // Border props
  borderColor: W,
  borderTopColor: W,
  borderRightColor: W,
  borderBottomColor: W,
  borderLeftColor: W,
  filter: an,
  WebkitFilter: an
}, Yn = (t) => wl[t];
function Er(t, e) {
  let n = Yn(t);
  return n !== an && (n = dt), n.getAnimatableNone ? n.getAnimatableNone(e) : void 0;
}
const Al = /* @__PURE__ */ new Set(["auto", "none", "0"]);
function Vl(t, e, n) {
  let i = 0, s;
  for (; i < t.length && !s; ) {
    const o = t[i];
    typeof o == "string" && !Al.has(o) && te(o).values.length && (s = t[i]), i++;
  }
  if (s && n)
    for (const o of e)
      t[o] = Er(n, s);
}
const Mi = (t) => t === Bt || t === S, Li = (t, e) => parseFloat(t.split(", ")[e]), Oi = (t, e) => (n, { transform: i }) => {
  if (i === "none" || !i)
    return 0;
  const s = i.match(/^matrix3d\((.+)\)$/u);
  if (s)
    return Li(s[1], e);
  {
    const o = i.match(/^matrix\((.+)\)$/u);
    return o ? Li(o[1], t) : 0;
  }
}, El = /* @__PURE__ */ new Set(["x", "y", "z"]), Rl = _t.filter((t) => !El.has(t));
function Cl(t) {
  const e = [];
  return Rl.forEach((n) => {
    const i = t.getValue(n);
    i !== void 0 && (e.push([n, i.get()]), i.set(n.startsWith("scale") ? 1 : 0));
  }), e;
}
const kt = {
  // Dimensions
  width: ({ x: t }, { paddingLeft: e = "0", paddingRight: n = "0" }) => t.max - t.min - parseFloat(e) - parseFloat(n),
  height: ({ y: t }, { paddingTop: e = "0", paddingBottom: n = "0" }) => t.max - t.min - parseFloat(e) - parseFloat(n),
  top: (t, { top: e }) => parseFloat(e),
  left: (t, { left: e }) => parseFloat(e),
  bottom: ({ y: t }, { top: e }) => parseFloat(e) + (t.max - t.min),
  right: ({ x: t }, { left: e }) => parseFloat(e) + (t.max - t.min),
  // Transform
  x: Oi(4, 13),
  y: Oi(5, 14)
};
kt.translateX = kt.x;
kt.translateY = kt.y;
const xt = /* @__PURE__ */ new Set();
let ln = !1, un = !1;
function Rr() {
  if (un) {
    const t = Array.from(xt).filter((i) => i.needsMeasurement), e = new Set(t.map((i) => i.element)), n = /* @__PURE__ */ new Map();
    e.forEach((i) => {
      const s = Cl(i);
      s.length && (n.set(i, s), i.render());
    }), t.forEach((i) => i.measureInitialState()), e.forEach((i) => {
      i.render();
      const s = n.get(i);
      s && s.forEach(([o, r]) => {
        var a;
        (a = i.getValue(o)) === null || a === void 0 || a.set(r);
      });
    }), t.forEach((i) => i.measureEndState()), t.forEach((i) => {
      i.suspendedScrollY !== void 0 && window.scrollTo(0, i.suspendedScrollY);
    });
  }
  un = !1, ln = !1, xt.forEach((t) => t.complete()), xt.clear();
}
function Cr() {
  xt.forEach((t) => {
    t.readKeyframes(), t.needsMeasurement && (un = !0);
  });
}
function Dl() {
  Cr(), Rr();
}
class zn {
  constructor(e, n, i, s, o, r = !1) {
    this.isComplete = !1, this.isAsync = !1, this.needsMeasurement = !1, this.isScheduled = !1, this.unresolvedKeyframes = [...e], this.onComplete = n, this.name = i, this.motionValue = s, this.element = o, this.isAsync = r;
  }
  scheduleResolve() {
    this.isScheduled = !0, this.isAsync ? (xt.add(this), ln || (ln = !0, O.read(Cr), O.resolveKeyframes(Rr))) : (this.readKeyframes(), this.complete());
  }
  readKeyframes() {
    const { unresolvedKeyframes: e, name: n, element: i, motionValue: s } = this;
    for (let o = 0; o < e.length; o++)
      if (e[o] === null)
        if (o === 0) {
          const r = s == null ? void 0 : s.get(), a = e[e.length - 1];
          if (r !== void 0)
            e[0] = r;
          else if (i && n) {
            const l = i.readValue(n, a);
            l != null && (e[0] = l);
          }
          e[0] === void 0 && (e[0] = a), s && r === void 0 && s.set(e[0]);
        } else
          e[o] = e[o - 1];
  }
  setFinalKeyframe() {
  }
  measureInitialState() {
  }
  renderEndStyles() {
  }
  measureEndState() {
  }
  complete() {
    this.isComplete = !0, this.onComplete(this.unresolvedKeyframes, this.finalKeyframe), xt.delete(this);
  }
  cancel() {
    this.isComplete || (this.isScheduled = !1, xt.delete(this));
  }
  resume() {
    this.isComplete || this.scheduleResolve();
  }
}
const Dr = (t) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(t), Ml = (
  // eslint-disable-next-line redos-detector/no-unsafe-regex -- false positive, as it can match a lot of words
  /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u
);
function Ll(t) {
  const e = Ml.exec(t);
  if (!e)
    return [,];
  const [, n, i, s] = e;
  return [`--${n ?? i}`, s];
}
const Ol = 4;
function Mr(t, e, n = 1) {
  ft(n <= Ol, `Max CSS variable fallback depth detected in property "${t}". This may indicate a circular fallback dependency.`);
  const [i, s] = Ll(t);
  if (!i)
    return;
  const o = window.getComputedStyle(e).getPropertyValue(i);
  if (o) {
    const r = o.trim();
    return Dr(r) ? parseFloat(r) : r;
  }
  return Rn(s) ? Mr(s, e, n + 1) : s;
}
const Lr = (t) => (e) => e.test(t), kl = {
  test: (t) => t === "auto",
  parse: (t) => t
}, Or = [Bt, S, rt, ct, Pa, ba, kl], ki = (t) => Or.find(Lr(t));
class kr extends zn {
  constructor(e, n, i, s, o) {
    super(e, n, i, s, o, !0);
  }
  readKeyframes() {
    const { unresolvedKeyframes: e, element: n, name: i } = this;
    if (!n || !n.current)
      return;
    super.readKeyframes();
    for (let l = 0; l < e.length; l++) {
      let u = e[l];
      if (typeof u == "string" && (u = u.trim(), Rn(u))) {
        const c = Mr(u, n.current);
        c !== void 0 && (e[l] = c), l === e.length - 1 && (this.finalKeyframe = u);
      }
    }
    if (this.resolveNoneKeyframes(), !cr.has(i) || e.length !== 2)
      return;
    const [s, o] = e, r = ki(s), a = ki(o);
    if (r !== a)
      if (Mi(r) && Mi(a))
        for (let l = 0; l < e.length; l++) {
          const u = e[l];
          typeof u == "string" && (e[l] = parseFloat(u));
        }
      else
        this.needsMeasurement = !0;
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: e, name: n } = this, i = [];
    for (let s = 0; s < e.length; s++)
      ul(e[s]) && i.push(s);
    i.length && Vl(e, i, n);
  }
  measureInitialState() {
    const { element: e, unresolvedKeyframes: n, name: i } = this;
    if (!e || !e.current)
      return;
    i === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = kt[i](e.measureViewportBox(), window.getComputedStyle(e.current)), n[0] = this.measuredOrigin;
    const s = n[n.length - 1];
    s !== void 0 && e.getValue(i, s).jump(s, !1);
  }
  measureEndState() {
    var e;
    const { element: n, name: i, unresolvedKeyframes: s } = this;
    if (!n || !n.current)
      return;
    const o = n.getValue(i);
    o && o.jump(this.measuredOrigin, !1);
    const r = s.length - 1, a = s[r];
    s[r] = kt[i](n.measureViewportBox(), window.getComputedStyle(n.current)), a !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = a), !((e = this.removedTransforms) === null || e === void 0) && e.length && this.removedTransforms.forEach(([l, u]) => {
      n.getValue(l).set(u);
    }), this.resolveNoneKeyframes();
  }
}
const Fi = (t, e) => e === "zIndex" ? !1 : !!(typeof t == "number" || Array.isArray(t) || typeof t == "string" && // It's animatable if we have a string
(dt.test(t) || t === "0") && // And it contains numbers and/or colors
!t.startsWith("url("));
function Fl(t) {
  const e = t[0];
  if (t.length === 1)
    return !0;
  for (let n = 0; n < t.length; n++)
    if (t[n] !== e)
      return !0;
}
function jl(t, e, n, i) {
  const s = t[0];
  if (s === null)
    return !1;
  if (e === "display" || e === "visibility")
    return !0;
  const o = t[t.length - 1], r = Fi(s, e), a = Fi(o, e);
  return jt(r === a, `You are trying to animate ${e} from "${s}" to "${o}". ${s} is not an animatable value - to enable this animation set ${s} to a value animatable to ${o} via the \`style\` property.`), !r || !a ? !1 : Fl(t) || (n === "spring" || jn(n)) && i;
}
const _l = (t) => t !== null;
function Me(t, { repeat: e, repeatType: n = "loop" }, i) {
  const s = t.filter(_l), o = e && n !== "loop" && e % 2 === 1 ? 0 : s.length - 1;
  return !o || i === void 0 ? s[o] : i;
}
const Bl = 40;
class Fr {
  constructor({ autoplay: e = !0, delay: n = 0, type: i = "keyframes", repeat: s = 0, repeatDelay: o = 0, repeatType: r = "loop", ...a }) {
    this.isStopped = !1, this.hasAttemptedResolve = !1, this.createdAt = ot.now(), this.options = {
      autoplay: e,
      delay: n,
      type: i,
      repeat: s,
      repeatDelay: o,
      repeatType: r,
      ...a
    }, this.updateFinishedPromise();
  }
  /**
   * This method uses the createdAt and resolvedAt to calculate the
   * animation startTime. *Ideally*, we would use the createdAt time as t=0
   * as the following frame would then be the first frame of the animation in
   * progress, which would feel snappier.
   *
   * However, if there's a delay (main thread work) between the creation of
   * the animation and the first commited frame, we prefer to use resolvedAt
   * to avoid a sudden jump into the animation.
   */
  calcStartTime() {
    return this.resolvedAt ? this.resolvedAt - this.createdAt > Bl ? this.resolvedAt : this.createdAt : this.createdAt;
  }
  /**
   * A getter for resolved data. If keyframes are not yet resolved, accessing
   * this.resolved will synchronously flush all pending keyframe resolvers.
   * This is a deoptimisation, but at its worst still batches read/writes.
   */
  get resolved() {
    return !this._resolved && !this.hasAttemptedResolve && Dl(), this._resolved;
  }
  /**
   * A method to be called when the keyframes resolver completes. This method
   * will check if its possible to run the animation and, if not, skip it.
   * Otherwise, it will call initPlayback on the implementing class.
   */
  onKeyframesResolved(e, n) {
    this.resolvedAt = ot.now(), this.hasAttemptedResolve = !0;
    const { name: i, type: s, velocity: o, delay: r, onComplete: a, onUpdate: l, isGenerator: u } = this.options;
    if (!u && !jl(e, i, s, o))
      if (r)
        this.options.duration = 0;
      else {
        l && l(Me(e, this.options, n)), a && a(), this.resolveFinishedPromise();
        return;
      }
    const c = this.initPlayback(e, n);
    c !== !1 && (this._resolved = {
      keyframes: e,
      finalKeyframe: n,
      ...c
    }, this.onPostResolved());
  }
  onPostResolved() {
  }
  /**
   * Allows the returned animation to be awaited or promise-chained. Currently
   * resolves when the animation finishes at all but in a future update could/should
   * reject if its cancels.
   */
  then(e, n) {
    return this.currentFinishedPromise.then(e, n);
  }
  flatten() {
    this.options.type = "keyframes", this.options.ease = "linear";
  }
  updateFinishedPromise() {
    this.currentFinishedPromise = new Promise((e) => {
      this.resolveFinishedPromise = e;
    });
  }
}
const F = (t, e, n) => t + (e - t) * n;
function Ke(t, e, n) {
  return n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6 ? t + (e - t) * 6 * n : n < 1 / 2 ? e : n < 2 / 3 ? t + (e - t) * (2 / 3 - n) * 6 : t;
}
function Il({ hue: t, saturation: e, lightness: n, alpha: i }) {
  t /= 360, e /= 100, n /= 100;
  let s = 0, o = 0, r = 0;
  if (!e)
    s = o = r = n;
  else {
    const a = n < 0.5 ? n * (1 + e) : n + e - n * e, l = 2 * n - a;
    s = Ke(l, a, t + 1 / 3), o = Ke(l, a, t), r = Ke(l, a, t - 1 / 3);
  }
  return {
    red: Math.round(s * 255),
    green: Math.round(o * 255),
    blue: Math.round(r * 255),
    alpha: i
  };
}
function be(t, e) {
  return (n) => n > 0 ? e : t;
}
const Ge = (t, e, n) => {
  const i = t * t, s = n * (e * e - i) + i;
  return s < 0 ? 0 : Math.sqrt(s);
}, Nl = [on, Tt, Rt], Ul = (t) => Nl.find((e) => e.test(t));
function ji(t) {
  const e = Ul(t);
  if (jt(!!e, `'${t}' is not an animatable color. Use the equivalent color code instead.`), !e)
    return !1;
  let n = e.parse(t);
  return e === Rt && (n = Il(n)), n;
}
const _i = (t, e) => {
  const n = ji(t), i = ji(e);
  if (!n || !i)
    return be(t, e);
  const s = { ...n };
  return (o) => (s.red = Ge(n.red, i.red, o), s.green = Ge(n.green, i.green, o), s.blue = Ge(n.blue, i.blue, o), s.alpha = F(n.alpha, i.alpha, o), Tt.transform(s));
}, $l = (t, e) => (n) => e(t(n)), se = (...t) => t.reduce($l), cn = /* @__PURE__ */ new Set(["none", "hidden"]);
function Wl(t, e) {
  return cn.has(t) ? (n) => n <= 0 ? t : e : (n) => n >= 1 ? e : t;
}
function Kl(t, e) {
  return (n) => F(t, e, n);
}
function Hn(t) {
  return typeof t == "number" ? Kl : typeof t == "string" ? Rn(t) ? be : W.test(t) ? _i : zl : Array.isArray(t) ? jr : typeof t == "object" ? W.test(t) ? _i : Gl : be;
}
function jr(t, e) {
  const n = [...t], i = n.length, s = t.map((o, r) => Hn(o)(o, e[r]));
  return (o) => {
    for (let r = 0; r < i; r++)
      n[r] = s[r](o);
    return n;
  };
}
function Gl(t, e) {
  const n = { ...t, ...e }, i = {};
  for (const s in n)
    t[s] !== void 0 && e[s] !== void 0 && (i[s] = Hn(t[s])(t[s], e[s]));
  return (s) => {
    for (const o in i)
      n[o] = i[o](s);
    return n;
  };
}
function Yl(t, e) {
  var n;
  const i = [], s = { color: 0, var: 0, number: 0 };
  for (let o = 0; o < e.values.length; o++) {
    const r = e.types[o], a = t.indexes[r][s[r]], l = (n = t.values[a]) !== null && n !== void 0 ? n : 0;
    i[o] = l, s[r]++;
  }
  return i;
}
const zl = (t, e) => {
  const n = dt.createTransformer(e), i = te(t), s = te(e);
  return i.indexes.var.length === s.indexes.var.length && i.indexes.color.length === s.indexes.color.length && i.indexes.number.length >= s.indexes.number.length ? cn.has(t) && !s.values.length || cn.has(e) && !i.values.length ? Wl(t, e) : se(jr(Yl(i, s), s.values), n) : (jt(!0, `Complex values '${t}' and '${e}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`), be(t, e));
};
function _r(t, e, n) {
  return typeof t == "number" && typeof e == "number" && typeof n == "number" ? F(t, e, n) : Hn(t)(t, e);
}
const Hl = 5;
function Br(t, e, n) {
  const i = Math.max(e - Hl, 0);
  return fr(n - t(i), e - i);
}
const k = {
  // Default spring physics
  stiffness: 100,
  damping: 10,
  mass: 1,
  velocity: 0,
  // Default duration/bounce-based options
  duration: 800,
  // in ms
  bounce: 0.3,
  visualDuration: 0.3,
  // in seconds
  // Rest thresholds
  restSpeed: {
    granular: 0.01,
    default: 2
  },
  restDelta: {
    granular: 5e-3,
    default: 0.5
  },
  // Limits
  minDuration: 0.01,
  // in seconds
  maxDuration: 10,
  // in seconds
  minDamping: 0.05,
  maxDamping: 1
}, Ye = 1e-3;
function Xl({ duration: t = k.duration, bounce: e = k.bounce, velocity: n = k.velocity, mass: i = k.mass }) {
  let s, o;
  jt(t <= /* @__PURE__ */ st(k.maxDuration), "Spring duration must be 10 seconds or less");
  let r = 1 - e;
  r = lt(k.minDamping, k.maxDamping, r), t = lt(k.minDuration, k.maxDuration, /* @__PURE__ */ at(t)), r < 1 ? (s = (u) => {
    const c = u * r, h = c * t, d = c - n, p = fn(u, r), g = Math.exp(-h);
    return Ye - d / p * g;
  }, o = (u) => {
    const h = u * r * t, d = h * n + n, p = Math.pow(r, 2) * Math.pow(u, 2) * t, g = Math.exp(-h), y = fn(Math.pow(u, 2), r);
    return (-s(u) + Ye > 0 ? -1 : 1) * ((d - p) * g) / y;
  }) : (s = (u) => {
    const c = Math.exp(-u * t), h = (u - n) * t + 1;
    return -Ye + c * h;
  }, o = (u) => {
    const c = Math.exp(-u * t), h = (n - u) * (t * t);
    return c * h;
  });
  const a = 5 / t, l = Zl(s, o, a);
  if (t = /* @__PURE__ */ st(t), isNaN(l))
    return {
      stiffness: k.stiffness,
      damping: k.damping,
      duration: t
    };
  {
    const u = Math.pow(l, 2) * i;
    return {
      stiffness: u,
      damping: r * 2 * Math.sqrt(i * u),
      duration: t
    };
  }
}
const ql = 12;
function Zl(t, e, n) {
  let i = n;
  for (let s = 1; s < ql; s++)
    i = i - t(i) / e(i);
  return i;
}
function fn(t, e) {
  return t * Math.sqrt(1 - e * e);
}
const Jl = ["duration", "bounce"], Ql = ["stiffness", "damping", "mass"];
function Bi(t, e) {
  return e.some((n) => t[n] !== void 0);
}
function tu(t) {
  let e = {
    velocity: k.velocity,
    stiffness: k.stiffness,
    damping: k.damping,
    mass: k.mass,
    isResolvedFromDuration: !1,
    ...t
  };
  if (!Bi(t, Ql) && Bi(t, Jl))
    if (t.visualDuration) {
      const n = t.visualDuration, i = 2 * Math.PI / (n * 1.2), s = i * i, o = 2 * lt(0.05, 1, 1 - (t.bounce || 0)) * Math.sqrt(s);
      e = {
        ...e,
        mass: k.mass,
        stiffness: s,
        damping: o
      };
    } else {
      const n = Xl(t);
      e = {
        ...e,
        ...n,
        mass: k.mass
      }, e.isResolvedFromDuration = !0;
    }
  return e;
}
function Ir(t = k.visualDuration, e = k.bounce) {
  const n = typeof t != "object" ? {
    visualDuration: t,
    keyframes: [0, 1],
    bounce: e
  } : t;
  let { restSpeed: i, restDelta: s } = n;
  const o = n.keyframes[0], r = n.keyframes[n.keyframes.length - 1], a = { done: !1, value: o }, { stiffness: l, damping: u, mass: c, duration: h, velocity: d, isResolvedFromDuration: p } = tu({
    ...n,
    velocity: -/* @__PURE__ */ at(n.velocity || 0)
  }), g = d || 0, y = u / (2 * Math.sqrt(l * c)), b = r - o, v = /* @__PURE__ */ at(Math.sqrt(l / c)), T = Math.abs(b) < 5;
  i || (i = T ? k.restSpeed.granular : k.restSpeed.default), s || (s = T ? k.restDelta.granular : k.restDelta.default);
  let P;
  if (y < 1) {
    const w = fn(v, y);
    P = (M) => {
      const I = Math.exp(-y * v * M);
      return r - I * ((g + y * v * b) / w * Math.sin(w * M) + b * Math.cos(w * M));
    };
  } else if (y === 1)
    P = (w) => r - Math.exp(-v * w) * (b + (g + v * b) * w);
  else {
    const w = v * Math.sqrt(y * y - 1);
    P = (M) => {
      const I = Math.exp(-y * v * M), V = Math.min(w * M, 300);
      return r - I * ((g + y * v * b) * Math.sinh(V) + w * b * Math.cosh(V)) / w;
    };
  }
  const C = {
    calculatedDuration: p && h || null,
    next: (w) => {
      const M = P(w);
      if (p)
        a.done = w >= h;
      else {
        let I = 0;
        y < 1 && (I = w === 0 ? /* @__PURE__ */ st(g) : Br(P, w, M));
        const V = Math.abs(I) <= i, U = Math.abs(r - M) <= s;
        a.done = V && U;
      }
      return a.value = a.done ? r : M, a;
    },
    toString: () => {
      const w = Math.min(ir(C), nn), M = sr((I) => C.next(w * I).value, w, 30);
      return w + "ms " + M;
    }
  };
  return C;
}
function Ii({ keyframes: t, velocity: e = 0, power: n = 0.8, timeConstant: i = 325, bounceDamping: s = 10, bounceStiffness: o = 500, modifyTarget: r, min: a, max: l, restDelta: u = 0.5, restSpeed: c }) {
  const h = t[0], d = {
    done: !1,
    value: h
  }, p = (V) => a !== void 0 && V < a || l !== void 0 && V > l, g = (V) => a === void 0 ? l : l === void 0 || Math.abs(a - V) < Math.abs(l - V) ? a : l;
  let y = n * e;
  const b = h + y, v = r === void 0 ? b : r(b);
  v !== b && (y = v - h);
  const T = (V) => -y * Math.exp(-V / i), P = (V) => v + T(V), C = (V) => {
    const U = T(V), Y = P(V);
    d.done = Math.abs(U) <= u, d.value = d.done ? v : Y;
  };
  let w, M;
  const I = (V) => {
    p(d.value) && (w = V, M = Ir({
      keyframes: [d.value, g(d.value)],
      velocity: Br(P, V, d.value),
      // TODO: This should be passing * 1000
      damping: s,
      stiffness: o,
      restDelta: u,
      restSpeed: c
    }));
  };
  return I(0), {
    calculatedDuration: null,
    next: (V) => {
      let U = !1;
      return !M && w === void 0 && (U = !0, C(V), I(V)), w !== void 0 && V >= w ? M.next(V - w) : (!U && C(V), d);
    }
  };
}
const eu = /* @__PURE__ */ ie(0.42, 0, 1, 1), nu = /* @__PURE__ */ ie(0, 0, 0.58, 1), Nr = /* @__PURE__ */ ie(0.42, 0, 0.58, 1), iu = (t) => Array.isArray(t) && typeof t[0] != "number", Ni = {
  linear: X,
  easeIn: eu,
  easeInOut: Nr,
  easeOut: nu,
  circIn: Wn,
  circInOut: xr,
  circOut: Tr,
  backIn: $n,
  backInOut: yr,
  backOut: gr,
  anticipate: vr
}, Ui = (t) => {
  if (_n(t)) {
    ft(t.length === 4, "Cubic bezier arrays must contain four numerical values.");
    const [e, n, i, s] = t;
    return ie(e, n, i, s);
  } else if (typeof t == "string")
    return ft(Ni[t] !== void 0, `Invalid easing type '${t}'`), Ni[t];
  return t;
};
function su(t, e, n) {
  const i = [], s = n || _r, o = t.length - 1;
  for (let r = 0; r < o; r++) {
    let a = s(t[r], t[r + 1]);
    if (e) {
      const l = Array.isArray(e) ? e[r] || X : e;
      a = se(l, a);
    }
    i.push(a);
  }
  return i;
}
function ru(t, e, { clamp: n = !0, ease: i, mixer: s } = {}) {
  const o = t.length;
  if (ft(o === e.length, "Both input and output ranges must be the same length"), o === 1)
    return () => e[0];
  if (o === 2 && e[0] === e[1])
    return () => e[1];
  const r = t[0] === t[1];
  t[0] > t[o - 1] && (t = [...t].reverse(), e = [...e].reverse());
  const a = su(e, i, s), l = a.length, u = (c) => {
    if (r && c < t[0])
      return e[0];
    let h = 0;
    if (l > 1)
      for (; h < t.length - 2 && !(c < t[h + 1]); h++)
        ;
    const d = /* @__PURE__ */ Lt(t[h], t[h + 1], c);
    return a[h](d);
  };
  return n ? (c) => u(lt(t[0], t[o - 1], c)) : u;
}
function ou(t, e) {
  const n = t[t.length - 1];
  for (let i = 1; i <= e; i++) {
    const s = /* @__PURE__ */ Lt(0, e, i);
    t.push(F(n, 1, s));
  }
}
function au(t) {
  const e = [0];
  return ou(e, t.length - 1), e;
}
function lu(t, e) {
  return t.map((n) => n * e);
}
function uu(t, e) {
  return t.map(() => e || Nr).splice(0, t.length - 1);
}
function Pe({ duration: t = 300, keyframes: e, times: n, ease: i = "easeInOut" }) {
  const s = iu(i) ? i.map(Ui) : Ui(i), o = {
    done: !1,
    value: e[0]
  }, r = lu(
    // Only use the provided offsets if they're the correct length
    // TODO Maybe we should warn here if there's a length mismatch
    n && n.length === e.length ? n : au(e),
    t
  ), a = ru(r, e, {
    ease: Array.isArray(s) ? s : uu(e, s)
  });
  return {
    calculatedDuration: t,
    next: (l) => (o.value = a(l), o.done = l >= t, o)
  };
}
const cu = (t) => {
  const e = ({ timestamp: n }) => t(n);
  return {
    start: () => O.update(e, !0),
    stop: () => ht(e),
    /**
     * If we're processing this frame we can use the
     * framelocked timestamp to keep things in sync.
     */
    now: () => $.isProcessing ? $.timestamp : ot.now()
  };
}, fu = {
  decay: Ii,
  inertia: Ii,
  tween: Pe,
  keyframes: Pe,
  spring: Ir
}, hu = (t) => t / 100;
class Xn extends Fr {
  constructor(e) {
    super(e), this.holdTime = null, this.cancelTime = null, this.currentTime = 0, this.playbackSpeed = 1, this.pendingPlayState = "running", this.startTime = null, this.state = "idle", this.stop = () => {
      if (this.resolver.cancel(), this.isStopped = !0, this.state === "idle")
        return;
      this.teardown();
      const { onStop: l } = this.options;
      l && l();
    };
    const { name: n, motionValue: i, element: s, keyframes: o } = this.options, r = (s == null ? void 0 : s.KeyframeResolver) || zn, a = (l, u) => this.onKeyframesResolved(l, u);
    this.resolver = new r(o, a, n, i, s), this.resolver.scheduleResolve();
  }
  flatten() {
    super.flatten(), this._resolved && Object.assign(this._resolved, this.initPlayback(this._resolved.keyframes));
  }
  initPlayback(e) {
    const { type: n = "keyframes", repeat: i = 0, repeatDelay: s = 0, repeatType: o, velocity: r = 0 } = this.options, a = jn(n) ? n : fu[n] || Pe;
    let l, u;
    a !== Pe && typeof e[0] != "number" && (process.env.NODE_ENV !== "production" && ft(e.length === 2, `Only two keyframes currently supported with spring and inertia animations. Trying to animate ${e}`), l = se(hu, _r(e[0], e[1])), e = [0, 100]);
    const c = a({ ...this.options, keyframes: e });
    o === "mirror" && (u = a({
      ...this.options,
      keyframes: [...e].reverse(),
      velocity: -r
    })), c.calculatedDuration === null && (c.calculatedDuration = ir(c));
    const { calculatedDuration: h } = c, d = h + s, p = d * (i + 1) - s;
    return {
      generator: c,
      mirroredGenerator: u,
      mapPercentToKeyframes: l,
      calculatedDuration: h,
      resolvedDuration: d,
      totalDuration: p
    };
  }
  onPostResolved() {
    const { autoplay: e = !0 } = this.options;
    this.play(), this.pendingPlayState === "paused" || !e ? this.pause() : this.state = this.pendingPlayState;
  }
  tick(e, n = !1) {
    const { resolved: i } = this;
    if (!i) {
      const { keyframes: V } = this.options;
      return { done: !0, value: V[V.length - 1] };
    }
    const { finalKeyframe: s, generator: o, mirroredGenerator: r, mapPercentToKeyframes: a, keyframes: l, calculatedDuration: u, totalDuration: c, resolvedDuration: h } = i;
    if (this.startTime === null)
      return o.next(0);
    const { delay: d, repeat: p, repeatType: g, repeatDelay: y, onUpdate: b } = this.options;
    this.speed > 0 ? this.startTime = Math.min(this.startTime, e) : this.speed < 0 && (this.startTime = Math.min(e - c / this.speed, this.startTime)), n ? this.currentTime = e : this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = Math.round(e - this.startTime) * this.speed;
    const v = this.currentTime - d * (this.speed >= 0 ? 1 : -1), T = this.speed >= 0 ? v < 0 : v > c;
    this.currentTime = Math.max(v, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = c);
    let P = this.currentTime, C = o;
    if (p) {
      const V = Math.min(this.currentTime, c) / h;
      let U = Math.floor(V), Y = V % 1;
      !Y && V >= 1 && (Y = 1), Y === 1 && U--, U = Math.min(U, p + 1), !!(U % 2) && (g === "reverse" ? (Y = 1 - Y, y && (Y -= y / h)) : g === "mirror" && (C = r)), P = lt(0, 1, Y) * h;
    }
    const w = T ? { done: !1, value: l[0] } : C.next(P);
    a && (w.value = a(w.value));
    let { done: M } = w;
    !T && u !== null && (M = this.speed >= 0 ? this.currentTime >= c : this.currentTime <= 0);
    const I = this.holdTime === null && (this.state === "finished" || this.state === "running" && M);
    return I && s !== void 0 && (w.value = Me(l, this.options, s)), b && b(w.value), I && this.finish(), w;
  }
  get duration() {
    const { resolved: e } = this;
    return e ? /* @__PURE__ */ at(e.calculatedDuration) : 0;
  }
  get time() {
    return /* @__PURE__ */ at(this.currentTime);
  }
  set time(e) {
    e = /* @__PURE__ */ st(e), this.currentTime = e, this.holdTime !== null || this.speed === 0 ? this.holdTime = e : this.driver && (this.startTime = this.driver.now() - e / this.speed);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(e) {
    const n = this.playbackSpeed !== e;
    this.playbackSpeed = e, n && (this.time = /* @__PURE__ */ at(this.currentTime));
  }
  play() {
    if (this.resolver.isScheduled || this.resolver.resume(), !this._resolved) {
      this.pendingPlayState = "running";
      return;
    }
    if (this.isStopped)
      return;
    const { driver: e = cu, onPlay: n, startTime: i } = this.options;
    this.driver || (this.driver = e((o) => this.tick(o))), n && n();
    const s = this.driver.now();
    this.holdTime !== null ? this.startTime = s - this.holdTime : this.startTime ? this.state === "finished" && (this.startTime = s) : this.startTime = i ?? this.calcStartTime(), this.state === "finished" && this.updateFinishedPromise(), this.cancelTime = this.startTime, this.holdTime = null, this.state = "running", this.driver.start();
  }
  pause() {
    var e;
    if (!this._resolved) {
      this.pendingPlayState = "paused";
      return;
    }
    this.state = "paused", this.holdTime = (e = this.currentTime) !== null && e !== void 0 ? e : 0;
  }
  complete() {
    this.state !== "running" && this.play(), this.pendingPlayState = this.state = "finished", this.holdTime = null;
  }
  finish() {
    this.teardown(), this.state = "finished";
    const { onComplete: e } = this.options;
    e && e();
  }
  cancel() {
    this.cancelTime !== null && this.tick(this.cancelTime), this.teardown(), this.updateFinishedPromise();
  }
  teardown() {
    this.state = "idle", this.stopDriver(), this.resolveFinishedPromise(), this.updateFinishedPromise(), this.startTime = this.cancelTime = null, this.resolver.cancel();
  }
  stopDriver() {
    this.driver && (this.driver.stop(), this.driver = void 0);
  }
  sample(e) {
    return this.startTime = 0, this.tick(e, !0);
  }
}
const du = /* @__PURE__ */ new Set([
  "opacity",
  "clipPath",
  "filter",
  "transform"
  // TODO: Can be accelerated but currently disabled until https://issues.chromium.org/issues/41491098 is resolved
  // or until we implement support for linear() easing.
  // "background-color"
]);
function pu(t, e, n, { delay: i = 0, duration: s = 300, repeat: o = 0, repeatType: r = "loop", ease: a = "easeInOut", times: l } = {}) {
  const u = { [e]: n };
  l && (u.offset = l);
  const c = or(a, s);
  return Array.isArray(c) && (u.easing = c), t.animate(u, {
    delay: i,
    duration: s,
    easing: Array.isArray(c) ? "linear" : c,
    fill: "both",
    iterations: o + 1,
    direction: r === "reverse" ? "alternate" : "normal"
  });
}
const mu = /* @__PURE__ */ bn(() => Object.hasOwnProperty.call(Element.prototype, "animate")), Se = 10, gu = 2e4;
function yu(t) {
  return jn(t.type) || t.type === "spring" || !rr(t.ease);
}
function vu(t, e) {
  const n = new Xn({
    ...e,
    keyframes: t,
    repeat: 0,
    delay: 0,
    isGenerator: !0
  });
  let i = { done: !1, value: t[0] };
  const s = [];
  let o = 0;
  for (; !i.done && o < gu; )
    i = n.sample(o), s.push(i.value), o += Se;
  return {
    times: void 0,
    keyframes: s,
    duration: o - Se,
    ease: "linear"
  };
}
const Ur = {
  anticipate: vr,
  backInOut: yr,
  circInOut: xr
};
function Tu(t) {
  return t in Ur;
}
class $i extends Fr {
  constructor(e) {
    super(e);
    const { name: n, motionValue: i, element: s, keyframes: o } = this.options;
    this.resolver = new kr(o, (r, a) => this.onKeyframesResolved(r, a), n, i, s), this.resolver.scheduleResolve();
  }
  initPlayback(e, n) {
    let { duration: i = 300, times: s, ease: o, type: r, motionValue: a, name: l, startTime: u } = this.options;
    if (!a.owner || !a.owner.current)
      return !1;
    if (typeof o == "string" && xe() && Tu(o) && (o = Ur[o]), yu(this.options)) {
      const { onComplete: h, onUpdate: d, motionValue: p, element: g, ...y } = this.options, b = vu(e, y);
      e = b.keyframes, e.length === 1 && (e[1] = e[0]), i = b.duration, s = b.times, o = b.ease, r = "keyframes";
    }
    const c = pu(a.owner.current, l, e, { ...this.options, duration: i, times: s, ease: o });
    return c.startTime = u ?? this.calcStartTime(), this.pendingTimeline ? (Ai(c, this.pendingTimeline), this.pendingTimeline = void 0) : c.onfinish = () => {
      const { onComplete: h } = this.options;
      a.set(Me(e, this.options, n)), h && h(), this.cancel(), this.resolveFinishedPromise();
    }, {
      animation: c,
      duration: i,
      times: s,
      type: r,
      ease: o,
      keyframes: e
    };
  }
  get duration() {
    const { resolved: e } = this;
    if (!e)
      return 0;
    const { duration: n } = e;
    return /* @__PURE__ */ at(n);
  }
  get time() {
    const { resolved: e } = this;
    if (!e)
      return 0;
    const { animation: n } = e;
    return /* @__PURE__ */ at(n.currentTime || 0);
  }
  set time(e) {
    const { resolved: n } = this;
    if (!n)
      return;
    const { animation: i } = n;
    i.currentTime = /* @__PURE__ */ st(e);
  }
  get speed() {
    const { resolved: e } = this;
    if (!e)
      return 1;
    const { animation: n } = e;
    return n.playbackRate;
  }
  set speed(e) {
    const { resolved: n } = this;
    if (!n)
      return;
    const { animation: i } = n;
    i.playbackRate = e;
  }
  get state() {
    const { resolved: e } = this;
    if (!e)
      return "idle";
    const { animation: n } = e;
    return n.playState;
  }
  get startTime() {
    const { resolved: e } = this;
    if (!e)
      return null;
    const { animation: n } = e;
    return n.startTime;
  }
  /**
   * Replace the default DocumentTimeline with another AnimationTimeline.
   * Currently used for scroll animations.
   */
  attachTimeline(e) {
    if (!this._resolved)
      this.pendingTimeline = e;
    else {
      const { resolved: n } = this;
      if (!n)
        return X;
      const { animation: i } = n;
      Ai(i, e);
    }
    return X;
  }
  play() {
    if (this.isStopped)
      return;
    const { resolved: e } = this;
    if (!e)
      return;
    const { animation: n } = e;
    n.playState === "finished" && this.updateFinishedPromise(), n.play();
  }
  pause() {
    const { resolved: e } = this;
    if (!e)
      return;
    const { animation: n } = e;
    n.pause();
  }
  stop() {
    if (this.resolver.cancel(), this.isStopped = !0, this.state === "idle")
      return;
    this.resolveFinishedPromise(), this.updateFinishedPromise();
    const { resolved: e } = this;
    if (!e)
      return;
    const { animation: n, keyframes: i, duration: s, type: o, ease: r, times: a } = e;
    if (n.playState === "idle" || n.playState === "finished")
      return;
    if (this.time) {
      const { motionValue: u, onUpdate: c, onComplete: h, element: d, ...p } = this.options, g = new Xn({
        ...p,
        keyframes: i,
        duration: s,
        type: o,
        ease: r,
        times: a,
        isGenerator: !0
      }), y = /* @__PURE__ */ st(this.time);
      u.setWithVelocity(g.sample(y - Se).value, g.sample(y).value, Se);
    }
    const { onStop: l } = this.options;
    l && l(), this.cancel();
  }
  complete() {
    const { resolved: e } = this;
    e && e.animation.finish();
  }
  cancel() {
    const { resolved: e } = this;
    e && e.animation.cancel();
  }
  static supports(e) {
    const { motionValue: n, name: i, repeatDelay: s, repeatType: o, damping: r, type: a } = e;
    if (!n || !n.owner || !(n.owner.current instanceof HTMLElement))
      return !1;
    const { onUpdate: l, transformTemplate: u } = n.owner.getProps();
    return mu() && i && du.has(i) && /**
     * If we're outputting values to onUpdate then we can't use WAAPI as there's
     * no way to read the value from WAAPI every frame.
     */
    !l && !u && !s && o !== "mirror" && r !== 0 && a !== "inertia";
  }
}
const xu = {
  type: "spring",
  stiffness: 500,
  damping: 25,
  restSpeed: 10
}, bu = (t) => ({
  type: "spring",
  stiffness: 550,
  damping: t === 0 ? 2 * Math.sqrt(550) : 30,
  restSpeed: 10
}), Pu = {
  type: "keyframes",
  duration: 0.8
}, Su = {
  type: "keyframes",
  ease: [0.25, 0.1, 0.35, 1],
  duration: 0.3
}, wu = (t, { keyframes: e }) => e.length > 2 ? Pu : bt.has(t) ? t.startsWith("scale") ? bu(e[1]) : xu : Su;
function Au({ when: t, delay: e, delayChildren: n, staggerChildren: i, staggerDirection: s, repeat: o, repeatType: r, repeatDelay: a, from: l, elapsed: u, ...c }) {
  return !!Object.keys(c).length;
}
const qn = (t, e, n, i = {}, s, o) => (r) => {
  const a = Fn(i, t) || {}, l = a.delay || i.delay || 0;
  let { elapsed: u = 0 } = i;
  u = u - /* @__PURE__ */ st(l);
  let c = {
    keyframes: Array.isArray(n) ? n : [null, n],
    ease: "easeOut",
    velocity: e.getVelocity(),
    ...a,
    delay: -u,
    onUpdate: (d) => {
      e.set(d), a.onUpdate && a.onUpdate(d);
    },
    onComplete: () => {
      r(), a.onComplete && a.onComplete();
    },
    name: t,
    motionValue: e,
    element: o ? void 0 : s
  };
  Au(a) || (c = {
    ...c,
    ...wu(t, c)
  }), c.duration && (c.duration = /* @__PURE__ */ st(c.duration)), c.repeatDelay && (c.repeatDelay = /* @__PURE__ */ st(c.repeatDelay)), c.from !== void 0 && (c.keyframes[0] = c.from);
  let h = !1;
  if ((c.type === !1 || c.duration === 0 && !c.repeatDelay) && (c.duration = 0, c.delay === 0 && (h = !0)), h && !o && e.get() !== void 0) {
    const d = Me(c.keyframes, a);
    if (d !== void 0)
      return O.update(() => {
        c.onUpdate(d), c.onComplete();
      }), new Ka([]);
  }
  return !o && $i.supports(c) ? new $i(c) : new Xn(c);
};
function Vu({ protectedKeys: t, needsAnimating: e }, n) {
  const i = t.hasOwnProperty(n) && e[n] !== !0;
  return e[n] = !1, i;
}
function $r(t, e, { delay: n = 0, transitionOverride: i, type: s } = {}) {
  var o;
  let { transition: r = t.getDefaultTransition(), transitionEnd: a, ...l } = e;
  i && (r = i);
  const u = [], c = s && t.animationState && t.animationState.getState()[s];
  for (const h in l) {
    const d = t.getValue(h, (o = t.latestValues[h]) !== null && o !== void 0 ? o : null), p = l[h];
    if (p === void 0 || c && Vu(c, h))
      continue;
    const g = {
      delay: n,
      ...Fn(r || {}, h)
    };
    let y = !1;
    if (window.MotionHandoffAnimation) {
      const v = hr(t);
      if (v) {
        const T = window.MotionHandoffAnimation(v, h, O);
        T !== null && (g.startTime = T, y = !0);
      }
    }
    rn(t, h), d.start(qn(h, d, p, t.shouldReduceMotion && cr.has(h) ? { type: !1 } : g, t, y));
    const b = d.animation;
    b && u.push(b);
  }
  return a && Promise.all(u).then(() => {
    O.update(() => {
      a && sl(t, a);
    });
  }), u;
}
function hn(t, e, n = {}) {
  var i;
  const s = De(t, e, n.type === "exit" ? (i = t.presenceContext) === null || i === void 0 ? void 0 : i.custom : void 0);
  let { transition: o = t.getDefaultTransition() || {} } = s || {};
  n.transitionOverride && (o = n.transitionOverride);
  const r = s ? () => Promise.all($r(t, s, n)) : () => Promise.resolve(), a = t.variantChildren && t.variantChildren.size ? (u = 0) => {
    const { delayChildren: c = 0, staggerChildren: h, staggerDirection: d } = o;
    return Eu(t, e, c + u, h, d, n);
  } : () => Promise.resolve(), { when: l } = o;
  if (l) {
    const [u, c] = l === "beforeChildren" ? [r, a] : [a, r];
    return u().then(() => c());
  } else
    return Promise.all([r(), a(n.delay)]);
}
function Eu(t, e, n = 0, i = 0, s = 1, o) {
  const r = [], a = (t.variantChildren.size - 1) * i, l = s === 1 ? (u = 0) => u * i : (u = 0) => a - u * i;
  return Array.from(t.variantChildren).sort(Ru).forEach((u, c) => {
    u.notify("AnimationStart", e), r.push(hn(u, e, {
      ...o,
      delay: n + l(c)
    }).then(() => u.notify("AnimationComplete", e)));
  }), Promise.all(r);
}
function Ru(t, e) {
  return t.sortNodePosition(e);
}
function Cu(t, e, n = {}) {
  t.notify("AnimationStart", e);
  let i;
  if (Array.isArray(e)) {
    const s = e.map((o) => hn(t, o, n));
    i = Promise.all(s);
  } else if (typeof e == "string")
    i = hn(t, e, n);
  else {
    const s = typeof e == "function" ? De(t, e, n.custom) : e;
    i = Promise.all($r(t, s, n));
  }
  return i.then(() => {
    t.notify("AnimationComplete", e);
  });
}
const Du = Sn.length;
function Wr(t) {
  if (!t)
    return;
  if (!t.isControllingVariants) {
    const n = t.parent ? Wr(t.parent) || {} : {};
    return t.props.initial !== void 0 && (n.initial = t.props.initial), n;
  }
  const e = {};
  for (let n = 0; n < Du; n++) {
    const i = Sn[n], s = t.props[i];
    (Zt(s) || s === !1) && (e[i] = s);
  }
  return e;
}
const Mu = [...Pn].reverse(), Lu = Pn.length;
function Ou(t) {
  return (e) => Promise.all(e.map(({ animation: n, options: i }) => Cu(t, n, i)));
}
function ku(t) {
  let e = Ou(t), n = Wi(), i = !0;
  const s = (l) => (u, c) => {
    var h;
    const d = De(t, c, l === "exit" ? (h = t.presenceContext) === null || h === void 0 ? void 0 : h.custom : void 0);
    if (d) {
      const { transition: p, transitionEnd: g, ...y } = d;
      u = { ...u, ...y, ...g };
    }
    return u;
  };
  function o(l) {
    e = l(t);
  }
  function r(l) {
    const { props: u } = t, c = Wr(t.parent) || {}, h = [], d = /* @__PURE__ */ new Set();
    let p = {}, g = 1 / 0;
    for (let b = 0; b < Lu; b++) {
      const v = Mu[b], T = n[v], P = u[v] !== void 0 ? u[v] : c[v], C = Zt(P), w = v === l ? T.isActive : null;
      w === !1 && (g = b);
      let M = P === c[v] && P !== u[v] && C;
      if (M && i && t.manuallyAnimateOnMount && (M = !1), T.protectedKeys = { ...p }, // If it isn't active and hasn't *just* been set as inactive
      !T.isActive && w === null || // If we didn't and don't have any defined prop for this animation type
      !P && !T.prevProp || // Or if the prop doesn't define an animation
      Re(P) || typeof P == "boolean")
        continue;
      const I = Fu(T.prevProp, P);
      let V = I || // If we're making this variant active, we want to always make it active
      v === l && T.isActive && !M && C || // If we removed a higher-priority variant (i is in reverse order)
      b > g && C, U = !1;
      const Y = Array.isArray(P) ? P : [P];
      let ut = Y.reduce(s(v), {});
      w === !1 && (ut = {});
      const { prevResolvedValues: It = {} } = T, nt = {
        ...It,
        ...ut
      }, it = (N) => {
        V = !0, d.has(N) && (U = !0, d.delete(N)), T.needsAnimating[N] = !0;
        const Z = t.getValue(N);
        Z && (Z.liveStyle = !1);
      };
      for (const N in nt) {
        const Z = ut[N], St = It[N];
        if (p.hasOwnProperty(N))
          continue;
        let wt = !1;
        en(Z) && en(St) ? wt = !nr(Z, St) : wt = Z !== St, wt ? Z != null ? it(N) : d.add(N) : Z !== void 0 && d.has(N) ? it(N) : T.protectedKeys[N] = !0;
      }
      T.prevProp = P, T.prevResolvedValues = ut, T.isActive && (p = { ...p, ...ut }), i && t.blockInitialAnimation && (V = !1), V && (!(M && I) || U) && h.push(...Y.map((N) => ({
        animation: N,
        options: { type: v }
      })));
    }
    if (d.size) {
      const b = {};
      d.forEach((v) => {
        const T = t.getBaseTarget(v), P = t.getValue(v);
        P && (P.liveStyle = !0), b[v] = T ?? null;
      }), h.push({ animation: b });
    }
    let y = !!h.length;
    return i && (u.initial === !1 || u.initial === u.animate) && !t.manuallyAnimateOnMount && (y = !1), i = !1, y ? e(h) : Promise.resolve();
  }
  function a(l, u) {
    var c;
    if (n[l].isActive === u)
      return Promise.resolve();
    (c = t.variantChildren) === null || c === void 0 || c.forEach((d) => {
      var p;
      return (p = d.animationState) === null || p === void 0 ? void 0 : p.setActive(l, u);
    }), n[l].isActive = u;
    const h = r(l);
    for (const d in n)
      n[d].protectedKeys = {};
    return h;
  }
  return {
    animateChanges: r,
    setActive: a,
    setAnimateFunction: o,
    getState: () => n,
    reset: () => {
      n = Wi(), i = !0;
    }
  };
}
function Fu(t, e) {
  return typeof e == "string" ? e !== t : Array.isArray(e) ? !nr(e, t) : !1;
}
function gt(t = !1) {
  return {
    isActive: t,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {}
  };
}
function Wi() {
  return {
    animate: gt(!0),
    whileInView: gt(),
    whileHover: gt(),
    whileTap: gt(),
    whileDrag: gt(),
    whileFocus: gt(),
    exit: gt()
  };
}
class pt {
  constructor(e) {
    this.isMounted = !1, this.node = e;
  }
  update() {
  }
}
class ju extends pt {
  /**
   * We dynamically generate the AnimationState manager as it contains a reference
   * to the underlying animation library. We only want to load that if we load this,
   * so people can optionally code split it out using the `m` component.
   */
  constructor(e) {
    super(e), e.animationState || (e.animationState = ku(e));
  }
  updateAnimationControlsSubscription() {
    const { animate: e } = this.node.getProps();
    Re(e) && (this.unmountControls = e.subscribe(this.node));
  }
  /**
   * Subscribe any provided AnimationControls to the component's VisualElement
   */
  mount() {
    this.updateAnimationControlsSubscription();
  }
  update() {
    const { animate: e } = this.node.getProps(), { animate: n } = this.node.prevProps || {};
    e !== n && this.updateAnimationControlsSubscription();
  }
  unmount() {
    var e;
    this.node.animationState.reset(), (e = this.unmountControls) === null || e === void 0 || e.call(this);
  }
}
let _u = 0;
class Bu extends pt {
  constructor() {
    super(...arguments), this.id = _u++;
  }
  update() {
    if (!this.node.presenceContext)
      return;
    const { isPresent: e, onExitComplete: n } = this.node.presenceContext, { isPresent: i } = this.node.prevPresenceContext || {};
    if (!this.node.animationState || e === i)
      return;
    const s = this.node.animationState.setActive("exit", !e);
    n && !e && s.then(() => n(this.id));
  }
  mount() {
    const { register: e } = this.node.presenceContext || {};
    e && (this.unmount = e(this.id));
  }
  unmount() {
  }
}
const Iu = {
  animation: {
    Feature: ju
  },
  exit: {
    Feature: Bu
  }
};
function ee(t, e, n, i = { passive: !0 }) {
  return t.addEventListener(e, n, i), () => t.removeEventListener(e, n);
}
function re(t) {
  return {
    point: {
      x: t.pageX,
      y: t.pageY
    }
  };
}
const Nu = (t) => (e) => Bn(e) && t(e, re(e));
function Ht(t, e, n, i) {
  return ee(t, e, Nu(n), i);
}
const Ki = (t, e) => Math.abs(t - e);
function Uu(t, e) {
  const n = Ki(t.x, e.x), i = Ki(t.y, e.y);
  return Math.sqrt(n ** 2 + i ** 2);
}
class Kr {
  constructor(e, n, { transformPagePoint: i, contextWindow: s, dragSnapToOrigin: o = !1 } = {}) {
    if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.updatePoint = () => {
      if (!(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      const h = He(this.lastMoveEventInfo, this.history), d = this.startEvent !== null, p = Uu(h.offset, { x: 0, y: 0 }) >= 3;
      if (!d && !p)
        return;
      const { point: g } = h, { timestamp: y } = $;
      this.history.push({ ...g, timestamp: y });
      const { onStart: b, onMove: v } = this.handlers;
      d || (b && b(this.lastMoveEvent, h), this.startEvent = this.lastMoveEvent), v && v(this.lastMoveEvent, h);
    }, this.handlePointerMove = (h, d) => {
      this.lastMoveEvent = h, this.lastMoveEventInfo = ze(d, this.transformPagePoint), O.update(this.updatePoint, !0);
    }, this.handlePointerUp = (h, d) => {
      this.end();
      const { onEnd: p, onSessionEnd: g, resumeAnimation: y } = this.handlers;
      if (this.dragSnapToOrigin && y && y(), !(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      const b = He(h.type === "pointercancel" ? this.lastMoveEventInfo : ze(d, this.transformPagePoint), this.history);
      this.startEvent && p && p(h, b), g && g(h, b);
    }, !Bn(e))
      return;
    this.dragSnapToOrigin = o, this.handlers = n, this.transformPagePoint = i, this.contextWindow = s || window;
    const r = re(e), a = ze(r, this.transformPagePoint), { point: l } = a, { timestamp: u } = $;
    this.history = [{ ...l, timestamp: u }];
    const { onSessionStart: c } = n;
    c && c(e, He(a, this.history)), this.removeListeners = se(Ht(this.contextWindow, "pointermove", this.handlePointerMove), Ht(this.contextWindow, "pointerup", this.handlePointerUp), Ht(this.contextWindow, "pointercancel", this.handlePointerUp));
  }
  updateHandlers(e) {
    this.handlers = e;
  }
  end() {
    this.removeListeners && this.removeListeners(), ht(this.updatePoint);
  }
}
function ze(t, e) {
  return e ? { point: e(t.point) } : t;
}
function Gi(t, e) {
  return { x: t.x - e.x, y: t.y - e.y };
}
function He({ point: t }, e) {
  return {
    point: t,
    delta: Gi(t, Gr(e)),
    offset: Gi(t, $u(e)),
    velocity: Wu(e, 0.1)
  };
}
function $u(t) {
  return t[0];
}
function Gr(t) {
  return t[t.length - 1];
}
function Wu(t, e) {
  if (t.length < 2)
    return { x: 0, y: 0 };
  let n = t.length - 1, i = null;
  const s = Gr(t);
  for (; n >= 0 && (i = t[n], !(s.timestamp - i.timestamp > /* @__PURE__ */ st(e))); )
    n--;
  if (!i)
    return { x: 0, y: 0 };
  const o = /* @__PURE__ */ at(s.timestamp - i.timestamp);
  if (o === 0)
    return { x: 0, y: 0 };
  const r = {
    x: (s.x - i.x) / o,
    y: (s.y - i.y) / o
  };
  return r.x === 1 / 0 && (r.x = 0), r.y === 1 / 0 && (r.y = 0), r;
}
const Yr = 1e-4, Ku = 1 - Yr, Gu = 1 + Yr, zr = 0.01, Yu = 0 - zr, zu = 0 + zr;
function q(t) {
  return t.max - t.min;
}
function Hu(t, e, n) {
  return Math.abs(t - e) <= n;
}
function Yi(t, e, n, i = 0.5) {
  t.origin = i, t.originPoint = F(e.min, e.max, t.origin), t.scale = q(n) / q(e), t.translate = F(n.min, n.max, t.origin) - t.originPoint, (t.scale >= Ku && t.scale <= Gu || isNaN(t.scale)) && (t.scale = 1), (t.translate >= Yu && t.translate <= zu || isNaN(t.translate)) && (t.translate = 0);
}
function Xt(t, e, n, i) {
  Yi(t.x, e.x, n.x, i ? i.originX : void 0), Yi(t.y, e.y, n.y, i ? i.originY : void 0);
}
function zi(t, e, n) {
  t.min = n.min + e.min, t.max = t.min + q(e);
}
function Xu(t, e, n) {
  zi(t.x, e.x, n.x), zi(t.y, e.y, n.y);
}
function Hi(t, e, n) {
  t.min = e.min - n.min, t.max = t.min + q(e);
}
function qt(t, e, n) {
  Hi(t.x, e.x, n.x), Hi(t.y, e.y, n.y);
}
function qu(t, { min: e, max: n }, i) {
  return e !== void 0 && t < e ? t = i ? F(e, t, i.min) : Math.max(t, e) : n !== void 0 && t > n && (t = i ? F(n, t, i.max) : Math.min(t, n)), t;
}
function Xi(t, e, n) {
  return {
    min: e !== void 0 ? t.min + e : void 0,
    max: n !== void 0 ? t.max + n - (t.max - t.min) : void 0
  };
}
function Zu(t, { top: e, left: n, bottom: i, right: s }) {
  return {
    x: Xi(t.x, n, s),
    y: Xi(t.y, e, i)
  };
}
function qi(t, e) {
  let n = e.min - t.min, i = e.max - t.max;
  return e.max - e.min < t.max - t.min && ([n, i] = [i, n]), { min: n, max: i };
}
function Ju(t, e) {
  return {
    x: qi(t.x, e.x),
    y: qi(t.y, e.y)
  };
}
function Qu(t, e) {
  let n = 0.5;
  const i = q(t), s = q(e);
  return s > i ? n = /* @__PURE__ */ Lt(e.min, e.max - i, t.min) : i > s && (n = /* @__PURE__ */ Lt(t.min, t.max - s, e.min)), lt(0, 1, n);
}
function tc(t, e) {
  const n = {};
  return e.min !== void 0 && (n.min = e.min - t.min), e.max !== void 0 && (n.max = e.max - t.min), n;
}
const dn = 0.35;
function ec(t = dn) {
  return t === !1 ? t = 0 : t === !0 && (t = dn), {
    x: Zi(t, "left", "right"),
    y: Zi(t, "top", "bottom")
  };
}
function Zi(t, e, n) {
  return {
    min: Ji(t, e),
    max: Ji(t, n)
  };
}
function Ji(t, e) {
  return typeof t == "number" ? t : t[e] || 0;
}
const Qi = () => ({
  translate: 0,
  scale: 1,
  origin: 0,
  originPoint: 0
}), Ct = () => ({
  x: Qi(),
  y: Qi()
}), ts = () => ({ min: 0, max: 0 }), _ = () => ({
  x: ts(),
  y: ts()
});
function tt(t) {
  return [t("x"), t("y")];
}
function Hr({ top: t, left: e, right: n, bottom: i }) {
  return {
    x: { min: e, max: n },
    y: { min: t, max: i }
  };
}
function nc({ x: t, y: e }) {
  return { top: e.min, right: t.max, bottom: e.max, left: t.min };
}
function ic(t, e) {
  if (!e)
    return t;
  const n = e({ x: t.left, y: t.top }), i = e({ x: t.right, y: t.bottom });
  return {
    top: n.y,
    left: n.x,
    bottom: i.y,
    right: i.x
  };
}
function Xe(t) {
  return t === void 0 || t === 1;
}
function pn({ scale: t, scaleX: e, scaleY: n }) {
  return !Xe(t) || !Xe(e) || !Xe(n);
}
function yt(t) {
  return pn(t) || Xr(t) || t.z || t.rotate || t.rotateX || t.rotateY || t.skewX || t.skewY;
}
function Xr(t) {
  return es(t.x) || es(t.y);
}
function es(t) {
  return t && t !== "0%";
}
function we(t, e, n) {
  const i = t - n, s = e * i;
  return n + s;
}
function ns(t, e, n, i, s) {
  return s !== void 0 && (t = we(t, s, i)), we(t, n, i) + e;
}
function mn(t, e = 0, n = 1, i, s) {
  t.min = ns(t.min, e, n, i, s), t.max = ns(t.max, e, n, i, s);
}
function qr(t, { x: e, y: n }) {
  mn(t.x, e.translate, e.scale, e.originPoint), mn(t.y, n.translate, n.scale, n.originPoint);
}
const is = 0.999999999999, ss = 1.0000000000001;
function sc(t, e, n, i = !1) {
  const s = n.length;
  if (!s)
    return;
  e.x = e.y = 1;
  let o, r;
  for (let a = 0; a < s; a++) {
    o = n[a], r = o.projectionDelta;
    const { visualElement: l } = o.options;
    l && l.props.style && l.props.style.display === "contents" || (i && o.options.layoutScroll && o.scroll && o !== o.root && Mt(t, {
      x: -o.scroll.offset.x,
      y: -o.scroll.offset.y
    }), r && (e.x *= r.x.scale, e.y *= r.y.scale, qr(t, r)), i && yt(o.latestValues) && Mt(t, o.latestValues));
  }
  e.x < ss && e.x > is && (e.x = 1), e.y < ss && e.y > is && (e.y = 1);
}
function Dt(t, e) {
  t.min = t.min + e, t.max = t.max + e;
}
function rs(t, e, n, i, s = 0.5) {
  const o = F(t.min, t.max, s);
  mn(t, e, n, o, i);
}
function Mt(t, e) {
  rs(t.x, e.x, e.scaleX, e.scale, e.originX), rs(t.y, e.y, e.scaleY, e.scale, e.originY);
}
function Zr(t, e) {
  return Hr(ic(t.getBoundingClientRect(), e));
}
function rc(t, e, n) {
  const i = Zr(t, n), { scroll: s } = e;
  return s && (Dt(i.x, s.offset.x), Dt(i.y, s.offset.y)), i;
}
const Jr = ({ current: t }) => t ? t.ownerDocument.defaultView : null, oc = /* @__PURE__ */ new WeakMap();
class ac {
  constructor(e) {
    this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = { x: 0, y: 0 }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = _(), this.visualElement = e;
  }
  start(e, { snapToCursor: n = !1 } = {}) {
    const { presenceContext: i } = this.visualElement;
    if (i && i.isPresent === !1)
      return;
    const s = (c) => {
      const { dragSnapToOrigin: h } = this.getProps();
      h ? this.pauseAnimation() : this.stopAnimation(), n && this.snapToCursor(re(c).point);
    }, o = (c, h) => {
      const { drag: d, dragPropagation: p, onDragStart: g } = this.getProps();
      if (d && !p && (this.openDragLock && this.openDragLock(), this.openDragLock = Qa(d), !this.openDragLock))
        return;
      this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), tt((b) => {
        let v = this.getAxisMotionValue(b).get() || 0;
        if (rt.test(v)) {
          const { projection: T } = this.visualElement;
          if (T && T.layout) {
            const P = T.layout.layoutBox[b];
            P && (v = q(P) * (parseFloat(v) / 100));
          }
        }
        this.originPoint[b] = v;
      }), g && O.postRender(() => g(c, h)), rn(this.visualElement, "transform");
      const { animationState: y } = this.visualElement;
      y && y.setActive("whileDrag", !0);
    }, r = (c, h) => {
      const { dragPropagation: d, dragDirectionLock: p, onDirectionLock: g, onDrag: y } = this.getProps();
      if (!d && !this.openDragLock)
        return;
      const { offset: b } = h;
      if (p && this.currentDirection === null) {
        this.currentDirection = lc(b), this.currentDirection !== null && g && g(this.currentDirection);
        return;
      }
      this.updateAxis("x", h.point, b), this.updateAxis("y", h.point, b), this.visualElement.render(), y && y(c, h);
    }, a = (c, h) => this.stop(c, h), l = () => tt((c) => {
      var h;
      return this.getAnimationState(c) === "paused" && ((h = this.getAxisMotionValue(c).animation) === null || h === void 0 ? void 0 : h.play());
    }), { dragSnapToOrigin: u } = this.getProps();
    this.panSession = new Kr(e, {
      onSessionStart: s,
      onStart: o,
      onMove: r,
      onSessionEnd: a,
      resumeAnimation: l
    }, {
      transformPagePoint: this.visualElement.getTransformPagePoint(),
      dragSnapToOrigin: u,
      contextWindow: Jr(this.visualElement)
    });
  }
  stop(e, n) {
    const i = this.isDragging;
    if (this.cancel(), !i)
      return;
    const { velocity: s } = n;
    this.startAnimation(s);
    const { onDragEnd: o } = this.getProps();
    o && O.postRender(() => o(e, n));
  }
  cancel() {
    this.isDragging = !1;
    const { projection: e, animationState: n } = this.visualElement;
    e && (e.isAnimationBlocked = !1), this.panSession && this.panSession.end(), this.panSession = void 0;
    const { dragPropagation: i } = this.getProps();
    !i && this.openDragLock && (this.openDragLock(), this.openDragLock = null), n && n.setActive("whileDrag", !1);
  }
  updateAxis(e, n, i) {
    const { drag: s } = this.getProps();
    if (!i || !he(e, s, this.currentDirection))
      return;
    const o = this.getAxisMotionValue(e);
    let r = this.originPoint[e] + i[e];
    this.constraints && this.constraints[e] && (r = qu(r, this.constraints[e], this.elastic[e])), o.set(r);
  }
  resolveConstraints() {
    var e;
    const { dragConstraints: n, dragElastic: i } = this.getProps(), s = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : (e = this.visualElement.projection) === null || e === void 0 ? void 0 : e.layout, o = this.constraints;
    n && Et(n) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : n && s ? this.constraints = Zu(s.layoutBox, n) : this.constraints = !1, this.elastic = ec(i), o !== this.constraints && s && this.constraints && !this.hasMutatedConstraints && tt((r) => {
      this.constraints !== !1 && this.getAxisMotionValue(r) && (this.constraints[r] = tc(s.layoutBox[r], this.constraints[r]));
    });
  }
  resolveRefConstraints() {
    const { dragConstraints: e, onMeasureDragConstraints: n } = this.getProps();
    if (!e || !Et(e))
      return !1;
    const i = e.current;
    ft(i !== null, "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.");
    const { projection: s } = this.visualElement;
    if (!s || !s.layout)
      return !1;
    const o = rc(i, s.root, this.visualElement.getTransformPagePoint());
    let r = Ju(s.layout.layoutBox, o);
    if (n) {
      const a = n(nc(r));
      this.hasMutatedConstraints = !!a, a && (r = Hr(a));
    }
    return r;
  }
  startAnimation(e) {
    const { drag: n, dragMomentum: i, dragElastic: s, dragTransition: o, dragSnapToOrigin: r, onDragTransitionEnd: a } = this.getProps(), l = this.constraints || {}, u = tt((c) => {
      if (!he(c, n, this.currentDirection))
        return;
      let h = l && l[c] || {};
      r && (h = { min: 0, max: 0 });
      const d = s ? 200 : 1e6, p = s ? 40 : 1e7, g = {
        type: "inertia",
        velocity: i ? e[c] : 0,
        bounceStiffness: d,
        bounceDamping: p,
        timeConstant: 750,
        restDelta: 1,
        restSpeed: 10,
        ...o,
        ...h
      };
      return this.startAxisValueAnimation(c, g);
    });
    return Promise.all(u).then(a);
  }
  startAxisValueAnimation(e, n) {
    const i = this.getAxisMotionValue(e);
    return rn(this.visualElement, e), i.start(qn(e, i, 0, n, this.visualElement, !1));
  }
  stopAnimation() {
    tt((e) => this.getAxisMotionValue(e).stop());
  }
  pauseAnimation() {
    tt((e) => {
      var n;
      return (n = this.getAxisMotionValue(e).animation) === null || n === void 0 ? void 0 : n.pause();
    });
  }
  getAnimationState(e) {
    var n;
    return (n = this.getAxisMotionValue(e).animation) === null || n === void 0 ? void 0 : n.state;
  }
  /**
   * Drag works differently depending on which props are provided.
   *
   * - If _dragX and _dragY are provided, we output the gesture delta directly to those motion values.
   * - Otherwise, we apply the delta to the x/y motion values.
   */
  getAxisMotionValue(e) {
    const n = `_drag${e.toUpperCase()}`, i = this.visualElement.getProps(), s = i[n];
    return s || this.visualElement.getValue(e, (i.initial ? i.initial[e] : void 0) || 0);
  }
  snapToCursor(e) {
    tt((n) => {
      const { drag: i } = this.getProps();
      if (!he(n, i, this.currentDirection))
        return;
      const { projection: s } = this.visualElement, o = this.getAxisMotionValue(n);
      if (s && s.layout) {
        const { min: r, max: a } = s.layout.layoutBox[n];
        o.set(e[n] - F(r, a, 0.5));
      }
    });
  }
  /**
   * When the viewport resizes we want to check if the measured constraints
   * have changed and, if so, reposition the element within those new constraints
   * relative to where it was before the resize.
   */
  scalePositionWithinConstraints() {
    if (!this.visualElement.current)
      return;
    const { drag: e, dragConstraints: n } = this.getProps(), { projection: i } = this.visualElement;
    if (!Et(n) || !i || !this.constraints)
      return;
    this.stopAnimation();
    const s = { x: 0, y: 0 };
    tt((r) => {
      const a = this.getAxisMotionValue(r);
      if (a && this.constraints !== !1) {
        const l = a.get();
        s[r] = Qu({ min: l, max: l }, this.constraints[r]);
      }
    });
    const { transformTemplate: o } = this.visualElement.getProps();
    this.visualElement.current.style.transform = o ? o({}, "") : "none", i.root && i.root.updateScroll(), i.updateLayout(), this.resolveConstraints(), tt((r) => {
      if (!he(r, e, null))
        return;
      const a = this.getAxisMotionValue(r), { min: l, max: u } = this.constraints[r];
      a.set(F(l, u, s[r]));
    });
  }
  addListeners() {
    if (!this.visualElement.current)
      return;
    oc.set(this.visualElement, this);
    const e = this.visualElement.current, n = Ht(e, "pointerdown", (l) => {
      const { drag: u, dragListener: c = !0 } = this.getProps();
      u && c && this.start(l);
    }), i = () => {
      const { dragConstraints: l } = this.getProps();
      Et(l) && l.current && (this.constraints = this.resolveRefConstraints());
    }, { projection: s } = this.visualElement, o = s.addEventListener("measure", i);
    s && !s.layout && (s.root && s.root.updateScroll(), s.updateLayout()), O.read(i);
    const r = ee(window, "resize", () => this.scalePositionWithinConstraints()), a = s.addEventListener("didUpdate", ({ delta: l, hasLayoutChanged: u }) => {
      this.isDragging && u && (tt((c) => {
        const h = this.getAxisMotionValue(c);
        h && (this.originPoint[c] += l[c].translate, h.set(h.get() + l[c].translate));
      }), this.visualElement.render());
    });
    return () => {
      r(), n(), o(), a && a();
    };
  }
  getProps() {
    const e = this.visualElement.getProps(), { drag: n = !1, dragDirectionLock: i = !1, dragPropagation: s = !1, dragConstraints: o = !1, dragElastic: r = dn, dragMomentum: a = !0 } = e;
    return {
      ...e,
      drag: n,
      dragDirectionLock: i,
      dragPropagation: s,
      dragConstraints: o,
      dragElastic: r,
      dragMomentum: a
    };
  }
}
function he(t, e, n) {
  return (e === !0 || e === t) && (n === null || n === t);
}
function lc(t, e = 10) {
  let n = null;
  return Math.abs(t.y) > e ? n = "y" : Math.abs(t.x) > e && (n = "x"), n;
}
class uc extends pt {
  constructor(e) {
    super(e), this.removeGroupControls = X, this.removeListeners = X, this.controls = new ac(e);
  }
  mount() {
    const { dragControls: e } = this.node.getProps();
    e && (this.removeGroupControls = e.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || X;
  }
  unmount() {
    this.removeGroupControls(), this.removeListeners();
  }
}
const os = (t) => (e, n) => {
  t && O.postRender(() => t(e, n));
};
class cc extends pt {
  constructor() {
    super(...arguments), this.removePointerDownListener = X;
  }
  onPointerDown(e) {
    this.session = new Kr(e, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      contextWindow: Jr(this.node)
    });
  }
  createPanHandlers() {
    const { onPanSessionStart: e, onPanStart: n, onPan: i, onPanEnd: s } = this.node.getProps();
    return {
      onSessionStart: os(e),
      onStart: os(n),
      onMove: i,
      onEnd: (o, r) => {
        delete this.session, s && O.postRender(() => s(o, r));
      }
    };
  }
  mount() {
    this.removePointerDownListener = Ht(this.node.current, "pointerdown", (e) => this.onPointerDown(e));
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    this.removePointerDownListener(), this.session && this.session.end();
  }
}
const ge = {
  /**
   * Global flag as to whether the tree has animated since the last time
   * we resized the window
   */
  hasAnimatedSinceResize: !0,
  /**
   * We set this to true once, on the first update. Any nodes added to the tree beyond that
   * update will be given a `data-projection-id` attribute.
   */
  hasEverUpdated: !1
};
function as(t, e) {
  return e.max === e.min ? 0 : t / (e.max - e.min) * 100;
}
const Wt = {
  correct: (t, e) => {
    if (!e.target)
      return t;
    if (typeof t == "string")
      if (S.test(t))
        t = parseFloat(t);
      else
        return t;
    const n = as(t, e.target.x), i = as(t, e.target.y);
    return `${n}% ${i}%`;
  }
}, fc = {
  correct: (t, { treeScale: e, projectionDelta: n }) => {
    const i = t, s = dt.parse(t);
    if (s.length > 5)
      return i;
    const o = dt.createTransformer(t), r = typeof s[0] != "number" ? 1 : 0, a = n.x.scale * e.x, l = n.y.scale * e.y;
    s[0 + r] /= a, s[1 + r] /= l;
    const u = F(a, l, 0.5);
    return typeof s[2 + r] == "number" && (s[2 + r] /= u), typeof s[3 + r] == "number" && (s[3 + r] /= u), o(s);
  }
};
class hc extends Wo {
  /**
   * This only mounts projection nodes for components that
   * need measuring, we might want to do it for all components
   * in order to incorporate transforms
   */
  componentDidMount() {
    const { visualElement: e, layoutGroup: n, switchLayoutGroup: i, layoutId: s } = this.props, { projection: o } = e;
    La(dc), o && (n.group && n.group.add(o), i && i.register && s && i.register(o), o.root.didUpdate(), o.addEventListener("animationComplete", () => {
      this.safeToRemove();
    }), o.setOptions({
      ...o.options,
      onExitComplete: () => this.safeToRemove()
    })), ge.hasEverUpdated = !0;
  }
  getSnapshotBeforeUpdate(e) {
    const { layoutDependency: n, visualElement: i, drag: s, isPresent: o } = this.props, r = i.projection;
    return r && (r.isPresent = o, s || e.layoutDependency !== n || n === void 0 ? r.willUpdate() : this.safeToRemove(), e.isPresent !== o && (o ? r.promote() : r.relegate() || O.postRender(() => {
      const a = r.getStack();
      (!a || !a.members.length) && this.safeToRemove();
    }))), null;
  }
  componentDidUpdate() {
    const { projection: e } = this.props.visualElement;
    e && (e.root.didUpdate(), An.postRender(() => {
      !e.currentAnimation && e.isLead() && this.safeToRemove();
    }));
  }
  componentWillUnmount() {
    const { visualElement: e, layoutGroup: n, switchLayoutGroup: i } = this.props, { projection: s } = e;
    s && (s.scheduleCheckAfterUnmount(), n && n.group && n.group.remove(s), i && i.deregister && i.deregister(s));
  }
  safeToRemove() {
    const { safeToRemove: e } = this.props;
    e && e();
  }
  render() {
    return null;
  }
}
function Qr(t) {
  const [e, n] = zo(), i = H(js);
  return ye.jsx(hc, { ...t, layoutGroup: i, switchLayoutGroup: H(Ws), isPresent: e, safeToRemove: n });
}
const dc = {
  borderRadius: {
    ...Wt,
    applyTo: [
      "borderTopLeftRadius",
      "borderTopRightRadius",
      "borderBottomLeftRadius",
      "borderBottomRightRadius"
    ]
  },
  borderTopLeftRadius: Wt,
  borderTopRightRadius: Wt,
  borderBottomLeftRadius: Wt,
  borderBottomRightRadius: Wt,
  boxShadow: fc
};
function pc(t, e, n) {
  const i = K(t) ? t : Qt(t);
  return i.start(qn("", i, e, n)), i.animation;
}
function mc(t) {
  return t instanceof SVGElement && t.tagName !== "svg";
}
const gc = (t, e) => t.depth - e.depth;
class yc {
  constructor() {
    this.children = [], this.isDirty = !1;
  }
  add(e) {
    In(this.children, e), this.isDirty = !0;
  }
  remove(e) {
    Nn(this.children, e), this.isDirty = !0;
  }
  forEach(e) {
    this.isDirty && this.children.sort(gc), this.isDirty = !1, this.children.forEach(e);
  }
}
function vc(t, e) {
  const n = ot.now(), i = ({ timestamp: s }) => {
    const o = s - n;
    o >= e && (ht(i), t(o - e));
  };
  return O.read(i, !0), () => ht(i);
}
const to = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"], Tc = to.length, ls = (t) => typeof t == "string" ? parseFloat(t) : t, us = (t) => typeof t == "number" || S.test(t);
function xc(t, e, n, i, s, o) {
  s ? (t.opacity = F(
    0,
    // TODO Reinstate this if only child
    n.opacity !== void 0 ? n.opacity : 1,
    bc(i)
  ), t.opacityExit = F(e.opacity !== void 0 ? e.opacity : 1, 0, Pc(i))) : o && (t.opacity = F(e.opacity !== void 0 ? e.opacity : 1, n.opacity !== void 0 ? n.opacity : 1, i));
  for (let r = 0; r < Tc; r++) {
    const a = `border${to[r]}Radius`;
    let l = cs(e, a), u = cs(n, a);
    if (l === void 0 && u === void 0)
      continue;
    l || (l = 0), u || (u = 0), l === 0 || u === 0 || us(l) === us(u) ? (t[a] = Math.max(F(ls(l), ls(u), i), 0), (rt.test(u) || rt.test(l)) && (t[a] += "%")) : t[a] = u;
  }
  (e.rotate || n.rotate) && (t.rotate = F(e.rotate || 0, n.rotate || 0, i));
}
function cs(t, e) {
  return t[e] !== void 0 ? t[e] : t.borderRadius;
}
const bc = /* @__PURE__ */ eo(0, 0.5, Tr), Pc = /* @__PURE__ */ eo(0.5, 0.95, X);
function eo(t, e, n) {
  return (i) => i < t ? 0 : i > e ? 1 : n(/* @__PURE__ */ Lt(t, e, i));
}
function fs(t, e) {
  t.min = e.min, t.max = e.max;
}
function Q(t, e) {
  fs(t.x, e.x), fs(t.y, e.y);
}
function hs(t, e) {
  t.translate = e.translate, t.scale = e.scale, t.originPoint = e.originPoint, t.origin = e.origin;
}
function ds(t, e, n, i, s) {
  return t -= e, t = we(t, 1 / n, i), s !== void 0 && (t = we(t, 1 / s, i)), t;
}
function Sc(t, e = 0, n = 1, i = 0.5, s, o = t, r = t) {
  if (rt.test(e) && (e = parseFloat(e), e = F(r.min, r.max, e / 100) - r.min), typeof e != "number")
    return;
  let a = F(o.min, o.max, i);
  t === o && (a -= e), t.min = ds(t.min, e, n, a, s), t.max = ds(t.max, e, n, a, s);
}
function ps(t, e, [n, i, s], o, r) {
  Sc(t, e[n], e[i], e[s], e.scale, o, r);
}
const wc = ["x", "scaleX", "originX"], Ac = ["y", "scaleY", "originY"];
function ms(t, e, n, i) {
  ps(t.x, e, wc, n ? n.x : void 0, i ? i.x : void 0), ps(t.y, e, Ac, n ? n.y : void 0, i ? i.y : void 0);
}
function gs(t) {
  return t.translate === 0 && t.scale === 1;
}
function no(t) {
  return gs(t.x) && gs(t.y);
}
function ys(t, e) {
  return t.min === e.min && t.max === e.max;
}
function Vc(t, e) {
  return ys(t.x, e.x) && ys(t.y, e.y);
}
function vs(t, e) {
  return Math.round(t.min) === Math.round(e.min) && Math.round(t.max) === Math.round(e.max);
}
function io(t, e) {
  return vs(t.x, e.x) && vs(t.y, e.y);
}
function Ts(t) {
  return q(t.x) / q(t.y);
}
function xs(t, e) {
  return t.translate === e.translate && t.scale === e.scale && t.originPoint === e.originPoint;
}
class Ec {
  constructor() {
    this.members = [];
  }
  add(e) {
    In(this.members, e), e.scheduleRender();
  }
  remove(e) {
    if (Nn(this.members, e), e === this.prevLead && (this.prevLead = void 0), e === this.lead) {
      const n = this.members[this.members.length - 1];
      n && this.promote(n);
    }
  }
  relegate(e) {
    const n = this.members.findIndex((s) => e === s);
    if (n === 0)
      return !1;
    let i;
    for (let s = n; s >= 0; s--) {
      const o = this.members[s];
      if (o.isPresent !== !1) {
        i = o;
        break;
      }
    }
    return i ? (this.promote(i), !0) : !1;
  }
  promote(e, n) {
    const i = this.lead;
    if (e !== i && (this.prevLead = i, this.lead = e, e.show(), i)) {
      i.instance && i.scheduleRender(), e.scheduleRender(), e.resumeFrom = i, n && (e.resumeFrom.preserveOpacity = !0), i.snapshot && (e.snapshot = i.snapshot, e.snapshot.latestValues = i.animationValues || i.latestValues), e.root && e.root.isUpdating && (e.isLayoutDirty = !0);
      const { crossfade: s } = e.options;
      s === !1 && i.hide();
    }
  }
  exitAnimationComplete() {
    this.members.forEach((e) => {
      const { options: n, resumingFrom: i } = e;
      n.onExitComplete && n.onExitComplete(), i && i.options.onExitComplete && i.options.onExitComplete();
    });
  }
  scheduleRender() {
    this.members.forEach((e) => {
      e.instance && e.scheduleRender(!1);
    });
  }
  /**
   * Clear any leads that have been removed this render to prevent them from being
   * used in future animations and to prevent memory leaks
   */
  removeLeadSnapshot() {
    this.lead && this.lead.snapshot && (this.lead.snapshot = void 0);
  }
}
function Rc(t, e, n) {
  let i = "";
  const s = t.x.translate / e.x, o = t.y.translate / e.y, r = (n == null ? void 0 : n.z) || 0;
  if ((s || o || r) && (i = `translate3d(${s}px, ${o}px, ${r}px) `), (e.x !== 1 || e.y !== 1) && (i += `scale(${1 / e.x}, ${1 / e.y}) `), n) {
    const { transformPerspective: u, rotate: c, rotateX: h, rotateY: d, skewX: p, skewY: g } = n;
    u && (i = `perspective(${u}px) ${i}`), c && (i += `rotate(${c}deg) `), h && (i += `rotateX(${h}deg) `), d && (i += `rotateY(${d}deg) `), p && (i += `skewX(${p}deg) `), g && (i += `skewY(${g}deg) `);
  }
  const a = t.x.scale * e.x, l = t.y.scale * e.y;
  return (a !== 1 || l !== 1) && (i += `scale(${a}, ${l})`), i || "none";
}
const vt = {
  type: "projectionFrame",
  totalNodes: 0,
  resolvedTargetDeltas: 0,
  recalculatedProjection: 0
}, Yt = typeof window < "u" && window.MotionDebug !== void 0, qe = ["", "X", "Y", "Z"], Cc = { visibility: "hidden" }, bs = 1e3;
let Dc = 0;
function Ze(t, e, n, i) {
  const { latestValues: s } = e;
  s[t] && (n[t] = s[t], e.setStaticValue(t, 0), i && (i[t] = 0));
}
function so(t) {
  if (t.hasCheckedOptimisedAppear = !0, t.root === t)
    return;
  const { visualElement: e } = t.options;
  if (!e)
    return;
  const n = hr(e);
  if (window.MotionHasOptimisedAnimation(n, "transform")) {
    const { layout: s, layoutId: o } = t.options;
    window.MotionCancelOptimisedAnimation(n, "transform", O, !(s || o));
  }
  const { parent: i } = t;
  i && !i.hasCheckedOptimisedAppear && so(i);
}
function ro({ attachResizeListener: t, defaultParent: e, measureScroll: n, checkIsScrollRoot: i, resetTransform: s }) {
  return class {
    constructor(r = {}, a = e == null ? void 0 : e()) {
      this.id = Dc++, this.animationId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = { x: 1, y: 1 }, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = !1, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
        this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots());
      }, this.updateProjection = () => {
        this.projectionUpdateScheduled = !1, Yt && (vt.totalNodes = vt.resolvedTargetDeltas = vt.recalculatedProjection = 0), this.nodes.forEach(Oc), this.nodes.forEach(Bc), this.nodes.forEach(Ic), this.nodes.forEach(kc), Yt && window.MotionDebug.record(vt);
      }, this.resolvedRelativeTargetAt = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.latestValues = r, this.root = a ? a.root || a : this, this.path = a ? [...a.path, a] : [], this.parent = a, this.depth = a ? a.depth + 1 : 0;
      for (let l = 0; l < this.path.length; l++)
        this.path[l].shouldResetTransform = !0;
      this.root === this && (this.nodes = new yc());
    }
    addEventListener(r, a) {
      return this.eventHandlers.has(r) || this.eventHandlers.set(r, new Un()), this.eventHandlers.get(r).add(a);
    }
    notifyListeners(r, ...a) {
      const l = this.eventHandlers.get(r);
      l && l.notify(...a);
    }
    hasListeners(r) {
      return this.eventHandlers.has(r);
    }
    /**
     * Lifecycles
     */
    mount(r, a = this.root.hasTreeAnimated) {
      if (this.instance)
        return;
      this.isSVG = mc(r), this.instance = r;
      const { layoutId: l, layout: u, visualElement: c } = this.options;
      if (c && !c.current && c.mount(r), this.root.nodes.add(this), this.parent && this.parent.children.add(this), a && (u || l) && (this.isLayoutDirty = !0), t) {
        let h;
        const d = () => this.root.updateBlockedByResize = !1;
        t(r, () => {
          this.root.updateBlockedByResize = !0, h && h(), h = vc(d, 250), ge.hasAnimatedSinceResize && (ge.hasAnimatedSinceResize = !1, this.nodes.forEach(Ss));
        });
      }
      l && this.root.registerSharedNode(l, this), this.options.animate !== !1 && c && (l || u) && this.addEventListener("didUpdate", ({ delta: h, hasLayoutChanged: d, hasRelativeTargetChanged: p, layout: g }) => {
        if (this.isTreeAnimationBlocked()) {
          this.target = void 0, this.relativeTarget = void 0;
          return;
        }
        const y = this.options.transition || c.getDefaultTransition() || Kc, { onLayoutAnimationStart: b, onLayoutAnimationComplete: v } = c.getProps(), T = !this.targetLayout || !io(this.targetLayout, g) || p, P = !d && p;
        if (this.options.layoutRoot || this.resumeFrom && this.resumeFrom.instance || P || d && (T || !this.currentAnimation)) {
          this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0), this.setAnimationOrigin(h, P);
          const C = {
            ...Fn(y, "layout"),
            onPlay: b,
            onComplete: v
          };
          (c.shouldReduceMotion || this.options.layoutRoot) && (C.delay = 0, C.type = !1), this.startAnimation(C);
        } else
          d || Ss(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
        this.targetLayout = g;
      });
    }
    unmount() {
      this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
      const r = this.getStack();
      r && r.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, ht(this.updateProjection);
    }
    // only on the root
    blockUpdate() {
      this.updateManuallyBlocked = !0;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = !1;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    isTreeAnimationBlocked() {
      return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || !1;
    }
    // Note: currently only running on root node
    startUpdate() {
      this.isUpdateBlocked() || (this.isUpdating = !0, this.nodes && this.nodes.forEach(Nc), this.animationId++);
    }
    getTransformTemplate() {
      const { visualElement: r } = this.options;
      return r && r.getProps().transformTemplate;
    }
    willUpdate(r = !0) {
      if (this.root.hasTreeAnimated = !0, this.root.isUpdateBlocked()) {
        this.options.onExitComplete && this.options.onExitComplete();
        return;
      }
      if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && so(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty)
        return;
      this.isLayoutDirty = !0;
      for (let c = 0; c < this.path.length; c++) {
        const h = this.path[c];
        h.shouldResetTransform = !0, h.updateScroll("snapshot"), h.options.layoutRoot && h.willUpdate(!1);
      }
      const { layoutId: a, layout: l } = this.options;
      if (a === void 0 && !l)
        return;
      const u = this.getTransformTemplate();
      this.prevTransformTemplateValue = u ? u(this.latestValues, "") : void 0, this.updateSnapshot(), r && this.notifyListeners("willUpdate");
    }
    update() {
      if (this.updateScheduled = !1, this.isUpdateBlocked()) {
        this.unblockUpdate(), this.clearAllSnapshots(), this.nodes.forEach(Ps);
        return;
      }
      this.isUpdating || this.nodes.forEach(jc), this.isUpdating = !1, this.nodes.forEach(_c), this.nodes.forEach(Mc), this.nodes.forEach(Lc), this.clearAllSnapshots();
      const a = ot.now();
      $.delta = lt(0, 1e3 / 60, a - $.timestamp), $.timestamp = a, $.isProcessing = !0, Ue.update.process($), Ue.preRender.process($), Ue.render.process($), $.isProcessing = !1;
    }
    didUpdate() {
      this.updateScheduled || (this.updateScheduled = !0, An.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.nodes.forEach(Fc), this.sharedNodes.forEach(Uc);
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, O.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      O.postRender(() => {
        this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
      });
    }
    /**
     * Update measurements
     */
    updateSnapshot() {
      this.snapshot || !this.instance || (this.snapshot = this.measure());
    }
    updateLayout() {
      if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty))
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let l = 0; l < this.path.length; l++)
          this.path[l].updateScroll();
      const r = this.layout;
      this.layout = this.measure(!1), this.layoutCorrected = _(), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
      const { visualElement: a } = this.options;
      a && a.notify("LayoutMeasure", this.layout.layoutBox, r ? r.layoutBox : void 0);
    }
    updateScroll(r = "measure") {
      let a = !!(this.options.layoutScroll && this.instance);
      if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === r && (a = !1), a) {
        const l = i(this.instance);
        this.scroll = {
          animationId: this.root.animationId,
          phase: r,
          isRoot: l,
          offset: n(this.instance),
          wasRoot: this.scroll ? this.scroll.isRoot : l
        };
      }
    }
    resetTransform() {
      if (!s)
        return;
      const r = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout, a = this.projectionDelta && !no(this.projectionDelta), l = this.getTransformTemplate(), u = l ? l(this.latestValues, "") : void 0, c = u !== this.prevTransformTemplateValue;
      r && (a || yt(this.latestValues) || c) && (s(this.instance, u), this.shouldResetTransform = !1, this.scheduleRender());
    }
    measure(r = !0) {
      const a = this.measurePageBox();
      let l = this.removeElementScroll(a);
      return r && (l = this.removeTransform(l)), Gc(l), {
        animationId: this.root.animationId,
        measuredBox: a,
        layoutBox: l,
        latestValues: {},
        source: this.id
      };
    }
    measurePageBox() {
      var r;
      const { visualElement: a } = this.options;
      if (!a)
        return _();
      const l = a.measureViewportBox();
      if (!(((r = this.scroll) === null || r === void 0 ? void 0 : r.wasRoot) || this.path.some(Yc))) {
        const { scroll: c } = this.root;
        c && (Dt(l.x, c.offset.x), Dt(l.y, c.offset.y));
      }
      return l;
    }
    removeElementScroll(r) {
      var a;
      const l = _();
      if (Q(l, r), !((a = this.scroll) === null || a === void 0) && a.wasRoot)
        return l;
      for (let u = 0; u < this.path.length; u++) {
        const c = this.path[u], { scroll: h, options: d } = c;
        c !== this.root && h && d.layoutScroll && (h.wasRoot && Q(l, r), Dt(l.x, h.offset.x), Dt(l.y, h.offset.y));
      }
      return l;
    }
    applyTransform(r, a = !1) {
      const l = _();
      Q(l, r);
      for (let u = 0; u < this.path.length; u++) {
        const c = this.path[u];
        !a && c.options.layoutScroll && c.scroll && c !== c.root && Mt(l, {
          x: -c.scroll.offset.x,
          y: -c.scroll.offset.y
        }), yt(c.latestValues) && Mt(l, c.latestValues);
      }
      return yt(this.latestValues) && Mt(l, this.latestValues), l;
    }
    removeTransform(r) {
      const a = _();
      Q(a, r);
      for (let l = 0; l < this.path.length; l++) {
        const u = this.path[l];
        if (!u.instance || !yt(u.latestValues))
          continue;
        pn(u.latestValues) && u.updateSnapshot();
        const c = _(), h = u.measurePageBox();
        Q(c, h), ms(a, u.latestValues, u.snapshot ? u.snapshot.layoutBox : void 0, c);
      }
      return yt(this.latestValues) && ms(a, this.latestValues), a;
    }
    setTargetDelta(r) {
      this.targetDelta = r, this.root.scheduleUpdateProjection(), this.isProjectionDirty = !0;
    }
    setOptions(r) {
      this.options = {
        ...this.options,
        ...r,
        crossfade: r.crossfade !== void 0 ? r.crossfade : !0
      };
    }
    clearMeasurements() {
      this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = !1;
    }
    forceRelativeParentToResolveTarget() {
      this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== $.timestamp && this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(r = !1) {
      var a;
      const l = this.getLead();
      this.isProjectionDirty || (this.isProjectionDirty = l.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = l.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = l.isSharedProjectionDirty);
      const u = !!this.resumingFrom || this !== l;
      if (!(r || u && this.isSharedProjectionDirty || this.isProjectionDirty || !((a = this.parent) === null || a === void 0) && a.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize))
        return;
      const { layout: h, layoutId: d } = this.options;
      if (!(!this.layout || !(h || d))) {
        if (this.resolvedRelativeTargetAt = $.timestamp, !this.targetDelta && !this.relativeTarget) {
          const p = this.getClosestProjectingParent();
          p && p.layout && this.animationProgress !== 1 ? (this.relativeParent = p, this.forceRelativeParentToResolveTarget(), this.relativeTarget = _(), this.relativeTargetOrigin = _(), qt(this.relativeTargetOrigin, this.layout.layoutBox, p.layout.layoutBox), Q(this.relativeTarget, this.relativeTargetOrigin)) : this.relativeParent = this.relativeTarget = void 0;
        }
        if (!(!this.relativeTarget && !this.targetDelta)) {
          if (this.target || (this.target = _(), this.targetWithTransforms = _()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), Xu(this.target, this.relativeTarget, this.relativeParent.target)) : this.targetDelta ? (this.resumingFrom ? this.target = this.applyTransform(this.layout.layoutBox) : Q(this.target, this.layout.layoutBox), qr(this.target, this.targetDelta)) : Q(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget) {
            this.attemptToResolveRelativeTarget = !1;
            const p = this.getClosestProjectingParent();
            p && !!p.resumingFrom == !!this.resumingFrom && !p.options.layoutScroll && p.target && this.animationProgress !== 1 ? (this.relativeParent = p, this.forceRelativeParentToResolveTarget(), this.relativeTarget = _(), this.relativeTargetOrigin = _(), qt(this.relativeTargetOrigin, this.target, p.target), Q(this.relativeTarget, this.relativeTargetOrigin)) : this.relativeParent = this.relativeTarget = void 0;
          }
          Yt && vt.resolvedTargetDeltas++;
        }
      }
    }
    getClosestProjectingParent() {
      if (!(!this.parent || pn(this.parent.latestValues) || Xr(this.parent.latestValues)))
        return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
    }
    calcProjection() {
      var r;
      const a = this.getLead(), l = !!this.resumingFrom || this !== a;
      let u = !0;
      if ((this.isProjectionDirty || !((r = this.parent) === null || r === void 0) && r.isProjectionDirty) && (u = !1), l && (this.isSharedProjectionDirty || this.isTransformDirty) && (u = !1), this.resolvedRelativeTargetAt === $.timestamp && (u = !1), u)
        return;
      const { layout: c, layoutId: h } = this.options;
      if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(c || h))
        return;
      Q(this.layoutCorrected, this.layout.layoutBox);
      const d = this.treeScale.x, p = this.treeScale.y;
      sc(this.layoutCorrected, this.treeScale, this.path, l), a.layout && !a.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (a.target = a.layout.layoutBox, a.targetWithTransforms = _());
      const { target: g } = a;
      if (!g) {
        this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (hs(this.prevProjectionDelta.x, this.projectionDelta.x), hs(this.prevProjectionDelta.y, this.projectionDelta.y)), Xt(this.projectionDelta, this.layoutCorrected, g, this.latestValues), (this.treeScale.x !== d || this.treeScale.y !== p || !xs(this.projectionDelta.x, this.prevProjectionDelta.x) || !xs(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", g)), Yt && vt.recalculatedProjection++;
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(r = !0) {
      var a;
      if ((a = this.options.visualElement) === null || a === void 0 || a.scheduleRender(), r) {
        const l = this.getStack();
        l && l.scheduleRender();
      }
      this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      this.prevProjectionDelta = Ct(), this.projectionDelta = Ct(), this.projectionDeltaWithTransform = Ct();
    }
    setAnimationOrigin(r, a = !1) {
      const l = this.snapshot, u = l ? l.latestValues : {}, c = { ...this.latestValues }, h = Ct();
      (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !a;
      const d = _(), p = l ? l.source : void 0, g = this.layout ? this.layout.source : void 0, y = p !== g, b = this.getStack(), v = !b || b.members.length <= 1, T = !!(y && !v && this.options.crossfade === !0 && !this.path.some(Wc));
      this.animationProgress = 0;
      let P;
      this.mixTargetDelta = (C) => {
        const w = C / 1e3;
        ws(h.x, r.x, w), ws(h.y, r.y, w), this.setTargetDelta(h), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (qt(d, this.layout.layoutBox, this.relativeParent.layout.layoutBox), $c(this.relativeTarget, this.relativeTargetOrigin, d, w), P && Vc(this.relativeTarget, P) && (this.isProjectionDirty = !1), P || (P = _()), Q(P, this.relativeTarget)), y && (this.animationValues = c, xc(c, u, this.latestValues, w, T, v)), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = w;
      }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(r) {
      this.notifyListeners("animationStart"), this.currentAnimation && this.currentAnimation.stop(), this.resumingFrom && this.resumingFrom.currentAnimation && this.resumingFrom.currentAnimation.stop(), this.pendingAnimation && (ht(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = O.update(() => {
        ge.hasAnimatedSinceResize = !0, this.currentAnimation = pc(0, bs, {
          ...r,
          onUpdate: (a) => {
            this.mixTargetDelta(a), r.onUpdate && r.onUpdate(a);
          },
          onComplete: () => {
            r.onComplete && r.onComplete(), this.completeAnimation();
          }
        }), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0;
      });
    }
    completeAnimation() {
      this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
      const r = this.getStack();
      r && r.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = void 0, this.notifyListeners("animationComplete");
    }
    finishAnimation() {
      this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(bs), this.currentAnimation.stop()), this.completeAnimation();
    }
    applyTransformsToTarget() {
      const r = this.getLead();
      let { targetWithTransforms: a, target: l, layout: u, latestValues: c } = r;
      if (!(!a || !l || !u)) {
        if (this !== r && this.layout && u && oo(this.options.animationType, this.layout.layoutBox, u.layoutBox)) {
          l = this.target || _();
          const h = q(this.layout.layoutBox.x);
          l.x.min = r.target.x.min, l.x.max = l.x.min + h;
          const d = q(this.layout.layoutBox.y);
          l.y.min = r.target.y.min, l.y.max = l.y.min + d;
        }
        Q(a, l), Mt(a, c), Xt(this.projectionDeltaWithTransform, this.layoutCorrected, a, c);
      }
    }
    registerSharedNode(r, a) {
      this.sharedNodes.has(r) || this.sharedNodes.set(r, new Ec()), this.sharedNodes.get(r).add(a);
      const u = a.options.initialPromotionConfig;
      a.promote({
        transition: u ? u.transition : void 0,
        preserveFollowOpacity: u && u.shouldPreserveFollowOpacity ? u.shouldPreserveFollowOpacity(a) : void 0
      });
    }
    isLead() {
      const r = this.getStack();
      return r ? r.lead === this : !0;
    }
    getLead() {
      var r;
      const { layoutId: a } = this.options;
      return a ? ((r = this.getStack()) === null || r === void 0 ? void 0 : r.lead) || this : this;
    }
    getPrevLead() {
      var r;
      const { layoutId: a } = this.options;
      return a ? (r = this.getStack()) === null || r === void 0 ? void 0 : r.prevLead : void 0;
    }
    getStack() {
      const { layoutId: r } = this.options;
      if (r)
        return this.root.sharedNodes.get(r);
    }
    promote({ needsReset: r, transition: a, preserveFollowOpacity: l } = {}) {
      const u = this.getStack();
      u && u.promote(this, l), r && (this.projectionDelta = void 0, this.needsReset = !0), a && this.setOptions({ transition: a });
    }
    relegate() {
      const r = this.getStack();
      return r ? r.relegate(this) : !1;
    }
    resetSkewAndRotation() {
      const { visualElement: r } = this.options;
      if (!r)
        return;
      let a = !1;
      const { latestValues: l } = r;
      if ((l.z || l.rotate || l.rotateX || l.rotateY || l.rotateZ || l.skewX || l.skewY) && (a = !0), !a)
        return;
      const u = {};
      l.z && Ze("z", r, u, this.animationValues);
      for (let c = 0; c < qe.length; c++)
        Ze(`rotate${qe[c]}`, r, u, this.animationValues), Ze(`skew${qe[c]}`, r, u, this.animationValues);
      r.render();
      for (const c in u)
        r.setStaticValue(c, u[c]), this.animationValues && (this.animationValues[c] = u[c]);
      r.scheduleRender();
    }
    getProjectionStyles(r) {
      var a, l;
      if (!this.instance || this.isSVG)
        return;
      if (!this.isVisible)
        return Cc;
      const u = {
        visibility: ""
      }, c = this.getTransformTemplate();
      if (this.needsReset)
        return this.needsReset = !1, u.opacity = "", u.pointerEvents = pe(r == null ? void 0 : r.pointerEvents) || "", u.transform = c ? c(this.latestValues, "") : "none", u;
      const h = this.getLead();
      if (!this.projectionDelta || !this.layout || !h.target) {
        const y = {};
        return this.options.layoutId && (y.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1, y.pointerEvents = pe(r == null ? void 0 : r.pointerEvents) || ""), this.hasProjected && !yt(this.latestValues) && (y.transform = c ? c({}, "") : "none", this.hasProjected = !1), y;
      }
      const d = h.animationValues || h.latestValues;
      this.applyTransformsToTarget(), u.transform = Rc(this.projectionDeltaWithTransform, this.treeScale, d), c && (u.transform = c(d, u.transform));
      const { x: p, y: g } = this.projectionDelta;
      u.transformOrigin = `${p.origin * 100}% ${g.origin * 100}% 0`, h.animationValues ? u.opacity = h === this ? (l = (a = d.opacity) !== null && a !== void 0 ? a : this.latestValues.opacity) !== null && l !== void 0 ? l : 1 : this.preserveOpacity ? this.latestValues.opacity : d.opacityExit : u.opacity = h === this ? d.opacity !== void 0 ? d.opacity : "" : d.opacityExit !== void 0 ? d.opacityExit : 0;
      for (const y in Te) {
        if (d[y] === void 0)
          continue;
        const { correct: b, applyTo: v } = Te[y], T = u.transform === "none" ? d[y] : b(d[y], h);
        if (v) {
          const P = v.length;
          for (let C = 0; C < P; C++)
            u[v[C]] = T;
        } else
          u[y] = T;
      }
      return this.options.layoutId && (u.pointerEvents = h === this ? pe(r == null ? void 0 : r.pointerEvents) || "" : "none"), u;
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    // Only run on root
    resetTree() {
      this.root.nodes.forEach((r) => {
        var a;
        return (a = r.currentAnimation) === null || a === void 0 ? void 0 : a.stop();
      }), this.root.nodes.forEach(Ps), this.root.sharedNodes.clear();
    }
  };
}
function Mc(t) {
  t.updateLayout();
}
function Lc(t) {
  var e;
  const n = ((e = t.resumeFrom) === null || e === void 0 ? void 0 : e.snapshot) || t.snapshot;
  if (t.isLead() && t.layout && n && t.hasListeners("didUpdate")) {
    const { layoutBox: i, measuredBox: s } = t.layout, { animationType: o } = t.options, r = n.source !== t.layout.source;
    o === "size" ? tt((h) => {
      const d = r ? n.measuredBox[h] : n.layoutBox[h], p = q(d);
      d.min = i[h].min, d.max = d.min + p;
    }) : oo(o, n.layoutBox, i) && tt((h) => {
      const d = r ? n.measuredBox[h] : n.layoutBox[h], p = q(i[h]);
      d.max = d.min + p, t.relativeTarget && !t.currentAnimation && (t.isProjectionDirty = !0, t.relativeTarget[h].max = t.relativeTarget[h].min + p);
    });
    const a = Ct();
    Xt(a, i, n.layoutBox);
    const l = Ct();
    r ? Xt(l, t.applyTransform(s, !0), n.measuredBox) : Xt(l, i, n.layoutBox);
    const u = !no(a);
    let c = !1;
    if (!t.resumeFrom) {
      const h = t.getClosestProjectingParent();
      if (h && !h.resumeFrom) {
        const { snapshot: d, layout: p } = h;
        if (d && p) {
          const g = _();
          qt(g, n.layoutBox, d.layoutBox);
          const y = _();
          qt(y, i, p.layoutBox), io(g, y) || (c = !0), h.options.layoutRoot && (t.relativeTarget = y, t.relativeTargetOrigin = g, t.relativeParent = h);
        }
      }
    }
    t.notifyListeners("didUpdate", {
      layout: i,
      snapshot: n,
      delta: l,
      layoutDelta: a,
      hasLayoutChanged: u,
      hasRelativeTargetChanged: c
    });
  } else if (t.isLead()) {
    const { onExitComplete: i } = t.options;
    i && i();
  }
  t.options.transition = void 0;
}
function Oc(t) {
  Yt && vt.totalNodes++, t.parent && (t.isProjecting() || (t.isProjectionDirty = t.parent.isProjectionDirty), t.isSharedProjectionDirty || (t.isSharedProjectionDirty = !!(t.isProjectionDirty || t.parent.isProjectionDirty || t.parent.isSharedProjectionDirty)), t.isTransformDirty || (t.isTransformDirty = t.parent.isTransformDirty));
}
function kc(t) {
  t.isProjectionDirty = t.isSharedProjectionDirty = t.isTransformDirty = !1;
}
function Fc(t) {
  t.clearSnapshot();
}
function Ps(t) {
  t.clearMeasurements();
}
function jc(t) {
  t.isLayoutDirty = !1;
}
function _c(t) {
  const { visualElement: e } = t.options;
  e && e.getProps().onBeforeLayoutMeasure && e.notify("BeforeLayoutMeasure"), t.resetTransform();
}
function Ss(t) {
  t.finishAnimation(), t.targetDelta = t.relativeTarget = t.target = void 0, t.isProjectionDirty = !0;
}
function Bc(t) {
  t.resolveTargetDelta();
}
function Ic(t) {
  t.calcProjection();
}
function Nc(t) {
  t.resetSkewAndRotation();
}
function Uc(t) {
  t.removeLeadSnapshot();
}
function ws(t, e, n) {
  t.translate = F(e.translate, 0, n), t.scale = F(e.scale, 1, n), t.origin = e.origin, t.originPoint = e.originPoint;
}
function As(t, e, n, i) {
  t.min = F(e.min, n.min, i), t.max = F(e.max, n.max, i);
}
function $c(t, e, n, i) {
  As(t.x, e.x, n.x, i), As(t.y, e.y, n.y, i);
}
function Wc(t) {
  return t.animationValues && t.animationValues.opacityExit !== void 0;
}
const Kc = {
  duration: 0.45,
  ease: [0.4, 0, 0.1, 1]
}, Vs = (t) => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(t), Es = Vs("applewebkit/") && !Vs("chrome/") ? Math.round : X;
function Rs(t) {
  t.min = Es(t.min), t.max = Es(t.max);
}
function Gc(t) {
  Rs(t.x), Rs(t.y);
}
function oo(t, e, n) {
  return t === "position" || t === "preserve-aspect" && !Hu(Ts(e), Ts(n), 0.2);
}
function Yc(t) {
  var e;
  return t !== t.root && ((e = t.scroll) === null || e === void 0 ? void 0 : e.wasRoot);
}
const zc = ro({
  attachResizeListener: (t, e) => ee(t, "resize", e),
  measureScroll: () => ({
    x: document.documentElement.scrollLeft || document.body.scrollLeft,
    y: document.documentElement.scrollTop || document.body.scrollTop
  }),
  checkIsScrollRoot: () => !0
}), Je = {
  current: void 0
}, ao = ro({
  measureScroll: (t) => ({
    x: t.scrollLeft,
    y: t.scrollTop
  }),
  defaultParent: () => {
    if (!Je.current) {
      const t = new zc({});
      t.mount(window), t.setOptions({ layoutScroll: !0 }), Je.current = t;
    }
    return Je.current;
  },
  resetTransform: (t, e) => {
    t.style.transform = e !== void 0 ? e : "none";
  },
  checkIsScrollRoot: (t) => window.getComputedStyle(t).position === "fixed"
}), Hc = {
  pan: {
    Feature: cc
  },
  drag: {
    Feature: uc,
    ProjectionNode: ao,
    MeasureLayout: Qr
  }
};
function Cs(t, e, n) {
  const { props: i } = t;
  t.animationState && i.whileHover && t.animationState.setActive("whileHover", n === "Start");
  const s = "onHover" + n, o = i[s];
  o && O.postRender(() => o(e, re(e)));
}
class Xc extends pt {
  mount() {
    const { current: e } = this.node;
    e && (this.unmount = Ha(e, (n) => (Cs(this.node, n, "Start"), (i) => Cs(this.node, i, "End"))));
  }
  unmount() {
  }
}
class qc extends pt {
  constructor() {
    super(...arguments), this.isActive = !1;
  }
  onFocus() {
    let e = !1;
    try {
      e = this.node.current.matches(":focus-visible");
    } catch {
      e = !0;
    }
    !e || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !0), this.isActive = !0);
  }
  onBlur() {
    !this.isActive || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !1), this.isActive = !1);
  }
  mount() {
    this.unmount = se(ee(this.node.current, "focus", () => this.onFocus()), ee(this.node.current, "blur", () => this.onBlur()));
  }
  unmount() {
  }
}
function Ds(t, e, n) {
  const { props: i } = t;
  t.animationState && i.whileTap && t.animationState.setActive("whileTap", n === "Start");
  const s = "onTap" + (n === "End" ? "" : n), o = i[s];
  o && O.postRender(() => o(e, re(e)));
}
class Zc extends pt {
  mount() {
    const { current: e } = this.node;
    e && (this.unmount = Ja(e, (n) => (Ds(this.node, n, "Start"), (i, { success: s }) => Ds(this.node, i, s ? "End" : "Cancel")), { useGlobalTarget: this.node.props.globalTapTarget }));
  }
  unmount() {
  }
}
const gn = /* @__PURE__ */ new WeakMap(), Qe = /* @__PURE__ */ new WeakMap(), Jc = (t) => {
  const e = gn.get(t.target);
  e && e(t);
}, Qc = (t) => {
  t.forEach(Jc);
};
function tf({ root: t, ...e }) {
  const n = t || document;
  Qe.has(n) || Qe.set(n, {});
  const i = Qe.get(n), s = JSON.stringify(e);
  return i[s] || (i[s] = new IntersectionObserver(Qc, { root: t, ...e })), i[s];
}
function ef(t, e, n) {
  const i = tf(e);
  return gn.set(t, n), i.observe(t), () => {
    gn.delete(t), i.unobserve(t);
  };
}
const nf = {
  some: 0,
  all: 1
};
class sf extends pt {
  constructor() {
    super(...arguments), this.hasEnteredView = !1, this.isInView = !1;
  }
  startObserver() {
    this.unmount();
    const { viewport: e = {} } = this.node.getProps(), { root: n, margin: i, amount: s = "some", once: o } = e, r = {
      root: n ? n.current : void 0,
      rootMargin: i,
      threshold: typeof s == "number" ? s : nf[s]
    }, a = (l) => {
      const { isIntersecting: u } = l;
      if (this.isInView === u || (this.isInView = u, o && !u && this.hasEnteredView))
        return;
      u && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", u);
      const { onViewportEnter: c, onViewportLeave: h } = this.node.getProps(), d = u ? c : h;
      d && d(l);
    };
    return ef(this.node.current, r, a);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u")
      return;
    const { props: e, prevProps: n } = this.node;
    ["amount", "margin", "root"].some(rf(e, n)) && this.startObserver();
  }
  unmount() {
  }
}
function rf({ viewport: t = {} }, { viewport: e = {} } = {}) {
  return (n) => t[n] !== e[n];
}
const of = {
  inView: {
    Feature: sf
  },
  tap: {
    Feature: Zc
  },
  focus: {
    Feature: qc
  },
  hover: {
    Feature: Xc
  }
}, af = {
  layout: {
    ProjectionNode: ao,
    MeasureLayout: Qr
  }
}, yn = { current: null }, lo = { current: !1 };
function lf() {
  if (lo.current = !0, !!xn)
    if (window.matchMedia) {
      const t = window.matchMedia("(prefers-reduced-motion)"), e = () => yn.current = t.matches;
      t.addListener(e), e();
    } else
      yn.current = !1;
}
const uf = [...Or, W, dt], cf = (t) => uf.find(Lr(t)), Ms = /* @__PURE__ */ new WeakMap();
function ff(t, e, n) {
  for (const i in e) {
    const s = e[i], o = n[i];
    if (K(s))
      t.addValue(i, s), process.env.NODE_ENV === "development" && Ve(s.version === "11.18.2", `Attempting to mix Motion versions ${s.version} with 11.18.2 may not work as expected.`);
    else if (K(o))
      t.addValue(i, Qt(s, { owner: t }));
    else if (o !== s)
      if (t.hasValue(i)) {
        const r = t.getValue(i);
        r.liveStyle === !0 ? r.jump(s) : r.hasAnimated || r.set(s);
      } else {
        const r = t.getStaticValue(i);
        t.addValue(i, Qt(r !== void 0 ? r : s, { owner: t }));
      }
  }
  for (const i in n)
    e[i] === void 0 && t.removeValue(i);
  return e;
}
const Ls = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete"
];
class hf {
  /**
   * This method takes React props and returns found MotionValues. For example, HTML
   * MotionValues will be found within the style prop, whereas for Three.js within attribute arrays.
   *
   * This isn't an abstract method as it needs calling in the constructor, but it is
   * intended to be one.
   */
  scrapeMotionValuesFromProps(e, n, i) {
    return {};
  }
  constructor({ parent: e, props: n, presenceContext: i, reducedMotionConfig: s, blockInitialAnimation: o, visualState: r }, a = {}) {
    this.current = null, this.children = /* @__PURE__ */ new Set(), this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.values = /* @__PURE__ */ new Map(), this.KeyframeResolver = zn, this.features = {}, this.valueSubscriptions = /* @__PURE__ */ new Map(), this.prevMotionValues = {}, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
      this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
    }, this.renderScheduledAt = 0, this.scheduleRender = () => {
      const p = ot.now();
      this.renderScheduledAt < p && (this.renderScheduledAt = p, O.render(this.render, !1, !0));
    };
    const { latestValues: l, renderState: u, onUpdate: c } = r;
    this.onUpdate = c, this.latestValues = l, this.baseTarget = { ...l }, this.initialValues = n.initial ? { ...l } : {}, this.renderState = u, this.parent = e, this.props = n, this.presenceContext = i, this.depth = e ? e.depth + 1 : 0, this.reducedMotionConfig = s, this.options = a, this.blockInitialAnimation = !!o, this.isControllingVariants = Ce(n), this.isVariantNode = Us(n), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(e && e.current);
    const { willChange: h, ...d } = this.scrapeMotionValuesFromProps(n, {}, this);
    for (const p in d) {
      const g = d[p];
      l[p] !== void 0 && K(g) && g.set(l[p], !1);
    }
  }
  mount(e) {
    this.current = e, Ms.set(e, this), this.projection && !this.projection.instance && this.projection.mount(e), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((n, i) => this.bindToMotionValue(i, n)), lo.current || lf(), this.shouldReduceMotion = this.reducedMotionConfig === "never" ? !1 : this.reducedMotionConfig === "always" ? !0 : yn.current, process.env.NODE_ENV !== "production" && Ve(this.shouldReduceMotion !== !0, "You have Reduced Motion enabled on your device. Animations may not appear as expected."), this.parent && this.parent.children.add(this), this.update(this.props, this.presenceContext);
  }
  unmount() {
    Ms.delete(this.current), this.projection && this.projection.unmount(), ht(this.notifyUpdate), ht(this.render), this.valueSubscriptions.forEach((e) => e()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), this.parent && this.parent.children.delete(this);
    for (const e in this.events)
      this.events[e].clear();
    for (const e in this.features) {
      const n = this.features[e];
      n && (n.unmount(), n.isMounted = !1);
    }
    this.current = null;
  }
  bindToMotionValue(e, n) {
    this.valueSubscriptions.has(e) && this.valueSubscriptions.get(e)();
    const i = bt.has(e), s = n.on("change", (a) => {
      this.latestValues[e] = a, this.props.onUpdate && O.preRender(this.notifyUpdate), i && this.projection && (this.projection.isTransformDirty = !0);
    }), o = n.on("renderRequest", this.scheduleRender);
    let r;
    window.MotionCheckAppearSync && (r = window.MotionCheckAppearSync(this, e, n)), this.valueSubscriptions.set(e, () => {
      s(), o(), r && r(), n.owner && n.stop();
    });
  }
  sortNodePosition(e) {
    return !this.current || !this.sortInstanceNodePosition || this.type !== e.type ? 0 : this.sortInstanceNodePosition(this.current, e.current);
  }
  updateFeatures() {
    let e = "animation";
    for (e in Ot) {
      const n = Ot[e];
      if (!n)
        continue;
      const { isEnabled: i, Feature: s } = n;
      if (!this.features[e] && s && i(this.props) && (this.features[e] = new s(this)), this.features[e]) {
        const o = this.features[e];
        o.isMounted ? o.update() : (o.mount(), o.isMounted = !0);
      }
    }
  }
  triggerBuild() {
    this.build(this.renderState, this.latestValues, this.props);
  }
  /**
   * Measure the current viewport box with or without transforms.
   * Only measures axis-aligned boxes, rotate and skew must be manually
   * removed with a re-render to work.
   */
  measureViewportBox() {
    return this.current ? this.measureInstanceViewportBox(this.current, this.props) : _();
  }
  getStaticValue(e) {
    return this.latestValues[e];
  }
  setStaticValue(e, n) {
    this.latestValues[e] = n;
  }
  /**
   * Update the provided props. Ensure any newly-added motion values are
   * added to our map, old ones removed, and listeners updated.
   */
  update(e, n) {
    (e.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = e, this.prevPresenceContext = this.presenceContext, this.presenceContext = n;
    for (let i = 0; i < Ls.length; i++) {
      const s = Ls[i];
      this.propEventSubscriptions[s] && (this.propEventSubscriptions[s](), delete this.propEventSubscriptions[s]);
      const o = "on" + s, r = e[o];
      r && (this.propEventSubscriptions[s] = this.on(s, r));
    }
    this.prevMotionValues = ff(this, this.scrapeMotionValuesFromProps(e, this.prevProps, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue(), this.onUpdate && this.onUpdate(this);
  }
  getProps() {
    return this.props;
  }
  /**
   * Returns the variant definition with a given name.
   */
  getVariant(e) {
    return this.props.variants ? this.props.variants[e] : void 0;
  }
  /**
   * Returns the defined default transition on this component.
   */
  getDefaultTransition() {
    return this.props.transition;
  }
  getTransformPagePoint() {
    return this.props.transformPagePoint;
  }
  getClosestVariantNode() {
    return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0;
  }
  /**
   * Add a child visual element to our set of children.
   */
  addVariantChild(e) {
    const n = this.getClosestVariantNode();
    if (n)
      return n.variantChildren && n.variantChildren.add(e), () => n.variantChildren.delete(e);
  }
  /**
   * Add a motion value and bind it to this visual element.
   */
  addValue(e, n) {
    const i = this.values.get(e);
    n !== i && (i && this.removeValue(e), this.bindToMotionValue(e, n), this.values.set(e, n), this.latestValues[e] = n.get());
  }
  /**
   * Remove a motion value and unbind any active subscriptions.
   */
  removeValue(e) {
    this.values.delete(e);
    const n = this.valueSubscriptions.get(e);
    n && (n(), this.valueSubscriptions.delete(e)), delete this.latestValues[e], this.removeValueFromRenderState(e, this.renderState);
  }
  /**
   * Check whether we have a motion value for this key
   */
  hasValue(e) {
    return this.values.has(e);
  }
  getValue(e, n) {
    if (this.props.values && this.props.values[e])
      return this.props.values[e];
    let i = this.values.get(e);
    return i === void 0 && n !== void 0 && (i = Qt(n === null ? void 0 : n, { owner: this }), this.addValue(e, i)), i;
  }
  /**
   * If we're trying to animate to a previously unencountered value,
   * we need to check for it in our state and as a last resort read it
   * directly from the instance (which might have performance implications).
   */
  readValue(e, n) {
    var i;
    let s = this.latestValues[e] !== void 0 || !this.current ? this.latestValues[e] : (i = this.getBaseTargetFromProps(this.props, e)) !== null && i !== void 0 ? i : this.readValueFromInstance(this.current, e, this.options);
    return s != null && (typeof s == "string" && (Dr(s) || br(s)) ? s = parseFloat(s) : !cf(s) && dt.test(n) && (s = Er(e, n)), this.setBaseTarget(e, K(s) ? s.get() : s)), K(s) ? s.get() : s;
  }
  /**
   * Set the base target to later animate back to. This is currently
   * only hydrated on creation and when we first read a value.
   */
  setBaseTarget(e, n) {
    this.baseTarget[e] = n;
  }
  /**
   * Find the base target for a value thats been removed from all animation
   * props.
   */
  getBaseTarget(e) {
    var n;
    const { initial: i } = this.props;
    let s;
    if (typeof i == "string" || typeof i == "object") {
      const r = En(this.props, i, (n = this.presenceContext) === null || n === void 0 ? void 0 : n.custom);
      r && (s = r[e]);
    }
    if (i && s !== void 0)
      return s;
    const o = this.getBaseTargetFromProps(this.props, e);
    return o !== void 0 && !K(o) ? o : this.initialValues[e] !== void 0 && s === void 0 ? void 0 : this.baseTarget[e];
  }
  on(e, n) {
    return this.events[e] || (this.events[e] = new Un()), this.events[e].add(n);
  }
  notify(e, ...n) {
    this.events[e] && this.events[e].notify(...n);
  }
}
class uo extends hf {
  constructor() {
    super(...arguments), this.KeyframeResolver = kr;
  }
  sortInstanceNodePosition(e, n) {
    return e.compareDocumentPosition(n) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(e, n) {
    return e.style ? e.style[n] : void 0;
  }
  removeValueFromRenderState(e, { vars: n, style: i }) {
    delete n[e], delete i[e];
  }
  handleChildMotionValue() {
    this.childSubscription && (this.childSubscription(), delete this.childSubscription);
    const { children: e } = this.props;
    K(e) && (this.childSubscription = e.on("change", (n) => {
      this.current && (this.current.textContent = `${n}`);
    }));
  }
}
function df(t) {
  return window.getComputedStyle(t);
}
class pf extends uo {
  constructor() {
    super(...arguments), this.type = "html", this.renderInstance = qs;
  }
  readValueFromInstance(e, n) {
    if (bt.has(n)) {
      const i = Yn(n);
      return i && i.default || 0;
    } else {
      const i = df(e), s = (zs(n) ? i.getPropertyValue(n) : i[n]) || 0;
      return typeof s == "string" ? s.trim() : s;
    }
  }
  measureInstanceViewportBox(e, { transformPagePoint: n }) {
    return Zr(e, n);
  }
  build(e, n, i) {
    Dn(e, n, i.transformTemplate);
  }
  scrapeMotionValuesFromProps(e, n, i) {
    return kn(e, n, i);
  }
}
class mf extends uo {
  constructor() {
    super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = _;
  }
  getBaseTargetFromProps(e, n) {
    return e[n];
  }
  readValueFromInstance(e, n) {
    if (bt.has(n)) {
      const i = Yn(n);
      return i && i.default || 0;
    }
    return n = Zs.has(n) ? n : wn(n), e.getAttribute(n);
  }
  scrapeMotionValuesFromProps(e, n, i) {
    return tr(e, n, i);
  }
  build(e, n, i) {
    Mn(e, n, this.isSVGTag, i.transformTemplate);
  }
  renderInstance(e, n, i, s) {
    Js(e, n, i, s);
  }
  mount(e) {
    this.isSVGTag = On(e.tagName), super.mount(e);
  }
}
const gf = (t, e) => Vn(t) ? new mf(e) : new pf(e, {
  allowProjection: t !== Fs
}), yf = /* @__PURE__ */ Ua({
  ...Iu,
  ...of,
  ...Hc,
  ...af
}, gf), vf = /* @__PURE__ */ na(yf), Tf = {
  fade: { initial: { opacity: 0 }, animate: { opacity: 1 } },
  scale: { initial: { scale: 0.95 }, animate: { scale: 1 } },
  slide: { initial: { y: 10, opacity: 0 }, animate: { y: 0, opacity: 1 } }
}, Pf = ({
  animation: t = "fade",
  variant: e = "filled",
  children: n,
  className: i = "",
  ...s
}) => {
  const o = Tf[t], r = {
    filled: "bg-black text-white",
    outline: "border border-black text-black",
    ghost: "text-black bg-transparent"
  };
  return /* @__PURE__ */ ye.jsx(
    vf.button,
    {
      ...o,
      transition: { duration: 0.3 },
      className: `px-4 py-2 rounded-xl font-medium ${r[e]} ${i}`,
      ...s,
      children: n
    }
  );
};
export {
  Pf as Button
};
