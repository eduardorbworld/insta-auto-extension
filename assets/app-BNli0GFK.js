import {importFiles, username as smartUsername} from './smart-import.js';
import {migrate, reduceSmart, results} from './verification-history.js';
import {createHistoryPanel} from './history-panel.js';
import {
  summarize,
  eligible,
  cleanChecks,
  cleanProgress,
  nextSlot,
  visit,
  REST,
  SCAN_REST,
} from "./live-review.js";
(function () {
  const o = document.createElement("link").relList;
  if (o && o.supports && o.supports("modulepreload")) return;
  for (const h of document.querySelectorAll('link[rel="modulepreload"]')) r(h);
  new MutationObserver((h) => {
    for (const E of h)
      if (E.type === "childList")
        for (const p of E.addedNodes)
          p.tagName === "LINK" && p.rel === "modulepreload" && r(p);
  }).observe(document, { childList: !0, subtree: !0 });
  function d(h) {
    const E = {};
    return (
      h.integrity && (E.integrity = h.integrity),
      h.referrerPolicy && (E.referrerPolicy = h.referrerPolicy),
      h.crossOrigin === "use-credentials"
        ? (E.credentials = "include")
        : h.crossOrigin === "anonymous"
          ? (E.credentials = "omit")
          : (E.credentials = "same-origin"),
      E
    );
  }
  function r(h) {
    if (h.ep) return;
    h.ep = !0;
    const E = d(h);
    fetch(h.href, E);
  }
})();
var mr = { exports: {} },
  Uu = {};
var r0;
function sy() {
  if (r0) return Uu;
  r0 = 1;
  var c = Symbol.for("react.transitional.element"),
    o = Symbol.for("react.fragment");
  function d(r, h, E) {
    var p = null;
    if (
      (E !== void 0 && (p = "" + E),
      h.key !== void 0 && (p = "" + h.key),
      "key" in h)
    ) {
      E = {};
      for (var z in h) z !== "key" && (E[z] = h[z]);
    } else E = h;
    return (
      (h = E.ref),
      { $$typeof: c, type: r, key: p, ref: h !== void 0 ? h : null, props: E }
    );
  }
  return ((Uu.Fragment = o), (Uu.jsx = d), (Uu.jsxs = d), Uu);
}
var f0;
function oy() {
  return (f0 || ((f0 = 1), (mr.exports = sy())), mr.exports);
}
var i = oy(),
  hr = { exports: {} },
  le = {};
var d0;
function ry() {
  if (d0) return le;
  d0 = 1;
  var c = Symbol.for("react.transitional.element"),
    o = Symbol.for("react.portal"),
    d = Symbol.for("react.fragment"),
    r = Symbol.for("react.strict_mode"),
    h = Symbol.for("react.profiler"),
    E = Symbol.for("react.consumer"),
    p = Symbol.for("react.context"),
    z = Symbol.for("react.forward_ref"),
    C = Symbol.for("react.suspense"),
    M = Symbol.for("react.memo"),
    j = Symbol.for("react.lazy"),
    m = Symbol.for("react.activity"),
    O = Symbol.for("react.view_transition"),
    B = Symbol.iterator;
  function R(y) {
    return y === null || typeof y != "object"
      ? null
      : ((y = (B && y[B]) || y["@@iterator"]),
        typeof y == "function" ? y : null);
  }
  var N = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    U = Object.assign,
    Y = {};
  function ne(y, H, $) {
    ((this.props = y),
      (this.context = H),
      (this.refs = Y),
      (this.updater = $ || N));
  }
  ((ne.prototype.isReactComponent = {}),
    (ne.prototype.setState = function (y, H) {
      if (typeof y != "object" && typeof y != "function" && y != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, y, H, "setState");
    }),
    (ne.prototype.forceUpdate = function (y) {
      this.updater.enqueueForceUpdate(this, y, "forceUpdate");
    }));
  function V() {}
  V.prototype = ne.prototype;
  function re(y, H, $) {
    ((this.props = y),
      (this.context = H),
      (this.refs = Y),
      (this.updater = $ || N));
  }
  var He = (re.prototype = new V());
  ((He.constructor = re), U(He, ne.prototype), (He.isPureReactComponent = !0));
  var ue = Array.isArray;
  function ie() {}
  var Q = { H: null, A: null, T: null, S: null },
    Se = Object.prototype.hasOwnProperty;
  function Me(y, H, $) {
    var W = $.ref;
    return {
      $$typeof: c,
      type: y,
      key: H,
      ref: W !== void 0 ? W : null,
      props: $,
    };
  }
  function xe(y, H) {
    return Me(y.type, H, y.props);
  }
  function Qe(y) {
    return typeof y == "object" && y !== null && y.$$typeof === c;
  }
  function pt(y) {
    var H = { "=": "=0", ":": "=2" };
    return (
      "$" +
      y.replace(/[=:]/g, function ($) {
        return H[$];
      })
    );
  }
  var Ut = /\/+/g;
  function J(y, H) {
    return typeof y == "object" && y !== null && y.key != null
      ? pt("" + y.key)
      : H.toString(36);
  }
  function q(y) {
    switch (y.status) {
      case "fulfilled":
        return y.value;
      case "rejected":
        throw y.reason;
      default:
        switch (
          (typeof y.status == "string"
            ? y.then(ie, ie)
            : ((y.status = "pending"),
              y.then(
                function (H) {
                  y.status === "pending" &&
                    ((y.status = "fulfilled"), (y.value = H));
                },
                function (H) {
                  y.status === "pending" &&
                    ((y.status = "rejected"), (y.reason = H));
                },
              )),
          y.status)
        ) {
          case "fulfilled":
            return y.value;
          case "rejected":
            throw y.reason;
        }
    }
    throw y;
  }
  function Z(y, H, $, W, ve) {
    var pe = typeof y;
    (pe === "undefined" || pe === "boolean") && (y = null);
    var je = !1;
    if (y === null) je = !0;
    else
      switch (pe) {
        case "bigint":
        case "string":
        case "number":
          je = !0;
          break;
        case "object":
          switch (y.$$typeof) {
            case c:
            case o:
              je = !0;
              break;
            case j:
              return ((je = y._init), Z(je(y._payload), H, $, W, ve));
          }
      }
    if (je)
      return (
        (ve = ve(y)),
        (je = W === "" ? "." + J(y, 0) : W),
        ue(ve)
          ? (($ = ""),
            je != null && ($ = je.replace(Ut, "$&/") + "/"),
            Z(ve, H, $, "", function (Ht) {
              return Ht;
            }))
          : ve != null &&
            (Qe(ve) &&
              (ve = xe(
                ve,
                $ +
                  (ve.key == null || (y && y.key === ve.key)
                    ? ""
                    : ("" + ve.key).replace(Ut, "$&/") + "/") +
                  je,
              )),
            H.push(ve)),
        1
      );
    je = 0;
    var k = W === "" ? "." : W + ":";
    if (ue(y))
      for (var ee = 0; ee < y.length; ee++)
        ((W = y[ee]), (pe = k + J(W, ee)), (je += Z(W, H, $, pe, ve)));
    else if (((ee = R(y)), typeof ee == "function"))
      for (y = ee.call(y), ee = 0; !(W = y.next()).done;)
        ((W = W.value), (pe = k + J(W, ee++)), (je += Z(W, H, $, pe, ve)));
    else if (pe === "object") {
      if (typeof y.then == "function") return Z(q(y), H, $, W, ve);
      throw (
        (H = String(y)),
        Error(
          "Objects are not valid as a React child (found: " +
            (H === "[object Object]"
              ? "object with keys {" + Object.keys(y).join(", ") + "}"
              : H) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    }
    return je;
  }
  function F(y, H, $) {
    if (y == null) return y;
    var W = [],
      ve = 0;
    return (
      Z(y, W, "", "", function (pe) {
        return H.call($, pe, ve++);
      }),
      W
    );
  }
  function ce(y) {
    if (y._status === -1) {
      var H = y._result,
        $ = H();
      ($.then(
        function (W) {
          (y._status === 0 || y._status === -1) &&
            ((y._status = 1),
            (y._result = W),
            $.status === void 0 && (($.status = "fulfilled"), ($.value = W)));
        },
        function (W) {
          (y._status === 0 || y._status === -1) &&
            ((y._status = 2),
            (y._result = W),
            $.status === void 0 && (($.status = "rejected"), ($.reason = W)));
        },
      ),
        y._status === -1 && ((y._status = 0), (y._result = $)));
    }
    if (y._status === 1) return y._result.default;
    throw y._result;
  }
  var Ne =
    typeof reportError == "function"
      ? reportError
      : function (y) {
          if (
            typeof window == "object" &&
            typeof window.ErrorEvent == "function"
          ) {
            var H = new window.ErrorEvent("error", {
              bubbles: !0,
              cancelable: !0,
              message:
                typeof y == "object" &&
                y !== null &&
                typeof y.message == "string"
                  ? String(y.message)
                  : String(y),
              error: y,
            });
            if (!window.dispatchEvent(H)) return;
          } else if (
            typeof process == "object" &&
            typeof process.emit == "function"
          ) {
            process.emit("uncaughtException", y);
            return;
          }
          console.error(y);
        };
  function bt(y) {
    var H = Q.T,
      $ = {};
    (($.types = H !== null ? H.types : null), (Q.T = $));
    try {
      var W = y(),
        ve = Q.S;
      (ve !== null && ve($, W),
        typeof W == "object" &&
          W !== null &&
          typeof W.then == "function" &&
          W.then(ie, Ne));
    } catch (pe) {
      Ne(pe);
    } finally {
      (H !== null && $.types !== null && (H.types = $.types), (Q.T = H));
    }
  }
  function St(y) {
    var H = Q.T;
    if (H !== null) {
      var $ = H.types;
      $ === null ? (H.types = [y]) : $.indexOf(y) === -1 && $.push(y);
    } else bt(St.bind(null, y));
  }
  var dt = {
    map: F,
    forEach: function (y, H, $) {
      F(
        y,
        function () {
          H.apply(this, arguments);
        },
        $,
      );
    },
    count: function (y) {
      var H = 0;
      return (
        F(y, function () {
          H++;
        }),
        H
      );
    },
    toArray: function (y) {
      return (
        F(y, function (H) {
          return H;
        }) || []
      );
    },
    only: function (y) {
      if (!Qe(y))
        throw Error(
          "React.Children.only expected to receive a single React element child.",
        );
      return y;
    },
  };
  return (
    (le.Activity = m),
    (le.Children = dt),
    (le.Component = ne),
    (le.Fragment = d),
    (le.Profiler = h),
    (le.PureComponent = re),
    (le.StrictMode = r),
    (le.Suspense = C),
    (le.ViewTransition = O),
    (le.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Q),
    (le.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (y) {
        return Q.H.useMemoCache(y);
      },
    }),
    (le.addTransitionType = St),
    (le.cache = function (y) {
      return function () {
        return y.apply(null, arguments);
      };
    }),
    (le.cacheSignal = function () {
      return null;
    }),
    (le.cloneElement = function (y, H, $) {
      if (y == null)
        throw Error(
          "The argument must be a React element, but you passed " + y + ".",
        );
      var W = U({}, y.props),
        ve = y.key;
      if (H != null)
        for (pe in (H.key !== void 0 && (ve = "" + H.key), H))
          !Se.call(H, pe) ||
            pe === "key" ||
            pe === "__self" ||
            pe === "__source" ||
            (pe === "ref" && H.ref === void 0) ||
            (W[pe] = H[pe]);
      var pe = arguments.length - 2;
      if (pe === 1) W.children = $;
      else if (1 < pe) {
        for (var je = Array(pe), k = 0; k < pe; k++) je[k] = arguments[k + 2];
        W.children = je;
      }
      return Me(y.type, ve, W);
    }),
    (le.createContext = function (y) {
      return (
        (y = {
          $$typeof: p,
          _currentValue: y,
          _currentValue2: y,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (y.Provider = y),
        (y.Consumer = { $$typeof: E, _context: y }),
        y
      );
    }),
    (le.createElement = function (y, H, $) {
      var W,
        ve = {},
        pe = null;
      if (H != null)
        for (W in (H.key !== void 0 && (pe = "" + H.key), H))
          Se.call(H, W) &&
            W !== "key" &&
            W !== "__self" &&
            W !== "__source" &&
            (ve[W] = H[W]);
      var je = arguments.length - 2;
      if (je === 1) ve.children = $;
      else if (1 < je) {
        for (var k = Array(je), ee = 0; ee < je; ee++)
          k[ee] = arguments[ee + 2];
        ve.children = k;
      }
      if (y && y.defaultProps)
        for (W in ((je = y.defaultProps), je))
          ve[W] === void 0 && (ve[W] = je[W]);
      return Me(y, pe, ve);
    }),
    (le.createRef = function () {
      return { current: null };
    }),
    (le.forwardRef = function (y) {
      return { $$typeof: z, render: y };
    }),
    (le.isValidElement = Qe),
    (le.lazy = function (y) {
      return { $$typeof: j, _payload: { _status: -1, _result: y }, _init: ce };
    }),
    (le.memo = function (y, H) {
      return { $$typeof: M, type: y, compare: H === void 0 ? null : H };
    }),
    (le.startTransition = bt),
    (le.unstable_useCacheRefresh = function () {
      return Q.H.useCacheRefresh();
    }),
    (le.use = function (y) {
      return Q.H.use(y);
    }),
    (le.useActionState = function (y, H, $) {
      return Q.H.useActionState(y, H, $);
    }),
    (le.useCallback = function (y, H) {
      return Q.H.useCallback(y, H);
    }),
    (le.useContext = function (y) {
      return Q.H.useContext(y);
    }),
    (le.useDebugValue = function () {}),
    (le.useDeferredValue = function (y, H) {
      return Q.H.useDeferredValue(y, H);
    }),
    (le.useEffect = function (y, H) {
      return Q.H.useEffect(y, H);
    }),
    (le.useEffectEvent = function (y) {
      return Q.H.useEffectEvent(y);
    }),
    (le.useId = function () {
      return Q.H.useId();
    }),
    (le.useImperativeHandle = function (y, H, $) {
      return Q.H.useImperativeHandle(y, H, $);
    }),
    (le.useInsertionEffect = function (y, H) {
      return Q.H.useInsertionEffect(y, H);
    }),
    (le.useLayoutEffect = function (y, H) {
      return Q.H.useLayoutEffect(y, H);
    }),
    (le.useMemo = function (y, H) {
      return Q.H.useMemo(y, H);
    }),
    (le.useOptimistic = function (y, H) {
      return Q.H.useOptimistic(y, H);
    }),
    (le.useReducer = function (y, H, $) {
      return Q.H.useReducer(y, H, $);
    }),
    (le.useRef = function (y) {
      return Q.H.useRef(y);
    }),
    (le.useState = function (y) {
      return Q.H.useState(y);
    }),
    (le.useSyncExternalStore = function (y, H, $) {
      return Q.H.useSyncExternalStore(y, H, $);
    }),
    (le.useTransition = function () {
      return Q.H.useTransition();
    }),
    (le.version = "19.3.1"),
    le
  );
}
var m0;
function Ur() {
  return (m0 || ((m0 = 1), (hr.exports = ry())), hr.exports);
}
var L = Ur(),
  vr = { exports: {} },
  Hu = {},
  gr = { exports: {} },
  yr = {};
var h0;
function fy() {
  return (
    h0 ||
      ((h0 = 1),
      (function (c) {
        function o(q, Z) {
          var F = q.length;
          q.push(Z);
          e: for (; 0 < F;) {
            var ce = (F - 1) >>> 1,
              Ne = q[ce];
            if (0 < h(Ne, Z)) ((q[ce] = Z), (q[F] = Ne), (F = ce));
            else break e;
          }
        }
        function d(q) {
          return q.length === 0 ? null : q[0];
        }
        function r(q) {
          if (q.length === 0) return null;
          var Z = q[0],
            F = q.pop();
          if (F !== Z) {
            q[0] = F;
            e: for (var ce = 0, Ne = q.length, bt = Ne >>> 1; ce < bt;) {
              var St = 2 * (ce + 1) - 1,
                dt = q[St],
                y = St + 1,
                H = q[y];
              if (0 > h(dt, F))
                y < Ne && 0 > h(H, dt)
                  ? ((q[ce] = H), (q[y] = F), (ce = y))
                  : ((q[ce] = dt), (q[St] = F), (ce = St));
              else if (y < Ne && 0 > h(H, F))
                ((q[ce] = H), (q[y] = F), (ce = y));
              else break e;
            }
          }
          return Z;
        }
        function h(q, Z) {
          var F = q.sortIndex - Z.sortIndex;
          return F !== 0 ? F : q.id - Z.id;
        }
        if (
          ((c.unstable_now = void 0),
          typeof performance == "object" &&
            typeof performance.now == "function")
        ) {
          var E = performance;
          c.unstable_now = function () {
            return E.now();
          };
        } else {
          var p = Date,
            z = p.now();
          c.unstable_now = function () {
            return p.now() - z;
          };
        }
        var C = [],
          M = [],
          j = 1,
          m = null,
          O = 3,
          B = !1,
          R = !1,
          N = !1,
          U = !1,
          Y = typeof setTimeout == "function" ? setTimeout : null,
          ne = typeof clearTimeout == "function" ? clearTimeout : null,
          V = typeof setImmediate < "u" ? setImmediate : null;
        function re(q) {
          for (var Z = d(M); Z !== null;) {
            if (Z.callback === null) r(M);
            else if (Z.startTime <= q)
              (r(M), (Z.sortIndex = Z.expirationTime), o(C, Z));
            else break;
            Z = d(M);
          }
        }
        function He(q) {
          if (((N = !1), re(q), !R))
            if (d(C) !== null) ((R = !0), ue || ((ue = !0), Qe()));
            else {
              var Z = d(M);
              Z !== null && J(He, Z.startTime - q);
            }
        }
        var ue = !1,
          ie = -1,
          Q = 5,
          Se = -1;
        function Me() {
          return U ? !0 : !(c.unstable_now() - Se < Q);
        }
        function xe() {
          if (((U = !1), ue)) {
            var q = c.unstable_now();
            Se = q;
            var Z = !0;
            try {
              e: {
                ((R = !1), N && ((N = !1), ne(ie), (ie = -1)), (B = !0));
                var F = O;
                try {
                  t: {
                    for (
                      re(q), m = d(C);
                      m !== null && !(m.expirationTime > q && Me());
                    ) {
                      var ce = m.callback;
                      if (typeof ce == "function") {
                        ((m.callback = null), (O = m.priorityLevel));
                        var Ne = ce(m.expirationTime <= q);
                        if (((q = c.unstable_now()), typeof Ne == "function")) {
                          ((m.callback = Ne), re(q), (Z = !0));
                          break t;
                        }
                        (m === d(C) && r(C), re(q));
                      } else r(C);
                      m = d(C);
                    }
                    if (m !== null) Z = !0;
                    else {
                      var bt = d(M);
                      (bt !== null && J(He, bt.startTime - q), (Z = !1));
                    }
                  }
                  break e;
                } finally {
                  ((m = null), (O = F), (B = !1));
                }
                Z = void 0;
              }
            } finally {
              Z ? Qe() : (ue = !1);
            }
          }
        }
        var Qe;
        if (typeof V == "function")
          Qe = function () {
            V(xe);
          };
        else if (typeof MessageChannel < "u") {
          var pt = new MessageChannel(),
            Ut = pt.port2;
          ((pt.port1.onmessage = xe),
            (Qe = function () {
              Ut.postMessage(null);
            }));
        } else
          Qe = function () {
            Y(xe, 0);
          };
        function J(q, Z) {
          ie = Y(function () {
            q(c.unstable_now());
          }, Z);
        }
        ((c.unstable_IdlePriority = 5),
          (c.unstable_ImmediatePriority = 1),
          (c.unstable_LowPriority = 4),
          (c.unstable_NormalPriority = 3),
          (c.unstable_Profiling = null),
          (c.unstable_UserBlockingPriority = 2),
          (c.unstable_cancelCallback = function (q) {
            q.callback = null;
          }),
          (c.unstable_forceFrameRate = function (q) {
            0 > q || 125 < q
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
                )
              : (Q = 0 < q ? Math.floor(1e3 / q) : 5);
          }),
          (c.unstable_getCurrentPriorityLevel = function () {
            return O;
          }),
          (c.unstable_next = function (q) {
            switch (O) {
              case 1:
              case 2:
              case 3:
                var Z = 3;
                break;
              default:
                Z = O;
            }
            var F = O;
            O = Z;
            try {
              return q();
            } finally {
              O = F;
            }
          }),
          (c.unstable_requestPaint = function () {
            U = !0;
          }),
          (c.unstable_runWithPriority = function (q, Z) {
            switch (q) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                q = 3;
            }
            var F = O;
            O = q;
            try {
              return Z();
            } finally {
              O = F;
            }
          }),
          (c.unstable_scheduleCallback = function (q, Z, F) {
            var ce = c.unstable_now();
            switch (
              (typeof F == "object" && F !== null
                ? ((F = F.delay),
                  (F = typeof F == "number" && 0 < F ? ce + F : ce))
                : (F = ce),
              q)
            ) {
              case 1:
                var Ne = -1;
                break;
              case 2:
                Ne = 250;
                break;
              case 5:
                Ne = 1073741823;
                break;
              case 4:
                Ne = 1e4;
                break;
              default:
                Ne = 5e3;
            }
            return (
              (Ne = F + Ne),
              (q = {
                id: j++,
                callback: Z,
                priorityLevel: q,
                startTime: F,
                expirationTime: Ne,
                sortIndex: -1,
              }),
              F > ce
                ? ((q.sortIndex = F),
                  o(M, q),
                  d(C) === null &&
                    q === d(M) &&
                    (N ? (ne(ie), (ie = -1)) : (N = !0), J(He, F - ce)))
                : ((q.sortIndex = Ne),
                  o(C, q),
                  R || B || ((R = !0), ue || ((ue = !0), Qe()))),
              q
            );
          }),
          (c.unstable_shouldYield = Me),
          (c.unstable_wrapCallback = function (q) {
            var Z = O;
            return function () {
              var F = O;
              O = Z;
              try {
                return q.apply(this, arguments);
              } finally {
                O = F;
              }
            };
          }));
      })(yr)),
    yr
  );
}
var v0;
function dy() {
  return (v0 || ((v0 = 1), (gr.exports = fy())), gr.exports);
}
var xr = { exports: {} },
  it = {};
var g0;
function my() {
  if (g0) return it;
  g0 = 1;
  var c = Ur();
  function o(j) {
    var m = "https://react.dev/errors/" + j;
    if (1 < arguments.length) {
      m += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var O = 2; O < arguments.length; O++)
        m += "&args[]=" + encodeURIComponent(arguments[O]);
    }
    return (
      "Minified React error #" +
      j +
      "; visit " +
      m +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function d() {}
  var r = {
      d: {
        f: d,
        r: function () {
          throw Error(o(522));
        },
        D: d,
        C: d,
        L: d,
        m: d,
        X: d,
        S: d,
        M: d,
      },
      p: 0,
      findDOMNode: null,
    },
    h = Symbol.for("react.portal"),
    E = Symbol.for("react.recoverable"),
    p = Symbol.for("react.optimistic_key");
  function z(j, m, O) {
    var B =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: h,
      key: B == null ? null : B === p ? p : "" + B,
      children: j,
      containerInfo: m,
      implementation: O,
    };
  }
  var C = c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function M(j, m) {
    if (j === "font") return "";
    if (typeof m == "string") return m === "use-credentials" ? m : "";
  }
  return (
    (it.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r),
    (it.browser = function (j) {
      return { $$typeof: E, _reason: j };
    }),
    (it.createPortal = function (j, m) {
      var O =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!m || (m.nodeType !== 1 && m.nodeType !== 9 && m.nodeType !== 11))
        throw Error(o(299));
      return z(j, m, null, O);
    }),
    (it.flushSync = function (j) {
      var m = C.T,
        O = r.p;
      try {
        if (((C.T = null), (r.p = 2), j)) return j();
      } finally {
        ((C.T = m), (r.p = O), r.d.f());
      }
    }),
    (it.preconnect = function (j, m) {
      typeof j == "string" &&
        (m
          ? ((m = m.crossOrigin),
            (m =
              typeof m == "string"
                ? m === "use-credentials"
                  ? m
                  : ""
                : void 0))
          : (m = null),
        r.d.C(j, m));
    }),
    (it.prefetchDNS = function (j) {
      typeof j == "string" && r.d.D(j);
    }),
    (it.preinit = function (j, m) {
      if (typeof j == "string" && m && typeof m.as == "string") {
        var O = m.as,
          B = M(O, m.crossOrigin),
          R = typeof m.integrity == "string" ? m.integrity : void 0,
          N = typeof m.fetchPriority == "string" ? m.fetchPriority : void 0;
        O === "style"
          ? r.d.S(j, typeof m.precedence == "string" ? m.precedence : void 0, {
              crossOrigin: B,
              integrity: R,
              fetchPriority: N,
            })
          : O === "script" &&
            r.d.X(j, {
              crossOrigin: B,
              integrity: R,
              fetchPriority: N,
              nonce: typeof m.nonce == "string" ? m.nonce : void 0,
            });
      }
    }),
    (it.preinitModule = function (j, m) {
      if (typeof j == "string")
        if (typeof m == "object" && m !== null) {
          if (m.as == null || m.as === "script") {
            var O = M(m.as, m.crossOrigin);
            r.d.M(j, {
              crossOrigin: O,
              integrity: typeof m.integrity == "string" ? m.integrity : void 0,
              nonce: typeof m.nonce == "string" ? m.nonce : void 0,
              fetchPriority:
                typeof m.fetchPriority == "string" ? m.fetchPriority : void 0,
            });
          }
        } else m == null && r.d.M(j);
    }),
    (it.preload = function (j, m) {
      if (
        typeof j == "string" &&
        typeof m == "object" &&
        m !== null &&
        typeof m.as == "string"
      ) {
        var O = m.as,
          B = M(O, m.crossOrigin);
        r.d.L(j, O, {
          crossOrigin: B,
          integrity: typeof m.integrity == "string" ? m.integrity : void 0,
          nonce: typeof m.nonce == "string" ? m.nonce : void 0,
          type: typeof m.type == "string" ? m.type : void 0,
          fetchPriority:
            typeof m.fetchPriority == "string" ? m.fetchPriority : void 0,
          referrerPolicy:
            typeof m.referrerPolicy == "string" ? m.referrerPolicy : void 0,
          imageSrcSet:
            typeof m.imageSrcSet == "string" ? m.imageSrcSet : void 0,
          imageSizes: typeof m.imageSizes == "string" ? m.imageSizes : void 0,
          media: typeof m.media == "string" ? m.media : void 0,
        });
      }
    }),
    (it.preloadModule = function (j, m) {
      if (typeof j == "string")
        if (m) {
          var O = M(m.as, m.crossOrigin);
          r.d.m(j, {
            as: typeof m.as == "string" && m.as !== "script" ? m.as : void 0,
            crossOrigin: O,
            integrity: typeof m.integrity == "string" ? m.integrity : void 0,
            nonce: typeof m.nonce == "string" ? m.nonce : void 0,
            fetchPriority:
              typeof m.fetchPriority == "string" ? m.fetchPriority : void 0,
          });
        } else r.d.m(j);
    }),
    (it.requestFormReset = function (j) {
      r.d.r(j);
    }),
    (it.unstable_batchedUpdates = function (j, m) {
      return j(m);
    }),
    (it.useFormState = function (j, m, O) {
      return C.H.useFormState(j, m, O);
    }),
    (it.useFormStatus = function () {
      return C.H.useHostTransitionStatus();
    }),
    (it.version = "19.3.1"),
    it
  );
}
var y0;
function hy() {
  if (y0) return xr.exports;
  y0 = 1;
  function c() {
    if (!(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    ))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (o) {
        console.error(o);
      }
  }
  return (c(), (xr.exports = my()), xr.exports);
}
var x0;
function vy() {
  if (x0) return Hu;
  x0 = 1;
  var c = dy(),
    o = Ur(),
    d = hy();
  function r(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        t += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return (
      "Minified React error #" +
      e +
      "; visit " +
      t +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function h(e) {
    return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
  }
  function E(e) {
    for (var t = e, l = t; l && !l.alternate;)
      ((t = l), (t.flags & 4098) !== 0 && (e = t.return), (l = t.return));
    for (; t.return;) t = t.return;
    return t.tag === 3 ? e : null;
  }
  function p(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (
        (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
        t !== null)
      )
        return t.dehydrated;
    }
    return null;
  }
  function z(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (
        (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
        t !== null)
      )
        return t.dehydrated;
    }
    return null;
  }
  function C(e) {
    if (E(e) !== e) throw Error(r(188));
  }
  function M(e) {
    var t = e.alternate;
    if (!t) {
      if (((t = E(e)), t === null)) throw Error(r(188));
      return t !== e ? null : e;
    }
    for (var l = e, a = t; ;) {
      var n = l.return;
      if (n === null) break;
      var u = n.alternate;
      if (u === null) {
        if (((a = n.return), a !== null)) {
          l = a;
          continue;
        }
        break;
      }
      if (n.child === u.child) {
        for (u = n.child; u;) {
          if (u === l) return (C(n), e);
          if (u === a) return (C(n), t);
          u = u.sibling;
        }
        throw Error(r(188));
      }
      if (l.return !== a.return) ((l = n), (a = u));
      else {
        for (var s = !1, f = n.child; f;) {
          if (f === l) {
            ((s = !0), (l = n), (a = u));
            break;
          }
          if (f === a) {
            ((s = !0), (a = n), (l = u));
            break;
          }
          f = f.sibling;
        }
        if (!s) {
          for (f = u.child; f;) {
            if (f === l) {
              ((s = !0), (l = u), (a = n));
              break;
            }
            if (f === a) {
              ((s = !0), (a = u), (l = n));
              break;
            }
            f = f.sibling;
          }
          if (!s) throw Error(r(189));
        }
      }
      if (l.alternate !== a) throw Error(r(190));
    }
    if (l.tag !== 3) throw Error(r(188));
    return l.stateNode.current === l ? e : t;
  }
  function j(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null;) {
      if (((t = j(e)), t !== null)) return t;
      e = e.sibling;
    }
    return null;
  }
  function m(e, t, l, a, n, u) {
    for (; e !== null;) {
      if (
        ((e.tag === 5 || e.tag === 27 || e.tag === 6) && l(e, a, n, u)) ||
        ((e.tag !== 22 || e.memoizedState === null) &&
          (t || (e.tag !== 5 && e.tag !== 27)) &&
          m(e.child, t, l, a, n, u))
      )
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function O(e) {
    for (e = e.return; e !== null;) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function B(e) {
    var t = !1;
    for (
      e = e.return;
      e !== null &&
      (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27));
    )
      e = e.return;
    return t;
  }
  function R(e) {
    var t = [null, null],
      l = O(e);
    return (l === null || N(t, e, l.child, { foundSelf: !1 }), t);
  }
  function N(e, t, l, a) {
    for (; l !== null;) {
      if (l === t) a.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (a.foundSelf) return ((e[1] = l), !0);
        e[0] = l;
      } else if (
        (l.tag !== 22 || l.memoizedState === null) &&
        N(e, t, l.child, a)
      )
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function U(e) {
    switch (e.tag) {
      case 5:
      case 27:
      case 6:
        return e.stateNode;
      case 3:
        return e.stateNode.containerInfo;
      default:
        throw Error(r(559));
    }
  }
  var Y = null,
    ne = null;
  function V(e, t, l) {
    return e === l ? !0 : e === t ? ((Y = e), !0) : !1;
  }
  function re(e, t, l) {
    return e === l
      ? ((ne = e), !1)
      : e === t
        ? (ne !== null && (Y = e), !0)
        : !1;
  }
  function He(e) {
    if (e === null) return null;
    do e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function ue(e, t, l) {
    for (var a = 0, n = e; n; n = l(n)) a++;
    n = 0;
    for (var u = t; u; u = l(u)) n++;
    for (; 0 < a - n;) ((e = l(e)), a--);
    for (; 0 < n - a;) ((t = l(t)), n--);
    for (; a--;) {
      if (e === t || (t !== null && e === t.alternate)) return e;
      ((e = l(e)), (t = l(t)));
    }
    return null;
  }
  var ie = Object.assign,
    Q = Symbol.for("react.element"),
    Se = Symbol.for("react.transitional.element"),
    Me = Symbol.for("react.portal"),
    xe = Symbol.for("react.fragment"),
    Qe = Symbol.for("react.strict_mode"),
    pt = Symbol.for("react.profiler"),
    Ut = Symbol.for("react.consumer"),
    J = Symbol.for("react.context"),
    q = Symbol.for("react.forward_ref"),
    Z = Symbol.for("react.suspense"),
    F = Symbol.for("react.suspense_list"),
    ce = Symbol.for("react.memo"),
    Ne = Symbol.for("react.lazy"),
    bt = Symbol.for("react.activity"),
    St = Symbol.for("react.legacy_hidden"),
    dt = Symbol.for("react.memo_cache_sentinel"),
    y = Symbol.for("react.view_transition"),
    H = Symbol.for("react.recoverable"),
    $ = Symbol.iterator;
  function W(e) {
    return e === null || typeof e != "object"
      ? null
      : ((e = ($ && e[$]) || e["@@iterator"]),
        typeof e == "function" ? e : null);
  }
  var ve = Symbol.for("react.client.reference");
  function pe(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === ve ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case xe:
        return "Fragment";
      case pt:
        return "Profiler";
      case Qe:
        return "StrictMode";
      case Z:
        return "Suspense";
      case F:
        return "SuspenseList";
      case bt:
        return "Activity";
      case y:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case Me:
          return "Portal";
        case J:
          return e.displayName || "Context";
        case Ut:
          return (e._context.displayName || "Context") + ".Consumer";
        case q:
          var t = e.render;
          return (
            (e = e.displayName),
            e ||
              ((e = t.displayName || t.name || ""),
              (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
            e
          );
        case ce:
          return (
            (t = e.displayName || null),
            t !== null ? t : pe(e.type) || "Memo"
          );
        case Ne:
          ((t = e._payload), (e = e._init));
          try {
            return pe(e(t));
          } catch {}
      }
    return null;
  }
  var je = Array.isArray,
    k = o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    ee = d.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    Ht = { pending: !1, data: null, method: null, action: null },
    Mc = [],
    Va = -1;
  function al(e) {
    return { current: e };
  }
  function Pe(e) {
    0 > Va || ((e.current = Mc[Va]), (Mc[Va] = null), Va--);
  }
  function De(e, t) {
    (Va++, (Mc[Va] = e.current), (e.current = t));
  }
  var nl = al(null),
    Gn = al(null),
    ql = al(null),
    Zu = al(null);
  function Ku(e, t) {
    switch ((De(ql, t), De(Gn, e), De(nl, null), t.nodeType)) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? ph(e) : 0;
        break;
      default:
        if (((e = t.tagName), (t = t.namespaceURI)))
          ((t = ph(t)), (e = bh(t, e)));
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    (Pe(nl), De(nl, e));
  }
  function Qa() {
    (Pe(nl), Pe(Gn), Pe(ql));
  }
  function wc(e) {
    var t = e.memoizedState;
    (t !== null && ((Mn._currentValue = t.memoizedState), De(Zu, e)),
      (t = nl.current));
    var l = bh(t, e.type);
    t !== l && (De(Gn, e), De(nl, l));
  }
  function ku(e) {
    (Gn.current === e && (Pe(nl), Pe(Gn)),
      Zu.current === e && (Pe(Zu), (Mn._currentValue = Ht)));
  }
  var Dc, Lr;
  function Bl(e) {
    if (Dc === void 0)
      try {
        throw Error();
      } catch (l) {
        var t = l.stack.trim().match(/\n( *(at )?)/);
        ((Dc = (t && t[1]) || ""),
          (Lr =
            -1 <
            l.stack.indexOf(`
    at`)
              ? " (<anonymous>)"
              : -1 < l.stack.indexOf("@")
                ? "@unknown:0:0"
                : ""));
      }
    return (
      `
` +
      Dc +
      e +
      Lr
    );
  }
  var Rc = !1;
  function Uc(e, t) {
    if (!e || Rc) return "";
    Rc = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function () {
          try {
            if (t) {
              var D = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(D.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(D, []);
                } catch (G) {
                  var x = G;
                }
                Reflect.construct(e, [], D);
              } else {
                try {
                  D.call();
                } catch (G) {
                  x = G;
                }
                D = !1;
                try {
                  var A = Object.getOwnPropertyDescriptor(e.prototype, "props");
                  (Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function () {
                      throw Error();
                    },
                  }),
                    (D = !0),
                    new e());
                } finally {
                  D &&
                    (A !== void 0
                      ? Object.defineProperty(e.prototype, "props", A)
                      : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (G) {
                x = G;
              }
              (D = e()) &&
                typeof D.catch == "function" &&
                D.catch(function () {});
            }
          } catch (G) {
            if (G && x && typeof G.stack == "string") return [G.stack, x.stack];
          }
          return [null, null];
        },
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var n = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name",
      );
      n &&
        n.configurable &&
        Object.defineProperty(a.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot",
        });
      var u = a.DetermineComponentFrameRoot(),
        s = u[0],
        f = u[1];
      if (s && f) {
        var v = s.split(`
`),
          S = f.split(`
`);
        for (
          n = a = 0;
          a < v.length && !v[a].includes("DetermineComponentFrameRoot");
        )
          a++;
        for (; n < S.length && !S[n].includes("DetermineComponentFrameRoot");)
          n++;
        if (a === v.length || n === S.length)
          for (
            a = v.length - 1, n = S.length - 1;
            1 <= a && 0 <= n && v[a] !== S[n];
          )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (v[a] !== S[n]) {
            if (a !== 1 || n !== 1)
              do
                if ((a--, n--, 0 > n || v[a] !== S[n])) {
                  var _ =
                    `
` + v[a].replace(" at new ", " at ");
                  return (
                    e.displayName &&
                      _.includes("<anonymous>") &&
                      (_ = _.replace("<anonymous>", e.displayName)),
                    _
                  );
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      ((Rc = !1), (Error.prepareStackTrace = l));
    }
    return (l = e ? e.displayName || e.name : "") ? Bl(l) : "";
  }
  function dv(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Bl(e.type);
      case 16:
        return Bl("Lazy");
      case 13:
        return e.child !== t && t !== null
          ? Bl("Suspense Fallback")
          : Bl("Suspense");
      case 19:
        return Bl("SuspenseList");
      case 0:
      case 15:
        return Uc(e.type, !1);
      case 11:
        return Uc(e.type.render, !1);
      case 1:
        return Uc(e.type, !0);
      case 31:
        return Bl("Activity");
      case 30:
        return Bl("ViewTransition");
      default:
        return "";
    }
  }
  function Yr(e) {
    try {
      var t = "",
        l = null;
      do ((t += dv(e, l)), (l = e), (e = e.return));
      while (e);
      return t;
    } catch (a) {
      return (
        `
Error generating stack: ` +
        a.message +
        `
` +
        a.stack
      );
    }
  }
  var Hc = Object.prototype.hasOwnProperty,
    qc = c.unstable_scheduleCallback,
    Bc = c.unstable_cancelCallback,
    mv = c.unstable_shouldYield,
    hv = c.unstable_requestPaint,
    jt = c.unstable_now,
    vv = c.unstable_getCurrentPriorityLevel,
    Gr = c.unstable_ImmediatePriority,
    Vr = c.unstable_UserBlockingPriority,
    Ju = c.unstable_NormalPriority,
    gv = c.unstable_LowPriority,
    Qr = c.unstable_IdlePriority,
    yv = c.log,
    xv = c.unstable_setDisableYieldValue,
    Vn = null,
    Nt = null;
  function Ll(e) {
    if (
      (typeof yv == "function" && xv(e),
      Nt && typeof Nt.setStrictMode == "function")
    )
      try {
        Nt.setStrictMode(Vn, e);
      } catch {}
  }
  var Et = Math.clz32 ? Math.clz32 : Sv,
    pv = Math.log,
    bv = Math.LN2;
  function Sv(e) {
    return ((e >>>= 0), e === 0 ? 32 : (31 - ((pv(e) / bv) | 0)) | 0);
  }
  var Fu = 256,
    $u = 262144,
    Wu = 4194304;
  function ha(e) {
    var t = e & 42;
    if (t !== 0) return t;
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return e & -e;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e;
    }
  }
  function Iu(e, t, l) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var n = 0,
      u = e.suspendedLanes,
      s = e.pingedLanes;
    e = e.warmLanes;
    var f = a & 134217727;
    return (
      f !== 0
        ? ((a = f & ~u),
          a !== 0
            ? (n = ha(a))
            : ((s &= f),
              s !== 0
                ? (n = ha(s))
                : l || ((l = f & ~e), l !== 0 && (n = ha(l)))))
        : ((f = a & ~u),
          f !== 0
            ? (n = ha(f))
            : s !== 0
              ? (n = ha(s))
              : l || ((l = a & ~e), l !== 0 && (n = ha(l)))),
      n === 0
        ? 0
        : t !== 0 &&
            t !== n &&
            (t & u) === 0 &&
            ((u = n & -n),
            (l = t & -t),
            u >= l || (u === 32 && (l & 4194048) !== 0))
          ? t
          : n
    );
  }
  function Qn(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Xr(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= t; 0 < l;) {
        var a = 31 - Et(l),
          n = 1 << a;
        ((t |= e[a]), (l &= ~n));
      }
    return t;
  }
  function jv(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Zr() {
    var e = Wu;
    return ((Wu <<= 1), (Wu & 62914560) === 0 && (Wu = 4194304), e);
  }
  function Lc(e) {
    for (var t = [], l = 0; 31 > l; l++) t.push(e);
    return t;
  }
  function Xn(e, t) {
    ((e.pendingLanes |= t),
      t !== 268435456 &&
        ((e.suspendedLanes = 0), (e.pingedLanes = 0), (e.warmLanes = 0)));
  }
  function Nv(e, t, l, a, n, u) {
    var s = e.pendingLanes;
    ((e.pendingLanes = l),
      (e.suspendedLanes = 0),
      (e.pingedLanes = 0),
      (e.warmLanes = 0),
      (e.expiredLanes &= l),
      (e.entangledLanes &= l),
      (e.errorRecoveryDisabledLanes &= l),
      (e.shellSuspendCounter = 0));
    var f = e.entanglements,
      v = e.expirationTimes,
      S = e.hiddenUpdates;
    for (l = s & ~l; 0 < l;) {
      var _ = 31 - Et(l),
        D = 1 << _;
      ((f[_] = 0), (v[_] = -1));
      var x = S[_];
      if (x !== null)
        for (S[_] = null, _ = 0; _ < x.length; _++) {
          var A = x[_];
          A !== null && (A.lane &= -536870913);
        }
      l &= ~D;
    }
    (a !== 0 && Kr(e, a, 0),
      u !== 0 && n === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(s & ~t)));
  }
  function Kr(e, t, l) {
    ((e.pendingLanes |= t), (e.suspendedLanes &= ~t));
    var a = 31 - Et(t);
    ((e.entangledLanes |= t),
      (e.entanglements[a] = e.entanglements[a] | 1073741824 | (l & 261930)));
  }
  function kr(e, t) {
    var l = (e.entangledLanes |= t);
    for (e = e.entanglements; l;) {
      var a = 31 - Et(l),
        n = 1 << a;
      ((n & t) | (e[a] & t) && (e[a] |= t), (l &= ~n));
    }
  }
  function Jr(e, t) {
    var l = t & -t;
    return (
      (l = (l & 42) !== 0 ? 1 : Yc(l)),
      (l & (e.suspendedLanes | t)) !== 0 ? 0 : l
    );
  }
  function Yc(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function Gc(e) {
    return (
      (e &= -e),
      2 < e ? (8 < e ? ((e & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
    );
  }
  function Fr() {
    var e = ee.p;
    return e !== 0 ? e : ((e = window.event), e === void 0 ? 32 : a0(e.type));
  }
  function $r(e, t) {
    var l = ee.p;
    try {
      return ((ee.p = e), t());
    } finally {
      ee.p = l;
    }
  }
  var bl = Math.random().toString(36).slice(2),
    et = "__reactFiber$" + bl,
    mt = "__reactProps$" + bl,
    Xa = "__reactContainer$" + bl,
    Wr = "__reactEvents$" + bl,
    Ev = "__reactListeners$" + bl,
    Tv = "__reactHandles$" + bl,
    Ir = "__reactResources$" + bl,
    Zn = "__reactMarker$" + bl,
    Pu = "__reactLoad$" + bl;
  function ei(e) {
    (delete e[et], delete e[mt], delete e[Ev], delete e[Tv]);
  }
  function va(e) {
    var t;
    if ((t = e[et])) return t;
    for (var l = e.parentNode; l;) {
      if ((t = l[Xa] || l[et])) {
        if (
          ((l = t.alternate),
          t.child !== null || (l !== null && l.child !== null))
        )
          for (e = qh(e); e !== null;) {
            if ((l = e[et])) return l;
            e = qh(e);
          }
        return t;
      }
      ((e = l), (l = e.parentNode));
    }
    return null;
  }
  function Za(e) {
    if ((e = e[et] || e[Xa])) {
      var t = e.tag;
      if (
        t === 5 ||
        t === 6 ||
        t === 13 ||
        t === 31 ||
        t === 26 ||
        t === 27 ||
        t === 3
      )
        return e;
    }
    return null;
  }
  function Kn(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(r(33));
  }
  function Ka(e) {
    var t = e[Ir];
    return (
      t ||
        (t = e[Ir] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
      t
    );
  }
  function Fe(e) {
    e[Zn] = !0;
  }
  function Pr(e) {
    e[Pu] = void 0;
  }
  var ef = new Set(),
    tf = {};
  function ga(e, t) {
    (ka(e, t), ka(e + "Capture", t));
  }
  function ka(e, t) {
    for (tf[e] = t, e = 0; e < t.length; e++) ef.add(t[e]);
  }
  var zv = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
    ),
    lf = {},
    af = {};
  function Av(e) {
    return Hc.call(af, e)
      ? !0
      : Hc.call(lf, e)
        ? !1
        : zv.test(e)
          ? (af[e] = !0)
          : ((lf[e] = !0), !1);
  }
  var Ee = !1;
  function nf() {
    var e = Ee;
    return ((Ee = !1), e);
  }
  function ti(e, t, l) {
    if (Av(t))
      if (l === null) e.removeAttribute(t);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var a = t.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, l);
      }
  }
  function li(e, t, l) {
    if (l === null) e.removeAttribute(t);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, l);
    }
  }
  function Sl(e, t, l, a) {
    if (a === null) e.removeAttribute(l);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(l);
          return;
      }
      e.setAttributeNS(t, l, a);
    }
  }
  function Tt(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function uf(e) {
    var t = e.type;
    return (
      (e = e.nodeName) &&
      e.toLowerCase() === "input" &&
      (t === "checkbox" || t === "radio")
    );
  }
  function Ov(e, t, l) {
    var a = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
    if (
      !e.hasOwnProperty(t) &&
      typeof a < "u" &&
      typeof a.get == "function" &&
      typeof a.set == "function"
    ) {
      var n = a.get,
        u = a.set;
      return (
        Object.defineProperty(e, t, {
          configurable: !0,
          get: function () {
            return n.call(this);
          },
          set: function (s) {
            ((l = "" + s), u.call(this, s));
          },
        }),
        Object.defineProperty(e, t, { enumerable: a.enumerable }),
        {
          getValue: function () {
            return l;
          },
          setValue: function (s) {
            l = "" + s;
          },
          stopTracking: function () {
            ((e._valueTracker = null), delete e[t]);
          },
        }
      );
    }
  }
  function Vc(e) {
    if (!e._valueTracker) {
      var t = uf(e) ? "checked" : "value";
      e._valueTracker = Ov(e, t, "" + e[t]);
    }
  }
  function cf(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var l = t.getValue(),
      a = "";
    return (
      e && (a = uf(e) ? (e.checked ? "true" : "false") : e.value),
      (e = a),
      e !== l ? (t.setValue(e), !0) : !1
    );
  }
  var _v = /[\n"\\]/g;
  function qt(e) {
    return e.replace(_v, function (t) {
      return "\\" + t.charCodeAt(0).toString(16) + " ";
    });
  }
  function Qc(e, t, l, a, n, u, s, f) {
    ((e.name = ""),
      s != null &&
      typeof s != "function" &&
      typeof s != "symbol" &&
      typeof s != "boolean"
        ? (e.type = s)
        : e.removeAttribute("type"),
      t != null
        ? s === "number"
          ? ((t === 0 && e.value === "") || e.value != t) &&
            (e.value = "" + Tt(t))
          : e.value !== "" + Tt(t) && (e.value = "" + Tt(t))
        : (s !== "submit" && s !== "reset") || e.removeAttribute("value"),
      t != null
        ? s === "number" && e.value == t
          ? Xc(e, Tt(e.value))
          : Xc(e, Tt(t))
        : l != null
          ? Xc(e, Tt(l))
          : a != null && e.removeAttribute("value"),
      n == null && u != null && (e.defaultChecked = !!u),
      n != null &&
        (e.checked = n && typeof n != "function" && typeof n != "symbol"),
      f != null &&
      typeof f != "function" &&
      typeof f != "symbol" &&
      typeof f != "boolean"
        ? (e.name = "" + Tt(f))
        : e.removeAttribute("name"));
  }
  function sf(e, t, l, a, n, u, s, f) {
    if (
      (u != null &&
        typeof u != "function" &&
        typeof u != "symbol" &&
        typeof u != "boolean" &&
        (e.type = u),
      t != null || l != null)
    ) {
      if (!((u !== "submit" && u !== "reset") || t != null)) {
        Vc(e);
        return;
      }
      ((l = l != null ? "" + Tt(l) : ""),
        (t = t != null ? "" + Tt(t) : l),
        f || t === e.value || (e.value = t),
        (e.defaultValue = t));
    }
    ((a = a ?? n),
      (a = typeof a != "function" && typeof a != "symbol" && !!a),
      (e.checked = f ? e.checked : !!a),
      (e.defaultChecked = !!a),
      s != null &&
        typeof s != "function" &&
        typeof s != "symbol" &&
        typeof s != "boolean" &&
        (e.name = s),
      Vc(e));
  }
  function Xc(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function Ja(e, t, l, a) {
    if (((e = e.options), t)) {
      t = {};
      for (var n = 0; n < l.length; n++) t["$" + l[n]] = !0;
      for (l = 0; l < e.length; l++)
        ((n = t.hasOwnProperty("$" + e[l].value)),
          e[l].selected !== n && (e[l].selected = n),
          n && a && (e[l].defaultSelected = !0));
    } else {
      for (l = "" + Tt(l), t = null, n = 0; n < e.length; n++) {
        if (e[n].value === l) {
          ((e[n].selected = !0), a && (e[n].defaultSelected = !0));
          return;
        }
        t !== null || e[n].disabled || (t = e[n]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function of(e, t, l) {
    if (
      t != null &&
      ((t = "" + Tt(t)), t !== e.value && (e.value = t), l == null)
    ) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = l != null ? "" + Tt(l) : "";
  }
  function rf(e, t, l, a) {
    if (t == null) {
      if (a != null) {
        if (l != null) throw Error(r(92));
        if (je(a)) {
          if (1 < a.length) throw Error(r(93));
          a = a[0];
        }
        l = a;
      }
      (l == null && (l = ""), (t = l));
    }
    ((l = Tt(t)),
      (e.defaultValue = l),
      (a = e.textContent),
      a === l && a !== "" && a !== null && (e.value = a),
      Vc(e));
  }
  function Fa(e, t) {
    if (t) {
      var l = e.firstChild;
      if (l && l === e.lastChild && l.nodeType === 3) {
        l.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Cv = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " ",
    ),
  );
  function ff(e, t, l) {
    var a = t.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === ""
      ? a
        ? e.setProperty(t, "")
        : t === "float"
          ? (e.cssFloat = "")
          : (e[t] = "")
      : a
        ? e.setProperty(t, l)
        : typeof l != "number" || l === 0 || Cv.has(t)
          ? t === "float"
            ? (e.cssFloat = l)
            : (e[t] = ("" + l).trim())
          : (e[t] = l + "px");
  }
  function df(e, t, l) {
    if (t != null && typeof t != "object") throw Error(r(62));
    if (((e = e.style), l != null)) {
      for (var a in l)
        !l.hasOwnProperty(a) ||
          (t != null && t.hasOwnProperty(a)) ||
          (a.indexOf("--") === 0
            ? e.setProperty(a, "")
            : a === "float"
              ? (e.cssFloat = "")
              : (e[a] = ""),
          (Ee = !0));
      for (var n in t)
        ((a = t[n]),
          t.hasOwnProperty(n) && l[n] !== a && (ff(e, n, a), (Ee = !0)));
    } else for (var u in t) t.hasOwnProperty(u) && ff(e, u, t[u]);
  }
  function Zc(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Mv = new Map([
      ["acceptCharset", "accept-charset"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
      ["crossOrigin", "crossorigin"],
      ["accentHeight", "accent-height"],
      ["alignmentBaseline", "alignment-baseline"],
      ["arabicForm", "arabic-form"],
      ["baselineShift", "baseline-shift"],
      ["capHeight", "cap-height"],
      ["clipPath", "clip-path"],
      ["clipRule", "clip-rule"],
      ["colorInterpolation", "color-interpolation"],
      ["colorInterpolationFilters", "color-interpolation-filters"],
      ["colorProfile", "color-profile"],
      ["colorRendering", "color-rendering"],
      ["dominantBaseline", "dominant-baseline"],
      ["enableBackground", "enable-background"],
      ["fillOpacity", "fill-opacity"],
      ["fillRule", "fill-rule"],
      ["floodColor", "flood-color"],
      ["floodOpacity", "flood-opacity"],
      ["fontFamily", "font-family"],
      ["fontSize", "font-size"],
      ["fontSizeAdjust", "font-size-adjust"],
      ["fontStretch", "font-stretch"],
      ["fontStyle", "font-style"],
      ["fontVariant", "font-variant"],
      ["fontWeight", "font-weight"],
      ["glyphName", "glyph-name"],
      ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
      ["glyphOrientationVertical", "glyph-orientation-vertical"],
      ["horizAdvX", "horiz-adv-x"],
      ["horizOriginX", "horiz-origin-x"],
      ["imageRendering", "image-rendering"],
      ["letterSpacing", "letter-spacing"],
      ["lightingColor", "lighting-color"],
      ["markerEnd", "marker-end"],
      ["markerMid", "marker-mid"],
      ["markerStart", "marker-start"],
      ["maskType", "mask-type"],
      ["overlinePosition", "overline-position"],
      ["overlineThickness", "overline-thickness"],
      ["paintOrder", "paint-order"],
      ["panose-1", "panose-1"],
      ["pointerEvents", "pointer-events"],
      ["renderingIntent", "rendering-intent"],
      ["shapeRendering", "shape-rendering"],
      ["stopColor", "stop-color"],
      ["stopOpacity", "stop-opacity"],
      ["strikethroughPosition", "strikethrough-position"],
      ["strikethroughThickness", "strikethrough-thickness"],
      ["strokeDasharray", "stroke-dasharray"],
      ["strokeDashoffset", "stroke-dashoffset"],
      ["strokeLinecap", "stroke-linecap"],
      ["strokeLinejoin", "stroke-linejoin"],
      ["strokeMiterlimit", "stroke-miterlimit"],
      ["strokeOpacity", "stroke-opacity"],
      ["strokeWidth", "stroke-width"],
      ["textAnchor", "text-anchor"],
      ["textDecoration", "text-decoration"],
      ["textRendering", "text-rendering"],
      ["transformOrigin", "transform-origin"],
      ["underlinePosition", "underline-position"],
      ["underlineThickness", "underline-thickness"],
      ["unicodeBidi", "unicode-bidi"],
      ["unicodeRange", "unicode-range"],
      ["unitsPerEm", "units-per-em"],
      ["vAlphabetic", "v-alphabetic"],
      ["vHanging", "v-hanging"],
      ["vIdeographic", "v-ideographic"],
      ["vMathematical", "v-mathematical"],
      ["vectorEffect", "vector-effect"],
      ["vertAdvY", "vert-adv-y"],
      ["vertOriginX", "vert-origin-x"],
      ["vertOriginY", "vert-origin-y"],
      ["wordSpacing", "word-spacing"],
      ["writingMode", "writing-mode"],
      ["xmlnsXlink", "xmlns:xlink"],
      ["xHeight", "x-height"],
    ]),
    wv =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function ai(e) {
    return wv.test("" + e)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : e;
  }
  function ul() {}
  var Kc = null;
  function kc(e) {
    return (
      (e = e.target || e.srcElement || window),
      e.correspondingUseElement && (e = e.correspondingUseElement),
      e.nodeType === 3 ? e.parentNode : e
    );
  }
  var $a = null,
    Wa = null;
  function mf(e) {
    var t = Za(e);
    if (t && (e = t.stateNode)) {
      var l = e[mt] || null;
      e: switch (((e = t.stateNode), t.type)) {
        case "input":
          if (
            (Qc(
              e,
              l.value,
              l.defaultValue,
              l.defaultValue,
              l.checked,
              l.defaultChecked,
              l.type,
              l.name,
            ),
            (t = l.name),
            l.type === "radio" && t != null)
          ) {
            for (l = e; l.parentNode;) l = l.parentNode;
            for (
              l = l.querySelectorAll(
                'input[name="' + qt("" + t) + '"][type="radio"]',
              ),
                t = 0;
              t < l.length;
              t++
            ) {
              var a = l[t];
              if (a !== e && a.form === e.form) {
                var n = a[mt] || null;
                if (!n) throw Error(r(90));
                Qc(
                  a,
                  n.value,
                  n.defaultValue,
                  n.defaultValue,
                  n.checked,
                  n.defaultChecked,
                  n.type,
                  n.name,
                );
              }
            }
            for (t = 0; t < l.length; t++)
              ((a = l[t]), a.form === e.form && cf(a));
          }
          break e;
        case "textarea":
          of(e, l.value, l.defaultValue);
          break e;
        case "select":
          ((t = l.value), t != null && Ja(e, !!l.multiple, t, !1));
      }
    }
  }
  var Jc = !1;
  function hf(e, t, l) {
    if (Jc) return e(t, l);
    Jc = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (
        ((Jc = !1),
        ($a !== null || Wa !== null) &&
          (ac(), $a && ((t = $a), (e = Wa), (Wa = $a = null), mf(t), e)))
      )
        for (t = 0; t < e.length; t++) mf(e[t]);
    }
  }
  function kn(e, t) {
    var l = e.stateNode;
    if (l === null) return null;
    var a = l[mt] || null;
    if (a === null) return null;
    l = a[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        ((a = !a.disabled) ||
          ((e = e.type),
          (a = !(
            e === "button" ||
            e === "input" ||
            e === "select" ||
            e === "textarea"
          ))),
          (e = !a));
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (l && typeof l != "function") throw Error(r(231, t, typeof l));
    return l;
  }
  var jl = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    Fc = !1;
  if (jl)
    try {
      var Jn = {};
      (Object.defineProperty(Jn, "passive", {
        get: function () {
          Fc = !0;
        },
      }),
        window.addEventListener("test", Jn, Jn),
        window.removeEventListener("test", Jn, Jn));
    } catch {
      Fc = !1;
    }
  var Yl = null,
    $c = null,
    ni = null;
  function vf() {
    if (ni) return ni;
    var e,
      t = $c,
      l = t.length,
      a,
      n = "value" in Yl ? Yl.value : Yl.textContent,
      u = n.length;
    for (e = 0; e < l && t[e] === n[e]; e++);
    var s = l - e;
    for (a = 1; a <= s && t[l - a] === n[u - a]; a++);
    return (ni = n.slice(e, 1 < a ? 1 - a : void 0));
  }
  function ui(e) {
    var t = e.keyCode;
    return (
      "charCode" in e
        ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
        : (e = t),
      e === 10 && (e = 13),
      32 <= e || e === 13 ? e : 0
    );
  }
  function ii() {
    return !0;
  }
  function gf() {
    return !1;
  }
  function st(e) {
    function t(l, a, n, u, s) {
      ((this._reactName = l),
        (this._targetInst = n),
        (this.type = a),
        (this.nativeEvent = u),
        (this.target = s),
        (this.currentTarget = null));
      for (var f in e)
        e.hasOwnProperty(f) && ((l = e[f]), (this[f] = l ? l(u) : u[f]));
      return (
        (this.isDefaultPrevented = (
          u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1
        )
          ? ii
          : gf),
        (this.isPropagationStopped = gf),
        this
      );
    }
    return (
      ie(t.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var l = this.nativeEvent;
          l &&
            (l.preventDefault
              ? l.preventDefault()
              : typeof l.returnValue != "unknown" && (l.returnValue = !1),
            (this.isDefaultPrevented = ii));
        },
        stopPropagation: function () {
          var l = this.nativeEvent;
          l &&
            (l.stopPropagation
              ? l.stopPropagation()
              : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0),
            (this.isPropagationStopped = ii));
        },
        persist: function () {},
        isPersistent: ii,
      }),
      t
    );
  }
  var Gl = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    ci = st(Gl),
    Fn = ie({}, Gl, { view: 0, detail: 0 }),
    Dv = st(Fn),
    Wc,
    Ic,
    $n,
    si = ie({}, Fn, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: es,
      button: 0,
      buttons: 0,
      relatedTarget: function (e) {
        return e.relatedTarget === void 0
          ? e.fromElement === e.srcElement
            ? e.toElement
            : e.fromElement
          : e.relatedTarget;
      },
      movementX: function (e) {
        return "movementX" in e
          ? e.movementX
          : (e !== $n &&
              ($n && e.type === "mousemove"
                ? ((Wc = e.screenX - $n.screenX), (Ic = e.screenY - $n.screenY))
                : (Ic = Wc = 0),
              ($n = e)),
            Wc);
      },
      movementY: function (e) {
        return "movementY" in e ? e.movementY : Ic;
      },
    }),
    yf = st(si),
    Rv = ie({}, si, { dataTransfer: 0 }),
    Uv = st(Rv),
    Hv = ie({}, Fn, { relatedTarget: 0 }),
    Pc = st(Hv),
    qv = ie({}, Gl, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Bv = st(qv),
    Lv = ie({}, Gl, {
      clipboardData: function (e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      },
    }),
    Yv = st(Lv),
    Gv = ie({}, Gl, { data: 0 }),
    xf = st(Gv),
    Vv = {
      Esc: "Escape",
      Spacebar: " ",
      Left: "ArrowLeft",
      Up: "ArrowUp",
      Right: "ArrowRight",
      Down: "ArrowDown",
      Del: "Delete",
      Win: "OS",
      Menu: "ContextMenu",
      Apps: "ContextMenu",
      Scroll: "ScrollLock",
      MozPrintableKey: "Unidentified",
    },
    Qv = {
      8: "Backspace",
      9: "Tab",
      12: "Clear",
      13: "Enter",
      16: "Shift",
      17: "Control",
      18: "Alt",
      19: "Pause",
      20: "CapsLock",
      27: "Escape",
      32: " ",
      33: "PageUp",
      34: "PageDown",
      35: "End",
      36: "Home",
      37: "ArrowLeft",
      38: "ArrowUp",
      39: "ArrowRight",
      40: "ArrowDown",
      45: "Insert",
      46: "Delete",
      112: "F1",
      113: "F2",
      114: "F3",
      115: "F4",
      116: "F5",
      117: "F6",
      118: "F7",
      119: "F8",
      120: "F9",
      121: "F10",
      122: "F11",
      123: "F12",
      144: "NumLock",
      145: "ScrollLock",
      224: "Meta",
    },
    Xv = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function Zv(e) {
    var t = this.nativeEvent;
    return t.getModifierState
      ? t.getModifierState(e)
      : (e = Xv[e])
        ? !!t[e]
        : !1;
  }
  function es() {
    return Zv;
  }
  var Kv = ie({}, Fn, {
      key: function (e) {
        if (e.key) {
          var t = Vv[e.key] || e.key;
          if (t !== "Unidentified") return t;
        }
        return e.type === "keypress"
          ? ((e = ui(e)), e === 13 ? "Enter" : String.fromCharCode(e))
          : e.type === "keydown" || e.type === "keyup"
            ? Qv[e.keyCode] || "Unidentified"
            : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: es,
      charCode: function (e) {
        return e.type === "keypress" ? ui(e) : 0;
      },
      keyCode: function (e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function (e) {
        return e.type === "keypress"
          ? ui(e)
          : e.type === "keydown" || e.type === "keyup"
            ? e.keyCode
            : 0;
      },
    }),
    kv = st(Kv),
    Jv = ie({}, si, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    pf = st(Jv),
    Fv = ie({}, Gl, { submitter: 0 }),
    $v = st(Fv),
    Wv = ie({}, Fn, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: es,
    }),
    Iv = st(Wv),
    Pv = ie({}, Gl, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    e1 = st(Pv),
    t1 = ie({}, si, {
      deltaX: function (e) {
        return "deltaX" in e
          ? e.deltaX
          : "wheelDeltaX" in e
            ? -e.wheelDeltaX
            : 0;
      },
      deltaY: function (e) {
        return "deltaY" in e
          ? e.deltaY
          : "wheelDeltaY" in e
            ? -e.wheelDeltaY
            : "wheelDelta" in e
              ? -e.wheelDelta
              : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    l1 = st(t1),
    a1 = ie({}, Gl, { newState: 0, oldState: 0, source: 0 }),
    n1 = st(a1),
    u1 = [9, 13, 27, 32],
    ts = jl && "CompositionEvent" in window,
    Wn = null;
  jl && "documentMode" in document && (Wn = document.documentMode);
  var i1 = jl && "TextEvent" in window && !Wn,
    bf = jl && (!ts || (Wn && 8 < Wn && 11 >= Wn)),
    Sf = " ",
    jf = !1;
  function Nf(e, t) {
    switch (e) {
      case "keyup":
        return u1.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Ef(e) {
    return (
      (e = e.detail),
      typeof e == "object" && "data" in e ? e.data : null
    );
  }
  var Ia = !1;
  function c1(e, t) {
    switch (e) {
      case "compositionend":
        return Ef(t);
      case "keypress":
        return t.which !== 32 ? null : ((jf = !0), Sf);
      case "textInput":
        return ((e = t.data), e === Sf && jf ? null : e);
      default:
        return null;
    }
  }
  function s1(e, t) {
    if (Ia)
      return e === "compositionend" || (!ts && Nf(e, t))
        ? ((e = vf()), (ni = $c = Yl = null), (Ia = !1), e)
        : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return bf && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var o1 = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0,
  };
  function Tf(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!o1[e.type] : t === "textarea";
  }
  function zf(e, t, l, a) {
    ($a ? (Wa ? Wa.push(a) : (Wa = [a])) : ($a = a),
      (t = oc(t, "onChange")),
      0 < t.length &&
        ((l = new ci("onChange", "change", null, l, a)),
        e.push({ event: l, listeners: t })));
  }
  var In = null,
    Pn = null;
  function r1(e) {
    mh(e, 0);
  }
  function oi(e) {
    var t = Kn(e);
    if (cf(t)) return e;
  }
  function Af(e, t) {
    if (e === "change") return t;
  }
  var Of = !1;
  if (jl) {
    var ls;
    if (jl) {
      var as = "oninput" in document;
      if (!as) {
        var _f = document.createElement("div");
        (_f.setAttribute("oninput", "return;"),
          (as = typeof _f.oninput == "function"));
      }
      ls = as;
    } else ls = !1;
    Of = ls && (!document.documentMode || 9 < document.documentMode);
  }
  function Cf() {
    In && (In.detachEvent("onpropertychange", Mf), (Pn = In = null));
  }
  function Mf(e) {
    if (e.propertyName === "value" && oi(Pn)) {
      var t = [];
      (zf(t, Pn, e, kc(e)), hf(r1, t));
    }
  }
  function f1(e, t, l) {
    e === "focusin"
      ? (Cf(), (In = t), (Pn = l), In.attachEvent("onpropertychange", Mf))
      : e === "focusout" && Cf();
  }
  function d1(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return oi(Pn);
  }
  function m1(e, t) {
    if (e === "click") return oi(t);
  }
  function h1(e, t) {
    if (e === "input" || e === "change") return oi(t);
  }
  function v1(e, t) {
    return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
  }
  var zt = typeof Object.is == "function" ? Object.is : v1;
  function eu(e, t) {
    if (zt(e, t)) return !0;
    if (
      typeof e != "object" ||
      e === null ||
      typeof t != "object" ||
      t === null
    )
      return !1;
    var l = Object.keys(e),
      a = Object.keys(t);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!Hc.call(t, n) || !zt(e[n], t[n])) return !1;
    }
    return !0;
  }
  function ns(e) {
    if (
      ((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u")
    )
      return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function wf(e) {
    for (; e && e.firstChild;) e = e.firstChild;
    return e;
  }
  function Df(e, t) {
    var l = wf(e);
    e = 0;
    for (var a; l;) {
      if (l.nodeType === 3) {
        if (((a = e + l.textContent.length), e <= t && a >= t))
          return { node: l, offset: t - e };
        e = a;
      }
      e: {
        for (; l;) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break e;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = wf(l);
    }
  }
  function Rf(e, t) {
    return e && t
      ? e === t
        ? !0
        : e && e.nodeType === 3
          ? !1
          : t && t.nodeType === 3
            ? Rf(e, t.parentNode)
            : "contains" in e
              ? e.contains(t)
              : e.compareDocumentPosition
                ? !!(e.compareDocumentPosition(t) & 16)
                : !1
      : !1;
  }
  function Uf(e) {
    e =
      e != null &&
      e.ownerDocument != null &&
      e.ownerDocument.defaultView != null
        ? e.ownerDocument.defaultView
        : window;
    for (var t = ns(e.document); t instanceof e.HTMLIFrameElement;) {
      try {
        var l = typeof t.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) e = t.contentWindow;
      else break;
      t = ns(e.document);
    }
    return t;
  }
  function us(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return (
      t &&
      ((t === "input" &&
        (e.type === "text" ||
          e.type === "search" ||
          e.type === "tel" ||
          e.type === "url" ||
          e.type === "password")) ||
        t === "textarea" ||
        e.contentEditable === "true")
    );
  }
  var g1 = jl && "documentMode" in document && 11 >= document.documentMode,
    Pa = null,
    is = null,
    tu = null,
    cs = !1;
  function Hf(e, t, l) {
    var a =
      l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    cs ||
      Pa == null ||
      Pa !== ns(a) ||
      ((a = Pa),
      "selectionStart" in a && us(a)
        ? (a = { start: a.selectionStart, end: a.selectionEnd })
        : ((a = (
            (a.ownerDocument && a.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (a = {
            anchorNode: a.anchorNode,
            anchorOffset: a.anchorOffset,
            focusNode: a.focusNode,
            focusOffset: a.focusOffset,
          })),
      (tu && eu(tu, a)) ||
        ((tu = a),
        (a = oc(is, "onSelect")),
        0 < a.length &&
          ((t = new ci("onSelect", "select", null, t, l)),
          e.push({ event: t, listeners: a }),
          (t.target = Pa))));
  }
  function ya(e, t) {
    var l = {};
    return (
      (l[e.toLowerCase()] = t.toLowerCase()),
      (l["Webkit" + e] = "webkit" + t),
      (l["Moz" + e] = "moz" + t),
      l
    );
  }
  var en = {
      animationend: ya("Animation", "AnimationEnd"),
      animationiteration: ya("Animation", "AnimationIteration"),
      animationstart: ya("Animation", "AnimationStart"),
      transitionrun: ya("Transition", "TransitionRun"),
      transitionstart: ya("Transition", "TransitionStart"),
      transitioncancel: ya("Transition", "TransitionCancel"),
      transitionend: ya("Transition", "TransitionEnd"),
    },
    ss = {},
    qf = {};
  jl &&
    ((qf = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete en.animationend.animation,
      delete en.animationiteration.animation,
      delete en.animationstart.animation),
    "TransitionEvent" in window || delete en.transitionend.transition);
  function xa(e) {
    if (ss[e]) return ss[e];
    if (!en[e]) return e;
    var t = en[e],
      l;
    for (l in t) if (t.hasOwnProperty(l) && l in qf) return (ss[e] = t[l]);
    return e;
  }
  var Bf = xa("animationend"),
    Lf = xa("animationiteration"),
    Yf = xa("animationstart"),
    y1 = xa("transitionrun"),
    x1 = xa("transitionstart"),
    p1 = xa("transitioncancel"),
    Gf = xa("transitionend"),
    Vf = new Map(),
    os =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  os.push("scrollEnd");
  function Jt(e, t) {
    (Vf.set(e, t), ga(t, [e]));
  }
  var b1 = 0;
  function Nl(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = It.identifierPrefix;
    var l = b1++;
    return ((e = "_" + e + "t_" + l.toString(32) + "_"), (t.autoName = e));
  }
  function Qf(e) {
    if (e == null || typeof e == "string") return e;
    var t = null,
      l = Sn;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = e[l[a]];
        if (n != null) {
          if (n === "none") return "none";
          t = t == null ? n : t + (" " + n);
        }
      }
    return t ?? e.default;
  }
  function El(e, t) {
    return (
      (e = Qf(e)),
      (t = Qf(t)),
      t == null ? (e === "auto" ? null : e) : t === "auto" ? null : t
    );
  }
  var ri =
      typeof reportError == "function"
        ? reportError
        : function (e) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var t = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof e == "object" &&
                  e !== null &&
                  typeof e.message == "string"
                    ? String(e.message)
                    : String(e),
                error: e,
              });
              if (!window.dispatchEvent(t)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", e);
              return;
            }
            console.error(e);
          },
    Bt = [],
    tn = 0,
    rs = 0;
  function fi() {
    for (var e = tn, t = (rs = tn = 0); t < e;) {
      var l = Bt[t];
      Bt[t++] = null;
      var a = Bt[t];
      Bt[t++] = null;
      var n = Bt[t];
      Bt[t++] = null;
      var u = Bt[t];
      if (((Bt[t++] = null), a !== null && n !== null)) {
        var s = a.pending;
        (s === null ? (n.next = n) : ((n.next = s.next), (s.next = n)),
          (a.pending = n));
      }
      u !== 0 && Xf(l, n, u);
    }
  }
  function di(e, t, l, a) {
    ((Bt[tn++] = e),
      (Bt[tn++] = t),
      (Bt[tn++] = l),
      (Bt[tn++] = a),
      (rs |= a),
      (e.lanes |= a),
      (e = e.alternate),
      e !== null && (e.lanes |= a));
  }
  function fs(e, t, l, a) {
    return (di(e, t, l, a), mi(e));
  }
  function pa(e, t) {
    return (di(e, null, null, t), mi(e));
  }
  function Xf(e, t, l) {
    e.lanes |= l;
    var a = e.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, u = e.return; u !== null;)
      ((u.childLanes |= l),
        (a = u.alternate),
        a !== null && (a.childLanes |= l),
        u.tag === 22 &&
          ((e = u.stateNode), e === null || e._visibility & 1 || (n = !0)),
        (e = u),
        (u = u.return));
    return e.tag === 3
      ? ((u = e.stateNode),
        n &&
          t !== null &&
          ((n = 31 - Et(l)),
          (e = u.hiddenUpdates),
          (a = e[n]),
          a === null ? (e[n] = [t]) : a.push(t),
          (t.lane = l | 536870912)),
        u)
      : null;
  }
  function mi(e) {
    if (50 < Nu) throw ((Nu = 0), (lc = null), Error(r(185)));
    for (var t = e.return; t !== null;) ((e = t), (t = e.return));
    return e.tag === 3 ? e.stateNode : null;
  }
  var ln = {};
  function S1(e, t, l, a) {
    ((this.tag = e),
      (this.key = l),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.refCleanup = this.ref = null),
      (this.pendingProps = t),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = a),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null));
  }
  function ht(e, t, l, a) {
    return new S1(e, t, l, a);
  }
  function ds(e) {
    return ((e = e.prototype), !(!e || !e.isReactComponent));
  }
  function Tl(e, t) {
    var l = e.alternate;
    return (
      l === null
        ? ((l = ht(e.tag, t, e.key, e.mode)),
          (l.elementType = e.elementType),
          (l.type = e.type),
          (l.stateNode = e.stateNode),
          (l.alternate = e),
          (e.alternate = l))
        : ((l.pendingProps = t),
          (l.type = e.type),
          (l.flags = 0),
          (l.subtreeFlags = 0),
          (l.deletions = null)),
      (l.flags = e.flags & 1206910976),
      (l.childLanes = e.childLanes),
      (l.lanes = e.lanes),
      (l.child = e.child),
      (l.memoizedProps = e.memoizedProps),
      (l.memoizedState = e.memoizedState),
      (l.updateQueue = e.updateQueue),
      (t = e.dependencies),
      (l.dependencies =
        t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
      (l.sibling = e.sibling),
      (l.index = e.index),
      (l.ref = e.ref),
      (l.refCleanup = e.refCleanup),
      l
    );
  }
  function Zf(e, t) {
    e.flags &= 1206910978;
    var l = e.alternate;
    return (
      l === null
        ? ((e.childLanes = 0),
          (e.lanes = t),
          (e.child = null),
          (e.subtreeFlags = 0),
          (e.memoizedProps = null),
          (e.memoizedState = null),
          (e.updateQueue = null),
          (e.dependencies = null),
          (e.stateNode = null))
        : ((e.childLanes = l.childLanes),
          (e.lanes = l.lanes),
          (e.child = l.child),
          (e.subtreeFlags = 0),
          (e.deletions = null),
          (e.memoizedProps = l.memoizedProps),
          (e.memoizedState = l.memoizedState),
          (e.updateQueue = l.updateQueue),
          (e.type = l.type),
          (t = l.dependencies),
          (e.dependencies =
            t === null
              ? null
              : { lanes: t.lanes, firstContext: t.firstContext })),
      e
    );
  }
  function hi(e, t, l, a, n, u) {
    var s = 0;
    if (((a = e), typeof a == "function")) ds(a) && (s = 1);
    else if (typeof a == "string")
      s = Fg(e, l, nl.current)
        ? 26
        : e === "html" || e === "head" || e === "body"
          ? 27
          : 5;
    else
      e: switch (a) {
        case bt:
          return (
            (e = ht(31, l, t, n)),
            (e.elementType = bt),
            (e.lanes = u),
            e
          );
        case xe:
          return ba(l.children, n, u, t);
        case Qe:
          ((s = 8), (n |= 24));
          break;
        case pt:
          return (
            (e = ht(12, l, t, n | 2)),
            (e.elementType = pt),
            (e.lanes = u),
            e
          );
        case Z:
          return ((e = ht(13, l, t, n)), (e.elementType = Z), (e.lanes = u), e);
        case F:
          return ((e = ht(19, l, t, n)), (e.elementType = F), (e.lanes = u), e);
        case St:
        case y:
          return (
            (e = n | 32),
            (e = ht(30, l, t, e)),
            (e.elementType = y),
            (e.lanes = u),
            (e.stateNode = {
              autoName: null,
              paired: null,
              clones: null,
              ref: null,
            }),
            e
          );
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case J:
                s = 10;
                break e;
              case Ut:
                s = 9;
                break e;
              case q:
                s = 11;
                break e;
              case ce:
                s = 14;
                break e;
              case Ne:
                ((s = 16), (a = null));
                break e;
            }
          ((s = 29),
            (l = Error(r(130, e === null ? "null" : typeof e, ""))),
            (a = null));
      }
    return (
      (t = ht(s, l, t, n)),
      (t.elementType = e),
      (t.type = a),
      (t.lanes = u),
      t
    );
  }
  function ba(e, t, l, a) {
    return ((e = ht(7, e, a, t)), (e.lanes = l), e);
  }
  function ms(e, t, l) {
    return ((e = ht(6, e, null, t)), (e.lanes = l), e);
  }
  function Kf(e) {
    var t = ht(18, null, null, 0);
    return ((t.stateNode = e), t);
  }
  function hs(e, t, l) {
    return (
      (t = ht(4, e.children !== null ? e.children : [], e.key, t)),
      (t.lanes = l),
      (t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation,
      }),
      t
    );
  }
  var kf = new WeakMap();
  function Lt(e, t) {
    if (typeof e == "object" && e !== null) {
      var l = kf.get(e);
      return l !== void 0
        ? l
        : ((t = { value: e, source: t, stack: Yr(t) }), kf.set(e, t), t);
    }
    return { value: e, source: t, stack: Yr(t) };
  }
  var an = [],
    nn = 0,
    vi = null,
    lu = 0,
    Yt = [],
    Gt = 0,
    Vl = null,
    il = 1,
    cl = "";
  function zl(e, t) {
    ((an[nn++] = lu), (an[nn++] = vi), (vi = e), (lu = t));
  }
  function Jf(e, t, l) {
    ((Yt[Gt++] = il), (Yt[Gt++] = cl), (Yt[Gt++] = Vl), (Vl = e));
    var a = il;
    e = cl;
    var n = 32 - Et(a) - 1;
    ((a &= ~(1 << n)), (l += 1));
    var u = 32 - Et(t) + n;
    if (30 < u) {
      var s = n - (n % 5);
      ((u = (a & ((1 << s) - 1)).toString(32)),
        (a >>= s),
        (n -= s),
        (il = (1 << (32 - Et(t) + n)) | (l << n) | a),
        (cl = u + e));
    } else ((il = (1 << u) | (l << n) | a), (cl = e));
  }
  function gi(e) {
    e.return !== null && (zl(e, 1), Jf(e, 1, 0));
  }
  function vs(e) {
    for (; e === vi;)
      ((vi = an[--nn]), (an[nn] = null), (lu = an[--nn]), (an[nn] = null));
    for (; e === Vl;)
      ((Vl = Yt[--Gt]),
        (Yt[Gt] = null),
        (cl = Yt[--Gt]),
        (Yt[Gt] = null),
        (il = Yt[--Gt]),
        (Yt[Gt] = null));
  }
  function Ff(e, t) {
    ((Yt[Gt++] = il),
      (Yt[Gt++] = cl),
      (Yt[Gt++] = Vl),
      (il = t.id),
      (cl = t.overflow),
      (Vl = e));
  }
  var $e = null,
    Re = null,
    fe = !1,
    Ql = null,
    Vt = !1,
    gs = Error(r(519));
  function Xl(e) {
    var t = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1]
          ? "text"
          : "HTML",
        "",
      ),
    );
    throw (au(Lt(t, e)), gs);
  }
  function $f(e) {
    var t = e.stateNode,
      l = e.type,
      a = e.memoizedProps;
    switch (((t[et] = e), (t[mt] = a), l)) {
      case "dialog":
        (he("cancel", t), he("close", t));
        break;
      case "iframe":
      case "object":
      case "embed":
        he("load", t);
        break;
      case "video":
      case "audio":
        for (l = 0; l < Tu.length; l++) he(Tu[l], t);
        break;
      case "source":
        he("error", t);
        break;
      case "img":
      case "image":
      case "link":
        (he("error", t), he("load", t));
        break;
      case "details":
        he("toggle", t);
        break;
      case "input":
        (he("invalid", t),
          sf(
            t,
            a.value,
            a.defaultValue,
            a.checked,
            a.defaultChecked,
            a.type,
            a.name,
            !0,
          ));
        break;
      case "select":
        he("invalid", t);
        break;
      case "textarea":
        (he("invalid", t), rf(t, a.value, a.defaultValue, a.children));
    }
    ((l = a.children),
      (typeof l != "string" && typeof l != "number" && typeof l != "bigint") ||
      t.textContent === "" + l ||
      a.suppressHydrationWarning === !0 ||
      yh(t.textContent, l)
        ? (a.popover != null && (he("beforetoggle", t), he("toggle", t)),
          a.onScroll != null && he("scroll", t),
          a.onScrollEnd != null && he("scrollend", t),
          a.onClick != null && (t.onclick = ul),
          (t = !0))
        : (t = !1),
      t || Xl(e, !0));
  }
  function yi(e) {
    for ($e = e.return; $e;)
      switch ($e.tag) {
        case 5:
        case 31:
        case 13:
          Vt = !1;
          return;
        case 27:
        case 3:
          Vt = !0;
          return;
        default:
          $e = $e.return;
      }
  }
  function un(e) {
    if (e !== $e) return !1;
    if (!fe) return (yi(e), (fe = !0), !1);
    var t = e.tag,
      l;
    if (
      ((l = t !== 3 && t !== 27) &&
        ((l = t === 5) &&
          ((l = e.type),
          (l =
            !(l !== "form" && l !== "button") || ko(e.type, e.memoizedProps))),
        (l = !l)),
      l && Re && Xl(e),
      yi(e),
      t === 13)
    ) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(r(317));
      Re = Hh(e);
    } else if (t === 31) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(r(317));
      Re = Hh(e);
    } else
      t === 27
        ? ((t = Re), ia(e.type) ? ((e = lr), (lr = null), (Re = e)) : (Re = t))
        : (Re = $e ? Xt(e.stateNode.nextSibling) : null);
    return !0;
  }
  function Sa() {
    ((Re = $e = null), (fe = !1));
  }
  function ys() {
    var e = Ql;
    return (
      e !== null &&
        (yt === null ? (yt = e) : yt.push.apply(yt, e), (Ql = null)),
      e
    );
  }
  function au(e) {
    Ql === null ? (Ql = [e]) : Ql.push(e);
  }
  var xs = al(null),
    ja = null,
    Al = null;
  function Zl(e, t, l) {
    (De(xs, t._currentValue), (t._currentValue = l));
  }
  function Ol(e) {
    ((e._currentValue = xs.current), Pe(xs));
  }
  function xi(e, t, l) {
    for (; e !== null;) {
      var a = e.alternate;
      if (
        ((e.childLanes & t) !== t
          ? ((e.childLanes |= t), a !== null && (a.childLanes |= t))
          : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t),
        e === l)
      )
        break;
      e = e.return;
    }
  }
  function ps(e, t, l, a) {
    var n = e.child;
    for (n !== null && (n.return = e); n !== null;) {
      var u = n.dependencies;
      if (u !== null) {
        var s = n.child;
        u = u.firstContext;
        e: for (; u !== null;) {
          var f = u;
          u = n;
          for (var v = 0; v < t.length; v++)
            if (f.context === t[v]) {
              ((u.lanes |= l),
                (f = u.alternate),
                f !== null && (f.lanes |= l),
                xi(u.return, l, e),
                a || (s = null));
              break e;
            }
          u = f.next;
        }
      } else if (n.tag === 18) {
        if (((s = n.return), s === null)) throw Error(r(341));
        ((s.lanes |= l),
          (u = s.alternate),
          u !== null && (u.lanes |= l),
          xi(s, l, e),
          (s = null));
      } else
        n.tag === 13 &&
        n.memoizedState !== null &&
        n.memoizedState.dehydrated === null
          ? ((n.lanes |= l),
            (s = n.alternate),
            s !== null && (s.lanes |= l),
            xi(n.return, l, e),
            (s = n.child),
            (s = s !== null ? s.sibling : null))
          : (s = n.child);
      if (s !== null) s.return = n;
      else
        for (s = n; s !== null;) {
          if (s === e) {
            s = null;
            break;
          }
          if (((n = s.sibling), n !== null)) {
            ((n.return = s.return), (s = n));
            break;
          }
          s = s.return;
        }
      n = s;
    }
  }
  function Na(e, t, l, a) {
    e = null;
    for (var n = t, u = !1; n !== null;) {
      if (!u) {
        if ((n.flags & 524288) !== 0) u = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var s = n.alternate;
        if (s === null) throw Error(r(387));
        if (((s = s.memoizedProps), s !== null)) {
          var f = n.type;
          zt(n.pendingProps.value, s.value) ||
            (e !== null ? e.push(f) : (e = [f]));
        }
      } else if (n === Zu.current) {
        if (((s = n.alternate), s === null)) throw Error(r(387));
        s.memoizedState.memoizedState !== n.memoizedState.memoizedState &&
          (e !== null ? e.push(Mn) : (e = [Mn]));
      }
      n = n.return;
    }
    return (e !== null && ps(t, e, l, a), (t.flags |= 262144), e !== null);
  }
  function pi(e) {
    for (e = e.firstContext; e !== null;) {
      if (!zt(e.context._currentValue, e.memoizedValue)) return !0;
      e = e.next;
    }
    return !1;
  }
  function Ea(e) {
    ((ja = e),
      (Al = null),
      (e = e.dependencies),
      e !== null && (e.firstContext = null));
  }
  function tt(e) {
    return Wf(ja, e);
  }
  function bi(e, t) {
    return (ja === null && Ea(e), Wf(e, t));
  }
  function Wf(e, t) {
    var l = t._currentValue;
    if (((t = { context: t, memoizedValue: l, next: null }), Al === null)) {
      if (e === null) throw Error(r(308));
      ((Al = t),
        (e.dependencies = { lanes: 0, firstContext: t }),
        (e.flags |= 524288));
    } else Al = Al.next = t;
    return l;
  }
  var j1 =
      typeof AbortController < "u"
        ? AbortController
        : function () {
            var e = [],
              t = (this.signal = {
                aborted: !1,
                addEventListener: function (l, a) {
                  e.push(a);
                },
              });
            this.abort = function () {
              ((t.aborted = !0),
                e.forEach(function (l) {
                  return l();
                }));
            };
          },
    N1 = c.unstable_scheduleCallback,
    E1 = c.unstable_NormalPriority,
    Xe = {
      $$typeof: J,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    };
  function bs() {
    return { controller: new j1(), data: new Map(), refCount: 0 };
  }
  function nu(e) {
    (e.refCount--,
      e.refCount === 0 &&
        N1(E1, function () {
          e.controller.abort();
        }));
  }
  function If(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var l = e.transitionTypes;
      for (
        l === null && (l = e.transitionTypes = []), e = 0;
        e < t.length;
        e++
      ) {
        var a = t[e];
        l.indexOf(a) === -1 && l.push(a);
      }
    }
  }
  var uu = null;
  function T1(e) {
    var t = e.transitionTypes;
    return ((e.transitionTypes = null), t);
  }
  var iu = null,
    Ss = 0,
    Ta = 0,
    cn = null;
  function z1(e, t) {
    if (iu === null) {
      var l = (iu = []);
      ((Ss = 0),
        (Ta = Bo()),
        (cn = {
          status: "pending",
          value: void 0,
          then: function (a) {
            l.push(a);
          },
        }));
    }
    return (Ss++, t.then(Pf, Pf), t);
  }
  function Pf() {
    if (--Ss === 0 && ((uu = null), iu !== null)) {
      cn !== null && (cn.status = "fulfilled");
      var e = iu;
      ((iu = null), (Ta = 0), (cn = null));
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function A1(e, t) {
    var l = [],
      a = {
        status: "pending",
        value: null,
        reason: null,
        then: function (n) {
          l.push(n);
        },
      };
    return (
      e.then(
        function () {
          ((a.status = "fulfilled"), (a.value = t));
          for (var n = 0; n < l.length; n++) (0, l[n])(t);
        },
        function (n) {
          for (a.status = "rejected", a.reason = n, n = 0; n < l.length; n++)
            (0, l[n])(void 0);
        },
      ),
      a
    );
  }
  var ed = k.S;
  k.S = function (e, t) {
    if (
      ((Km = jt()),
      typeof t == "object" &&
        t !== null &&
        typeof t.then == "function" &&
        z1(e, t),
      uu !== null)
    )
      for (var l = Tn; l !== null;) (If(l, uu), (l = l.next));
    if (((l = e.types), l !== null)) {
      for (var a = Tn; a !== null;) (If(a, l), (a = a.next));
      if (Ta !== 0) {
        ((a = uu), a === null && (a = uu = []));
        for (var n = 0; n < l.length; n++) {
          var u = l[n];
          a.indexOf(u) === -1 && a.push(u);
        }
      }
    }
    ed !== null && ed(e, t);
  };
  var za = al(null);
  function js() {
    var e = za.current;
    return e !== null ? e : we.pooledCache;
  }
  function Si(e, t) {
    t === null ? De(za, za.current) : De(za, t.pool);
  }
  function td() {
    var e = js();
    return e === null ? null : { parent: Xe._currentValue, pool: e };
  }
  var sn = Error(r(460)),
    Ns = Error(r(474)),
    ji = Error(r(542)),
    Ni = { then: function () {} };
  function ld(e) {
    return ((e = e.status), e === "fulfilled" || e === "rejected");
  }
  function ad(e, t, l) {
    switch (
      ((l = e[l]),
      l === void 0 ? e.push(t) : l !== t && (t.then(ul, ul), (t = l)),
      t.status)
    ) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw (
          (e = t.reason),
          ud(e),
          e === void 0 && !("reason" in t) ? Error(r(600)) : e
        );
      default:
        if (typeof t.status == "string") t.then(ul, ul);
        else {
          if (((e = we), e !== null && 100 < e.shellSuspendCounter))
            throw Error(r(482));
          ((e = t),
            (e.status = "pending"),
            e.then(
              function (a) {
                if (t.status === "pending") {
                  var n = t;
                  ((n.status = "fulfilled"), (n.value = a));
                }
              },
              function (a) {
                if (t.status === "pending") {
                  var n = t;
                  ((n.status = "rejected"), (n.reason = a));
                }
              },
            ));
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw ((e = t.reason), ud(e), e);
        }
        throw ((Oa = t), sn);
    }
  }
  function Aa(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function"
        ? ((Oa = l), sn)
        : l;
    }
  }
  var Oa = null;
  function nd() {
    if (Oa === null) throw Error(r(459));
    var e = Oa;
    return ((Oa = null), e);
  }
  function ud(e) {
    if (e === sn || e === ji) throw Error(r(483));
  }
  var on = null,
    cu = 0;
  function Ei(e) {
    var t = cu;
    return ((cu += 1), on === null && (on = []), ad(on, e, t));
  }
  function Kl(e, t) {
    ((t = t.props.ref), (e.ref = t !== void 0 ? t : null));
  }
  function Ti(e, t) {
    throw t.$$typeof === Q
      ? Error(r(525))
      : ((e = Object.prototype.toString.call(t)),
        Error(
          r(
            31,
            e === "[object Object]"
              ? "object with keys {" + Object.keys(t).join(", ") + "}"
              : e,
          ),
        ));
  }
  function id(e) {
    function t(b, g) {
      if (e) {
        var T = b.deletions;
        T === null ? ((b.deletions = [g]), (b.flags |= 16)) : T.push(g);
      }
    }
    function l(b, g) {
      if (!e) return null;
      for (; g !== null;) (t(b, g), (g = g.sibling));
      return null;
    }
    function a(b) {
      for (var g = new Map(); b !== null;)
        (b.key === null ? g.set(b.index, b) : g.set(b.key, b), (b = b.sibling));
      return g;
    }
    function n(b, g) {
      return ((b = Tl(b, g)), (b.index = 0), (b.sibling = null), b);
    }
    function u(b, g, T) {
      return (
        (b.index = T),
        e
          ? ((T = b.alternate),
            T !== null
              ? ((T = T.index), T < g ? ((b.flags |= 2), g) : T)
              : ((b.flags |= 134217730), g))
          : ((b.flags |= 1048576), g)
      );
    }
    function s(b) {
      return (e && b.alternate === null && (b.flags |= 134217730), b);
    }
    function f(b, g, T, w) {
      return g === null || g.tag !== 6
        ? ((g = ms(T, b.mode, w)), (g.return = b), g)
        : ((g = n(g, T)), (g.return = b), g);
    }
    function v(b, g, T, w) {
      var X = T.type;
      return X === xe
        ? ((b = _(b, g, T.props.children, w, T.key)), Kl(b, T), b)
        : g !== null &&
            (g.elementType === X ||
              (typeof X == "object" &&
                X !== null &&
                X.$$typeof === Ne &&
                Aa(X) === g.type))
          ? ((g = n(g, T.props)), Kl(g, T), (g.return = b), g)
          : ((g = hi(T.type, T.key, T.props, null, b.mode, w)),
            Kl(g, T),
            (g.return = b),
            g);
    }
    function S(b, g, T, w) {
      return g === null ||
        g.tag !== 4 ||
        g.stateNode.containerInfo !== T.containerInfo ||
        g.stateNode.implementation !== T.implementation
        ? ((g = hs(T, b.mode, w)), (g.return = b), g)
        : ((g = n(g, T.children || [])), (g.return = b), g);
    }
    function _(b, g, T, w, X) {
      return g === null || g.tag !== 7
        ? ((g = ba(T, b.mode, w, X)), (g.return = b), g)
        : ((g = n(g, T)), (g.return = b), g);
    }
    function D(b, g, T) {
      if (
        (typeof g == "string" && g !== "") ||
        typeof g == "number" ||
        typeof g == "bigint"
      )
        return ((g = ms("" + g, b.mode, T)), (g.return = b), g);
      if (typeof g == "object" && g !== null) {
        switch (g.$$typeof) {
          case Se:
            return (
              (T = hi(g.type, g.key, g.props, null, b.mode, T)),
              Kl(T, g),
              (T.return = b),
              T
            );
          case Me:
            return ((g = hs(g, b.mode, T)), (g.return = b), g);
          case Ne:
            return ((g = Aa(g)), D(b, g, T));
        }
        if (je(g) || W(g))
          return ((g = ba(g, b.mode, T, null)), (g.return = b), g);
        if (typeof g.then == "function") return D(b, Ei(g), T);
        if (g.$$typeof === J) return D(b, bi(b, g), T);
        Ti(b, g);
      }
      return null;
    }
    function x(b, g, T, w) {
      var X = g !== null ? g.key : null;
      if (
        (typeof T == "string" && T !== "") ||
        typeof T == "number" ||
        typeof T == "bigint"
      )
        return X !== null ? null : f(b, g, "" + T, w);
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case Se:
            return T.key === X ? v(b, g, T, w) : null;
          case Me:
            return T.key === X ? S(b, g, T, w) : null;
          case Ne:
            return ((T = Aa(T)), x(b, g, T, w));
        }
        if (je(T) || W(T)) return X !== null ? null : _(b, g, T, w, null);
        if (typeof T.then == "function") return x(b, g, Ei(T), w);
        if (T.$$typeof === J) return x(b, g, bi(b, T), w);
        Ti(b, T);
      }
      return null;
    }
    function A(b, g, T, w, X) {
      if (
        (typeof w == "string" && w !== "") ||
        typeof w == "number" ||
        typeof w == "bigint"
      )
        return ((b = b.get(T) || null), f(g, b, "" + w, X));
      if (typeof w == "object" && w !== null) {
        switch (w.$$typeof) {
          case Se:
            return (
              (b = b.get(w.key === null ? T : w.key) || null),
              v(g, b, w, X)
            );
          case Me:
            return (
              (b = b.get(w.key === null ? T : w.key) || null),
              S(g, b, w, X)
            );
          case Ne:
            return ((w = Aa(w)), A(b, g, T, w, X));
        }
        if (je(w) || W(w)) return ((b = b.get(T) || null), _(g, b, w, X, null));
        if (typeof w.then == "function") return A(b, g, T, Ei(w), X);
        if (w.$$typeof === J) return A(b, g, T, bi(g, w), X);
        Ti(g, w);
      }
      return null;
    }
    function G(b, g, T, w) {
      for (
        var X = null, ye = null, I = g, P = (g = 0), ke = null;
        I !== null && P < T.length;
        P++
      ) {
        I.index > P ? ((ke = I), (I = null)) : (ke = I.sibling);
        var be = x(b, I, T[P], w);
        if (be === null) {
          I === null && (I = ke);
          break;
        }
        (e && I && be.alternate === null && t(b, I),
          (g = u(be, g, P)),
          ye === null ? (X = be) : (ye.sibling = be),
          (ye = be),
          (I = ke));
      }
      if (P === T.length) return (l(b, I), fe && zl(b, P), X);
      if (I === null) {
        for (; P < T.length; P++)
          ((I = D(b, T[P], w)),
            I !== null &&
              ((g = u(I, g, P)),
              ye === null ? (X = I) : (ye.sibling = I),
              (ye = I)));
        return (fe && zl(b, P), X);
      }
      for (I = a(I); P < T.length; P++)
        ((ke = A(I, b, P, T[P], w)),
          ke !== null &&
            (e &&
              ((be = ke.alternate),
              be !== null && I.delete(be.key === null ? P : be.key)),
            (g = u(ke, g, P)),
            ye === null ? (X = ke) : (ye.sibling = ke),
            (ye = ke)));
      return (
        e &&
          I.forEach(function (fa) {
            return t(b, fa);
          }),
        fe && zl(b, P),
        X
      );
    }
    function K(b, g, T, w) {
      if (T == null) throw Error(r(151));
      for (
        var X = null, ye = null, I = g, P = (g = 0), ke = null, be = T.next();
        I !== null && !be.done;
        P++, be = T.next()
      ) {
        I.index > P ? ((ke = I), (I = null)) : (ke = I.sibling);
        var fa = x(b, I, be.value, w);
        if (fa === null) {
          I === null && (I = ke);
          break;
        }
        (e && I && fa.alternate === null && t(b, I),
          (g = u(fa, g, P)),
          ye === null ? (X = fa) : (ye.sibling = fa),
          (ye = fa),
          (I = ke));
      }
      if (be.done) return (l(b, I), fe && zl(b, P), X);
      if (I === null) {
        for (; !be.done; P++, be = T.next())
          ((be = D(b, be.value, w)),
            be !== null &&
              ((g = u(be, g, P)),
              ye === null ? (X = be) : (ye.sibling = be),
              (ye = be)));
        return (fe && zl(b, P), X);
      }
      for (I = a(I); !be.done; P++, be = T.next())
        ((be = A(I, b, P, be.value, w)),
          be !== null &&
            (e &&
              ((ke = be.alternate),
              ke !== null && I.delete(ke.key === null ? P : ke.key)),
            (g = u(be, g, P)),
            ye === null ? (X = be) : (ye.sibling = be),
            (ye = be)));
      return (
        e &&
          I.forEach(function (cy) {
            return t(b, cy);
          }),
        fe && zl(b, P),
        X
      );
    }
    function oe(b, g, T, w) {
      if (
        (typeof T == "object" &&
          T !== null &&
          T.type === xe &&
          T.key === null &&
          T.props.ref === void 0 &&
          (T = T.props.children),
        typeof T == "object" && T !== null)
      ) {
        switch (T.$$typeof) {
          case Se:
            e: {
              for (var X = T.key; g !== null;) {
                if (g.key === X) {
                  if (((X = T.type), X === xe)) {
                    if (g.tag === 7) {
                      (l(b, g.sibling),
                        (w = n(g, T.props.children)),
                        Kl(w, T),
                        (w.return = b),
                        (b = w));
                      break e;
                    }
                  } else if (
                    g.elementType === X ||
                    (typeof X == "object" &&
                      X !== null &&
                      X.$$typeof === Ne &&
                      Aa(X) === g.type)
                  ) {
                    (l(b, g.sibling),
                      (w = n(g, T.props)),
                      Kl(w, T),
                      (w.return = b),
                      (b = w));
                    break e;
                  }
                  l(b, g);
                  break;
                } else t(b, g);
                g = g.sibling;
              }
              T.type === xe
                ? ((w = ba(T.props.children, b.mode, w, T.key)),
                  Kl(w, T),
                  (w.return = b),
                  (b = w))
                : ((w = hi(T.type, T.key, T.props, null, b.mode, w)),
                  Kl(w, T),
                  (w.return = b),
                  (b = w));
            }
            return s(b);
          case Me:
            e: {
              for (X = T.key; g !== null;) {
                if (g.key === X)
                  if (
                    g.tag === 4 &&
                    g.stateNode.containerInfo === T.containerInfo &&
                    g.stateNode.implementation === T.implementation
                  ) {
                    (l(b, g.sibling),
                      (w = n(g, T.children || [])),
                      (w.return = b),
                      (b = w));
                    break e;
                  } else {
                    l(b, g);
                    break;
                  }
                else t(b, g);
                g = g.sibling;
              }
              ((w = hs(T, b.mode, w)), (w.return = b), (b = w));
            }
            return s(b);
          case Ne:
            return ((T = Aa(T)), oe(b, g, T, w));
        }
        if (je(T)) return G(b, g, T, w);
        if (W(T)) {
          if (((X = W(T)), typeof X != "function")) throw Error(r(150));
          return ((T = X.call(T)), K(b, g, T, w));
        }
        if (typeof T.then == "function") return oe(b, g, Ei(T), w);
        if (T.$$typeof === J) return oe(b, g, bi(b, T), w);
        Ti(b, T);
      }
      return (typeof T == "string" && T !== "") ||
        typeof T == "number" ||
        typeof T == "bigint"
        ? ((T = "" + T),
          g !== null && g.tag === 6
            ? (l(b, g.sibling), (w = n(g, T)), (w.return = b), (b = w))
            : (l(b, g), (w = ms(T, b.mode, w)), (w.return = b), (b = w)),
          s(b))
        : l(b, g);
    }
    return function (b, g, T, w) {
      try {
        cu = 0;
        var X = oe(b, g, T, w);
        return ((on = null), X);
      } catch (I) {
        if (I === sn || I === ji) throw I;
        var ye = ht(29, I, null, b.mode);
        return ((ye.lanes = w), (ye.return = b), ye);
      }
    };
  }
  var _a = id(!0),
    cd = id(!1),
    kl = !1;
  function Es(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    };
  }
  function Ts(e, t) {
    ((e = e.updateQueue),
      t.updateQueue === e &&
        (t.updateQueue = {
          baseState: e.baseState,
          firstBaseUpdate: e.firstBaseUpdate,
          lastBaseUpdate: e.lastBaseUpdate,
          shared: e.shared,
          callbacks: null,
        }));
  }
  function Jl(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Fl(e, t, l) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (((a = a.shared), (Te & 2) !== 0)) {
      var n = a.pending;
      return (
        n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
        (a.pending = t),
        (t = mi(e)),
        Xf(e, null, l),
        t
      );
    }
    return (di(e, a, t, l), mi(e));
  }
  function su(e, t, l) {
    if (
      ((t = t.updateQueue), t !== null && ((t = t.shared), (l & 4194048) !== 0))
    ) {
      var a = t.lanes;
      ((a &= e.pendingLanes), (l |= a), (t.lanes = l), kr(e, l));
    }
  }
  function zs(e, t) {
    var l = e.updateQueue,
      a = e.alternate;
    if (a !== null && ((a = a.updateQueue), l === a)) {
      var n = null,
        u = null;
      if (((l = l.firstBaseUpdate), l !== null)) {
        do {
          var s = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null,
          };
          (u === null ? (n = u = s) : (u = u.next = s), (l = l.next));
        } while (l !== null);
        u === null ? (n = u = t) : (u = u.next = t);
      } else n = u = t;
      ((l = {
        baseState: a.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: u,
        shared: a.shared,
        callbacks: a.callbacks,
      }),
        (e.updateQueue = l));
      return;
    }
    ((e = l.lastBaseUpdate),
      e === null ? (l.firstBaseUpdate = t) : (e.next = t),
      (l.lastBaseUpdate = t));
  }
  var As = !1;
  function ou() {
    if (As) {
      var e = cn;
      if (e !== null) throw e;
    }
  }
  function ru(e, t, l, a) {
    As = !1;
    var n = e.updateQueue;
    kl = !1;
    var u = n.firstBaseUpdate,
      s = n.lastBaseUpdate,
      f = n.shared.pending;
    if (f !== null) {
      n.shared.pending = null;
      var v = f,
        S = v.next;
      ((v.next = null), s === null ? (u = S) : (s.next = S), (s = v));
      var _ = e.alternate;
      _ !== null &&
        ((_ = _.updateQueue),
        (f = _.lastBaseUpdate),
        f !== s &&
          (f === null ? (_.firstBaseUpdate = S) : (f.next = S),
          (_.lastBaseUpdate = v)));
    }
    if (u !== null) {
      var D = n.baseState;
      ((s = 0), (_ = S = v = null), (f = u));
      do {
        var x = f.lane & -536870913,
          A = x !== f.lane;
        if (A ? (ge & x) === x : (a & x) === x) {
          (x !== 0 && x === Ta && (As = !0),
            _ !== null &&
              (_ = _.next =
                {
                  lane: 0,
                  tag: f.tag,
                  payload: f.payload,
                  callback: null,
                  next: null,
                }));
          e: {
            var G = e,
              K = f;
            x = t;
            var oe = l;
            switch (K.tag) {
              case 1:
                if (((G = K.payload), typeof G == "function")) {
                  D = G.call(oe, D, x);
                  break e;
                }
                D = G;
                break e;
              case 3:
                G.flags = (G.flags & -65537) | 128;
              case 0:
                if (
                  ((G = K.payload),
                  (x = typeof G == "function" ? G.call(oe, D, x) : G),
                  x == null)
                )
                  break e;
                D = ie({}, D, x);
                break e;
              case 2:
                kl = !0;
            }
          }
          ((x = f.callback),
            x !== null &&
              ((e.flags |= 64),
              A && (e.flags |= 8192),
              (A = n.callbacks),
              A === null ? (n.callbacks = [x]) : A.push(x)));
        } else
          ((A = {
            lane: x,
            tag: f.tag,
            payload: f.payload,
            callback: f.callback,
            next: null,
          }),
            _ === null ? ((S = _ = A), (v = D)) : (_ = _.next = A),
            (s |= x));
        if (((f = f.next), f === null)) {
          if (((f = n.shared.pending), f === null)) break;
          ((A = f),
            (f = A.next),
            (A.next = null),
            (n.lastBaseUpdate = A),
            (n.shared.pending = null));
        }
      } while (!0);
      (_ === null && (v = D),
        (n.baseState = v),
        (n.firstBaseUpdate = S),
        (n.lastBaseUpdate = _),
        u === null && (n.shared.lanes = 0),
        (la |= s),
        (e.lanes = s),
        (e.memoizedState = D));
    }
  }
  function sd(e, t) {
    if (typeof e != "function") throw Error(r(191, e));
    e.call(t);
  }
  function od(e, t) {
    var l = e.callbacks;
    if (l !== null)
      for (e.callbacks = null, e = 0; e < l.length; e++) sd(l[e], t);
  }
  var $l = al(null),
    zi = al(0);
  function rd(e, t) {
    ((e = Dl), De(zi, e), De($l, t), (Dl = e | t.baseLanes));
  }
  function Os() {
    (De(zi, Dl), De($l, $l.current));
  }
  function _s() {
    ((Dl = zi.current), Pe($l), Pe(zi));
  }
  var lt = al(null),
    ct = null;
  function Wl(e) {
    var t = e.alternate;
    (De(at, at.current & 1),
      De(lt, e),
      ct === null &&
        (t === null || $l.current !== null || t.memoizedState !== null) &&
        (ct = e));
  }
  function Cs(e) {
    (De(at, at.current), De(lt, e), ct === null && (ct = e));
  }
  function fd(e) {
    e.tag === 22
      ? (De(at, at.current), De(lt, e), ct === null && (ct = e))
      : Il();
  }
  function Il() {
    (De(at, at.current), De(lt, lt.current));
  }
  function At(e) {
    (Pe(lt), ct === e && (ct = null), Pe(at));
  }
  var at = al(0);
  function fu(e, t) {
    (De(lt, lt.current), De(at, t));
  }
  function Ms(e) {
    (Pe(at), Pe(lt), ct === e && (ct = null));
  }
  function Ai(e) {
    for (var t = e; t !== null;) {
      if (t.tag === 13) {
        var l = t.memoizedState;
        if (l !== null && ((l = l.dehydrated), l === null || er(l) || tr(l)))
          return t;
      } else if (
        t.tag === 19 &&
        t.memoizedProps.revealOrder !== "independent"
      ) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        ((t.child.return = t), (t = t.child));
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null;) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      ((t.sibling.return = t.return), (t = t.sibling));
    }
    return null;
  }
  var _l = 0,
    se = null,
    Ce = null,
    Ze = null,
    Oi = !1,
    rn = !1,
    Ca = !1,
    _i = 0,
    du = 0,
    fn = null,
    O1 = 0;
  function Ye() {
    throw Error(r(321));
  }
  function ws(e, t) {
    if (t === null) return !1;
    for (var l = 0; l < t.length && l < e.length; l++)
      if (!zt(e[l], t[l])) return !1;
    return !0;
  }
  function Ds(e, t, l, a, n, u) {
    return (
      (_l = u),
      (se = t),
      (t.memoizedState = null),
      (t.updateQueue = null),
      (t.lanes = 0),
      (k.H = e === null || e.memoizedState === null ? Jd : Fd),
      (Ca = !1),
      (u = l(a, n)),
      (Ca = !1),
      rn && (u = md(t, l, a, n)),
      dd(e),
      u
    );
  }
  function dd(e) {
    k.H = Hi;
    var t = Ce !== null && Ce.next !== null;
    if (((_l = 0), (Ze = Ce = se = null), (Oi = !1), (du = 0), (fn = null), t))
      throw Error(r(300));
    e === null ||
      Ke ||
      ((e = e.dependencies), e !== null && pi(e) && (Ke = !0));
  }
  function md(e, t, l, a) {
    se = e;
    var n = 0;
    do {
      if ((rn && (fn = null), (du = 0), (rn = !1), 25 <= n))
        throw Error(r(301));
      if (((n += 1), (Ze = Ce = null), e.updateQueue != null)) {
        var u = e.updateQueue;
        ((u.lastEffect = null),
          (u.events = null),
          (u.stores = null),
          u.memoCache != null && (u.memoCache.index = 0));
      }
      ((k.H = H1), (u = t(l, a)));
    } while (rn);
    return u;
  }
  function _1() {
    var e = k.H,
      t = e.useState()[0];
    return (
      (t = typeof t.then == "function" ? mu(t) : t),
      (e = e.useState()[0]),
      (Ce !== null ? Ce.memoizedState : null) !== e && (se.flags |= 1024),
      t
    );
  }
  function Rs() {
    var e = _i !== 0;
    return ((_i = 0), e);
  }
  function Us(e, t, l) {
    ((t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~l));
  }
  function Hs(e) {
    if (Oi) {
      for (e = e.memoizedState; e !== null;) {
        var t = e.queue;
        (t !== null && (t.pending = null), (e = e.next));
      }
      Oi = !1;
    }
    ((_l = 0), (Ze = Ce = se = null), (rn = !1), (du = _i = 0), (fn = null));
  }
  function ot() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return (Ze === null ? (se.memoizedState = Ze = e) : (Ze = Ze.next = e), Ze);
  }
  function Ve() {
    if (Ce === null) {
      var e = se.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ce.next;
    var t = Ze === null ? se.memoizedState : Ze.next;
    if (t !== null) ((Ze = t), (Ce = e));
    else {
      if (e === null)
        throw se.alternate === null ? Error(r(467)) : Error(r(310));
      ((Ce = e),
        (e = {
          memoizedState: Ce.memoizedState,
          baseState: Ce.baseState,
          baseQueue: Ce.baseQueue,
          queue: Ce.queue,
          next: null,
        }),
        Ze === null ? (se.memoizedState = Ze = e) : (Ze = Ze.next = e));
    }
    return Ze;
  }
  function Ci() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function mu(e) {
    var t = du;
    return (
      (du += 1),
      fn === null && (fn = []),
      (e = ad(fn, e, t)),
      (t = se),
      (Ze === null ? t.memoizedState : Ze.next) === null &&
        ((t = t.alternate),
        (k.H = t === null || t.memoizedState === null ? Jd : Fd)),
      e
    );
  }
  function Mi(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return mu(e);
      if (e.$$typeof === H) return;
      if (e.$$typeof === J) return tt(e);
    }
    throw Error(r(438, String(e)));
  }
  function qs(e) {
    var t = null,
      l = se.updateQueue;
    if ((l !== null && (t = l.memoCache), t == null)) {
      var a = se.alternate;
      a !== null &&
        ((a = a.updateQueue),
        a !== null &&
          ((a = a.memoCache),
          a != null &&
            (t = {
              data: a.data.map(function (n) {
                return n.slice();
              }),
              index: 0,
            })));
    }
    if (
      (t == null && (t = { data: [], index: 0 }),
      l === null && ((l = Ci()), (se.updateQueue = l)),
      (l.memoCache = t),
      (l = t.data[t.index]),
      l === void 0)
    )
      for (l = t.data[t.index] = Array(e), a = 0; a < e; a++) l[a] = dt;
    return (t.index++, l);
  }
  function Cl(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function wi(e) {
    var t = Ve();
    return Bs(t, Ce, e);
  }
  function Bs(e, t, l) {
    var a = e.queue;
    if (a === null) throw Error(r(311));
    a.lastRenderedReducer = l;
    var n = e.baseQueue,
      u = a.pending;
    if (u !== null) {
      if (n !== null) {
        var s = n.next;
        ((n.next = u.next), (u.next = s));
      }
      ((t.baseQueue = n = u), (a.pending = null));
    }
    if (((u = e.baseState), n === null)) e.memoizedState = u;
    else {
      t = n.next;
      var f = (s = null),
        v = null,
        S = t,
        _ = !1;
      do {
        var D = S.lane & -536870913;
        if (D !== S.lane ? (ge & D) === D : (_l & D) === D) {
          var x = S.revertLane;
          if (x === 0)
            (v !== null &&
              (v = v.next =
                {
                  lane: 0,
                  revertLane: 0,
                  gesture: null,
                  action: S.action,
                  hasEagerState: S.hasEagerState,
                  eagerState: S.eagerState,
                  next: null,
                }),
              D === Ta && (_ = !0));
          else if ((_l & x) === x) {
            ((S = S.next), x === Ta && (_ = !0));
            continue;
          } else
            ((D = {
              lane: 0,
              revertLane: S.revertLane,
              gesture: null,
              action: S.action,
              hasEagerState: S.hasEagerState,
              eagerState: S.eagerState,
              next: null,
            }),
              v === null ? ((f = v = D), (s = u)) : (v = v.next = D),
              (se.lanes |= x),
              (la |= x));
          ((D = S.action),
            Ca && l(u, D),
            (u = S.hasEagerState ? S.eagerState : l(u, D)));
        } else
          ((x = {
            lane: D,
            revertLane: S.revertLane,
            gesture: S.gesture,
            action: S.action,
            hasEagerState: S.hasEagerState,
            eagerState: S.eagerState,
            next: null,
          }),
            v === null ? ((f = v = x), (s = u)) : (v = v.next = x),
            (se.lanes |= D),
            (la |= D));
        S = S.next;
      } while (S !== null && S !== t);
      if (
        (v === null ? (s = u) : (v.next = f),
        !zt(u, e.memoizedState) && ((Ke = !0), _ && ((l = cn), l !== null)))
      )
        throw l;
      ((e.memoizedState = u),
        (e.baseState = s),
        (e.baseQueue = v),
        (a.lastRenderedState = u));
    }
    return (n === null && (a.lanes = 0), [e.memoizedState, a.dispatch]);
  }
  function Ls(e) {
    var t = Ve(),
      l = t.queue;
    if (l === null) throw Error(r(311));
    l.lastRenderedReducer = e;
    var a = l.dispatch,
      n = l.pending,
      u = t.memoizedState;
    if (n !== null) {
      l.pending = null;
      var s = (n = n.next);
      do ((u = e(u, s.action)), (s = s.next));
      while (s !== n);
      (zt(u, t.memoizedState) || (Ke = !0),
        (t.memoizedState = u),
        t.baseQueue === null && (t.baseState = u),
        (l.lastRenderedState = u));
    }
    return [u, a];
  }
  function hd(e, t, l) {
    var a = se,
      n = Ve(),
      u = fe;
    if (u) {
      if (l === void 0) throw Error(r(407));
      l = l();
    } else l = t();
    var s = !zt((Ce || n).memoizedState, l);
    if (
      (s && ((n.memoizedState = l), (Ke = !0)),
      (n = n.queue),
      Vs(yd.bind(null, a, n, e), [e]),
      (e =
        n.getSnapshot !== t ||
        s ||
        (Ze !== null && (Ze.memoizedState.tag & 1) !== 0)),
      dn(e ? 9 : 8, { destroy: void 0 }, gd.bind(null, a, n, l, t), null),
      e)
    ) {
      if (((a.flags |= 2048), we === null)) throw Error(r(349));
      u || (_l & 127) !== 0 || vd(a, t, l);
    }
    return l;
  }
  function vd(e, t, l) {
    ((e.flags |= 16384),
      (e = { getSnapshot: t, value: l }),
      (t = se.updateQueue),
      t === null
        ? ((t = Ci()), (se.updateQueue = t), (t.stores = [e]))
        : ((l = t.stores), l === null ? (t.stores = [e]) : l.push(e)));
  }
  function gd(e, t, l, a) {
    ((t.value = l), (t.getSnapshot = a), xd(t) && pd(e));
  }
  function yd(e, t, l) {
    return l(function () {
      xd(t) && pd(e);
    });
  }
  function xd(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var l = t();
      return !zt(e, l);
    } catch {
      return !0;
    }
  }
  function pd(e) {
    var t = pa(e, 2);
    t !== null && xt(t, e, 2);
  }
  function Ys(e) {
    var t = ot();
    if (typeof e == "function") {
      var l = e;
      if (((e = l()), Ca)) {
        Ll(!0);
        try {
          l();
        } finally {
          Ll(!1);
        }
      }
    }
    return (
      (t.memoizedState = t.baseState = e),
      (t.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Cl,
        lastRenderedState: e,
      }),
      t
    );
  }
  function bd(e, t, l, a) {
    return ((e.baseState = l), Bs(e, Ce, typeof a == "function" ? a : Cl));
  }
  function C1(e, t, l, a, n) {
    if (Ui(e)) throw Error(r(485));
    if (((e = t.action), e !== null)) {
      var u = {
        payload: n,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function (s) {
          u.listeners.push(s);
        },
      };
      (k.T !== null ? l(!0) : (u.isTransition = !1),
        a(u),
        (l = t.pending),
        l === null
          ? ((u.next = t.pending = u), Sd(t, u))
          : ((u.next = l.next), (t.pending = l.next = u)));
    }
  }
  function Sd(e, t) {
    var l = t.action,
      a = t.payload,
      n = e.state;
    if (t.isTransition) {
      var u = k.T,
        s = {};
      ((s.types = u !== null ? u.types : null), (k.T = s));
      try {
        var f = l(n, a),
          v = k.S;
        (v !== null && v(s, f), jd(e, t, f));
      } catch (S) {
        Gs(e, t, S);
      } finally {
        (u !== null && s.types !== null && (u.types = s.types), (k.T = u));
      }
    } else
      try {
        ((u = l(n, a)), jd(e, t, u));
      } catch (S) {
        Gs(e, t, S);
      }
  }
  function jd(e, t, l) {
    l !== null && typeof l == "object" && typeof l.then == "function"
      ? l.then(
          function (a) {
            Nd(e, t, a);
          },
          function (a) {
            return Gs(e, t, a);
          },
        )
      : Nd(e, t, l);
  }
  function Nd(e, t, l) {
    ((t.status = "fulfilled"),
      (t.value = l),
      Ed(t),
      (e.state = l),
      (t = e.pending),
      t !== null &&
        ((l = t.next),
        l === t ? (e.pending = null) : ((l = l.next), (t.next = l), Sd(e, l))));
  }
  function Gs(e, t, l) {
    var a = e.pending;
    if (((e.pending = null), a !== null)) {
      a = a.next;
      do ((t.status = "rejected"), (t.reason = l), Ed(t), (t = t.next));
      while (t !== a);
    }
    e.action = null;
  }
  function Ed(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Td(e, t) {
    return t;
  }
  function zd(e, t) {
    if (fe) {
      var l = we.formState;
      if (l !== null) {
        e: {
          var a = se;
          if (fe) {
            if (Re) {
              t: {
                for (var n = Re, u = Vt; n.nodeType !== 8;) {
                  if (!u) {
                    n = null;
                    break t;
                  }
                  if (((n = Xt(n.nextSibling)), n === null)) {
                    n = null;
                    break t;
                  }
                }
                ((u = n.data), (n = u === "F!" || u === "F" ? n : null));
              }
              if (n) {
                ((Re = Xt(n.nextSibling)), (a = n.data === "F!"));
                break e;
              }
            }
            Xl(a);
          }
          a = !1;
        }
        a && (t = l[0]);
      }
    }
    return (
      (l = ot()),
      (l.memoizedState = l.baseState = t),
      (a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Td,
        lastRenderedState: t,
      }),
      (l.queue = a),
      (l = Zd.bind(null, se, a)),
      (a.dispatch = l),
      (a = Ys(!1)),
      (u = ks.bind(null, se, !1, a.queue)),
      (a = ot()),
      (n = { state: t, dispatch: null, action: e, pending: null }),
      (a.queue = n),
      (l = C1.bind(null, se, n, u, l)),
      (n.dispatch = l),
      (a.memoizedState = e),
      [t, l, !1]
    );
  }
  function Ad(e) {
    var t = Ve();
    return Od(t, Ce, e);
  }
  function Od(e, t, l) {
    if (
      ((t = Bs(e, t, Td)[0]),
      (e = wi(Cl)[0]),
      typeof t == "object" && t !== null && typeof t.then == "function")
    )
      try {
        var a = mu(t);
      } catch (s) {
        throw s === sn ? ji : s;
      }
    else a = t;
    t = Ve();
    var n = t.queue,
      u = n.dispatch;
    return (
      l !== t.memoizedState &&
        ((se.flags |= 2048),
        dn(9, { destroy: void 0 }, M1.bind(null, n, l), null)),
      [a, u, e]
    );
  }
  function M1(e, t) {
    e.action = t;
  }
  function _d(e) {
    var t = Ve(),
      l = Ce;
    if (l !== null) return Od(t, l, e);
    (Ve(), (t = t.memoizedState), (l = Ve()));
    var a = l.queue.dispatch;
    return ((l.memoizedState = e), [t, a, !1]);
  }
  function dn(e, t, l, a) {
    return (
      (e = { tag: e, create: l, deps: a, inst: t, next: null }),
      (t = se.updateQueue),
      t === null && ((t = Ci()), (se.updateQueue = t)),
      (l = t.lastEffect),
      l === null
        ? (t.lastEffect = e.next = e)
        : ((a = l.next), (l.next = e), (e.next = a), (t.lastEffect = e)),
      e
    );
  }
  function Cd() {
    return Ve().memoizedState;
  }
  function Di(e, t, l, a) {
    var n = ot();
    ((se.flags |= e),
      (n.memoizedState = dn(
        1 | t,
        { destroy: void 0 },
        l,
        a === void 0 ? null : a,
      )));
  }
  function Ri(e, t, l, a) {
    var n = Ve();
    a = a === void 0 ? null : a;
    var u = n.memoizedState.inst;
    Ce !== null && a !== null && ws(a, Ce.memoizedState.deps)
      ? (n.memoizedState = dn(t, u, l, a))
      : ((se.flags |= e), (n.memoizedState = dn(1 | t, u, l, a)));
  }
  function Md(e, t) {
    Di(8390656, 8, e, t);
  }
  function Vs(e, t) {
    Ri(2048, 8, e, t);
  }
  function w1(e) {
    se.flags |= 4;
    var t = se.updateQueue;
    if (t === null) ((t = Ci()), (se.updateQueue = t), (t.events = [e]));
    else {
      var l = t.events;
      l === null ? (t.events = [e]) : l.push(e);
    }
  }
  function wd(e) {
    var t = Ve().memoizedState;
    return (
      w1({ ref: t, nextImpl: e }),
      function () {
        if ((Te & 2) !== 0) throw Error(r(440));
        return t.impl.apply(void 0, arguments);
      }
    );
  }
  function Dd(e, t) {
    return Ri(4, 2, e, t);
  }
  function Rd(e, t) {
    return Ri(4, 4, e, t);
  }
  function Ud(e, t) {
    if (typeof t == "function") {
      e = e();
      var l = t(e);
      return function () {
        typeof l == "function" ? l() : t(null);
      };
    }
    if (t != null)
      return (
        (e = e()),
        (t.current = e),
        function () {
          t.current = null;
        }
      );
  }
  function Hd(e, t, l) {
    ((l = l != null ? l.concat([e]) : null), Ri(4, 4, Ud.bind(null, t, e), l));
  }
  function Qs() {}
  function qd(e, t) {
    var l = Ve();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    return t !== null && ws(t, a[1]) ? a[0] : ((l.memoizedState = [e, t]), e);
  }
  function Bd(e, t) {
    var l = Ve();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    if (t !== null && ws(t, a[1])) return a[0];
    if (((a = e()), Ca)) {
      Ll(!0);
      try {
        e();
      } finally {
        Ll(!1);
      }
    }
    return ((l.memoizedState = [a, t]), a);
  }
  function Xs(e, t, l) {
    return l === void 0 || ((_l & 1073741824) !== 0 && (ge & 261930) === 0)
      ? (e.memoizedState = t)
      : ((e.memoizedState = l), (e = Jm()), (se.lanes |= e), (la |= e), l);
  }
  function Ld(e, t, l, a) {
    return zt(l, t)
      ? l
      : $l.current !== null
        ? ((e = Xs(e, l, a)), zt(e, t) || (Ke = !0), e)
        : (_l & 106) === 0 || ((_l & 1073741824) !== 0 && (ge & 261930) === 0)
          ? ((Ke = !0), (e.memoizedState = l))
          : ((e = Jm()), (se.lanes |= e), (la |= e), t);
  }
  function Yd(e, t, l, a, n) {
    var u = ee.p;
    ee.p = u !== 0 && 8 > u ? u : 8;
    var s = k.T,
      f = {};
    ((f.types = s !== null ? s.types : null), (k.T = f), ks(e, !1, t, l));
    try {
      var v = n(),
        S = k.S;
      if (
        (S !== null && S(f, v),
        v !== null && typeof v == "object" && typeof v.then == "function")
      ) {
        var _ = A1(v, a);
        hu(e, t, _, Mt(e));
      } else hu(e, t, a, Mt(e));
    } catch (D) {
      hu(e, t, { then: function () {}, status: "rejected", reason: D }, Mt());
    } finally {
      ((ee.p = u),
        s !== null && f.types !== null && (s.types = f.types),
        (k.T = s));
    }
  }
  function D1() {}
  function Zs(e, t, l, a) {
    if (e.tag !== 5) throw Error(r(476));
    var n = Gd(e).queue;
    Yd(
      e,
      n,
      t,
      Ht,
      l === null
        ? D1
        : function () {
            return (Vd(e), l(a));
          },
    );
  }
  function Gd(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: Ht,
      baseState: Ht,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Cl,
        lastRenderedState: Ht,
      },
      next: null,
    };
    var l = {};
    return (
      (t.next = {
        memoizedState: l,
        baseState: l,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Cl,
          lastRenderedState: l,
        },
        next: null,
      }),
      (e.memoizedState = t),
      (e = e.alternate),
      e !== null && (e.memoizedState = t),
      t
    );
  }
  function Vd(e) {
    var t = Gd(e);
    (t.next === null && (t = e.alternate.memoizedState),
      hu(e, t.next.queue, {}, Mt()));
  }
  function Ks() {
    return tt(Mn);
  }
  function Qd() {
    return Ve().memoizedState;
  }
  function Xd() {
    return Ve().memoizedState;
  }
  function R1(e) {
    for (var t = e.return; t !== null;) {
      switch (t.tag) {
        case 24:
        case 3:
          var l = Mt();
          e = Jl(l);
          var a = Fl(t, e, l);
          (a !== null && (xt(a, t, l), su(a, t, l)),
            (t = { cache: bs() }),
            (e.payload = t));
          return;
      }
      t = t.return;
    }
  }
  function U1(e, t, l) {
    var a = Mt();
    ((l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
      Ui(e)
        ? Kd(t, l)
        : ((l = fs(e, t, l, a)), l !== null && (xt(l, e, a), kd(l, t, a))));
  }
  function Zd(e, t, l) {
    var a = Mt();
    hu(e, t, l, a);
  }
  function hu(e, t, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    };
    if (Ui(e)) Kd(t, n);
    else {
      var u = e.alternate;
      if (
        e.lanes === 0 &&
        (u === null || u.lanes === 0) &&
        ((u = t.lastRenderedReducer), u !== null)
      )
        try {
          var s = t.lastRenderedState,
            f = u(s, l);
          if (((n.hasEagerState = !0), (n.eagerState = f), zt(f, s)))
            return (di(e, t, n, 0), we === null && fi(), !1);
        } catch {}
      if (((l = fs(e, t, n, a)), l !== null))
        return (xt(l, e, a), kd(l, t, a), !0);
    }
    return !1;
  }
  function ks(e, t, l, a) {
    if (
      ((a = {
        lane: 2,
        revertLane: Bo(),
        gesture: null,
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      Ui(e))
    ) {
      if (t) throw Error(r(479));
    } else ((t = fs(e, l, a, 2)), t !== null && xt(t, e, 2));
  }
  function Ui(e) {
    var t = e.alternate;
    return e === se || (t !== null && t === se);
  }
  function Kd(e, t) {
    rn = Oi = !0;
    var l = e.pending;
    (l === null ? (t.next = t) : ((t.next = l.next), (l.next = t)),
      (e.pending = t));
  }
  function kd(e, t, l) {
    if ((l & 4194048) !== 0) {
      var a = t.lanes;
      ((a &= e.pendingLanes), (l |= a), (t.lanes = l), kr(e, l));
    }
  }
  var Hi = {
      readContext: tt,
      use: Mi,
      useCallback: Ye,
      useContext: Ye,
      useEffect: Ye,
      useImperativeHandle: Ye,
      useLayoutEffect: Ye,
      useInsertionEffect: Ye,
      useMemo: Ye,
      useReducer: Ye,
      useRef: Ye,
      useState: Ye,
      useDebugValue: Ye,
      useDeferredValue: Ye,
      useTransition: Ye,
      useSyncExternalStore: Ye,
      useId: Ye,
      useHostTransitionStatus: Ye,
      useFormState: Ye,
      useActionState: Ye,
      useOptimistic: Ye,
      useMemoCache: Ye,
      useCacheRefresh: Ye,
      useEffectEvent: Ye,
    },
    Jd = {
      readContext: tt,
      use: Mi,
      useCallback: function (e, t) {
        return ((ot().memoizedState = [e, t === void 0 ? null : t]), e);
      },
      useContext: tt,
      useEffect: Md,
      useImperativeHandle: function (e, t, l) {
        ((l = l != null ? l.concat([e]) : null),
          Di(4194308, 4, Ud.bind(null, t, e), l));
      },
      useLayoutEffect: function (e, t) {
        return Di(4194308, 4, e, t);
      },
      useInsertionEffect: function (e, t) {
        Di(4, 2, e, t);
      },
      useMemo: function (e, t) {
        var l = ot();
        t = t === void 0 ? null : t;
        var a = e();
        if (Ca) {
          Ll(!0);
          try {
            e();
          } finally {
            Ll(!1);
          }
        }
        return ((l.memoizedState = [a, t]), a);
      },
      useReducer: function (e, t, l) {
        var a = ot();
        if (l !== void 0) {
          var n = l(t);
          if (Ca) {
            Ll(!0);
            try {
              l(t);
            } finally {
              Ll(!1);
            }
          }
        } else n = t;
        return (
          (a.memoizedState = a.baseState = n),
          (e = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: n,
          }),
          (a.queue = e),
          (e = e.dispatch = U1.bind(null, se, e)),
          [a.memoizedState, e]
        );
      },
      useRef: function (e) {
        var t = ot();
        return ((e = { current: e }), (t.memoizedState = e));
      },
      useState: function (e) {
        e = Ys(e);
        var t = e.queue,
          l = Zd.bind(null, se, t);
        return ((t.dispatch = l), [e.memoizedState, l]);
      },
      useDebugValue: Qs,
      useDeferredValue: function (e, t) {
        var l = ot();
        return Xs(l, e, t);
      },
      useTransition: function () {
        var e = Ys(!1);
        return (
          (e = Yd.bind(null, se, e.queue, !0, !1)),
          (ot().memoizedState = e),
          [!1, e]
        );
      },
      useSyncExternalStore: function (e, t, l) {
        var a = se,
          n = ot();
        if (fe) {
          if (l === void 0) throw Error(r(407));
          l = l();
        } else {
          if (((l = t()), we === null)) throw Error(r(349));
          (ge & 127) !== 0 || vd(a, t, l);
        }
        n.memoizedState = l;
        var u = { value: l, getSnapshot: t };
        return (
          (n.queue = u),
          Md(yd.bind(null, a, u, e), [e]),
          (a.flags |= 2048),
          dn(9, { destroy: void 0 }, gd.bind(null, a, u, l, t), null),
          l
        );
      },
      useId: function () {
        var e = ot(),
          t = we.identifierPrefix;
        if (fe) {
          var l = cl,
            a = il;
          ((l = (a & ~(1 << (32 - Et(a) - 1))).toString(32) + l),
            (t = "_" + t + "R_" + l),
            (l = _i++),
            0 < l && (t += "H" + l.toString(32)),
            (t += "_"));
        } else ((l = O1++), (t = "_" + t + "r_" + l.toString(32) + "_"));
        return (e.memoizedState = t);
      },
      useHostTransitionStatus: Ks,
      useFormState: zd,
      useActionState: zd,
      useOptimistic: function (e) {
        var t = ot();
        t.memoizedState = t.baseState = e;
        var l = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null,
        };
        return (
          (t.queue = l),
          (t = ks.bind(null, se, !0, l)),
          (l.dispatch = t),
          [e, t]
        );
      },
      useMemoCache: qs,
      useCacheRefresh: function () {
        return (ot().memoizedState = R1.bind(null, se));
      },
      useEffectEvent: function (e) {
        var t = ot(),
          l = { impl: e };
        return (
          (t.memoizedState = l),
          function () {
            if ((Te & 2) !== 0) throw Error(r(440));
            return l.impl.apply(void 0, arguments);
          }
        );
      },
    },
    Fd = {
      readContext: tt,
      use: Mi,
      useCallback: qd,
      useContext: tt,
      useEffect: Vs,
      useImperativeHandle: Hd,
      useInsertionEffect: Dd,
      useLayoutEffect: Rd,
      useMemo: Bd,
      useReducer: wi,
      useRef: Cd,
      useState: function () {
        return wi(Cl);
      },
      useDebugValue: Qs,
      useDeferredValue: function (e, t) {
        var l = Ve();
        return Ld(l, Ce.memoizedState, e, t);
      },
      useTransition: function () {
        var e = wi(Cl)[0],
          t = Ve().memoizedState;
        return [typeof e == "boolean" ? e : mu(e), t];
      },
      useSyncExternalStore: hd,
      useId: Qd,
      useHostTransitionStatus: Ks,
      useFormState: Ad,
      useActionState: Ad,
      useOptimistic: function (e, t) {
        var l = Ve();
        return bd(l, Ce, e, t);
      },
      useMemoCache: qs,
      useCacheRefresh: Xd,
      useEffectEvent: wd,
    },
    H1 = {
      readContext: tt,
      use: Mi,
      useCallback: qd,
      useContext: tt,
      useEffect: Vs,
      useImperativeHandle: Hd,
      useInsertionEffect: Dd,
      useLayoutEffect: Rd,
      useMemo: Bd,
      useReducer: Ls,
      useRef: Cd,
      useState: function () {
        return Ls(Cl);
      },
      useDebugValue: Qs,
      useDeferredValue: function (e, t) {
        var l = Ve();
        return Ce === null ? Xs(l, e, t) : Ld(l, Ce.memoizedState, e, t);
      },
      useTransition: function () {
        var e = Ls(Cl)[0],
          t = Ve().memoizedState;
        return [typeof e == "boolean" ? e : mu(e), t];
      },
      useSyncExternalStore: hd,
      useId: Qd,
      useHostTransitionStatus: Ks,
      useFormState: _d,
      useActionState: _d,
      useOptimistic: function (e, t) {
        var l = Ve();
        return Ce !== null
          ? bd(l, Ce, e, t)
          : ((l.baseState = e), [e, l.queue.dispatch]);
      },
      useMemoCache: qs,
      useCacheRefresh: Xd,
      useEffectEvent: wd,
    };
  function Js(e, t, l, a) {
    ((t = e.memoizedState),
      (l = l(a, t)),
      (l = l == null ? t : ie({}, t, l)),
      (e.memoizedState = l),
      e.lanes === 0 && (e.updateQueue.baseState = l));
  }
  var Fs = {
    enqueueSetState: function (e, t, l) {
      e = e._reactInternals;
      var a = Mt(),
        n = Jl(a);
      ((n.payload = t),
        l != null && (n.callback = l),
        (t = Fl(e, n, a)),
        t !== null && (xt(t, e, a), su(t, e, a)));
    },
    enqueueReplaceState: function (e, t, l) {
      e = e._reactInternals;
      var a = Mt(),
        n = Jl(a);
      ((n.tag = 1),
        (n.payload = t),
        l != null && (n.callback = l),
        (t = Fl(e, n, a)),
        t !== null && (xt(t, e, a), su(t, e, a)));
    },
    enqueueForceUpdate: function (e, t) {
      e = e._reactInternals;
      var l = Mt(),
        a = Jl(l);
      ((a.tag = 2),
        t != null && (a.callback = t),
        (t = Fl(e, a, l)),
        t !== null && (xt(t, e, l), su(t, e, l)));
    },
  };
  function $d(e, t, l, a, n, u, s) {
    return (
      (e = e.stateNode),
      typeof e.shouldComponentUpdate == "function"
        ? e.shouldComponentUpdate(a, u, s)
        : t.prototype && t.prototype.isPureReactComponent
          ? !eu(l, a) || !eu(n, u)
          : !0
    );
  }
  function Wd(e, t, l, a) {
    ((e = t.state),
      typeof t.componentWillReceiveProps == "function" &&
        t.componentWillReceiveProps(l, a),
      typeof t.UNSAFE_componentWillReceiveProps == "function" &&
        t.UNSAFE_componentWillReceiveProps(l, a),
      t.state !== e && Fs.enqueueReplaceState(t, t.state, null));
  }
  function Ma(e, t) {
    var l = t;
    if ("ref" in t) {
      l = {};
      for (var a in t) a !== "ref" && (l[a] = t[a]);
    }
    if ((e = e.defaultProps)) {
      l === t && (l = ie({}, l));
      for (var n in e) l[n] === void 0 && (l[n] = e[n]);
    }
    return l;
  }
  function Id(e) {
    ri(e);
  }
  function Pd(e) {
    console.error(e);
  }
  function em(e) {
    ri(e);
  }
  function qi(e, t) {
    try {
      var l = e.onUncaughtError;
      l(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function () {
        throw a;
      });
    }
  }
  function tm(e, t, l) {
    try {
      var a = e.onCaughtError;
      a(l.value, {
        componentStack: l.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null,
      });
    } catch (n) {
      setTimeout(function () {
        throw n;
      });
    }
  }
  function $s(e, t, l) {
    return (
      (l = Jl(l)),
      (l.tag = 3),
      (l.payload = { element: null }),
      (l.callback = function () {
        qi(e, t);
      }),
      l
    );
  }
  function lm(e) {
    return ((e = Jl(e)), (e.tag = 3), e);
  }
  function am(e, t, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var u = a.value;
      ((e.payload = function () {
        return n(u);
      }),
        (e.callback = function () {
          tm(t, l, a);
        }));
    }
    var s = l.stateNode;
    s !== null &&
      typeof s.componentDidCatch == "function" &&
      (e.callback = function () {
        (tm(t, l, a),
          typeof n != "function" &&
            (aa === null ? (aa = new Set([this])) : aa.add(this)));
        var f = a.stack;
        this.componentDidCatch(a.value, {
          componentStack: f !== null ? f : "",
        });
      });
  }
  function q1(e, t, l, a, n) {
    if (
      ((l.flags |= 32768),
      a !== null && typeof a == "object" && typeof a.then == "function")
    ) {
      if (
        ((t = l.alternate),
        t !== null && Na(t, l, n, !0),
        (l = lt.current),
        l !== null)
      ) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return (
              ct === null ? nc() : l.alternate === null && Ge === 0 && (Ge = 3),
              (l.flags &= -257),
              (l.flags |= 65536),
              (l.lanes = n),
              a === Ni
                ? (l.flags |= 16384)
                : ((t = l.updateQueue),
                  t === null ? (l.updateQueue = new Set([a])) : t.add(a),
                  Uo(e, a, n)),
              !1
            );
          case 22:
            return (
              (l.flags |= 65536),
              a === Ni
                ? (l.flags |= 16384)
                : ((t = l.updateQueue),
                  t === null
                    ? ((t = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([a]),
                      }),
                      (l.updateQueue = t))
                    : ((l = t.retryQueue),
                      l === null ? (t.retryQueue = new Set([a])) : l.add(a)),
                  Uo(e, a, n)),
              !1
            );
        }
        throw Error(r(435, l.tag));
      }
      return (Uo(e, a, n), nc(), !1);
    }
    if (fe)
      return (
        (t = lt.current),
        t !== null
          ? ((t.flags & 65536) === 0 && (t.flags |= 256),
            (t.flags |= 65536),
            (t.lanes = n),
            a !== gs && ((e = Error(r(422), { cause: a })), au(Lt(e, l))))
          : (a !== gs && ((t = Error(r(423), { cause: a })), au(Lt(t, l))),
            (e = e.current.alternate),
            (e.flags |= 65536),
            (n &= -n),
            (e.lanes |= n),
            (a = Lt(a, l)),
            (n = $s(e.stateNode, a, n)),
            zs(e, n),
            Ge !== 4 && (Ge = 2)),
        !1
      );
    var u = Error(r(520), { cause: a });
    if (
      ((u = Lt(u, l)),
      ju === null ? (ju = [u]) : ju.push(u),
      Ge !== 4 && (Ge = 2),
      t === null)
    )
      return !0;
    ((a = Lt(a, l)), (l = t));
    do {
      switch (l.tag) {
        case 3:
          return (
            (l.flags |= 65536),
            (e = n & -n),
            (l.lanes |= e),
            (e = $s(l.stateNode, a, e)),
            zs(l, e),
            !1
          );
        case 1:
          if (
            ((t = l.type),
            (u = l.stateNode),
            (l.flags & 128) === 0 &&
              (typeof t.getDerivedStateFromError == "function" ||
                (u !== null &&
                  typeof u.componentDidCatch == "function" &&
                  (aa === null || !aa.has(u)))))
          )
            return (
              (l.flags |= 65536),
              (n &= -n),
              (l.lanes |= n),
              (n = lm(n)),
              am(n, e, l, a),
              zs(l, n),
              !1
            );
          break;
        case 22:
          if (l.memoizedState !== null) return ((l.flags |= 65536), !1);
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var Ws = Error(r(461)),
    Ke = !1;
  function Je(e, t, l, a) {
    t.child = e === null ? cd(t, null, l, a) : _a(t, e.child, l, a);
  }
  function nm(e, t, l, a, n) {
    l = l.render;
    var u = t.ref;
    if ("ref" in a) {
      var s = {};
      for (var f in a) f !== "ref" && (s[f] = a[f]);
    } else s = a;
    return (
      Ea(t),
      (a = Ds(e, t, l, s, u, n)),
      (f = Rs()),
      e !== null && !Ke
        ? (Us(e, t, n), Ml(e, t, n))
        : (fe && f && gi(t), (t.flags |= 1), Je(e, t, a, n), t.child)
    );
  }
  function um(e, t, l, a, n) {
    if (e === null) {
      var u = l.type;
      return typeof u == "function" &&
        !ds(u) &&
        u.defaultProps === void 0 &&
        l.compare === null
        ? ((t.tag = 15), (t.type = u), im(e, t, u, a, n))
        : ((e = hi(l.type, null, a, t, t.mode, n)),
          (e.ref = t.ref),
          (e.return = t),
          (t.child = e));
    }
    if (((u = e.child), !uo(e, n))) {
      var s = u.memoizedProps;
      if (
        ((l = l.compare), (l = l !== null ? l : eu), l(s, a) && e.ref === t.ref)
      )
        return Ml(e, t, n);
    }
    return (
      (t.flags |= 1),
      (e = Tl(u, a)),
      (e.ref = t.ref),
      (e.return = t),
      (t.child = e)
    );
  }
  function im(e, t, l, a, n) {
    if (e !== null) {
      var u = e.memoizedProps;
      if (eu(u, a) && e.ref === t.ref)
        if (((Ke = !1), (t.pendingProps = a = u), uo(e, n)))
          (e.flags & 131072) !== 0 && (Ke = !0);
        else return ((t.lanes = e.lanes), Ml(e, t, n));
    }
    return Is(e, t, l, a, n);
  }
  function cm(e, t, l, a) {
    var n = a.children,
      u = e !== null ? e.memoizedState : null;
    if (
      (e === null &&
        t.stateNode === null &&
        (t.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      a.mode === "hidden")
    ) {
      if ((t.flags & 128) !== 0) {
        if (((u = u !== null ? u.baseLanes | l : l), e !== null)) {
          for (a = t.child = e.child, n = 0; a !== null;)
            ((n = n | a.lanes | a.childLanes), (a = a.sibling));
          a = n & ~u;
        } else ((a = 0), (t.child = null));
        return sm(e, t, u, l, a);
      }
      if ((l & 536870912) !== 0)
        ((t.memoizedState = { baseLanes: 0, cachePool: null }),
          e !== null && Si(t, u !== null ? u.cachePool : null),
          u !== null ? rd(t, u) : Os(),
          fd(t));
      else
        return (
          (a = t.lanes = 536870912),
          sm(e, t, u !== null ? u.baseLanes | l : l, l, a)
        );
    } else
      u !== null
        ? (Si(t, u.cachePool), rd(t, u), Il(), (t.memoizedState = null))
        : (e !== null && Si(t, null), Os(), Il());
    return (Je(e, t, n, l), t.child);
  }
  function vu(e, t) {
    return (
      (e !== null && e.tag === 22) ||
        t.stateNode !== null ||
        (t.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      t.sibling
    );
  }
  function sm(e, t, l, a, n) {
    var u = js();
    return (
      (u = u === null ? null : { parent: Xe._currentValue, pool: u }),
      (t.memoizedState = { baseLanes: l, cachePool: u }),
      e !== null && Si(t, null),
      Os(),
      fd(t),
      e !== null && Na(e, t, a, !0),
      (t.childLanes = n),
      null
    );
  }
  function Bi(e, t) {
    return (
      (t = Li({ mode: t.mode, children: t.children }, e.mode)),
      (t.ref = e.ref),
      (e.child = t),
      (t.return = e),
      t
    );
  }
  function om(e, t, l) {
    return (
      _a(t, e.child, null, l),
      (e = Bi(t, t.pendingProps)),
      (e.flags |= 2),
      At(t),
      (t.memoizedState = null),
      e
    );
  }
  function B1(e, t, l) {
    var a = t.pendingProps,
      n = (t.flags & 128) !== 0;
    if (((t.flags &= -129), e === null)) {
      if (fe) {
        if (a.mode === "hidden")
          return (
            (e = Bi(t, a)),
            (t.lanes = 536870912),
            (e.memoizedState = { baseLanes: 0, cachePool: null }),
            vu(null, e)
          );
        if (
          (Cs(t),
          (e = Re)
            ? ((e = Uh(e, Vt)),
              (e = e !== null && e.data === "&" ? e : null),
              e !== null &&
                ((t.memoizedState = {
                  dehydrated: e,
                  treeContext: Vl !== null ? { id: il, overflow: cl } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (l = Kf(e)),
                (l.return = t),
                (t.child = l),
                ($e = t),
                (Re = null)))
            : (e = null),
          e === null)
        )
          throw Xl(t);
        return ((t.lanes = 536870912), null);
      }
      return Bi(t, a);
    }
    var u = e.memoizedState;
    if (u !== null) {
      var s = u.dehydrated;
      if ((Cs(t), n))
        if (t.flags & 256) ((t.flags &= -257), (t = om(e, t, l)));
        else if (t.memoizedState !== null)
          ((t.child = e.child), (t.flags |= 128), (t = null));
        else throw Error(r(558));
      else if (
        (Ke || Na(e, t, l, !1), (n = (l & e.childLanes) !== 0), Ke || n)
      ) {
        if ($l.current === null) {
          if (
            ((a = we),
            a !== null && ((s = Jr(a, l)), s !== 0 && s !== u.retryLane))
          )
            throw ((u.retryLane = s), pa(e, s), xt(a, e, s), Ws);
          nc();
        }
        t = om(e, t, l);
      } else
        ((e = u.treeContext),
          (Re = Xt(s.nextSibling)),
          ($e = t),
          (fe = !0),
          (Ql = null),
          (Vt = !1),
          e !== null && Ff(t, e),
          (t = Bi(t, a)),
          (t.flags |= 134221824));
      return t;
    }
    return (
      (e = Tl(e.child, { mode: a.mode, children: a.children })),
      (e.ref = t.ref),
      (t.child = e),
      (e.return = t),
      e
    );
  }
  function mn(e, t) {
    var l = t.ref;
    if (l === null) e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object") throw Error(r(284));
      (e === null || e.ref !== l) && (t.flags |= 4194816);
    }
  }
  function Is(e, t, l, a, n) {
    return (
      Ea(t),
      (l = Ds(e, t, l, a, void 0, n)),
      (a = Rs()),
      e !== null && !Ke
        ? (Us(e, t, n), Ml(e, t, n))
        : (fe && a && gi(t), (t.flags |= 1), Je(e, t, l, n), t.child)
    );
  }
  function rm(e, t, l, a, n, u) {
    return (
      Ea(t),
      (t.updateQueue = null),
      (l = md(t, a, l, n)),
      dd(e),
      (a = Rs()),
      e !== null && !Ke
        ? (Us(e, t, u), Ml(e, t, u))
        : (fe && a && gi(t), (t.flags |= 1), Je(e, t, l, u), t.child)
    );
  }
  function fm(e, t, l, a, n) {
    if ((Ea(t), t.stateNode === null)) {
      var u = ln,
        s = l.contextType;
      (typeof s == "object" && s !== null && (u = tt(s)),
        (u = new l(a, u)),
        (t.memoizedState =
          u.state !== null && u.state !== void 0 ? u.state : null),
        (u.updater = Fs),
        (t.stateNode = u),
        (u._reactInternals = t),
        (u = t.stateNode),
        (u.props = a),
        (u.state = t.memoizedState),
        (u.refs = {}),
        Es(t),
        (s = l.contextType),
        (u.context = typeof s == "object" && s !== null ? tt(s) : ln),
        (u.state = t.memoizedState),
        (s = l.getDerivedStateFromProps),
        typeof s == "function" && (Js(t, l, s, a), (u.state = t.memoizedState)),
        typeof l.getDerivedStateFromProps == "function" ||
          typeof u.getSnapshotBeforeUpdate == "function" ||
          (typeof u.UNSAFE_componentWillMount != "function" &&
            typeof u.componentWillMount != "function") ||
          ((s = u.state),
          typeof u.componentWillMount == "function" && u.componentWillMount(),
          typeof u.UNSAFE_componentWillMount == "function" &&
            u.UNSAFE_componentWillMount(),
          s !== u.state && Fs.enqueueReplaceState(u, u.state, null),
          ru(t, a, u, n),
          ou(),
          (u.state = t.memoizedState)),
        typeof u.componentDidMount == "function" && (t.flags |= 4194308),
        (a = !0));
    } else if (e === null) {
      u = t.stateNode;
      var f = t.memoizedProps,
        v = Ma(l, f);
      u.props = v;
      var S = u.context,
        _ = l.contextType;
      ((s = ln), typeof _ == "object" && _ !== null && (s = tt(_)));
      var D = l.getDerivedStateFromProps;
      ((_ =
        typeof D == "function" ||
        typeof u.getSnapshotBeforeUpdate == "function"),
        (f = t.pendingProps !== f),
        _ ||
          (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
            typeof u.componentWillReceiveProps != "function") ||
          ((f || S !== s) && Wd(t, u, a, s)),
        (kl = !1));
      var x = t.memoizedState;
      ((u.state = x),
        ru(t, a, u, n),
        ou(),
        (S = t.memoizedState),
        f || x !== S || kl
          ? (typeof D == "function" && (Js(t, l, D, a), (S = t.memoizedState)),
            (v = kl || $d(t, l, v, a, x, S, s))
              ? (_ ||
                  (typeof u.UNSAFE_componentWillMount != "function" &&
                    typeof u.componentWillMount != "function") ||
                  (typeof u.componentWillMount == "function" &&
                    u.componentWillMount(),
                  typeof u.UNSAFE_componentWillMount == "function" &&
                    u.UNSAFE_componentWillMount()),
                typeof u.componentDidMount == "function" &&
                  (t.flags |= 4194308))
              : (typeof u.componentDidMount == "function" &&
                  (t.flags |= 4194308),
                (t.memoizedProps = a),
                (t.memoizedState = S)),
            (u.props = a),
            (u.state = S),
            (u.context = s),
            (a = v))
          : (typeof u.componentDidMount == "function" && (t.flags |= 4194308),
            (a = !1)));
    } else {
      ((u = t.stateNode),
        Ts(e, t),
        (s = t.memoizedProps),
        (_ = Ma(l, s)),
        (u.props = _),
        (D = t.pendingProps),
        (x = u.context),
        (S = l.contextType),
        (v = ln),
        typeof S == "object" && S !== null && (v = tt(S)),
        (f = l.getDerivedStateFromProps),
        (S =
          typeof f == "function" ||
          typeof u.getSnapshotBeforeUpdate == "function") ||
          (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
            typeof u.componentWillReceiveProps != "function") ||
          ((s !== D || x !== v) && Wd(t, u, a, v)),
        (kl = !1),
        (x = t.memoizedState),
        (u.state = x),
        ru(t, a, u, n),
        ou());
      var A = t.memoizedState;
      s !== D ||
      x !== A ||
      kl ||
      (e !== null && e.dependencies !== null && pi(e.dependencies))
        ? (typeof f == "function" && (Js(t, l, f, a), (A = t.memoizedState)),
          (_ =
            kl ||
            $d(t, l, _, a, x, A, v) ||
            (e !== null && e.dependencies !== null && pi(e.dependencies)))
            ? (S ||
                (typeof u.UNSAFE_componentWillUpdate != "function" &&
                  typeof u.componentWillUpdate != "function") ||
                (typeof u.componentWillUpdate == "function" &&
                  u.componentWillUpdate(a, A, v),
                typeof u.UNSAFE_componentWillUpdate == "function" &&
                  u.UNSAFE_componentWillUpdate(a, A, v)),
              typeof u.componentDidUpdate == "function" && (t.flags |= 4),
              typeof u.getSnapshotBeforeUpdate == "function" &&
                (t.flags |= 1024))
            : (typeof u.componentDidUpdate != "function" ||
                (s === e.memoizedProps && x === e.memoizedState) ||
                (t.flags |= 4),
              typeof u.getSnapshotBeforeUpdate != "function" ||
                (s === e.memoizedProps && x === e.memoizedState) ||
                (t.flags |= 1024),
              (t.memoizedProps = a),
              (t.memoizedState = A)),
          (u.props = a),
          (u.state = A),
          (u.context = v),
          (a = _))
        : (typeof u.componentDidUpdate != "function" ||
            (s === e.memoizedProps && x === e.memoizedState) ||
            (t.flags |= 4),
          typeof u.getSnapshotBeforeUpdate != "function" ||
            (s === e.memoizedProps && x === e.memoizedState) ||
            (t.flags |= 1024),
          (a = !1));
    }
    return (
      (u = a),
      mn(e, t),
      (a = (t.flags & 128) !== 0),
      u || a
        ? ((u = t.stateNode),
          (l =
            a && typeof l.getDerivedStateFromError != "function"
              ? null
              : u.render()),
          (t.flags |= 1),
          e !== null && a
            ? ((t.child = _a(t, e.child, null, n)),
              (t.child = _a(t, null, l, n)))
            : Je(e, t, l, n),
          (t.memoizedState = u.state),
          (e = t.child))
        : (e = Ml(e, t, n)),
      e
    );
  }
  function dm(e, t, l, a) {
    return (Sa(), (t.flags |= 256), Je(e, t, l, a), t.child);
  }
  var Ps = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  };
  function eo(e) {
    return { baseLanes: e, cachePool: td() };
  }
  function to(e, t, l) {
    return ((e = e !== null ? e.childLanes & ~l : 0), t && (e |= Ct), e);
  }
  function mm(e, t, l) {
    var a = t.pendingProps,
      n = !1,
      u = (t.flags & 128) !== 0,
      s;
    if (
      ((s = u) ||
        (s =
          e !== null && e.memoizedState === null ? !1 : (at.current & 2) !== 0),
      s && ((n = !0), (t.flags &= -129)),
      (s = (t.flags & 32) !== 0),
      (t.flags &= -33),
      e === null)
    ) {
      if (fe) {
        if (
          (n ? Wl(t) : Il(),
          (e = Re)
            ? ((e = Uh(e, Vt)),
              (e = e !== null && e.data !== "&" ? e : null),
              e !== null &&
                ((t.memoizedState = {
                  dehydrated: e,
                  treeContext: Vl !== null ? { id: il, overflow: cl } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (l = Kf(e)),
                (l.return = t),
                (t.child = l),
                ($e = t),
                (Re = null)))
            : (e = null),
          e === null)
        )
          throw Xl(t);
        return (tr(e) ? (t.lanes = 32) : (t.lanes = 536870912), null);
      }
      return (
        (u = a.children),
        (a = a.fallback),
        n
          ? (Il(),
            (n = t.mode),
            (u = Li({ mode: "hidden", children: u }, n)),
            (a = ba(a, n, l, null)),
            (u.return = t),
            (a.return = t),
            (u.sibling = a),
            (t.child = u),
            (a = t.child),
            (a.memoizedState = eo(l)),
            (a.childLanes = to(e, s, l)),
            (t.memoizedState = Ps),
            vu(null, a))
          : (Wl(t), lo(t, u))
      );
    }
    var f = e.memoizedState;
    if (f !== null) {
      var v = f.dehydrated;
      if (v !== null) return L1(e, t, u, s, a, v, f, l);
    }
    return n
      ? (Il(),
        (n = a.fallback),
        (u = t.mode),
        (f = e.child),
        (v = f.sibling),
        (a = Tl(f, { mode: "hidden", children: a.children })),
        (a.subtreeFlags = f.subtreeFlags & 1206910976),
        v !== null ? (n = Tl(v, n)) : ((n = ba(n, u, l, null)), (n.flags |= 2)),
        (n.return = t),
        (a.return = t),
        (a.sibling = n),
        (t.child = a),
        vu(null, a),
        (a = t.child),
        (n = e.child.memoizedState),
        n === null
          ? (n = eo(l))
          : ((u = n.cachePool),
            u !== null
              ? ((f = Xe._currentValue),
                (u = u.parent !== f ? { parent: f, pool: f } : u))
              : (u = td()),
            (n = { baseLanes: n.baseLanes | l, cachePool: u })),
        (a.memoizedState = n),
        (a.childLanes = to(e, s, l)),
        (t.memoizedState = Ps),
        vu(e.child, a))
      : (Wl(t),
        (l = e.child),
        (e = l.sibling),
        (l = Tl(l, { mode: "visible", children: a.children })),
        (l.return = t),
        (l.sibling = null),
        e !== null &&
          ((s = t.deletions),
          s === null ? ((t.deletions = [e]), (t.flags |= 16)) : s.push(e)),
        (t.child = l),
        (t.memoizedState = null),
        l);
  }
  function lo(e, t) {
    return (
      (t = Li({ mode: "visible", children: t }, e.mode)),
      (t.return = e),
      (e.child = t)
    );
  }
  function Li(e, t) {
    return ((e = ht(22, e, null, t)), (e.lanes = 0), e);
  }
  function Yi(e, t, l) {
    return (
      _a(t, e.child, null, l),
      (e = lo(t, t.pendingProps.children)),
      (e.flags |= 2),
      (t.memoizedState = null),
      e
    );
  }
  function L1(e, t, l, a, n, u, s, f) {
    if (l)
      return t.flags & 256
        ? (Wl(t), (t.flags &= -257), Yi(e, t, f))
        : t.memoizedState !== null
          ? (Il(), (t.child = e.child), (t.flags |= 128), null)
          : (Il(),
            (u = n.fallback),
            (s = t.mode),
            (n = Li({ mode: "visible", children: n.children }, s)),
            (u = ba(u, s, f, null)),
            (u.flags |= 2),
            (n.return = t),
            (u.return = t),
            (n.sibling = u),
            (t.child = n),
            _a(t, e.child, null, f),
            (n = t.child),
            (n.memoizedState = eo(f)),
            (n.childLanes = to(e, a, f)),
            (t.memoizedState = Ps),
            vu(null, n));
    if ((Wl(t), tr(u))) {
      if (((a = u.nextSibling && u.nextSibling.dataset), a)) var v = a.dgst;
      return (
        (a = v),
        a !== "" &&
          ((n = Error(r(419))),
          (n.stack = ""),
          (n.digest = a),
          au({ value: n, source: null, stack: null })),
        Yi(e, t, f)
      );
    }
    if ((Ke || Na(e, t, f, !1), (a = (f & e.childLanes) !== 0), Ke || a)) {
      if ($l.current !== null) return Yi(e, t, f);
      if (
        ((a = we), a !== null && ((n = Jr(a, f)), n !== 0 && n !== s.retryLane))
      )
        throw ((s.retryLane = n), pa(e, n), xt(a, e, n), Ws);
      return (er(u) || nc(), Yi(e, t, f));
    }
    return er(u)
      ? ((t.flags |= 192), (t.child = e.child), null)
      : ((e = s.treeContext),
        (Re = Xt(u.nextSibling)),
        ($e = t),
        (fe = !0),
        (Ql = null),
        (Vt = !1),
        e !== null && Ff(t, e),
        (t = lo(t, n.children)),
        (t.flags |= 134221824),
        t);
  }
  function hm(e, t, l) {
    e.lanes |= t;
    var a = e.alternate;
    (a !== null && (a.lanes |= t), xi(e.return, t, l));
  }
  function vm(e) {
    for (var t = null; e !== null;) {
      var l = e.alternate;
      (l !== null && Ai(l) === null && (t = e), (e = e.sibling));
    }
    return t;
  }
  function Gi(e, t, l, a, n, u) {
    var s = e.memoizedState;
    s === null
      ? (e.memoizedState = {
          isBackwards: t,
          rendering: null,
          renderingStartTime: 0,
          last: a,
          tail: l,
          tailMode: n,
          treeForkCount: u,
        })
      : ((s.isBackwards = t),
        (s.rendering = null),
        (s.renderingStartTime = 0),
        (s.last = a),
        (s.tail = l),
        (s.tailMode = n),
        (s.treeForkCount = u));
  }
  function ao(e) {
    var t = e.child;
    for (e.child = null; t !== null;) {
      var l = t.sibling;
      ((t.sibling = e.child), (e.child = t), (t = l));
    }
  }
  function no(e, t, l) {
    var a = t.pendingProps,
      n = a.revealOrder,
      u = a.tail;
    a = a.children;
    var s = at.current;
    if (t.flags & 128) return (fu(t, s), null);
    var f = (s & 2) !== 0;
    if (
      (f ? ((s = (s & 1) | 2), (t.flags |= 128)) : (s &= 1),
      fu(t, s),
      n === "backwards" && e !== null
        ? (ao(e), Je(e, t, a, l), ao(e))
        : Je(e, t, a, l),
      (a = fe ? lu : 0),
      !f && e !== null && (e.flags & 128) !== 0)
    )
      e: for (e = t.child; e !== null;) {
        if (e.tag === 13) e.memoizedState !== null && hm(e, l, t);
        else if (e.tag === 19) hm(e, l, t);
        else if (e.child !== null) {
          ((e.child.return = e), (e = e.child));
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null;) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        ((e.sibling.return = e.return), (e = e.sibling));
      }
    switch (n) {
      case "backwards":
        ((l = vm(t.child)),
          l === null
            ? ((n = t.child), (t.child = null))
            : ((n = l.sibling), (l.sibling = null), ao(t)),
          Gi(t, !0, n, null, u, a));
        break;
      case "unstable_legacy-backwards":
        for (l = null, n = t.child, t.child = null; n !== null;) {
          if (((e = n.alternate), e !== null && Ai(e) === null)) {
            t.child = n;
            break;
          }
          ((e = n.sibling), (n.sibling = l), (l = n), (n = e));
        }
        Gi(t, !0, l, null, u, a);
        break;
      case "together":
        Gi(t, !1, null, null, void 0, a);
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        ((l = vm(t.child)),
          l === null
            ? ((n = t.child), (t.child = null))
            : ((n = l.sibling), (l.sibling = null)),
          Gi(t, !1, n, l, u, a));
    }
    return t.child;
  }
  function gm(e, t, l) {
    var a = t.pendingProps;
    return (Zl(t, t.type, a.value), Je(e, t, a.children, l), t.child);
  }
  function Ml(e, t, l) {
    if (
      (e !== null && (t.dependencies = e.dependencies),
      (la |= t.lanes),
      (l & t.childLanes) === 0)
    )
      if (e !== null) {
        if ((Na(e, t, l, !1), (l & t.childLanes) === 0)) return null;
      } else return null;
    if (e !== null && t.child !== e.child) throw Error(r(153));
    if (t.child !== null) {
      for (
        e = t.child, l = Tl(e, e.pendingProps), t.child = l, l.return = t;
        e.sibling !== null;
      )
        ((e = e.sibling),
          (l = l.sibling = Tl(e, e.pendingProps)),
          (l.return = t));
      l.sibling = null;
    }
    return t.child;
  }
  function uo(e, t) {
    return (e.lanes & t) !== 0
      ? !0
      : ((e = e.dependencies), !!(e !== null && pi(e)));
  }
  function Y1(e, t, l) {
    switch (t.tag) {
      case 3:
        (Ku(t, t.stateNode.containerInfo),
          Zl(t, Xe, e.memoizedState.cache),
          Sa());
        break;
      case 27:
      case 5:
        wc(t);
        break;
      case 4:
        Ku(t, t.stateNode.containerInfo);
        break;
      case 10:
        Zl(t, t.type, t.memoizedProps.value);
        break;
      case 31:
        if (t.memoizedState !== null) return ((t.flags |= 128), Cs(t), null);
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null) return (Wl(t), (t.flags |= 128), null);
          a = Na(e, t, l, !1);
          var n = t.child.childLanes;
          return a || (l & n) !== 0
            ? mm(e, t, l)
            : (Wl(t), (e = Ml(e, t, l)), e !== null ? e.sibling : null);
        }
        Wl(t);
        break;
      case 19:
        if (t.flags & 128) return no(e, t, l);
        if (
          ((n = (e.flags & 128) !== 0),
          (a = (l & t.childLanes) !== 0),
          a || (Na(e, t, l, !1), (a = (l & t.childLanes) !== 0)),
          n)
        ) {
          if (a) return no(e, t, l);
          t.flags |= 128;
        }
        if (
          ((n = t.memoizedState),
          n !== null &&
            ((n.rendering = null), (n.tail = null), (n.lastEffect = null)),
          fu(t, at.current),
          a)
        )
          break;
        return null;
      case 22:
        return ((t.lanes = 0), cm(e, t, l, t.pendingProps));
      case 24:
        Zl(t, Xe, e.memoizedState.cache);
    }
    return Ml(e, t, l);
  }
  function ym(e, t, l) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps) Ke = !0;
      else {
        if (!uo(e, l) && (t.flags & 128) === 0) return ((Ke = !1), Y1(e, t, l));
        Ke = (e.flags & 131072) !== 0;
      }
    else ((Ke = !1), fe && (t.flags & 1048576) !== 0 && Jf(t, lu, t.index));
    switch (((t.lanes = 0), t.tag)) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (((e = Aa(t.elementType)), (t.type = e), typeof e == "function"))
            ds(e)
              ? ((a = Ma(e, a)), (t.tag = 1), (t = fm(null, t, e, a, l)))
              : ((t.tag = 0), (t = Is(null, t, e, a, l)));
          else {
            if (e != null) {
              var n = e.$$typeof;
              if (n === q) {
                ((t.tag = 11), (t = nm(null, t, e, a, l)));
                break e;
              } else if (n === ce) {
                ((t.tag = 14), (t = um(null, t, e, a, l)));
                break e;
              } else if (n === J) {
                ((t.tag = 10), (t.type = e), (t = gm(null, t, l)));
                break e;
              }
            }
            throw ((t = pe(e) || e), Error(r(306, t, "")));
          }
        }
        return t;
      case 0:
        return Is(e, t, t.type, t.pendingProps, l);
      case 1:
        return ((a = t.type), (n = Ma(a, t.pendingProps)), fm(e, t, a, n, l));
      case 3:
        e: {
          if ((Ku(t, t.stateNode.containerInfo), e === null))
            throw Error(r(387));
          a = t.pendingProps;
          var u = t.memoizedState;
          ((n = u.element), Ts(e, t), ru(t, a, null, l));
          var s = t.memoizedState;
          if (
            ((a = s.cache),
            Zl(t, Xe, a),
            a !== u.cache && ps(t, [Xe], l, !0),
            ou(),
            (a = s.element),
            u.isDehydrated)
          )
            if (
              ((u = { element: a, isDehydrated: !1, cache: s.cache }),
              (t.updateQueue.baseState = u),
              (t.memoizedState = u),
              t.flags & 256)
            ) {
              t = dm(e, t, a, l);
              break e;
            } else if (a !== n) {
              ((n = Lt(Error(r(424)), t)), au(n), (t = dm(e, t, a, l)));
              break e;
            } else
              for (
                e = t.stateNode.containerInfo,
                  e.nodeType === 9
                    ? (e = e.body)
                    : (e = e.nodeName === "HTML" ? e.ownerDocument.body : e),
                  Re = Xt(e.firstChild),
                  $e = t,
                  fe = !0,
                  Ql = null,
                  Vt = !0,
                  l = cd(t, null, a, l),
                  t.child = l;
                l;
              )
                ((l.flags = (l.flags & -3) | 134221824), (l = l.sibling));
          else {
            if ((Sa(), a === n)) {
              t = Ml(e, t, l);
              break e;
            }
            Je(e, t, a, l);
          }
          t = t.child;
        }
        return t;
      case 26:
        return (
          mn(e, t),
          e === null
            ? (l = Vh(t.type, null, t.pendingProps, null))
              ? (t.memoizedState = l)
              : fe || (t.stateNode = Sh(t.type, t.pendingProps, ql.current, t))
            : (t.memoizedState = Vh(
                t.type,
                e.memoizedProps,
                t.pendingProps,
                e.memoizedState,
              )),
          null
        );
      case 27:
        return (
          wc(t),
          e === null &&
            fe &&
            ((a = t.stateNode = Bh(t.type, t.pendingProps, ql.current)),
            ($e = t),
            (Vt = !0),
            (n = Re),
            ia(t.type) ? ((lr = n), (Re = Xt(a.firstChild))) : (Re = n)),
          Je(e, t, t.pendingProps.children, l),
          mn(e, t),
          e === null && (t.flags |= 4194304),
          t.child
        );
      case 5:
        return (
          e === null &&
            fe &&
            ((n = a = Re) &&
              ((a = Rg(a, t.type, t.pendingProps, Vt)),
              a !== null
                ? ((t.stateNode = a),
                  ($e = t),
                  (Re = Xt(a.firstChild)),
                  (Vt = !1),
                  (n = !0))
                : (n = !1)),
            n || Xl(t)),
          wc(t),
          (n = t.type),
          (u = t.pendingProps),
          (s = e !== null ? e.memoizedProps : null),
          (a = u.children),
          ko(n, u) ? (a = null) : s !== null && ko(n, s) && (t.flags |= 32),
          t.memoizedState !== null &&
            ((n = Ds(e, t, _1, null, null, l)), (Mn._currentValue = n)),
          mn(e, t),
          Je(e, t, a, l),
          t.child
        );
      case 6:
        return (
          e === null &&
            fe &&
            ((e = l = Re) &&
              ((l = Ug(l, t.pendingProps, Vt)),
              l !== null
                ? ((t.stateNode = l), ($e = t), (Re = null), (e = !0))
                : (e = !1)),
            e || Xl(t)),
          null
        );
      case 13:
        return mm(e, t, l);
      case 4:
        return (
          Ku(t, t.stateNode.containerInfo),
          (a = t.pendingProps),
          e === null ? (t.child = _a(t, null, a, l)) : Je(e, t, a, l),
          t.child
        );
      case 11:
        return nm(e, t, t.type, t.pendingProps, l);
      case 7:
        return ((a = t.pendingProps), mn(e, t), Je(e, t, a, l), t.child);
      case 8:
        return (Je(e, t, t.pendingProps.children, l), t.child);
      case 12:
        return (Je(e, t, t.pendingProps.children, l), t.child);
      case 10:
        return gm(e, t, l);
      case 9:
        return (
          (n = t.type._context),
          (a = t.pendingProps.children),
          Ea(t),
          (n = tt(n)),
          (a = a(n)),
          (t.flags |= 1),
          Je(e, t, a, l),
          t.child
        );
      case 14:
        return um(e, t, t.type, t.pendingProps, l);
      case 15:
        return im(e, t, t.type, t.pendingProps, l);
      case 19:
        return no(e, t, l);
      case 31:
        return B1(e, t, l);
      case 22:
        return cm(e, t, l, t.pendingProps);
      case 24:
        return (
          Ea(t),
          (a = tt(Xe)),
          e === null
            ? ((n = js()),
              n === null &&
                ((n = we),
                (u = bs()),
                (n.pooledCache = u),
                u.refCount++,
                u !== null && (n.pooledCacheLanes |= l),
                (n = u)),
              (t.memoizedState = { parent: a, cache: n }),
              Es(t),
              Zl(t, Xe, n))
            : ((e.lanes & l) !== 0 && (Ts(e, t), ru(t, null, null, l), ou()),
              (n = e.memoizedState),
              (u = t.memoizedState),
              n.parent !== a
                ? ((n = { parent: a, cache: a }),
                  (t.memoizedState = n),
                  t.lanes === 0 &&
                    (t.memoizedState = t.updateQueue.baseState = n),
                  Zl(t, Xe, a))
                : ((a = u.cache),
                  Zl(t, Xe, a),
                  a !== n.cache && ps(t, [Xe], l, !0))),
          Je(e, t, t.pendingProps.children, l),
          t.child
        );
      case 30:
        return (
          t.stateNode === null &&
            (t.stateNode = {
              autoName: null,
              paired: null,
              clones: null,
              ref: null,
            }),
          (a = t.pendingProps),
          a.name != null && a.name !== "auto"
            ? (t.flags |= e === null ? 18882560 : 18874368)
            : fe && gi(t),
          e !== null && e.memoizedProps.name !== a.name
            ? (t.flags |= 4194816)
            : mn(e, t),
          Je(e, t, a.children, l),
          t.child
        );
      case 29:
        throw t.pendingProps;
    }
    throw Error(r(156, t.tag));
  }
  function wl(e) {
    e.flags |= 4;
  }
  function io(e, t, l, a, n) {
    var u;
    if (
      ((u = (e.mode & 32) !== 0) &&
        (u =
          l === null
            ? Kh(t, a)
            : Kh(t, a) && (a.src !== l.src || a.srcSet !== l.srcSet)),
      u)
    ) {
      if (((e.flags |= 16777216), (n & 335544128) === n))
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Im()) e.flags |= 8192;
        else throw ((Oa = Ni), Ns);
    } else e.flags &= -16777217;
  }
  function xm(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (((e.flags |= 16777216), !kh(t)))
      if (Im()) e.flags |= 8192;
      else throw ((Oa = Ni), Ns);
  }
  function Vi(e, t) {
    (t !== null && (e.flags |= 4),
      e.flags & 16384 &&
        ((t = e.tag !== 22 ? Zr() : 536870912), (e.lanes |= t), (xn |= t)));
  }
  function gu(e, t) {
    if (!fe)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var l = e.tail, a = null; l !== null;)
            (l.alternate !== null && (a = l), (l = l.sibling));
          a === null
            ? t || e.tail === null
              ? (e.tail = null)
              : (e.tail.sibling = null)
            : (a.sibling = null);
          break;
        default:
          for (t = e.tail, l = null; t !== null;)
            (t.alternate !== null && (l = t), (t = t.sibling));
          l === null ? (e.tail = null) : (l.sibling = null);
      }
  }
  function Ue(e) {
    var t = e.alternate !== null && e.alternate.child === e.child,
      l = 0,
      a = 0;
    if (t)
      for (var n = e.child; n !== null;)
        ((l |= n.lanes | n.childLanes),
          (a |= n.subtreeFlags & 1206910976),
          (a |= n.flags & 1206910976),
          (n.return = e),
          (n = n.sibling));
    else
      for (n = e.child; n !== null;)
        ((l |= n.lanes | n.childLanes),
          (a |= n.subtreeFlags),
          (a |= n.flags),
          (n.return = e),
          (n = n.sibling));
    return ((e.subtreeFlags |= a), (e.childLanes = l), t);
  }
  function G1(e, t, l) {
    var a = t.pendingProps;
    switch ((vs(t), t.tag)) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return (Ue(t), null);
      case 1:
        return (Ue(t), null);
      case 3:
        return (
          (l = t.stateNode),
          (a = null),
          e !== null && (a = e.memoizedState.cache),
          t.memoizedState.cache !== a && (t.flags |= 2048),
          Ol(Xe),
          Qa(),
          l.pendingContext &&
            ((l.context = l.pendingContext), (l.pendingContext = null)),
          (e === null || e.child === null) &&
            (un(t)
              ? wl(t)
              : e === null ||
                (e.memoizedState.isDehydrated && (t.flags & 256) === 0) ||
                ((t.flags |= 1024), ys())),
          Ue(t),
          null
        );
      case 26:
        var n = t.type,
          u = t.memoizedState;
        return (
          e === null
            ? (wl(t),
              u !== null ? (Ue(t), xm(t, u)) : (Ue(t), io(t, n, null, a, l)))
            : u
              ? u !== e.memoizedState
                ? (wl(t), Ue(t), xm(t, u))
                : (Ue(t), (t.flags &= -16777217))
              : ((e = e.memoizedProps),
                e !== a && wl(t),
                Ue(t),
                io(t, n, e, a, l)),
          null
        );
      case 27:
        if (
          (ku(t),
          (l = ql.current),
          (n = t.type),
          e !== null && t.stateNode != null)
        )
          e.memoizedProps !== a && wl(t);
        else {
          if (!a) {
            if (t.stateNode === null) throw Error(r(166));
            return (Ue(t), (t.subtreeFlags &= -33554433), null);
          }
          ((e = nl.current),
            un(t) ? $f(t) : ((e = Bh(n, a, l)), (t.stateNode = e), wl(t)));
        }
        return (Ue(t), (t.subtreeFlags &= -33554433), null);
      case 5:
        if ((ku(t), (n = t.type), e !== null && t.stateNode != null))
          e.memoizedProps !== a && wl(t);
        else {
          if (!a) {
            if (t.stateNode === null) throw Error(r(166));
            return (Ue(t), (t.subtreeFlags &= -33554433), null);
          }
          if (((u = nl.current), un(t))) $f(t);
          else {
            var s = Au(ql.current);
            switch (u) {
              case 1:
                u = s.createElementNS("http://www.w3.org/2000/svg", n);
                break;
              case 2:
                u = s.createElementNS("http://www.w3.org/1998/Math/MathML", n);
                break;
              default:
                switch (n) {
                  case "svg":
                    u = s.createElementNS("http://www.w3.org/2000/svg", n);
                    break;
                  case "math":
                    u = s.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n,
                    );
                    break;
                  case "script":
                    ((u = s.createElement("div")),
                      (u.innerHTML = "<script><\/script>"),
                      (u = u.removeChild(u.firstChild)));
                    break;
                  case "select":
                    ((u =
                      typeof a.is == "string"
                        ? s.createElement("select", { is: a.is })
                        : s.createElement("select")),
                      a.multiple
                        ? (u.multiple = !0)
                        : a.size && (u.size = a.size));
                    break;
                  default:
                    u =
                      typeof a.is == "string"
                        ? s.createElement(n, { is: a.is })
                        : s.createElement(n);
                }
            }
            ((u[et] = t), (u[mt] = a));
            e: for (s = t.child; s !== null;) {
              if (s.tag === 5 || s.tag === 6) u.appendChild(s.stateNode);
              else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
                ((s.child.return = s), (s = s.child));
                continue;
              }
              if (s === t) break e;
              for (; s.sibling === null;) {
                if (s.return === null || s.return === t) break e;
                s = s.return;
              }
              ((s.sibling.return = s.return), (s = s.sibling));
            }
            t.stateNode = u;
            e: switch ((ut(u, n, a), n)) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break e;
              case "img":
                a = !0;
                break e;
              default:
                a = !1;
            }
            a && wl(t);
          }
        }
        return (
          Ue(t),
          (t.subtreeFlags &= -33554433),
          io(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, l),
          null
        );
      case 6:
        if (e && t.stateNode != null) e.memoizedProps !== a && wl(t);
        else {
          if (typeof a != "string" && t.stateNode === null) throw Error(r(166));
          if (((e = ql.current), un(t))) {
            if (
              ((e = t.stateNode),
              (l = t.memoizedProps),
              (a = null),
              (n = $e),
              n !== null)
            )
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            ((e[et] = t),
              (e = !!(
                e.nodeValue === l ||
                (a !== null && a.suppressHydrationWarning === !0) ||
                yh(e.nodeValue, l)
              )),
              e || Xl(t, !0));
          } else
            ((e = Au(e).createTextNode(a)), (e[et] = t), (t.stateNode = e));
        }
        return (Ue(t), null);
      case 31:
        if (((l = t.memoizedState), e === null || e.memoizedState !== null)) {
          if (((a = un(t)), l !== null)) {
            if (e === null) {
              if (!a) throw Error(r(318));
              if (
                ((e = t.memoizedState),
                (e = e !== null ? e.dehydrated : null),
                !e)
              )
                throw Error(r(557));
              e[et] = t;
            } else
              (Sa(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4));
            (Ue(t), (e = !1));
          } else
            ((l = ys()),
              e !== null &&
                e.memoizedState !== null &&
                (e.memoizedState.hydrationErrors = l),
              (e = !0));
          if (!e) return t.flags & 256 ? (At(t), t) : (At(t), null);
          if ((t.flags & 128) !== 0) throw Error(r(558));
        }
        return (Ue(t), null);
      case 13:
        if (
          ((a = t.memoizedState),
          e === null ||
            (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
        ) {
          if (((n = un(t)), a !== null && a.dehydrated !== null)) {
            if (e === null) {
              if (!n) throw Error(r(318));
              if (
                ((n = t.memoizedState),
                (n = n !== null ? n.dehydrated : null),
                !n)
              )
                throw Error(r(317));
              n[et] = t;
            } else
              (Sa(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4));
            (Ue(t), (n = !1));
          } else
            ((n = ys()),
              e !== null &&
                e.memoizedState !== null &&
                (e.memoizedState.hydrationErrors = n),
              (n = !0));
          if (!n) return t.flags & 256 ? (At(t), t) : (At(t), null);
        }
        return (
          At(t),
          (t.flags & 128) !== 0
            ? ((t.lanes = l), t)
            : ((l = a !== null),
              (e = e !== null && e.memoizedState !== null),
              l &&
                ((a = t.child),
                (n = null),
                a.alternate !== null &&
                  a.alternate.memoizedState !== null &&
                  a.alternate.memoizedState.cachePool !== null &&
                  (n = a.alternate.memoizedState.cachePool.pool),
                (u = null),
                a.memoizedState !== null &&
                  a.memoizedState.cachePool !== null &&
                  (u = a.memoizedState.cachePool.pool),
                u !== n && (a.flags |= 2048)),
              l !== e && l && (t.child.flags |= 8192),
              Vi(t, t.updateQueue),
              Ue(t),
              null)
        );
      case 4:
        return (
          Qa(),
          e === null && Vo(t.stateNode.containerInfo),
          (t.flags |= 67108864),
          Ue(t),
          null
        );
      case 10:
        return (Ol(t.type), Ue(t), null);
      case 19:
        if ((Ms(t), (a = t.memoizedState), a === null)) return (Ue(t), null);
        if (((n = (t.flags & 128) !== 0), (u = a.rendering), u === null))
          if (n) gu(a, !1);
          else {
            if (Ge !== 0 || (e !== null && (e.flags & 128) !== 0))
              for (e = t.child; e !== null;) {
                if (((u = Ai(e)), u !== null)) {
                  for (
                    t.flags |= 128,
                      gu(a, !1),
                      e = u.updateQueue,
                      t.updateQueue = e,
                      Vi(t, e),
                      t.subtreeFlags = 0,
                      e = l,
                      l = t.child;
                    l !== null;
                  )
                    (Zf(l, e), (l = l.sibling));
                  return (
                    fu(t, (at.current & 1) | 2),
                    fe && zl(t, a.treeForkCount),
                    t.child
                  );
                }
                e = e.sibling;
              }
            a.tail !== null &&
              jt() > ec &&
              ((t.flags |= 128), (n = !0), gu(a, !1), (t.lanes = 4194304));
          }
        else {
          if (!n)
            if (((e = Ai(u)), e !== null)) {
              if (
                ((t.flags |= 128),
                (n = !0),
                (e = e.updateQueue),
                (t.updateQueue = e),
                Vi(t, e),
                gu(a, !0),
                a.tail === null &&
                  a.tailMode !== "collapsed" &&
                  a.tailMode !== "visible" &&
                  !u.alternate &&
                  !fe)
              )
                return (Ue(t), null);
            } else
              2 * jt() - a.renderingStartTime > ec &&
                l !== 536870912 &&
                ((t.flags |= 128), (n = !0), gu(a, !1), (t.lanes = 4194304));
          a.isBackwards
            ? ((u.sibling = t.child), (t.child = u))
            : ((e = a.last),
              e !== null ? (e.sibling = u) : (t.child = u),
              (a.last = u));
        }
        if (a.tail !== null) {
          e = a.tail;
          e: {
            for (l = e; l !== null;) {
              if (l.alternate !== null) {
                l = !1;
                break e;
              }
              l = l.sibling;
            }
            l = !0;
          }
          return (
            (a.rendering = e),
            (a.tail = e.sibling),
            (a.renderingStartTime = jt()),
            (e.sibling = null),
            (u = at.current),
            (u = n ? (u & 1) | 2 : u & 1),
            a.tailMode === "visible" || a.tailMode === "collapsed" || !l || fe
              ? fu(t, u)
              : ((l = u), De(lt, t), De(at, l), ct === null && (ct = t)),
            fe && zl(t, a.treeForkCount),
            e
          );
        }
        return (Ue(t), null);
      case 22:
      case 23:
        return (
          At(t),
          _s(),
          (a = t.memoizedState !== null),
          e !== null
            ? (e.memoizedState !== null) !== a && (t.flags |= 8192)
            : a && (t.flags |= 8192),
          a
            ? (l & 536870912) !== 0 &&
              (t.flags & 128) === 0 &&
              (Ue(t), t.subtreeFlags & 6 && (t.flags |= 8192))
            : Ue(t),
          (l = t.updateQueue),
          l !== null && Vi(t, l.retryQueue),
          (l = null),
          e !== null &&
            e.memoizedState !== null &&
            e.memoizedState.cachePool !== null &&
            (l = e.memoizedState.cachePool.pool),
          (a = null),
          t.memoizedState !== null &&
            t.memoizedState.cachePool !== null &&
            (a = t.memoizedState.cachePool.pool),
          a !== l && (t.flags |= 2048),
          e !== null && Pe(za),
          null
        );
      case 24:
        return (
          (l = null),
          e !== null && (l = e.memoizedState.cache),
          t.memoizedState.cache !== l && (t.flags |= 2048),
          Ol(Xe),
          Ue(t),
          null
        );
      case 25:
        return null;
      case 30:
        return ((t.flags |= 33554432), Ue(t), null);
    }
    throw Error(r(156, t.tag));
  }
  function V1(e, t) {
    switch ((vs(t), t.tag)) {
      case 1:
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 3:
        return (
          Ol(Xe),
          Qa(),
          (e = t.flags),
          (e & 65536) !== 0 && (e & 128) === 0
            ? ((t.flags = (e & -65537) | 128), t)
            : null
        );
      case 26:
      case 27:
      case 5:
        return (ku(t), null);
      case 31:
        if (t.memoizedState !== null) {
          if ((At(t), t.alternate === null)) throw Error(r(340));
          Sa();
        }
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 13:
        if (
          (At(t), (e = t.memoizedState), e !== null && e.dehydrated !== null)
        ) {
          if (t.alternate === null) throw Error(r(340));
          Sa();
        }
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 19:
        return (
          Ms(t),
          (e = t.flags),
          e & 65536
            ? ((t.flags = (e & -65537) | 128),
              (e = t.memoizedState),
              e !== null && ((e.rendering = null), (e.tail = null)),
              (t.flags |= 4),
              t)
            : null
        );
      case 4:
        return (Qa(), null);
      case 10:
        return (Ol(t.type), null);
      case 22:
      case 23:
        return (
          At(t),
          _s(),
          e !== null && Pe(za),
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 24:
        return (Ol(Xe), null);
      case 25:
        return null;
      default:
        return null;
    }
  }
  function pm(e, t) {
    switch ((vs(t), t.tag)) {
      case 3:
        (Ol(Xe), Qa());
        break;
      case 26:
      case 27:
      case 5:
        ku(t);
        break;
      case 4:
        Qa();
        break;
      case 31:
        t.memoizedState !== null && At(t);
        break;
      case 13:
        At(t);
        break;
      case 19:
        Ms(t);
        break;
      case 10:
        Ol(t.type);
        break;
      case 22:
      case 23:
        (At(t), _s(), e !== null && Pe(za));
        break;
      case 24:
        Ol(Xe);
    }
  }
  function yu(e, t) {
    try {
      var l = t.updateQueue,
        a = l !== null ? l.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        l = n;
        do {
          if ((l.tag & e) === e) {
            a = void 0;
            var u = l.create,
              s = l.inst;
            ((a = u()), (s.destroy = a));
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (f) {
      Oe(t, t.return, f);
    }
  }
  function Pl(e, t, l) {
    try {
      var a = t.updateQueue,
        n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var u = n.next;
        a = u;
        do {
          if ((a.tag & e) === e) {
            var s = a.inst,
              f = s.destroy;
            if (f !== void 0) {
              ((s.destroy = void 0), (n = t));
              var v = l,
                S = f;
              try {
                S();
              } catch (_) {
                Oe(n, v, _);
              }
            }
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (_) {
      Oe(t, t.return, _);
    }
  }
  function bm(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var l = e.stateNode;
      try {
        od(t, l);
      } catch (a) {
        Oe(e, e.return, a);
      }
    }
  }
  function Sm(e, t, l) {
    ((l.props = Ma(e.type, e.memoizedProps)), (l.state = e.memoizedState));
    try {
      l.componentWillUnmount();
    } catch (a) {
      Oe(e, t, a);
    }
  }
  function sl(e, t) {
    try {
      var l = e.ref;
      if (l !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var a = e.stateNode;
            break;
          case 30:
            var n = e.stateNode,
              u = Nl(e.memoizedProps, n);
            ((n.ref === null || n.ref.name !== u) && (n.ref = Oh(u)),
              (a = n.ref));
            break;
          case 7:
            if (e.stateNode === null) {
              var s = new wt(e);
              (m(e.child, !1, wg, s, void 0, void 0), (e.stateNode = s));
            }
            a = e.stateNode;
            break;
          default:
            a = e.stateNode;
        }
        typeof l == "function" ? (e.refCleanup = l(a)) : (l.current = a);
      }
    } catch (f) {
      Oe(e, t, f);
    }
  }
  function nt(e, t) {
    var l = e.ref,
      a = e.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          Oe(e, t, n);
        } finally {
          ((e.refCleanup = null),
            (e = e.alternate),
            e != null && (e.refCleanup = null));
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          Oe(e, t, n);
        }
      else l.current = null;
  }
  function Qi(e, t) {
    if (
      (e.tag === 5 || e.tag === 27 || e.tag === 6) &&
      e.alternate === null &&
      t !== null
    )
      for (var l = 0; l < t.length; l++) Rh(e.stateNode, t[l]);
  }
  function jm(e) {
    for (
      var t = e.return;
      t !== null && (so(t) && Rh(e.stateNode, t.stateNode), !co(t));
    )
      t = t.return;
  }
  function xu(e) {
    for (
      var t = e.return;
      t !== null && (so(t) && Dg(e.stateNode, t.stateNode), !co(t));
    )
      t = t.return;
  }
  function co(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function so(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function oo(e) {
    var t = e.type,
      l = e.memoizedProps,
      a = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && a.focus();
          break e;
        case "img":
          l.src ? (a.src = l.src) : l.srcSet && (a.srcset = l.srcSet);
      }
    } catch (n) {
      Oe(e, e.return, n);
    }
  }
  function ro(e, t, l) {
    try {
      var a = e.stateNode;
      (hg(a, e.type, l, t), (a[mt] = t));
    } catch (n) {
      Oe(e, e.return, n);
    }
  }
  function Nm(e) {
    return (
      e.tag === 5 ||
      e.tag === 3 ||
      e.tag === 26 ||
      (e.tag === 27 && ia(e.type)) ||
      e.tag === 4
    );
  }
  function fo(e) {
    e: for (;;) {
      for (; e.sibling === null;) {
        if (e.return === null || Nm(e.return)) return null;
        e = e.return;
      }
      for (
        e.sibling.return = e.return, e = e.sibling;
        e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
      ) {
        if (
          (e.tag === 27 && ia(e.type)) ||
          e.flags & 2 ||
          e.child === null ||
          e.tag === 4
        )
          continue e;
        ((e.child.return = e), (e = e.child));
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function mo(e, t, l, a) {
    var n = e.tag;
    if (n === 5 || n === 6)
      ((n = e.stateNode),
        t
          ? (l.nodeType === 9
              ? l.body
              : l.nodeName === "HTML"
                ? l.ownerDocument.body
                : l
            ).insertBefore(n, t)
          : ((t =
              l.nodeType === 9
                ? l.body
                : l.nodeName === "HTML"
                  ? l.ownerDocument.body
                  : l),
            t.appendChild(n),
            (l = l._reactRootContainer),
            l != null || t.onclick !== null || (t.onclick = ul)),
        Qi(e, a),
        (Ee = !0));
    else if (
      n !== 4 &&
      (n === 27 &&
        (Qi(e, a), (a = null), ia(e.type) && ((l = e.stateNode), (t = null))),
      (e = e.child),
      e !== null)
    )
      for (mo(e, t, l, a), e = e.sibling; e !== null;)
        (mo(e, t, l, a), (e = e.sibling));
  }
  function Xi(e, t, l, a) {
    var n = e.tag;
    if (n === 5 || n === 6)
      ((n = e.stateNode),
        t ? l.insertBefore(n, t) : l.appendChild(n),
        Qi(e, a),
        (Ee = !0));
    else if (
      n !== 4 &&
      (n === 27 && (Qi(e, a), (a = null), ia(e.type) && (l = e.stateNode)),
      (e = e.child),
      e !== null)
    )
      for (Xi(e, t, l, a), e = e.sibling; e !== null;)
        (Xi(e, t, l, a), (e = e.sibling));
  }
  function Em(e) {
    var t = e.stateNode,
      l = e.memoizedProps;
    try {
      for (var a = e.type, n = t.attributes; n.length;)
        t.removeAttributeNode(n[0]);
      (ut(t, a, l), (t[et] = e), (t[mt] = l));
    } catch (u) {
      Oe(e, e.return, u);
    }
  }
  var Zi = !1,
    Ot = null;
  function Tm(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (Zi = !0);
  }
  var ol = null;
  function zm() {
    var e = ol;
    return ((ol = null), e);
  }
  var vt = 0;
  function hn(e, t, l, a, n) {
    return ((vt = 0), Am(e.child, t, l, a, n));
  }
  function Am(e, t, l, a, n) {
    for (var u = !1; e !== null;) {
      if (e.tag === 5) {
        var s = e.stateNode;
        if (a !== null) {
          var f = $o(s);
          (a.push(f), f.view && (u = !0));
        } else u || ($o(s).view && (u = !0));
        ((Zi = !0), zh(s, vt === 0 ? t : t + "_" + vt, l), vt++);
      } else
        (e.tag !== 22 || e.memoizedState === null) &&
          ((e.tag === 30 && n) || (Am(e.child, t, l, a, n) && (u = !0)));
      e = e.sibling;
    }
    return u;
  }
  function rl(e, t) {
    for (; e !== null;)
      (e.tag === 5
        ? Ah(e.stateNode, e.memoizedProps)
        : (e.tag !== 22 || e.memoizedState === null) &&
          ((e.tag === 30 && t) || rl(e.child, t)),
        (e = e.sibling));
  }
  function Ki(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null;) {
        if (
          (e.tag !== 22 || e.memoizedState === null) &&
          (Ki(e),
          e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)
        ) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto") throw Error(r(544));
          var l = t.name;
          ((t = El(t.default, t.share)),
            t !== "none" && (hn(e, l, t, null, !1) || rl(e.child, !1)));
        }
        e = e.sibling;
      }
  }
  function ho(e, t) {
    if (e.tag === 30) {
      var l = e.stateNode,
        a = e.memoizedProps,
        n = Nl(a, l),
        u = El(a.default, l.paired ? a.share : a.enter);
      u !== "none"
        ? hn(e, n, u, null, !1)
          ? (Ki(e), l.paired || t || jn(e, a.onEnter))
          : rl(e.child, !1)
        : Ki(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null;) (ho(e, t), (e = e.sibling));
    else Ki(e);
  }
  function vo(e) {
    if (Ot !== null && Ot.size !== 0) {
      var t = Ot;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null;) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var l = e.memoizedProps,
                a = l.name;
              if (a != null && a !== "auto") {
                var n = t.get(a);
                if (n !== void 0) {
                  var u = El(l.default, l.share);
                  if (
                    (u !== "none" &&
                      (hn(e, a, u, null, !1)
                        ? ((u = e.stateNode),
                          (n.paired = u),
                          (u.paired = n),
                          jn(e, l.onShare))
                        : rl(e.child, !1)),
                    t.delete(a),
                    t.size === 0)
                  )
                    break;
                }
              }
            }
            vo(e);
          }
          e = e.sibling;
        }
    }
  }
  function go(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps,
        l = Nl(t, e.stateNode),
        a = Ot !== null ? Ot.get(l) : void 0,
        n = El(t.default, a !== void 0 ? t.share : t.exit);
      (n !== "none" &&
        (hn(e, l, n, null, !1)
          ? a !== void 0
            ? ((n = e.stateNode),
              (a.paired = n),
              (n.paired = a),
              Ot.delete(l),
              jn(e, t.onShare))
            : jn(e, t.onExit)
          : rl(e.child, !1)),
        Ot !== null && vo(e));
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null;) (go(e), (e = e.sibling));
    else Ot !== null && vo(e);
  }
  function Om(e) {
    for (e = e.child; e !== null;) {
      if (e.tag === 30) {
        var t = e.memoizedProps,
          l = Nl(t, e.stateNode);
        ((t = El(t.default, t.update)),
          (e.flags &= -5),
          t !== "none" && hn(e, l, t, (e.memoizedState = []), !1));
      } else (e.subtreeFlags & 33554432) !== 0 && Om(e);
      e = e.sibling;
    }
  }
  function yo(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null;) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && ((t.paired = null), rl(e.child, !1));
          }
          yo(e);
        }
        e = e.sibling;
      }
  }
  function ki(e) {
    if (e.tag === 30) ((e.stateNode.paired = null), rl(e.child, !1), yo(e));
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null;) (ki(e), (e = e.sibling));
    else yo(e);
  }
  function _m(e) {
    for (e = e.child; e !== null;)
      (e.tag === 30
        ? rl(e.child, !1)
        : (e.subtreeFlags & 33554432) !== 0 && _m(e),
        (e = e.sibling));
  }
  function xo(e, t, l, a, n, u, s) {
    for (var f = !1; t !== null;) {
      if (t.tag === 5) {
        var v = t.stateNode;
        if (u !== null && vt < u.length) {
          var S = u[vt],
            _ = $o(v);
          (S.view || _.view) && (f = !0);
          var D;
          if ((D = (e.flags & 4) === 0))
            if (_.clip) D = !0;
            else {
              D = S.rect;
              var x = _.rect;
              D =
                D.y !== x.y ||
                D.x !== x.x ||
                D.height !== x.height ||
                D.width !== x.width;
            }
          (D && (e.flags |= 4),
            _.abs
              ? (_ = !S.abs)
              : ((S = S.rect),
                (_ = _.rect),
                (_ = S.height !== _.height || S.width !== _.width)),
            _ && (e.flags |= 32));
        } else e.flags |= 32;
        ((e.flags & 4) !== 0 && zh(v, vt === 0 ? l : l + "_" + vt, n),
          (f && (e.flags & 4) !== 0) ||
            (ol === null && (ol = []),
            ol.push(v, vt === 0 ? a : a + "_" + vt, t.memoizedProps)),
          vt++);
      } else
        (t.tag !== 22 || t.memoizedState === null) &&
          (t.tag === 30 && s
            ? (e.flags |= t.flags & 32)
            : xo(e, t.child, l, a, n, u, s) && (f = !0));
      t = t.sibling;
    }
    return f;
  }
  function Cm(e, t) {
    for (e = e.child; e !== null;) {
      if (e.tag === 30) {
        var l = e.memoizedProps,
          a = e.stateNode,
          n = Nl(l, a),
          u = El(l.default, l.update),
          s;
        ((s = e.memoizedState), (e.memoizedState = null), (a = e));
        var f = e.child;
        ((vt = 0),
          (n = xo(a, f, n, n, u, s, !1)),
          (e.flags & 4) !== 0 && n && jn(e, l.onUpdate));
      } else (e.subtreeFlags & 33554432) !== 0 && Cm(e);
      e = e.sibling;
    }
  }
  var We = !1,
    ze = !1,
    fl = !1,
    po = !1,
    Mm = typeof WeakSet == "function" ? WeakSet : Set,
    Ie = null,
    dl = !1,
    pu = !1,
    Ji = !1,
    bo = !1;
  function Q1(e, t, l) {
    if (((e = e.containerInfo), (Zo = wn), (e = Uf(e)), us(e))) {
      if ("selectionStart" in e)
        var a = { start: e.selectionStart, end: e.selectionEnd };
      else
        e: {
          a = ((a = e.ownerDocument) && a.defaultView) || window;
          var n = a.getSelection && a.getSelection();
          if (n && n.rangeCount !== 0) {
            a = n.anchorNode;
            var u = n.anchorOffset,
              s = n.focusNode;
            n = n.focusOffset;
            try {
              (a.nodeType, s.nodeType);
            } catch {
              a = null;
              break e;
            }
            var f = 0,
              v = -1,
              S = -1,
              _ = 0,
              D = 0,
              x = e,
              A = null;
            t: for (;;) {
              for (
                var G;
                x !== a || (u !== 0 && x.nodeType !== 3) || (v = f + u),
                  x !== s || (n !== 0 && x.nodeType !== 3) || (S = f + n),
                  x.nodeType === 3 && (f += x.nodeValue.length),
                  (G = x.firstChild) !== null;
              )
                ((A = x), (x = G));
              for (;;) {
                if (x === e) break t;
                if (
                  (A === a && ++_ === u && (v = f),
                  A === s && ++D === n && (S = f),
                  (G = x.nextSibling) !== null)
                )
                  break;
                ((x = A), (A = x.parentNode));
              }
              x = G;
            }
            a = v === -1 || S === -1 ? null : { start: v, end: S };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (
      Ko = { focusedElem: e, selectionRange: a },
        wn = !1,
        l = (l & 335544064) === l,
        Ie = t,
        t = l ? 9270 : 1024;
      Ie !== null;
    ) {
      if (((e = Ie), l && ((a = e.deletions), a !== null)))
        for (u = 0; u < a.length; u++) l && go(a[u]);
      if (e.alternate === null && (e.flags & 2) !== 0) (l && Tm(e), Fi(l));
      else {
        if (e.tag === 22) {
          if (((a = e.alternate), e.memoizedState !== null)) {
            (a !== null && a.memoizedState === null && l && go(a), Fi(l));
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            (l && Tm(e), Fi(l));
            continue;
          }
        }
        ((a = e.child),
          (e.subtreeFlags & t) !== 0 && a !== null
            ? ((a.return = e), (Ie = a))
            : (l && Om(e), Fi(l)));
      }
    }
    Ot = null;
  }
  function Fi(e) {
    for (; Ie !== null;) {
      var t = Ie,
        l = e,
        a = t.alternate,
        n = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((n & 1024) !== 0 && a !== null) {
            ((l = void 0), (n = a.memoizedProps), (a = a.memoizedState));
            var u = t.stateNode;
            try {
              var s = Ma(t.type, n);
              ((l = u.getSnapshotBeforeUpdate(s, a)),
                (u.__reactInternalSnapshotBeforeUpdate = l));
            } catch (f) {
              Oe(t, t.return, f);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (((a = t.stateNode.containerInfo), (l = a.nodeType), l === 9))
              Po(a);
            else if (l === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Po(a);
                  break;
                default:
                  a.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          l &&
            a !== null &&
            ((l = Nl(a.memoizedProps, a.stateNode)),
            (n = t.memoizedProps),
            (n = El(n.default, n.update)),
            n !== "none" && hn(a, l, n, (a.memoizedState = []), !0));
          break;
        default:
          if ((n & 1024) !== 0) throw Error(r(163));
      }
      if (((a = t.sibling), a !== null)) {
        ((a.return = t.return), (Ie = a));
        break;
      }
      Ie = t.return;
    }
  }
  function wm(e, t, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        (ml(e, l), a & 4 && yu(5, l));
        break;
      case 1:
        if ((ml(e, l), a & 4))
          if (((e = l.stateNode), t === null))
            try {
              e.componentDidMount();
            } catch (s) {
              Oe(l, l.return, s);
            }
          else {
            var n = Ma(l.type, t.memoizedProps);
            t = t.memoizedState;
            try {
              e.componentDidUpdate(n, t, e.__reactInternalSnapshotBeforeUpdate);
            } catch (s) {
              Oe(l, l.return, s);
            }
          }
        (a & 64 && bm(l), a & 512 && sl(l, l.return));
        break;
      case 3:
        if ((ml(e, l), a & 64 && ((e = l.updateQueue), e !== null))) {
          if (((t = null), l.child !== null))
            switch (l.child.tag) {
              case 27:
              case 5:
                t = l.child.stateNode;
                break;
              case 1:
                t = l.child.stateNode;
            }
          try {
            od(e, t);
          } catch (s) {
            Oe(l, l.return, s);
          }
        }
        break;
      case 27:
        t === null && a & 4 && Em(l);
      case 26:
      case 5:
        (ml(e, l), t === null && a & 4 && oo(l), a & 512 && sl(l, l.return));
        break;
      case 12:
        ml(e, l);
        break;
      case 31:
        (ml(e, l), a & 4 && Hm(e, l));
        break;
      case 13:
        (ml(e, l),
          a & 4 && qm(e, l),
          a & 64 &&
            ((e = l.memoizedState),
            e !== null &&
              ((e = e.dehydrated),
              e !== null && ((l = tg.bind(null, l)), Hg(e, l)))));
        break;
      case 22:
        if (((a = l.memoizedState !== null || We), !a)) {
          var u = (t !== null && t.memoizedState !== null) || ze;
          ((t = We),
            (n = ze),
            (We = a),
            (ze = u) && !n
              ? ((a = 2),
                (l.subtreeFlags & 8772) !== 0 && (a |= 1),
                Wt(e, l, a))
              : ml(e, l),
            (We = t),
            (ze = n));
        }
        break;
      case 30:
        (ml(e, l), a & 512 && sl(l, l.return));
        break;
      case 7:
        a & 512 && sl(l, l.return);
      default:
        ml(e, l);
    }
  }
  function So(e, t) {
    for (e = e.child; e !== null;) (Dm(e, t), (e = e.sibling));
  }
  function Dm(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var l = e.stateNode;
          if (t) {
            var a = l.style;
            typeof a.setProperty == "function"
              ? a.setProperty("display", "none", "important")
              : (a.display = "none");
          } else {
            var n = e.stateNode,
              u = e.memoizedProps.style,
              s = u != null && u.hasOwnProperty("display") ? u.display : null;
            n.style.display =
              s == null || typeof s == "boolean" ? "" : ("" + s).trim();
          }
        } catch (v) {
          Oe(e, e.return, v);
        }
        jo(e, t);
        break;
      case 6:
        try {
          ((e.stateNode.nodeValue = t ? "" : e.memoizedProps), (Ee = !0));
        } catch (v) {
          Oe(e, e.return, v);
        }
        break;
      case 18:
        try {
          var f = e.stateNode;
          t ? Th(f, !0) : Th(e.stateNode, !1);
        } catch (v) {
          Oe(e, e.return, v);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && So(e, t);
        break;
      default:
        So(e, t);
    }
  }
  function jo(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null;) {
        e: {
          var l = e,
            a = t;
          switch (l.tag) {
            case 4:
              Dm(l, a);
              break e;
            case 22:
              l.memoizedState === null && jo(l, a);
              break e;
            default:
              jo(l, a);
          }
        }
        e = e.sibling;
      }
  }
  function Rm(e) {
    var t = e.alternate;
    (t !== null && ((e.alternate = null), Rm(t)),
      (e.child = null),
      (e.deletions = null),
      (e.sibling = null),
      e.tag === 5 && ((t = e.stateNode), t !== null && ei(t)),
      (e.stateNode = null),
      (e.return = null),
      (e.dependencies = null),
      (e.memoizedProps = null),
      (e.memoizedState = null),
      (e.pendingProps = null),
      (e.stateNode = null),
      (e.updateQueue = null));
  }
  var Be = null,
    gt = !1;
  function Ft(e, t, l) {
    for (l = l.child; l !== null;) (Um(e, t, l), (l = l.sibling));
  }
  function Um(e, t, l) {
    if (Nt && typeof Nt.onCommitFiberUnmount == "function")
      try {
        Nt.onCommitFiberUnmount(Vn, l);
      } catch {}
    switch (l.tag) {
      case 26:
        (ze || nt(l, t),
          Ft(e, t, l),
          l.memoizedState
            ? l.memoizedState.count--
            : l.stateNode &&
              !ze &&
              ((l = l.stateNode), l.parentNode.removeChild(l)));
        break;
      case 27:
        (ze || nt(l, t), xu(l));
        var a = Be,
          n = gt;
        (ia(l.type) && ((Be = l.stateNode), (gt = !1)),
          Ft(e, t, l),
          Lh(l.stateNode, l.type, l.memoizedProps),
          (Be = a),
          (gt = n));
        break;
      case 5:
        (ze || nt(l, t), xu(l));
      case 6:
        if (
          (l.tag === 6 && xu(l),
          (a = Be),
          (n = gt),
          (Be = null),
          Ft(e, t, l),
          (Be = a),
          (gt = n),
          Be !== null)
        )
          if (gt)
            try {
              ((Be.nodeType === 9
                ? Be.body
                : Be.nodeName === "HTML"
                  ? Be.ownerDocument.body
                  : Be
              ).removeChild(l.stateNode),
                (Ee = !0));
            } catch (u) {
              Oe(l, t, u);
            }
          else
            try {
              (Be.removeChild(l.stateNode), (Ee = !0));
            } catch (u) {
              Oe(l, t, u);
            }
        break;
      case 18:
        Be !== null &&
          (gt
            ? ((e = Be),
              Eh(
                e.nodeType === 9
                  ? e.body
                  : e.nodeName === "HTML"
                    ? e.ownerDocument.body
                    : e,
                l.stateNode,
              ),
              Dn(e))
            : Eh(Be, l.stateNode));
        break;
      case 4:
        ((a = Be),
          (n = gt),
          (Be = l.stateNode.containerInfo),
          (gt = !0),
          Ft(e, t, l),
          (Be = a),
          (gt = n));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        (Pl(2, l, t), ze || Pl(4, l, t), Ft(e, t, l));
        break;
      case 1:
        (ze ||
          (nt(l, t),
          (a = l.stateNode),
          typeof a.componentWillUnmount == "function" && Sm(l, t, a)),
          Ft(e, t, l));
        break;
      case 21:
        Ft(e, t, l);
        break;
      case 22:
        ((ze = (a = ze) || l.memoizedState !== null), Ft(e, t, l), (ze = a));
        break;
      case 30:
        (nt(l, t), Ft(e, t, l));
        break;
      case 7:
        (ze || nt(l, t), Ft(e, t, l));
        break;
      default:
        Ft(e, t, l);
    }
  }
  function Hm(e, t) {
    if (
      t.memoizedState === null &&
      ((e = t.alternate), e !== null && ((e = e.memoizedState), e !== null))
    ) {
      e = e.dehydrated;
      try {
        Dn(e);
      } catch (l) {
        Oe(t, t.return, l);
      }
    }
  }
  function qm(e, t) {
    if (
      t.memoizedState === null &&
      ((e = t.alternate),
      e !== null &&
        ((e = e.memoizedState), e !== null && ((e = e.dehydrated), e !== null)))
    )
      try {
        Dn(e);
      } catch (l) {
        Oe(t, t.return, l);
      }
  }
  function X1(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return (t === null && (t = e.stateNode = new Mm()), t);
      case 22:
        return (
          (e = e.stateNode),
          (t = e._retryCache),
          t === null && (t = e._retryCache = new Mm()),
          t
        );
      default:
        throw Error(r(435, e.tag));
    }
  }
  function $i(e, t) {
    var l = X1(e);
    t.forEach(function (a) {
      if (!l.has(a)) {
        l.add(a);
        var n = lg.bind(null, e, a);
        a.then(n, n);
      }
    });
  }
  function rt(e, t, l) {
    var a = t.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var u = a[n],
          s = e,
          f = t,
          v = f;
        e: for (; v !== null;) {
          switch (v.tag) {
            case 27:
              if (ia(v.type)) {
                ((Be = v.stateNode), (gt = !1));
                break e;
              }
              break;
            case 5:
              ((Be = v.stateNode), (gt = !1));
              break e;
            case 3:
            case 4:
              ((Be = v.stateNode.containerInfo), (gt = !0));
              break e;
          }
          v = v.return;
        }
        if (Be === null) throw Error(r(160));
        (Um(s, f, u),
          (Be = null),
          (gt = !1),
          (s = u.alternate),
          s !== null && (s.return = null),
          (u.return = null));
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null;) (Bm(t, e, l), (t = t.sibling));
  }
  var $t = null;
  function Bm(e, t, l) {
    var a = e.alternate,
      n = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (
          n & 4 &&
          ((a = e.updateQueue), (a = a !== null ? a.events : null), a !== null)
        )
          for (var u = 0; u < a.length; u++) {
            var s = a[u];
            s.ref.impl = s.nextImpl;
          }
        (rt(t, e, l),
          ft(e),
          n & 4 && (Pl(3, e, e.return), yu(3, e), Pl(5, e, e.return)));
        break;
      case 1:
        (rt(t, e, l),
          ft(e),
          n & 512 && (ze || a === null || nt(a, a.return)),
          n & 64 &&
            We &&
            ((e = e.updateQueue),
            e !== null &&
              ((t = e.callbacks),
              t !== null &&
                ((l = e.shared.hiddenCallbacks),
                (e.shared.hiddenCallbacks = l === null ? t : l.concat(t))))));
        break;
      case 26:
        if (
          ((u = $t),
          rt(t, e, l),
          ft(e),
          n & 512 && (ze || a === null || nt(a, a.return)),
          n & 4)
        )
          if (
            ((n = a !== null ? a.memoizedState : null),
            (l = e.memoizedState),
            a === null)
          )
            if (l === null)
              if (e.stateNode === null)
                if (We)
                  e.stateNode = Sh(e.type, e.memoizedProps, t.containerInfo, e);
                else {
                  e: {
                    ((t = e.type),
                      (l = e.memoizedProps),
                      (n = u.ownerDocument || u));
                    t: switch (t) {
                      case "title":
                        ((a = n.getElementsByTagName("title")[0]),
                          (!a ||
                            a[Zn] ||
                            a[et] ||
                            a.namespaceURI === "http://www.w3.org/2000/svg" ||
                            a.hasAttribute("itemprop")) &&
                            ((a = n.createElement(t)),
                            n.head.insertBefore(
                              a,
                              n.querySelector("head > title"),
                            )),
                          ut(a, t, l),
                          (a[et] = e),
                          Fe(a),
                          (t = a));
                        break e;
                      case "link":
                        if (
                          (u = Zh("link", "href", n).get(t + (l.href || "")))
                        ) {
                          for (s = 0; s < u.length; s++)
                            if (
                              ((a = u[s]),
                              a.getAttribute("href") ===
                                (l.href == null || l.href === ""
                                  ? null
                                  : l.href) &&
                                a.getAttribute("rel") ===
                                  (l.rel == null ? null : l.rel) &&
                                a.getAttribute("title") ===
                                  (l.title == null ? null : l.title) &&
                                a.getAttribute("crossorigin") ===
                                  (l.crossOrigin == null
                                    ? null
                                    : l.crossOrigin))
                            ) {
                              u.splice(s, 1);
                              break t;
                            }
                        }
                        ((a = n.createElement(t)),
                          ut(a, t, l),
                          n.head.appendChild(a));
                        break;
                      case "meta":
                        if (
                          (u = Zh("meta", "content", n).get(
                            t + (l.content || ""),
                          ))
                        ) {
                          for (s = 0; s < u.length; s++)
                            if (
                              ((a = u[s]),
                              a.getAttribute("content") ===
                                (l.content == null ? null : "" + l.content) &&
                                a.getAttribute("name") ===
                                  (l.name == null ? null : l.name) &&
                                a.getAttribute("property") ===
                                  (l.property == null ? null : l.property) &&
                                a.getAttribute("http-equiv") ===
                                  (l.httpEquiv == null ? null : l.httpEquiv) &&
                                a.getAttribute("charset") ===
                                  (l.charSet == null ? null : l.charSet))
                            ) {
                              u.splice(s, 1);
                              break t;
                            }
                        }
                        ((a = n.createElement(t)),
                          ut(a, t, l),
                          n.head.appendChild(a));
                        break;
                      default:
                        throw Error(r(468, t));
                    }
                    ((a[et] = e), Fe(a), (t = a));
                  }
                  e.stateNode = t;
                }
              else We || ir(u, e.type, e.stateNode);
            else e.stateNode = Xh(u, l, e.memoizedProps);
          else
            n !== l
              ? (n === null
                  ? ((t = a.stateNode),
                    t === null || ze || t.parentNode.removeChild(t))
                  : n.count--,
                l === null
                  ? We || ir(u, e.type, e.stateNode)
                  : Xh(u, l, e.memoizedProps))
              : l === null &&
                e.stateNode !== null &&
                ro(e, e.memoizedProps, a.memoizedProps);
        break;
      case 27:
        (rt(t, e, l),
          ft(e),
          n & 512 && (ze || a === null || nt(a, a.return)),
          a !== null && n & 4 && ro(e, e.memoizedProps, a.memoizedProps));
        break;
      case 5:
        if (
          ((u = fl),
          (fl = !1),
          rt(t, e, l),
          (fl = u),
          ft(e),
          n & 512 && (ze || a === null || nt(a, a.return)),
          e.flags & 32)
        ) {
          t = e.stateNode;
          try {
            (Fa(t, ""), (Ee = !0));
          } catch (_) {
            Oe(e, e.return, _);
          }
        }
        (n & 4 &&
          e.stateNode != null &&
          ((t = e.memoizedProps), ro(e, t, a !== null ? a.memoizedProps : t)),
          n & 1024 && (po = !0));
        break;
      case 6:
        if ((rt(t, e, l), ft(e), n & 4)) {
          if (e.stateNode === null) throw Error(r(162));
          ((t = e.memoizedProps), (l = e.stateNode));
          try {
            ((l.nodeValue = t), (Ee = !0));
          } catch (_) {
            Oe(e, e.return, _);
          }
        }
        break;
      case 3:
        if (
          ((Ee = !1),
          (fc = null),
          (u = $t),
          ($t = Ou(t.containerInfo)),
          rt(t, e, l),
          ($t = u),
          ft(e),
          n & 4 && a !== null && a.memoizedState.isDehydrated)
        )
          try {
            Dn(t.containerInfo);
          } catch (_) {
            Oe(e, e.return, _);
          }
        (po && ((po = !1), Lm(e)), (Ee = !1));
        break;
      case 4:
        ((n = fl),
          (fl = We),
          (a = nf()),
          (u = $t),
          ($t = Ou(e.stateNode.containerInfo)),
          rt(t, e, l),
          ft(e),
          ($t = u),
          Ee && pu && (Ji = !0),
          (Ee = a),
          (fl = n));
        break;
      case 12:
        (rt(t, e, l), ft(e));
        break;
      case 31:
        (rt(t, e, l),
          ft(e),
          n & 4 &&
            ((t = e.updateQueue),
            t !== null && ((e.updateQueue = null), $i(e, t))));
        break;
      case 13:
        (rt(t, e, l),
          ft(e),
          e.child.flags & 8192 &&
            (e.memoizedState !== null) !=
              (a !== null && a.memoizedState !== null) &&
            (Pi = jt()),
          n & 4 &&
            ((t = e.updateQueue),
            t !== null && ((e.updateQueue = null), $i(e, t))));
        break;
      case 22:
        ((u = e.memoizedState !== null),
          (s = a !== null && a.memoizedState !== null));
        var f = We,
          v = ze,
          S = fl;
        ((We = f || u),
          (fl = S || u),
          (ze = v || s),
          rt(t, e, l),
          (ze = v),
          (fl = S),
          (We = f),
          ft(e),
          n & 8192 &&
            ((t = e.stateNode),
            (t._visibility = u ? t._visibility & -2 : t._visibility | 1),
            !u ||
              a === null ||
              s ||
              We ||
              ze ||
              ((t = s || ze),
              (l = We),
              (a = ze),
              (We = u || We),
              (ze = t),
              ea(e, 2),
              (We = l),
              (ze = a)),
            (!u && fl) || So(e, u)),
          n & 4 &&
            ((t = e.updateQueue),
            t !== null &&
              ((l = t.retryQueue),
              l !== null && ((t.retryQueue = null), $i(e, l)))));
        break;
      case 19:
        (rt(t, e, l),
          ft(e),
          n & 4 &&
            ((t = e.updateQueue),
            t !== null && ((e.updateQueue = null), $i(e, t))));
        break;
      case 30:
        (n & 512 && (ze || a === null || nt(a, a.return)),
          (n = nf()),
          (u = pu),
          (s = (l & 335544064) === l),
          (f = e.memoizedProps),
          (pu = s && El(f.default, f.update) !== "none"),
          rt(t, e, l),
          ft(e),
          s && a !== null && Ee && (e.flags |= 4),
          (pu = u),
          (Ee = n));
        break;
      case 21:
        break;
      case 7:
        (n & 512 && (ze || a === null || nt(a, a.return)),
          a && a.stateNode !== null && (a.stateNode._fragmentFiber = e));
      default:
        (rt(t, e, l), ft(e));
    }
  }
  function ft(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var l, a = e.return; a !== null;) {
          if (Nm(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var n = e.return; n !== null;) {
          if (so(n)) {
            var u = n.stateNode;
            a === null ? (a = [u]) : a.push(u);
          }
          if (co(n)) break;
          n = n.return;
        }
        var s = a;
        if (l == null) throw Error(r(160));
        switch (l.tag) {
          case 27:
            var f = l.stateNode,
              v = fo(e);
            Xi(e, v, f, s);
            break;
          case 5:
            var S = l.stateNode;
            l.flags & 32 && (Fa(S, ""), (l.flags &= -33));
            var _ = fo(e);
            Xi(e, _, S, s);
            break;
          case 3:
          case 4:
            var D = l.stateNode.containerInfo,
              x = fo(e);
            mo(e, x, D, s);
            break;
          default:
            throw Error(r(161));
        }
      } catch (A) {
        Oe(e, e.return, A);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Lm(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null;) {
        var t = e;
        (Lm(t),
          t.tag === 5 &&
            t.flags & 1024 &&
            ((t = t.stateNode), (wn = !0), t.reset(), (wn = !1)),
          (e = e.sibling));
      }
  }
  function vn(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null;) (Ym(t, e), (t = t.sibling));
    else Cm(t);
  }
  function Ym(e, t) {
    var l = e.alternate;
    if (l === null) ho(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (((bo = dl = !1), zm(), vn(t, e), !dl && !Ji)) {
            if (((e = ol), e !== null))
              for (var a = 0; a < e.length; a += 3) {
                l = e[a];
                var n = e[a + 1];
                (Ah(l, e[a + 2]),
                  (l = l.ownerDocument.documentElement),
                  l !== null &&
                    l.animate(
                      { opacity: [0, 0], pointerEvents: ["none", "none"] },
                      {
                        duration: 0,
                        fill: "forwards",
                        pseudoElement: "::view-transition-group(" + n + ")",
                      },
                    ));
              }
            ((e = t.containerInfo),
              (e =
                e.nodeType === 9
                  ? e.documentElement
                  : e.ownerDocument.documentElement),
              e !== null &&
                e.style.viewTransitionName === "" &&
                ((e.style.viewTransitionName = "none"),
                e.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(root)",
                  },
                ),
                e.animate(
                  { width: [0, 0], height: [0, 0] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition",
                  },
                )),
              (bo = !0));
          }
          ol = null;
          break;
        case 5:
          vn(t, e);
          break;
        case 4:
          ((a = dl), (dl = !1), vn(t, e), dl && (Ji = !0), (dl = a));
          break;
        case 22:
          e.memoizedState === null &&
            (l.memoizedState !== null ? ho(e, !1) : vn(t, e));
          break;
        case 30:
          ((a = dl), (n = zm()), (dl = !1), vn(t, e), dl && (e.flags |= 4));
          var u = e.memoizedProps,
            s = e.stateNode;
          ((t = Nl(u, s)), (s = Nl(l.memoizedProps, s)));
          var f = El(u.default, u.update);
          (f === "none"
            ? (t = !1)
            : ((u = l.memoizedState),
              (l.memoizedState = null),
              (l = e.child),
              (vt = 0),
              (t = xo(e, l, t, s, f, u, !0)),
              vt !== (u === null ? 0 : u.length) && (e.flags |= 32)),
            (e.flags & 4) !== 0 && t
              ? (jn(e, e.memoizedProps.onUpdate), (ol = n))
              : n !== null && (n.push.apply(n, ol), (ol = n)),
            (dl = (e.flags & 32) !== 0 ? !0 : a));
          break;
        default:
          vn(t, e);
      }
  }
  function ml(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null;) (wm(e, t.alternate, t), (t = t.sibling));
  }
  function ea(e, t) {
    for (e = e.child; e !== null;) {
      var l = e,
        a = t;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          (Pl(4, l, l.return), ea(l, a));
          break;
        case 1:
          nt(l, l.return);
          var n = l.stateNode;
          (typeof n.componentWillUnmount == "function" && Sm(l, l.return, n),
            ea(l, a));
          break;
        case 27:
          (a & 2) !== 0 && Lh(l.stateNode, l.type, l.memoizedProps);
        case 5:
          (nt(l, l.return), (l.tag !== 5 && l.tag !== 27) || xu(l), ea(l, a));
          break;
        case 6:
          xu(l);
          break;
        case 26:
          (nt(l, l.return),
            (n = l.stateNode),
            l.memoizedState !== null ||
              n === null ||
              ze ||
              n.parentNode.removeChild(n),
            ea(l, a));
          break;
        case 22:
          l.memoizedState === null && ea(l, a);
          break;
        case 30:
          (nt(l, l.return), ea(l, a));
          break;
        case 7:
          nt(l, l.return);
        default:
          ea(l, a);
      }
      e = e.sibling;
    }
  }
  function Wt(e, t, l) {
    for (
      l = (t.subtreeFlags & 8772) !== 0 ? l : l & -2, t = t.child;
      t !== null;
    ) {
      var a = t.alternate,
        n = e,
        u = t,
        s = u.flags,
        f = (l & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          (Wt(n, u, l), yu(4, u));
          break;
        case 1:
          if (
            (Wt(n, u, l),
            (a = u),
            (n = a.stateNode),
            typeof n.componentDidMount == "function")
          )
            try {
              n.componentDidMount();
            } catch (_) {
              Oe(a, a.return, _);
            }
          if (((a = u), (n = a.updateQueue), n !== null)) {
            var v = a.stateNode;
            try {
              var S = n.shared.hiddenCallbacks;
              if (S !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < S.length; n++)
                  sd(S[n], v);
            } catch (_) {
              Oe(a, a.return, _);
            }
          }
          (f && s & 64 && bm(u), sl(u, u.return));
          break;
        case 27:
          (l & 2) !== 0 && Em(u);
        case 5:
          ((u.tag !== 5 && u.tag !== 27) || jm(u),
            Wt(n, u, l),
            f && a === null && s & 4 && oo(u),
            sl(u, u.return));
          break;
        case 6:
          jm(u);
          break;
        case 26:
          ((v = u.stateNode),
            u.memoizedState !== null ||
              v === null ||
              We ||
              ir(Ou(v.ownerDocument), u.type, v),
            Wt(n, u, l),
            f && a === null && s & 4 && oo(u),
            sl(u, u.return));
          break;
        case 12:
          Wt(n, u, l);
          break;
        case 31:
          (Wt(n, u, l), f && s & 4 && Hm(n, u));
          break;
        case 13:
          (Wt(n, u, l), f && s & 4 && qm(n, u));
          break;
        case 22:
          (u.memoizedState === null && Wt(n, u, l), sl(u, u.return));
          break;
        case 30:
          (Wt(n, u, l), sl(u, u.return));
          break;
        case 7:
          sl(u, u.return);
        default:
          Wt(n, u, l);
      }
      t = t.sibling;
    }
  }
  function No(e, t) {
    var l = null;
    (e !== null &&
      e.memoizedState !== null &&
      e.memoizedState.cachePool !== null &&
      (l = e.memoizedState.cachePool.pool),
      (e = null),
      t.memoizedState !== null &&
        t.memoizedState.cachePool !== null &&
        (e = t.memoizedState.cachePool.pool),
      e !== l && (e != null && e.refCount++, l != null && nu(l)));
  }
  function Eo(e, t) {
    ((e = null),
      t.alternate !== null && (e = t.alternate.memoizedState.cache),
      (t = t.memoizedState.cache),
      t !== e && (t.refCount++, e != null && nu(e)));
  }
  function Qt(e, t, l, a) {
    var n = (l & 335544064) === l;
    if (t.subtreeFlags & (n ? 10262 : 10256))
      for (t = t.child; t !== null;) (Gm(e, t, l, a), (t = t.sibling));
    else n && _m(t);
  }
  function Gm(e, t, l, a) {
    var n = (l & 335544064) === l;
    n &&
      t.alternate === null &&
      t.return !== null &&
      t.return.alternate !== null &&
      ki(t);
    var u = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        (Qt(e, t, l, a), u & 2048 && yu(9, t));
        break;
      case 1:
        Qt(e, t, l, a);
        break;
      case 3:
        (Qt(e, t, l, a),
          n &&
            bo &&
            ((e = e.containerInfo),
            (e =
              e.nodeType === 9
                ? e.body
                : e.nodeName === "HTML"
                  ? e.ownerDocument.body
                  : e),
            e.style.viewTransitionName === "root" &&
              (e.style.viewTransitionName = ""),
            (e = e.ownerDocument.documentElement),
            e !== null &&
              e.style.viewTransitionName === "none" &&
              (e.style.viewTransitionName = "")),
          u & 2048 &&
            ((u = null),
            t.alternate !== null && (u = t.alternate.memoizedState.cache),
            (t = t.memoizedState.cache),
            t !== u && (t.refCount++, u != null && nu(u))));
        break;
      case 12:
        if (u & 2048) {
          (Qt(e, t, l, a), (u = t.stateNode));
          try {
            var s = t.memoizedProps,
              f = s.id,
              v = s.onPostCommit;
            typeof v == "function" &&
              v(
                f,
                t.alternate === null ? "mount" : "update",
                u.passiveEffectDuration,
                -0,
              );
          } catch (S) {
            Oe(t, t.return, S);
          }
        } else Qt(e, t, l, a);
        break;
      case 31:
        Qt(e, t, l, a);
        break;
      case 13:
        Qt(e, t, l, a);
        break;
      case 23:
        break;
      case 22:
        ((s = t.stateNode),
          (f = t.alternate),
          t.memoizedState !== null
            ? (n && f !== null && f.memoizedState === null && ki(f),
              s._visibility & 2 ? Qt(e, t, l, a) : bu(e, t))
            : (n && f !== null && f.memoizedState !== null && ki(t),
              s._visibility & 2
                ? Qt(e, t, l, a)
                : ((s._visibility |= 2),
                  gn(e, t, l, a, (t.subtreeFlags & 10256) !== 0 || !1))),
          u & 2048 && No(f, t));
        break;
      case 24:
        (Qt(e, t, l, a), u & 2048 && Eo(t.alternate, t));
        break;
      case 30:
        (n &&
          ((u = t.alternate), u !== null && (rl(u.child, !0), rl(t.child, !0))),
          Qt(e, t, l, a));
        break;
      default:
        Qt(e, t, l, a);
    }
  }
  function gn(e, t, l, a, n) {
    for (
      n = n && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child;
      t !== null;
    ) {
      var u = e,
        s = t,
        f = l,
        v = a,
        S = s.flags;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          (gn(u, s, f, v, n), yu(8, s));
          break;
        case 23:
          break;
        case 22:
          var _ = s.stateNode;
          (s.memoizedState !== null
            ? _._visibility & 2
              ? gn(u, s, f, v, n)
              : bu(u, s)
            : ((_._visibility |= 2), gn(u, s, f, v, n)),
            n && S & 2048 && No(s.alternate, s));
          break;
        case 24:
          (gn(u, s, f, v, n), n && S & 2048 && Eo(s.alternate, s));
          break;
        default:
          gn(u, s, f, v, n);
      }
      t = t.sibling;
    }
  }
  function bu(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null;) {
        var l = e,
          a = t,
          n = a.flags;
        switch (a.tag) {
          case 22:
            (bu(l, a), n & 2048 && No(a.alternate, a));
            break;
          case 24:
            (bu(l, a), n & 2048 && Eo(a.alternate, a));
            break;
          default:
            bu(l, a);
        }
        t = t.sibling;
      }
  }
  var wa = 8192;
  function Da(e, t, l) {
    if (e.subtreeFlags & wa)
      for (e = e.child; e !== null;) (Vm(e, t, l), (e = e.sibling));
  }
  function Vm(e, t, l) {
    switch (e.tag) {
      case 26:
        (Da(e, t, l),
          e.flags & wa &&
            (e.memoizedState !== null
              ? $g(l, $t, e.memoizedState, e.memoizedProps)
              : ((e = e.stateNode), (t & 335544128) === t && Fh(l, e))));
        break;
      case 5:
        (Da(e, t, l),
          e.flags & wa &&
            ((e = e.stateNode), (t & 335544128) === t && Fh(l, e)));
        break;
      case 3:
      case 4:
        var a = $t;
        (($t = Ou(e.stateNode.containerInfo)), Da(e, t, l), ($t = a));
        break;
      case 22:
        e.memoizedState === null &&
          ((a = e.alternate),
          a !== null && a.memoizedState !== null
            ? ((a = wa), (wa = 16777216), Da(e, t, l), (wa = a))
            : Da(e, t, l));
        break;
      case 30:
        if (
          (e.flags & wa) !== 0 &&
          ((a = e.memoizedProps.name), a != null && a !== "auto")
        ) {
          var n = e.stateNode;
          ((n.paired = null), Ot === null && (Ot = new Map()), Ot.set(a, n));
        }
        Da(e, t, l);
        break;
      default:
        Da(e, t, l);
    }
  }
  function Qm(e) {
    var t = e.alternate;
    if (t !== null && ((e = t.child), e !== null)) {
      t.child = null;
      do ((t = e.sibling), (e.sibling = null), (e = t));
      while (e !== null);
    }
  }
  function Su(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          ((Ie = a), Zm(a, e));
        }
      Qm(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null;) (Xm(e), (e = e.sibling));
  }
  function Xm(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        (Su(e), e.flags & 2048 && Pl(9, e, e.return));
        break;
      case 3:
        Su(e);
        break;
      case 12:
        Su(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null &&
        t._visibility & 2 &&
        (e.return === null || e.return.tag !== 13)
          ? ((t._visibility &= -3), Wi(e))
          : Su(e);
        break;
      default:
        Su(e);
    }
  }
  function Wi(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          ((Ie = a), Zm(a, e));
        }
      Qm(e);
    }
    for (e = e.child; e !== null;) {
      switch (((t = e), t.tag)) {
        case 0:
        case 11:
        case 15:
          (Pl(8, t, t.return), Wi(t));
          break;
        case 22:
          ((l = t.stateNode),
            l._visibility & 2 && ((l._visibility &= -3), Wi(t)));
          break;
        default:
          Wi(t);
      }
      e = e.sibling;
    }
  }
  function Zm(e, t) {
    for (; Ie !== null;) {
      var l = Ie;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          Pl(8, l, t);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var a = l.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          nu(l.memoizedState.cache);
      }
      if (((a = l.child), a !== null)) ((a.return = l), (Ie = a));
      else
        e: for (l = e; Ie !== null;) {
          a = Ie;
          var n = a.sibling,
            u = a.return;
          if ((Rm(a), a === l)) {
            Ie = null;
            break e;
          }
          if (n !== null) {
            ((n.return = u), (Ie = n));
            break e;
          }
          Ie = u;
        }
    }
  }
  var Z1 = {
      getCacheForType: function (e) {
        var t = tt(Xe),
          l = t.data.get(e);
        return (l === void 0 && ((l = e()), t.data.set(e, l)), l);
      },
      cacheSignal: function () {
        return tt(Xe).controller.signal;
      },
    },
    K1 = typeof WeakMap == "function" ? WeakMap : Map,
    Te = 0,
    we = null,
    me = null,
    ge = 0,
    Ae = 0,
    _t = null,
    ta = !1,
    yn = !1,
    To = !1,
    Dl = 0,
    Ge = 0,
    la = 0,
    Ra = 0,
    Ii = 0,
    Ct = 0,
    xn = 0,
    ju = null,
    yt = null,
    zo = !1,
    Pi = 0,
    Km = 0,
    ec = 1 / 0,
    tc = null,
    aa = null,
    Le = 0,
    It = null,
    Ua = null,
    hl = 0,
    Ao = 0,
    Oo = null,
    km = null,
    pn = null,
    bn = null,
    Sn = null,
    Nu = 0,
    lc = null;
  function Mt() {
    return (Te & 2) !== 0 && ge !== 0 ? ge & -ge : k.T !== null ? Bo() : Fr();
  }
  function Jm() {
    if (Ct === 0)
      if ((ge & 536870912) === 0 || fe) {
        var e = $u;
        (($u <<= 1), ($u & 3932160) === 0 && ($u = 262144), (Ct = e));
      } else Ct = 536870912;
    return ((e = lt.current), e !== null && (e.flags |= 32), Ct);
  }
  function jn(e, t) {
    if (t != null) {
      var l = e.stateNode,
        a = l.ref;
      (a === null && (a = l.ref = Oh(Nl(e.memoizedProps, l))),
        bn === null && (bn = []),
        bn.push(t.bind(null, a)));
    }
  }
  function xt(e, t, l) {
    (((e === we && (Ae === 2 || Ae === 9)) || e.cancelPendingCommit !== null) &&
      (Nn(e, 0), na(e, ge, Ct, !1)),
      Xn(e, l),
      ((Te & 2) === 0 || e !== we) &&
        (e === we &&
          ((Te & 2) === 0 && (Ra |= l), Ge === 4 && na(e, ge, Ct, !1)),
        vl(e)));
  }
  function Fm(e, t, l) {
    if ((Te & 6) !== 0) throw Error(r(327));
    var a = (!l && (t & 127) === 0 && (t & e.expiredLanes) === 0) || Qn(e, t),
      n = a ? F1(e, t) : Co(e, t, !0),
      u = a;
    do {
      if (n === 0) {
        yn && !a && na(e, t, 0, !1);
        break;
      } else {
        if (((l = e.current.alternate), u && !k1(l))) {
          ((n = Co(e, t, !1)), (u = !1));
          continue;
        }
        if (n === 2) {
          if (((u = t), e.errorRecoveryDisabledLanes & u)) var s = 0;
          else
            ((s = e.pendingLanes & -536870913),
              (s = s !== 0 ? s : s & 536870912 ? 536870912 : 0));
          if (s !== 0) {
            t = s;
            e: {
              var f = e;
              n = ju;
              var v = f.current.memoizedState.isDehydrated;
              if (
                (v && (Nn(f, s).flags |= 256),
                (s = Co(f, s, !1)),
                s !== 2 && s !== 6)
              ) {
                if (To && !v) {
                  ((f.errorRecoveryDisabledLanes |= u), (Ra |= u), (n = 4));
                  break e;
                }
                ((u = yt),
                  (yt = n),
                  u !== null &&
                    (yt === null ? (yt = u) : yt.push.apply(yt, u)));
              }
              n = s;
            }
            if (((u = !1), n !== 2)) continue;
          }
        }
        if (n === 1) {
          (Nn(e, 0), na(e, t, 0, !0));
          break;
        }
        e: {
          switch (((a = e), (u = n), u)) {
            case 0:
            case 1:
              throw Error(r(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t) break;
            case 6:
              na(a, t, Ct, !ta);
              break e;
            case 2:
              yt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(r(329));
          }
          if ((t & 62914560) === t && ((n = Pi + 300 - jt()), 10 < n)) {
            if ((na(a, t, Ct, !ta), Iu(a, 0, !0) !== 0)) break e;
            ((hl = t),
              (a.timeoutHandle = Fo(
                $m.bind(
                  null,
                  a,
                  l,
                  yt,
                  tc,
                  zo,
                  t,
                  Ct,
                  Ra,
                  xn,
                  ta,
                  u,
                  "Throttled",
                  -0,
                  0,
                ),
                n,
              )));
            break e;
          }
          $m(a, l, yt, tc, zo, t, Ct, Ra, xn, ta, u, null, -0, 0);
        }
      }
      break;
    } while (!0);
    vl(e);
  }
  function $m(e, t, l, a, n, u, s, f, v, S, _, D, x, A) {
    e.timeoutHandle = -1;
    var G = t.subtreeFlags,
      K = (u & 335544064) === u;
    if (
      ((D = null),
      (K || G & 8192 || (G & 16785408) === 16785408) &&
        ((D = {
          stylesheets: null,
          count: 0,
          imgCount: 0,
          imgBytes: 0,
          suspenseyImages: [],
          waitingForImages: !0,
          waitingForViewTransition: !1,
          unsuspend: ul,
        }),
        (Ot = null),
        Vm(t, u, D),
        K &&
          ((G = D),
          (K = e.containerInfo),
          (K = (K.nodeType === 9 ? K : K.ownerDocument).__reactViewTransition),
          K != null &&
            (G.count++,
            (G.waitingForViewTransition = !0),
            (G = Mu.bind(G)),
            K.finished.then(G, G))),
        (G =
          (u & 62914560) === u
            ? Pi - jt()
            : (u & 4194048) === u
              ? Km - jt()
              : 0),
        (G = Wg(D, G)),
        G !== null))
    ) {
      ((hl = u),
        (e.cancelPendingCommit = G(
          nh.bind(null, e, t, u, l, a, n, s, f, v, S, _, D, null, x, A),
        )),
        na(e, u, s, !S));
      return;
    }
    nh(e, t, u, l, a, n, s, f, v, S, _, D);
  }
  function k1(e) {
    for (var t = e; ;) {
      var l = t.tag;
      if (
        (l === 0 || l === 11 || l === 15) &&
        t.flags & 16384 &&
        ((l = t.updateQueue), l !== null && ((l = l.stores), l !== null))
      )
        for (var a = 0; a < l.length; a++) {
          var n = l[a],
            u = n.getSnapshot;
          n = n.value;
          try {
            if (!zt(u(), n)) return !1;
          } catch {
            return !1;
          }
        }
      if (((l = t.child), t.subtreeFlags & 16384 && l !== null))
        ((l.return = t), (t = l));
      else {
        if (t === e) break;
        for (; t.sibling === null;) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
    }
    return !0;
  }
  function na(e, t, l, a) {
    ((t = Xr(e, t)),
      (t &= ~Ii),
      (t &= ~Ra),
      (e.suspendedLanes |= t),
      (e.pingedLanes &= ~t),
      a && (e.warmLanes |= t),
      (a = e.expirationTimes));
    for (var n = t; 0 < n;) {
      var u = 31 - Et(n),
        s = 1 << u;
      ((a[u] = -1), (n &= ~s));
    }
    l !== 0 && Kr(e, l, t);
  }
  function ac() {
    return (Te & 6) === 0 ? (Eu(0), !1) : !0;
  }
  function _o() {
    if (me !== null) {
      if (Ae === 0) var e = me.return;
      else ((e = me), (Al = ja = null), Hs(e), (on = null), (cu = 0), (e = me));
      for (; e !== null;) (pm(e.alternate, e), (e = e.return));
      me = null;
    }
  }
  function Nn(e, t) {
    var l = e.timeoutHandle;
    return (
      l !== -1 && ((e.timeoutHandle = -1), yg(l)),
      (l = e.cancelPendingCommit),
      l !== null && ((e.cancelPendingCommit = null), l()),
      (hl = 0),
      _o(),
      (we = e),
      (me = l = Tl(e.current, null)),
      (ge = t),
      (Ae = 0),
      (_t = null),
      (ta = !1),
      (yn = Qn(e, t)),
      (To = !1),
      (xn = Ct = Ii = Ra = la = Ge = 0),
      (yt = ju = null),
      (zo = !1),
      (Dl = Xr(e, t)),
      fi(),
      l
    );
  }
  function Wm(e, t) {
    ((se = null),
      (k.H = Hi),
      t === sn || t === ji
        ? ((t = nd()), (Ae = 3))
        : t === Ns
          ? ((t = nd()), (Ae = 4))
          : (Ae =
              t === Ws
                ? 8
                : t !== null &&
                    typeof t == "object" &&
                    typeof t.then == "function"
                  ? 6
                  : 1),
      (_t = t),
      me === null && ((Ge = 1), qi(e, Lt(t, e.current))));
  }
  function Im() {
    var e = lt.current;
    return e === null
      ? !0
      : (ge & 4194048) === ge
        ? ct === null
        : (ge & 62914560) === ge || (ge & 536870912) !== 0
          ? e === ct
          : !1;
  }
  function Pm() {
    var e = k.H;
    return ((k.H = Hi), e === null ? Hi : e);
  }
  function eh() {
    var e = k.A;
    return ((k.A = Z1), e);
  }
  function nc() {
    ((Ge = 4),
      ta || ((ge & 4194048) !== ge && lt.current !== null) || (yn = !0),
      ((la & 134217727) === 0 && (Ra & 134217727) === 0) ||
        we === null ||
        na(we, ge, Ct, !1));
  }
  function Co(e, t, l) {
    var a = Te;
    Te |= 2;
    var n = Pm(),
      u = eh();
    ((we !== e || ge !== t) && ((tc = null), Nn(e, t)), (t = !1));
    var s = Ge;
    e: do
      try {
        if (Ae !== 0 && me !== null) {
          var f = me,
            v = _t;
          switch (Ae) {
            case 8:
              (_o(), (s = 6));
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              lt.current === null && (t = !0);
              var S = Ae;
              if (((Ae = 0), (_t = null), En(e, f, v, S), l && yn)) {
                s = 0;
                break e;
              }
              break;
            default:
              ((S = Ae), (Ae = 0), (_t = null), En(e, f, v, S));
          }
        }
        (J1(), (s = Ge));
        break;
      } catch (_) {
        Wm(e, _);
      }
    while (!0);
    return (
      t && e.shellSuspendCounter++,
      (Al = ja = null),
      (Te = a),
      (k.H = n),
      (k.A = u),
      me === null && ((we = null), (ge = 0), fi()),
      s
    );
  }
  function J1() {
    for (; me !== null;) th(me);
  }
  function F1(e, t) {
    var l = Te;
    Te |= 2;
    var a = Pm(),
      n = eh();
    we !== e || ge !== t
      ? ((tc = null), (ec = jt() + 500), Nn(e, t))
      : (yn = Qn(e, t));
    e: do
      try {
        if (Ae !== 0 && me !== null) {
          t = me;
          var u = _t;
          t: switch (Ae) {
            case 1:
              ((Ae = 0), (_t = null), En(e, t, u, 1));
              break;
            case 2:
            case 9:
              if (ld(u)) {
                ((Ae = 0), (_t = null), lh(t));
                break;
              }
              ((t = function () {
                ((Ae !== 2 && Ae !== 9) || we !== e || (Ae = 7), vl(e));
              }),
                u.then(t, t));
              break e;
            case 3:
              Ae = 7;
              break e;
            case 4:
              Ae = 5;
              break e;
            case 7:
              ld(u)
                ? ((Ae = 0), (_t = null), lh(t))
                : ((Ae = 0), (_t = null), En(e, t, u, 7));
              break;
            case 5:
              var s = null;
              switch (me.tag) {
                case 26:
                  s = me.memoizedState;
                case 5:
                case 27:
                  var f = me;
                  if (s ? kh(s) : f.stateNode.complete) {
                    ((Ae = 0), (_t = null));
                    var v = f.sibling;
                    if (v !== null) me = v;
                    else {
                      var S = f.return;
                      S !== null ? ((me = S), uc(S)) : (me = null);
                    }
                    break t;
                  }
              }
              ((Ae = 0), (_t = null), En(e, t, u, 5));
              break;
            case 6:
              ((Ae = 0), (_t = null), En(e, t, u, 6));
              break;
            case 8:
              (_o(), (Ge = 6));
              break e;
            default:
              throw Error(r(462));
          }
        }
        $1();
        break;
      } catch (_) {
        Wm(e, _);
      }
    while (!0);
    return (
      (Al = ja = null),
      (k.H = a),
      (k.A = n),
      (Te = l),
      me !== null ? 0 : ((we = null), (ge = 0), fi(), Ge)
    );
  }
  function $1() {
    for (; me !== null && !mv();) th(me);
  }
  function th(e) {
    var t = ym(e.alternate, e, Dl);
    ((e.memoizedProps = e.pendingProps), t === null ? uc(e) : (me = t));
  }
  function lh(e) {
    var t = e,
      l = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = rm(l, t, t.pendingProps, t.type, void 0, ge);
        break;
      case 11:
        t = rm(l, t, t.pendingProps, t.type.render, t.ref, ge);
        break;
      case 5:
        Hs(t);
        var a = t;
        a === $e &&
          (fe
            ? (yi(a), a.tag === 5 && a.stateNode != null && (Re = a.stateNode))
            : (yi(a), (fe = !0)));
      default:
        (pm(l, t), (t = me = Zf(t, Dl)), (t = ym(l, t, Dl)));
    }
    ((e.memoizedProps = e.pendingProps), t === null ? uc(e) : (me = t));
  }
  function En(e, t, l, a) {
    ((Al = ja = null), Hs(t), (on = null), (cu = 0));
    var n = t.return;
    try {
      if (q1(e, n, t, l, ge)) {
        ((Ge = 1), qi(e, Lt(l, e.current)), (me = null));
        return;
      }
    } catch (u) {
      if (n !== null) throw ((me = n), u);
      ((Ge = 1), qi(e, Lt(l, e.current)), (me = null));
      return;
    }
    t.flags & 32768
      ? (fe || a === 1
          ? (e = !0)
          : yn || (ge & 536870912) !== 0
            ? (e = !1)
            : ((ta = e = !0),
              (a === 2 || a === 9 || a === 3 || a === 6) &&
                ((a = lt.current),
                a !== null && a.tag === 13 && (a.flags |= 16384))),
        ah(t, e))
      : uc(t);
  }
  function uc(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        ah(t, ta);
        return;
      }
      e = t.return;
      var l = G1(t.alternate, t, Dl);
      if (l !== null) {
        me = l;
        return;
      }
      if (((t = t.sibling), t !== null)) {
        me = t;
        return;
      }
      me = t = e;
    } while (t !== null);
    Ge === 0 && (Ge = 5);
  }
  function ah(e, t) {
    do {
      var l = V1(e.alternate, e);
      if (l !== null) {
        ((l.flags &= 32767), (me = l));
        return;
      }
      if (
        ((l = e.return),
        l !== null &&
          ((l.flags |= 32768), (l.subtreeFlags = 0), (l.deletions = null)),
        !t && ((e = e.sibling), e !== null))
      ) {
        me = e;
        return;
      }
      me = e = l;
    } while (e !== null);
    ((Ge = 6), (me = null));
  }
  function nh(e, t, l, a, n, u, s, f, v, S, _, D) {
    e.cancelPendingCommit = null;
    do ic();
    while (Le !== 0);
    if ((Te & 6) !== 0) throw Error(r(327));
    if (t !== null) {
      if (t === e.current) throw Error(r(177));
      (e === we && ((me = we = null), (ge = 0)),
        (Ua = t),
        (It = e),
        (hl = l),
        (Oo = n),
        (km = a),
        W1(e, t, l, s, f, v, D));
    }
  }
  function W1(e, t, l, a, n, u, s) {
    var f = t.lanes | t.childLanes;
    if (
      ((Ao = f),
      (f |= rs),
      Nv(e, l, f, a, n, u),
      (bn = null),
      (l & 335544064) === l
        ? ((Sn = T1(e)), (a = 10262))
        : ((Sn = null), (a = 10256)),
      (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0
        ? ((e.callbackNode = null),
          (e.callbackPriority = 0),
          ag(Ju, function () {
            return (Ro(), null);
          }))
        : ((e.callbackNode = null), (e.callbackPriority = 0)),
      (Zi = !1),
      (a = (t.flags & 13878) !== 0),
      (t.subtreeFlags & 13878) !== 0 || a)
    ) {
      ((a = k.T), (k.T = null), (n = ee.p), (ee.p = 2), (u = Te), (Te |= 4));
      try {
        Q1(e, t, l);
      } finally {
        ((Te = u), (ee.p = n), (k.T = a));
      }
    }
    ((Le = 1),
      Zi
        ? (pn = Ng(s, e.containerInfo, Sn, Mo, wo, P1, Do, Ro, I1))
        : (Mo(), wo(), Do()));
  }
  function I1(e) {
    if (Le !== 0) {
      var t = It.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function P1() {
    Le === 3 && ((Le = 0), Ym(Ua, It), (Le = 4));
  }
  function Mo() {
    if (Le === 1) {
      Le = 0;
      var e = It,
        t = Ua,
        l = hl,
        a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        ((a = k.T), (k.T = null));
        var n = ee.p;
        ee.p = 2;
        var u = Te;
        Te |= 4;
        try {
          ((pu = Ji = !1), Bm(t, e, l), (l = Ko));
          var s = Uf(e.containerInfo),
            f = l.focusedElem,
            v = l.selectionRange;
          if (
            s !== f &&
            f &&
            f.ownerDocument &&
            Rf(f.ownerDocument.documentElement, f)
          ) {
            if (v !== null && us(f)) {
              var S = v.start,
                _ = v.end;
              if ((_ === void 0 && (_ = S), "selectionStart" in f))
                ((f.selectionStart = S),
                  (f.selectionEnd = Math.min(_, f.value.length)));
              else {
                var D = f.ownerDocument || document,
                  x = (D && D.defaultView) || window;
                if (x.getSelection) {
                  var A = x.getSelection(),
                    G = f.textContent.length,
                    K = Math.min(v.start, G),
                    oe = v.end === void 0 ? K : Math.min(v.end, G);
                  !A.extend && K > oe && ((s = oe), (oe = K), (K = s));
                  var b = Df(f, K),
                    g = Df(f, oe);
                  if (
                    b &&
                    g &&
                    (A.rangeCount !== 1 ||
                      A.anchorNode !== b.node ||
                      A.anchorOffset !== b.offset ||
                      A.focusNode !== g.node ||
                      A.focusOffset !== g.offset)
                  ) {
                    var T = D.createRange();
                    (T.setStart(b.node, b.offset),
                      A.removeAllRanges(),
                      K > oe
                        ? (A.addRange(T), A.extend(g.node, g.offset))
                        : (T.setEnd(g.node, g.offset), A.addRange(T)));
                  }
                }
              }
            }
            for (D = [], A = f; (A = A.parentNode);)
              A.nodeType === 1 &&
                D.push({ element: A, left: A.scrollLeft, top: A.scrollTop });
            for (
              typeof f.focus == "function" && f.focus(), f = 0;
              f < D.length;
              f++
            ) {
              var w = D[f];
              ((w.element.scrollLeft = w.left), (w.element.scrollTop = w.top));
            }
          }
          ((wn = !!Zo), (Ko = Zo = null));
        } finally {
          ((Te = u), (ee.p = n), (k.T = a));
        }
      }
      ((e.current = t), (Le = 2));
    }
  }
  function wo() {
    if (Le === 2) {
      Le = 0;
      var e = It,
        t = Ua,
        l = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || l) {
        ((l = k.T), (k.T = null));
        var a = ee.p;
        ee.p = 2;
        var n = Te;
        Te |= 4;
        try {
          wm(e, t.alternate, t);
        } finally {
          ((Te = n), (ee.p = a), (k.T = l));
        }
      }
      Le = 3;
    }
  }
  function Do() {
    if (Le === 4 || Le === 3) {
      Le = 0;
      var e = pn;
      ((pn = null), hv());
      var t = It,
        l = Ua,
        a = hl,
        n = km,
        u = (a & 335544064) === a ? 10262 : 10256;
      if (
        ((l.subtreeFlags & u) !== 0 || (l.flags & u) !== 0
          ? (Le = 5)
          : ((Le = 0), (Ua = It = null), uh(t, t.pendingLanes)),
        (u = t.pendingLanes),
        u === 0 && (aa = null),
        Gc(a),
        (l = l.stateNode),
        Nt && typeof Nt.onCommitFiberRoot == "function")
      )
        try {
          Nt.onCommitFiberRoot(Vn, l, void 0, (l.current.flags & 128) === 128);
        } catch {}
      if (n !== null) {
        ((l = k.T), (u = ee.p), (ee.p = 2), (k.T = null));
        try {
          for (var s = t.onRecoverableError, f = 0; f < n.length; f++) {
            var v = n[f];
            s(v.value, { componentStack: v.stack });
          }
        } finally {
          ((k.T = l), (ee.p = u));
        }
      }
      if (
        ((n = bn),
        (s = Sn),
        (Sn = null),
        n !== null && ((bn = null), s === null && (s = []), e !== null))
      )
        for (v = 0; v < n.length; v++)
          ((l = (0, n[v])(s)), l !== void 0 && e.finished.finally(l));
      ((hl & 3) !== 0 && ic(),
        vl(t),
        (u = t.pendingLanes),
        (a & 261930) !== 0 && (u & 42) !== 0
          ? t === lc
            ? Nu++
            : ((Nu = 0), (lc = t))
          : ((Nu = 0), (lc = null)),
        Eu(0));
    }
  }
  function uh(e, t) {
    (e.pooledCacheLanes &= t) === 0 &&
      ((t = e.pooledCache), t != null && ((e.pooledCache = null), nu(t)));
  }
  function ic() {
    return (
      pn !== null && (pn.skipTransition(), (pn = null)),
      Mo(),
      wo(),
      Do(),
      Ro()
    );
  }
  function Ro() {
    if (Le !== 5) return !1;
    var e = It,
      t = Ao;
    Ao = 0;
    var l = Gc(hl),
      a = k.T,
      n = ee.p;
    try {
      ((ee.p = 32 > l ? 32 : l), (k.T = null), (l = Oo), (Oo = null));
      var u = It,
        s = hl;
      if (((Le = 0), (Ua = It = null), (hl = 0), (Te & 6) !== 0))
        throw Error(r(331));
      var f = Te;
      if (
        ((Te |= 4),
        Xm(u.current),
        Gm(u, u.current, s, l),
        (Te = f),
        Eu(0, !1),
        Nt && typeof Nt.onPostCommitFiberRoot == "function")
      )
        try {
          Nt.onPostCommitFiberRoot(Vn, u);
        } catch {}
      return !0;
    } finally {
      ((ee.p = n), (k.T = a), uh(e, t));
    }
  }
  function ih(e, t, l) {
    ((t = Lt(l, t)),
      (t = $s(e.stateNode, t, 2)),
      (e = Fl(e, t, 2)),
      e !== null && (Xn(e, 2), vl(e)));
  }
  function Oe(e, t, l) {
    if (e.tag === 3) ih(e, e, l);
    else
      for (; t !== null;) {
        if (t.tag === 3) {
          ih(t, e, l);
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (
            typeof t.type.getDerivedStateFromError == "function" ||
            (typeof a.componentDidCatch == "function" &&
              (aa === null || !aa.has(a)))
          ) {
            ((e = Lt(l, e)),
              (l = lm(2)),
              (a = Fl(t, l, 2)),
              a !== null && (am(l, a, t, e), Xn(a, 2), vl(a)));
            break;
          }
        }
        t = t.return;
      }
  }
  function Uo(e, t, l) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new K1();
      var n = new Set();
      a.set(t, n);
    } else ((n = a.get(t)), n === void 0 && ((n = new Set()), a.set(t, n)));
    n.has(l) ||
      ((To = !0), n.add(l), (e = eg.bind(null, e, t, l)), t.then(e, e));
  }
  function eg(e, t, l) {
    var a = e.pingCache;
    (a !== null && a.delete(t),
      (e.pingedLanes |= e.suspendedLanes & l),
      (e.warmLanes &= ~l),
      we === e &&
        (ge & l) === l &&
        ((Ge === 4 ||
          (Ge === 3 && (ge & 62914560) === ge && 300 > jt() - Pi)) &&
        (Te & 2) === 0
          ? Nn(e, 0)
          : (Ii |= l),
        xn === ge && (xn = 0)),
      vl(e));
  }
  function ch(e, t) {
    (t === 0 && (t = Zr()), (e = pa(e, t)), e !== null && (Xn(e, t), vl(e)));
  }
  function tg(e) {
    var t = e.memoizedState,
      l = 0;
    (t !== null && (l = t.retryLane), ch(e, l));
  }
  function lg(e, t) {
    var l = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var a = e.stateNode,
          n = e.memoizedState;
        n !== null && (l = n.retryLane);
        break;
      case 19:
        a = e.stateNode;
        break;
      case 22:
        a = e.stateNode._retryCache;
        break;
      default:
        throw Error(r(314));
    }
    (a !== null && a.delete(t), ch(e, l));
  }
  function ag(e, t) {
    return qc(e, t);
  }
  var Tn = null,
    zn = null,
    Ho = !1,
    cc = !1,
    qo = !1,
    ua = 0;
  function vl(e) {
    (e !== zn &&
      e.next === null &&
      (zn === null ? (Tn = zn = e) : (zn = zn.next = e)),
      (cc = !0),
      Ho || ((Ho = !0), ug()));
  }
  function Eu(e, t) {
    if (!qo && cc) {
      qo = !0;
      do
        for (var l = !1, a = Tn; a !== null;) {
          if (e !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var u = 0;
            else {
              var s = a.suspendedLanes,
                f = a.pingedLanes;
              ((u = (1 << (31 - Et(42 | e) + 1)) - 1),
                (u &= n & ~(s & ~f)),
                (u = u & 201326741 ? (u & 201326741) | 1 : u ? u | 2 : 0));
            }
            u !== 0 && ((l = !0), fh(a, u));
          } else
            ((u = ge),
              (u = Iu(
                a,
                a === we ? u : 0,
                a.cancelPendingCommit !== null || a.timeoutHandle !== -1,
              )),
              (u & 3) === 0 || Qn(a, u) || ((l = !0), fh(a, u)));
          a = a.next;
        }
      while (l);
      qo = !1;
    }
  }
  function ng() {
    sh();
  }
  function sh() {
    cc = Ho = !1;
    var e = 0;
    ua !== 0 && gg() && (e = ua);
    for (var t = jt(), l = null, a = Tn; a !== null;) {
      var n = a.next,
        u = oh(a, t);
      (u === 0
        ? ((a.next = null),
          l === null ? (Tn = n) : (l.next = n),
          n === null && (zn = l))
        : ((l = a), (e !== 0 || (u & 3) !== 0) && (cc = !0)),
        (a = n));
    }
    ((Le !== 0 && Le !== 5) || Eu(e), ua !== 0 && (ua = 0));
  }
  function oh(e, t) {
    for (
      var l = e.suspendedLanes,
        a = e.pingedLanes,
        n = e.expirationTimes,
        u = e.pendingLanes & -62914561;
      0 < u;
    ) {
      var s = 31 - Et(u),
        f = 1 << s,
        v = n[s];
      (v === -1
        ? ((f & l) === 0 || (f & a) !== 0) && (n[s] = jv(f, t))
        : v <= t && (e.expiredLanes |= f),
        (u &= ~f));
    }
    if (
      ((t = we),
      (l = ge),
      (l = Iu(
        e,
        e === t ? l : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
      )),
      (a = e.callbackNode),
      l === 0 ||
        (e === t && (Ae === 2 || Ae === 9)) ||
        e.cancelPendingCommit !== null)
    )
      return (
        a !== null && a !== null && Bc(a),
        (e.callbackNode = null),
        (e.callbackPriority = 0)
      );
    if ((l & 3) === 0 || Qn(e, l)) {
      if (((t = l & -l), t === e.callbackPriority)) return t;
      switch ((a !== null && Bc(a), Gc(l))) {
        case 2:
        case 8:
          l = Vr;
          break;
        case 32:
          l = Ju;
          break;
        case 268435456:
          l = Qr;
          break;
        default:
          l = Ju;
      }
      return (
        (a = rh.bind(null, e)),
        (l = qc(l, a)),
        (e.callbackPriority = t),
        (e.callbackNode = l),
        t
      );
    }
    return (
      a !== null && a !== null && Bc(a),
      (e.callbackPriority = 2),
      (e.callbackNode = null),
      2
    );
  }
  function rh(e, t) {
    if (Le !== 0 && Le !== 5)
      return ((e.callbackNode = null), (e.callbackPriority = 0), null);
    var l = e.callbackNode;
    if (ic() && e.callbackNode !== l) return null;
    var a = ge;
    return (
      (a = Iu(
        e,
        e === we ? a : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
      )),
      a === 0
        ? null
        : (Fm(e, a, t),
          oh(e, jt()),
          e.callbackNode != null && e.callbackNode === l
            ? rh.bind(null, e)
            : null)
    );
  }
  function fh(e, t) {
    if (ic()) return null;
    Fm(e, t, !0);
  }
  function ug() {
    xg(function () {
      (Te & 6) !== 0 ? qc(Gr, ng) : sh();
    });
  }
  function Bo() {
    if (ua === 0) {
      var e = Ta;
      (e === 0 && ((e = Fu), (Fu <<= 1), (Fu & 261888) === 0 && (Fu = 256)),
        (ua = e));
    }
    return ua;
  }
  function dh(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean"
      ? null
      : typeof e == "function"
        ? e
        : ai(e);
  }
  function ig(e, t, l, a, n) {
    if (t === "submit" && l && l.stateNode === n) {
      var u = dh((n[mt] || null).action),
        s = a.submitter;
      s &&
        ((t = (t = s[mt] || null)
          ? dh(t.formAction)
          : s.getAttribute("formAction")),
        t !== null && ((u = t), (s = null)));
      var f = new ci("action", "action", null, a, n);
      e.push({
        event: f,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (a.defaultPrevented) {
                if (ua !== 0) {
                  var v = new FormData(n, s);
                  Zs(
                    l,
                    { pending: !0, data: v, method: n.method, action: u },
                    null,
                    v,
                  );
                }
              } else
                typeof u == "function" &&
                  (f.preventDefault(),
                  (v = new FormData(n, s)),
                  Zs(
                    l,
                    { pending: !0, data: v, method: n.method, action: u },
                    u,
                    v,
                  ));
            },
            currentTarget: n,
          },
        ],
      });
    }
  }
  for (var Lo = 0; Lo < os.length; Lo++) {
    var Yo = os[Lo],
      cg = Yo.toLowerCase(),
      sg = Yo[0].toUpperCase() + Yo.slice(1);
    Jt(cg, "on" + sg);
  }
  (Jt(Bf, "onAnimationEnd"),
    Jt(Lf, "onAnimationIteration"),
    Jt(Yf, "onAnimationStart"),
    Jt("dblclick", "onDoubleClick"),
    Jt("focusin", "onFocus"),
    Jt("focusout", "onBlur"),
    Jt(y1, "onTransitionRun"),
    Jt(x1, "onTransitionStart"),
    Jt(p1, "onTransitionCancel"),
    Jt(Gf, "onTransitionEnd"),
    ka("onMouseEnter", ["mouseout", "mouseover"]),
    ka("onMouseLeave", ["mouseout", "mouseover"]),
    ka("onPointerEnter", ["pointerout", "pointerover"]),
    ka("onPointerLeave", ["pointerout", "pointerover"]),
    ga(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    ),
    ga(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    ),
    ga("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    ga(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    ),
    ga(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    ),
    ga(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    ));
  var Tu =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    og = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle"
        .split(" ")
        .concat(Tu),
    );
  function mh(e, t) {
    t = (t & 4) !== 0;
    for (var l = 0; l < e.length; l++) {
      var a = e[l],
        n = a.event;
      a = a.listeners;
      e: {
        var u = void 0;
        if (t)
          for (var s = a.length - 1; 0 <= s; s--) {
            var f = a[s],
              v = f.instance,
              S = f.currentTarget;
            if (((f = f.listener), v !== u && n.isPropagationStopped()))
              break e;
            ((u = f), (n.currentTarget = S));
            try {
              u(n);
            } catch (_) {
              ri(_);
            }
            ((n.currentTarget = null), (u = v));
          }
        else
          for (s = 0; s < a.length; s++) {
            if (
              ((f = a[s]),
              (v = f.instance),
              (S = f.currentTarget),
              (f = f.listener),
              v !== u && n.isPropagationStopped())
            )
              break e;
            ((u = f), (n.currentTarget = S));
            try {
              u(n);
            } catch (_) {
              ri(_);
            }
            ((n.currentTarget = null), (u = v));
          }
      }
    }
  }
  function he(e, t) {
    var l = t[Wr];
    l === void 0 && (l = t[Wr] = new Set());
    var a = e + "__bubble";
    l.has(a) || (hh(t, e, 2, !1), l.add(a));
  }
  function Go(e, t, l) {
    var a = 0;
    (t && (a |= 4), hh(l, e, a, t));
  }
  var sc = "_reactListening" + Math.random().toString(36).slice(2);
  function Vo(e) {
    if (!e[sc]) {
      ((e[sc] = !0),
        ef.forEach(function (l) {
          l !== "selectionchange" && (og.has(l) || Go(l, !1, e), Go(l, !0, e));
        }));
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[sc] || ((t[sc] = !0), Go("selectionchange", !1, t));
    }
  }
  function hh(e, t, l, a) {
    switch (a0(t)) {
      case 2:
        var n = ty;
        break;
      case 8:
        n = ly;
        break;
      default:
        n = sr;
    }
    ((l = n.bind(null, t, l, e)),
      (n = void 0),
      !Fc ||
        (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
        (n = !0),
      a
        ? n !== void 0
          ? e.addEventListener(t, l, { capture: !0, passive: n })
          : e.addEventListener(t, l, !0)
        : n !== void 0
          ? e.addEventListener(t, l, { passive: n })
          : e.addEventListener(t, l, !1));
  }
  function Qo(e, t, l, a, n) {
    var u = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      e: for (;;) {
        if (a === null) return;
        var s = a.tag;
        if (s === 3 || s === 4) {
          var f = a.stateNode.containerInfo;
          if (f === n) break;
          if (s === 4)
            for (s = a.return; s !== null;) {
              var v = s.tag;
              if ((v === 3 || v === 4) && s.stateNode.containerInfo === n)
                return;
              s = s.return;
            }
          for (; f !== null;) {
            if (((s = va(f)), s === null)) return;
            if (((v = s.tag), v === 5 || v === 6 || v === 26 || v === 27)) {
              a = u = s;
              continue e;
            }
            f = f.parentNode;
          }
        }
        a = a.return;
      }
    hf(function () {
      var S = u,
        _ = kc(l),
        D = [];
      e: {
        var x = Vf.get(e);
        if (x !== void 0) {
          var A = ci,
            G = e;
          switch (e) {
            case "keypress":
              if (ui(l) === 0) break e;
            case "keydown":
            case "keyup":
              A = kv;
              break;
            case "focusin":
              ((G = "focus"), (A = Pc));
              break;
            case "focusout":
              ((G = "blur"), (A = Pc));
              break;
            case "beforeblur":
            case "afterblur":
              A = Pc;
              break;
            case "click":
              if (l.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              A = yf;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              A = Uv;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              A = Iv;
              break;
            case Bf:
            case Lf:
            case Yf:
              A = Bv;
              break;
            case Gf:
              A = e1;
              break;
            case "scroll":
            case "scrollend":
              A = Dv;
              break;
            case "wheel":
              A = l1;
              break;
            case "copy":
            case "cut":
            case "paste":
              A = Yv;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              A = pf;
              break;
            case "submit":
              A = $v;
              break;
            case "toggle":
            case "beforetoggle":
              A = n1;
          }
          var K = (t & 4) !== 0,
            oe = !K && (e === "scroll" || e === "scrollend"),
            b = K ? (x !== null ? x + "Capture" : null) : x;
          K = [];
          for (var g = S, T; g !== null;) {
            var w = g;
            if (
              ((T = w.stateNode),
              (w = w.tag),
              (w !== 5 && w !== 26 && w !== 27) ||
                T === null ||
                b === null ||
                ((w = kn(g, b)), w != null && K.push(zu(g, w, T))),
              oe)
            )
              break;
            g = g.return;
          }
          0 < K.length &&
            ((x = new A(x, G, null, l, _)), D.push({ event: x, listeners: K }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (
            ((A = e === "mouseover" || e === "pointerover"),
            (x = e === "mouseout" || e === "pointerout"),
            A &&
              l !== Kc &&
              (G = l.relatedTarget || l.fromElement) &&
              (va(G) || G[Xa]))
          )
            break e;
          (x || A) &&
            ((G =
              _.window === _
                ? _
                : (A = _.ownerDocument)
                  ? A.defaultView || A.parentWindow
                  : window),
            x
              ? ((A = l.relatedTarget || l.toElement),
                (x = S),
                (A = A ? va(A) : null),
                A !== null &&
                  ((oe = E(A)),
                  (K = A.tag),
                  A !== oe || (K !== 5 && K !== 27 && K !== 6)) &&
                  (A = null))
              : ((x = null), (A = S)),
            x !== A &&
              ((K = yf),
              (w = "onMouseLeave"),
              (b = "onMouseEnter"),
              (g = "mouse"),
              (e === "pointerout" || e === "pointerover") &&
                ((K = pf),
                (w = "onPointerLeave"),
                (b = "onPointerEnter"),
                (g = "pointer")),
              (oe = x == null ? G : Kn(x)),
              (T = A == null ? G : Kn(A)),
              (G = new K(w, g + "leave", x, l, _)),
              (G.target = oe),
              (G.relatedTarget = T),
              (w = null),
              va(_) === S &&
                ((K = new K(b, g + "enter", A, l, _)),
                (K.target = T),
                (K.relatedTarget = oe),
                (w = K)),
              (oe = w),
              (K = x && A ? ue(x, A, rg) : null),
              x !== null && vh(D, G, x, K, !1),
              A !== null && oe !== null && vh(D, oe, A, K, !0)));
        }
        e: {
          if (
            ((x = S ? Kn(S) : window),
            (A = x.nodeName && x.nodeName.toLowerCase()),
            A === "select" || (A === "input" && x.type === "file"))
          )
            var X = Af;
          else if (Tf(x))
            if (Of) X = h1;
            else {
              X = d1;
              var ye = f1;
            }
          else
            ((A = x.nodeName),
              !A ||
              A.toLowerCase() !== "input" ||
              (x.type !== "checkbox" && x.type !== "radio")
                ? S && Zc(S.elementType) && (X = Af)
                : (X = m1));
          if (X && (X = X(e, S))) {
            zf(D, X, l, _);
            break e;
          }
          ye && ye(e, x, S);
        }
        switch (((ye = S ? Kn(S) : window), e)) {
          case "focusin":
            (Tf(ye) || ye.contentEditable === "true") &&
              ((Pa = ye), (is = S), (tu = null));
            break;
          case "focusout":
            tu = is = Pa = null;
            break;
          case "mousedown":
            cs = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((cs = !1), Hf(D, l, _));
            break;
          case "selectionchange":
            if (g1) break;
          case "keydown":
          case "keyup":
            Hf(D, l, _);
        }
        var I;
        if (ts)
          e: {
            switch (e) {
              case "compositionstart":
                var P = "onCompositionStart";
                break e;
              case "compositionend":
                P = "onCompositionEnd";
                break e;
              case "compositionupdate":
                P = "onCompositionUpdate";
                break e;
            }
            P = void 0;
          }
        else
          Ia
            ? Nf(e, l) && (P = "onCompositionEnd")
            : e === "keydown" &&
              l.keyCode === 229 &&
              (P = "onCompositionStart");
        (P &&
          (bf &&
            l.locale !== "ko" &&
            (Ia || P !== "onCompositionStart"
              ? P === "onCompositionEnd" && Ia && (I = vf())
              : ((Yl = _),
                ($c = "value" in Yl ? Yl.value : Yl.textContent),
                (Ia = !0))),
          (ye = oc(S, P)),
          0 < ye.length &&
            ((P = new xf(P, e, null, l, _)),
            D.push({ event: P, listeners: ye }),
            I ? (P.data = I) : ((I = Ef(l)), I !== null && (P.data = I)))),
          (I = i1 ? c1(e, l) : s1(e, l)) &&
            ((P = oc(S, "onBeforeInput")),
            0 < P.length &&
              ((ye = new xf("onBeforeInput", "beforeinput", null, l, _)),
              D.push({ event: ye, listeners: P }),
              (ye.data = I))),
          ig(D, e, S, l, _));
      }
      mh(D, t);
    });
  }
  function zu(e, t, l) {
    return { instance: e, listener: t, currentTarget: l };
  }
  function oc(e, t) {
    for (var l = t + "Capture", a = []; e !== null;) {
      var n = e,
        u = n.stateNode;
      if (
        ((n = n.tag),
        (n !== 5 && n !== 26 && n !== 27) ||
          u === null ||
          ((n = kn(e, l)),
          n != null && a.unshift(zu(e, n, u)),
          (n = kn(e, t)),
          n != null && a.push(zu(e, n, u))),
        e.tag === 3)
      )
        return a;
      e = e.return;
    }
    return [];
  }
  function rg(e) {
    if (e === null) return null;
    do e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function vh(e, t, l, a, n) {
    for (var u = t._reactName, s = []; l !== null && l !== a;) {
      var f = l,
        v = f.alternate,
        S = f.stateNode;
      if (((f = f.tag), v !== null && v === a)) break;
      ((f !== 5 && f !== 26 && f !== 27) ||
        S === null ||
        ((v = S),
        n
          ? ((S = kn(l, u)), S != null && s.unshift(zu(l, S, v)))
          : n || ((S = kn(l, u)), S != null && s.push(zu(l, S, v)))),
        (l = l.return));
    }
    s.length !== 0 && e.push({ event: t, listeners: s });
  }
  var fg = /\r\n?/g,
    dg = /\u0000|\uFFFD/g;
  function gh(e) {
    return (typeof e == "string" ? e : "" + e)
      .replace(
        fg,
        `
`,
      )
      .replace(dg, "");
  }
  function yh(e, t) {
    return ((t = gh(t)), gh(e) === t);
  }
  function _e(e, t, l, a, n, u) {
    switch (l) {
      case "children":
        if (typeof a == "string")
          t === "body" || (t === "textarea" && a === "") || Fa(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && Fa(e, "" + a);
        else return;
        break;
      case "className":
        li(e, "class", a);
        break;
      case "tabIndex":
        li(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        li(e, l, a);
        break;
      case "style":
        df(e, a, u);
        return;
      case "data":
        if (t !== "object") {
          li(e, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || l !== "href")) {
          e.removeAttribute(l);
          break;
        }
        if (
          a == null ||
          typeof a == "function" ||
          typeof a == "symbol" ||
          typeof a == "boolean"
        ) {
          e.removeAttribute(l);
          break;
        }
        ((a = ai(a)), e.setAttribute(l, a));
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          e.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
          );
          break;
        } else
          typeof u == "function" &&
            (l === "formAction"
              ? (t !== "input" && _e(e, t, "name", n.name, n, null),
                _e(e, t, "formEncType", n.formEncType, n, null),
                _e(e, t, "formMethod", n.formMethod, n, null),
                _e(e, t, "formTarget", n.formTarget, n, null))
              : (_e(e, t, "encType", n.encType, n, null),
                _e(e, t, "method", n.method, n, null),
                _e(e, t, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(l);
          break;
        }
        ((a = ai(a)), e.setAttribute(l, a));
        break;
      case "onClick":
        a != null && (e.onclick = ul);
        return;
      case "onScroll":
        a != null && he("scroll", e);
        return;
      case "onScrollEnd":
        a != null && he("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a)) throw Error(r(61));
          if (((l = a.__html), l != null)) {
            if (n.children != null) throw Error(r(60));
            u?.__html !== l && (e.innerHTML = l);
          }
        }
        break;
      case "multiple":
        e.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        e.muted = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (
          a == null ||
          typeof a == "function" ||
          typeof a == "boolean" ||
          typeof a == "symbol"
        ) {
          e.removeAttribute("xlink:href");
          break;
        }
        ((l = ai(a)),
          e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", l));
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol"
          ? e.setAttribute(l, a)
          : e.removeAttribute(l);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        a && typeof a != "function" && typeof a != "symbol"
          ? e.setAttribute(l, "")
          : e.removeAttribute(l);
        break;
      case "capture":
      case "download":
        a === !0
          ? e.setAttribute(l, "")
          : a !== !1 &&
              a != null &&
              typeof a != "function" &&
              typeof a != "symbol"
            ? e.setAttribute(l, a)
            : e.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null &&
        typeof a != "function" &&
        typeof a != "symbol" &&
        !isNaN(a) &&
        1 <= a
          ? e.setAttribute(l, a)
          : e.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a)
          ? e.removeAttribute(l)
          : e.setAttribute(l, a);
        break;
      case "popover":
        (he("beforetoggle", e), he("toggle", e), ti(e, "popover", a));
        break;
      case "xlinkActuate":
        Sl(e, "http://www.w3.org/1999/xlink", "xlink:actuate", a);
        break;
      case "xlinkArcrole":
        Sl(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", a);
        break;
      case "xlinkRole":
        Sl(e, "http://www.w3.org/1999/xlink", "xlink:role", a);
        break;
      case "xlinkShow":
        Sl(e, "http://www.w3.org/1999/xlink", "xlink:show", a);
        break;
      case "xlinkTitle":
        Sl(e, "http://www.w3.org/1999/xlink", "xlink:title", a);
        break;
      case "xlinkType":
        Sl(e, "http://www.w3.org/1999/xlink", "xlink:type", a);
        break;
      case "xmlBase":
        Sl(e, "http://www.w3.org/XML/1998/namespace", "xml:base", a);
        break;
      case "xmlLang":
        Sl(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", a);
        break;
      case "xmlSpace":
        Sl(e, "http://www.w3.org/XML/1998/namespace", "xml:space", a);
        break;
      case "is":
        ti(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (
          !(2 < l.length) ||
          (l[0] !== "o" && l[0] !== "O") ||
          (l[1] !== "n" && l[1] !== "N")
        )
          ((l = Mv.get(l) || l), ti(e, l, a));
        else return;
    }
    Ee = !0;
  }
  function Xo(e, t, l, a, n, u) {
    switch (l) {
      case "style":
        df(e, a, u);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a)) throw Error(r(61));
          if (((l = a.__html), l != null)) {
            if (n.children != null) throw Error(r(60));
            u?.__html !== l && (e.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Fa(e, a);
        else if (typeof a == "number" || typeof a == "bigint") Fa(e, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && he("scroll", e);
        return;
      case "onScrollEnd":
        a != null && he("scrollend", e);
        return;
      case "onClick":
        a != null && (e.onclick = ul);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!tf.hasOwnProperty(l))
          e: {
            if (
              l[0] === "o" &&
              l[1] === "n" &&
              ((n = l.endsWith("Capture")),
              (u = l.slice(2, n ? l.length - 7 : void 0)),
              (t = e[mt] || null),
              (t = t != null ? t[l] : null),
              typeof t == "function" && e.removeEventListener(u, t, n),
              typeof a == "function")
            ) {
              (typeof t != "function" &&
                t !== null &&
                (l in e
                  ? (e[l] = null)
                  : e.hasAttribute(l) && e.removeAttribute(l)),
                e.addEventListener(u, a, n));
              break e;
            }
            ((Ee = !0),
              l in e
                ? (e[l] = a)
                : a === !0
                  ? e.setAttribute(l, "")
                  : ti(e, l, a));
          }
        return;
    }
    Ee = !0;
  }
  function ut(e, t, l) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        (he("error", e), he("load", e));
        var a = !1,
          n = !1,
          u;
        for (u in l)
          if (l.hasOwnProperty(u)) {
            var s = l[u];
            if (s != null)
              switch (u) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(r(137, t));
                default:
                  _e(e, t, u, s, l, null);
              }
          }
        (n && _e(e, t, "srcSet", l.srcSet, l, null),
          a && _e(e, t, "src", l.src, l, null));
        return;
      case "input":
        he("invalid", e);
        var f = (u = s = n = null),
          v = null,
          S = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var _ = l[a];
            if (_ != null)
              switch (a) {
                case "name":
                  n = _;
                  break;
                case "type":
                  s = _;
                  break;
                case "checked":
                  v = _;
                  break;
                case "defaultChecked":
                  S = _;
                  break;
                case "value":
                  u = _;
                  break;
                case "defaultValue":
                  f = _;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (_ != null) throw Error(r(137, t));
                  break;
                default:
                  _e(e, t, a, _, l, null);
              }
          }
        sf(e, u, f, v, S, s, n, !1);
        return;
      case "select":
        (he("invalid", e), (a = s = u = null));
        for (n in l)
          if (l.hasOwnProperty(n) && ((f = l[n]), f != null))
            switch (n) {
              case "value":
                u = f;
                break;
              case "defaultValue":
                s = f;
                break;
              case "multiple":
                a = f;
              default:
                _e(e, t, n, f, l, null);
            }
        ((t = u),
          (l = s),
          (e.multiple = !!a),
          t != null ? Ja(e, !!a, t, !1) : l != null && Ja(e, !!a, l, !0));
        return;
      case "textarea":
        (he("invalid", e), (u = n = a = null));
        for (s in l)
          if (l.hasOwnProperty(s) && ((f = l[s]), f != null))
            switch (s) {
              case "value":
                a = f;
                break;
              case "defaultValue":
                n = f;
                break;
              case "children":
                u = f;
                break;
              case "dangerouslySetInnerHTML":
                if (f != null) throw Error(r(91));
                break;
              default:
                _e(e, t, s, f, l, null);
            }
        rf(e, a, n, u);
        return;
      case "option":
        for (v in l)
          l.hasOwnProperty(v) &&
            ((a = l[v]), a != null) &&
            (v === "selected"
              ? (e.selected =
                  a && typeof a != "function" && typeof a != "symbol")
              : _e(e, t, v, a, l, null));
        return;
      case "dialog":
        (he("beforetoggle", e),
          he("toggle", e),
          he("cancel", e),
          he("close", e));
        break;
      case "iframe":
      case "object":
        he("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Tu.length; a++) he(Tu[a], e);
        break;
      case "image":
        (he("error", e), he("load", e));
        break;
      case "details":
        he("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        (he("error", e), he("load", e));
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (S in l)
          if (l.hasOwnProperty(S) && ((a = l[S]), a != null))
            switch (S) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, t));
              default:
                _e(e, t, S, a, l, null);
            }
        return;
      default:
        if (Zc(t)) {
          for (_ in l)
            l.hasOwnProperty(_) &&
              ((a = l[_]), a !== void 0 && Xo(e, t, _, a, l, void 0));
          return;
        }
    }
    for (f in l)
      l.hasOwnProperty(f) && ((a = l[f]), a != null && _e(e, t, f, a, l, null));
  }
  var mg = {};
  function hg(e, t, l, a) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var n = null,
          u = null,
          s = null,
          f = null,
          v = null,
          S = null,
          _ = null;
        for (A in l) {
          var D = l[A];
          if (l.hasOwnProperty(A) && D != null)
            switch (A) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                v = D;
              default:
                a.hasOwnProperty(A) || _e(e, t, A, null, a, D);
            }
        }
        for (var x in a) {
          var A = a[x];
          if (((D = l[x]), a.hasOwnProperty(x) && (A != null || D != null)))
            switch (x) {
              case "type":
                (A !== D && (Ee = !0), (u = A));
                break;
              case "name":
                (A !== D && (Ee = !0), (n = A));
                break;
              case "checked":
                (A !== D && (Ee = !0), (S = A));
                break;
              case "defaultChecked":
                (A !== D && (Ee = !0), (_ = A));
                break;
              case "value":
                (A !== D && (Ee = !0), (s = A));
                break;
              case "defaultValue":
                (A !== D && (Ee = !0), (f = A));
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (A != null) throw Error(r(137, t));
                break;
              default:
                A !== D && _e(e, t, x, A, a, D);
            }
        }
        Qc(e, s, f, v, S, _, u, n);
        return;
      case "select":
        A = s = f = x = null;
        for (u in l)
          if (((v = l[u]), l.hasOwnProperty(u) && v != null))
            switch (u) {
              case "value":
                break;
              case "multiple":
                A = v;
              default:
                a.hasOwnProperty(u) || _e(e, t, u, null, a, v);
            }
        for (n in a)
          if (
            ((u = a[n]),
            (v = l[n]),
            a.hasOwnProperty(n) && (u != null || v != null))
          )
            switch (n) {
              case "value":
                (u !== v && (Ee = !0), (x = u));
                break;
              case "defaultValue":
                (u !== v && (Ee = !0), (f = u));
                break;
              case "multiple":
                (u !== v && (Ee = !0), (s = u));
              default:
                u !== v && _e(e, t, n, u, a, v);
            }
        ((t = f),
          (l = s),
          (a = A),
          x != null
            ? Ja(e, !!l, x, !1)
            : !!a != !!l &&
              (t != null ? Ja(e, !!l, t, !0) : Ja(e, !!l, l ? [] : "", !1)));
        return;
      case "textarea":
        A = x = null;
        for (f in l)
          if (
            ((n = l[f]),
            l.hasOwnProperty(f) && n != null && !a.hasOwnProperty(f))
          )
            switch (f) {
              case "value":
                break;
              case "children":
                break;
              default:
                _e(e, t, f, null, a, n);
            }
        for (s in a)
          if (
            ((n = a[s]),
            (u = l[s]),
            a.hasOwnProperty(s) && (n != null || u != null))
          )
            switch (s) {
              case "value":
                (n !== u && (Ee = !0), (x = n));
                break;
              case "defaultValue":
                (n !== u && (Ee = !0), (A = n));
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(r(91));
                break;
              default:
                n !== u && _e(e, t, s, n, a, u);
            }
        of(e, x, A);
        return;
      case "option":
        for (var G in l)
          ((x = l[G]),
            l.hasOwnProperty(G) &&
              x != null &&
              !a.hasOwnProperty(G) &&
              (G === "selected" ? (e.selected = !1) : _e(e, t, G, null, a, x)));
        for (v in a)
          ((x = a[v]),
            (A = l[v]),
            a.hasOwnProperty(v) &&
              x !== A &&
              (x != null || A != null) &&
              (v === "selected"
                ? (x !== A && (Ee = !0),
                  (e.selected =
                    x && typeof x != "function" && typeof x != "symbol"))
                : _e(e, t, v, x, a, A)));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var K in l)
          ((x = l[K]),
            l.hasOwnProperty(K) &&
              x != null &&
              !a.hasOwnProperty(K) &&
              _e(e, t, K, null, a, x));
        for (S in a)
          if (
            ((x = a[S]),
            (A = l[S]),
            a.hasOwnProperty(S) && x !== A && (x != null || A != null))
          )
            switch (S) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (x != null) throw Error(r(137, t));
                break;
              default:
                _e(e, t, S, x, a, A);
            }
        return;
      default:
        if (Zc(t)) {
          for (var oe in l)
            ((x = l[oe]),
              l.hasOwnProperty(oe) &&
                x !== void 0 &&
                !a.hasOwnProperty(oe) &&
                Xo(e, t, oe, void 0, a, x));
          for (_ in a)
            ((x = a[_]),
              (A = l[_]),
              !a.hasOwnProperty(_) ||
                x === A ||
                (x === void 0 && A === void 0) ||
                Xo(e, t, _, x, a, A));
          return;
        }
    }
    for (var b in l)
      ((x = l[b]),
        l.hasOwnProperty(b) &&
          x != null &&
          !a.hasOwnProperty(b) &&
          _e(e, t, b, null, a, x));
    for (D in a)
      ((x = a[D]),
        (A = l[D]),
        !a.hasOwnProperty(D) ||
          x === A ||
          (x == null && A == null) ||
          _e(e, t, D, x, a, A));
  }
  function xh(e) {
    switch (e) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function vg() {
    if (typeof performance.getEntriesByType == "function") {
      for (
        var e = 0, t = 0, l = performance.getEntriesByType("resource"), a = 0;
        a < l.length;
        a++
      ) {
        var n = l[a],
          u = n.transferSize,
          s = n.initiatorType,
          f = n.duration;
        if (u && f && xh(s)) {
          for (s = 0, f = n.responseEnd, a += 1; a < l.length; a++) {
            var v = l[a],
              S = v.startTime;
            if (S > f) break;
            var _ = v.transferSize,
              D = v.initiatorType;
            _ &&
              xh(D) &&
              ((v = v.responseEnd), (s += _ * (v < f ? 1 : (f - S) / (v - S))));
          }
          if ((--a, (t += (8 * (u + s)) / (n.duration / 1e3)), e++, 10 < e))
            break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection &&
      ((e = navigator.connection.downlink), typeof e == "number")
      ? e
      : 5;
  }
  var Zo = null,
    Ko = null;
  function Au(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function ph(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function bh(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function Sh(e, t, l, a) {
    return (
      (l = Au(l).createElement(e)),
      (l[et] = a),
      (l[mt] = t),
      ut(l, e, t),
      Fe(l),
      l
    );
  }
  function ko(e, t) {
    return (
      e === "textarea" ||
      e === "noscript" ||
      typeof t.children == "string" ||
      typeof t.children == "number" ||
      typeof t.children == "bigint" ||
      (typeof t.dangerouslySetInnerHTML == "object" &&
        t.dangerouslySetInnerHTML !== null &&
        t.dangerouslySetInnerHTML.__html != null)
    );
  }
  var Jo = null;
  function gg() {
    var e = window.event;
    return e && e.type === "popstate"
      ? e === Jo
        ? !1
        : ((Jo = e), !0)
      : ((Jo = null), !1);
  }
  var Fo = typeof setTimeout == "function" ? setTimeout : void 0,
    yg = typeof clearTimeout == "function" ? clearTimeout : void 0,
    jh = typeof Promise == "function" ? Promise : void 0,
    Nh =
      typeof requestAnimationFrame == "function" ? requestAnimationFrame : Fo,
    xg =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof jh < "u"
          ? function (e) {
              return jh.resolve(null).then(e).catch(pg);
            }
          : Fo;
  function pg(e) {
    setTimeout(function () {
      throw e;
    });
  }
  function ia(e) {
    return e === "head";
  }
  function Eh(e, t) {
    var l = t,
      a = 0;
    do {
      var n = l.nextSibling;
      if ((e.removeChild(l), n && n.nodeType === 8))
        if (((l = n.data), l === "/$" || l === "/&")) {
          if (a === 0) {
            (e.removeChild(n), Dn(t));
            return;
          }
          a--;
        } else if (
          l === "$" ||
          l === "$?" ||
          l === "$~" ||
          l === "$!" ||
          l === "&"
        )
          a++;
        else if (l === "html") ar(e.ownerDocument.documentElement);
        else if (l === "head") {
          ((l = e.ownerDocument.head), ar(l));
          for (var u = l.firstChild; u;) {
            var s = u.nextSibling,
              f = u.nodeName;
            (u[Zn] ||
              f === "SCRIPT" ||
              f === "STYLE" ||
              (f === "LINK" && u.rel.toLowerCase() === "stylesheet") ||
              l.removeChild(u),
              (u = s));
          }
        } else l === "body" && ar(e.ownerDocument.body);
      l = n;
    } while (l);
    Dn(t);
  }
  function Th(e, t) {
    var l = e;
    e = 0;
    do {
      var a = l.nextSibling;
      if (
        (l.nodeType === 1
          ? t
            ? ((l._stashedDisplay = l.style.display),
              (l.style.display = "none"))
            : ((l.style.display = l._stashedDisplay || ""),
              l.getAttribute("style") === "" && l.removeAttribute("style"))
          : l.nodeType === 3 &&
            (t
              ? ((l._stashedText = l.nodeValue), (l.nodeValue = ""))
              : (l.nodeValue = l._stashedText || "")),
        a && a.nodeType === 8)
      )
        if (((l = a.data), l === "/$")) {
          if (e === 0) break;
          e--;
        } else (l !== "$" && l !== "$?" && l !== "$~" && l !== "$!") || e++;
      l = a;
    } while (l);
  }
  function zh(e, t, l) {
    if (
      ((t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t),
      (e.style.viewTransitionName = t),
      l != null && (e.style.viewTransitionClass = l),
      (l = getComputedStyle(e)),
      l.display === "inline")
    ) {
      if (((t = e.getClientRects()), t.length === 1)) var a = 1;
      else
        for (var n = (a = 0); n < t.length; n++) {
          var u = t[n];
          0 < u.width && 0 < u.height && a++;
        }
      a === 1 &&
        ((e = e.style),
        (e.display = t.length === 1 ? "inline-block" : "block"),
        (e.marginTop = "-" + l.paddingTop),
        (e.marginBottom = "-" + l.paddingBottom));
    }
  }
  function Ah(e, t) {
    ((e = e.style), (t = t.style));
    var l =
      t != null
        ? t.hasOwnProperty("viewTransitionName")
          ? t.viewTransitionName
          : t.hasOwnProperty("view-transition-name")
            ? t["view-transition-name"]
            : null
        : null;
    ((e.viewTransitionName =
      l == null || typeof l == "boolean" ? "" : ("" + l).trim()),
      (l =
        t != null
          ? t.hasOwnProperty("viewTransitionClass")
            ? t.viewTransitionClass
            : t.hasOwnProperty("view-transition-class")
              ? t["view-transition-class"]
              : null
          : null),
      (e.viewTransitionClass =
        l == null || typeof l == "boolean" ? "" : ("" + l).trim()),
      e.display === "inline-block" &&
        (t == null
          ? (e.display = e.margin = "")
          : ((l = t.display),
            (e.display = l == null || typeof l == "boolean" ? "" : l),
            (l = t.margin),
            l != null
              ? (e.margin = l)
              : ((l = t.hasOwnProperty("marginTop")
                  ? t.marginTop
                  : t["margin-top"]),
                (e.marginTop = l == null || typeof l == "boolean" ? "" : l),
                (t = t.hasOwnProperty("marginBottom")
                  ? t.marginBottom
                  : t["margin-bottom"]),
                (e.marginBottom =
                  t == null || typeof t == "boolean" ? "" : t)))));
  }
  function bg(e, t, l) {
    return (
      (l = l.ownerDocument.defaultView),
      {
        rect: e,
        abs: t.position === "absolute" || t.position === "fixed",
        clip:
          t.clipPath !== "none" ||
          t.overflow !== "visible" ||
          t.filter !== "none" ||
          t.mask !== "none" ||
          t.mask !== "none" ||
          t.borderRadius !== "0px",
        view:
          0 <= e.bottom &&
          0 <= e.right &&
          e.top <= l.innerHeight &&
          e.left <= l.innerWidth,
      }
    );
  }
  function $o(e) {
    var t = e.getBoundingClientRect(),
      l = getComputedStyle(e);
    return bg(t, l, e);
  }
  function Sg(e) {
    return e.documentElement.clientHeight;
  }
  function jg(e) {
    (this.addEventListener("load", e), this.addEventListener("error", e));
  }
  function Ng(e, t, l, a, n, u, s, f, v) {
    var S = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var _ = S.startViewTransition({
        update: function () {
          var x = S.defaultView,
            A = x.navigation && x.navigation.transition,
            G = S.fonts.status;
          a();
          var K = [];
          if (
            (G === "loaded" &&
              (Sg(S), S.fonts.status === "loading" && K.push(S.fonts.ready)),
            (G = K.length),
            e !== null)
          )
            for (var oe = e.suspenseyImages, b = 0, g = 0; g < oe.length; g++) {
              var T = oe[g];
              if (!T.complete) {
                var w = T.getBoundingClientRect();
                if (
                  0 < w.bottom &&
                  0 < w.right &&
                  w.top < x.innerHeight &&
                  w.left < x.innerWidth
                ) {
                  if (((b += Jh(T)), b > dc)) {
                    K.length = G;
                    break;
                  }
                  ((T = new Promise(jg.bind(T))), K.push(T));
                }
              }
            }
          if (0 < K.length)
            return (
              (x = Promise.race([
                Promise.all(K),
                new Promise(function (X) {
                  return setTimeout(X, 500);
                }),
              ]).then(n, n)),
              (A ? Promise.allSettled([A.finished, x]) : x).then(u, u)
            );
          if ((n(), A)) return A.finished.then(u, u);
          u();
        },
        types: l,
      });
      S.__reactViewTransition = _;
      var D = [];
      return (
        _.ready.then(
          function () {
            for (
              var x = S.documentElement.getAnimations({ subtree: !0 }), A = 0;
              A < x.length;
              A++
            ) {
              var G = x[A],
                K = G.effect,
                oe = K.pseudoElement;
              if (oe != null && oe.startsWith("::view-transition")) {
                (D.push(G), (G = K.getKeyframes()));
                for (var b = (oe = void 0), g = !0, T = 0; T < G.length; T++) {
                  var w = G[T],
                    X = w.width;
                  if (oe === void 0) oe = X;
                  else if (oe !== X) {
                    g = !1;
                    break;
                  }
                  if (((X = w.height), b === void 0)) b = X;
                  else if (b !== X) {
                    g = !1;
                    break;
                  }
                  (delete w.width,
                    delete w.height,
                    w.transform === "none" && delete w.transform);
                }
                g &&
                  oe !== void 0 &&
                  b !== void 0 &&
                  (K.setKeyframes(G),
                  (g = getComputedStyle(K.target, K.pseudoElement)),
                  g.width !== oe || g.height !== b) &&
                  ((g = G[0]),
                  (g.width = oe),
                  (g.height = b),
                  (g = G[G.length - 1]),
                  (g.width = oe),
                  (g.height = b),
                  K.setKeyframes(G));
              }
            }
            s();
          },
          function (x) {
            S.__reactViewTransition === _ && (S.__reactViewTransition = null);
            try {
              (typeof x == "object" &&
                x !== null &&
                x.name === "InvalidStateError" &&
                (x.message ===
                  "View transition was skipped because document visibility state is hidden." ||
                  x.message ===
                    "Skipping view transition because document visibility state has become hidden." ||
                  x.message ===
                    "Skipping view transition because viewport size changed." ||
                  x.message ===
                    "Transition was aborted because of invalid state") &&
                (x = null),
                x !== null && v(x));
            } finally {
              (a(), n(), s());
            }
          },
        ),
        _.finished.finally(function () {
          for (var x = 0; x < D.length; x++) D[x].cancel();
          (S.__reactViewTransition === _ && (S.__reactViewTransition = null),
            f());
        }),
        _
      );
    } catch {
      return (a(), n(), s(), null);
    }
  }
  function Ha(e, t) {
    ((this._scope = document.documentElement),
      (this._selector = "::view-transition-" + e + "(" + t + ")"));
  }
  ((Ha.prototype.animate = function (e, t) {
    return (
      (t = typeof t == "number" ? { duration: t } : ie({}, t)),
      (t.pseudoElement = this._selector),
      this._scope.animate(e, t)
    );
  }),
    (Ha.prototype.getAnimations = function () {
      for (
        var e = this._scope,
          t = this._selector,
          l = e.getAnimations({ subtree: !0 }),
          a = [],
          n = 0;
        n < l.length;
        n++
      ) {
        var u = l[n].effect;
        u !== null && u.target === e && u.pseudoElement === t && a.push(l[n]);
      }
      return a;
    }),
    (Ha.prototype.getComputedStyle = function () {
      return getComputedStyle(this._scope, this._selector);
    }));
  function Oh(e) {
    return {
      name: e,
      group: new Ha("group", e),
      imagePair: new Ha("image-pair", e),
      old: new Ha("old", e),
      new: new Ha("new", e),
    };
  }
  function wt(e) {
    ((this._fragmentFiber = e),
      (this._observers = this._eventListeners = null));
  }
  wt.prototype.addEventListener = function (e, t, l) {
    var a = null,
      n = null;
    if (!(
      l != null &&
      typeof l != "boolean" &&
      ((a = l.signal || null), a !== null && a.aborted)
    )) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (Ch(u, e, t, l) === -1) {
        var s = this,
          f = t;
        (l != null &&
          typeof l != "boolean" &&
          l.once === !0 &&
          (f = function (v) {
            (s.removeEventListener(e, t, l),
              typeof t == "function" ? t.call(this, v) : t.handleEvent(v));
          }),
          a !== null &&
            ((n = s.removeEventListener.bind(s, e, t, l)),
            a.addEventListener("abort", n, { once: !0 }),
            (n = a.removeEventListener.bind(a, "abort", n))),
          (a = An(l)),
          u.push({
            type: e,
            listener: t,
            optionsOrUseCapture: l,
            attachedListener: f,
            cleanup: n,
          }),
          m(this._fragmentFiber.child, !1, Eg, e, f, a));
      }
      this._eventListeners = u;
    }
  };
  function Eg(e, t, l, a) {
    return (U(e).addEventListener(t, l, a), !1);
  }
  wt.prototype.removeEventListener = function (e, t, l) {
    var a = this._eventListeners;
    if (a !== null && ((t = Ch(a, e, t, l)), t !== -1)) {
      var n = a[t];
      l = n.attachedListener;
      var u = n.cleanup;
      ((n = An(n.optionsOrUseCapture)),
        m(this._fragmentFiber.child, !1, Tg, e, l, n),
        a.splice(t, 1),
        u !== null && u());
    }
  };
  function Tg(e, t, l, a) {
    return (U(e).removeEventListener(t, l, a), !1);
  }
  function An(e) {
    return e != null &&
      typeof e != "boolean" &&
      (e.once === !0 || e.signal instanceof AbortSignal)
      ? { capture: e.capture, passive: e.passive }
      : e;
  }
  function _h(e) {
    return e == null
      ? "c=0"
      : typeof e == "boolean"
        ? "c=" + (e ? "1" : "0")
        : "c=" + (e.capture ? "1" : "0");
  }
  function Ch(e, t, l, a) {
    if (e.length === 0) return -1;
    a = _h(a);
    for (var n = 0; n < e.length; n++) {
      var u = e[n];
      if (u.type === t && u.listener === l && _h(u.optionsOrUseCapture) === a)
        return n;
    }
    return -1;
  }
  ((wt.prototype.dispatchEvent = function (e) {
    var t = O(this._fragmentFiber);
    if (t === null) return !0;
    t = U(t);
    var l = this._eventListeners;
    if ((l !== null && 0 < l.length) || !e.bubbles) {
      var a =
        t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (l)
        for (var n = 0; n < l.length; n++) {
          var u = l[n];
          a.addEventListener(
            u.type,
            u.attachedListener,
            An(u.optionsOrUseCapture),
          );
        }
      if ((t.appendChild(a), (e = a.dispatchEvent(e)), l))
        for (n = 0; n < l.length; n++)
          ((u = l[n]),
            a.removeEventListener(
              u.type,
              u.attachedListener,
              An(u.optionsOrUseCapture),
            ));
      return (t.removeChild(a), e);
    }
    return t.dispatchEvent(e);
  }),
    (wt.prototype.focus = function (e) {
      m(this._fragmentFiber.child, !0, Mh, e, void 0, void 0);
    }));
  function Mh(e, t) {
    return e.tag === 6 ? !1 : ((e = U(e)), qg(e, t));
  }
  wt.prototype.focusLast = function (e) {
    var t = [];
    m(this._fragmentFiber.child, !0, Wo, t, void 0, void 0);
    for (var l = t.length - 1; 0 <= l && !Mh(t[l], e); l--);
  };
  function Wo(e, t) {
    return (t.push(e), !1);
  }
  wt.prototype.blur = function () {
    var e = O(this._fragmentFiber);
    e !== null &&
      ((e = U(e)),
      (e = Au(e).activeElement),
      e !== null && m(this._fragmentFiber.child, !1, zg, e, void 0, void 0));
  };
  function zg(e, t) {
    return e.tag === 6
      ? !1
      : ((e = U(e)), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  wt.prototype.observeUsing = function (e) {
    (this._observers === null && (this._observers = new Set()),
      this._observers.add(e),
      m(this._fragmentFiber.child, !1, Ag, e, void 0, void 0));
  };
  function Ag(e, t) {
    return (e.tag === 6 || ((e = U(e)), t.observe(e)), !1);
  }
  wt.prototype.unobserveUsing = function (e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      (t.delete(e), m(this._fragmentFiber.child, !1, Og, e, void 0, void 0));
      for (var l = (t = 0); l < Pt.length; l++) {
        var a = Pt[l];
        a.fragmentInstance === this && a.observer === e
          ? e.unobserve(a.instance)
          : (Pt[t++] = a);
      }
      Pt.length = t;
    }
  };
  function Og(e, t) {
    return (e.tag === 6 || ((e = U(e)), t.unobserve(e)), !1);
  }
  var Pt = [],
    Io = !1;
  function _g(e, t, l) {
    (Pt.push({ fragmentInstance: e, observer: t, instance: l }),
      Io ||
        ((Io = !0),
        Bg(function () {
          Io = !1;
          var a = Pt;
          Pt = [];
          for (var n = 0; n < a.length; n++) {
            var u = a[n];
            u.observer.unobserve(u.instance);
          }
        })));
  }
  wt.prototype.getClientRects = function () {
    var e = [];
    return (m(this._fragmentFiber.child, !1, Cg, e, void 0, void 0), e);
  };
  function Cg(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var l = e.ownerDocument.createRange();
      (l.selectNodeContents(e), t.push.apply(t, l.getClientRects()));
    } else ((e = U(e)), t.push.apply(t, e.getClientRects()));
    return !1;
  }
  ((wt.prototype.getRootNode = function (e) {
    var t = O(this._fragmentFiber);
    return t === null ? this : U(t).getRootNode(e);
  }),
    (wt.prototype.compareDocumentPosition = function (e) {
      var t = O(this._fragmentFiber);
      if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      var l = [];
      m(this._fragmentFiber.child, !1, Wo, l, void 0, void 0);
      var a = U(t);
      if (l.length === 0) {
        if (((l = a), B(this._fragmentFiber))) {
          e: {
            for (t = this._fragmentFiber.return; t !== null;) {
              if (t.tag === 4) {
                t = t.stateNode.containerInfo;
                break e;
              }
              if (t.tag === 3 || t.tag === 5 || t.tag === 27) break;
              t = t.return;
            }
            t = null;
          }
          t != null && (l = t);
        }
        t = this._fragmentFiber;
        var n = (a = l.compareDocumentPosition(e));
        return (
          l === e
            ? (n = Node.DOCUMENT_POSITION_CONTAINS)
            : a & Node.DOCUMENT_POSITION_CONTAINED_BY &&
              ((l = R(t)[1]),
              l === null
                ? (n = Node.DOCUMENT_POSITION_PRECEDING)
                : ((e = U(l).compareDocumentPosition(e)),
                  (n =
                    e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING
                      ? Node.DOCUMENT_POSITION_FOLLOWING
                      : Node.DOCUMENT_POSITION_PRECEDING))),
          (n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC)
        );
      }
      ((t = U(l[0])), (n = U(l[l.length - 1])));
      var u = B(this._fragmentFiber) ? t.parentElement : a;
      if (u == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      ((a = u.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY),
        (u =
          u.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY));
      var s = t.compareDocumentPosition(e),
        f = n.compareDocumentPosition(e),
        v =
          s & Node.DOCUMENT_POSITION_CONTAINED_BY ||
          f & Node.DOCUMENT_POSITION_CONTAINED_BY;
      return (
        (f =
          a &&
          u &&
          s & Node.DOCUMENT_POSITION_FOLLOWING &&
          f & Node.DOCUMENT_POSITION_PRECEDING),
        (t =
          (a && t === e) || (u && n === e) || v || f
            ? Node.DOCUMENT_POSITION_CONTAINED_BY
            : (!a && t === e) || (!u && n === e)
              ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
              : s),
        t & Node.DOCUMENT_POSITION_DISCONNECTED ||
        t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC ||
        Mg(t, this._fragmentFiber, l[0], l[l.length - 1], e)
          ? t
          : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
      );
    }));
  function Mg(e, t, l, a, n) {
    var u = va(n);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if ((l = !!u))
        e: {
          for (; u !== null;) {
            if (u.tag === 7 && (u === t || u.alternate === t)) {
              l = !0;
              break e;
            }
            u = u.return;
          }
          l = !1;
        }
      return l;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (u === null)
        return (
          (u = n.ownerDocument),
          n === u || n === u.documentElement || n === u.body
        );
      e: {
        for (u = t, t = O(t); u !== null;) {
          if (!(
            (u.tag !== 5 && u.tag !== 3 && u.tag !== 27) ||
            (u !== t && u.alternate !== t)
          )) {
            u = !0;
            break e;
          }
          u = u.return;
        }
        u = !1;
      }
      return u;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING
      ? ((t = !!u) &&
          !(t = u === l) &&
          ((t = ue(l, u, He)),
          t === null
            ? (t = !1)
            : (m(t, !0, V, u, l), (u = Y), (Y = null), (t = u !== null))),
        t)
      : e & Node.DOCUMENT_POSITION_FOLLOWING
        ? ((t = !!u) &&
            !(t = u === a) &&
            ((t = ue(a, u, He)),
            t === null
              ? (t = !1)
              : (m(t, !0, re, u, a),
                (u = Y),
                (ne = Y = null),
                (t = u !== null))),
          t)
        : !1;
  }
  function wh(e, t) {
    var l = e.ownerDocument.createRange();
    (l.selectNodeContents(e),
      (e = l.getBoundingClientRect()),
      window.scrollTo(
        window.scrollX + e.left,
        t
          ? window.scrollY + e.top
          : window.scrollY + e.bottom - window.innerHeight,
      ));
  }
  wt.prototype.scrollIntoView = function (e) {
    if (typeof e == "object") throw Error(r(566));
    var t = [];
    m(this._fragmentFiber.child, !1, Wo, t, void 0, void 0);
    var l = e !== !1;
    if (t.length === 0) {
      var a = R(this._fragmentFiber);
      if (
        ((a = l ? a[1] || a[0] || O(this._fragmentFiber) : a[0] || a[1]),
        a === null)
      )
        return;
      if (a.tag === 6) {
        ((e = U(a)), wh(e, l));
        return;
      }
      if (((a = U(a)), a.nodeType !== 9)) {
        if (a.nodeType === 11) {
          ((l = "host" in a ? a.host : null),
            l !== null && l.scrollIntoView(e));
          return;
        }
        a.scrollIntoView(e);
      }
    }
    for (a = l ? t.length - 1 : 0; a !== (l ? -1 : t.length);) {
      var n = t[a];
      (n.tag === 6 ? ((n = U(n)), wh(n, l)) : U(n).scrollIntoView(e),
        (a += l ? -1 : 1));
    }
  };
  function wg(e, t) {
    return ((e = U(e)), Dh(e, t), !1);
  }
  function Dh(e, t) {
    (e.reactFragments == null && (e.reactFragments = new Set()),
      e.reactFragments.add(t));
  }
  function Rh(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        e.addEventListener(
          n.type,
          n.attachedListener,
          An(n.optionsOrUseCapture),
        );
      }
    e.nodeType !== 3 &&
      ((l = t._observers),
      l !== null &&
        l.forEach(function (u) {
          for (var s = 0, f = 0; f < Pt.length; f++) {
            var v = Pt[f];
            (v.fragmentInstance !== t ||
              v.observer !== u ||
              v.instance !== e) &&
              (Pt[s++] = v);
          }
          ((Pt.length = s), u.observe(e));
        }),
      Dh(e, t));
  }
  function Dg(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        e.removeEventListener(
          n.type,
          n.attachedListener,
          An(n.optionsOrUseCapture),
        );
      }
    e.nodeType !== 3 &&
      ((l = t._observers),
      l !== null &&
        l.forEach(function (u) {
          typeof u.rootMargin == "string" ? _g(t, u, e) : u.unobserve(e);
        }),
      e.reactFragments != null && e.reactFragments.delete(t));
  }
  function Po(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
      var l = t;
      switch (((t = t.nextSibling), l.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          (Po(l), ei(l));
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (l.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(l);
    }
  }
  function Rg(e, t, l, a) {
    for (; e.nodeType === 1;) {
      var n = l;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
      } else if (a) {
        if (!e[Zn])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (
                ((u = e.getAttribute("rel")),
                u === "stylesheet" && e.hasAttribute("data-precedence"))
              )
                break;
              if (
                u !== n.rel ||
                e.getAttribute("href") !==
                  (n.href == null || n.href === "" ? null : n.href) ||
                e.getAttribute("crossorigin") !==
                  (n.crossOrigin == null ? null : n.crossOrigin) ||
                e.getAttribute("title") !== (n.title == null ? null : n.title)
              )
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (
                ((u = e.getAttribute("src")),
                (u !== (n.src == null ? null : n.src) ||
                  e.getAttribute("type") !== (n.type == null ? null : n.type) ||
                  e.getAttribute("crossorigin") !==
                    (n.crossOrigin == null ? null : n.crossOrigin)) &&
                  u &&
                  e.hasAttribute("async") &&
                  !e.hasAttribute("itemprop"))
              )
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var u = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && e.getAttribute("name") === u) return e;
      } else return e;
      if (((e = Xt(e.nextSibling)), e === null)) break;
    }
    return null;
  }
  function Ug(e, t, l) {
    if (t === "") return null;
    for (; e.nodeType !== 3;)
      if (
        ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") &&
          !l) ||
        ((e = Xt(e.nextSibling)), e === null)
      )
        return null;
    return e;
  }
  function Uh(e, t) {
    for (; e.nodeType !== 8;)
      if (
        ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") &&
          !t) ||
        ((e = Xt(e.nextSibling)), e === null)
      )
        return null;
    return e;
  }
  function er(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function tr(e) {
    return (
      e.data === "$!" ||
      (e.data === "$?" && e.ownerDocument.readyState !== "loading")
    );
  }
  function Hg(e, t) {
    var l = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || l.readyState !== "loading") t();
    else {
      var a = function () {
        (t(), l.removeEventListener("DOMContentLoaded", a));
      };
      (l.addEventListener("DOMContentLoaded", a), (e._reactRetry = a));
    }
  }
  function Xt(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (
          ((t = e.data),
          t === "$" ||
            t === "$!" ||
            t === "$?" ||
            t === "$~" ||
            t === "&" ||
            t === "F!" ||
            t === "F")
        )
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var lr = null;
  function Hh(e) {
    e = e.nextSibling;
    for (var t = 0; e;) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "/$" || l === "/&") {
          if (t === 0) return Xt(e.nextSibling);
          t--;
        } else
          (l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&") ||
            t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function qh(e) {
    e = e.previousSibling;
    for (var t = 0; e;) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
          if (t === 0) return e;
          t--;
        } else (l !== "/$" && l !== "/&") || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function qg(e, t) {
    function l() {
      a = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var a = !1;
    try {
      (e.ownerDocument.addEventListener("focus", l, !0),
        (e.focus || HTMLElement.prototype.focus).call(e, t));
    } finally {
      e.ownerDocument.removeEventListener("focus", l, !0);
    }
    return a;
  }
  function Bg(e) {
    Nh(function () {
      Nh(function (t) {
        return e(t);
      });
    });
  }
  function Bh(e, t, l) {
    switch (((t = Au(l)), e)) {
      case "html":
        if (((e = t.documentElement), !e)) throw Error(r(452));
        return e;
      case "head":
        if (((e = t.head), !e)) throw Error(r(453));
        return e;
      case "body":
        if (((e = t.body), !e)) throw Error(r(454));
        return e;
      default:
        throw Error(r(451));
    }
  }
  function Lh(e, t, l) {
    for (var a in l) {
      var n = l[a];
      l.hasOwnProperty(a) && n != null && _e(e, t, a, null, mg, n);
    }
    (l.dangerouslySetInnerHTML != null && (e.textContent = ""),
      e.onclick === ul && (e.onclick = null),
      ei(e));
  }
  function ar(e) {
    for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
    ei(e);
  }
  var Zt = new Map(),
    Yh = new Set();
  function Ou(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Rl = ee.d;
  ee.d = { f: Lg, r: Yg, D: Gg, C: Vg, L: Qg, m: Xg, X: Kg, S: Zg, M: kg };
  function Lg() {
    var e = Rl.f(),
      t = ac();
    return e || t;
  }
  function Yg(e) {
    var t = Za(e);
    t !== null && t.tag === 5 && t.type === "form" ? Vd(t) : Rl.r(e);
  }
  var On = typeof document > "u" ? null : document;
  function Gh(e, t, l) {
    var a = On;
    if (a && typeof t == "string" && t) {
      var n = qt(t);
      ((n = 'link[rel="' + e + '"][href="' + n + '"]'),
        typeof l == "string" && (n += '[crossorigin="' + l + '"]'),
        Yh.has(n) ||
          (Yh.add(n),
          (e = { rel: e, crossOrigin: l, href: t }),
          a.querySelector(n) === null &&
            ((t = a.createElement("link")),
            ut(t, "link", e),
            Fe(t),
            a.head.appendChild(t))));
    }
  }
  function Gg(e) {
    (Rl.D(e), Gh("dns-prefetch", e, null));
  }
  function Vg(e, t) {
    (Rl.C(e, t), Gh("preconnect", e, t));
  }
  function Qg(e, t, l) {
    Rl.L(e, t, l);
    var a = On;
    if (a && e && t) {
      var n = 'link[rel="preload"][as="' + qt(t) + '"]';
      t === "image" && l && l.imageSrcSet
        ? ((n += '[imagesrcset="' + qt(l.imageSrcSet) + '"]'),
          typeof l.imageSizes == "string" &&
            (n += '[imagesizes="' + qt(l.imageSizes) + '"]'))
        : (n += '[href="' + qt(e) + '"]');
      var u = n;
      switch (t) {
        case "style":
          u = _n(e);
          break;
        case "script":
          u = Cn(e);
      }
      if (!(
        Zt.has(u) ||
        ((e = ie(
          {
            rel: "preload",
            href: t === "image" && l && l.imageSrcSet ? void 0 : e,
            as: t,
          },
          l,
        )),
        Zt.set(u, e),
        a.querySelector(n) !== null ||
          (t === "style" && a.querySelector(_u(u))) ||
          (t === "script" && a.querySelector(Cu(u))))
      )) {
        var s = a.createElement("link");
        (ut(s, "link", e),
          t === "style" &&
            ((s[Pu] = !0),
            (s.onload = s.onerror =
              function () {
                Pr(s);
              })),
          Fe(s),
          a.head.appendChild(s));
      }
    }
  }
  function Xg(e, t) {
    Rl.m(e, t);
    var l = On;
    if (l && e) {
      var a = t && typeof t.as == "string" ? t.as : "script",
        n =
          'link[rel="modulepreload"][as="' + qt(a) + '"][href="' + qt(e) + '"]',
        u = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = Cn(e);
      }
      if (
        !Zt.has(u) &&
        ((e = ie({ rel: "modulepreload", href: e }, t)),
        Zt.set(u, e),
        l.querySelector(n) === null)
      ) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(Cu(u))) return;
        }
        ((a = l.createElement("link")),
          ut(a, "link", e),
          Fe(a),
          l.head.appendChild(a));
      }
    }
  }
  function Zg(e, t, l) {
    Rl.S(e, t, l);
    var a = On;
    if (a && e) {
      var n = Ka(a).hoistableStyles,
        u = _n(e);
      t = t || "default";
      var s = n.get(u);
      if (!s) {
        var f = { loading: 0, preload: null };
        if ((s = a.querySelector(_u(u)))) f.loading = 5;
        else {
          ((e = ie({ rel: "stylesheet", href: e, "data-precedence": t }, l)),
            (l = Zt.get(u)) && nr(e, l));
          var v = (s = a.createElement("link"));
          (Fe(v),
            ut(v, "link", e),
            (v._p = new Promise(function (S, _) {
              ((v.onload = S), (v.onerror = _));
            })),
            v.addEventListener("load", function () {
              f.loading |= 1;
            }),
            v.addEventListener("error", function () {
              f.loading |= 2;
            }),
            (f.loading |= 4),
            rc(s, t, a));
        }
        ((s = { type: "stylesheet", instance: s, count: 1, state: f }),
          n.set(u, s));
      }
    }
  }
  function Kg(e, t) {
    Rl.X(e, t);
    var l = On;
    if (l && e) {
      var a = Ka(l).hoistableScripts,
        n = Cn(e),
        u = a.get(n);
      u ||
        ((u = l.querySelector(Cu(n))),
        u ||
          ((e = ie({ src: e, async: !0 }, t)),
          (t = Zt.get(n)) && ur(e, t),
          (u = l.createElement("script")),
          Fe(u),
          ut(u, "link", e),
          l.head.appendChild(u)),
        (u = { type: "script", instance: u, count: 1, state: null }),
        a.set(n, u));
    }
  }
  function kg(e, t) {
    Rl.M(e, t);
    var l = On;
    if (l && e) {
      var a = Ka(l).hoistableScripts,
        n = Cn(e),
        u = a.get(n);
      u ||
        ((u = l.querySelector(Cu(n))),
        u ||
          ((e = ie({ src: e, async: !0, type: "module" }, t)),
          (t = Zt.get(n)) && ur(e, t),
          (u = l.createElement("script")),
          Fe(u),
          ut(u, "link", e),
          l.head.appendChild(u)),
        (u = { type: "script", instance: u, count: 1, state: null }),
        a.set(n, u));
    }
  }
  function Vh(e, t, l, a) {
    var n = (n = ql.current) ? Ou(n) : null;
    if (!n) throw Error(r(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string"
          ? ((l = _n(l.href)),
            (t = Ka(n).hoistableStyles),
            (a = t.get(l)),
            a ||
              ((a = { type: "style", instance: null, count: 0, state: null }),
              t.set(l, a)),
            a)
          : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (
          l.rel === "stylesheet" &&
          typeof l.href == "string" &&
          typeof l.precedence == "string"
        ) {
          e = _n(l.href);
          var u = Ka(n).hoistableStyles,
            s = u.get(e);
          if (
            (s ||
              ((n = n.ownerDocument || n),
              (s = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: { loading: 0, preload: null },
              }),
              u.set(e, s),
              (u = n.querySelector(_u(e)))
                ? u._p || ((s.instance = u), (s.state.loading = 5))
                : ((u = Zt.get(e)),
                  u ||
                    ((u = {
                      rel: "preload",
                      as: "style",
                      href: l.href,
                      crossOrigin: l.crossOrigin,
                      integrity: l.integrity,
                      media: l.media,
                      hrefLang: l.hrefLang,
                      referrerPolicy: l.referrerPolicy,
                    }),
                    Zt.set(e, u)),
                  Jg(n, e, u, s.state))),
            t && a === null)
          )
            throw Error(r(528, ""));
          return s;
        }
        if (t && a !== null) throw Error(r(529, ""));
        return null;
      case "script":
        return (
          (t = l.async),
          (l = l.src),
          typeof l == "string" &&
          t &&
          typeof t != "function" &&
          typeof t != "symbol"
            ? ((l = Cn(l)),
              (t = Ka(n).hoistableScripts),
              (a = t.get(l)),
              a ||
                ((a = {
                  type: "script",
                  instance: null,
                  count: 0,
                  state: null,
                }),
                t.set(l, a)),
              a)
            : { type: "void", instance: null, count: 0, state: null }
        );
      default:
        throw Error(r(444, e));
    }
  }
  function _n(e) {
    return 'href="' + qt(e) + '"';
  }
  function _u(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function Qh(e) {
    return ie({}, e, { "data-precedence": e.precedence, precedence: null });
  }
  function Jg(e, t, l, a) {
    if ((t = e.querySelector('link[rel="preload"][as="style"][' + t + "]"))) {
      if (t[Pu] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      ((t = e.createElement("link")),
        (t[Pu] = !0),
        (t.onload = t.onerror = Pr.bind(null, t)),
        ut(t, "link", l),
        Fe(t),
        e.head.appendChild(t));
    ((a.preload = t),
      t.addEventListener("load", function () {
        return (a.loading |= 1);
      }),
      t.addEventListener("error", function () {
        return (a.loading |= 2);
      }));
  }
  function Cn(e) {
    return '[src="' + qt(e) + '"]';
  }
  function Cu(e) {
    return "script[async]" + e;
  }
  function Xh(e, t, l) {
    if ((t.count++, t.instance === null))
      switch (t.type) {
        case "style":
          var a = e.querySelector('style[data-href~="' + qt(l.href) + '"]');
          if (a) return ((t.instance = a), Fe(a), a);
          var n = ie({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null,
          });
          return (
            (a = (e.ownerDocument || e).createElement("style")),
            Fe(a),
            ut(a, "style", n),
            rc(a, l.precedence, e),
            (t.instance = a)
          );
        case "stylesheet":
          n = _n(l.href);
          var u = e.querySelector(_u(n));
          if (u) return ((t.state.loading |= 4), (t.instance = u), Fe(u), u);
          ((a = Qh(l)),
            (n = Zt.get(n)) && nr(a, n),
            (u = (e.ownerDocument || e).createElement("link")),
            Fe(u));
          var s = u;
          return (
            (s._p = new Promise(function (f, v) {
              ((s.onload = f), (s.onerror = v));
            })),
            ut(u, "link", a),
            (t.state.loading |= 4),
            rc(u, l.precedence, e),
            (t.instance = u)
          );
        case "script":
          return (
            (u = Cn(l.src)),
            (n = e.querySelector(Cu(u)))
              ? ((t.instance = n), Fe(n), n)
              : ((a = l),
                (n = Zt.get(u)) && ((a = ie({}, l)), ur(a, n)),
                (e = e.ownerDocument || e),
                (n = e.createElement("script")),
                Fe(n),
                ut(n, "link", a),
                e.head.appendChild(n),
                (t.instance = n))
          );
        case "void":
          return null;
        default:
          throw Error(r(443, t.type));
      }
    else
      t.type === "stylesheet" &&
        (t.state.loading & 4) === 0 &&
        ((a = t.instance), (t.state.loading |= 4), rc(a, l.precedence, e));
    return t.instance;
  }
  function rc(e, t, l) {
    for (
      var a = l.querySelectorAll(
          'link[rel="stylesheet"][data-precedence],style[data-precedence]',
        ),
        n = a.length ? a[a.length - 1] : null,
        u = n,
        s = 0;
      s < a.length;
      s++
    ) {
      var f = a[s];
      if (f.dataset.precedence === t) u = f;
      else if (u !== n) break;
    }
    u
      ? u.parentNode.insertBefore(e, u.nextSibling)
      : ((t = l.nodeType === 9 ? l.head : l), t.insertBefore(e, t.firstChild));
  }
  function nr(e, t) {
    (e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
      e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
      e.title == null && (e.title = t.title));
  }
  function ur(e, t) {
    (e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
      e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
      e.integrity == null && (e.integrity = t.integrity));
  }
  var fc = null;
  function Zh(e, t, l) {
    if (fc === null) {
      var a = new Map(),
        n = (fc = new Map());
      n.set(l, a);
    } else ((n = fc), (a = n.get(l)), a || ((a = new Map()), n.set(l, a)));
    if (a.has(e)) return a;
    for (
      a.set(e, null), l = l.getElementsByTagName(e), n = 0;
      n < l.length;
      n++
    ) {
      var u = l[n];
      if (
        !(
          u[Zn] ||
          u[et] ||
          (e === "link" && u.getAttribute("rel") === "stylesheet")
        ) &&
        u.namespaceURI !== "http://www.w3.org/2000/svg"
      ) {
        var s = u.getAttribute(t) || "";
        s = e + s;
        var f = a.get(s);
        f ? f.push(u) : a.set(s, [u]);
      }
    }
    return a;
  }
  function ir(e, t, l) {
    ((e = e.ownerDocument || e),
      e.head.insertBefore(
        l,
        t === "title" ? e.querySelector("head > title") : null,
      ));
  }
  function Fg(e, t, l) {
    if (l === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (
          typeof t.precedence != "string" ||
          typeof t.href != "string" ||
          t.href === ""
        )
          break;
        return !0;
      case "link":
        if (
          typeof t.rel != "string" ||
          typeof t.href != "string" ||
          t.href === "" ||
          t.onLoad ||
          t.onError
        )
          break;
        return t.rel === "stylesheet"
          ? ((e = t.disabled), typeof t.precedence == "string" && e == null)
          : !0;
      case "script":
        if (
          t.async &&
          typeof t.async != "function" &&
          typeof t.async != "symbol" &&
          !t.onLoad &&
          !t.onError &&
          t.src &&
          typeof t.src == "string"
        )
          return !0;
    }
    return !1;
  }
  function Kh(e, t) {
    return (
      e === "img" &&
      t.src != null &&
      t.src !== "" &&
      t.onLoad == null &&
      t.loading !== "lazy"
    );
  }
  function kh(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Jh(e) {
    return (
      (e.width || 100) *
      (e.height || 100) *
      (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) *
      0.25
    );
  }
  function Fh(e, t) {
    typeof t.decode == "function" &&
      (e.imgCount++,
      t.complete || ((e.imgBytes += Jh(t)), e.suspenseyImages.push(t)),
      (e = Ig.bind(e)),
      t.decode().then(e, e));
  }
  function $g(e, t, l, a) {
    if (
      l.type === "stylesheet" &&
      (typeof a.media != "string" || matchMedia(a.media).matches !== !1) &&
      (l.state.loading & 4) === 0
    ) {
      if (l.instance === null) {
        var n = _n(a.href),
          u = t.querySelector(_u(n));
        if (u) {
          ((t = u._p),
            t !== null &&
              typeof t == "object" &&
              typeof t.then == "function" &&
              (e.count++, (e = Mu.bind(e)), t.then(e, e)),
            (l.state.loading |= 4),
            (l.instance = u),
            Fe(u));
          return;
        }
        ((u = t.ownerDocument || t),
          (a = Qh(a)),
          (n = Zt.get(n)) && nr(a, n),
          (u = u.createElement("link")),
          Fe(u));
        var s = u;
        ((s._p = new Promise(function (f, v) {
          ((s.onload = f), (s.onerror = v));
        })),
          ut(u, "link", a),
          (l.instance = u));
      }
      (e.stylesheets === null && (e.stylesheets = new Map()),
        e.stylesheets.set(l, t),
        (t = l.state.preload) &&
          (l.state.loading & 3) === 0 &&
          (e.count++,
          (l = Mu.bind(e)),
          t.addEventListener("load", l),
          t.addEventListener("error", l)));
    }
  }
  var dc = 0;
  function Wg(e, t) {
    return (
      e.stylesheets && e.count === 0 && hc(e, e.stylesheets),
      0 < e.count || 0 < e.imgCount
        ? function (l) {
            var a = setTimeout(function () {
              if ((e.stylesheets && hc(e, e.stylesheets), e.unsuspend)) {
                var u = e.unsuspend;
                ((e.unsuspend = null), u());
              }
            }, 6e4 + t);
            0 < e.imgBytes && dc === 0 && (dc = 62500 * vg());
            var n = setTimeout(
              function () {
                if (
                  ((e.waitingForImages = !1),
                  e.count === 0 &&
                    (e.stylesheets && hc(e, e.stylesheets), e.unsuspend))
                ) {
                  var u = e.unsuspend;
                  ((e.unsuspend = null), u());
                }
              },
              (e.imgBytes > dc ? 50 : 800) + t,
            );
            return (
              (e.unsuspend = l),
              function () {
                ((e.unsuspend = null), clearTimeout(a), clearTimeout(n));
              }
            );
          }
        : null
    );
  }
  function $h(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) hc(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        ((e.unsuspend = null), t());
      }
    }
  }
  function Mu() {
    (this.count--, $h(this));
  }
  function Ig() {
    (this.imgCount--, $h(this));
  }
  var mc = null;
  function hc(e, t) {
    ((e.stylesheets = null),
      e.unsuspend !== null &&
        (e.count++,
        (mc = new Map()),
        t.forEach(Pg, e),
        (mc = null),
        Mu.call(e)));
  }
  function Pg(e, t) {
    if (!(t.state.loading & 4)) {
      var l = mc.get(e);
      if (l) var a = l.get(null);
      else {
        ((l = new Map()), mc.set(e, l));
        for (
          var n = e.querySelectorAll(
              "link[data-precedence],style[data-precedence]",
            ),
            u = 0;
          u < n.length;
          u++
        ) {
          var s = n[u];
          (s.nodeName === "LINK" || s.getAttribute("media") !== "not all") &&
            (l.set(s.dataset.precedence, s), (a = s));
        }
        a && l.set(null, a);
      }
      ((n = t.instance),
        (s = n.getAttribute("data-precedence")),
        (u = l.get(s) || a),
        u === a && l.set(null, n),
        l.set(s, n),
        this.count++,
        (a = Mu.bind(this)),
        n.addEventListener("load", a),
        n.addEventListener("error", a),
        u
          ? u.parentNode.insertBefore(n, u.nextSibling)
          : ((e = e.nodeType === 9 ? e.head : e),
            e.insertBefore(n, e.firstChild)),
        (t.state.loading |= 4));
    }
  }
  var Mn = {
    $$typeof: J,
    Provider: null,
    Consumer: null,
    _currentValue: Ht,
    _currentValue2: Ht,
    _threadCount: 0,
  };
  function ey(e, t, l, a, n, u, s, f, v) {
    ((this.tag = 1),
      (this.containerInfo = e),
      (this.pingCache = this.current = this.pendingChildren = null),
      (this.timeoutHandle = -1),
      (this.callbackNode =
        this.next =
        this.pendingContext =
        this.context =
        this.cancelPendingCommit =
          null),
      (this.callbackPriority = 0),
      (this.expirationTimes = Lc(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = Lc(0)),
      (this.hiddenUpdates = Lc(null)),
      (this.identifierPrefix = a),
      (this.onUncaughtError = n),
      (this.onCaughtError = u),
      (this.onRecoverableError = s),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = v),
      (this.transitionTypes = null),
      (this.incompleteTransitions = new Map()));
  }
  function Wh(e, t, l, a, n, u, s, f, v, S, _, D) {
    return (
      (e = new ey(e, t, l, s, v, S, _, D, f)),
      (t = 1),
      u === !0 && (t |= 24),
      (u = ht(3, null, null, t)),
      (e.current = u),
      (u.stateNode = e),
      (t = bs()),
      t.refCount++,
      (e.pooledCache = t),
      t.refCount++,
      (u.memoizedState = { element: a, isDehydrated: l, cache: t }),
      Es(u),
      e
    );
  }
  function Ih(e) {
    return e ? ((e = ln), e) : ln;
  }
  function Ph(e, t, l, a, n, u) {
    ((n = Ih(n)),
      a.context === null ? (a.context = n) : (a.pendingContext = n),
      (a = Jl(t)),
      (a.payload = { element: l }),
      (u = u === void 0 ? null : u),
      u !== null && (a.callback = u),
      (l = Fl(e, a, t)),
      l !== null && (xt(l, e, t), su(l, e, t)));
  }
  function e0(e, t) {
    if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
      var l = e.retryLane;
      e.retryLane = l !== 0 && l < t ? l : t;
    }
  }
  function cr(e, t) {
    (e0(e, t), (e = e.alternate) && e0(e, t));
  }
  function t0(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = pa(e, 67108864);
      (t !== null && xt(t, e, 67108864), cr(e, 67108864));
    }
  }
  function l0(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Mt();
      t = Yc(t);
      var l = pa(e, t);
      (l !== null && xt(l, e, t), cr(e, t));
    }
  }
  var wn = !0;
  function ty(e, t, l, a) {
    var n = k.T;
    k.T = null;
    var u = ee.p;
    try {
      ((ee.p = 2), sr(e, t, l, a));
    } finally {
      ((ee.p = u), (k.T = n));
    }
  }
  function ly(e, t, l, a) {
    var n = k.T;
    k.T = null;
    var u = ee.p;
    try {
      ((ee.p = 8), sr(e, t, l, a));
    } finally {
      ((ee.p = u), (k.T = n));
    }
  }
  function sr(e, t, l, a) {
    if (wn) {
      var n = or(a);
      if (n === null) (Qo(e, t, a, vc, l), n0(e, a));
      else if (ny(n, e, t, l, a)) a.stopPropagation();
      else if ((n0(e, a), t & 4 && -1 < ay.indexOf(e))) {
        for (; n !== null;) {
          var u = Za(n);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (((u = u.stateNode), u.current.memoizedState.isDehydrated)) {
                  var s = ha(u.pendingLanes);
                  if (s !== 0) {
                    var f = u;
                    for (f.pendingLanes |= 2, f.entangledLanes |= 2; s;) {
                      var v = 1 << (31 - Et(s));
                      ((f.entanglements[1] |= v), (s &= ~v));
                    }
                    (vl(u), (Te & 6) === 0 && ((ec = jt() + 500), Eu(0)));
                  }
                }
                break;
              case 31:
              case 13:
                ((f = pa(u, 2)), f !== null && xt(f, u, 2), ac(), cr(u, 2));
            }
          if (((u = or(a)), u === null && Qo(e, t, a, vc, l), u === n)) break;
          n = u;
        }
        n !== null && a.stopPropagation();
      } else Qo(e, t, a, null, l);
    }
  }
  function or(e) {
    return ((e = kc(e)), rr(e));
  }
  var vc = null;
  function rr(e) {
    if (((vc = null), (e = va(e)), e !== null)) {
      var t = E(e);
      if (t === null) e = null;
      else {
        var l = t.tag;
        if (l === 13) {
          if (((e = p(t)), e !== null)) return e;
          e = null;
        } else if (l === 31) {
          if (((e = z(t)), e !== null)) return e;
          e = null;
        } else if (l === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return ((vc = e), null);
  }
  function a0(e) {
    switch (e) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (vv()) {
          case Gr:
            return 2;
          case Vr:
            return 8;
          case Ju:
          case gv:
            return 32;
          case Qr:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var fr = !1,
    ca = null,
    sa = null,
    oa = null,
    wu = new Map(),
    Du = new Map(),
    ra = [],
    ay =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " ",
      );
  function n0(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        ca = null;
        break;
      case "dragenter":
      case "dragleave":
        sa = null;
        break;
      case "mouseover":
      case "mouseout":
        oa = null;
        break;
      case "pointerover":
      case "pointerout":
        wu.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Du.delete(t.pointerId);
    }
  }
  function Ru(e, t, l, a, n, u) {
    return e === null || e.nativeEvent !== u
      ? ((e = {
          blockedOn: t,
          domEventName: l,
          eventSystemFlags: a,
          nativeEvent: u,
          targetContainers: [n],
        }),
        t !== null && ((t = Za(t)), t !== null && t0(t)),
        e)
      : ((e.eventSystemFlags |= a),
        (t = e.targetContainers),
        n !== null && t.indexOf(n) === -1 && t.push(n),
        e);
  }
  function ny(e, t, l, a, n) {
    switch (t) {
      case "focusin":
        return ((ca = Ru(ca, e, t, l, a, n)), !0);
      case "dragenter":
        return ((sa = Ru(sa, e, t, l, a, n)), !0);
      case "mouseover":
        return ((oa = Ru(oa, e, t, l, a, n)), !0);
      case "pointerover":
        var u = n.pointerId;
        return (wu.set(u, Ru(wu.get(u) || null, e, t, l, a, n)), !0);
      case "gotpointercapture":
        return (
          (u = n.pointerId),
          Du.set(u, Ru(Du.get(u) || null, e, t, l, a, n)),
          !0
        );
    }
    return !1;
  }
  function u0(e) {
    var t = va(e.target);
    if (t !== null) {
      var l = E(t);
      if (l !== null) {
        if (((t = l.tag), t === 13)) {
          if (((t = p(l)), t !== null)) {
            ((e.blockedOn = t),
              $r(e.priority, function () {
                l0(l);
              }));
            return;
          }
        } else if (t === 31) {
          if (((t = z(l)), t !== null)) {
            ((e.blockedOn = t),
              $r(e.priority, function () {
                l0(l);
              }));
            return;
          }
        } else if (t === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function gc(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length;) {
      var l = or(e.nativeEvent);
      if (l === null) {
        l = e.nativeEvent;
        var a = new l.constructor(l.type, l);
        ((Kc = a), l.target.dispatchEvent(a), (Kc = null));
      } else return ((t = Za(l)), t !== null && t0(t), (e.blockedOn = l), !1);
      t.shift();
    }
    return !0;
  }
  function i0(e, t, l) {
    gc(e) && l.delete(t);
  }
  function uy() {
    ((fr = !1),
      ca !== null && gc(ca) && (ca = null),
      sa !== null && gc(sa) && (sa = null),
      oa !== null && gc(oa) && (oa = null),
      wu.forEach(i0),
      Du.forEach(i0));
  }
  function yc(e, t) {
    e.blockedOn === t &&
      ((e.blockedOn = null),
      fr ||
        ((fr = !0),
        c.unstable_scheduleCallback(c.unstable_NormalPriority, uy)));
  }
  var xc = null;
  function c0(e) {
    xc !== e &&
      ((xc = e),
      c.unstable_scheduleCallback(c.unstable_NormalPriority, function () {
        xc === e && (xc = null);
        for (var t = 0; t < e.length; t += 3) {
          var l = e[t],
            a = e[t + 1],
            n = e[t + 2];
          if (typeof a != "function") {
            if (rr(a || l) === null) continue;
            break;
          }
          var u = Za(l);
          u !== null &&
            (e.splice(t, 3),
            (t -= 3),
            Zs(u, { pending: !0, data: n, method: l.method, action: a }, a, n));
        }
      }));
  }
  function Dn(e) {
    function t(v) {
      return yc(v, e);
    }
    (ca !== null && yc(ca, e),
      sa !== null && yc(sa, e),
      oa !== null && yc(oa, e),
      wu.forEach(t),
      Du.forEach(t));
    for (var l = 0; l < ra.length; l++) {
      var a = ra[l];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < ra.length && ((l = ra[0]), l.blockedOn === null);)
      (u0(l), l.blockedOn === null && ra.shift());
    if (((l = (e.ownerDocument || e).$$reactFormReplay), l != null))
      for (a = 0; a < l.length; a += 3) {
        var n = l[a],
          u = l[a + 1],
          s = n[mt] || null;
        if (typeof u == "function") s || c0(l);
        else if (s) {
          var f = null;
          if (u && u.hasAttribute("formAction")) {
            if (((n = u), (s = u[mt] || null))) f = s.formAction;
            else if (rr(n) !== null) continue;
          } else f = s.action;
          (typeof f == "function" ? (l[a + 1] = f) : (l.splice(a, 3), (a -= 3)),
            c0(l));
        }
      }
  }
  function s0() {
    function e(u) {
      u.canIntercept &&
        u.info === "react-transition" &&
        u.intercept({
          handler: function () {
            return new Promise(function (s) {
              return (n = s);
            });
          },
          focusReset: "manual",
          scroll: "manual",
        });
    }
    function t() {
      (n !== null && (n(), (n = null)), a || setTimeout(l, 20));
    }
    function l() {
      if (!a && !navigation.transition) {
        var u = navigation.currentEntry;
        u &&
          u.url != null &&
          navigation.navigate(u.url, {
            state: u.getState(),
            info: "react-transition",
            history: "replace",
          });
      }
    }
    if (typeof navigation == "object") {
      var a = !1,
        n = null;
      return (
        navigation.addEventListener("navigate", e),
        navigation.addEventListener("navigatesuccess", t),
        navigation.addEventListener("navigateerror", t),
        setTimeout(l, 100),
        function () {
          ((a = !0),
            navigation.removeEventListener("navigate", e),
            navigation.removeEventListener("navigatesuccess", t),
            navigation.removeEventListener("navigateerror", t),
            n !== null && (n(), (n = null)));
        }
      );
    }
  }
  function dr(e) {
    this._internalRoot = e;
  }
  ((pc.prototype.render = dr.prototype.render =
    function (e) {
      var t = this._internalRoot;
      if (t === null) throw Error(r(409));
      var l = t.current,
        a = Mt();
      Ph(l, a, e, t, null, null);
    }),
    (pc.prototype.unmount = dr.prototype.unmount =
      function () {
        var e = this._internalRoot;
        if (e !== null) {
          this._internalRoot = null;
          var t = e.containerInfo;
          (Ph(e.current, 2, null, e, null, null), ac(), (t[Xa] = null));
        }
      }));
  function pc(e) {
    this._internalRoot = e;
  }
  pc.prototype.unstable_scheduleHydration = function (e) {
    if (e) {
      var t = Fr();
      e = { blockedOn: null, target: e, priority: t };
      for (var l = 0; l < ra.length && t !== 0 && t < ra[l].priority; l++);
      (ra.splice(l, 0, e), l === 0 && u0(e));
    }
  };
  var o0 = o.version;
  if (o0 !== "19.3.1") throw Error(r(527, o0, "19.3.1"));
  ee.findDOMNode = function (e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function"
        ? Error(r(188))
        : ((e = Object.keys(e).join(",")), Error(r(268, e)));
    return (
      (e = M(t)),
      (e = e !== null ? j(e) : null),
      (e = e === null ? null : e.stateNode),
      e
    );
  };
  var iy = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: k,
    reconcilerVersion: "19.3.1",
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var bc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!bc.isDisabled && bc.supportsFiber)
      try {
        ((Vn = bc.inject(iy)), (Nt = bc));
      } catch {}
  }
  return (
    (Hu.createRoot = function (e, t) {
      if (!h(e)) throw Error(r(299));
      var l = !1,
        a = "",
        n = Id,
        u = Pd,
        s = em;
      return (
        t != null &&
          (t.unstable_strictMode === !0 && (l = !0),
          t.identifierPrefix !== void 0 && (a = t.identifierPrefix),
          t.onUncaughtError !== void 0 && (n = t.onUncaughtError),
          t.onCaughtError !== void 0 && (u = t.onCaughtError),
          t.onRecoverableError !== void 0 && (s = t.onRecoverableError)),
        (t = Wh(e, 1, !1, null, null, l, a, null, n, u, s, s0)),
        (e[Xa] = t.current),
        Vo(e),
        new dr(t)
      );
    }),
    (Hu.hydrateRoot = function (e, t, l) {
      if (!h(e)) throw Error(r(299));
      var a = !1,
        n = "",
        u = Id,
        s = Pd,
        f = em,
        v = null;
      return (
        l != null &&
          (l.unstable_strictMode === !0 && (a = !0),
          l.identifierPrefix !== void 0 && (n = l.identifierPrefix),
          l.onUncaughtError !== void 0 && (u = l.onUncaughtError),
          l.onCaughtError !== void 0 && (s = l.onCaughtError),
          l.onRecoverableError !== void 0 && (f = l.onRecoverableError),
          l.formState !== void 0 && (v = l.formState)),
        (t = Wh(e, 1, !0, t, l ?? null, a, n, v, u, s, f, s0)),
        (t.context = Ih(null)),
        (l = t.current),
        (a = Mt()),
        (a = Yc(a)),
        (n = Jl(a)),
        (n.callback = null),
        Fl(l, n, a),
        (l = a),
        (t.current.lanes = l),
        Xn(t, l),
        vl(t),
        (e[Xa] = t.current),
        Vo(e),
        new pc(t)
      );
    }),
    (Hu.version = "19.3.1"),
    Hu
  );
}
var p0;
function gy() {
  if (p0) return vr.exports;
  p0 = 1;
  function c() {
    if (!(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    ))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (o) {
        console.error(o);
      }
  }
  return (c(), (vr.exports = vy()), vr.exports);
}
var yy = gy();
const xy = (c) => c.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
  w0 = (...c) =>
    c
      .filter((o, d, r) => !!o && o.trim() !== "" && r.indexOf(o) === d)
      .join(" ")
      .trim();
var py = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
const by = L.forwardRef(
  (
    {
      color: c = "currentColor",
      size: o = 24,
      strokeWidth: d = 2,
      absoluteStrokeWidth: r,
      className: h = "",
      children: E,
      iconNode: p,
      ...z
    },
    C,
  ) =>
    L.createElement(
      "svg",
      {
        ref: C,
        ...py,
        width: o,
        height: o,
        stroke: c,
        strokeWidth: r ? (Number(d) * 24) / Number(o) : d,
        className: w0("lucide", h),
        ...z,
      },
      [
        ...p.map(([M, j]) => L.createElement(M, j)),
        ...(Array.isArray(E) ? E : [E]),
      ],
    ),
);
const de = (c, o) => {
  const d = L.forwardRef(({ className: r, ...h }, E) =>
    L.createElement(by, {
      ref: E,
      iconNode: o,
      className: w0(`lucide-${xy(c)}`, r),
      ...h,
    }),
  );
  return ((d.displayName = `${c}`), d);
};
const Sy = de("ArrowDownRight", [
  ["path", { d: "m7 7 10 10", key: "1fmybs" }],
  ["path", { d: "M17 7v10H7", key: "6fjiku" }],
]);
const jy = de("ArrowRight", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }],
]);
const Ny = de("ArrowUpRight", [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }],
]);
const Tr = de("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
const Ey = de("ChevronLeft", [
  ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }],
]);
const Ty = de("ChevronRight", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }],
]);
const zy = de("Database", [
  ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
  ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5", key: "1wlel7" }],
  ["path", { d: "M3 12A9 3 0 0 0 21 12", key: "mv7ke4" }],
]);
const Ba = de("Download", [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "7 10 12 15 17 10", key: "2ggqvy" }],
  ["line", { x1: "12", x2: "12", y1: "15", y2: "3", key: "1vk2je" }],
]);
const D0 = de("ExternalLink", [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  [
    "path",
    {
      d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
      key: "a6xqqp",
    },
  ],
]);
const Ay = de("FileUp", [
  [
    "path",
    {
      d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",
      key: "1rqfz7",
    },
  ],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M12 12v6", key: "3ahymv" }],
  ["path", { d: "m15 15-3-3-3 3", key: "15xj92" }],
]);
const R0 = de("History", [
  [
    "path",
    { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" },
  ],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }],
]);
const U0 = de("Info", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 16v-4", key: "1dtifu" }],
  ["path", { d: "M12 8h.01", key: "e9boi3" }],
]);
const Oy = de("LayoutDashboard", [
  ["rect", { width: "7", height: "9", x: "3", y: "3", rx: "1", key: "10lvy0" }],
  [
    "rect",
    { width: "7", height: "5", x: "14", y: "3", rx: "1", key: "16une8" },
  ],
  [
    "rect",
    { width: "7", height: "9", x: "14", y: "12", rx: "1", key: "1hutg5" },
  ],
  [
    "rect",
    { width: "7", height: "5", x: "3", y: "16", rx: "1", key: "ldoo1y" },
  ],
]);
const H0 = de("ListChecks", [
  ["path", { d: "m3 17 2 2 4-4", key: "1jhpwq" }],
  ["path", { d: "m3 7 2 2 4-4", key: "1obspn" }],
  ["path", { d: "M13 6h8", key: "15sg57" }],
  ["path", { d: "M13 12h8", key: "h98zly" }],
  ["path", { d: "M13 18h8", key: "oe0vm4" }],
]);
const q0 = de("ListPlus", [
  ["path", { d: "M11 12H3", key: "51ecnj" }],
  ["path", { d: "M16 6H3", key: "1wxfjs" }],
  ["path", { d: "M16 18H3", key: "12xzn7" }],
  ["path", { d: "M18 9v6", key: "1twb98" }],
  ["path", { d: "M21 12h-6", key: "bt1uis" }],
]);
const _y = de("ListX", [
  ["path", { d: "M11 12H3", key: "51ecnj" }],
  ["path", { d: "M16 6H3", key: "1wxfjs" }],
  ["path", { d: "M16 18H3", key: "12xzn7" }],
  ["path", { d: "m19 10-4 4", key: "1tz659" }],
  ["path", { d: "m15 10 4 4", key: "1n7nei" }],
]);
const zc = de("Lock", [
  [
    "rect",
    {
      width: "18",
      height: "11",
      x: "3",
      y: "11",
      rx: "2",
      ry: "2",
      key: "1w4ew1",
    },
  ],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }],
]);
const Cy = de("Moon", [
  ["path", { d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z", key: "a7tn18" }],
]);
const My = de("Pencil", [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu",
    },
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }],
]);
const wy = de("Play", [
  ["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }],
]);
const B0 = de("Repeat2", [
  ["path", { d: "m2 9 3-3 3 3", key: "1ltn5i" }],
  ["path", { d: "M13 18H7a2 2 0 0 1-2-2V6", key: "1r6tfw" }],
  ["path", { d: "m22 15-3 3-3-3", key: "4rnwn2" }],
  ["path", { d: "M11 6h6a2 2 0 0 1 2 2v10", key: "2f72bc" }],
]);
const Dy = de("RotateCcw", [
  [
    "path",
    { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" },
  ],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
]);
const zr = de("Search", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }],
]);
const Ry = de("Settings", [
  [
    "path",
    {
      d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",
      key: "1qme2f",
    },
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }],
]);
const yl = de("ShieldCheck", [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y",
    },
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }],
]);
const Uy = de("Shield", [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y",
    },
  ],
]);
const Hy = de("SkipForward", [
  ["polygon", { points: "5 4 15 12 5 20 5 4", key: "16p6eg" }],
  ["line", { x1: "19", x2: "19", y1: "5", y2: "19", key: "futhcm" }],
]);
const qy = de("SlidersHorizontal", [
  ["line", { x1: "21", x2: "14", y1: "4", y2: "4", key: "obuewd" }],
  ["line", { x1: "10", x2: "3", y1: "4", y2: "4", key: "1q6298" }],
  ["line", { x1: "21", x2: "12", y1: "12", y2: "12", key: "1iu8h1" }],
  ["line", { x1: "8", x2: "3", y1: "12", y2: "12", key: "ntss68" }],
  ["line", { x1: "21", x2: "16", y1: "20", y2: "20", key: "14d8ph" }],
  ["line", { x1: "12", x2: "3", y1: "20", y2: "20", key: "m0wm8r" }],
  ["line", { x1: "14", x2: "14", y1: "2", y2: "6", key: "14e1ph" }],
  ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }],
  ["line", { x1: "16", x2: "16", y1: "18", y2: "22", key: "1lctlv" }],
]);
const Ar = de("Sparkles", [
  [
    "path",
    {
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx",
    },
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }],
]);
const By = de("Square", [
  [
    "rect",
    { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" },
  ],
]);
const Ly = de("Sun", [
  ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
  ["path", { d: "M12 2v2", key: "tus03m" }],
  ["path", { d: "M12 20v2", key: "1lh1kg" }],
  ["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }],
  ["path", { d: "m17.66 17.66 1.41 1.41", key: "ptbguv" }],
  ["path", { d: "M2 12h2", key: "1t8f8n" }],
  ["path", { d: "M20 12h2", key: "1q8mjw" }],
  ["path", { d: "m6.34 17.66-1.41 1.41", key: "1m8zz5" }],
  ["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }],
]);
const Gu = de("Trash2", [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }],
]);
const L0 = de("TriangleAlert", [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq",
    },
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }],
]);
const Vu = de("Upload", [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "17 8 12 3 7 8", key: "t8dd8p" }],
  ["line", { x1: "12", x2: "12", y1: "3", y2: "15", key: "widbto" }],
]);
const Y0 = de("UserMinus", [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["line", { x1: "22", x2: "16", y1: "11", y2: "11", key: "1shjgl" }],
]);
const G0 = de("UserPlus", [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["line", { x1: "19", x2: "19", y1: "8", y2: "14", key: "1bvyxn" }],
  ["line", { x1: "22", x2: "16", y1: "11", y2: "11", key: "1shjgl" }],
]);
const Yy = de("Users", [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
  ["path", { d: "M16 3.13a4 4 0 0 1 0 7.75", key: "1da9ce" }],
]);
const V0 = de("X", [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
  ]),
  Gy = [
    "dashboard",
    "notFollowingBack",
    "fans",
    "mutual",
    "protected",
    "queue",
    "history",
    "import",
    "settings",
  ];
function b0() {
  const c = window.location.hash.replace(/^#\/?/, "");
  return Gy.includes(c) ? c : "dashboard";
}
function Vy() {
  const [c, o] = L.useState(b0);
  L.useEffect(() => {
    const r = () => o(b0());
    return (
      window.addEventListener("hashchange", r),
      () => window.removeEventListener("hashchange", r)
    );
  }, []);
  const d = L.useCallback((r) => {
    window.location.hash = `/${r}`;
  }, []);
  return [c, d];
}
function Kt(c) {
  window.location.hash = `/${c}`;
}
const Or = {
  notFollowingBack: "Não seguem de volta",
  fans: "Seguidores que eu não sigo",
  mutual: "Seguidores mútuos",
};
function Hr(c) {
  const o = new Map(c.followers.map((C) => [C.username, C])),
    d = new Map(c.following.map((C) => [C.username, C])),
    r = [],
    h = [],
    E = [];
  for (const [C, M] of d) {
    const j = o.get(C);
    j
      ? h.push({
          username: C,
          iFollowSince: M.followedAt,
          followsMeSince: j.followedAt,
        })
      : r.push({ username: C, iFollowSince: M.followedAt });
  }
  for (const [C, M] of o)
    d.has(C) || E.push({ username: C, followsMeSince: M.followedAt });
  const p = d.size,
    z = o.size;
  return {
    notFollowingBack: r,
    fans: E,
    mutual: h,
    followersCount: z,
    followingCount: p,
    reciprocity: p ? h.length / p : 0,
    ratio: p ? z / p : 0,
  };
}
function Qy(c, o) {
  return c[o];
}
function Bu(c) {
  return c.iFollowSince ?? c.followsMeSince;
}
function Xy(c) {
  return [...c].sort((o, d) => d.createdAt.localeCompare(o.createdAt))[0];
}
function Q0(c) {
  return [...c]
    .sort((o, d) => o.createdAt.localeCompare(d.createdAt))
    .map((o) => {
      const d = Hr(o);
      return {
        id: o.id,
        label: o.label,
        date: o.createdAt,
        followers: d.followersCount,
        following: d.followingCount,
        notFollowingBack: d.notFollowingBack.length,
        fans: d.fans.length,
        mutual: d.mutual.length,
      };
    });
}
const Zy = 6e5,
  X0 = new TextEncoder(),
  Ky = new TextDecoder();
function pr(c) {
  let o = "";
  for (let d = 0; d < c.length; d += 32768)
    o += String.fromCharCode(...c.subarray(d, d + 32768));
  return btoa(o);
}
function _r(c) {
  const o = atob(c),
    d = new Uint8Array(o.length);
  for (let r = 0; r < o.length; r++) d[r] = o.charCodeAt(r);
  return d;
}
const Z0 = (c) => crypto.getRandomValues(new Uint8Array(c));
async function K0(c, o = Z0(16), d = Zy) {
  const r = await crypto.subtle.importKey("raw", X0.encode(c), "PBKDF2", !1, [
    "deriveKey",
  ]);
  return {
    key: await crypto.subtle.deriveKey(
      { name: "PBKDF2", salt: o, iterations: d, hash: "SHA-256" },
      r,
      { name: "AES-GCM", length: 256 },
      !1,
      ["encrypt", "decrypt"],
    ),
    salt: o,
    iter: d,
  };
}
async function ky(c, o) {
  const d = Z0(12),
    r = await crypto.subtle.encrypt(
      { name: "AES-GCM", iv: d },
      o.key,
      X0.encode(JSON.stringify(c)),
    );
  return {
    v: 1,
    enc: !0,
    kdf: "PBKDF2-SHA256",
    iter: o.iter,
    salt: pr(o.salt),
    iv: pr(d),
    data: pr(new Uint8Array(r)),
  };
}
function Jy(c) {
  const o = c;
  return (
    !!o &&
    o.enc === !0 &&
    typeof o.salt == "string" &&
    typeof o.iv == "string" &&
    typeof o.data == "string"
  );
}
function Fy(c, o) {
  return K0(o, _r(c.salt), c.iter);
}
async function $y(c, o) {
  const d = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: _r(c.iv) },
    o.key,
    _r(c.data),
  );
  return JSON.parse(Ky.decode(d));
}
const Wy = /^[a-z0-9._]{1,30}$/;
function Ul(c) {
  if (typeof c != "string") return null;
  const o = c.trim().replace(/^@/, "").toLowerCase();
  return Wy.test(o) ? o : null;
}
function k0(c) {
  if (typeof c != "string") return null;
  const o = c.match(
    /instagram\.com\/(?:_u\/)?([A-Za-z0-9._]{1,30})\/?(?:[?#].*)?$/i,
  );
  return o ? Ul(o[1]) : null;
}
function Qu(c) {
  const o = Ul(c);
  return o ? `https://www.instagram.com/${o}/` : null;
}
const Cr = { theme: "dark", dailyLimit: 40, maxSnapshots: 60 };
function Oc() {
  return {
    version: 1,
    snapshots: [],
    protectedList: [],
    queue: [],
    checks: [],
    reviewProgress: { scan: cleanProgress(), remove: cleanProgress() },
    settings: { ...Cr },
  };
}
const _c = "sl:data:v1";
function Iy() {
  return {
    get: async (c) => {
      try {
        const o = localStorage.getItem(c);
        return o ? JSON.parse(o) : void 0;
      } catch {
        return;
      }
    },
    set: async (c, o) => localStorage.setItem(c, JSON.stringify(o)),
    remove: async (c) => localStorage.removeItem(c),
  };
}
function Py() {
  if (typeof chrome < "u" && chrome.storage?.local) {
    const c = chrome.storage.local;
    return {
      get: async (o) => (await c.get(o))[o],
      set: (o, d) => c.set({ [o]: d }),
      remove: (o) => c.remove(o),
    };
  }
  return Iy();
}
async function S0(c) {
  const o = await c.get(_c);
  return o == null
    ? { kind: "empty", data: Oc() }
    : Jy(o)
      ? { kind: "locked", envelope: o }
      : { kind: "plain", data: Ac(o) };
}
async function ex(c, o) {
  await c.set(_c, o);
}
async function tx(c, o) {
  await c.set(_c, o);
}
async function lx(c) {
  await c.remove(_c);
}
const Un = (c) => !!c && typeof c == "object" && !Array.isArray(c);
function j0(c) {
  if (!Array.isArray(c)) return [];
  const o = [];
  for (const d of c) {
    if (!Un(d)) continue;
    const r = Ul(d.username);
    if (!r) continue;
    const h = Number(d.followedAt);
    o.push(
      Number.isFinite(h) && h > 0
        ? { username: r, followedAt: h }
        : { username: r },
    );
  }
  return o;
}
const qu = (c, o = "") => (typeof c == "string" ? c : o);
function Ac(c) { return migrate(c ?? {}, legacyClean(c)); }
function legacyClean(c) {
  const o = Oc();
  if (!Un(c)) return o;
  const d = Array.isArray(c.snapshots)
      ? c.snapshots
          .filter(Un)
          .map((z) => ({
            id: qu(z.id) || crypto.randomUUID(),
            createdAt: qu(z.createdAt) || new Date(0).toISOString(),
            label: qu(z.label, "Análise").slice(0, 80),
            sources: Array.isArray(z.sources)
              ? z.sources.filter((C) => typeof C == "string").slice(0, 20)
              : [],
            exportedAt: typeof z.exportedAt == "string" ? z.exportedAt : void 0,
            followers: j0(z.followers),
            following: j0(z.following),
          }))
      : [],
    r = Array.isArray(c.protectedList)
      ? c.protectedList.filter(Un).flatMap((z) => {
          const C = Ul(z.username);
          return C
            ? [
                {
                  username: C,
                  note:
                    typeof z.note == "string" ? z.note.slice(0, 200) : void 0,
                  addedAt: qu(z.addedAt) || new Date(0).toISOString(),
                },
              ]
            : [];
        })
      : [],
    h = Array.isArray(c.queue)
      ? c.queue.filter(Un).flatMap((z) => {
          const C = Ul(z.username),
            M =
              z.status === "done" || z.status === "kept" ? z.status : "pending";
          return C
            ? [
                {
                  username: C,
                  status: M,
                  addedAt: qu(z.addedAt) || new Date(0).toISOString(),
                  resolvedAt:
                    typeof z.resolvedAt == "string" ? z.resolvedAt : void 0,
                },
              ]
            : [];
        })
      : [],
    E = Un(c.settings) ? c.settings : {},
    p = (z, C, M, j) => {
      const m = Number(z);
      return Number.isFinite(m) ? Math.min(M, Math.max(C, Math.round(m))) : j;
    };
  return {
    version: 1,
    snapshots: d,
    protectedList: r,
    queue: h,
    checks: cleanChecks(c.checks).filter((x) =>
      d.some((y) => y.id === x.snapshotId),
    ),
    reviewProgress: {
      scan: cleanProgress(c.reviewProgress?.scan),
      remove: cleanProgress(c.reviewProgress?.remove),
    },
    settings: {
      theme: E.theme === "light" ? "light" : "dark",
      dailyLimit: p(E.dailyLimit, 1, 100, Cr.dailyLimit),
      maxSnapshots: p(E.maxSnapshots, 2, 200, Cr.maxSnapshots),
    },
  };
}
const Sc = (c) => [...new Set(c.map(Ul).filter((o) => !!o))];
function J0(c, o) { return reduceSmart(c,o,legacyReduce); }
function legacyReduce(c, o) {
  switch (o.type) {
    case "SL_CHECK":
      return {
        ...c,
        checks: [
          ...(c.checks ?? []).filter(
            (x) =>
              x.snapshotId !== o.record.snapshotId ||
              x.username !== o.record.username,
          ),
          o.record,
        ],
      };
    case "SL_PROGRESS":
      return {
        ...c,
        reviewProgress: {
          ...c.reviewProgress,
          [o.mode]: cleanProgress(o.progress),
        },
      };
    case "ADD_SNAPSHOT": {
      const d = [...c.snapshots, o.snapshot].sort((h, E) =>
          h.createdAt.localeCompare(E.createdAt),
        ),
        r = Math.max(0, d.length - c.settings.maxSnapshots);
      return { ...c, snapshots: d.slice(r) };
    }
    case "DELETE_SNAPSHOT":
      return { ...c, snapshots: c.snapshots.filter((d) => d.id !== o.id) };
    case "RENAME_SNAPSHOT":
      return {
        ...c,
        snapshots: c.snapshots.map((d) =>
          d.id === o.id
            ? { ...d, label: o.label.trim().slice(0, 80) || d.label }
            : d,
        ),
      };
    case "PROTECT": {
      const d = Sc(o.usernames),
        r = new Set(c.protectedList.map((p) => p.username)),
        h = d
          .filter((p) => !r.has(p))
          .map((p) => ({
            username: p,
            note: o.note?.trim() || void 0,
            addedAt: o.now,
          })),
        E = new Set(d);
      return {
        ...c,
        protectedList: [...c.protectedList, ...h],
        queue: c.queue.filter(
          (p) => !(p.status === "pending" && E.has(p.username)),
        ),
      };
    }
    case "UNPROTECT": {
      const d = new Set(Sc(o.usernames));
      return {
        ...c,
        protectedList: c.protectedList.filter((r) => !d.has(r.username)),
      };
    }
    case "SET_NOTE":
      return {
        ...c,
        protectedList: c.protectedList.map((d) =>
          d.username === o.username
            ? { ...d, note: o.note.trim().slice(0, 200) || void 0 }
            : d,
        ),
      };
    case "QUEUE_ADD": {
      const d = new Set(c.protectedList.map((p) => p.username)),
        r = new Set(
          c.queue.filter((p) => p.status === "pending").map((p) => p.username),
        ),
        h = Sc(o.usernames).filter((p) => !d.has(p) && !r.has(p)),
        E = new Set(h);
      return {
        ...c,
        queue: [
          ...c.queue.filter((p) => !E.has(p.username)),
          ...h.map((p) => ({ username: p, status: "pending", addedAt: o.now })),
        ],
      };
    }
    case "QUEUE_REMOVE": {
      const d = new Set(Sc(o.usernames));
      return {
        ...c,
        queue: c.queue.filter(
          (r) => !(d.has(r.username) && r.status === "pending"),
        ),
      };
    }
    case "QUEUE_RESOLVE": {
      const d = c.queue.map((h) =>
          h.username === o.username && h.status === "pending"
            ? { ...h, status: o.status, resolvedAt: o.now }
            : h,
        ),
        r = { ...c, queue: d };
      return o.protect
        ? J0(r, { type: "PROTECT", usernames: [o.username], now: o.now })
        : r;
    }
    case "QUEUE_CLEAR_RESOLVED":
      return { ...c, queue: c.queue.filter((d) => d.status === "pending") };
    case "SET_SETTINGS":
      return Ac({ ...c, settings: { ...c.settings, ...o.settings } });
    case "REPLACE_ALL":
      return Ac(o.data);
    case "RESET":
      return Oc();
  }
}
function F0(c, o = new Date()) {
  const d = (h) => `${h.getFullYear()}-${h.getMonth()}-${h.getDate()}`,
    r = d(o);
  return c.filter(
    (h) =>
      h.status === "done" && h.resolvedAt && d(new Date(h.resolvedAt)) === r,
  ).length;
}
const $0 = L.createContext(null);
function Hl() {
  const c = L.useContext($0);
  if (!c) throw new Error("useApp fora do AppProvider");
  return c;
}
const ax = 200;
function nx({ children: c, store: o }) {
  const d = L.useMemo(() => o ?? Py(), [o]),
    [r, h] = L.useReducer(J0, void 0, Oc),
    [E, p] = L.useState("loading"),
    [z, C] = L.useState(!1),
    M = L.useRef(null),
    j = L.useRef(null),
    m = L.useRef(!1),
    O = L.useRef(r);
  O.current = r;
  const bgBusy = L.useRef(false);
  L.useEffect(() => {
    let live = true;
    const sync = async () => {
      const j = (await chrome.storage.session.get("sl:background-review:v1"))[
        "sl:background-review:v1"
      ];
      if (live) bgBusy.current = !!(j?.active || j?.inFlight);
    };
    const changed = (changes, area) => {
      if (area === "session" && changes["sl:background-review:v1"]) {
        const j = changes["sl:background-review:v1"].newValue;
        bgBusy.current = !!(j?.active || j?.inFlight);
      }
      if (
        area === "local" &&
        changes[_c] &&
        (bgBusy.current || !m.current) &&
        !M.current
      ) {
        m.current = false;
        const v = changes[_c].newValue;
        if (v && !Jy(v)) h({ type: "REPLACE_ALL", data: Ac(v) });
      }
    };
    chrome.storage.onChanged.addListener(changed);
    sync();
    return () => {
      live = false;
      chrome.storage.onChanged.removeListener(changed);
    };
  }, []);
  const B = L.useCallback((Q) => {
    if (bgBusy.current) {
      window.alert("Pause a sessão automática antes de alterar os dados.");
      return;
    }
    ((m.current = !0), h(Q));
  }, []);
  L.useEffect(() => {
    let Q = !0;
    return (
      S0(d).then((Se) => {
        Q &&
          (Se.kind === "locked"
            ? ((j.current = Se.envelope), C(!0), p("locked"))
            : (h({ type: "REPLACE_ALL", data: Se.data }), p("ready")));
      }),
      () => {
        Q = !1;
      }
    );
  }, [d]);
  const R = L.useCallback(async () => {
    if (!m.current) return;
    return navigator.locks.request("sl:background-data", async () => {
      if (!m.current) return;
      const bg = (await chrome.storage.session.get("sl:background-review:v1"))[
        "sl:background-review:v1"
      ];
      if (bg?.active || bg?.inFlight) {
        m.current = false;
        const v = await d.get(_c);
        if (v && !Jy(v)) h({ type: "REPLACE_ALL", data: Ac(v) });
        return;
      }
      m.current = false;
      const Q = O.current;
      M.current ? await tx(d, await ky(Q, M.current)) : await ex(d, Q);
    });
  }, [d]);
  (L.useEffect(() => {
    if (E !== "ready" || !m.current) return;
    const Q = setTimeout(() => {
      R();
    }, ax);
    return () => clearTimeout(Q);
  }, [r, E, R]),
    L.useEffect(() => {
      const Q = () => {
          R();
        },
        Se = () => document.visibilityState === "hidden" && Q();
      return (
        window.addEventListener("pagehide", Q),
        document.addEventListener("visibilitychange", Se),
        () => {
          (window.removeEventListener("pagehide", Q),
            document.removeEventListener("visibilitychange", Se));
        }
      );
    }, [R]),
    L.useEffect(() => {
      document.documentElement.dataset.theme = r.settings.theme;
    }, [r.settings.theme]));
  const N = L.useCallback(async (Q) => {
      const Se = j.current;
      if (!Se) return !1;
      try {
        const Me = await Fy(Se, Q),
          xe = await $y(Se, Me);
        return (
          (M.current = Me),
          h({ type: "REPLACE_ALL", data: Ac(xe) }),
          p("ready"),
          !0
        );
      } catch {
        return !1;
      }
    }, []),
    U = L.useCallback(async () => {
      if (bgBusy.current) {
        window.alert("Pause a sessão automática primeiro.");
        return;
      }
      if (!M.current) return;
      ((m.current = !0), await R());
      const Q = await S0(d);
      Q.kind === "locked" &&
        ((j.current = Q.envelope),
        (M.current = null),
        h({ type: "RESET" }),
        p("locked"));
    }, [R, d]),
    Y = L.useCallback(
      async (Q) => {
        if (bgBusy.current) {
          window.alert("Pause a sessão automática primeiro.");
          return;
        }
        ((M.current = await K0(Q)), (m.current = !0), await R(), C(!0));
      },
      [R],
    ),
    ne = L.useCallback(async () => {
      if (bgBusy.current) {
        window.alert("Pause a sessão automática primeiro.");
        return;
      }
      ((M.current = null), (m.current = !0), await R(), C(!1));
    }, [R]),
    V = L.useCallback(async () => {
      if (bgBusy.current) {
        window.alert("Pause a sessão automática primeiro.");
        return;
      }
      ((m.current = !1),
        await lx(d),
        (M.current = null),
        (j.current = null),
        h({ type: "RESET" }),
        C(!1),
        p("ready"));
    }, [d]),
    re = L.useMemo(() => {
      const Q = Xy(r.snapshots);
      if (!Q) return null;
      const Se = r.snapshots.filter(s=>s.ownerKey===Q.ownerKey).sort((xe, Qe) =>
          xe.createdAt.localeCompare(Qe.createdAt),
        ),
        Me = Se.findIndex((xe) => xe.id === Q.id);
      return {
        snapshot: Q,
        analysis: Hr(Q),
        previous: Me > 0 ? Se[Me - 1] : void 0,
      };
    }, [r.snapshots]),
    He = L.useMemo(
      () => new Set(r.protectedList.map((Q) => Q.username)),
      [r.protectedList],
    ),
    ue = L.useMemo(
      () => new Map(r.queue.map((Q) => [Q.username, Q.status])),
      [r.queue],
    ),
    ie = L.useMemo(
      () => ({
        status: E,
        data: r,
        dispatch: B,
        flush: R,
        current: re,
        protectedSet: He,
        queueMap: ue,
        encrypted: z,
        unlock: N,
        lock: U,
        enableEncryption: Y,
        disableEncryption: ne,
        wipeAll: V,
      }),
      [E, r, B, R, re, He, ue, z, N, U, Y, ne, V],
    );
  return i.jsx($0.Provider, { value: ie, children: c });
}
const W0 = new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }),
  ux = new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }),
  ix = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short" }),
  cx = (c) => (c ? W0.format(new Date(c * 1e3)) : "—"),
  sx = (c) => {
    const o = c.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    return o
      ? new Date(Number(o[1]), Number(o[2]) - 1, Number(o[3]))
      : new Date(c);
  },
  qn = (c) => W0.format(sx(c)),
  I0 = (c) => ux.format(new Date(c)),
  N0 = (c) => ix.format(new Date(c)),
  ae = (c) => c.toLocaleString("pt-BR"),
  ox = (c, o = 0) => `${(c * 100).toFixed(o).replace(".", ",")}%`;
function Mr() {
  return crypto.randomUUID();
}
const ll = (...c) => c.filter(Boolean).join(" ");
function te({
  variant: c = "secondary",
  small: o,
  className: d,
  type: r = "button",
  ...h
}) {
  return i.jsx("button", {
    type: r,
    className: ll("btn", `btn-${c}`, o && "btn-sm", d),
    ...h,
  });
}
const rx = {
  neutral: "border-line text-muted",
  ok: "border-ok/30 bg-ok/10 text-ok",
  warn: "border-warn/30 bg-warn/10 text-warn",
  bad: "border-bad/30 bg-bad/10 text-bad",
  brand: "border-brand/30 bg-brand/10 text-brand",
};
function xl({ tone: c = "neutral", children: o }) {
  return i.jsx("span", { className: ll("chip", rx[c]), children: o });
}
function pl({ title: c, subtitle: o, actions: d }) {
  return i.jsxs("header", {
    className: "mb-6 flex flex-wrap items-end justify-between gap-4",
    children: [
      i.jsxs("div", {
        className: "min-w-0",
        children: [
          i.jsx("h1", {
            className: "text-2xl font-semibold tracking-tight",
            children: c,
          }),
          o &&
            i.jsx("p", {
              className: "mt-1 max-w-2xl text-sm text-muted",
              children: o,
            }),
        ],
      }),
      d &&
        i.jsx("div", {
          className: "flex flex-wrap items-center gap-2",
          children: d,
        }),
    ],
  });
}
function Ln({ icon: c, title: o, children: d, action: r }) {
  return i.jsxs("div", {
    className: "card flex flex-col items-center px-6 py-14 text-center",
    children: [
      i.jsx("div", {
        className:
          "mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-brand/10 text-brand",
        children: c,
      }),
      i.jsx("h2", { className: "text-lg font-semibold", children: o }),
      d &&
        i.jsx("p", {
          className: "mt-1.5 max-w-md text-sm text-muted",
          children: d,
        }),
      r &&
        i.jsx("div", {
          className: "mt-5 flex flex-wrap justify-center gap-2",
          children: r,
        }),
    ],
  });
}
function La({ tone: c = "neutral", icon: o, children: d }) {
  const r = {
      neutral: "border-line bg-raised/60",
      warn: "border-warn/30 bg-warn/10",
      bad: "border-bad/30 bg-bad/10",
      ok: "border-ok/30 bg-ok/10",
    }[c],
    h =
      c === "warn" || c === "bad"
        ? i.jsx(L0, { size: 16 })
        : c === "ok"
          ? i.jsx(Tr, { size: 16 })
          : i.jsx(U0, { size: 16 });
  return i.jsxs("div", {
    className: ll("flex gap-3 rounded-xl border px-4 py-3 text-sm", r),
    role: c === "bad" || c === "warn" ? "alert" : "note",
    children: [
      i.jsx("span", {
        className: "mt-0.5 shrink-0 text-muted",
        children: o ?? h,
      }),
      i.jsx("div", {
        className: "min-w-0 flex-1 leading-relaxed",
        children: d,
      }),
    ],
  });
}
function E0({ checked: c, onChange: o, label: d }) {
  return i.jsxs("label", {
    className: "flex cursor-pointer items-center justify-between gap-3 text-sm",
    children: [
      i.jsx("span", { children: d }),
      i.jsx("button", {
        type: "button",
        role: "switch",
        "aria-checked": c,
        onClick: () => o(!c),
        className: ll(
          "relative h-6 w-11 shrink-0 rounded-full border transition",
          c ? "border-brand bg-brand" : "border-line bg-raised",
        ),
        children: i.jsx("span", {
          className: ll(
            "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all",
            c ? "left-[22px]" : "left-0.5",
          ),
        }),
      }),
    ],
  });
}
function T0({
  checked: c,
  onChange: o,
  label: d,
  disabled: r,
  indeterminate: h,
}) {
  const E = L.useRef(null);
  return (
    L.useEffect(() => {
      E.current && (E.current.indeterminate = !!h && !c);
    }, [h, c]),
    i.jsx("input", {
      ref: E,
      type: "checkbox",
      "aria-label": d,
      checked: c,
      disabled: r,
      onChange: (p) => o(p.target.checked),
      className:
        "h-4 w-4 cursor-pointer rounded border-line bg-raised accent-[rgb(var(--brand))] disabled:cursor-not-allowed disabled:opacity-40",
    })
  );
}
function P0({
  open: c,
  onClose: o,
  title: d,
  children: r,
  footer: h,
  wide: E,
}) {
  const p = L.useId(),
    z = L.useRef(null);
  return (
    L.useEffect(() => {
      if (!c) return;
      const C = document.activeElement,
        M = (j) => {
          if ((j.key === "Escape" && o(), j.key === "Tab" && z.current)) {
            const O = [
              ...z.current.querySelectorAll(
                'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
              ),
            ].filter((N) => !N.hasAttribute("disabled"));
            if (!O.length) return;
            const B = O[0],
              R = O[O.length - 1];
            j.shiftKey && document.activeElement === B
              ? (j.preventDefault(), R.focus())
              : !j.shiftKey &&
                document.activeElement === R &&
                (j.preventDefault(), B.focus());
          }
        };
      return (
        document.addEventListener("keydown", M),
        z.current?.querySelector("[data-autofocus], input, button")?.focus(),
        () => {
          (document.removeEventListener("keydown", M), C?.focus?.());
        }
      );
    }, [c, o]),
    c
      ? i.jsx("div", {
          className:
            "fixed inset-0 z-50 grid place-items-center bg-black/60 p-4 backdrop-blur-sm",
          onMouseDown: (C) => C.target === C.currentTarget && o(),
          children: i.jsxs("div", {
            ref: z,
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": p,
            className: ll(
              "card max-h-[90vh] w-full overflow-auto",
              E ? "max-w-2xl" : "max-w-md",
            ),
            children: [
              i.jsxs("div", {
                className:
                  "flex items-start justify-between gap-4 border-b border-line px-5 py-4",
                children: [
                  i.jsx("h2", {
                    id: p,
                    className: "text-base font-semibold",
                    children: d,
                  }),
                  i.jsx("button", {
                    type: "button",
                    "aria-label": "Fechar",
                    onClick: o,
                    className:
                      "rounded-lg p-1 text-muted hover:bg-raised hover:text-ink",
                    children: i.jsx(V0, { size: 18 }),
                  }),
                ],
              }),
              i.jsx("div", {
                className: "px-5 py-4 text-sm leading-relaxed",
                children: r,
              }),
              h &&
                i.jsx("div", {
                  className:
                    "flex flex-wrap justify-end gap-2 border-t border-line px-5 py-4",
                  children: h,
                }),
            ],
          }),
        })
      : null
  );
}
function Bn({
  open: c,
  title: o,
  children: d,
  confirmLabel: r,
  danger: h,
  requireCheck: E,
  requireText: p,
  onConfirm: z,
  onCancel: C,
}) {
  const [M, j] = L.useState(!1),
    [m, O] = L.useState("");
  L.useEffect(() => {
    c && (j(!1), O(""));
  }, [c]);
  const B = (!E || M) && (!p || m === p);
  return i.jsx(P0, {
    open: c,
    onClose: C,
    title: o,
    footer: i.jsxs(i.Fragment, {
      children: [
        i.jsx(te, { onClick: C, "data-autofocus": !0, children: "Cancelar" }),
        i.jsx(te, {
          variant: h ? "danger" : "primary",
          disabled: !B,
          onClick: z,
          children: r,
        }),
      ],
    }),
    children: i.jsxs("div", {
      className: "space-y-3",
      children: [
        d,
        E &&
          i.jsxs("label", {
            className:
              "flex cursor-pointer items-start gap-2.5 rounded-xl border border-line bg-raised/60 p-3",
            children: [
              i.jsx("input", {
                type: "checkbox",
                checked: M,
                onChange: (R) => j(R.target.checked),
                className: "mt-0.5 h-4 w-4 accent-[rgb(var(--brand))]",
              }),
              i.jsx("span", { children: E }),
            ],
          }),
        p &&
          i.jsxs("div", {
            children: [
              i.jsxs("label", {
                className: "label",
                htmlFor: "confirm-text",
                children: [
                  "Digite ",
                  i.jsx("span", {
                    className: "font-mono normal-case text-ink",
                    children: p,
                  }),
                  " para confirmar",
                ],
              }),
              i.jsx("input", {
                id: "confirm-text",
                className: "input",
                value: m,
                onChange: (R) => O(R.target.value),
                autoComplete: "off",
              }),
            ],
          }),
      ],
    }),
  });
}
const ev = L.createContext(() => {}),
  Yn = () => L.useContext(ev);
function fx({ children: c }) {
  const [o, d] = L.useState([]),
    r = L.useCallback((h, E = "ok") => {
      const p = Date.now() + Math.random();
      (d((z) => [...z.slice(-3), { id: p, text: h, tone: E }]),
        setTimeout(() => d((z) => z.filter((C) => C.id !== p)), 4500));
    }, []);
  return i.jsxs(ev.Provider, {
    value: r,
    children: [
      c,
      i.jsx("div", {
        className:
          "pointer-events-none fixed bottom-4 right-4 z-[60] flex w-80 max-w-[calc(100vw-2rem)] flex-col gap-2",
        "aria-live": "polite",
        children: o.map((h) =>
          i.jsx(
            "div",
            {
              className: ll(
                "pointer-events-auto card px-4 py-3 text-sm",
                h.tone === "ok"
                  ? "border-ok/40"
                  : h.tone === "warn"
                    ? "border-warn/40"
                    : "border-bad/40",
              ),
              children: h.text,
            },
            h.id,
          ),
        ),
      }),
    ],
  });
}
const jc = (c) => new Set(c.map((o) => o.username));
function Nc(c, o) {
  const d = [];
  for (const r of c) o.has(r) || d.push(r);
  return d.sort();
}
function tv(c, o) {
  const d = jc(c.followers),
    r = jc(o.followers),
    h = jc(c.following),
    E = jc(o.following);
  return {
    newFollowers: Nc(r, d),
    lostFollowers: Nc(d, r),
    newFollowing: Nc(E, h),
    droppedFollowing: Nc(h, E),
    netFollowers: r.size - d.size,
    netFollowing: E.size - h.size,
  };
}
function dx(c) {
  return () => {
    ((c |= 0), (c = (c + 1831565813) | 0));
    let o = Math.imul(c ^ (c >>> 15), 1 | c);
    return (
      (o = (o + Math.imul(o ^ (o >>> 7), 61 | o)) ^ o),
      ((o ^ (o >>> 14)) >>> 0) / 4294967296
    );
  };
}
const z0 = [
    "ana",
    "bia",
    "caio",
    "duda",
    "eli",
    "fabi",
    "gabi",
    "hugo",
    "iris",
    "joao",
    "kaka",
    "lara",
    "malu",
    "nina",
    "otto",
    "pedro",
    "quel",
    "rafa",
    "sara",
    "tiago",
    "ursula",
    "vini",
    "wagner",
    "yasmin",
    "zeca",
  ],
  A0 = [
    "studio",
    "foto",
    "viagens",
    "moda",
    "fit",
    "arte",
    "cafe",
    "design",
    "music",
    "dev",
    "loja",
    "oficial",
    "real",
    "br",
    "lab",
  ];
function mx(c, o) {
  const d = new Set();
  for (; d.size < c;) {
    const r = z0[Math.floor(o() * z0.length)],
      h = A0[Math.floor(o() * A0.length)],
      E = ["", "_", "."][Math.floor(o() * 3)],
      p = o() < 0.4 ? String(Math.floor(o() * 999)) : "";
    d.add(`${r}${E}${h}${p}`.slice(0, 30));
  }
  return [...d];
}
function lv(c = 0, o = 42) {
  const d = dx(o),
    r = mx(520, d),
    h = 168e7,
    E = () => h + Math.floor(d() * 6e7),
    p = r.slice(0, 180),
    z = r.slice(180, 330),
    C = r.slice(330, 470),
    M = r.slice(470, 520);
  let j = [...p, ...C],
    m = [...p, ...z];
  const O = M.slice(0, c * 12),
    B = C.slice(0, c * 5),
    R = z.slice(0, c * 6);
  ((j = [...j.filter((U) => !B.includes(U)), ...O, ...R]),
    (m = m.filter(
      (U) => !(c > 1 && z.slice(0, c * 3).includes(U) && !R.includes(U)),
    )));
  const N = (U) => ({ username: U, followedAt: E() });
  return { followers: j.map(N), following: m.map(N) };
}
function hx(c = new Date(), o = 4) {
  return Array.from({ length: o }, (d, r) => {
    const h = new Date(c.getTime() - (o - 1 - r) * 30 * 864e5),
      E = lv(r);
    return {
      id: crypto.randomUUID(),
      createdAt: h.toISOString(),
      label: `Demonstração ${r + 1}`,
      sources: ["dados fictícios"],
      followers: E.followers,
      following: E.following,
    };
  });
}
const vx = "\uFEFF";
function gx(c) {
  let o = c == null ? "" : String(c);
  return (
    /^[=+\-@\t\r]/.test(o) && typeof c != "number" && (o = `'${o}`),
    /[",\n\r;]/.test(o) ? `"${o.replace(/"/g, '""')}"` : o
  );
}
function Cc(c, o) {
  const d = [c, ...o].map((r) => r.map(gx).join(","));
  return (
    vx +
    d.join(`\r
`) +
    `\r
`
  );
}
const qa = (c) => (c ? new Date(c * 1e3).toISOString().slice(0, 10) : ""),
  yx = {
    pending: "na fila",
    done: "removido (revisado)",
    kept: "mantido (revisado)",
  };
function xx(c, o, d) {
  const r = o === "selection" ? "Seleção" : Or[o];
  return Cc(
    [
      "usuario",
      "link",
      "categoria",
      "data_referencia",
      "eu_sigo_desde",
      "segue_voce_desde",
      "protegido",
      "fila",
    ],
    c.map((h) => [
      h.username,
      Qu(h.username) ?? "",
      r,
      qa(Bu(h)),
      qa(h.iFollowSince),
      qa(h.followsMeSince),
      d.protectedSet.has(h.username) ? "sim" : "não",
      d.queue.has(h.username) ? yx[d.queue.get(h.username)] : "",
    ]),
  );
}
function px(c, o, d) {
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      category: o,
      total: c.length,
      profiles: c.map((r) => ({
        username: r.username,
        url: Qu(r.username),
        iFollowSince: qa(r.iFollowSince) || null,
        followsMeSince: qa(r.followsMeSince) || null,
        protected: d.protectedSet.has(r.username),
        queue: d.queue.get(r.username) ?? null,
      })),
    },
    null,
    2,
  );
}
function bx(c, o, d) {
  const r = (h) =>
    h.map((E) => ({
      username: E.username,
      iFollowSince: qa(E.iFollowSince) || null,
      followsMeSince: qa(E.followsMeSince) || null,
      protected: d.protectedSet.has(E.username),
    }));
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      snapshot: {
        id: c.id,
        label: c.label,
        createdAt: c.createdAt,
        exportedAt: c.exportedAt ?? null,
      },
      totals: {
        followers: o.followersCount,
        following: o.followingCount,
        notFollowingBack: o.notFollowingBack.length,
        fans: o.fans.length,
        mutual: o.mutual.length,
        reciprocity: Number(o.reciprocity.toFixed(4)),
      },
      notFollowingBack: r(o.notFollowingBack),
      fans: r(o.fans),
      mutual: r(o.mutual),
    },
    null,
    2,
  );
}
function Sx(c) {
  return Cc(
    [
      "data",
      "rotulo",
      "seguidores",
      "seguindo",
      "nao_seguem_de_volta",
      "fas",
      "mutuos",
    ],
    c.map((o) => [
      o.date.slice(0, 10),
      o.label,
      o.followers,
      o.following,
      o.notFollowingBack,
      o.fans,
      o.mutual,
    ]),
  );
}
function jx(c) {
  const o = [
    ...c.newFollowers.map((d) => ["novo_seguidor", d]),
    ...c.lostFollowers.map((d) => ["deixou_de_seguir_voce", d]),
    ...c.newFollowing.map((d) => ["passei_a_seguir", d]),
    ...c.droppedFollowing.map((d) => ["deixei_de_seguir", d]),
  ];
  return Cc(
    ["mudanca", "usuario", "link"],
    o.map(([d, r]) => [d, r, Qu(r) ?? ""]),
  );
}
function ma(c, o, d) {
  const r = new Blob([o], { type: `${d};charset=utf-8` }),
    h = URL.createObjectURL(r),
    E = document.createElement("a");
  ((E.href = h),
    (E.download = c),
    (E.rel = "noopener"),
    document.body.appendChild(E),
    E.click(),
    E.remove(),
    setTimeout(() => URL.revokeObjectURL(h), 2e3));
}
const Ya = (c = new Date()) => c.toISOString().slice(0, 10),
  tl = {
    c1: {
      stroke: "stroke-c1",
      fill: "fill-c1",
      bg: "bg-c1",
      text: "text-c1",
      v: "--c1",
    },
    c2: {
      stroke: "stroke-c2",
      fill: "fill-c2",
      bg: "bg-c2",
      text: "text-c2",
      v: "--c2",
    },
    c3: {
      stroke: "stroke-c3",
      fill: "fill-c3",
      bg: "bg-c3",
      text: "text-c3",
      v: "--c3",
    },
    brand: {
      stroke: "stroke-brand",
      fill: "fill-brand",
      bg: "bg-brand",
      text: "text-brand",
      v: "--brand",
    },
  };
function Nx({ segments: c, centerValue: o, centerLabel: d }) {
  const [r, h] = L.useState(null),
    E = c.reduce((j, m) => j + m.value, 0),
    p = 54,
    z = 2 * Math.PI * p;
  let C = 0;
  const M = c.map((j) => `${j.label}: ${ae(j.value)}`).join("; ");
  return i.jsxs("div", {
    className: "flex flex-col items-center gap-5 sm:flex-row sm:items-center",
    children: [
      i.jsxs("svg", {
        viewBox: "0 0 140 140",
        className: "h-44 w-44 shrink-0 -rotate-90",
        role: "img",
        "aria-label": `Composição. ${M}`,
        children: [
          i.jsx("circle", {
            cx: "70",
            cy: "70",
            r: p,
            fill: "none",
            strokeWidth: "14",
            className: "stroke-line",
          }),
          E > 0 &&
            c.map((j, m) => {
              const O = (j.value / E) * z,
                B = c.filter((N) => N.value > 0).length > 1 ? 2 : 0,
                R = i.jsx(
                  "circle",
                  {
                    cx: "70",
                    cy: "70",
                    r: p,
                    fill: "none",
                    strokeWidth: r === m ? 17 : 14,
                    strokeDasharray: `${Math.max(0, O - B)} ${z - Math.max(0, O - B)}`,
                    strokeDashoffset: -C,
                    strokeLinecap: "butt",
                    className: `${tl[j.tone].stroke} transition-all`,
                    onMouseEnter: () => h(m),
                    onMouseLeave: () => h(null),
                  },
                  j.label,
                );
              return ((C += O), R);
            }),
          i.jsxs("g", {
            className: "rotate-90 origin-center",
            style: { transformOrigin: "70px 70px" },
            children: [
              i.jsx("text", {
                x: "70",
                y: "68",
                textAnchor: "middle",
                className: "fill-ink text-[22px] font-semibold",
                children: r !== null ? ae(c[r].value) : o,
              }),
              i.jsx("text", {
                x: "70",
                y: "86",
                textAnchor: "middle",
                className: "fill-muted text-[8px]",
                children: r !== null ? c[r].label : d,
              }),
            ],
          }),
        ],
      }),
      i.jsx("ul", {
        className: "w-full space-y-2.5 text-sm",
        children: c.map((j, m) =>
          i.jsxs(
            "li",
            {
              className: "flex items-center justify-between gap-3",
              onMouseEnter: () => h(m),
              onMouseLeave: () => h(null),
              children: [
                i.jsxs("span", {
                  className: "flex items-center gap-2",
                  children: [
                    i.jsx("span", {
                      className: `h-2.5 w-2.5 rounded-full ${tl[j.tone].bg}`,
                    }),
                    j.label,
                  ],
                }),
                i.jsxs("span", {
                  className: "num text-muted",
                  children: [
                    ae(j.value),
                    " ",
                    i.jsxs("span", {
                      className: "text-xs",
                      children: [
                        "(",
                        E ? Math.round((j.value / E) * 100) : 0,
                        "%)",
                      ],
                    }),
                  ],
                }),
              ],
            },
            j.label,
          ),
        ),
      }),
    ],
  });
}
function av({ points: c, series: o, height: d = 240 }) {
  const r = L.useId().replace(/:/g, ""),
    [h, E] = L.useState(null),
    p = 640,
    z = { l: 44, r: 16, t: 16, b: 28 },
    C = p - z.l - z.r,
    M = d - z.t - z.b,
    { max: j, ticks: m } = L.useMemo(() => {
      const N = Math.max(1, ...c.flatMap((ne) => o.map((V) => ne[V.key]))),
        U = Math.pow(10, Math.floor(Math.log10(N))),
        Y = Math.ceil(N / U) * U;
      return {
        max: Y,
        ticks: [0, 0.25, 0.5, 0.75, 1].map((ne) => Math.round(Y * ne)),
      };
    }, [c, o]),
    O = (N) => z.l + (c.length === 1 ? C / 2 : (N / (c.length - 1)) * C),
    B = (N) => z.t + M - (N / j) * M;
  if (c.length === 0) return null;
  const R = h !== null ? c[h] : null;
  return i.jsxs("div", {
    className: "relative",
    children: [
      i.jsxs("svg", {
        viewBox: `0 0 ${p} ${d}`,
        className: "h-auto w-full",
        role: "img",
        "aria-label": `Evolução em ${c.length} análise(s): ${o.map((N) => `${N.label} ${c[c.length - 1][N.key]}`).join(", ")}`,
        onMouseLeave: () => E(null),
        onMouseMove: (N) => {
          const U = N.currentTarget.getBoundingClientRect(),
            Y = ((N.clientX - U.left) / U.width) * p,
            ne =
              c.length === 1 ? 0 : Math.round(((Y - z.l) / C) * (c.length - 1));
          E(Math.min(c.length - 1, Math.max(0, ne)));
        },
        children: [
          i.jsx("defs", {
            children: o.map((N) =>
              i.jsxs(
                "linearGradient",
                {
                  id: `${r}-${N.key}`,
                  x1: "0",
                  x2: "0",
                  y1: "0",
                  y2: "1",
                  children: [
                    i.jsx("stop", {
                      offset: "0%",
                      style: { stopColor: `rgb(var(${tl[N.tone].v}))` },
                      stopOpacity: "0.28",
                    }),
                    i.jsx("stop", {
                      offset: "100%",
                      style: { stopColor: `rgb(var(${tl[N.tone].v}))` },
                      stopOpacity: "0",
                    }),
                  ],
                },
                N.key,
              ),
            ),
          }),
          m.map((N) =>
            i.jsxs(
              "g",
              {
                children: [
                  i.jsx("line", {
                    x1: z.l,
                    x2: p - z.r,
                    y1: B(N),
                    y2: B(N),
                    className: "stroke-line",
                    strokeDasharray: "3 4",
                  }),
                  i.jsx("text", {
                    x: z.l - 8,
                    y: B(N) + 3,
                    textAnchor: "end",
                    className: "fill-muted text-[10px]",
                    children: ae(N),
                  }),
                ],
              },
              N,
            ),
          ),
          c.map((N, U) =>
            c.length <= 8 || U % Math.ceil(c.length / 6) === 0
              ? i.jsx(
                  "text",
                  {
                    x: O(U),
                    y: d - 8,
                    textAnchor: "middle",
                    className: "fill-muted text-[10px]",
                    children: N0(N.date),
                  },
                  N.id,
                )
              : null,
          ),
          o.map((N) => {
            const U = c
                .map(
                  (ne, V) =>
                    `${V ? "L" : "M"}${O(V).toFixed(1)},${B(ne[N.key]).toFixed(1)}`,
                )
                .join(" "),
              Y = `${U} L${O(c.length - 1).toFixed(1)},${B(0)} L${O(0).toFixed(1)},${B(0)} Z`;
            return i.jsxs(
              "g",
              {
                children: [
                  c.length > 1 &&
                    i.jsx("path", { d: Y, fill: `url(#${r}-${N.key})` }),
                  c.length > 1 &&
                    i.jsx("path", {
                      d: U,
                      fill: "none",
                      strokeWidth: "2.2",
                      strokeLinejoin: "round",
                      strokeLinecap: "round",
                      className: tl[N.tone].stroke,
                    }),
                  c.map((ne, V) =>
                    i.jsx(
                      "circle",
                      {
                        cx: O(V),
                        cy: B(ne[N.key]),
                        r: h === V || c.length === 1 ? 4.5 : 2.6,
                        className: `${tl[N.tone].fill} stroke-surface`,
                        strokeWidth: "1.5",
                      },
                      ne.id,
                    ),
                  ),
                ],
              },
              N.key,
            );
          }),
          h !== null &&
            i.jsx("line", {
              x1: O(h),
              x2: O(h),
              y1: z.t,
              y2: z.t + M,
              className: "stroke-muted/50",
              strokeDasharray: "2 3",
            }),
        ],
      }),
      R &&
        h !== null &&
        i.jsxs("div", {
          className:
            "card pointer-events-none absolute top-2 z-10 min-w-40 px-3 py-2 text-xs",
          style: {
            left: `${(O(h) / p) * 100}%`,
            transform: `translateX(${h > c.length / 2 ? "-105%" : "5%"})`,
          },
          children: [
            i.jsx("div", { className: "mb-1 font-medium", children: R.label }),
            i.jsx("div", {
              className: "mb-1.5 text-muted",
              children: N0(R.date),
            }),
            o.map((N) =>
              i.jsxs(
                "div",
                {
                  className: "flex items-center justify-between gap-4",
                  children: [
                    i.jsxs("span", {
                      className: "flex items-center gap-1.5",
                      children: [
                        i.jsx("span", {
                          className: `h-2 w-2 rounded-full ${tl[N.tone].bg}`,
                        }),
                        N.label,
                      ],
                    }),
                    i.jsx("span", { className: "num", children: ae(R[N.key]) }),
                  ],
                },
                N.key,
              ),
            ),
          ],
        }),
      i.jsx("ul", {
        className: "mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-muted",
        children: o.map((N) =>
          i.jsxs(
            "li",
            {
              className: "flex items-center gap-1.5",
              children: [
                i.jsx("span", {
                  className: `h-2 w-2 rounded-full ${tl[N.tone].bg}`,
                }),
                N.label,
              ],
            },
            N.key,
          ),
        ),
      }),
    ],
  });
}
function Ex({ values: c, tone: o }) {
  if (c.length < 2) return null;
  const d = 96,
    r = 28,
    h = Math.min(...c),
    p = Math.max(...c) - h || 1,
    z = c
      .map(
        (C, M) =>
          `${M ? "L" : "M"}${((M / (c.length - 1)) * d).toFixed(1)},${(r - 3 - ((C - h) / p) * (r - 6)).toFixed(1)}`,
      )
      .join(" ");
  return i.jsx("svg", {
    viewBox: `0 0 ${d} ${r}`,
    className: "h-7 w-24",
    "aria-hidden": "true",
    children: i.jsx("path", {
      d: z,
      fill: "none",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: tl[o].stroke,
    }),
  });
}
function nv({ value: c, tone: o, label: d }) {
  const r = Math.max(0, Math.min(100, Math.round(c * 100)));
  return i.jsx("div", {
    role: "meter",
    "aria-label": d,
    "aria-valuemin": 0,
    "aria-valuemax": 100,
    "aria-valuenow": r,
    className: "h-2 w-full overflow-hidden rounded-full bg-raised",
    children: i.jsx("div", {
      className: `h-full rounded-full ${tl[o].bg}`,
      style: { width: `${r}%` },
    }),
  });
}
function Lu({ name: c }) {
  const o = [...c].reduce((d, r) => (d * 31 + r.charCodeAt(0)) % 360, 7);
  return i.jsx("span", {
    "aria-hidden": "true",
    className:
      "grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-semibold uppercase text-white/95",
    style: {
      background: `linear-gradient(135deg, hsl(${o} 65% 52%), hsl(${(o + 40) % 360} 70% 42%))`,
    },
    children: c.replace(/[^a-z0-9]/gi, "").charAt(0) || "?",
  });
}
function Ga({ username: c }) {
  const o = Qu(c),
    d = i.jsxs("span", {
      className: "truncate font-medium",
      children: ["@", c],
    });
  return o
    ? i.jsxs("a", {
        href: o,
        target: "_blank",
        rel: "noopener noreferrer",
        className:
          "group inline-flex min-w-0 items-center gap-1.5 hover:text-brand",
        children: [
          d,
          i.jsx(D0, {
            size: 12,
            className: "shrink-0 opacity-0 transition group-hover:opacity-100",
            "aria-hidden": "true",
          }),
          i.jsx("span", {
            className: "sr-only",
            children: "(abre o perfil no Instagram em nova aba)",
          }),
        ],
      })
    : d;
}
const O0 = {
  pending: { tone: "warn", text: "Na fila" },
  done: { tone: "ok", text: "Removido" },
  kept: { tone: "neutral", text: "Mantido" },
};
function Tx({
  rows: c,
  selected: o,
  onToggle: d,
  onTogglePage: r,
  protectedSet: h,
  queueMap: E,
  canQueue: p,
  onProtect: z,
  onQueue: C,
  dateLabel: M,
}) {
  const j = c.length > 0 && c.every((O) => o.has(O.username)),
    m = c.some((O) => o.has(O.username));
  return i.jsxs("div", {
    className: "card overflow-hidden",
    children: [
      i.jsxs("div", {
        className:
          "flex items-center gap-3 border-b border-line bg-raised/50 px-4 py-2.5 text-xs font-medium uppercase tracking-wide text-muted",
        children: [
          i.jsx(T0, {
            checked: j,
            indeterminate: m,
            onChange: (O) =>
              r(
                c.map((B) => B.username),
                O,
              ),
            label: "Selecionar todos desta página",
          }),
          i.jsx("span", { className: "flex-1", children: "Perfil" }),
          i.jsx("span", { className: "hidden w-32 sm:block", children: M }),
          i.jsx("span", { className: "w-20 text-right", children: "Ações" }),
        ],
      }),
      i.jsx("ul", {
        className: "divide-y divide-line",
        children: c.map((O) => {
          const B = h.has(O.username),
            R = E.get(O.username);
          return i.jsxs(
            "li",
            {
              className: ll(
                "flex items-center gap-3 px-4 py-2.5 transition hover:bg-raised/40",
                o.has(O.username) && "bg-brand/5",
              ),
              children: [
                i.jsx(T0, {
                  checked: o.has(O.username),
                  onChange: (N) => d(O.username, N),
                  label: `Selecionar @${O.username}`,
                }),
                i.jsx(Lu, { name: O.username }),
                i.jsxs("div", {
                  className:
                    "flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-1 text-sm",
                  children: [
                    i.jsx(Ga, { username: O.username }),
                    B &&
                      i.jsxs(xl, {
                        tone: "brand",
                        children: [i.jsx(yl, { size: 11 }), " Protegido"],
                      }),
                    R && i.jsx(xl, { tone: O0[R].tone, children: O0[R].text }),
                  ],
                }),
                i.jsx("span", {
                  className: "num hidden w-32 text-xs text-muted sm:block",
                  children: cx(Bu(O)),
                }),
                i.jsxs("div", {
                  className: "flex w-20 justify-end gap-1",
                  children: [
                    i.jsx("button", {
                      type: "button",
                      onClick: () => z(O.username, !B),
                      title: B
                        ? "Remover proteção"
                        : "Proteger (nunca remover)",
                      "aria-label": B
                        ? `Remover proteção de @${O.username}`
                        : `Proteger @${O.username}`,
                      className: ll(
                        "rounded-lg p-1.5 hover:bg-raised",
                        B ? "text-brand" : "text-muted hover:text-ink",
                      ),
                      children: B
                        ? i.jsx(yl, { size: 16 })
                        : i.jsx(Uy, { size: 16 }),
                    }),
                    p &&
                      i.jsx("button", {
                        type: "button",
                        disabled: B,
                        onClick: () => C(O.username, R !== "pending"),
                        title: B
                          ? "Perfis protegidos não entram na fila"
                          : R === "pending"
                            ? "Tirar da fila de revisão"
                            : "Adicionar à fila de revisão",
                        "aria-label":
                          R === "pending"
                            ? `Tirar @${O.username} da fila`
                            : `Adicionar @${O.username} à fila de revisão`,
                        className:
                          "rounded-lg p-1.5 text-muted hover:bg-raised hover:text-ink disabled:cursor-not-allowed disabled:opacity-30",
                        children:
                          R === "pending"
                            ? i.jsx(_y, { size: 16 })
                            : i.jsx(q0, { size: 16 }),
                      }),
                  ],
                }),
              ],
            },
            O.username,
          );
        }),
      }),
    ],
  });
}
function br({ value: c, goodWhenUp: o = !0 }) {
  if (!c)
    return i.jsx("span", {
      className: "text-xs text-muted",
      children: "sem variação",
    });
  const d = c > 0,
    r = d === o,
    h = d ? Ny : Sy;
  return i.jsxs("span", {
    className: `num inline-flex items-center gap-0.5 text-xs font-medium ${r ? "text-ok" : "text-bad"}`,
    children: [
      i.jsx(h, { size: 13, "aria-hidden": "true" }),
      d ? "+" : "−",
      ae(Math.abs(c)),
      i.jsx("span", {
        className: "sr-only",
        children: " desde a análise anterior",
      }),
    ],
  });
}
function Ec({
  icon: c,
  label: o,
  value: d,
  tone: r,
  delta: h,
  spark: E,
  onClick: p,
  hint: z,
}) {
  const C = i.jsxs(i.Fragment, {
      children: [
        i.jsxs("div", {
          className: "flex items-center justify-between",
          children: [
            i.jsx("span", {
              className: `grid h-9 w-9 place-items-center rounded-xl bg-raised ${tl[r].text}`,
              children: c,
            }),
            E && i.jsx(Ex, { values: E, tone: r }),
          ],
        }),
        i.jsx("div", {
          className: "num mt-4 text-3xl font-semibold tracking-tight",
          children: d,
        }),
        i.jsx("div", { className: "mt-1 text-sm text-muted", children: o }),
        i.jsxs("div", {
          className: "mt-2 flex min-h-5 items-center gap-2",
          children: [
            h,
            z &&
              i.jsx("span", { className: "text-xs text-muted", children: z }),
          ],
        }),
      ],
    }),
    M = "card card-pad block w-full text-left";
  return p
    ? i.jsx("button", {
        type: "button",
        onClick: p,
        className: `${M} transition hover:border-brand/50`,
        children: C,
      })
    : i.jsx("div", { className: M, children: C });
}
function zx() {
  const { current: c, data: o, dispatch: d, protectedSet: r } = Hl(),
    h = Yn(),
    E = L.useMemo(() => Q0(o.snapshots), [o.snapshots]);
  if (!c)
    return i.jsxs(i.Fragment, {
      children: [
        i.jsx(pl, {
          title: "Painel",
          subtitle:
            "Estatísticas e gráficos da sua conta, calculados no seu navegador.",
        }),
        i.jsxs(Ln, {
          icon: i.jsx(Ar, { size: 22 }),
          title: "Comece importando seus arquivos",
          action: i.jsxs(i.Fragment, {
            children: [
              i.jsxs(te, {
                variant: "primary",
                onClick: () => Kt("import"),
                children: [
                  i.jsx(Vu, { size: 16 }),
                  " Importar arquivos oficiais",
                ],
              }),
              i.jsxs(te, {
                onClick: () => {
                  (hx().forEach((R) =>
                    d({ type: "ADD_SNAPSHOT", snapshot: { ...R, id: Mr() } }),
                  ),
                    h(
                      "Dados fictícios carregados. Você pode apagá-los em Histórico.",
                    ));
                },
                children: [
                  i.jsx(Ar, { size: 16 }),
                  " Experimentar com dados fictícios",
                ],
              }),
            ],
          }),
          children: [
            "No Instagram, vá em Configurações › Central de Contas › Suas informações e permissões › Baixar suas informações, escolha ",
            i.jsx("b", { children: "Seguidores e seguindo" }),
            " em formato ",
            i.jsx("b", { children: "JSON" }),
            " e intervalo ",
            i.jsx("b", { children: "Desde o início" }),
            ".",
          ],
        }),
      ],
    });
  const { analysis: p, snapshot: z, previous: C } = c,
    M = C ? tv(C, z) : null,
    j = o.queue.filter((R) => R.status === "pending").length,
    m = F0(o.queue),
    O = (R) => E.map((N) => N[R]).slice(-8),
    B = C && E.length > 1 ? E[E.length - 2] : null;
  return i.jsxs(i.Fragment, {
    children: [
      i.jsx(pl, {
        title: "Painel",
        subtitle: i.jsxs(i.Fragment, {
          children: [
            z.label,
            " · salva em ",
            qn(z.createdAt),
            z.exportedAt &&
              i.jsxs(i.Fragment, {
                children: [" · exportação de ", qn(z.exportedAt)],
              }),
          ],
        }),
        actions: i.jsxs(i.Fragment, {
          children: [
            i.jsxs(te, {
              onClick: () =>
                ma(
                  `relatorio-${Ya()}.json`,
                  bx(z, p, {
                    protectedSet: r,
                    queue: new Map(o.queue.map((R) => [R.username, R.status])),
                  }),
                  "application/json",
                ),
              children: [i.jsx(Ba, { size: 16 }), " Relatório JSON"],
            }),
            i.jsxs(te, {
              variant: "primary",
              onClick: () => Kt("import"),
              children: [i.jsx(Vu, { size: 16 }), " Nova análise"],
            }),
          ],
        }),
      }),
      i.jsxs("section", {
        "aria-label": "Indicadores",
        className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
        children: [
          i.jsx(Ec, {
            icon: i.jsx(Yy, { size: 18 }),
            label: "Seguidores",
            value: ae(p.followersCount),
            tone: "c2",
            spark: O("followers"),
            delta: B && i.jsx(br, { value: p.followersCount - B.followers }),
          }),
          i.jsx(Ec, {
            icon: i.jsx(G0, { size: 18 }),
            label: "Seguindo",
            value: ae(p.followingCount),
            tone: "brand",
            spark: O("following"),
            delta:
              B &&
              i.jsx(br, {
                value: p.followingCount - B.following,
                goodWhenUp: !1,
              }),
          }),
          i.jsx(Ec, {
            icon: i.jsx(Y0, { size: 18 }),
            label: "Não seguem de volta (exportação)",
            value: ae(p.notFollowingBack.length),
            tone: "c3",
            spark: O("notFollowingBack"),
            delta:
              B &&
              i.jsx(br, {
                value: p.notFollowingBack.length - B.notFollowingBack,
                goodWhenUp: !1,
              }),
            onClick: () => Kt("notFollowingBack"),
          }),
          i.jsx(Ec, {
            icon: i.jsx(B0, { size: 18 }),
            label: "Reciprocidade",
            value: ox(p.reciprocity, 1),
            tone: "c1",
            hint: "de quem você segue, segue você",
            onClick: () => Kt("mutual"),
          }),
        ],
      }),
      i.jsxs("section", {
        className: "mt-4 grid gap-4 lg:grid-cols-5",
        children: [
          i.jsxs("div", {
            className: "card card-pad lg:col-span-2",
            children: [
              i.jsx("h2", {
                className: "mb-4 text-sm font-semibold",
                children: "Composição",
              }),
              i.jsx(Nx, {
                centerValue: ae(
                  p.mutual.length + p.notFollowingBack.length + p.fans.length,
                ),
                centerLabel: "perfis únicos",
                segments: [
                  { label: "Mútuos", value: p.mutual.length, tone: "c1" },
                  {
                    label: "Não seguem de volta",
                    value: p.notFollowingBack.length,
                    tone: "c3",
                  },
                  { label: "Eu não sigo", value: p.fans.length, tone: "c2" },
                ],
              }),
            ],
          }),
          i.jsxs("div", {
            className: "card card-pad lg:col-span-3",
            children: [
              i.jsx("h2", {
                className: "mb-4 text-sm font-semibold",
                children: "Evolução entre análises",
              }),
              E.length > 1
                ? i.jsx(av, {
                    points: E,
                    series: [
                      { key: "followers", label: "Seguidores", tone: "c2" },
                      { key: "following", label: "Seguindo", tone: "brand" },
                      {
                        key: "notFollowingBack",
                        label: "Não seguem de volta",
                        tone: "c3",
                      },
                    ],
                  })
                : i.jsx("div", {
                    className:
                      "grid h-52 place-items-center text-center text-sm text-muted",
                    children: i.jsx("p", {
                      className: "max-w-xs",
                      children:
                        "Importe uma nova exportação mais tarde para acompanhar a evolução ao longo do tempo.",
                    }),
                  }),
            ],
          }),
        ],
      }),
      i.jsxs("section", {
        className: "mt-4 grid gap-4 lg:grid-cols-3",
        children: [
          i.jsxs("div", {
            className: "card card-pad",
            children: [
              i.jsx("h2", {
                className: "mb-3 text-sm font-semibold",
                children: "Mudanças desde a análise anterior",
              }),
              M
                ? i.jsxs("dl", {
                    className: "space-y-3 text-sm",
                    children: [
                      [
                        ["Novos seguidores", M.newFollowers, "text-ok"],
                        [
                          "Deixaram de seguir você",
                          M.lostFollowers,
                          "text-bad",
                        ],
                      ].map(([R, N, U]) =>
                        i.jsxs(
                          "div",
                          {
                            children: [
                              i.jsxs("dt", {
                                className: "flex items-center justify-between",
                                children: [
                                  i.jsx("span", {
                                    className: "text-muted",
                                    children: R,
                                  }),
                                  i.jsx("span", {
                                    className: `num font-semibold ${U}`,
                                    children: ae(N.length),
                                  }),
                                ],
                              }),
                              i.jsxs("dd", {
                                className:
                                  "mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs",
                                children: [
                                  N.slice(0, 5).map((Y) =>
                                    i.jsx(Ga, { username: Y }, Y),
                                  ),
                                  N.length > 5 &&
                                    i.jsxs("span", {
                                      className: "text-muted",
                                      children: ["+", N.length - 5],
                                    }),
                                ],
                              }),
                            ],
                          },
                          R,
                        ),
                      ),
                      i.jsx(te, {
                        small: !0,
                        variant: "ghost",
                        onClick: () => Kt("history"),
                        children: "Ver comparação completa",
                      }),
                    ],
                  })
                : i.jsx("p", {
                    className: "text-sm text-muted",
                    children:
                      "Esta é a primeira análise salva. As diferenças aparecem a partir da segunda.",
                  }),
            ],
          }),
          i.jsxs("div", {
            className: "card card-pad",
            children: [
              i.jsx("h2", {
                className: "mb-3 text-sm font-semibold",
                children: "Mais tempo sem retorno",
              }),
              i.jsx("p", {
                className: "mb-3 text-xs text-muted",
                children: "Quem você segue há mais tempo e não segue de volta.",
              }),
              i.jsxs("ol", {
                className: "space-y-2 text-sm",
                children: [
                  [...p.notFollowingBack]
                    .filter((R) => R.iFollowSince)
                    .sort(
                      (R, N) => (R.iFollowSince ?? 0) - (N.iFollowSince ?? 0),
                    )
                    .slice(0, 6)
                    .map((R) =>
                      i.jsxs(
                        "li",
                        {
                          className: "flex items-center justify-between gap-2",
                          children: [
                            i.jsx(Ga, { username: R.username }),
                            i.jsx("span", {
                              className: "num shrink-0 text-xs text-muted",
                              children: R.iFollowSince
                                ? new Date(
                                    R.iFollowSince * 1e3,
                                  ).toLocaleDateString("pt-BR", {
                                    month: "short",
                                    year: "numeric",
                                  })
                                : "",
                            }),
                          ],
                        },
                        R.username,
                      ),
                    ),
                  p.notFollowingBack.every((R) => !R.iFollowSince) &&
                    i.jsx("li", {
                      className: "text-muted",
                      children: "Sem datas nos arquivos importados.",
                    }),
                ],
              }),
            ],
          }),
          i.jsxs("div", {
            className: "card card-pad",
            children: [
              i.jsx("h2", {
                className: "mb-3 text-sm font-semibold",
                children: "Resumo de ações",
              }),
              i.jsxs("ul", {
                className: "space-y-3.5 text-sm",
                children: [
                  i.jsxs("li", {
                    className: "flex items-center justify-between",
                    children: [
                      i.jsx("span", {
                        className: "text-muted",
                        children: "Perfis protegidos",
                      }),
                      i.jsx("button", {
                        type: "button",
                        className: "num font-semibold hover:text-brand",
                        onClick: () => Kt("protected"),
                        children: ae(o.protectedList.length),
                      }),
                    ],
                  }),
                  i.jsxs("li", {
                    className: "flex items-center justify-between",
                    children: [
                      i.jsx("span", {
                        className: "text-muted",
                        children: "Na fila de revisão",
                      }),
                      i.jsx("button", {
                        type: "button",
                        className: "num font-semibold hover:text-brand",
                        onClick: () => Kt("queue"),
                        children: ae(j),
                      }),
                    ],
                  }),
                  i.jsxs("li", {
                    children: [
                      i.jsxs("div", {
                        className: "mb-1.5 flex items-center justify-between",
                        children: [
                          i.jsx("span", {
                            className: "text-muted",
                            children: "Marcados hoje",
                          }),
                          i.jsxs("span", {
                            className: "num font-semibold",
                            children: [m, " / ", o.settings.dailyLimit],
                          }),
                        ],
                      }),
                      i.jsx(nv, {
                        value: m / o.settings.dailyLimit,
                        tone: m >= o.settings.dailyLimit ? "c3" : "c1",
                        label: "Uso do limite diário",
                      }),
                    ],
                  }),
                  i.jsxs("li", {
                    className: "flex items-center justify-between",
                    children: [
                      i.jsx("span", {
                        className: "text-muted",
                        children: "Seguidores ÷ seguindo",
                      }),
                      i.jsx("span", {
                        className: "num font-semibold",
                        children: p.ratio.toFixed(2).replace(".", ","),
                      }),
                    ],
                  }),
                  i.jsxs("li", {
                    className: "flex items-center justify-between",
                    children: [
                      i.jsx("span", {
                        className: "text-muted",
                        children: "Análises salvas",
                      }),
                      i.jsx("span", {
                        className: "num font-semibold",
                        children: o.snapshots.length,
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
  });
}
const wr = {
  query: "",
  sort: "az",
  protectedMode: "all",
  queueMode: "all",
  hideReviewed: !1,
  pattern: "any",
  from: "",
  to: "",
  noDate: !1,
};
function Ax(c) {
  return c
    .toLowerCase()
    .replace(/@/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .map((o) =>
      o.startsWith("-") && o.length > 1
        ? { text: o.slice(1), mode: "exclude" }
        : o.startsWith("^") && o.length > 1
          ? { text: o.slice(1), mode: "prefix" }
          : o.endsWith("$") && o.length > 1
            ? { text: o.slice(0, -1), mode: "suffix" }
            : { text: o, mode: "contains" },
    );
}
function Ox(c, o) {
  return o.every((d) => {
    switch (d.mode) {
      case "exclude":
        return !c.includes(d.text);
      case "prefix":
        return c.startsWith(d.text);
      case "suffix":
        return c.endsWith(d.text);
      default:
        return c.includes(d.text);
    }
  });
}
function _x(c, o) {
  switch (o) {
    case "digits":
      return /\d/.test(c);
    case "noDigits":
      return !/\d/.test(c);
    case "underscore":
      return c.includes("_");
    case "dot":
      return c.includes(".");
    default:
      return !0;
  }
}
const Cx = (c) => Date.parse(`${c}T00:00:00`) / 1e3,
  Mx = (c) => Date.parse(`${c}T23:59:59`) / 1e3;
function _0(c, o) {
  return c === "all" || (c === "only" ? o : !o);
}
function wx(c, o, d) {
  const r = Ax(o.query),
    h = o.from ? Cx(o.from) : void 0,
    E = o.to ? Mx(o.to) : void 0,
    p = c.filter((M) => {
      if (
        !Ox(M.username, r) ||
        !_x(M.username, o.pattern) ||
        !_0(o.protectedMode, d.protectedSet.has(M.username))
      )
        return !1;
      const j = d.queue.get(M.username);
      if (
        !_0(o.queueMode, j === "pending") ||
        (o.hideReviewed && (j === "done" || j === "kept"))
      )
        return !1;
      const m = Bu(M);
      return !(
        (o.noDate && m !== void 0) ||
        (h !== void 0 && (m === void 0 || m < h)) ||
        (E !== void 0 && (m === void 0 || m > E))
      );
    }),
    z = (M, j) => M.username.localeCompare(j.username),
    C = (M, j, m) => {
      const O = Bu(M),
        B = Bu(j);
      return O === void 0 && B === void 0
        ? z(M, j)
        : O === void 0
          ? 1
          : B === void 0
            ? -1
            : O === B
              ? z(M, j)
              : (O - B) * m;
    };
  switch (o.sort) {
    case "za":
      return p.sort((M, j) => z(j, M));
    case "recent":
      return p.sort((M, j) => C(M, j, -1));
    case "oldest":
      return p.sort((M, j) => C(M, j, 1));
    default:
      return p.sort(z);
  }
}
function Dx(c) {
  let o = 0;
  return (
    c.query.trim() && o++,
    c.protectedMode !== "all" && o++,
    c.queueMode !== "all" && o++,
    c.hideReviewed && o++,
    c.pattern !== "any" && o++,
    (c.from || c.to) && o++,
    c.noDate && o++,
    o
  );
}
function Rx({ value: c, onChange: o, withQueue: d }) {
  const r = (h, E) => o({ ...c, [h]: E });
  return i.jsxs("div", {
    className: "card grid gap-4 p-4 sm:grid-cols-2 lg:grid-cols-4",
    children: [
      i.jsxs("div", {
        children: [
          i.jsx("label", {
            className: "label",
            htmlFor: "f-pattern",
            children: "Formato do nome",
          }),
          i.jsxs("select", {
            id: "f-pattern",
            className: "input",
            value: c.pattern,
            onChange: (h) => r("pattern", h.target.value),
            children: [
              i.jsx("option", { value: "any", children: "Qualquer" }),
              i.jsx("option", { value: "digits", children: "Contém números" }),
              i.jsx("option", { value: "noDigits", children: "Sem números" }),
              i.jsx("option", { value: "underscore", children: "Contém _" }),
              i.jsx("option", { value: "dot", children: "Contém ponto" }),
            ],
          }),
        ],
      }),
      i.jsxs("div", {
        children: [
          i.jsx("label", {
            className: "label",
            htmlFor: "f-prot",
            children: "Perfis protegidos",
          }),
          i.jsxs("select", {
            id: "f-prot",
            className: "input",
            value: c.protectedMode,
            onChange: (h) => r("protectedMode", h.target.value),
            children: [
              i.jsx("option", { value: "all", children: "Mostrar todos" }),
              i.jsx("option", {
                value: "hide",
                children: "Ocultar protegidos",
              }),
              i.jsx("option", { value: "only", children: "Só protegidos" }),
            ],
          }),
        ],
      }),
      d &&
        i.jsxs("div", {
          children: [
            i.jsx("label", {
              className: "label",
              htmlFor: "f-queue",
              children: "Fila de revisão",
            }),
            i.jsxs("select", {
              id: "f-queue",
              className: "input",
              value: c.queueMode,
              onChange: (h) => r("queueMode", h.target.value),
              children: [
                i.jsx("option", { value: "all", children: "Mostrar todos" }),
                i.jsx("option", { value: "hide", children: "Fora da fila" }),
                i.jsx("option", { value: "only", children: "Só na fila" }),
              ],
            }),
          ],
        }),
      i.jsxs("div", {
        children: [
          i.jsx("label", {
            className: "label",
            htmlFor: "f-from",
            children: "Data de referência: de",
          }),
          i.jsx("input", {
            id: "f-from",
            type: "date",
            className: "input",
            value: c.from,
            onChange: (h) => r("from", h.target.value),
          }),
        ],
      }),
      i.jsxs("div", {
        children: [
          i.jsx("label", {
            className: "label",
            htmlFor: "f-to",
            children: "até",
          }),
          i.jsx("input", {
            id: "f-to",
            type: "date",
            className: "input",
            value: c.to,
            onChange: (h) => r("to", h.target.value),
          }),
        ],
      }),
      i.jsxs("div", {
        className:
          "flex flex-col justify-end gap-3 sm:col-span-2 lg:col-span-2",
        children: [
          i.jsx(E0, {
            checked: c.noDate,
            onChange: (h) => r("noDate", h),
            label: "Só perfis sem data conhecida",
          }),
          d &&
            i.jsx(E0, {
              checked: c.hideReviewed,
              onChange: (h) => r("hideReviewed", h),
              label: "Ocultar já revisados (removidos/mantidos)",
            }),
        ],
      }),
      i.jsx("div", {
        className: "flex items-end justify-end sm:col-span-2 lg:col-span-4",
        children: i.jsxs(te, {
          small: !0,
          variant: "ghost",
          onClick: () => o({ ...wr, sort: c.sort }),
          children: [i.jsx(Dy, { size: 14 }), " Limpar filtros"],
        }),
      }),
    ],
  });
}
const C0 = {
    notFollowingBack: {
      subtitle:
        "Perfis da exportação que você segue e que não seguem você de volta. Consulte os resultados online acima antes de enviar à fila.",
      dateLabel: "Você segue desde",
    },
    fans: {
      subtitle: "Perfis que seguem você e que você não segue.",
      dateLabel: "Segue você desde",
    },
    mutual: {
      subtitle: "Perfis que você segue e que seguem você de volta.",
      dateLabel: "Você segue desde",
    },
  },
  Ux = [50, 100, 250];
function Hx({ category: c }) {
  const { current: o, protectedSet: d, queueMap: r, dispatch: h } = Hl(),
    E = Yn(),
    [p, z] = L.useState(wr),
    [C, M] = L.useState(!1),
    [j, m] = L.useState(new Set()),
    [O, B] = L.useState(0),
    [R, N] = L.useState(50),
    [U, Y] = L.useState(!1),
    ne = c !== "fans";
  L.useEffect(() => {
    (z(wr), m(new Set()), B(0), M(!1));
  }, [c]);
  const V = L.useMemo(() => (o ? Qy(o.analysis, c) : []), [o, c]),
    re = L.useMemo(() => wx(V, p, { protectedSet: d, queue: r }), [V, p, d, r]),
    He = Math.max(1, Math.ceil(re.length / R)),
    ue = Math.min(O, He - 1),
    ie = re.slice(ue * R, ue * R + R),
    Q = Dx(p);
  if ((L.useEffect(() => B(0), [p, R]), !o))
    return i.jsxs(i.Fragment, {
      children: [
        i.jsx(pl, { title: Or[c] }),
        i.jsx(Ln, {
          icon: i.jsx(Vu, { size: 22 }),
          title: "Nenhuma análise ainda",
          action: i.jsx(te, {
            variant: "primary",
            onClick: () => Kt("import"),
            children: "Importar arquivos",
          }),
          children:
            "Importe os arquivos oficiais do Instagram para ver esta lista.",
        }),
      ],
    });
  const Se = { protectedSet: d, queue: r },
    Me = re.filter((J) => j.has(J.username)),
    xe = (J, q) =>
      m((Z) => {
        const F = new Set(Z);
        return (J.forEach((ce) => (q ? F.add(ce) : F.delete(ce))), F);
      }),
    Qe = (J, q) => {
      const Z = q === "selection" ? Me : re,
        F = q === "selection" ? "selection" : c,
        ce = `${c}-${q === "selection" ? "selecao" : "filtrado"}-${Ya()}`;
      (J === "csv"
        ? ma(`${ce}.csv`, xx(Z, F, Se), "text/csv")
        : ma(`${ce}.json`, px(Z, F, Se), "application/json"),
        E(`${ae(Z.length)} perfis exportados.`),
        Y(!1));
    },
    pt = (J) => {
      (h({ type: "PROTECT", usernames: J, now: new Date().toISOString() }),
        E(`${ae(J.length)} perfil(is) protegido(s).`));
    },
    Ut = (J) => {
      const q = J.filter((F) => !d.has(F) && r.get(F) !== "pending");
      h({ type: "QUEUE_ADD", usernames: J, now: new Date().toISOString() });
      const Z = J.length - q.length;
      E(
        `${ae(q.length)} adicionado(s) à fila.${Z ? ` ${Z} ignorado(s) (protegidos ou já na fila).` : ""}`,
        q.length ? "ok" : "warn",
      );
    };
  return i.jsxs(i.Fragment, {
    children: [
      i.jsx(pl, {
        title: Or[c],
        subtitle: C0[c].subtitle,
        actions: i.jsxs(i.Fragment, {
          children: [
            i.jsxs(xl, {
              tone: "brand",
              children: [ae(V.length), " no total"],
            }),
            i.jsxs("div", {
              className: "relative",
              children: [
                i.jsxs(te, {
                  onClick: () => Y((J) => !J),
                  "aria-expanded": U,
                  disabled: !re.length,
                  children: [i.jsx(Ba, { size: 16 }), " Exportar"],
                }),
                U &&
                  i.jsx("div", {
                    className:
                      "card absolute right-0 z-20 mt-2 w-60 overflow-hidden py-1 text-sm",
                    children: [
                      ["csv", "filtered", `CSV — ${ae(re.length)} filtrados`],
                      ["json", "filtered", `JSON — ${ae(re.length)} filtrados`],
                      ...(Me.length
                        ? [
                            [
                              "csv",
                              "selection",
                              `CSV — ${ae(Me.length)} selecionados`,
                            ],
                            [
                              "json",
                              "selection",
                              `JSON — ${ae(Me.length)} selecionados`,
                            ],
                          ]
                        : []),
                    ].map(([J, q, Z]) =>
                      i.jsx(
                        "button",
                        {
                          type: "button",
                          className:
                            "block w-full px-4 py-2 text-left hover:bg-raised",
                          onClick: () => Qe(J, q),
                          children: Z,
                        },
                        Z,
                      ),
                    ),
                  }),
              ],
            }),
          ],
        }),
      }),
      i.jsxs("div", {
        className: "mb-3 flex flex-wrap items-center gap-2",
        children: [
          i.jsxs("div", {
            className: "relative min-w-60 flex-1",
            children: [
              i.jsx(zr, {
                size: 16,
                className:
                  "pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted",
                "aria-hidden": "true",
              }),
              i.jsx("input", {
                className: "input pl-9",
                placeholder: "Buscar… (ana  -loja  ^ana  fit$)",
                "aria-label": "Buscar perfis",
                value: p.query,
                onChange: (J) => z({ ...p, query: J.target.value }),
              }),
            ],
          }),
          i.jsxs("select", {
            "aria-label": "Ordenar",
            className: "input w-auto",
            value: p.sort,
            onChange: (J) => z({ ...p, sort: J.target.value }),
            children: [
              i.jsx("option", { value: "az", children: "Nome A→Z" }),
              i.jsx("option", { value: "za", children: "Nome Z→A" }),
              i.jsx("option", { value: "recent", children: "Mais recentes" }),
              i.jsx("option", { value: "oldest", children: "Mais antigos" }),
            ],
          }),
          i.jsxs(te, {
            onClick: () => M((J) => !J),
            "aria-expanded": C,
            children: [
              i.jsx(qy, { size: 16 }),
              " Filtros",
              Q > 0 &&
                i.jsx("span", {
                  className:
                    "grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-[11px] font-semibold text-white",
                  children: Q,
                }),
            ],
          }),
        ],
      }),
      i.jsxs("p", {
        className: "mb-3 flex items-center gap-1.5 text-xs text-muted",
        children: [
          i.jsx(U0, { size: 12 }),
          " Na busca: ",
          i.jsx("code", { children: "-termo" }),
          " exclui, ",
          i.jsx("code", { children: "^início" }),
          " e ",
          i.jsx("code", { children: "fim$" }),
          " filtram pelo começo ou final do nome.",
        ],
      }),
      C &&
        i.jsx("div", {
          className: "mb-4",
          children: i.jsx(Rx, { value: p, onChange: z, withQueue: ne }),
        }),
      j.size > 0 &&
        i.jsxs("div", {
          className:
            "card sticky top-2 z-10 mb-3 flex flex-wrap items-center gap-2 border-brand/40 px-4 py-2.5 text-sm",
          children: [
            i.jsxs("span", {
              className: "font-medium",
              children: [ae(j.size), " selecionado(s)"],
            }),
            j.size < re.length &&
              i.jsxs("button", {
                type: "button",
                className: "text-brand hover:underline",
                onClick: () =>
                  xe(
                    re.map((J) => J.username),
                    !0,
                  ),
                children: ["Selecionar todos os ", ae(re.length), " filtrados"],
              }),
            i.jsx("span", { className: "flex-1" }),
            i.jsxs(te, {
              small: !0,
              onClick: () => pt([...j]),
              children: [i.jsx(yl, { size: 14 }), " Proteger"],
            }),
            ne &&
              i.jsxs(te, {
                small: !0,
                variant: "primary",
                onClick: () => Ut([...j]),
                children: [
                  i.jsx(q0, { size: 14 }),
                  " Adicionar à fila de revisão",
                ],
              }),
            i.jsxs(te, {
              small: !0,
              variant: "ghost",
              onClick: () => m(new Set()),
              "aria-label": "Limpar seleção",
              children: [i.jsx(V0, { size: 14 }), " Limpar"],
            }),
          ],
        }),
      re.length === 0
        ? i.jsx(Ln, {
            icon: i.jsx(zr, { size: 22 }),
            title: V.length ? "Nenhum perfil com esses filtros" : "Lista vazia",
            children: V.length
              ? "Ajuste a busca ou limpe os filtros."
              : "Não há perfis nesta categoria na análise mais recente.",
          })
        : i.jsxs(i.Fragment, {
            children: [
              i.jsx(Tx, {
                rows: ie,
                selected: j,
                onToggle: (J, q) => xe([J], q),
                onTogglePage: xe,
                protectedSet: d,
                queueMap: r,
                canQueue: ne,
                dateLabel: C0[c].dateLabel,
                onProtect: (J, q) =>
                  q ? pt([J]) : h({ type: "UNPROTECT", usernames: [J] }),
                onQueue: (J, q) =>
                  q ? Ut([J]) : h({ type: "QUEUE_REMOVE", usernames: [J] }),
              }),
              i.jsxs("div", {
                className:
                  "mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-muted",
                children: [
                  i.jsxs("span", {
                    className: "num",
                    children: [
                      ae(ue * R + 1),
                      "–",
                      ae(Math.min(re.length, (ue + 1) * R)),
                      " de ",
                      ae(re.length),
                    ],
                  }),
                  i.jsxs("div", {
                    className: "flex items-center gap-2",
                    children: [
                      i.jsx("select", {
                        "aria-label": "Itens por página",
                        className: "input w-auto py-1.5",
                        value: R,
                        onChange: (J) => N(Number(J.target.value)),
                        children: Ux.map((J) =>
                          i.jsxs(
                            "option",
                            { value: J, children: [J, " por página"] },
                            J,
                          ),
                        ),
                      }),
                      i.jsx(te, {
                        small: !0,
                        disabled: ue === 0,
                        onClick: () => B(ue - 1),
                        "aria-label": "Página anterior",
                        children: i.jsx(Ey, { size: 16 }),
                      }),
                      i.jsxs("span", {
                        className: "num",
                        children: [ue + 1, " / ", He],
                      }),
                      i.jsx(te, {
                        small: !0,
                        disabled: ue >= He - 1,
                        onClick: () => B(ue + 1),
                        "aria-label": "Próxima página",
                        children: i.jsx(Ty, { size: 16 }),
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
    ],
  });
}
function qx() {
  const { data: c, current: o, dispatch: d } = Hl(),
    r = Yn(),
    [h, E] = L.useState(""),
    [p, z] = L.useState(""),
    [C, M] = L.useState(""),
    j = L.useMemo(() => {
      const N = new Map();
      return (
        o &&
          (o.analysis.mutual.forEach((U) =>
            N.set(U.username, { label: "Mútuo", tone: "ok" }),
          ),
          o.analysis.notFollowingBack.forEach((U) =>
            N.set(U.username, { label: "Não segue de volta", tone: "bad" }),
          ),
          o.analysis.fans.forEach((U) =>
            N.set(U.username, { label: "Segue você", tone: "brand" }),
          )),
        N
      );
    }, [o]),
    m = L.useMemo(() => {
      const N = C.trim().toLowerCase().replace("@", "");
      return [...c.protectedList]
        .filter(
          (U) =>
            !N ||
            U.username.includes(N) ||
            (U.note ?? "").toLowerCase().includes(N),
        )
        .sort((U, Y) => U.username.localeCompare(Y.username));
    }, [c.protectedList, C]),
    O = () => {
      const N = h
          .split(/[\s,;]+/)
          .map(Ul)
          .filter((Y) => !!Y),
        U = h.split(/[\s,;]+/).filter(Boolean).length - N.length;
      if (!N.length) return r("Nenhum usuário válido encontrado.", "warn");
      (d({
        type: "PROTECT",
        usernames: N,
        note: p,
        now: new Date().toISOString(),
      }),
        r(
          `${ae(new Set(N).size)} perfil(is) protegido(s).${U ? ` ${U} item(ns) inválido(s) ignorado(s).` : ""}`,
        ),
        E(""),
        z(""));
    },
    B = () =>
      ma(
        `protegidos-${Ya()}.csv`,
        Cc(
          ["usuario", "nota", "protegido_em"],
          c.protectedList.map((N) => [
            N.username,
            N.note,
            N.addedAt.slice(0, 10),
          ]),
        ),
        "text/csv",
      ),
    R = () =>
      ma(
        `protegidos-${Ya()}.json`,
        JSON.stringify(c.protectedList, null, 2),
        "application/json",
      );
  return i.jsxs(i.Fragment, {
    children: [
      i.jsx(pl, {
        title: "Perfis protegidos",
        subtitle:
          "Perfis protegidos nunca entram na fila de revisão e podem ser ocultados das listas. A proteção vale para análises futuras.",
        actions: i.jsxs(i.Fragment, {
          children: [
            i.jsxs(te, {
              onClick: B,
              disabled: !c.protectedList.length,
              children: [i.jsx(Ba, { size: 16 }), " CSV"],
            }),
            i.jsxs(te, {
              onClick: R,
              disabled: !c.protectedList.length,
              children: [i.jsx(Ba, { size: 16 }), " JSON"],
            }),
          ],
        }),
      }),
      i.jsxs("div", {
        className: "card card-pad mb-5",
        children: [
          i.jsx("h2", {
            className: "mb-3 text-sm font-semibold",
            children: "Adicionar perfis",
          }),
          i.jsxs("div", {
            className: "grid gap-3 md:grid-cols-[1fr_16rem_auto]",
            children: [
              i.jsxs("div", {
                children: [
                  i.jsx("label", {
                    className: "label",
                    htmlFor: "p-users",
                    children: "Usuários (separe por espaço, vírgula ou linha)",
                  }),
                  i.jsx("textarea", {
                    id: "p-users",
                    rows: 2,
                    className: "input resize-y",
                    placeholder: "@amiga  cliente.loja  parceiro_1",
                    value: h,
                    onChange: (N) => E(N.target.value),
                  }),
                ],
              }),
              i.jsxs("div", {
                children: [
                  i.jsx("label", {
                    className: "label",
                    htmlFor: "p-note",
                    children: "Nota (opcional)",
                  }),
                  i.jsx("input", {
                    id: "p-note",
                    className: "input",
                    maxLength: 200,
                    value: p,
                    onChange: (N) => z(N.target.value),
                    placeholder: "Ex.: cliente, família",
                  }),
                ],
              }),
              i.jsx("div", {
                className: "flex items-end",
                children: i.jsxs(te, {
                  variant: "primary",
                  onClick: O,
                  disabled: !h.trim(),
                  children: [i.jsx(yl, { size: 16 }), " Proteger"],
                }),
              }),
            ],
          }),
        ],
      }),
      c.protectedList.length === 0
        ? i.jsx(Ln, {
            icon: i.jsx(yl, { size: 22 }),
            title: "Nenhum perfil protegido",
            children:
              "Proteja amigos, clientes e marcas que você quer manter, mesmo que não sigam de volta. Você também pode proteger direto nas listas.",
          })
        : i.jsxs(i.Fragment, {
            children: [
              i.jsxs("div", {
                className: "relative mb-3 max-w-sm",
                children: [
                  i.jsx(zr, {
                    size: 16,
                    className:
                      "pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted",
                    "aria-hidden": "true",
                  }),
                  i.jsx("input", {
                    className: "input pl-9",
                    placeholder: "Buscar nos protegidos",
                    "aria-label": "Buscar nos protegidos",
                    value: C,
                    onChange: (N) => M(N.target.value),
                  }),
                ],
              }),
              i.jsxs("div", {
                className: "card divide-y divide-line overflow-hidden",
                children: [
                  m.map((N) => {
                    const U = j.get(N.username);
                    return i.jsxs(
                      "div",
                      {
                        className:
                          "flex flex-wrap items-center gap-3 px-4 py-3",
                        children: [
                          i.jsx(Lu, { name: N.username }),
                          i.jsxs("div", {
                            className: "min-w-40 flex-1 text-sm",
                            children: [
                              i.jsxs("div", {
                                className: "flex flex-wrap items-center gap-2",
                                children: [
                                  i.jsx(Ga, { username: N.username }),
                                  U
                                    ? i.jsx(xl, {
                                        tone: U.tone,
                                        children: U.label,
                                      })
                                    : o &&
                                      i.jsx(xl, {
                                        children: "Fora das listas atuais",
                                      }),
                                ],
                              }),
                              i.jsxs("div", {
                                className: "text-xs text-muted",
                                children: ["desde ", qn(N.addedAt)],
                              }),
                            ],
                          }),
                          i.jsx("input", {
                            "aria-label": `Nota sobre @${N.username}`,
                            className: "input max-w-64 py-1.5",
                            placeholder: "Adicionar nota",
                            maxLength: 200,
                            defaultValue: N.note ?? "",
                            onBlur: (Y) =>
                              Y.target.value.trim() !== (N.note ?? "") &&
                              d({
                                type: "SET_NOTE",
                                username: N.username,
                                note: Y.target.value,
                              }),
                          }),
                          i.jsx(te, {
                            small: !0,
                            variant: "ghost",
                            "aria-label": `Remover proteção de @${N.username}`,
                            onClick: () =>
                              d({ type: "UNPROTECT", usernames: [N.username] }),
                            children: i.jsx(Gu, { size: 15 }),
                          }),
                        ],
                      },
                      N.username,
                    );
                  }),
                  m.length === 0 &&
                    i.jsx("div", {
                      className: "px-4 py-8 text-center text-sm text-muted",
                      children: "Nada encontrado.",
                    }),
                ],
              }),
              i.jsx("div", {
                className: "mt-4",
                children: i.jsx(La, {
                  children:
                    "A proteção é guardada só neste navegador. Para levá-la a outro computador, use o backup em Configurações.",
                }),
              }),
            ],
          }),
    ],
  });
}
function Bx() {
  const { data: c, dispatch: o } = Hl(),
    [d, r] = L.useState(!1),
    [h, E] = L.useState(!1),
    [p, z] = L.useState(new Set()),
    [C, M] = L.useState(null),
    j = L.useMemo(
      () => c.queue.filter((V) => V.status === "pending"),
      [c.queue],
    ),
    m = L.useMemo(
      () =>
        c.queue
          .filter((V) => V.status !== "pending")
          .sort((V, re) =>
            (re.resolvedAt ?? "").localeCompare(V.resolvedAt ?? ""),
          ),
      [c.queue],
    ),
    O = F0(c.queue),
    B = c.settings.dailyLimit,
    R = O >= B,
    N = j.find((V) => !p.has(V.username)) ?? null,
    U = (V) => {
      const re = Qu(V);
      re && (window.open(re, "_blank", "noopener,noreferrer"), M(V));
    },
    Y = (V, re, He = !1) => {
      (o({
        type: "QUEUE_RESOLVE",
        username: V,
        status: re,
        now: new Date().toISOString(),
        protect: He,
      }),
        M(null));
    },
    ne = () => {
      (E(!1), z(new Set()), M(null));
    };
  return i.jsxs(i.Fragment, {
    children: [
      i.jsx(pl, {
        title: "Fila de revisão",
        subtitle:
          "Revisão manual ou automática pelo painel de verificação online acima.",
        actions:
          !h &&
          i.jsxs(te, {
            variant: "primary",
            disabled: !j.length,
            onClick: () => r(!0),
            children: [
              i.jsx(wy, { size: 16 }),
              " Iniciar revisão (",
              ae(j.length),
              ")",
            ],
          }),
      }),
      i.jsxs("div", {
        className: "card card-pad mb-5",
        children: [
          i.jsxs("div", {
            className: "mb-2 flex items-center justify-between text-sm",
            children: [
              i.jsx("span", {
                className: "font-medium",
                children: "Marcados como removidos hoje",
              }),
              i.jsxs("span", {
                className: "num text-muted",
                children: [O, " / ", B],
              }),
            ],
          }),
          i.jsx(nv, {
            value: O / B,
            tone: R ? "c3" : "c1",
            label: "Uso do limite diário",
          }),
          i.jsx("p", {
            className: "mt-2 text-xs text-muted",
            children:
              "O Instagram não divulga limites exatos e eles variam por conta. Este limite é um lembrete seu, ajustável em Configurações; ir devagar reduz o risco de restrições.",
          }),
          R &&
            i.jsx("div", {
              className: "mt-3",
              children: i.jsx(La, {
                tone: "warn",
                children:
                  "Você atingiu o limite diário que definiu. Recomendamos continuar amanhã.",
              }),
            }),
        ],
      }),
      h &&
        i.jsx("div", {
          className: "card card-pad mb-5 border-brand/40",
          children: N
            ? i.jsxs("div", {
                className: "flex flex-col items-center gap-4 text-center",
                children: [
                  i.jsxs("div", {
                    className: "num text-xs text-muted",
                    children: [
                      "Perfil ",
                      ae(j.indexOf(N) + 1),
                      " de ",
                      ae(j.length),
                      " na fila",
                    ],
                  }),
                  i.jsx(Lu, { name: N.username }),
                  i.jsxs("div", {
                    className: "text-xl font-semibold",
                    children: ["@", N.username],
                  }),
                  i.jsxs("ol", {
                    className:
                      "max-w-md space-y-1 text-left text-sm text-muted",
                    children: [
                      i.jsx("li", {
                        children: "1. Abra o perfil no Instagram.",
                      }),
                      i.jsxs("li", {
                        children: [
                          "2. Se quiser deixar de seguir, clique em “Seguindo” › “Deixar de seguir” ",
                          i.jsx("b", { children: "no Instagram" }),
                          ".",
                        ],
                      }),
                      i.jsx("li", {
                        children: "3. Volte aqui e registre o que você fez.",
                      }),
                    ],
                  }),
                  i.jsxs(te, {
                    variant: C === N.username ? "secondary" : "primary",
                    onClick: () => U(N.username),
                    children: [
                      i.jsx(D0, { size: 16 }),
                      " Abrir @",
                      N.username,
                      " no Instagram",
                    ],
                  }),
                  i.jsxs("div", {
                    className: "flex flex-wrap justify-center gap-2",
                    children: [
                      i.jsxs(te, {
                        variant: "primary",
                        disabled: C !== N.username,
                        onClick: () => Y(N.username, "done"),
                        children: [
                          i.jsx(Tr, { size: 16 }),
                          " Já deixei de seguir",
                        ],
                      }),
                      i.jsxs(te, {
                        onClick: () => Y(N.username, "kept", !0),
                        children: [
                          i.jsx(yl, { size: 16 }),
                          " Manter e proteger",
                        ],
                      }),
                      i.jsxs(te, {
                        onClick: () => z(new Set(p).add(N.username)),
                        children: [i.jsx(Hy, { size: 16 }), " Pular"],
                      }),
                    ],
                  }),
                  R &&
                    i.jsx(xl, {
                      tone: "warn",
                      children: "Limite diário atingido",
                    }),
                  i.jsxs(te, {
                    small: !0,
                    variant: "ghost",
                    onClick: ne,
                    children: [i.jsx(By, { size: 13 }), " Encerrar revisão"],
                  }),
                ],
              })
            : i.jsxs("div", {
                className: "flex flex-col items-center gap-3 py-4 text-center",
                children: [
                  i.jsx(Tr, { className: "text-ok" }),
                  i.jsx("div", {
                    className: "font-medium",
                    children: "Revisão concluída",
                  }),
                  i.jsx(te, { onClick: ne, children: "Fechar" }),
                ],
              }),
        }),
      j.length === 0 && m.length === 0
        ? i.jsx(Ln, {
            icon: i.jsx(H0, { size: 22 }),
            title: "A fila está vazia",
            action: i.jsx(te, {
              variant: "primary",
              onClick: () => Kt("notFollowingBack"),
              children: "Ver quem não segue de volta",
            }),
            children:
              "Selecione perfis nas listas e use “Adicionar à fila de revisão”.",
          })
        : i.jsxs(i.Fragment, {
            children: [
              j.length > 0 &&
                i.jsxs("section", {
                  "aria-label": "Pendentes",
                  className: "mb-6",
                  children: [
                    i.jsxs("div", {
                      className: "mb-2 flex items-center justify-between",
                      children: [
                        i.jsxs("h2", {
                          className: "text-sm font-semibold",
                          children: ["Pendentes (", ae(j.length), ")"],
                        }),
                        i.jsxs(te, {
                          small: !0,
                          variant: "ghost",
                          onClick: () =>
                            o({
                              type: "QUEUE_REMOVE",
                              usernames: j.map((V) => V.username),
                            }),
                          children: [i.jsx(Gu, { size: 14 }), " Esvaziar fila"],
                        }),
                      ],
                    }),
                    i.jsx("ul", {
                      className: "card divide-y divide-line overflow-hidden",
                      children: j
                        .slice(0, 200)
                        .map((V) =>
                          i.jsxs(
                            "li",
                            {
                              className:
                                "flex items-center gap-3 px-4 py-2.5 text-sm",
                              children: [
                                i.jsx(Lu, { name: V.username }),
                                i.jsx("div", {
                                  className: "min-w-0 flex-1",
                                  children: i.jsx(Ga, { username: V.username }),
                                }),
                                i.jsx(te, {
                                  small: !0,
                                  variant: "ghost",
                                  "aria-label": `Tirar @${V.username} da fila`,
                                  onClick: () =>
                                    o({
                                      type: "QUEUE_REMOVE",
                                      usernames: [V.username],
                                    }),
                                  children: i.jsx(Gu, { size: 14 }),
                                }),
                              ],
                            },
                            V.username,
                          ),
                        ),
                    }),
                    j.length > 200 &&
                      i.jsxs("p", {
                        className: "mt-2 text-xs text-muted",
                        children: ["Mostrando 200 de ", ae(j.length), "."],
                      }),
                  ],
                }),
              m.length > 0 &&
                i.jsxs("section", {
                  "aria-label": "Revisados",
                  children: [
                    i.jsxs("div", {
                      className: "mb-2 flex items-center justify-between",
                      children: [
                        i.jsxs("h2", {
                          className: "text-sm font-semibold",
                          children: ["Revisados (", ae(m.length), ")"],
                        }),
                        i.jsx(te, {
                          small: !0,
                          variant: "ghost",
                          onClick: () => o({ type: "QUEUE_CLEAR_RESOLVED" }),
                          children: "Limpar histórico",
                        }),
                      ],
                    }),
                    i.jsx("ul", {
                      className: "card divide-y divide-line overflow-hidden",
                      children: m
                        .slice(0, 100)
                        .map((V) =>
                          i.jsxs(
                            "li",
                            {
                              className:
                                "flex items-center gap-3 px-4 py-2.5 text-sm",
                              children: [
                                i.jsx(Lu, { name: V.username }),
                                i.jsx("div", {
                                  className: "min-w-0 flex-1",
                                  children: i.jsx(Ga, { username: V.username }),
                                }),
                                i.jsx(xl, {
                                  tone: V.status === "done" ? "ok" : "neutral",
                                  children:
                                    V.status === "done"
                                      ? "Removido"
                                      : "Mantido",
                                }),
                                i.jsx("span", {
                                  className:
                                    "num hidden text-xs text-muted sm:block",
                                  children: V.resolvedAt && I0(V.resolvedAt),
                                }),
                              ],
                            },
                            V.username + V.resolvedAt,
                          ),
                        ),
                    }),
                    i.jsx("p", {
                      className: "mt-2 text-xs text-muted",
                      children:
                        "Esses registros são sua anotação. O estado real da conta só muda ao importar uma nova exportação do Instagram.",
                    }),
                  ],
                }),
            ],
          }),
      i.jsxs(Bn, {
        open: d,
        title: "Iniciar revisão de perfis",
        confirmLabel: "Entendi, iniciar revisão",
        requireCheck:
          "Entendo que neste modo manual só eu clico em “Deixar de seguir” no Instagram, perfil por perfil.",
        onCancel: () => r(!1),
        onConfirm: () => {
          (r(!1), z(new Set()), E(!0));
        },
        children: [
          i.jsxs("p", {
            children: [
              "Você vai revisar ",
              i.jsx("b", { children: ae(j.length) }),
              " perfil(is), um de cada vez. A extensão abrirá cada perfil em uma nova aba do Instagram.",
            ],
          }),
          i.jsx("p", {
            className: "text-muted",
            children:
              "Nenhuma ação é feita na sua conta pela extensão. Perfis protegidos nunca entram na fila.",
          }),
          R &&
            i.jsxs(La, {
              tone: "warn",
              icon: i.jsx(L0, { size: 16 }),
              children: [
                "Você já registrou ",
                O,
                " remoção(ões) hoje, no limite que definiu (",
                B,
                "). Considere continuar amanhã.",
              ],
            }),
        ],
      }),
    ],
  });
}
function Tc({ title: c, users: o, tone: d }) {
  return i.jsxs("details", {
    className: "card group overflow-hidden",
    open: o.length > 0 && o.length <= 12,
    children: [
      i.jsxs("summary", {
        className:
          "flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-medium hover:bg-raised/50",
        children: [
          i.jsx("span", { children: c }),
          i.jsx(xl, { tone: o.length ? d : "neutral", children: ae(o.length) }),
        ],
      }),
      o.length > 0 &&
        i.jsxs("ul", {
          className:
            "grid max-h-64 gap-x-4 gap-y-1.5 overflow-auto border-t border-line px-4 py-3 text-sm sm:grid-cols-2",
          children: [
            o
              .slice(0, 500)
              .map((r) =>
                i.jsx(
                  "li",
                  {
                    className: "min-w-0",
                    children: i.jsx(Ga, { username: r }),
                  },
                  r,
                ),
              ),
            o.length > 500 &&
              i.jsxs("li", {
                className: "text-xs text-muted",
                children: [
                  "+",
                  ae(o.length - 500),
                  " (exporte o CSV para ver todos)",
                ],
              }),
          ],
        }),
    ],
  });
}
function Lx() {
  const { data: c, dispatch: o } = Hl(),
    d = Yn(),
    r = L.useMemo(
      () =>
        [...c.snapshots].sort((Y, ne) =>
          ne.createdAt.localeCompare(Y.createdAt),
        ),
      [c.snapshots],
    ),
    h = L.useMemo(() => Q0(c.snapshots), [c.snapshots]),
    [E, p] = L.useState(null),
    [z, C] = L.useState(null),
    [M, j] = L.useState(null),
    [m, O] = L.useState(null);
  if (r.length === 0)
    return i.jsxs(i.Fragment, {
      children: [
        i.jsx(pl, { title: "Histórico" }),
        i.jsx(Ln, {
          icon: i.jsx(R0, { size: 22 }),
          title: "Sem análises salvas",
          action: i.jsx(te, {
            variant: "primary",
            onClick: () => Kt("import"),
            children: "Importar arquivos",
          }),
          children:
            "Cada importação vira um registro. Com dois ou mais, você compara períodos.",
        }),
      ],
    });
  const B = r.find((Y) => Y.id === z) ?? r[0],
    R = r.find((Y) => Y.id === E) ?? r[1] ?? null,
    N = R && R.createdAt > B.createdAt ? [B, R] : R ? [R, B] : null,
    U = N ? tv(N[0], N[1]) : null;
  return i.jsxs(i.Fragment, {
    children: [
      i.jsx(pl, {
        title: "Histórico",
        subtitle:
          "Compare análises de períodos diferentes para ver quem chegou, quem saiu e como seus números evoluíram.",
        actions: i.jsxs(te, {
          onClick: () => ma(`historico-${Ya()}.csv`, Sx(h), "text/csv"),
          children: [i.jsx(Ba, { size: 16 }), " Exportar série (CSV)"],
        }),
      }),
      h.length > 1 &&
        i.jsxs("div", {
          className: "card card-pad mb-5",
          children: [
            i.jsx("h2", {
              className: "mb-4 text-sm font-semibold",
              children: "Evolução",
            }),
            i.jsx(av, {
              points: h,
              series: [
                { key: "followers", label: "Seguidores", tone: "c2" },
                { key: "following", label: "Seguindo", tone: "brand" },
                {
                  key: "notFollowingBack",
                  label: "Não seguem de volta",
                  tone: "c3",
                },
                { key: "mutual", label: "Mútuos", tone: "c1" },
              ],
            }),
          ],
        }),
      i.jsx("section", {
        className: "card mb-5 overflow-x-auto",
        children: i.jsxs("table", {
          className: "w-full min-w-[640px] text-sm",
          children: [
            i.jsx("thead", {
              children: i.jsxs("tr", {
                className:
                  "border-b border-line bg-raised/50 text-left text-xs uppercase tracking-wide text-muted",
                children: [
                  i.jsx("th", {
                    className: "px-4 py-2.5 font-medium",
                    children: "Análise",
                  }),
                  i.jsx("th", {
                    className: "px-3 py-2.5 text-right font-medium",
                    children: "Seguidores",
                  }),
                  i.jsx("th", {
                    className: "px-3 py-2.5 text-right font-medium",
                    children: "Seguindo",
                  }),
                  i.jsx("th", {
                    className: "px-3 py-2.5 text-right font-medium",
                    children: "Não seguem",
                  }),
                  i.jsx("th", {
                    className: "px-3 py-2.5 text-right font-medium",
                    children: "Mútuos",
                  }),
                  i.jsx("th", {
                    className: "px-4 py-2.5 text-right font-medium",
                    children: "Ações",
                  }),
                ],
              }),
            }),
            i.jsx("tbody", {
              className: "divide-y divide-line",
              children: r.map((Y, ne) => {
                const V = Hr(Y);
                return i.jsxs(
                  "tr",
                  {
                    className: "hover:bg-raised/40",
                    children: [
                      i.jsxs("td", {
                        className: "px-4 py-2.5",
                        children: [
                          i.jsxs("div", {
                            className: "flex items-center gap-2 font-medium",
                            children: [
                              Y.label,
                              " ",
                              ne === 0 &&
                                i.jsx(xl, { tone: "brand", children: "Atual" }),
                            ],
                          }),
                          i.jsxs("div", {
                            className: "text-xs text-muted",
                            children: [
                              I0(Y.createdAt),
                              Y.exportedAt &&
                                ` · exportação de ${qn(Y.exportedAt)}`,
                            ],
                          }),
                        ],
                      }),
                      i.jsx("td", {
                        className: "num px-3 text-right",
                        children: ae(V.followersCount),
                      }),
                      i.jsx("td", {
                        className: "num px-3 text-right",
                        children: ae(V.followingCount),
                      }),
                      i.jsx("td", {
                        className: "num px-3 text-right text-c3",
                        children: ae(V.notFollowingBack.length),
                      }),
                      i.jsx("td", {
                        className: "num px-3 text-right text-c1",
                        children: ae(V.mutual.length),
                      }),
                      i.jsxs("td", {
                        className: "px-4 text-right",
                        children: [
                          i.jsx(te, {
                            small: !0,
                            variant: "ghost",
                            "aria-label": `Renomear ${Y.label}`,
                            onClick: () => j({ id: Y.id, label: Y.label }),
                            children: i.jsx(My, { size: 14 }),
                          }),
                          i.jsx(te, {
                            small: !0,
                            variant: "ghost",
                            "aria-label": `Excluir ${Y.label}`,
                            onClick: () => O(Y.id),
                            children: i.jsx(Gu, { size: 14 }),
                          }),
                        ],
                      }),
                    ],
                  },
                  Y.id,
                );
              }),
            }),
          ],
        }),
      }),
      i.jsxs("section", {
        "aria-label": "Comparar períodos",
        children: [
          i.jsx("h2", {
            className: "mb-3 text-sm font-semibold",
            children: "Comparar períodos",
          }),
          r.length < 2
            ? i.jsx("div", {
                className: "card card-pad text-sm text-muted",
                children:
                  "Você precisa de pelo menos duas análises para comparar. Importe uma nova exportação mais tarde.",
              })
            : i.jsxs(i.Fragment, {
                children: [
                  i.jsxs("div", {
                    className: "mb-4 flex flex-wrap items-center gap-3",
                    children: [
                      i.jsx("select", {
                        "aria-label": "Análise de origem",
                        className: "input w-auto",
                        value: R?.id ?? "",
                        onChange: (Y) => p(Y.target.value),
                        children: r.map((Y) =>
                          i.jsxs(
                            "option",
                            {
                              value: Y.id,
                              children: [Y.label, " (", qn(Y.createdAt), ")"],
                            },
                            Y.id,
                          ),
                        ),
                      }),
                      i.jsx(jy, {
                        size: 16,
                        className: "text-muted",
                        "aria-hidden": "true",
                      }),
                      i.jsx("select", {
                        "aria-label": "Análise de destino",
                        className: "input w-auto",
                        value: B.id,
                        onChange: (Y) => C(Y.target.value),
                        children: r.map((Y) =>
                          i.jsxs(
                            "option",
                            {
                              value: Y.id,
                              children: [Y.label, " (", qn(Y.createdAt), ")"],
                            },
                            Y.id,
                          ),
                        ),
                      }),
                      U &&
                        i.jsxs(te, {
                          onClick: () => {
                            (ma(`comparacao-${Ya()}.csv`, jx(U), "text/csv"),
                              d("Comparação exportada."));
                          },
                          children: [
                            i.jsx(Ba, { size: 16 }),
                            " CSV da comparação",
                          ],
                        }),
                    ],
                  }),
                  R && R.id === B.id
                    ? i.jsx("div", {
                        className: "card card-pad text-sm text-muted",
                        children: "Escolha duas análises diferentes.",
                      })
                    : U &&
                      i.jsxs("div", {
                        className: "grid gap-3 lg:grid-cols-2",
                        children: [
                          i.jsx(Tc, {
                            title: "Novos seguidores",
                            users: U.newFollowers,
                            tone: "ok",
                          }),
                          i.jsx(Tc, {
                            title: "Deixaram de seguir você",
                            users: U.lostFollowers,
                            tone: "bad",
                          }),
                          i.jsx(Tc, {
                            title: "Você passou a seguir",
                            users: U.newFollowing,
                            tone: "brand",
                          }),
                          i.jsx(Tc, {
                            title: "Você deixou de seguir",
                            users: U.droppedFollowing,
                            tone: "neutral",
                          }),
                        ],
                      }),
                ],
              }),
        ],
      }),
      i.jsxs(P0, {
        open: !!M,
        onClose: () => j(null),
        title: "Renomear análise",
        footer: i.jsxs(i.Fragment, {
          children: [
            i.jsx(te, { onClick: () => j(null), children: "Cancelar" }),
            i.jsx(te, {
              variant: "primary",
              onClick: () => {
                (M && o({ type: "RENAME_SNAPSHOT", id: M.id, label: M.label }),
                  j(null));
              },
              children: "Salvar",
            }),
          ],
        }),
        children: [
          i.jsx("label", {
            className: "label",
            htmlFor: "rename",
            children: "Nome",
          }),
          i.jsx("input", {
            id: "rename",
            className: "input",
            maxLength: 80,
            value: M?.label ?? "",
            onChange: (Y) => j(M && { ...M, label: Y.target.value }),
            onKeyDown: (Y) =>
              Y.key === "Enter" &&
              M &&
              (o({ type: "RENAME_SNAPSHOT", id: M.id, label: M.label }),
              j(null)),
          }),
        ],
      }),
      i.jsx(Bn, {
        open: !!m,
        danger: !0,
        title: "Excluir análise",
        confirmLabel: "Excluir",
        onCancel: () => O(null),
        onConfirm: () => {
          (m && o({ type: "DELETE_SNAPSHOT", id: m }), O(null));
        },
        children:
          "Esta análise será removida deste navegador. Seus perfis protegidos e a fila não são afetados.",
      }),
    ],
  });
}
var Rt = Uint8Array,
  Hn = Uint16Array,
  Yx = Int32Array,
  uv = new Rt([
    0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5,
    5, 5, 5, 0, 0, 0, 0,
  ]),
  iv = new Rt([
    0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10,
    11, 11, 12, 12, 13, 13, 0, 0,
  ]),
  Gx = new Rt([
    16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15,
  ]),
  cv = function (c, o) {
    for (var d = new Hn(31), r = 0; r < 31; ++r) d[r] = o += 1 << c[r - 1];
    for (var h = new Yx(d[30]), r = 1; r < 30; ++r)
      for (var E = d[r]; E < d[r + 1]; ++E) h[E] = ((E - d[r]) << 5) | r;
    return { b: d, r: h };
  },
  sv = cv(uv, 2),
  ov = sv.b,
  Vx = sv.r;
((ov[28] = 258), (Vx[258] = 28));
var Qx = cv(iv, 0),
  Xx = Qx.b,
  Dr = new Hn(32768);
for (var qe = 0; qe < 32768; ++qe) {
  var da = ((qe & 43690) >> 1) | ((qe & 21845) << 1);
  ((da = ((da & 52428) >> 2) | ((da & 13107) << 2)),
    (da = ((da & 61680) >> 4) | ((da & 3855) << 4)),
    (Dr[qe] = (((da & 65280) >> 8) | ((da & 255) << 8)) >> 1));
}
var Yu = function (c, o, d) {
    for (var r = c.length, h = 0, E = new Hn(o); h < r; ++h)
      c[h] && ++E[c[h] - 1];
    var p = new Hn(o);
    for (h = 1; h < o; ++h) p[h] = (p[h - 1] + E[h - 1]) << 1;
    var z;
    if (d) {
      z = new Hn(1 << o);
      var C = 15 - o;
      for (h = 0; h < r; ++h)
        if (c[h])
          for (
            var M = (h << 4) | c[h],
              j = o - c[h],
              m = p[c[h] - 1]++ << j,
              O = m | ((1 << j) - 1);
            m <= O;
            ++m
          )
            z[Dr[m] >> C] = M;
    } else
      for (z = new Hn(r), h = 0; h < r; ++h)
        c[h] && (z[h] = Dr[p[c[h] - 1]++] >> (15 - c[h]));
    return z;
  },
  Xu = new Rt(288);
for (var qe = 0; qe < 144; ++qe) Xu[qe] = 8;
for (var qe = 144; qe < 256; ++qe) Xu[qe] = 9;
for (var qe = 256; qe < 280; ++qe) Xu[qe] = 7;
for (var qe = 280; qe < 288; ++qe) Xu[qe] = 8;
var rv = new Rt(32);
for (var qe = 0; qe < 32; ++qe) rv[qe] = 5;
var Zx = Yu(Xu, 9, 1),
  Kx = Yu(rv, 5, 1),
  Sr = function (c) {
    for (var o = c[0], d = 1; d < c.length; ++d) c[d] > o && (o = c[d]);
    return o;
  },
  el = function (c, o, d) {
    var r = (o / 8) | 0;
    return ((c[r] | (c[r + 1] << 8)) >> (o & 7)) & d;
  },
  jr = function (c, o) {
    var d = (o / 8) | 0;
    return (c[d] | (c[d + 1] << 8) | (c[d + 2] << 16)) >> (o & 7);
  },
  kx = function (c) {
    return ((c + 7) / 8) | 0;
  },
  qr = function (c, o, d) {
    return (
      (o == null || o < 0) && (o = 0),
      (d == null || d > c.length) && (d = c.length),
      new Rt(c.subarray(o, d))
    );
  },
  Jx = [
    "unexpected EOF",
    "invalid block type",
    "invalid length/literal",
    "invalid distance",
    "stream finished",
    "no stream handler",
    ,
    "no callback",
    "invalid UTF-8 data",
    "extra field too long",
    "date not in range 1980-2099",
    "filename too long",
    "stream finishing",
    "invalid zip data",
  ],
  Dt = function (c, o, d) {
    var r = new Error(o || Jx[c]);
    if (
      ((r.code = c),
      Error.captureStackTrace && Error.captureStackTrace(r, Dt),
      !d)
    )
      throw r;
    return r;
  },
  Fx = function (c, o, d, r) {
    var h = c.length,
      E = r ? r.length : 0;
    if (!h || (o.f && !o.l)) return d || new Rt(0);
    var p = !d,
      z = p || o.i != 2,
      C = o.i;
    p && (d = new Rt(h * 3));
    var M = function (k) {
        var ee = d.length;
        if (k > ee) {
          var Ht = new Rt(Math.max(ee * 2, k));
          (Ht.set(d), (d = Ht));
        }
      },
      j = o.f || 0,
      m = o.p || 0,
      O = o.b || 0,
      B = o.l,
      R = o.d,
      N = o.m,
      U = o.n,
      Y = h * 8;
    do {
      if (!B) {
        j = el(c, m, 1);
        var ne = el(c, m + 1, 3);
        if (((m += 3), ne))
          if (ne == 1) ((B = Zx), (R = Kx), (N = 9), (U = 5));
          else if (ne == 2) {
            var ue = el(c, m, 31) + 257,
              ie = el(c, m + 10, 15) + 4,
              Q = ue + el(c, m + 5, 31) + 1;
            m += 14;
            for (var Se = new Rt(Q), Me = new Rt(19), xe = 0; xe < ie; ++xe)
              Me[Gx[xe]] = el(c, m + xe * 3, 7);
            m += ie * 3;
            for (
              var Qe = Sr(Me), pt = (1 << Qe) - 1, Ut = Yu(Me, Qe, 1), xe = 0;
              xe < Q;
            ) {
              var J = Ut[el(c, m, pt)];
              m += J & 15;
              var V = J >> 4;
              if (V < 16) Se[xe++] = V;
              else {
                var q = 0,
                  Z = 0;
                for (
                  V == 16
                    ? ((Z = 3 + el(c, m, 3)), (m += 2), (q = Se[xe - 1]))
                    : V == 17
                      ? ((Z = 3 + el(c, m, 7)), (m += 3))
                      : V == 18 && ((Z = 11 + el(c, m, 127)), (m += 7));
                  Z--;
                )
                  Se[xe++] = q;
              }
            }
            var F = Se.subarray(0, ue),
              ce = Se.subarray(ue);
            ((N = Sr(F)), (U = Sr(ce)), (B = Yu(F, N, 1)), (R = Yu(ce, U, 1)));
          } else Dt(1);
        else {
          var V = kx(m) + 4,
            re = c[V - 4] | (c[V - 3] << 8),
            He = V + re;
          if (He > h) {
            C && Dt(0);
            break;
          }
          (z && M(O + re),
            d.set(c.subarray(V, He), O),
            (o.b = O += re),
            (o.p = m = He * 8),
            (o.f = j));
          continue;
        }
        if (m > Y) {
          C && Dt(0);
          break;
        }
      }
      z && M(O + 131072);
      for (var Ne = (1 << N) - 1, bt = (1 << U) - 1, St = m; ; St = m) {
        var q = B[jr(c, m) & Ne],
          dt = q >> 4;
        if (((m += q & 15), m > Y)) {
          C && Dt(0);
          break;
        }
        if ((q || Dt(2), dt < 256)) d[O++] = dt;
        else if (dt == 256) {
          ((St = m), (B = null));
          break;
        } else {
          var y = dt - 254;
          if (dt > 264) {
            var xe = dt - 257,
              H = uv[xe];
            ((y = el(c, m, (1 << H) - 1) + ov[xe]), (m += H));
          }
          var $ = R[jr(c, m) & bt],
            W = $ >> 4;
          ($ || Dt(3), (m += $ & 15));
          var ce = Xx[W];
          if (W > 3) {
            var H = iv[W];
            ((ce += jr(c, m) & ((1 << H) - 1)), (m += H));
          }
          if (m > Y) {
            C && Dt(0);
            break;
          }
          z && M(O + 131072);
          var ve = O + y;
          if (O < ce) {
            var pe = E - ce,
              je = Math.min(ce, ve);
            for (pe + O < 0 && Dt(3); O < je; ++O) d[O] = r[pe + O];
          }
          for (; O < ve; ++O) d[O] = d[O - ce];
        }
      }
      ((o.l = B),
        (o.p = St),
        (o.b = O),
        (o.f = j),
        B && ((j = 1), (o.m = N), (o.d = R), (o.n = U)));
    } while (!j);
    return O != d.length && p ? qr(d, 0, O) : d.subarray(0, O);
  },
  $x = new Rt(0),
  gl = function (c, o) {
    return c[o] | (c[o + 1] << 8);
  },
  kt = function (c, o) {
    return (c[o] | (c[o + 1] << 8) | (c[o + 2] << 16) | (c[o + 3] << 24)) >>> 0;
  },
  Nr = function (c, o) {
    return kt(c, o) + kt(c, o + 4) * 4294967296;
  };
function Wx(c, o) {
  return Fx(c, { i: 2 }, o && o.out, o && o.dictionary);
}
var Rr = typeof TextDecoder < "u" && new TextDecoder(),
  Ix = 0;
try {
  (Rr.decode($x, { stream: !0 }), (Ix = 1));
} catch {}
var Px = function (c) {
  for (var o = "", d = 0; ;) {
    var r = c[d++],
      h = (r > 127) + (r > 223) + (r > 239);
    if (d + h > c.length) return { s: o, r: qr(c, d - 1) };
    h
      ? h == 3
        ? ((r =
            (((r & 15) << 18) |
              ((c[d++] & 63) << 12) |
              ((c[d++] & 63) << 6) |
              (c[d++] & 63)) -
            65536),
          (o += String.fromCharCode(55296 | (r >> 10), 56320 | (r & 1023))))
        : h & 1
          ? (o += String.fromCharCode(((r & 31) << 6) | (c[d++] & 63)))
          : (o += String.fromCharCode(
              ((r & 15) << 12) | ((c[d++] & 63) << 6) | (c[d++] & 63),
            ))
      : (o += String.fromCharCode(r));
  }
};
function e2(c, o) {
  if (o) {
    for (var d = "", r = 0; r < c.length; r += 16384)
      d += String.fromCharCode.apply(null, c.subarray(r, r + 16384));
    return d;
  } else {
    if (Rr) return Rr.decode(c);
    var h = Px(c),
      E = h.s,
      d = h.r;
    return (d.length && Dt(8), E);
  }
}
var t2 = function (c, o) {
    return o + 30 + gl(c, o + 26) + gl(c, o + 28);
  },
  l2 = function (c, o, d) {
    var r = gl(c, o + 28),
      h = gl(c, o + 30),
      E = e2(c.subarray(o + 46, o + 46 + r), !(gl(c, o + 8) & 2048)),
      p = o + 46 + r,
      z = a2(c, p, h, d, kt(c, o + 20), kt(c, o + 24), kt(c, o + 42)),
      C = z[0],
      M = z[1],
      j = z[2];
    return [gl(c, o + 10), C, M, E, p + h + gl(c, o + 32), j];
  },
  a2 = function (c, o, d, r, h, E, p) {
    var z = h == 4294967295,
      C = E == 4294967295,
      M = p == 4294967295,
      j = o + d,
      m = z + C + M;
    if (r && m) {
      for (; o + 4 < j; o += 4 + gl(c, o + 2))
        if (gl(c, o) == 1)
          return [
            z ? Nr(c, o + 4 + 8 * C) : h,
            C ? Nr(c, o + 4) : E,
            M ? Nr(c, o + 4 + 8 * (C + z)) : p,
            1,
          ];
      r < 2 && Dt(13);
    }
    return [h, E, p, 0];
  };
function n2(c, o) {
  for (var d = {}, r = c.length - 22; kt(c, r) != 101010256; --r)
    (!r || c.length - r > 65558) && Dt(13);
  var h = gl(c, r + 8);
  if (!h) return {};
  var E = kt(c, r + 16),
    p = kt(c, r - 20) == 117853008;
  if (p) {
    var z = kt(c, r - 12);
    ((p = kt(c, z) == 101075792),
      p && ((h = kt(c, z + 32)), (E = kt(c, z + 48))));
  }
  for (var C = o && o.filter, M = 0; M < h; ++M) {
    var j = l2(c, E, p),
      m = j[0],
      O = j[1],
      B = j[2],
      R = j[3],
      N = j[4],
      U = j[5],
      Y = t2(c, U);
    ((E = N),
      (!C || C({ name: R, size: O, originalSize: B, compression: m })) &&
        (m
          ? m == 8
            ? (d[R] = Wx(c.subarray(Y, Y + O), { out: new Rt(B) }))
            : Dt(14, "unknown compression type " + m)
          : (d[R] = qr(c, Y, Y + O))));
  }
  return d;
}
const fv = 800 * 1024 * 1024,
  u2 = 200 * 1024 * 1024,
  i2 = /^followers(_\d+)?\.(json|html)$/i,
  c2 = /^following\.(json|html)$/i;
function Br(c) {
  return c.split(/[\\/]/).pop() ?? c;
}
function Er(c) {
  const o = Br(c);
  return i2.test(o) ? "followers" : c2.test(o) ? "following" : null;
}
function s2(c) {
  const o = c.bytes;
  return (
    (o.length > 3 &&
      o[0] === 80 &&
      o[1] === 75 &&
      (o[2] === 3 || o[2] === 5)) ||
    /\.zip$/i.test(c.name)
  );
}
function o2(c) {
  if (Array.isArray(c)) return c;
  if (c && typeof c == "object") {
    const o = c,
      d = o.relationships_following ?? o.relationships_followers;
    if (Array.isArray(d)) return d;
    const r = Object.values(o).find(Array.isArray);
    if (r) return r;
  }
  return [];
}
function r2(c) {
  const o = JSON.parse(c),
    d = new Map();
  for (const r of o2(o)) {
    if (!r || typeof r != "object") continue;
    const h = r,
      p =
        (Array.isArray(h.string_list_data) ? h.string_list_data : [])[0] ?? {},
      z = Ul(p.value) ?? Ul(h.title) ?? k0(p.href);
    if (!z) continue;
    const C = Number(p.timestamp),
      M = Number.isFinite(C) && C > 0 ? C : void 0,
      j = d.get(z);
    j
      ? M && (!j.followedAt || M < j.followedAt) && (j.followedAt = M)
      : d.set(z, { username: z, followedAt: M });
  }
  return [...d.values()];
}
function f2(c) {
  const o = new Map(),
    d = /href="(https?:\/\/(?:www\.)?instagram\.com\/[^"]+)"/gi;
  let r;
  for (; (r = d.exec(c));) {
    const h = k0(r[1]);
    h && !o.has(h) && o.set(h, { username: h });
  }
  return [...o.values()];
}
function d2(c, o) {
  return /\.html$/i.test(c) ? f2(o) : r2(o);
}
function m2(c) {
  const o = Br(c).match(/^instagram-([a-z0-9._]{1,30})-(\d{4}-\d{2}-\d{2})-/i);
  return o ? { account: o[1].toLowerCase(), date: o[2] } : null;
}
function h2(c, o) {
  for (const d of o) {
    const r = c.get(d.username);
    r
      ? d.followedAt &&
        (!r.followedAt || d.followedAt < r.followedAt) &&
        (r.followedAt = d.followedAt)
      : c.set(d.username, { ...d });
  }
}
function v2(c) { return importFiles(c,n2); }
async function g2(c) {
  const o = [];
  for (const d of c) {
    if (/\.zip$/i.test(d.name) && d.size > fv) {
      o.push({ name: d.name, bytes: new Uint8Array(0), size: d.size });
      continue;
    }
    o.push({ name: d.name, bytes: new Uint8Array(await d.arrayBuffer()) });
  }
  return v2(o);
}
const M0 = () => new Date().toLocaleDateString("pt-BR");
function y2() {
  const { current: c, dispatch: o } = Hl(),
    d = Yn(),
    r = L.useRef(null),
    [h, E] = L.useState(!1),
    [p, z] = L.useState(!1),
    [C, M] = L.useState(null),
    [j, m] = L.useState(""),
    [owner, setOwner] = L.useState(""),
    O = async (N) => {
      if (N.length) {
        E(!0);
        try {
          const U = await g2(N),
            Y = c?.snapshot.followers.length;
          (U.ok &&
            Y &&
            U.followers.length < Y * 0.7 &&
            U.warnings.push(
              `Esta importação tem ${ae(U.followers.length)} seguidores, bem menos que a análise anterior (${ae(Y)}). Confira se escolheu "Desde o início" no intervalo de datas.`,
            ),
            setOwner(U.accountHint || ""),
            M(U),
            m(
              U.exportedAt
                ? `Exportação de ${U.exportedAt.split("-").reverse().join("/")}`
                : `Análise de ${M0()}`,
            ));
        } catch (U) {
          M({
            ok: !1,
            followers: [],
            following: [],
            used: [],
            warnings: [],
            errors: [`Falha ao ler os arquivos: ${String(U)}`],
          });
        } finally {
          E(!1);
        }
      }
    },
    B = (N) => {
      (N.preventDefault(), z(!1), O([...N.dataTransfer.files]));
    },
    R = () => {
      C?.ok &&
        (o({
          type: "ADD_SNAPSHOT",
          snapshot: {
            id: Mr(),
            createdAt: new Date().toISOString(),
            label: j.trim() || `Análise de ${M0()}`,
            sources: C.used.map((N) => N.name).slice(0, 20),
            ownerKey: smartUsername(owner) ? "account:"+smartUsername(owner) : undefined,
            audit: C.audit,
            importSummary: {duplicates:C.duplicates,incomplete:C.incomplete,invalid:C.audit.length},
            exportedAt: C.exportedAt,
            followers: C.followers,
            following: C.following,
          },
        }),
        d("Análise salva."),
        Kt("dashboard"));
    };
  return i.jsxs(i.Fragment, {
    children: [
      i.jsx(pl, {
        title: "Importar",
        subtitle:
          "Use o arquivo oficial do Instagram. Ele é lido aqui, no seu navegador, e nunca é enviado a lugar nenhum.",
      }),
      i.jsxs("div", {
        className: "grid gap-5 lg:grid-cols-5",
        children: [
          i.jsxs("div", {
            className: "space-y-4 lg:col-span-3",
            children: [
              i.jsxs("div", {
                role: "button",
                tabIndex: 0,
                onClick: () => r.current?.click(),
                onKeyDown: (N) =>
                  (N.key === "Enter" || N.key === " ") && r.current?.click(),
                onDragOver: (N) => {
                  (N.preventDefault(), z(!0));
                },
                onDragLeave: () => z(!1),
                onDrop: B,
                className: ll(
                  "card flex cursor-pointer flex-col items-center gap-3 border-dashed px-6 py-14 text-center transition",
                  p ? "border-brand bg-brand/5" : "hover:border-brand/50",
                ),
                children: [
                  i.jsx("span", {
                    className:
                      "grid h-12 w-12 place-items-center rounded-2xl bg-brand/10 text-brand",
                    children: i.jsx(Ay, { size: 22 }),
                  }),
                  i.jsx("div", {
                    className: "font-medium",
                    children: h
                      ? "Lendo arquivos…"
                      : "Arraste o ZIP aqui ou clique para escolher",
                  }),
                  i.jsx("div", {
                    className: "text-sm text-muted",
                    children:
                      "Aceita o .zip original ou os arquivos followers_*.json e following.json (também .html)",
                  }),
                  i.jsx("input", {
                    ref: r,
                    type: "file",
                    multiple: !0,
                    accept: ".zip,.json,.html",
                    className: "hidden",
                    onChange: (N) => {
                      (O([...(N.target.files ?? [])]), (N.target.value = ""));
                    },
                  }),
                ],
              }),
              C &&
                i.jsxs("div", {
                  className: "card card-pad space-y-4",
                  children: [
                    C.errors.map((N) =>
                      i.jsx(La, { tone: "bad", children: N }, N),
                    ),
                    C.warnings.map((N) =>
                      i.jsx(La, { tone: "warn", children: N }, N),
                    ),
                    C.ok &&
                      i.jsxs(i.Fragment, {
                        children: [
                          i.jsxs("div", {
                            className: "grid grid-cols-2 gap-3 text-center",
                            children: [
                              i.jsxs("div", {
                                className: "rounded-xl bg-raised p-3",
                                children: [
                                  i.jsx("div", {
                                    className: "num text-2xl font-semibold",
                                    children: ae(C.followers.length),
                                  }),
                                  i.jsx("div", {
                                    className: "text-xs text-muted",
                                    children: "seguidores",
                                  }),
                                ],
                              }),
                              i.jsxs("div", {
                                className: "rounded-xl bg-raised p-3",
                                children: [
                                  i.jsx("div", {
                                    className: "num text-2xl font-semibold",
                                    children: ae(C.following.length),
                                  }),
                                  i.jsx("div", {
                                    className: "text-xs text-muted",
                                    children: "seguindo",
                                  }),
                                ],
                              }),
                            ],
                          }),
                          i.jsx("ul", {
                            className: "space-y-1 text-xs text-muted",
                            children: C.used.map((N) =>
                              i.jsxs(
                                "li",
                                {
                                  className:
                                    "flex items-center justify-between gap-2",
                                  children: [
                                    i.jsx("span", {
                                      className: "truncate",
                                      children: N.name,
                                    }),
                                    i.jsx(xl, { children: ae(N.count) }),
                                  ],
                                },
                                N.name,
                              ),
                            ),
                          }),
                          i.jsxs("div", {
                            children: [
                              i.jsx("label", {
                                className: "label",
                                htmlFor: "label",
                                children: "Nome da análise",
                              }),
                              i.jsx("input", {
                                id: "label",
                                className: "input",
                                maxLength: 80,
                                value: j,
                                onChange: (N) => m(N.target.value),
                              }),
                            ],
                          }),
                          i.jsxs("label", {className:"label", children:["Conta proprietária (@usuário): confirme para reaproveitar histórico; vazio isola esta importação", i.jsx("input", {className:"input", value:owner, onChange:e=>setOwner(e.target.value), maxLength:31})]}),
                          i.jsx(te, {
                            variant: "primary",
                            onClick: R,
                            children: "Salvar análise",
                          }),
                        ],
                      }),
                  ],
                }),
            ],
          }),
          i.jsxs("aside", {
            className: "space-y-4 lg:col-span-2",
            children: [
              i.jsxs("div", {
                className: "card card-pad text-sm",
                children: [
                  i.jsx("h2", {
                    className: "mb-2 font-semibold",
                    children: "Como baixar do Instagram",
                  }),
                  i.jsxs("ol", {
                    className: "list-decimal space-y-1.5 pl-5 text-muted",
                    children: [
                      i.jsx("li", {
                        children:
                          "Abra Configurações › Central de Contas › Suas informações e permissões › Baixar suas informações.",
                      }),
                      i.jsxs("li", {
                        children: [
                          "Escolha ",
                          i.jsx("b", {
                            className: "text-ink",
                            children: "Baixar ou transferir informações",
                          }),
                          " e selecione sua conta.",
                        ],
                      }),
                      i.jsxs("li", {
                        children: [
                          "Marque ",
                          i.jsx("b", {
                            className: "text-ink",
                            children: "Seguidores e seguindo",
                          }),
                          ".",
                        ],
                      }),
                      i.jsxs("li", {
                        children: [
                          "Formato ",
                          i.jsx("b", {
                            className: "text-ink",
                            children: "JSON",
                          }),
                          ", intervalo ",
                          i.jsx("b", {
                            className: "text-ink",
                            children: "Desde o início",
                          }),
                          ".",
                        ],
                      }),
                      i.jsx("li", {
                        children:
                          "Quando o Instagram avisar que está pronto, baixe o ZIP e importe aqui.",
                      }),
                    ],
                  }),
                  i.jsx("p", {
                    className: "mt-3 text-xs text-muted",
                    children:
                      "Os nomes dos menus podem mudar. Os dados refletem o momento da exportação, não o tempo real.",
                  }),
                ],
              }),
              i.jsxs("div", {
                className: "card card-pad text-sm",
                children: [
                  i.jsx("h2", {
                    className: "mb-2 font-semibold",
                    children: "Só quer testar?",
                  }),
                  i.jsx("p", {
                    className: "mb-3 text-muted",
                    children:
                      "Carregue uma análise com perfis totalmente fictícios.",
                  }),
                  i.jsxs(te, {
                    onClick: () => {
                      const N = lv(1);
                      (o({
                        type: "ADD_SNAPSHOT",
                        snapshot: {
                          id: Mr(),
                          createdAt: new Date().toISOString(),
                          label: "Demonstração",
                          sources: ["dados fictícios"],
                          followers: N.followers,
                          following: N.following,
                        },
                      }),
                        Kt("dashboard"));
                    },
                    children: [
                      i.jsx(Ar, { size: 16 }),
                      " Usar dados fictícios",
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function Rn({ title: c, children: o }) {
  return i.jsxs("section", {
    className: "card card-pad mb-5",
    children: [
      i.jsx("h2", { className: "mb-4 text-sm font-semibold", children: c }),
      o,
    ],
  });
}
function x2() {
  const {
      data: c,
      dispatch: o,
      encrypted: d,
      enableEncryption: r,
      disableEncryption: h,
      lock: E,
      wipeAll: p,
    } = Hl(),
    z = Yn(),
    C = L.useRef(null),
    [M, j] = L.useState(""),
    [m, O] = L.useState(""),
    [B, R] = L.useState(!1),
    [N, U] = L.useState(null),
    { theme: Y, dailyLimit: ne, maxSnapshots: V } = c.settings,
    re = async () => {
      if (M.length < 8) return z("Use pelo menos 8 caracteres.", "warn");
      if (M !== m) return z("As senhas não conferem.", "warn");
      (R(!0),
        await r(M),
        R(!1),
        j(""),
        O(""),
        z("Dados protegidos com senha."));
    },
    He = async (ue) => {
      if (ue)
        try {
          U({ restore: JSON.parse(await ue.text()) });
        } catch {
          z("Arquivo de backup inválido.", "bad");
        }
    };
  return i.jsxs(i.Fragment, {
    children: [
      i.jsx(pl, { title: "Configurações" }),
      i.jsx(Rn, {
        title: "Aparência",
        children: i.jsxs("div", {
          className: "flex gap-2",
          children: [
            i.jsxs(te, {
              variant: Y === "dark" ? "primary" : "secondary",
              onClick: () =>
                o({ type: "SET_SETTINGS", settings: { theme: "dark" } }),
              children: [i.jsx(Cy, { size: 16 }), " Escuro"],
            }),
            i.jsxs(te, {
              variant: Y === "light" ? "primary" : "secondary",
              onClick: () =>
                o({ type: "SET_SETTINGS", settings: { theme: "light" } }),
              children: [i.jsx(Ly, { size: 16 }), " Claro"],
            }),
          ],
        }),
      }),
      i.jsx(Rn, {
        title: "Limites",
        children: i.jsxs("div", {
          className: "grid gap-4 sm:grid-cols-2",
          children: [
            i.jsxs("div", {
              children: [
                i.jsx("label", {
                  className: "label",
                  htmlFor: "limit",
                  children: "Lembrete diário de remoções (1–100)",
                }),
                i.jsx("input", {
                  id: "limit",
                  type: "number",
                  min: 1,
                  max: 100,
                  className: "input",
                  value: ne,
                  onChange: (ue) =>
                    o({
                      type: "SET_SETTINGS",
                      settings: { dailyLimit: Number(ue.target.value) },
                    }),
                }),
                i.jsx("p", {
                  className: "mt-1.5 text-xs text-muted",
                  children:
                    "Só avisa, não bloqueia. Ir devagar ajuda a evitar restrições do Instagram.",
                }),
              ],
            }),
            i.jsxs("div", {
              children: [
                i.jsx("label", {
                  className: "label",
                  htmlFor: "maxsnap",
                  children: "Máximo de análises guardadas (2–200)",
                }),
                i.jsx("input", {
                  id: "maxsnap",
                  type: "number",
                  min: 2,
                  max: 200,
                  className: "input",
                  value: V,
                  onChange: (ue) =>
                    o({
                      type: "SET_SETTINGS",
                      settings: { maxSnapshots: Number(ue.target.value) },
                    }),
                }),
                i.jsx("p", {
                  className: "mt-1.5 text-xs text-muted",
                  children:
                    "As mais antigas são descartadas ao passar do limite.",
                }),
              ],
            }),
          ],
        }),
      }),
      i.jsx(Rn, {
        title: "Proteção por senha",
        children: d
          ? i.jsxs("div", {
              className: "space-y-3",
              children: [
                i.jsx(La, {
                  tone: "ok",
                  icon: i.jsx(yl, { size: 16 }),
                  children:
                    "Seus dados estão criptografados (AES-256-GCM) neste navegador.",
                }),
                i.jsxs("div", {
                  className: "flex flex-wrap gap-2",
                  children: [
                    i.jsxs(te, {
                      onClick: () => {
                        E();
                      },
                      children: [i.jsx(zc, { size: 16 }), " Bloquear agora"],
                    }),
                    i.jsx(te, {
                      variant: "danger",
                      onClick: () => U("disable"),
                      children: "Desativar proteção",
                    }),
                  ],
                }),
              ],
            })
          : i.jsxs("div", {
              className: "space-y-3",
              children: [
                i.jsx("p", {
                  className: "text-sm text-muted",
                  children:
                    "Criptografa tudo o que a extensão guarda. Ao abrir, será pedida a senha.",
                }),
                i.jsx(La, {
                  tone: "warn",
                  children:
                    "Não há recuperação de senha. Se esquecer, só é possível apagar os dados.",
                }),
                i.jsxs("div", {
                  className: "grid max-w-xl gap-3 sm:grid-cols-2",
                  children: [
                    i.jsx("input", {
                      "aria-label": "Senha",
                      type: "password",
                      autoComplete: "new-password",
                      className: "input",
                      placeholder: "Senha (8+ caracteres)",
                      value: M,
                      onChange: (ue) => j(ue.target.value),
                    }),
                    i.jsx("input", {
                      "aria-label": "Confirmar senha",
                      type: "password",
                      autoComplete: "new-password",
                      className: "input",
                      placeholder: "Confirmar senha",
                      value: m,
                      onChange: (ue) => O(ue.target.value),
                    }),
                  ],
                }),
                i.jsxs(te, {
                  variant: "primary",
                  disabled: B || !M,
                  onClick: () => {
                    re();
                  },
                  children: [
                    i.jsx(zc, { size: 16 }),
                    " ",
                    B ? "Protegendo…" : "Ativar proteção",
                  ],
                }),
              ],
            }),
      }),
      i.jsxs(Rn, {
        title: "Backup",
        children: [
          i.jsxs("p", {
            className: "mb-3 text-sm text-muted",
            children: [
              "O backup é um arquivo JSON ",
              i.jsx("b", { children: "sem criptografia" }),
              " com análises, protegidos e fila. Guarde-o em local seguro.",
            ],
          }),
          i.jsxs("div", {
            className: "flex flex-wrap gap-2",
            children: [
              i.jsxs(te, {
                onClick: () =>
                  ma(
                    `backup-seguidores-locais-${Ya()}.json`,
                    JSON.stringify(c, null, 2),
                    "application/json",
                  ),
                children: [i.jsx(Ba, { size: 16 }), " Exportar backup"],
              }),
              i.jsxs(te, {
                onClick: () => C.current?.click(),
                children: [i.jsx(Vu, { size: 16 }), " Restaurar backup"],
              }),
              i.jsx("input", {
                ref: C,
                type: "file",
                accept: ".json",
                className: "hidden",
                onChange: (ue) => {
                  (He(ue.target.files?.[0]), (ue.target.value = ""));
                },
              }),
            ],
          }),
        ],
      }),
      i.jsx(Rn, {
        title: "Privacidade",
        children: i.jsxs("ul", {
          className: "space-y-2 text-sm text-muted",
          children: [
            i.jsxs("li", {
              className: "flex gap-2",
              children: [
                i.jsx(zy, { size: 16, className: "mt-0.5 shrink-0" }),
                " Tudo fica em ",
                i.jsx("code", { children: "chrome.storage.local" }),
                ", neste navegador.",
              ],
            }),
            i.jsxs("li", {
              className: "flex gap-2",
              children: [
                i.jsx(yl, { size: 16, className: "mt-0.5 shrink-0" }),
                " Permissões: ",
                i.jsx("code", { children: "storage" }),
                " e ",
                i.jsx("code", { children: "unlimitedStorage" }),
                ". Também usa scripting e acesso ao site www.instagram.com para revisão online. Não lê cookies nem usa APIs privadas.",
              ],
            }),
            i.jsxs("li", {
              className: "flex gap-2",
              children: [
                i.jsx(yl, { size: 16, className: "mt-0.5 shrink-0" }),
                " A revisão automática é opcional, requer sua autorização e utiliza apenas a interface visível do Instagram.",
              ],
            }),
          ],
        }),
      }),
      i.jsx(Rn, {
        title: "Zona de perigo",
        children: i.jsxs(te, {
          variant: "danger",
          onClick: () => U("wipe"),
          children: [i.jsx(Gu, { size: 16 }), " Apagar todos os dados"],
        }),
      }),
      i.jsx(Bn, {
        open: N === "wipe",
        danger: !0,
        title: "Apagar todos os dados",
        confirmLabel: "Apagar tudo",
        requireText: "APAGAR",
        onCancel: () => U(null),
        onConfirm: () => {
          (p(), U(null), z("Dados apagados."));
        },
        children:
          "Análises, perfis protegidos, fila e configurações serão removidos deste navegador. Não dá para desfazer.",
      }),
      i.jsx(Bn, {
        open: N === "disable",
        danger: !0,
        title: "Desativar proteção",
        confirmLabel: "Desativar",
        onCancel: () => U(null),
        onConfirm: () => {
          (h(), U(null), z("Proteção desativada.", "warn"));
        },
        children: "Os dados passarão a ser guardados sem criptografia.",
      }),
      i.jsx(Bn, {
        open: typeof N == "object" && N !== null,
        title: "Restaurar backup",
        confirmLabel: "Substituir dados atuais",
        danger: !0,
        onCancel: () => U(null),
        onConfirm: () => {
          (typeof N == "object" &&
            N &&
            o({ type: "REPLACE_ALL", data: N.restore }),
            U(null),
            z("Backup restaurado."));
        },
        children:
          "Os dados atuais serão substituídos pelo conteúdo do arquivo. Itens inválidos são descartados.",
      }),
    ],
  });
}
function p2() {
  const { unlock: c, wipeAll: o } = Hl(),
    [d, r] = L.useState(""),
    [h, E] = L.useState(!1),
    [p, z] = L.useState(!1),
    [C, M] = L.useState(!1),
    j = async () => {
      (z(!0), E(!(await c(d))), z(!1));
    };
  return i.jsxs("div", {
    className: "grid min-h-full place-items-center p-6",
    children: [
      i.jsxs("form", {
        className: "card w-full max-w-sm space-y-4 p-6",
        onSubmit: (m) => {
          (m.preventDefault(), j());
        },
        children: [
          i.jsx("div", {
            className:
              "grid h-12 w-12 place-items-center rounded-2xl bg-brand/10 text-brand",
            children: i.jsx(zc, { size: 22 }),
          }),
          i.jsx("h1", {
            className: "text-xl font-semibold",
            children: "Dados protegidos",
          }),
          i.jsxs("div", {
            children: [
              i.jsx("label", {
                htmlFor: "pw",
                className: "label",
                children: "Senha",
              }),
              i.jsx("input", {
                id: "pw",
                type: "password",
                autoFocus: !0,
                className: "input",
                value: d,
                onChange: (m) => r(m.target.value),
                autoComplete: "current-password",
              }),
              h &&
                i.jsx("p", {
                  role: "alert",
                  className: "mt-2 text-sm text-bad",
                  children: "Senha incorreta.",
                }),
            ],
          }),
          i.jsx(te, {
            type: "submit",
            variant: "primary",
            className: "w-full",
            disabled: p || !d,
            children: p ? "Verificando…" : "Desbloquear",
          }),
          i.jsx("button", {
            type: "button",
            className: "text-xs text-muted hover:text-bad",
            onClick: () => M(!0),
            children: "Esqueci a senha — apagar dados",
          }),
        ],
      }),
      i.jsx(Bn, {
        open: C,
        danger: !0,
        title: "Apagar todos os dados",
        confirmLabel: "Apagar tudo",
        requireText: "APAGAR",
        onCancel: () => M(!1),
        onConfirm: () => {
          (o(), M(!1));
        },
        children:
          "Sem a senha os dados não podem ser recuperados. Apagar permite começar do zero.",
      }),
    ],
  });
}
const SmartHistoryPanel = createHistoryPanel(L, Hl);
function SLReviewPanel({ route }) {
  const app = Hl(),
    { data, current, dispatch, protectedSet } = app;
  const latest = L.useRef(app);
  latest.current = app;
  const token = L.useRef(null),
    [localRunning, setRunning] = L.useState(""),
    [message, setMessage] = L.useState(""),
    [person, setPerson] = L.useState(""),
    [now, setNow] = L.useState(Date.now()),
    [filter, setFilter] = L.useState("unavailable"),
    [ack, setAck] = L.useState(false),
    [mode, setMode] = L.useState("remove"),
    [bgJob, setBgJob] = L.useState(null),
    [starting, setStarting] = L.useState(false);
  const bgBusy = !!(bgJob?.active || bgJob?.inFlight),
    running = localRunning || (bgBusy || starting ? "remove" : "");
  L.useEffect(() => {
    let live = true;
    const key = "sl:background-review:v1";
    const change = (changes, area) => {
      if (area === "session" && changes[key] && live)
        setBgJob(changes[key].newValue || null);
    };
    chrome.storage.onChanged.addListener(change);
    chrome.storage.session.get(key).then((x) => {
      if (live) setBgJob(x[key] || null);
    });
    return () => {
      live = false;
      chrome.storage.onChanged.removeListener(change);
    };
  }, []);
  const shownMessage =
    !localRunning && (bgBusy || (mode === "remove" && !app.encrypted)) && bgJob
      ? bgJob.message
      : message;
  const shownPerson = !localRunning && bgBusy ? bgJob.person : person;

  L.useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => {
      clearInterval(id);
      if (token.current) token.current.cancel = true;
    };
  }, []);
  const users = current?.analysis.notFollowingBack ?? [],
    sid = current?.snapshot.id ?? "",
    checks = data.checks ?? [],
    { map, out } = summarize(users, checks, sid, data),
    progress = cleanProgress(data.reviewProgress?.[running || mode]),
    pending = eligible(users, data.queue, protectedSet, map);
  const pause = async () => {
    if (bgBusy) {
      try {
        const r = await chrome.runtime.sendMessage({ type: "SL_BG_PAUSE" });
        if (!r?.ok) throw Error(r?.error || "Falha ao pausar.");
      } catch (e) {
        setMessage(e.message);
        window.alert(e.message);
      }
      return;
    }
    if (token.current) token.current.cancel = true;
    setMessage(
      "Pausa solicitada. Uma ação já enviada ao Instagram pode terminar; confira o perfil atual.",
    );
  };
  async function start(which) {
    if (running || !ack || !sid) return;
    if (which !== "remove" || app.encrypted) {
      const j = (await chrome.storage.session.get("sl:background-review:v1"))[
        "sl:background-review:v1"
      ];
      if (j?.active || j?.inFlight) {
        setMessage("Pause a sessão em segundo plano primeiro.");
        return;
      }
      return startLocal(which);
    }
    setMode("remove");
    setStarting(true);
    setMessage("Preparando sessão em segundo plano…");
    setBgJob(null);
    try {
      await app.flush();
      const r = await chrome.runtime.sendMessage({ type: "SL_BG_START", sid });
      if (!r?.ok) throw Error(r?.error || "Falha ao iniciar.");
      setBgJob(
        (await chrome.storage.session.get("sl:background-review:v1"))[
          "sl:background-review:v1"
        ] || r.job,
      );
      setAck(false);
    } catch (e) {
      setMessage(e.message);
    } finally {
      setStarting(false);
    }
  }

  async function startLocal(which) {
    if (token.current || !ack || !sid) return;
    const t = { cancel: false };
    token.current = t;
    setMode(which);
    setRunning(which);
    setMessage("Preparando sessão de verificação…");
    const alive = () =>
      !t.cancel && latest.current.current?.snapshot.id === sid;
    let tabId;
    try {
      await navigator.locks.request(
        "sl-review-exclusive",
        { ifAvailable: true },
        async (lock) => {
          if (!lock) {
            setMessage("Já existe uma sessão em outra aba.");
            return;
          }
          const bg = (
            await chrome.storage.session.get("sl:background-review:v1")
          )["sl:background-review:v1"];
          if (bg?.active || bg?.inFlight) {
            setMessage("Pause a sessão em segundo plano primeiro.");
            return;
          }
          if (!alive()) return;
          const tab = await chrome.tabs.create({
            url: "https://www.instagram.com/",
            active: false,
          });
          tabId = tab.id;
          if (tabId == null)
            throw new Error("Não foi possível abrir a aba do Instagram.");
          let p = cleanProgress(latest.current.data.reviewProgress?.[which]);
          const seen = new Set();
          let completedToday = F0(latest.current.data.queue);
          while (alive()) {
            const a = latest.current,
              raw = a.current.analysis.notFollowingBack,
              checked = summarize(raw, a.data.checks ?? [], sid, a.data).map;
            const candidates =
              which === "scan"
                ? raw
                    .filter(
                      (u) =>
                        !checked.has(u.username) ||
                        checked.get(u.username) === "unknown",
                    )
                    .map((u) => u.username)
                : eligible(raw, a.data.queue, a.protectedSet, checked);
            const user = candidates.find((u) => !seen.has(u));
            if (!user) {
              setMessage(
                "Sessão concluída: não há mais perfis elegíveis nesta fila.",
              );
              break;
            }
            if (
              which === "remove" &&
              Math.max(completedToday, F0(a.data.queue)) >=
                a.data.settings.dailyLimit
            ) {
              setMessage(
                "Limite diário configurado atingido. A sessão foi pausada.",
              );
              break;
            }
            while (alive() && Date.now() < p.nextAt) {
              setPerson("");
              setMessage(
                p.count === 0
                  ? which === "scan"
                    ? "Intervalo de 2 minutos entre blocos de análise."
                    : "Intervalo de 15 minutos entre blocos de remoção."
                  : "Aguardando o próximo perfil.",
              );
              await new Promise((r) => setTimeout(r, 1000));
            }
            if (!alive()) break;
            // Recheck queue and protection after the wait, before any click.
            const guard = () => {
              if (!alive()) return false;
              const x = latest.current;
              return (
                which === "scan" ||
                (!x.protectedSet.has(user) &&
                  x.data.queue.some(
                    (q) => q.username === user && q.status === "pending",
                  ) &&
                  F0(x.data.queue) < x.data.settings.dailyLimit)
              );
            };
            if (!guard()) {
              seen.add(user);
              continue;
            }
            seen.add(user);
            p = nextSlot(p.count, Date.now(), which);
            dispatch({ type: "SL_PROGRESS", mode: which, progress: p });
            setPerson(user);
            setMessage(
              which === "scan"
                ? "Verificando disponibilidade…"
                : "Verificando antes de deixar de seguir…",
            );
            const result = await visit(tabId, user, guard, which === "remove");
            if (p.count === 0) {
              p = {
                ...p,
                nextAt: Date.now() + (which === "scan" ? SCAN_REST : REST),
              };
              dispatch({ type: "SL_PROGRESS", mode: which, progress: p });
            }
            if (result.cancelled) {
              if (!alive()) break;
              continue;
            }
            if (!alive()) {
              break;
            }
            dispatch({
              type: "SL_CHECK",
              record: {
                snapshotId: sid,
                username: user,
                status: result.status,
                checkedAt: new Date().toISOString(),
              },
            });
            if (result.status === "removed") {
              completedToday++;
              dispatch({
                type: "QUEUE_RESOLVE",
                username: user,
                status: "done",
                now: new Date().toISOString(),
              });
            }
            setMessage(
              "@" +
                user +
                ": " +
                ({
                  active: "perfil acessível",
                  unavailable: "perfil indisponível (motivo não confirmado)",
                  notfollowing: "você já não segue este perfil",
                  unknown: "não verificado",
                  removed: "remoção confirmada",
                }[result.status] || "resultado desconhecido"),
            );
            if (result.stop) {
              setMessage(
                (result.reason || "Resultado incerto.") + " Sessão pausada.",
              );
              break;
            }
            await new Promise((r) => setTimeout(r, 300));
          }
        },
      );
    } catch (e) {
      setMessage("Sessão interrompida: " + (e?.message || "erro inesperado"));
    } finally {
      if (token.current === t) {
        token.current = null;
        setRunning("");
        setPerson("");
        setAck(false);
      }
    }
  }
  if (
    !current ||
    (!running && !["dashboard", "notFollowingBack", "queue"].includes(route))
  )
    return null;
  const labels = {
    active: "Acessíveis e ainda seguidos",
    unavailable: "Indisponíveis",
    notfollowing: "Você já não segue",
    unknown: "Verificação inconclusiva",
    removed: "Remoção confirmada",
    unchecked: "Ainda não verificados",
  };
  const selected = users.filter(
    (u) => (map.get(u.username) || "unchecked") === filter,
  );
  const remaining = Math.max(0, Math.ceil((progress.nextAt - now) / 1000));
  const add = () =>
    dispatch({
      type: "QUEUE_ADD",
      usernames: users
        .filter(
          (u) =>
            map.get(u.username) === "active" && !protectedSet.has(u.username),
        )
        .map((u) => u.username),
      now: new Date().toISOString(),
    });
  return i.jsxs("section", {
    className: "card card-pad mb-5 space-y-3",
    children: [
      i.jsx("h2", {
        className: "text-lg font-semibold",
        children: "Verificação online e fila automática",
      }),
      i.jsx("p", {
        className: "text-sm text-muted",
        children:
          "A exportação é histórica. Verificamos o perfil no site do Instagram usando a conta aberta no Chrome, sem APIs privadas. “Indisponível” não comprova desativação: também pode indicar exclusão, troca de nome ou bloqueio.",
      }),
      i.jsxs("div", {
        className: "grid gap-2 sm:grid-cols-3",
        children: [
          i.jsxs("div", {
            className: "rounded-xl bg-raised p-3",
            children: [
              i.jsx("div", {
                className: "num text-2xl font-semibold",
                children: ae(users.length),
              }),
              i.jsx("div", {
                className: "text-xs text-muted",
                children: "Total bruto da exportação",
              }),
            ],
          }),
          ...Object.entries(labels).map(([key, label]) =>
            i.jsxs(
              "button",
              {
                type: "button",
                className:
                  "rounded-xl bg-raised p-3 text-left hover:bg-surface",
                onClick: () => setFilter(key),
                children: [
                  i.jsx("div", {
                    className: "num text-xl font-semibold",
                    children: ae(out[key]),
                  }),
                  i.jsx("div", {
                    className: "text-xs text-muted",
                    children: label,
                  }),
                ],
              },
              key,
            ),
          ),
        ],
      }),
      i.jsx("p", {
        className: "text-xs text-muted",
        children:
          "Os acessíveis são candidatos com botão Seguindo confirmado, mas a reciprocidade continua baseada na exportação. Indisponíveis e já não seguidos são ignorados pela fila automática; inconclusivos são verificados novamente antes de qualquer ação.",
      }),
      i.jsxs("div", {
        className: "flex flex-wrap gap-2 items-center",
        children: [
          i.jsx(te, {
            onClick: add,
            disabled: !!running || !out.active,
            children: "Enfileirar acessíveis não protegidos",
          }),
          i.jsx("span", {
            className: "text-sm text-muted",
            children:
              ae(pending.length) +
              " elegíveis na fila • limite diário: " +
              data.settings.dailyLimit +
              (!pending.length
                ? " • Enfileire os acessíveis para iniciar."
                : ""),
          }),
        ],
      }),
      i.jsxs("details", {
        className: "rounded-xl border border-line p-3",
        children: [
          i.jsx("summary", {
            className: "cursor-pointer text-sm font-medium",
            children: "Consultar perfis por situação",
          }),
          i.jsx("select", {
            className: "input mt-3",
            value: filter,
            onChange: (e) => setFilter(e.target.value),
            children: Object.entries(labels).map(([key, label]) =>
              i.jsx(
                "option",
                { value: key, children: label + " (" + out[key] + ")" },
                key,
              ),
            ),
          }),
          i.jsx("ul", {
            className: "mt-2 max-h-64 overflow-y-auto divide-y divide-line",
            children: selected
              .slice(0, 200)
              .map((u) =>
                i.jsx(
                  "li",
                  {
                    className: "py-1 text-sm",
                    children: i.jsx(Ga, { username: u.username }),
                  },
                  u.username,
                ),
              ),
          }),
          i.jsx("p", {
            className: "text-xs text-muted mt-2",
            children:
              "Mostrando " +
              Math.min(selected.length, 200) +
              " de " +
              selected.length +
              " perfis.",
          }),
        ],
      }),
      i.jsx("p", {
        className: "text-sm text-muted",
        children:
          "Análise rápida: mantenha o painel aberto. Remoção: aguarda pelo menos 1 minuto após cada tentativa, com 15 minutos de intervalo a cada 50 tentativas e o limite diário configurado. A remoção funciona em segundo plano com o navegador e a aba do Instagram abertos e o computador acordado. Ao fechar o navegador, a sessão não reinicia sozinha. " +
          (app.encrypted
            ? "Dados criptografados: a remoção usa o modo local e exige painel aberto e desbloqueado."
            : "Pause antes de editar os dados. Resultados incertos e restrições interrompem a sessão."),
      }),
      i.jsxs("label", {
        className: "flex gap-2 text-sm items-start",
        children: [
          i.jsx("input", {
            type: "checkbox",
            checked: ack,
            disabled: !!running,
            onChange: (e) => setAck(e.target.checked),
          }),
          "Confirmei que estou conectado à conta correta no Instagram e autorizo a modalidade que eu iniciar. A automação pode causar restrições e não garante que o Instagram aceitará as ações.",
        ],
      }),
      i.jsxs("div", {
        className: "flex flex-wrap gap-2",
        children: [
          i.jsx(te, {
            variant: "secondary",
            disabled: !ack || !!running || !users.length,
            onClick: () => start("scan"),
            children: "Iniciar análise automática rápida",
          }),
          i.jsx(te, {
            variant: "primary",
            disabled: !ack || !!running || !pending.length,
            onClick: () => start("remove"),
            children: "Iniciar deixar de seguir automático",
          }),
          i.jsx(te, {
            variant: "danger",
            disabled: !running,
            onClick: pause,
            children: "Pausar",
          }),
        ],
      }),
      i.jsxs("div", {
        className: "rounded-xl bg-raised p-3 text-sm",
        children: [
          i.jsx("div", {
            className: "font-semibold",
            children: running
              ? running === "scan"
                ? "Analisando"
                : "Removendo da fila"
              : "Parado",
          }),
          i.jsx("div", {
            children:
              "Bloco: " +
              progress.count +
              "/50" +
              (remaining
                ? " • Próxima tentativa em " +
                  Math.floor(remaining / 60) +
                  ":" +
                  String(remaining % 60).padStart(2, "0")
                : ""),
          }),
          shownPerson &&
            i.jsx("div", { children: "Perfil atual: @" + shownPerson }),
          i.jsx("p", {
            className: "text-muted",
            role: "status",
            children: shownMessage || "Nenhuma sessão iniciada.",
          }),
        ],
      }),
    ],
  });
}

function b2() {
  const { status: c, current: o, data: d, encrypted: r, lock: h } = Hl(),
    [E, p] = Vy();
  if (c === "loading")
    return i.jsx("div", {
      className: "grid h-full place-items-center text-sm text-muted",
      children: "Carregando…",
    });
  if (c === "locked") return i.jsx(p2, {});
  const z = o?.analysis,
    C = d.queue.filter((m) => m.status === "pending").length,
    M = [
      { id: "dashboard", label: "Painel", icon: i.jsx(Oy, { size: 18 }) },
      {
        id: "notFollowingBack",
        label: "Não seguem de volta (export.)",
        icon: i.jsx(Y0, { size: 18 }),
        count: z?.notFollowingBack.length,
      },
      {
        id: "fans",
        label: "Eu não sigo",
        icon: i.jsx(G0, { size: 18 }),
        count: z?.fans.length,
      },
      {
        id: "mutual",
        label: "Mútuos",
        icon: i.jsx(B0, { size: 18 }),
        count: z?.mutual.length,
      },
      {
        id: "protected",
        label: "Protegidos",
        icon: i.jsx(yl, { size: 18 }),
        count: d.protectedList.length,
      },
      {
        id: "queue",
        label: "Fila de revisão",
        icon: i.jsx(H0, { size: 18 }),
        count: C,
      },
      { id: "history", label: "Histórico", icon: i.jsx(R0, { size: 18 }) },
      { id: "import", label: "Importar", icon: i.jsx(Vu, { size: 18 }) },
      { id: "settings", label: "Configurações", icon: i.jsx(Ry, { size: 18 }) },
    ],
    j =
      E === "dashboard"
        ? i.jsx(zx, {})
        : E === "notFollowingBack" || E === "fans" || E === "mutual"
          ? i.jsx(Hx, { category: E })
          : E === "protected"
            ? i.jsx(qx, {})
            : E === "queue"
              ? i.jsx(Bx, {})
              : E === "history"
                ? i.jsx(Lx, {})
                : E === "import"
                  ? i.jsx(y2, {})
                  : i.jsx(x2, {});
  return i.jsxs("div", {
    className: "flex h-full flex-col md:flex-row",
    children: [
      i.jsxs("nav", {
        "aria-label": "Principal",
        className:
          "shrink-0 border-b border-line bg-surface md:flex md:h-full md:w-64 md:flex-col md:border-b-0 md:border-r",
        children: [
          i.jsxs("div", {
            className: "flex items-center gap-2.5 px-5 py-4",
            children: [
              i.jsx("img", {
                src: "icons/icon32.png",
                alt: "",
                className: "h-7 w-7 rounded-lg",
              }),
              i.jsx("span", {
                className: "font-semibold tracking-tight",
                children: "Não Seguidores Free",
              }),
            ],
          }),
          i.jsx("ul", {
            className:
              "flex gap-1 overflow-x-auto px-3 pb-3 md:flex-1 md:flex-col md:overflow-y-auto md:pb-0",
            children: M.map((m) =>
              i.jsx(
                "li",
                {
                  className: "shrink-0",
                  children: i.jsxs("button", {
                    type: "button",
                    onClick: () => p(m.id),
                    "aria-current": E === m.id ? "page" : void 0,
                    className: ll(
                      "flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm transition",
                      E === m.id
                        ? "bg-brand/12 font-medium text-brand"
                        : "text-muted hover:bg-raised hover:text-ink",
                    ),
                    children: [
                      m.icon,
                      i.jsx("span", {
                        className: "flex-1 whitespace-nowrap text-left",
                        children: m.label,
                      }),
                      m.count !== void 0 &&
                        m.count > 0 &&
                        i.jsx("span", {
                          className:
                            "num rounded-full bg-raised px-2 py-0.5 text-[11px] text-muted",
                          children: ae(m.count),
                        }),
                    ],
                  }),
                },
                m.id,
              ),
            ),
          }),
          i.jsxs("div", {
            className:
              "hidden space-y-3 border-t border-line p-4 text-xs text-muted md:block",
            children: [
              r &&
                i.jsxs("button", {
                  type: "button",
                  onClick: () => {
                    h();
                  },
                  className: "flex items-center gap-2 hover:text-ink",
                  children: [i.jsx(zc, { size: 14 }), " Bloquear"],
                }),
              i.jsx("p", {
                className: "leading-relaxed",
                children:
                  "Dados locais. A verificação acessa o site do Instagram.",
              }),
            ],
          }),
        ],
      }),
      i.jsx("main", {
        className: "min-h-0 flex-1 overflow-y-auto",
        children: i.jsx("div", {
          className: "mx-auto max-w-6xl px-4 py-6 md:px-8 md:py-8",
          children: [i.jsx(SmartHistoryPanel, {}), i.jsx(SLReviewPanel, { route: E }), j],
        }),
      }),
    ],
  });
}
yy.createRoot(document.getElementById("root")).render(
  i.jsx(L.StrictMode, {
    children: i.jsx(fx, { children: i.jsx(nx, { children: i.jsx(b2, {}) }) }),
  }),
);
