import {
  Router
} from "./chunk-O63L2YJZ.js";
import "./chunk-AZPS4H3J.js";
import "./chunk-H7TGVDMU.js";
import "./chunk-TO26TJ65.js";
import {
  Location
} from "./chunk-LL5QICPS.js";
import "./chunk-FTH4AG6A.js";
import {
  Inject,
  Injectable,
  InjectionToken,
  Injector,
  NgModule,
  Optional,
  VERSION,
  inject,
  makeEnvironmentProviders,
  setClassMetadata,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵinject
} from "./chunk-4JLHK2ER.js";
import "./chunk-UVWZ5J6D.js";
import {
  defer,
  iif,
  merge
} from "./chunk-VRXF5WQJ.js";
import {
  BehaviorSubject,
  ReplaySubject,
  Subject,
  catchError,
  concatMap,
  distinctUntilChanged,
  filter,
  first,
  from,
  map,
  mapTo,
  mergeMap,
  of,
  pluck,
  scan,
  shareReplay,
  switchMap,
  take,
  takeUntil,
  tap,
  throwError,
  withLatestFrom
} from "./chunk-ZZ3DYBPQ.js";
import {
  __async,
  __objRest,
  __spreadProps,
  __spreadValues
} from "./chunk-EGNDA33F.js";

// ../../node_modules/@auth0/auth0-spa-js/dist/auth0-spa-js.production.esm.js
function e(e3, t2) {
  var n2 = {};
  for (var o2 in e3) Object.prototype.hasOwnProperty.call(e3, o2) && t2.indexOf(o2) < 0 && (n2[o2] = e3[o2]);
  if (null != e3 && "function" == typeof Object.getOwnPropertySymbols) {
    var r2 = 0;
    for (o2 = Object.getOwnPropertySymbols(e3); r2 < o2.length; r2++) t2.indexOf(o2[r2]) < 0 && Object.prototype.propertyIsEnumerable.call(e3, o2[r2]) && (n2[o2[r2]] = e3[o2[r2]]);
  }
  return n2;
}
function t(e3, t2) {
  this.v = e3, this.k = t2;
}
function n(e3, t2) {
  (null == t2 || t2 > e3.length) && (t2 = e3.length);
  for (var n2 = 0, o2 = Array(t2); n2 < t2; n2++) o2[n2] = e3[n2];
  return o2;
}
function o(e3, t2, n2) {
  if ("function" == typeof e3 ? e3 === t2 : e3.has(t2)) return arguments.length < 3 ? t2 : n2;
  throw new TypeError("Private element is not present on this object");
}
function r(e3) {
  return new t(e3, 0);
}
function i(e3, t2) {
  if (t2.has(e3)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function a(e3, t2) {
  return e3.get(o(e3, t2));
}
function s(e3, t2, n2) {
  i(e3, t2), t2.set(e3, n2);
}
function c(e3, t2, n2) {
  return e3.set(o(e3, t2), n2), n2;
}
function u(e3, t2, n2) {
  return (t2 = (function(e4) {
    var t3 = (function(e5, t4) {
      if ("object" != typeof e5 || !e5) return e5;
      var n3 = e5[Symbol.toPrimitive];
      if (void 0 !== n3) {
        var o2 = n3.call(e5, t4 || "default");
        if ("object" != typeof o2) return o2;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return ("string" === t4 ? String : Number)(e5);
    })(e4, "string");
    return "symbol" == typeof t3 ? t3 : t3 + "";
  })(t2)) in e3 ? Object.defineProperty(e3, t2, { value: n2, enumerable: true, configurable: true, writable: true }) : e3[t2] = n2, e3;
}
function l(e3, t2) {
  var n2 = Object.keys(e3);
  if (Object.getOwnPropertySymbols) {
    var o2 = Object.getOwnPropertySymbols(e3);
    t2 && (o2 = o2.filter(function(t3) {
      return Object.getOwnPropertyDescriptor(e3, t3).enumerable;
    })), n2.push.apply(n2, o2);
  }
  return n2;
}
function h(e3) {
  for (var t2 = 1; t2 < arguments.length; t2++) {
    var n2 = null != arguments[t2] ? arguments[t2] : {};
    t2 % 2 ? l(Object(n2), true).forEach(function(t3) {
      u(e3, t3, n2[t3]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e3, Object.getOwnPropertyDescriptors(n2)) : l(Object(n2)).forEach(function(t3) {
      Object.defineProperty(e3, t3, Object.getOwnPropertyDescriptor(n2, t3));
    });
  }
  return e3;
}
function d(e3, t2) {
  if (null == e3) return {};
  var n2, o2, r2 = (function(e4, t3) {
    if (null == e4) return {};
    var n3 = {};
    for (var o3 in e4) if ({}.hasOwnProperty.call(e4, o3)) {
      if (-1 !== t3.indexOf(o3)) continue;
      n3[o3] = e4[o3];
    }
    return n3;
  })(e3, t2);
  if (Object.getOwnPropertySymbols) {
    var i2 = Object.getOwnPropertySymbols(e3);
    for (o2 = 0; o2 < i2.length; o2++) n2 = i2[o2], -1 === t2.indexOf(n2) && {}.propertyIsEnumerable.call(e3, n2) && (r2[n2] = e3[n2]);
  }
  return r2;
}
function p(e3, t2) {
  return (function(e4) {
    if (Array.isArray(e4)) return e4;
  })(e3) || (function(e4, t3) {
    var n2 = null == e4 ? null : "undefined" != typeof Symbol && e4[Symbol.iterator] || e4["@@iterator"];
    if (null != n2) {
      var o2, r2, i2, a2, s2 = [], c2 = true, u2 = false;
      try {
        if (i2 = (n2 = n2.call(e4)).next, 0 === t3) {
          if (Object(n2) !== n2) return;
          c2 = false;
        } else for (; !(c2 = (o2 = i2.call(n2)).done) && (s2.push(o2.value), s2.length !== t3); c2 = true) ;
      } catch (e5) {
        u2 = true, r2 = e5;
      } finally {
        try {
          if (!c2 && null != n2.return && (a2 = n2.return(), Object(a2) !== a2)) return;
        } finally {
          if (u2) throw r2;
        }
      }
      return s2;
    }
  })(e3, t2) || (function(e4, t3) {
    if (e4) {
      if ("string" == typeof e4) return n(e4, t3);
      var o2 = {}.toString.call(e4).slice(8, -1);
      return "Object" === o2 && e4.constructor && (o2 = e4.constructor.name), "Map" === o2 || "Set" === o2 ? Array.from(e4) : "Arguments" === o2 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o2) ? n(e4, t3) : void 0;
    }
  })(e3, t2) || (function() {
    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  })();
}
function f(e3) {
  return function() {
    return new m(e3.apply(this, arguments));
  };
}
function m(e3) {
  var n2, o2;
  function r2(n3, o3) {
    try {
      var a2 = e3[n3](o3), s2 = a2.value, c2 = s2 instanceof t;
      Promise.resolve(c2 ? s2.v : s2).then(function(t2) {
        if (c2) {
          var o4 = "return" === n3 && s2.k ? n3 : "next";
          if (!s2.k || t2.done) return r2(o4, t2);
          t2 = e3[o4](t2).value;
        }
        i2(!!a2.done, t2);
      }, function(e4) {
        r2("throw", e4);
      });
    } catch (e4) {
      i2(2, e4);
    }
  }
  function i2(e4, t2) {
    2 === e4 ? n2.reject(t2) : n2.resolve({ value: t2, done: e4 }), (n2 = n2.next) ? r2(n2.key, n2.arg) : o2 = null;
  }
  this._invoke = function(e4, t2) {
    return new Promise(function(i3, a2) {
      var s2 = { key: e4, arg: t2, resolve: i3, reject: a2, next: null };
      o2 ? o2 = o2.next = s2 : (n2 = o2 = s2, r2(e4, t2));
    });
  }, "function" != typeof e3.return && (this.return = void 0);
}
"function" == typeof SuppressedError && SuppressedError, m.prototype["function" == typeof Symbol && Symbol.asyncIterator || "@@asyncIterator"] = function() {
  return this;
}, m.prototype.next = function(e3) {
  return this._invoke("next", e3);
}, m.prototype.throw = function(e3) {
  return this._invoke("throw", e3);
}, m.prototype.return = function(e3) {
  return this._invoke("return", e3);
};
var y = { timeoutInSeconds: 60 };
var w = 1e4;
var g = "memory";
var v = { name: "auth0-spa-js", version: "2.20.0" };
var b = () => Date.now();
var k = "default";
var _ = class __ extends Error {
  constructor(e3, t2) {
    super(t2), this.error = e3, this.error_description = t2, Object.setPrototypeOf(this, __.prototype);
  }
  static fromPayload(e3) {
    let t2 = e3.error, n2 = e3.error_description;
    return new __(t2, n2);
  }
};
var S = class _S extends _ {
  constructor(e3, t2, n2) {
    let o2 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    super(e3, t2), this.state = n2, this.appState = o2, Object.setPrototypeOf(this, _S.prototype);
  }
};
var T = class _T extends _ {
  constructor(e3, t2, n2, o2) {
    let r2 = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
    super(e3, t2), this.connection = n2, this.state = o2, this.appState = r2, Object.setPrototypeOf(this, _T.prototype);
  }
};
var E = class _E extends _ {
  constructor() {
    super("timeout", "Timeout"), Object.setPrototypeOf(this, _E.prototype);
  }
};
var P = class _P extends E {
  constructor(e3) {
    super(), this.popup = e3, Object.setPrototypeOf(this, _P.prototype);
  }
};
var A = class _A extends _ {
  constructor(e3) {
    super("cancelled", "Popup closed"), this.popup = e3, Object.setPrototypeOf(this, _A.prototype);
  }
};
var I = class _I extends _ {
  constructor() {
    super("popup_open", "Unable to open a popup for loginWithPopup - window.open returned `null`"), Object.setPrototypeOf(this, _I.prototype);
  }
};
var R = class _R extends _ {
  constructor(e3, t2, n2, o2) {
    super(e3, t2), this.mfa_token = n2, this.mfa_requirements = o2, Object.setPrototypeOf(this, _R.prototype);
  }
};
var x = class _x extends _ {
  constructor(e3, t2) {
    super("missing_refresh_token", "Missing Refresh Token (audience: '".concat(j(e3, ["default"]), "', scope: '").concat(j(t2), "')")), this.audience = e3, this.scope = t2, Object.setPrototypeOf(this, _x.prototype);
  }
};
var C = class _C extends _ {
  constructor(e3, t2) {
    super("missing_scopes", "Missing requested scopes after refresh (audience: '".concat(j(e3, ["default"]), "', missing scope: '").concat(j(t2), "')")), this.audience = e3, this.scope = t2, Object.setPrototypeOf(this, _C.prototype);
  }
};
var O = class _O extends _ {
  constructor(e3) {
    super("use_dpop_nonce", "Server rejected DPoP proof: wrong nonce"), this.newDpopNonce = e3, Object.setPrototypeOf(this, _O.prototype);
  }
};
function j(e3) {
  return e3 && !(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).includes(e3) ? e3 : "";
}
var W = () => window.crypto;
var K = () => {
  const e3 = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_~.";
  let t2 = "";
  for (; t2.length < 43; ) {
    const n2 = W().getRandomValues(new Uint8Array(43 - t2.length));
    for (const o2 of n2) t2.length < 43 && o2 < 198 && (t2 += e3[o2 % 66]);
  }
  return t2;
};
var L = (e3) => btoa(e3);
var U = [{ key: "name", type: ["string"] }, { key: "version", type: ["string", "number"] }, { key: "env", type: ["object"] }];
var D = function(e3) {
  let t2 = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
  return Object.keys(e3).reduce((n2, o2) => {
    if (t2 && "env" === o2) return n2;
    const r2 = U.find((e4) => e4.key === o2);
    return r2 && r2.type.includes(typeof e3[o2]) && (n2[o2] = e3[o2]), n2;
  }, {});
};
var N = (t2) => {
  var n2 = t2.clientId, o2 = e(t2, ["clientId"]);
  return new URLSearchParams(((e3) => Object.keys(e3).filter((t3) => void 0 !== e3[t3]).reduce((t3, n3) => Object.assign(Object.assign({}, t3), { [n3]: e3[n3] }), {}))(Object.assign({ client_id: n2 }, o2))).toString();
};
var H = (e3) => __async(null, null, function* () {
  const t2 = W().subtle.digest({ name: "SHA-256" }, new TextEncoder().encode(e3));
  return yield t2;
});
var Z = (e3) => ((e4) => decodeURIComponent(atob(e4).split("").map((e5) => "%" + ("00" + e5.charCodeAt(0).toString(16)).slice(-2)).join("")))(e3.replace(/_/g, "/").replace(/-/g, "+"));
var J = (e3) => {
  const t2 = new Uint8Array(e3);
  return ((e4) => {
    const t3 = { "+": "-", "/": "_", "=": "" };
    return e4.replace(/[+/=]/g, (e5) => t3[e5]);
  })(window.btoa(String.fromCharCode(...Array.from(t2))));
};
var z = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
var M = {};
var X = {};
Object.defineProperty(X, "__esModule", { value: true });
var V = (function() {
  function e3() {
    var e4 = this;
    this.locked = /* @__PURE__ */ new Map(), this.addToLocked = function(t2, n2) {
      var o2 = e4.locked.get(t2);
      void 0 === o2 ? void 0 === n2 ? e4.locked.set(t2, []) : e4.locked.set(t2, [n2]) : void 0 !== n2 && (o2.unshift(n2), e4.locked.set(t2, o2));
    }, this.isLocked = function(t2) {
      return e4.locked.has(t2);
    }, this.lock = function(t2) {
      return new Promise(function(n2, o2) {
        e4.isLocked(t2) ? e4.addToLocked(t2, n2) : (e4.addToLocked(t2), n2());
      });
    }, this.unlock = function(t2) {
      var n2 = e4.locked.get(t2);
      if (void 0 !== n2 && 0 !== n2.length) {
        var o2 = n2.pop();
        e4.locked.set(t2, n2), void 0 !== o2 && setTimeout(o2, 0);
      } else e4.locked.delete(t2);
    };
  }
  return e3.getInstance = function() {
    return void 0 === e3.instance && (e3.instance = new e3()), e3.instance;
  }, e3;
})();
X.default = function() {
  return V.getInstance();
};
var F = z && z.__awaiter || function(e3, t2, n2, o2) {
  return new (n2 || (n2 = Promise))(function(r2, i2) {
    function a2(e4) {
      try {
        c2(o2.next(e4));
      } catch (e5) {
        i2(e5);
      }
    }
    function s2(e4) {
      try {
        c2(o2.throw(e4));
      } catch (e5) {
        i2(e5);
      }
    }
    function c2(e4) {
      e4.done ? r2(e4.value) : new n2(function(t3) {
        t3(e4.value);
      }).then(a2, s2);
    }
    c2((o2 = o2.apply(e3, t2 || [])).next());
  });
};
var G = z && z.__generator || function(e3, t2) {
  var n2, o2, r2, i2, a2 = { label: 0, sent: function() {
    if (1 & r2[0]) throw r2[1];
    return r2[1];
  }, trys: [], ops: [] };
  return i2 = { next: s2(0), throw: s2(1), return: s2(2) }, "function" == typeof Symbol && (i2[Symbol.iterator] = function() {
    return this;
  }), i2;
  function s2(i3) {
    return function(s3) {
      return (function(i4) {
        if (n2) throw new TypeError("Generator is already executing.");
        for (; a2; ) try {
          if (n2 = 1, o2 && (r2 = 2 & i4[0] ? o2.return : i4[0] ? o2.throw || ((r2 = o2.return) && r2.call(o2), 0) : o2.next) && !(r2 = r2.call(o2, i4[1])).done) return r2;
          switch (o2 = 0, r2 && (i4 = [2 & i4[0], r2.value]), i4[0]) {
            case 0:
            case 1:
              r2 = i4;
              break;
            case 4:
              return a2.label++, { value: i4[1], done: false };
            case 5:
              a2.label++, o2 = i4[1], i4 = [0];
              continue;
            case 7:
              i4 = a2.ops.pop(), a2.trys.pop();
              continue;
            default:
              if (!(r2 = a2.trys, (r2 = r2.length > 0 && r2[r2.length - 1]) || 6 !== i4[0] && 2 !== i4[0])) {
                a2 = 0;
                continue;
              }
              if (3 === i4[0] && (!r2 || i4[1] > r2[0] && i4[1] < r2[3])) {
                a2.label = i4[1];
                break;
              }
              if (6 === i4[0] && a2.label < r2[1]) {
                a2.label = r2[1], r2 = i4;
                break;
              }
              if (r2 && a2.label < r2[2]) {
                a2.label = r2[2], a2.ops.push(i4);
                break;
              }
              r2[2] && a2.ops.pop(), a2.trys.pop();
              continue;
          }
          i4 = t2.call(e3, a2);
        } catch (e4) {
          i4 = [6, e4], o2 = 0;
        } finally {
          n2 = r2 = 0;
        }
        if (5 & i4[0]) throw i4[1];
        return { value: i4[0] ? i4[1] : void 0, done: true };
      })([i3, s3]);
    };
  }
};
var Y = z;
Object.defineProperty(M, "__esModule", { value: true });
var B = X;
var q = "browser-tabs-lock-key";
var Q = { key: function(e3) {
  return F(Y, void 0, void 0, function() {
    return G(this, function(e4) {
      throw new Error("Unsupported");
    });
  });
}, getItem: function(e3) {
  return F(Y, void 0, void 0, function() {
    return G(this, function(e4) {
      throw new Error("Unsupported");
    });
  });
}, clear: function() {
  return F(Y, void 0, void 0, function() {
    return G(this, function(e3) {
      return [2, window.localStorage.clear()];
    });
  });
}, removeItem: function(e3) {
  return F(Y, void 0, void 0, function() {
    return G(this, function(e4) {
      throw new Error("Unsupported");
    });
  });
}, setItem: function(e3, t2) {
  return F(Y, void 0, void 0, function() {
    return G(this, function(e4) {
      throw new Error("Unsupported");
    });
  });
}, keySync: function(e3) {
  return window.localStorage.key(e3);
}, getItemSync: function(e3) {
  return window.localStorage.getItem(e3);
}, clearSync: function() {
  return window.localStorage.clear();
}, removeItemSync: function(e3) {
  return window.localStorage.removeItem(e3);
}, setItemSync: function(e3, t2) {
  return window.localStorage.setItem(e3, t2);
} };
function $(e3) {
  return new Promise(function(t2) {
    return setTimeout(t2, e3);
  });
}
function ee(e3) {
  for (var t2 = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXTZabcdefghiklmnopqrstuvwxyz", n2 = "", o2 = 0; o2 < e3; o2++) {
    n2 += t2[Math.floor(61 * Math.random())];
  }
  return n2;
}
var te = (function() {
  function e3(t2) {
    this.acquiredIatSet = /* @__PURE__ */ new Set(), this.storageHandler = void 0, this.id = Date.now().toString() + ee(15), this.acquireLock = this.acquireLock.bind(this), this.releaseLock = this.releaseLock.bind(this), this.releaseLock__private__ = this.releaseLock__private__.bind(this), this.waitForSomethingToChange = this.waitForSomethingToChange.bind(this), this.refreshLockWhileAcquired = this.refreshLockWhileAcquired.bind(this), this.storageHandler = t2, void 0 === e3.waiters && (e3.waiters = []);
  }
  return e3.prototype.acquireLock = function(t2, n2) {
    return void 0 === n2 && (n2 = 5e3), F(this, void 0, void 0, function() {
      var o2, r2, i2, a2, s2, c2, u2;
      return G(this, function(l2) {
        switch (l2.label) {
          case 0:
            o2 = Date.now() + ee(4), r2 = Date.now() + n2, i2 = q + "-" + t2, a2 = void 0 === this.storageHandler ? Q : this.storageHandler, l2.label = 1;
          case 1:
            return Date.now() < r2 ? [4, $(30)] : [3, 8];
          case 2:
            return l2.sent(), null !== a2.getItemSync(i2) ? [3, 5] : (s2 = this.id + "-" + t2 + "-" + o2, [4, $(Math.floor(25 * Math.random()))]);
          case 3:
            return l2.sent(), a2.setItemSync(i2, JSON.stringify({ id: this.id, iat: o2, timeoutKey: s2, timeAcquired: Date.now(), timeRefreshed: Date.now() })), [4, $(30)];
          case 4:
            return l2.sent(), null !== (c2 = a2.getItemSync(i2)) && (u2 = JSON.parse(c2)).id === this.id && u2.iat === o2 ? (this.acquiredIatSet.add(o2), this.refreshLockWhileAcquired(i2, o2), [2, true]) : [3, 7];
          case 5:
            return e3.lockCorrector(void 0 === this.storageHandler ? Q : this.storageHandler), [4, this.waitForSomethingToChange(r2)];
          case 6:
            l2.sent(), l2.label = 7;
          case 7:
            return o2 = Date.now() + ee(4), [3, 1];
          case 8:
            return [2, false];
        }
      });
    });
  }, e3.prototype.refreshLockWhileAcquired = function(e4, t2) {
    return F(this, void 0, void 0, function() {
      var n2 = this;
      return G(this, function(o2) {
        return setTimeout(function() {
          return F(n2, void 0, void 0, function() {
            var n3, o3, r2;
            return G(this, function(i2) {
              switch (i2.label) {
                case 0:
                  return [4, B.default().lock(t2)];
                case 1:
                  return i2.sent(), this.acquiredIatSet.has(t2) ? (n3 = void 0 === this.storageHandler ? Q : this.storageHandler, null === (o3 = n3.getItemSync(e4)) ? (B.default().unlock(t2), [2]) : ((r2 = JSON.parse(o3)).timeRefreshed = Date.now(), n3.setItemSync(e4, JSON.stringify(r2)), B.default().unlock(t2), this.refreshLockWhileAcquired(e4, t2), [2])) : (B.default().unlock(t2), [2]);
              }
            });
          });
        }, 1e3), [2];
      });
    });
  }, e3.prototype.waitForSomethingToChange = function(t2) {
    return F(this, void 0, void 0, function() {
      return G(this, function(n2) {
        switch (n2.label) {
          case 0:
            return [4, new Promise(function(n3) {
              var o2 = false, r2 = Date.now(), i2 = false;
              function a2() {
                if (i2 || (window.removeEventListener("storage", a2), e3.removeFromWaiting(a2), clearTimeout(s2), i2 = true), !o2) {
                  o2 = true;
                  var t3 = 50 - (Date.now() - r2);
                  t3 > 0 ? setTimeout(n3, t3) : n3(null);
                }
              }
              window.addEventListener("storage", a2), e3.addToWaiting(a2);
              var s2 = setTimeout(a2, Math.max(0, t2 - Date.now()));
            })];
          case 1:
            return n2.sent(), [2];
        }
      });
    });
  }, e3.addToWaiting = function(t2) {
    this.removeFromWaiting(t2), void 0 !== e3.waiters && e3.waiters.push(t2);
  }, e3.removeFromWaiting = function(t2) {
    void 0 !== e3.waiters && (e3.waiters = e3.waiters.filter(function(e4) {
      return e4 !== t2;
    }));
  }, e3.notifyWaiters = function() {
    void 0 !== e3.waiters && e3.waiters.slice().forEach(function(e4) {
      return e4();
    });
  }, e3.prototype.releaseLock = function(e4) {
    return F(this, void 0, void 0, function() {
      return G(this, function(t2) {
        switch (t2.label) {
          case 0:
            return [4, this.releaseLock__private__(e4)];
          case 1:
            return [2, t2.sent()];
        }
      });
    });
  }, e3.prototype.releaseLock__private__ = function(t2) {
    return F(this, void 0, void 0, function() {
      var n2, o2, r2, i2;
      return G(this, function(a2) {
        switch (a2.label) {
          case 0:
            return n2 = void 0 === this.storageHandler ? Q : this.storageHandler, o2 = q + "-" + t2, null === (r2 = n2.getItemSync(o2)) ? [2] : (i2 = JSON.parse(r2)).id !== this.id ? [3, 2] : [4, B.default().lock(i2.iat)];
          case 1:
            a2.sent(), this.acquiredIatSet.delete(i2.iat), n2.removeItemSync(o2), B.default().unlock(i2.iat), e3.notifyWaiters(), a2.label = 2;
          case 2:
            return [2];
        }
      });
    });
  }, e3.lockCorrector = function(t2) {
    for (var n2 = Date.now() - 5e3, o2 = t2, r2 = [], i2 = 0; ; ) {
      var a2 = o2.keySync(i2);
      if (null === a2) break;
      r2.push(a2), i2++;
    }
    for (var s2 = false, c2 = 0; c2 < r2.length; c2++) {
      var u2 = r2[c2];
      if (u2.includes(q)) {
        var l2 = o2.getItemSync(u2);
        if (null !== l2) {
          var h2 = JSON.parse(l2);
          (void 0 === h2.timeRefreshed && h2.timeAcquired < n2 || void 0 !== h2.timeRefreshed && h2.timeRefreshed < n2) && (o2.removeItemSync(u2), s2 = true);
        }
      }
    }
    s2 && e3.notifyWaiters();
  }, e3.waiters = void 0, e3;
})();
var ne = M.default = te;
var oe = class {
  runWithLock(e3, t2, n2) {
    return __async(this, null, function* () {
      const o2 = new AbortController(), r2 = setTimeout(() => o2.abort(), t2);
      try {
        return yield navigator.locks.request(e3, { mode: "exclusive", signal: o2.signal }, (e4) => __async(null, null, function* () {
          if (clearTimeout(r2), !e4) throw new Error("Lock not available");
          return yield n2();
        }));
      } catch (e4) {
        if (clearTimeout(r2), "AbortError" === (null == e4 ? void 0 : e4.name)) throw new E();
        throw e4;
      }
    });
  }
};
var re = class {
  constructor() {
    this.activeLocks = /* @__PURE__ */ new Set(), this.lock = new ne(), this.pagehideHandler = () => {
      this.activeLocks.forEach((e3) => this.lock.releaseLock(e3)), this.activeLocks.clear();
    };
  }
  runWithLock(e3, t2, n2) {
    return __async(this, null, function* () {
      let o2 = false;
      for (let n3 = 0; n3 < 10 && !o2; n3++) o2 = yield this.lock.acquireLock(e3, t2);
      if (!o2) throw new E();
      this.activeLocks.add(e3), 1 === this.activeLocks.size && "undefined" != typeof window && window.addEventListener("pagehide", this.pagehideHandler);
      try {
        return yield n2();
      } finally {
        this.activeLocks.delete(e3), yield this.lock.releaseLock(e3), 0 === this.activeLocks.size && "undefined" != typeof window && window.removeEventListener("pagehide", this.pagehideHandler);
      }
    });
  }
};
function ie() {
  return "undefined" != typeof navigator && "function" == typeof (null === (e3 = navigator.locks) || void 0 === e3 ? void 0 : e3.request) ? new oe() : new re();
  var e3;
}
var ae = null;
var se = new TextEncoder();
var ce = new TextDecoder();
function ue(e3) {
  return "string" == typeof e3 ? se.encode(e3) : ce.decode(e3);
}
function le(e3) {
  if ("number" != typeof e3.modulusLength || e3.modulusLength < 2048) throw new me(`${e3.name} modulusLength must be at least 2048 bits`);
}
function he(e3, t2, n2) {
  return __async(this, null, function* () {
    if (false === n2.usages.includes("sign")) throw new TypeError('private CryptoKey instances used for signing assertions must include "sign" in their "usages"');
    const o2 = `${pe(ue(JSON.stringify(e3)))}.${pe(ue(JSON.stringify(t2)))}`;
    return `${o2}.${pe(yield crypto.subtle.sign((function(e4) {
      switch (e4.algorithm.name) {
        case "ECDSA":
          return { name: e4.algorithm.name, hash: "SHA-256" };
        case "RSA-PSS":
          return le(e4.algorithm), { name: e4.algorithm.name, saltLength: 32 };
        case "RSASSA-PKCS1-v1_5":
          return le(e4.algorithm), { name: e4.algorithm.name };
        case "Ed25519":
          return { name: e4.algorithm.name };
      }
      throw new fe();
    })(n2), n2, ue(o2)))}`;
  });
}
var de;
if (Uint8Array.prototype.toBase64) de = (e3) => (e3 instanceof ArrayBuffer && (e3 = new Uint8Array(e3)), e3.toBase64({ alphabet: "base64url", omitPadding: true }));
else {
  const e3 = 32768;
  de = (t2) => {
    t2 instanceof ArrayBuffer && (t2 = new Uint8Array(t2));
    const n2 = [];
    for (let o2 = 0; o2 < t2.byteLength; o2 += e3) n2.push(String.fromCharCode.apply(null, t2.subarray(o2, o2 + e3)));
    return btoa(n2.join("")).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
  };
}
function pe(e3) {
  return de(e3);
}
var fe = class extends Error {
  constructor(e3) {
    var t2;
    super(null != e3 ? e3 : "operation not supported"), this.name = this.constructor.name, null === (t2 = Error.captureStackTrace) || void 0 === t2 || t2.call(Error, this, this.constructor);
  }
};
var me = class extends Error {
  constructor(e3) {
    var t2;
    super(e3), this.name = this.constructor.name, null === (t2 = Error.captureStackTrace) || void 0 === t2 || t2.call(Error, this, this.constructor);
  }
};
function ye(e3) {
  switch (e3.algorithm.name) {
    case "RSA-PSS":
      return (function(e4) {
        if ("SHA-256" === e4.algorithm.hash.name) return "PS256";
        throw new fe("unsupported RsaHashedKeyAlgorithm hash name");
      })(e3);
    case "RSASSA-PKCS1-v1_5":
      return (function(e4) {
        if ("SHA-256" === e4.algorithm.hash.name) return "RS256";
        throw new fe("unsupported RsaHashedKeyAlgorithm hash name");
      })(e3);
    case "ECDSA":
      return (function(e4) {
        if ("P-256" === e4.algorithm.namedCurve) return "ES256";
        throw new fe("unsupported EcKeyAlgorithm namedCurve");
      })(e3);
    case "Ed25519":
      return "Ed25519";
    default:
      throw new fe("unsupported CryptoKey algorithm name");
  }
}
function we(e3) {
  return e3 instanceof CryptoKey;
}
function ge(e3) {
  return we(e3) && "public" === e3.type;
}
function ve(e3, t2, n2, o2, r2, i2) {
  return __async(this, null, function* () {
    const a2 = null == e3 ? void 0 : e3.privateKey, s2 = null == e3 ? void 0 : e3.publicKey;
    if (!we(c2 = a2) || "private" !== c2.type) throw new TypeError('"keypair.privateKey" must be a private CryptoKey');
    var c2;
    if (!ge(s2)) throw new TypeError('"keypair.publicKey" must be a public CryptoKey');
    if (true !== s2.extractable) throw new TypeError('"keypair.publicKey.extractable" must be true');
    if ("string" != typeof t2) throw new TypeError('"htu" must be a string');
    if ("string" != typeof n2) throw new TypeError('"htm" must be a string');
    if (void 0 !== o2 && "string" != typeof o2) throw new TypeError('"nonce" must be a string or undefined');
    if (void 0 !== r2 && "string" != typeof r2) throw new TypeError('"accessToken" must be a string or undefined');
    if (void 0 !== i2 && ("object" != typeof i2 || null === i2 || Array.isArray(i2))) throw new TypeError('"additional" must be an object');
    return he({ alg: ye(a2), typ: "dpop+jwt", jwk: yield be(s2) }, Object.assign(Object.assign({}, i2), { iat: Math.floor(Date.now() / 1e3), jti: crypto.randomUUID(), htm: n2, nonce: o2, htu: t2, ath: r2 ? pe(yield crypto.subtle.digest("SHA-256", ue(r2))) : void 0 }), a2);
  });
}
function be(e3) {
  return __async(this, null, function* () {
    const { kty: t2, e: n2, n: o2, x: r2, y: i2, crv: a2 } = yield crypto.subtle.exportKey("jwk", e3);
    return { kty: t2, crv: a2, e: n2, n: o2, x: r2, y: i2 };
  });
}
var ke = "dpop-nonce";
var _e = ["authorization_code", "refresh_token", "urn:ietf:params:oauth:grant-type:token-exchange", "http://auth0.com/oauth/grant-type/mfa-oob", "http://auth0.com/oauth/grant-type/mfa-otp", "http://auth0.com/oauth/grant-type/mfa-recovery-code"];
function Se() {
  return (function(e3, t2) {
    return __async(this, null, function* () {
      var n2;
      let o2;
      if ("string" != typeof e3 || 0 === e3.length) throw new TypeError('"alg" must be a non-empty string');
      switch (e3) {
        case "PS256":
          o2 = { name: "RSA-PSS", hash: "SHA-256", modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]) };
          break;
        case "RS256":
          o2 = { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256", modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]) };
          break;
        case "ES256":
          o2 = { name: "ECDSA", namedCurve: "P-256" };
          break;
        case "Ed25519":
          o2 = { name: "Ed25519" };
          break;
        default:
          throw new fe();
      }
      return crypto.subtle.generateKey(o2, null !== (n2 = null == t2 ? void 0 : t2.extractable) && void 0 !== n2 && n2, ["sign", "verify"]);
    });
  })("ES256", { extractable: false });
}
function Te(e3) {
  return (function(e4) {
    return __async(this, null, function* () {
      if (!ge(e4)) throw new TypeError('"publicKey" must be a public CryptoKey');
      if (true !== e4.extractable) throw new TypeError('"publicKey.extractable" must be true');
      const t2 = yield be(e4);
      let n2;
      switch (t2.kty) {
        case "EC":
          n2 = { crv: t2.crv, kty: t2.kty, x: t2.x, y: t2.y };
          break;
        case "OKP":
          n2 = { crv: t2.crv, kty: t2.kty, x: t2.x };
          break;
        case "RSA":
          n2 = { e: t2.e, kty: t2.kty, n: t2.n };
          break;
        default:
          throw new fe("unsupported JWK kty");
      }
      return pe(yield crypto.subtle.digest({ name: "SHA-256" }, ue(JSON.stringify(n2))));
    });
  })(e3.publicKey);
}
function Ee(e3) {
  let t2 = e3.keyPair, n2 = e3.url, o2 = e3.method, r2 = e3.nonce, i2 = e3.accessToken;
  const a2 = (function(e4) {
    const t3 = new URL(e4);
    return t3.search = "", t3.hash = "", t3.href;
  })(n2);
  return ve(t2, a2, o2, r2, i2);
}
var Pe = (e3, t2) => new Promise(function(n2, o2) {
  const r2 = new MessageChannel();
  r2.port1.onmessage = function(e4) {
    e4.data.error ? o2(new Error(e4.data.error)) : n2(e4.data), r2.port1.close();
  }, t2.postMessage(e3, [r2.port2]);
});
var Ae = (e3, t2, n2) => {
  const o2 = new AbortController();
  let r2;
  return t2.signal = o2.signal, Promise.race([fetch(e3, t2), new Promise((e4, t3) => {
    r2 = setTimeout(() => {
      o2.abort(), t3(new Error("Timeout when executing 'fetch'"));
    }, n2);
  })]).finally(() => {
    clearTimeout(r2);
  });
};
var Ie = function(_0, _1, _2, _3, _4, _5) {
  return __async(this, arguments, function* (e3, t2, n2, o2, r2, i2) {
    let a2 = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : w;
    return r2 ? ((e4, t3, n3, o3, r3, i3, a3, s2, c2) => __async(null, null, function* () {
      return Pe({ type: "refresh", auth: { audience: t3, scope: n3 }, timeout: r3, fetchUrl: e4, fetchOptions: o3, useFormData: a3, useMrrt: s2, skipTokenStorage: c2 }, i3);
    }))(e3, t2, n2, o2, a2, r2, i2, arguments.length > 7 ? arguments[7] : void 0, arguments.length > 8 ? arguments[8] : void 0) : ((e4, t3, n3) => __async(null, null, function* () {
      const o3 = yield Ae(e4, t3, n3);
      return { ok: o3.ok, json: yield o3.json(), headers: (r3 = o3.headers, [...r3].reduce((e5, t4) => {
        let n4 = p(t4, 2), o4 = n4[0], r4 = n4[1];
        return e5[o4] = r4, e5;
      }, {})) };
      var r3;
    }))(e3, o2, a2);
  });
};
function Re(t2, n2, o2, r2, i2, a2, s2, c2, u2, l2, h2) {
  return __async(this, null, function* () {
    if (u2) {
      const e3 = yield u2.generateProof({ url: t2, method: i2.method || "GET", nonce: yield u2.getNonce() });
      i2.headers = Object.assign(Object.assign({}, i2.headers), { dpop: e3 });
    }
    let d2, p2 = null;
    for (let e3 = 0; e3 < 3; e3++) try {
      d2 = yield Ie(t2, o2, r2, i2, a2, s2, n2, c2, h2), p2 = null;
      break;
    } catch (e4) {
      p2 = e4;
    }
    if (p2) throw p2;
    const f2 = d2.json, m2 = f2.error, y2 = f2.error_description, w2 = e(f2, ["error", "error_description"]), g2 = d2, v2 = g2.headers, b2 = g2.ok;
    let k2;
    if (u2 && (k2 = v2[ke], k2 && (yield u2.setNonce(k2))), !b2) {
      const e3 = y2 || "HTTP error. Unable to fetch ".concat(t2);
      if ("mfa_required" === m2) throw new R(m2, e3, w2.mfa_token, w2.mfa_requirements);
      if ("missing_refresh_token" === m2) throw new x(o2, r2);
      if ("use_dpop_nonce" === m2) {
        if (!u2 || !k2 || l2) throw new O(k2);
        return Re(t2, n2, o2, r2, i2, a2, s2, c2, u2, true, h2);
      }
      throw new _(m2 || "request_error", e3);
    }
    return w2;
  });
}
function xe(t2, n2, o2) {
  return __async(this, null, function* () {
    var r2 = t2.baseUrl, i2 = t2.timeout, a2 = t2.audience, s2 = t2.scope, c2 = t2.auth0Client, u2 = t2.useFormData, l2 = t2.useMrrt, h2 = t2.dpop, d2 = e(t2, ["baseUrl", "timeout", "audience", "scope", "auth0Client", "useFormData", "useMrrt", "dpop"]);
    const p2 = "urn:ietf:params:oauth:grant-type:token-exchange" === d2.grant_type, f2 = "refresh_token" === d2.grant_type && l2, m2 = Object.assign(Object.assign(Object.assign(Object.assign({}, d2), p2 && a2 && { audience: a2 }), p2 && s2 && { scope: s2 }), f2 && { audience: a2, scope: s2 }), y2 = u2 ? N(m2) : JSON.stringify(m2), w2 = (g2 = d2.grant_type, _e.includes(g2));
    var g2;
    return yield Re("".concat(r2, "/oauth/token"), i2, a2 || k, s2, { method: "POST", body: y2, headers: { "Content-Type": u2 ? "application/x-www-form-urlencoded" : "application/json", "Auth0-Client": btoa(JSON.stringify(D(c2 || v))) } }, n2, u2, l2, w2 ? h2 : void 0, void 0, o2);
  });
}
var Ce = function() {
  for (var e3 = arguments.length, t2 = new Array(e3), n2 = 0; n2 < e3; n2++) t2[n2] = arguments[n2];
  return (o2 = t2.filter(Boolean).join(" ").trim().split(/\s+/), Array.from(new Set(o2))).join(" ");
  var o2;
};
var Oe = (e3, t2, n2) => {
  let o2;
  return n2 && (o2 = e3[n2]), o2 || (o2 = e3[k]), Ce(o2, t2);
};
var je = "@@auth0spajs@@";
var We = "@@user@@";
var Ke = class _Ke {
  constructor(e3) {
    let t2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : je, n2 = arguments.length > 2 ? arguments[2] : void 0;
    this.prefix = t2, this.suffix = n2, this.clientId = e3.clientId, this.scope = e3.scope, this.audience = e3.audience;
  }
  toKey() {
    return [this.prefix, this.clientId, this.audience, this.scope, this.suffix].filter(Boolean).join("::");
  }
  static fromKey(e3) {
    const t2 = p(e3.split("::"), 4), n2 = t2[0], o2 = t2[1], r2 = t2[2], i2 = t2[3];
    return new _Ke({ clientId: o2, scope: i2, audience: r2 }, n2);
  }
  static fromCacheEntry(e3) {
    const t2 = e3.scope, n2 = e3.audience, o2 = e3.client_id;
    return new _Ke({ scope: t2, audience: n2, clientId: o2 });
  }
};
var Le = class {
  set(e3, t2) {
    localStorage.setItem(e3, JSON.stringify(t2));
  }
  get(e3) {
    const t2 = window.localStorage.getItem(e3);
    if (t2) try {
      return JSON.parse(t2);
    } catch (e4) {
      return;
    }
  }
  remove(e3) {
    localStorage.removeItem(e3);
  }
  allKeys() {
    return Object.keys(window.localStorage).filter((e3) => e3.startsWith(je));
  }
};
var Ue = class {
  constructor() {
    this.enclosedCache = /* @__PURE__ */ (function() {
      let e3 = {};
      return { set(t2, n2) {
        e3[t2] = n2;
      }, get(t2) {
        const n2 = e3[t2];
        if (n2) return n2;
      }, remove(t2) {
        delete e3[t2];
      }, allKeys: () => Object.keys(e3) };
    })();
  }
};
var De = class {
  constructor(e3, t2, n2) {
    this.cache = e3, this.keyManifest = t2, this.nowProvider = n2 || b;
  }
  setIdToken(e3, t2, n2) {
    return __async(this, null, function* () {
      var o2;
      const r2 = this.getIdTokenCacheKey(e3);
      yield this.cache.set(r2, { id_token: t2, decodedToken: n2 }), yield null === (o2 = this.keyManifest) || void 0 === o2 ? void 0 : o2.add(r2);
    });
  }
  getIdToken(e3) {
    return __async(this, null, function* () {
      const t2 = yield this.cache.get(this.getIdTokenCacheKey(e3.clientId));
      if (!t2 && e3.scope && e3.audience) {
        const t3 = yield this.get(e3);
        if (!t3) return;
        if (!t3.id_token || !t3.decodedToken) return;
        return { id_token: t3.id_token, decodedToken: t3.decodedToken };
      }
      if (t2) return { id_token: t2.id_token, decodedToken: t2.decodedToken };
    });
  }
  get(_0) {
    return __async(this, arguments, function* (e3) {
      let t2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, n2 = arguments.length > 2 && void 0 !== arguments[2] && arguments[2], o2 = arguments.length > 3 ? arguments[3] : void 0;
      var r2;
      let i2 = yield this.cache.get(e3.toKey()), a2 = e3;
      if (!i2) {
        const t3 = yield this.getCacheKeys();
        if (!t3) return;
        const r3 = this.matchExistingCacheKey(e3, t3);
        if (r3 && (i2 = yield this.cache.get(r3), a2 = Ke.fromKey(r3)), !i2 && n2 && "cache-only" !== o2) return this.getEntryWithRefreshToken(e3, t3);
      }
      if (!i2) return;
      const s2 = yield this.nowProvider(), c2 = Math.floor(s2 / 1e3);
      return i2.expiresAt - t2 < c2 ? i2.body.refresh_token ? this.modifiedCachedEntry(i2, a2) : (yield this.cache.remove(a2.toKey()), void (yield null === (r2 = this.keyManifest) || void 0 === r2 ? void 0 : r2.remove(a2.toKey()))) : i2.body;
    });
  }
  modifiedCachedEntry(e3, t2) {
    return __async(this, null, function* () {
      const n2 = { refresh_token: e3.body.refresh_token, audience: e3.body.audience, scope: e3.body.scope }, o2 = { body: n2, expiresAt: e3.expiresAt };
      return yield this.cache.set(t2.toKey(), o2), { refresh_token: n2.refresh_token, audience: n2.audience, scope: n2.scope };
    });
  }
  set(e3) {
    return __async(this, null, function* () {
      var t2;
      const n2 = new Ke({ clientId: e3.client_id, scope: e3.scope, audience: e3.audience }), o2 = yield this.wrapCacheEntry(e3);
      yield this.cache.set(n2.toKey(), o2), yield null === (t2 = this.keyManifest) || void 0 === t2 ? void 0 : t2.add(n2.toKey());
    });
  }
  remove(e3, t2, n2) {
    return __async(this, null, function* () {
      const o2 = new Ke({ clientId: e3, scope: n2, audience: t2 });
      yield this.cache.remove(o2.toKey());
    });
  }
  stripRefreshToken(e3) {
    return __async(this, null, function* () {
      var t2;
      const n2 = yield this.getCacheKeys();
      if (n2) for (const o2 of n2) {
        const n3 = yield this.cache.get(o2);
        (null === (t2 = null == n3 ? void 0 : n3.body) || void 0 === t2 ? void 0 : t2.refresh_token) === e3 && (delete n3.body.refresh_token, yield this.cache.set(o2, n3));
      }
    });
  }
  clear(e3) {
    return __async(this, null, function* () {
      var t2;
      const n2 = yield this.getCacheKeys();
      n2 && (yield n2.filter((t3) => !e3 || t3.includes(e3)).reduce((e4, t3) => __async(this, null, function* () {
        yield e4, yield this.cache.remove(t3);
      }), Promise.resolve()), yield null === (t2 = this.keyManifest) || void 0 === t2 ? void 0 : t2.clear());
    });
  }
  wrapCacheEntry(e3) {
    return __async(this, null, function* () {
      const t2 = yield this.nowProvider();
      return { body: e3, expiresAt: Math.floor(t2 / 1e3) + e3.expires_in };
    });
  }
  getCacheKeys() {
    return __async(this, null, function* () {
      var e3;
      return this.keyManifest ? null === (e3 = yield this.keyManifest.get()) || void 0 === e3 ? void 0 : e3.keys : this.cache.allKeys ? this.cache.allKeys() : void 0;
    });
  }
  getIdTokenCacheKey(e3) {
    return new Ke({ clientId: e3 }, je, We).toKey();
  }
  matchExistingCacheKey(e3, t2) {
    return t2.filter((t3) => {
      var n2;
      const o2 = Ke.fromKey(t3), r2 = new Set(o2.scope && o2.scope.split(" ")), i2 = (null === (n2 = e3.scope) || void 0 === n2 ? void 0 : n2.split(" ")) || [], a2 = o2.scope && i2.reduce((e4, t4) => e4 && r2.has(t4), true);
      return o2.prefix === je && o2.clientId === e3.clientId && o2.audience === e3.audience && a2;
    })[0];
  }
  getEntryWithRefreshToken(e3, t2) {
    return __async(this, null, function* () {
      var n2;
      for (const o2 of t2) {
        const t3 = Ke.fromKey(o2);
        if (t3.prefix === je && t3.clientId === e3.clientId) {
          const e4 = yield this.cache.get(o2);
          if (null === (n2 = null == e4 ? void 0 : e4.body) || void 0 === n2 ? void 0 : n2.refresh_token) return { refresh_token: e4.body.refresh_token, audience: e4.body.audience, scope: e4.body.scope };
        }
      }
    });
  }
  getRefreshTokensByAudience(e3, t2) {
    return __async(this, null, function* () {
      var n2;
      const o2 = yield this.getCacheKeys();
      if (!o2) return [];
      const r2 = /* @__PURE__ */ new Set();
      for (const i2 of o2) {
        const o3 = Ke.fromKey(i2);
        if (o3.prefix === je && o3.clientId === t2 && o3.audience === e3) {
          const e4 = yield this.cache.get(i2);
          (null === (n2 = null == e4 ? void 0 : e4.body) || void 0 === n2 ? void 0 : n2.refresh_token) && r2.add(e4.body.refresh_token);
        }
      }
      return Array.from(r2);
    });
  }
  updateEntry(e3, t2) {
    return __async(this, null, function* () {
      var n2;
      const o2 = yield this.getCacheKeys();
      if (o2) for (const r2 of o2) {
        const o3 = yield this.cache.get(r2);
        (null === (n2 = null == o3 ? void 0 : o3.body) || void 0 === n2 ? void 0 : n2.refresh_token) === e3 && (o3.body.refresh_token = t2, yield this.cache.set(r2, o3));
      }
    });
  }
};
var Ne = class {
  constructor(e3, t2, n2) {
    this.storage = e3, this.clientId = t2, this.cookieDomain = n2, this.storageKey = "".concat("a0.spajs.txs", ".").concat(this.clientId);
  }
  create(e3) {
    this.storage.save(this.storageKey, e3, { daysUntilExpire: 1, cookieDomain: this.cookieDomain });
  }
  get() {
    return this.storage.get(this.storageKey);
  }
  remove() {
    this.storage.remove(this.storageKey, { cookieDomain: this.cookieDomain });
  }
};
var He = (e3) => "number" == typeof e3;
var Ze = ["iss", "aud", "exp", "nbf", "iat", "jti", "azp", "nonce", "auth_time", "at_hash", "c_hash", "acr", "amr", "sub_jwk", "cnf", "sip_from_tag", "sip_date", "sip_callid", "sip_cseq_num", "sip_via_branch", "orig", "dest", "mky", "events", "toe", "txn", "rph", "sid", "vot", "vtm"];
var Je = (e3) => {
  if (!e3.id_token) throw new Error("ID token is required but missing");
  const t2 = ((e4) => {
    const t3 = e4.split("."), n3 = p(t3, 3), o3 = n3[0], r3 = n3[1], i2 = n3[2];
    if (3 !== t3.length || !o3 || !r3 || !i2) throw new Error("ID token could not be decoded");
    const a2 = JSON.parse(Z(r3)), s2 = { __raw: e4 }, c2 = {};
    return Object.keys(a2).forEach((e5) => {
      s2[e5] = a2[e5], Ze.includes(e5) || (c2[e5] = a2[e5]);
    }), { encoded: { header: o3, payload: r3, signature: i2 }, header: JSON.parse(Z(o3)), claims: s2, user: c2 };
  })(e3.id_token);
  if (!t2.claims.iss) throw new Error("Issuer (iss) claim must be a string present in the ID token");
  if (t2.claims.iss !== e3.iss) throw new Error('Issuer (iss) claim mismatch in the ID token; expected "'.concat(e3.iss, '", found "').concat(t2.claims.iss, '"'));
  if (!t2.user.sub) throw new Error("Subject (sub) claim must be a string present in the ID token");
  if ("RS256" !== t2.header.alg) throw new Error('Signature algorithm of "'.concat(t2.header.alg, '" is not supported. Expected the ID token to be signed with "RS256".'));
  if (!t2.claims.aud || "string" != typeof t2.claims.aud && !Array.isArray(t2.claims.aud)) throw new Error("Audience (aud) claim must be a string or array of strings present in the ID token");
  if (Array.isArray(t2.claims.aud)) {
    if (!t2.claims.aud.includes(e3.aud)) throw new Error('Audience (aud) claim mismatch in the ID token; expected "'.concat(e3.aud, '" but was not one of "').concat(t2.claims.aud.join(", "), '"'));
    if (t2.claims.aud.length > 1) {
      if (!t2.claims.azp) throw new Error("Authorized Party (azp) claim must be a string present in the ID token when Audience (aud) claim has multiple values");
      if (t2.claims.azp !== e3.aud) throw new Error('Authorized Party (azp) claim mismatch in the ID token; expected "'.concat(e3.aud, '", found "').concat(t2.claims.azp, '"'));
    }
  } else if (t2.claims.aud !== e3.aud) throw new Error('Audience (aud) claim mismatch in the ID token; expected "'.concat(e3.aud, '" but found "').concat(t2.claims.aud, '"'));
  if (e3.nonce) {
    if (!t2.claims.nonce) throw new Error("Nonce (nonce) claim must be a string present in the ID token");
    if (t2.claims.nonce !== e3.nonce) throw new Error('Nonce (nonce) claim mismatch in the ID token; expected "'.concat(e3.nonce, '", found "').concat(t2.claims.nonce, '"'));
  }
  if (e3.max_age && !He(t2.claims.auth_time)) throw new Error("Authentication Time (auth_time) claim must be a number present in the ID token when Max Age (max_age) is specified");
  if (null == t2.claims.exp || !He(t2.claims.exp)) throw new Error("Expiration Time (exp) claim must be a number present in the ID token");
  if (!He(t2.claims.iat)) throw new Error("Issued At (iat) claim must be a number present in the ID token");
  const n2 = e3.leeway || 60, o2 = new Date(e3.now || Date.now()), r2 = /* @__PURE__ */ new Date(0);
  if (r2.setUTCSeconds(t2.claims.exp + n2), o2 > r2) throw new Error("Expiration Time (exp) claim error in the ID token; current time (".concat(o2, ") is after expiration time (").concat(r2, ")"));
  if (null != t2.claims.nbf && He(t2.claims.nbf)) {
    const e4 = /* @__PURE__ */ new Date(0);
    if (e4.setUTCSeconds(t2.claims.nbf - n2), o2 < e4) throw new Error("Not Before time (nbf) claim in the ID token indicates that this token can't be used just yet. Current time (".concat(o2, ") is before ").concat(e4));
  }
  if (null != t2.claims.auth_time && He(t2.claims.auth_time)) {
    const r3 = /* @__PURE__ */ new Date(0);
    if (r3.setUTCSeconds(parseInt(t2.claims.auth_time) + e3.max_age + n2), o2 > r3) throw new Error("Authentication Time (auth_time) claim in the ID token indicates that too much time has passed since the last end-user authentication. Current time (".concat(o2, ") is after last auth at ").concat(r3));
  }
  if (e3.organization) {
    const n3 = e3.organization.trim();
    if (n3.startsWith("org_")) {
      const e4 = n3;
      if (!t2.claims.org_id) throw new Error("Organization ID (org_id) claim must be a string present in the ID token");
      if (e4 !== t2.claims.org_id) throw new Error('Organization ID (org_id) claim mismatch in the ID token; expected "'.concat(e4, '", found "').concat(t2.claims.org_id, '"'));
    } else {
      const e4 = n3.toLowerCase();
      if (!t2.claims.org_name) throw new Error("Organization Name (org_name) claim must be a string present in the ID token");
      if (e4 !== t2.claims.org_name) throw new Error('Organization Name (org_name) claim mismatch in the ID token; expected "'.concat(e4, '", found "').concat(t2.claims.org_name, '"'));
    }
  }
  return t2;
};
var ze = z && z.__assign || function() {
  return ze = Object.assign || function(e3) {
    for (var t2, n2 = 1, o2 = arguments.length; n2 < o2; n2++) for (var r2 in t2 = arguments[n2]) Object.prototype.hasOwnProperty.call(t2, r2) && (e3[r2] = t2[r2]);
    return e3;
  }, ze.apply(this, arguments);
};
function Me(e3, t2) {
  if (!t2) return "";
  var n2 = "; " + e3;
  return true === t2 ? n2 : n2 + "=" + t2;
}
function Xe(e3, t2, n2) {
  return encodeURIComponent(e3).replace(/%(23|24|26|2B|5E|60|7C)/g, decodeURIComponent).replace(/\(/g, "%28").replace(/\)/g, "%29") + "=" + encodeURIComponent(t2).replace(/%(23|24|26|2B|3A|3C|3E|3D|2F|3F|40|5B|5D|5E|60|7B|7D|7C)/g, decodeURIComponent) + (function(e4) {
    if ("number" == typeof e4.expires) {
      var t3 = /* @__PURE__ */ new Date();
      t3.setMilliseconds(t3.getMilliseconds() + 864e5 * e4.expires), e4.expires = t3;
    }
    return Me("Expires", e4.expires ? e4.expires.toUTCString() : "") + Me("Domain", e4.domain) + Me("Path", e4.path) + Me("Secure", e4.secure) + Me("SameSite", e4.sameSite);
  })(n2);
}
function Ve() {
  return (function(e3) {
    for (var t2 = {}, n2 = e3 ? e3.split("; ") : [], o2 = /(%[\dA-F]{2})+/gi, r2 = 0; r2 < n2.length; r2++) {
      var i2 = n2[r2].split("="), a2 = i2.slice(1).join("=");
      '"' === a2.charAt(0) && (a2 = a2.slice(1, -1));
      try {
        t2[i2[0].replace(o2, decodeURIComponent)] = a2.replace(o2, decodeURIComponent);
      } catch (e4) {
      }
    }
    return t2;
  })(document.cookie);
}
var Fe = function(e3) {
  return Ve()[e3];
};
function Ge(e3, t2, n2) {
  document.cookie = Xe(e3, t2, ze({ path: "/" }, n2));
}
var Ye = Ge;
var Be = function(e3, t2) {
  Ge(e3, "", ze(ze({}, t2), { expires: -1 }));
};
var qe = { get(e3) {
  const t2 = Fe(e3);
  if (void 0 !== t2) return JSON.parse(t2);
}, save(e3, t2, n2) {
  let o2 = {};
  "https:" === window.location.protocol && (o2 = { secure: true, sameSite: "none" }), (null == n2 ? void 0 : n2.daysUntilExpire) && (o2.expires = n2.daysUntilExpire), (null == n2 ? void 0 : n2.cookieDomain) && (o2.domain = n2.cookieDomain), Ye(e3, JSON.stringify(t2), o2);
}, remove(e3, t2) {
  let n2 = {};
  (null == t2 ? void 0 : t2.cookieDomain) && (n2.domain = t2.cookieDomain), Be(e3, n2);
} };
var Qe = "_legacy_";
var $e = { get(e3) {
  const t2 = qe.get(e3);
  return t2 || qe.get("".concat(Qe).concat(e3));
}, save(e3, t2, n2) {
  let o2 = {};
  "https:" === window.location.protocol && (o2 = { secure: true }), (null == n2 ? void 0 : n2.daysUntilExpire) && (o2.expires = n2.daysUntilExpire), (null == n2 ? void 0 : n2.cookieDomain) && (o2.domain = n2.cookieDomain), Ye("".concat(Qe).concat(e3), JSON.stringify(t2), o2), qe.save(e3, t2, n2);
}, remove(e3, t2) {
  let n2 = {};
  (null == t2 ? void 0 : t2.cookieDomain) && (n2.domain = t2.cookieDomain), Be(e3, n2), qe.remove(e3, t2), qe.remove("".concat(Qe).concat(e3), t2);
} };
var et = { get(e3) {
  if ("undefined" == typeof sessionStorage) return;
  const t2 = sessionStorage.getItem(e3);
  return null != t2 ? JSON.parse(t2) : void 0;
}, save(e3, t2) {
  sessionStorage.setItem(e3, JSON.stringify(t2));
}, remove(e3) {
  sessionStorage.removeItem(e3);
} };
var tt;
!(function(e3) {
  e3.Code = "code", e3.ConnectCode = "connect_code";
})(tt || (tt = {}));
var nt = class {
};
function ot(e3, t2, n2) {
  var o2 = void 0 === t2 ? null : t2, r2 = (function(e4, t3) {
    var n3 = atob(e4);
    if (t3) {
      for (var o3 = new Uint8Array(n3.length), r3 = 0, i3 = n3.length; r3 < i3; ++r3) o3[r3] = n3.charCodeAt(r3);
      return String.fromCharCode.apply(null, new Uint16Array(o3.buffer));
    }
    return n3;
  })(e3, void 0 !== n2 && n2), i2 = r2.indexOf("\n", 10) + 1, a2 = r2.substring(i2) + (o2 ? "//# sourceMappingURL=" + o2 : ""), s2 = new Blob([a2], { type: "application/javascript" });
  return URL.createObjectURL(s2);
}
var rt;
var it;
var at;
var st;
var ct = (rt = "Lyogcm9sbHVwLXBsdWdpbi13ZWItd29ya2VyLWxvYWRlciAqLwohZnVuY3Rpb24oKXsidXNlIHN0cmljdCI7ZnVuY3Rpb24gZShlLHQpeyhudWxsPT10fHx0PmUubGVuZ3RoKSYmKHQ9ZS5sZW5ndGgpO2Zvcih2YXIgcj0wLG89QXJyYXkodCk7cjx0O3IrKylvW3JdPWVbcl07cmV0dXJuIG99ZnVuY3Rpb24gdCh0LHIpe3JldHVybiBmdW5jdGlvbihlKXtpZihBcnJheS5pc0FycmF5KGUpKXJldHVybiBlfSh0KXx8ZnVuY3Rpb24oZSx0KXt2YXIgcj1udWxsPT1lP251bGw6InVuZGVmaW5lZCIhPXR5cGVvZiBTeW1ib2wmJmVbU3ltYm9sLml0ZXJhdG9yXXx8ZVsiQEBpdGVyYXRvciJdO2lmKG51bGwhPXIpe3ZhciBvLG4scyxpLGE9W10sYz0hMCxsPSExO3RyeXtpZihzPShyPXIuY2FsbChlKSkubmV4dCwwPT09dCl7aWYoT2JqZWN0KHIpIT09cilyZXR1cm47Yz0hMX1lbHNlIGZvcig7IShjPShvPXMuY2FsbChyKSkuZG9uZSkmJihhLnB1c2goby52YWx1ZSksYS5sZW5ndGghPT10KTtjPSEwKTt9Y2F0Y2goZSl7bD0hMCxuPWV9ZmluYWxseXt0cnl7aWYoIWMmJm51bGwhPXIucmV0dXJuJiYoaT1yLnJldHVybigpLE9iamVjdChpKSE9PWkpKXJldHVybn1maW5hbGx5e2lmKGwpdGhyb3cgbn19cmV0dXJuIGF9fSh0LHIpfHxmdW5jdGlvbih0LHIpe2lmKHQpe2lmKCJzdHJpbmciPT10eXBlb2YgdClyZXR1cm4gZSh0LHIpO3ZhciBvPXt9LnRvU3RyaW5nLmNhbGwodCkuc2xpY2UoOCwtMSk7cmV0dXJuIk9iamVjdCI9PT1vJiZ0LmNvbnN0cnVjdG9yJiYobz10LmNvbnN0cnVjdG9yLm5hbWUpLCJNYXAiPT09b3x8IlNldCI9PT1vP0FycmF5LmZyb20odCk6IkFyZ3VtZW50cyI9PT1vfHwvXig/OlVpfEkpbnQoPzo4fDE2fDMyKSg/OkNsYW1wZWQpP0FycmF5JC8udGVzdChvKT9lKHQscik6dm9pZCAwfX0odCxyKXx8ZnVuY3Rpb24oKXt0aHJvdyBuZXcgVHlwZUVycm9yKCJJbnZhbGlkIGF0dGVtcHQgdG8gZGVzdHJ1Y3R1cmUgbm9uLWl0ZXJhYmxlIGluc3RhbmNlLlxuSW4gb3JkZXIgdG8gYmUgaXRlcmFibGUsIG5vbi1hcnJheSBvYmplY3RzIG11c3QgaGF2ZSBhIFtTeW1ib2wuaXRlcmF0b3JdKCkgbWV0aG9kLiIpfSgpfWNsYXNzIHIgZXh0ZW5kcyBFcnJvcntjb25zdHJ1Y3RvcihlLHQpe3N1cGVyKHQpLHRoaXMuZXJyb3I9ZSx0aGlzLmVycm9yX2Rlc2NyaXB0aW9uPXQsT2JqZWN0LnNldFByb3RvdHlwZU9mKHRoaXMsci5wcm90b3R5cGUpfXN0YXRpYyBmcm9tUGF5bG9hZChlKXtsZXQgdD1lLmVycm9yLG89ZS5lcnJvcl9kZXNjcmlwdGlvbjtyZXR1cm4gbmV3IHIodCxvKX19Y2xhc3MgbyBleHRlbmRzIHJ7Y29uc3RydWN0b3IoZSx0KXtzdXBlcigibWlzc2luZ19yZWZyZXNoX3Rva2VuIiwiTWlzc2luZyBSZWZyZXNoIFRva2VuIChhdWRpZW5jZTogJyIuY29uY2F0KG4oZSxbImRlZmF1bHQiXSksIicsIHNjb3BlOiAnIikuY29uY2F0KG4odCksIicpIikpLHRoaXMuYXVkaWVuY2U9ZSx0aGlzLnNjb3BlPXQsT2JqZWN0LnNldFByb3RvdHlwZU9mKHRoaXMsby5wcm90b3R5cGUpfX1mdW5jdGlvbiBuKGUpe3JldHVybiBlJiYhKGFyZ3VtZW50cy5sZW5ndGg+MSYmdm9pZCAwIT09YXJndW1lbnRzWzFdP2FyZ3VtZW50c1sxXTpbXSkuaW5jbHVkZXMoZSk/ZToiIn0iZnVuY3Rpb24iPT10eXBlb2YgU3VwcHJlc3NlZEVycm9yJiZTdXBwcmVzc2VkRXJyb3I7Y29uc3Qgcz1lPT57dmFyIHQ9ZS5jbGllbnRJZCxyPWZ1bmN0aW9uKGUsdCl7dmFyIHI9e307Zm9yKHZhciBvIGluIGUpT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKGUsbykmJnQuaW5kZXhPZihvKTwwJiYocltvXT1lW29dKTtpZihudWxsIT1lJiYiZnVuY3Rpb24iPT10eXBlb2YgT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyl7dmFyIG49MDtmb3Iobz1PYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKGUpO248by5sZW5ndGg7bisrKXQuaW5kZXhPZihvW25dKTwwJiZPYmplY3QucHJvdG90eXBlLnByb3BlcnR5SXNFbnVtZXJhYmxlLmNhbGwoZSxvW25dKSYmKHJbb1tuXV09ZVtvW25dXSl9cmV0dXJuIHJ9KGUsWyJjbGllbnRJZCJdKTtyZXR1cm4gbmV3IFVSTFNlYXJjaFBhcmFtcygoZT0+T2JqZWN0LmtleXMoZSkuZmlsdGVyKHQ9PnZvaWQgMCE9PWVbdF0pLnJlZHVjZSgodCxyKT0+T2JqZWN0LmFzc2lnbihPYmplY3QuYXNzaWduKHt9LHQpLHtbcl06ZVtyXX0pLHt9KSkoT2JqZWN0LmFzc2lnbih7Y2xpZW50X2lkOnR9LHIpKSkudG9TdHJpbmcoKX07bGV0IGk9e30sYT1udWxsO2NvbnN0IGM9KGUsdCk9PiIiLmNvbmNhdChlLCJ8IikuY29uY2F0KHQpLGw9KGUsdCk9PnQuc3RhcnRzV2l0aCgiIi5jb25jYXQoZSwifCIpKSx1PWU9PntPYmplY3QuZW50cmllcyhpKS5mb3JFYWNoKHI9PntsZXQgbz10KHIsMiksbj1vWzBdO29bMV09PT1lJiZkZWxldGUgaVtuXX0pfSxmPWU9Pntjb25zdCB0PW5ldyBVUkxTZWFyY2hQYXJhbXMoZSkscj17fTtyZXR1cm4gdC5mb3JFYWNoKChlLHQpPT57clt0XT1lfSkscn0sZD1hc3luYyBlPT57bGV0IHIsbixhPWUuZGF0YSx1PWEudGltZW91dCxkPWEuYXV0aCxoPWEuZmV0Y2hVcmwscD1hLmZldGNoT3B0aW9ucyx5PWEudXNlRm9ybURhdGEsZz1hLnVzZU1ycnQsYj1hLnNraXBUb2tlblN0b3JhZ2UsTz10KGUucG9ydHMsMSlbMF0saz17fTtjb25zdCBtPWR8fHt9LGo9bS5hdWRpZW5jZSx2PW0uc2NvcGU7dHJ5e2NvbnN0IGU9eT9mKHAuYm9keSk6SlNPTi5wYXJzZShwLmJvZHkpO2lmKCFlLnJlZnJlc2hfdG9rZW4mJiJyZWZyZXNoX3Rva2VuIj09PWUuZ3JhbnRfdHlwZSl7aWYobj0oKGUsdCk9PmlbYyhlLHQpXSkoaix2KSwhbiYmZyl7Y29uc3QgZT1pLmxhdGVzdF9yZWZyZXNoX3Rva2VuLHQ9KChlLHQpPT4hIU9iamVjdC5rZXlzKGkpLmZpbmQocj0+e2lmKCJsYXRlc3RfcmVmcmVzaF90b2tlbiIhPT1yKXtjb25zdCBvPWwodCxyKSxuPXIuc3BsaXQoInwiKVsxXS5zcGxpdCgiICIpLHM9ZS5zcGxpdCgiICIpLmV2ZXJ5KGU9Pm4uaW5jbHVkZXMoZSkpO3JldHVybiBvJiZzfX0pKSh2LGopO2UmJiF0JiYobj1lKX1pZighbil0aHJvdyBuZXcgbyhqLHYpO3AuYm9keT15P3MoT2JqZWN0LmFzc2lnbihPYmplY3QuYXNzaWduKHt9LGUpLHtyZWZyZXNoX3Rva2VuOm59KSk6SlNPTi5zdHJpbmdpZnkoT2JqZWN0LmFzc2lnbihPYmplY3QuYXNzaWduKHt9LGUpLHtyZWZyZXNoX3Rva2VuOm59KSl9bGV0IGEsZDsiZnVuY3Rpb24iPT10eXBlb2YgQWJvcnRDb250cm9sbGVyJiYoYT1uZXcgQWJvcnRDb250cm9sbGVyLHAuc2lnbmFsPWEuc2lnbmFsKTt0cnl7ZD1hd2FpdCBQcm9taXNlLnJhY2UoWyhNPXUsbmV3IFByb21pc2UoZT0+c2V0VGltZW91dChlLE0pKSksZmV0Y2goaCxPYmplY3QuYXNzaWduKHt9LHApKV0pfWNhdGNoKGUpe3JldHVybiB2b2lkIE8ucG9zdE1lc3NhZ2Uoe2Vycm9yOmUubWVzc2FnZX0pfWlmKCFkKXJldHVybiBhJiZhLmFib3J0KCksdm9pZCBPLnBvc3RNZXNzYWdlKHtlcnJvcjoiVGltZW91dCB3aGVuIGV4ZWN1dGluZyAnZmV0Y2gnIn0pO2lmKFM9ZC5oZWFkZXJzLGs9Wy4uLlNdLnJlZHVjZSgoZSxyKT0+e2xldCBvPXQociwyKSxuPW9bMF0scz1vWzFdO3JldHVybiBlW25dPXMsZX0se30pLHI9YXdhaXQgZC5qc29uKCksYilyZXR1cm4gZGVsZXRlIHIucmVmcmVzaF90b2tlbix2b2lkIE8ucG9zdE1lc3NhZ2Uoe29rOmQub2ssanNvbjpyLGhlYWRlcnM6a30pO3IucmVmcmVzaF90b2tlbj8oZyYmKGkubGF0ZXN0X3JlZnJlc2hfdG9rZW49ci5yZWZyZXNoX3Rva2VuLF89bix3PXIucmVmcmVzaF90b2tlbixPYmplY3QuZW50cmllcyhpKS5mb3JFYWNoKGU9PntsZXQgcj10KGUsMiksbz1yWzBdO3JbMV09PT1fJiYoaVtvXT13KX0pKSwoKGUsdCxyKT0+e2lbYyh0LHIpXT1lfSkoci5yZWZyZXNoX3Rva2VuLGosdiksZGVsZXRlIHIucmVmcmVzaF90b2tlbik6KChlLHQpPT57ZGVsZXRlIGlbYyhlLHQpXX0pKGosdiksTy5wb3N0TWVzc2FnZSh7b2s6ZC5vayxqc29uOnIsaGVhZGVyczprfSl9Y2F0Y2goZSl7Ty5wb3N0TWVzc2FnZSh7b2s6ITEsanNvbjp7ZXJyb3I6ZS5lcnJvcixlcnJvcl9kZXNjcmlwdGlvbjplLm1lc3NhZ2V9LGhlYWRlcnM6a30pfXZhciBfLHcsUyxNfSxoPWFzeW5jIGU9PntsZXQgcj1lLmRhdGEsbz1yLnRpbWVvdXQsbj1yLmF1dGgsYT1yLmZldGNoVXJsLGM9ci5mZXRjaE9wdGlvbnMsZD1yLnVzZUZvcm1EYXRhLGg9dChlLnBvcnRzLDEpWzBdO2NvbnN0IHA9KG58fHt9KS5hdWRpZW5jZTt0cnl7Y29uc3QgZT0oZT0+e2NvbnN0IHI9bmV3IFNldDtyZXR1cm4gT2JqZWN0LmVudHJpZXMoaSkuZm9yRWFjaChvPT57bGV0IG49dChvLDIpLHM9blswXSxpPW5bMV07bChlLHMpJiZyLmFkZChpKX0pLEFycmF5LmZyb20ocil9KShwKTtpZigwPT09ZS5sZW5ndGgpcmV0dXJuIHZvaWQgaC5wb3N0TWVzc2FnZSh7b2s6ITB9KTtjb25zdCByPWQ/ZihjLmJvZHkpOkpTT04ucGFyc2UoYy5ib2R5KTtmb3IoY29uc3QgdCBvZiBlKXtjb25zdCBlPWQ/cyhPYmplY3QuYXNzaWduKE9iamVjdC5hc3NpZ24oe30scikse3Rva2VuOnR9KSk6SlNPTi5zdHJpbmdpZnkoT2JqZWN0LmFzc2lnbihPYmplY3QuYXNzaWduKHt9LHIpLHt0b2tlbjp0fSkpO2xldCBuLGksbCxmOyJmdW5jdGlvbiI9PXR5cGVvZiBBYm9ydENvbnRyb2xsZXImJihuPW5ldyBBYm9ydENvbnRyb2xsZXIsaT1uLnNpZ25hbCk7dHJ5e2Y9YXdhaXQgUHJvbWlzZS5yYWNlKFtuZXcgUHJvbWlzZShlPT57bD1zZXRUaW1lb3V0KGUsbyl9KSxmZXRjaChhLE9iamVjdC5hc3NpZ24oT2JqZWN0LmFzc2lnbih7fSxjKSx7Ym9keTplLHNpZ25hbDppfSkpXSkuZmluYWxseSgoKT0+Y2xlYXJUaW1lb3V0KGwpKX1jYXRjaChlKXtyZXR1cm4gdm9pZCBoLnBvc3RNZXNzYWdlKHtlcnJvcjplLm1lc3NhZ2V9KX1pZighZilyZXR1cm4gbiYmbi5hYm9ydCgpLHZvaWQgaC5wb3N0TWVzc2FnZSh7ZXJyb3I6IlRpbWVvdXQgd2hlbiBleGVjdXRpbmcgJ2ZldGNoJyJ9KTtpZighZi5vayl7bGV0IGU7dHJ5e2NvbnN0IHQ9SlNPTi5wYXJzZShhd2FpdCBmLnRleHQoKSk7ZT10LmVycm9yX2Rlc2NyaXB0aW9ufWNhdGNoKGUpe31yZXR1cm4gdm9pZCBoLnBvc3RNZXNzYWdlKHtlcnJvcjplfHwiSFRUUCBlcnJvciAiLmNvbmNhdChmLnN0YXR1cyl9KX11KHQpfWgucG9zdE1lc3NhZ2Uoe29rOiEwfSl9Y2F0Y2goZSl7aC5wb3N0TWVzc2FnZSh7ZXJyb3I6ZS5tZXNzYWdlfHwiVW5rbm93biBlcnJvciBkdXJpbmcgdG9rZW4gcmV2b2NhdGlvbiJ9KX19LHA9KGUsdCk9PntpZighYSlyZXR1cm4hMTt0cnl7Y29uc3Qgcj1uZXcgVVJMKGEpLm9yaWdpbixvPW5ldyBVUkwoZS5mZXRjaFVybCk7cmV0dXJuIG8ub3JpZ2luPT09ciYmby5wYXRobmFtZT09PXR9Y2F0Y2goZSl7cmV0dXJuITF9fTthZGRFdmVudExpc3RlbmVyKCJtZXNzYWdlIixlPT57Y29uc3Qgcj1lLmRhdGEsbz10KGUucG9ydHMsMSlbMF07aWYoISgidHlwZSJpbiByKXx8ImluaXQiIT09ci50eXBlKXJldHVybiJ0eXBlImluIHImJiJjbGVhciI9PT1yLnR5cGU/KGk9e30sdm9pZChudWxsPT1vfHxvLnBvc3RNZXNzYWdlKHtvazohMH0pKSk6InR5cGUiaW4gciYmInJldm9rZSI9PT1yLnR5cGU/cChyLCIvb2F1dGgvcmV2b2tlIik/dm9pZCBoKGUpOnZvaWQobnVsbD09b3x8by5wb3N0TWVzc2FnZSh7b2s6ITEsanNvbjp7ZXJyb3I6ImludmFsaWRfZmV0Y2hfdXJsIixlcnJvcl9kZXNjcmlwdGlvbjoiVW5hdXRob3JpemVkIGZldGNoIFVSTCJ9LGhlYWRlcnM6e319KSk6dm9pZCgiZmV0Y2hVcmwiaW4gciYmcChyLCIvb2F1dGgvdG9rZW4iKT9kKGUpOm51bGw9PW98fG8ucG9zdE1lc3NhZ2Uoe29rOiExLGpzb246e2Vycm9yOiJpbnZhbGlkX2ZldGNoX3VybCIsZXJyb3JfZGVzY3JpcHRpb246IlVuYXV0aG9yaXplZCBmZXRjaCBVUkwifSxoZWFkZXJzOnt9fSkpO2lmKG51bGw9PT1hKXRyeXtuZXcgVVJMKHIuYWxsb3dlZEJhc2VVcmwpLGE9ci5hbGxvd2VkQmFzZVVybH1jYXRjaChlKXtyZXR1cm59fSl9KCk7Cgo=", it = null, at = false, function(e3) {
  return st = st || ot(rt, it, at), new Worker(st, e3);
});
var ut = {};
var lt = class {
  constructor(e3, t2) {
    this.cache = e3, this.clientId = t2, this.manifestKey = this.createManifestKeyFrom(this.clientId);
  }
  add(e3) {
    return __async(this, null, function* () {
      var t2;
      const n2 = new Set((null === (t2 = yield this.cache.get(this.manifestKey)) || void 0 === t2 ? void 0 : t2.keys) || []);
      n2.add(e3), yield this.cache.set(this.manifestKey, { keys: [...n2] });
    });
  }
  remove(e3) {
    return __async(this, null, function* () {
      const t2 = yield this.cache.get(this.manifestKey);
      if (t2) {
        const n2 = new Set(t2.keys);
        return n2.delete(e3), n2.size > 0 ? yield this.cache.set(this.manifestKey, { keys: [...n2] }) : yield this.cache.remove(this.manifestKey);
      }
    });
  }
  get() {
    return this.cache.get(this.manifestKey);
  }
  clear() {
    return this.cache.remove(this.manifestKey);
  }
  createManifestKeyFrom(e3) {
    return "".concat(je, "::").concat(e3);
  }
};
var ht = "auth0.is.authenticated";
var dt = { memory: () => new Ue().enclosedCache, localstorage: () => new Le() };
var pt = (e3) => dt[e3];
var ft = (t2) => {
  const n2 = t2.openUrl, o2 = t2.onRedirect, r2 = e(t2, ["openUrl", "onRedirect"]);
  return Object.assign(Object.assign({}, r2), { openUrl: false === n2 || n2 ? n2 : o2 });
};
var mt = (e3, t2) => {
  const n2 = (null == t2 ? void 0 : t2.split(" ")) || [];
  return ((null == e3 ? void 0 : e3.split(" ")) || []).every((e4) => n2.includes(e4));
};
var yt = { NONCE: "nonce", KEYPAIR: "keypair" };
var wt = class {
  constructor(e3) {
    this.clientId = e3;
  }
  getVersion() {
    return 1;
  }
  createDbHandle() {
    const e3 = window.indexedDB.open("auth0-spa-js", this.getVersion());
    return new Promise((t2, n2) => {
      e3.onupgradeneeded = () => Object.values(yt).forEach((t3) => e3.result.createObjectStore(t3)), e3.onerror = () => n2(e3.error), e3.onsuccess = () => t2(e3.result);
    });
  }
  getDbHandle() {
    return __async(this, null, function* () {
      return this.dbHandle || (this.dbHandle = yield this.createDbHandle()), this.dbHandle;
    });
  }
  executeDbRequest(e3, t2, n2) {
    return __async(this, null, function* () {
      const o2 = n2((yield this.getDbHandle()).transaction(e3, t2).objectStore(e3));
      return new Promise((e4, t3) => {
        o2.onsuccess = () => e4(o2.result), o2.onerror = () => t3(o2.error);
      });
    });
  }
  buildKey(e3) {
    const t2 = e3 ? "_".concat(e3) : "auth0";
    return "".concat(this.clientId, "::").concat(t2);
  }
  setNonce(e3, t2) {
    return this.save(yt.NONCE, this.buildKey(t2), e3);
  }
  setKeyPair(e3) {
    return this.save(yt.KEYPAIR, this.buildKey(), e3);
  }
  save(e3, t2, n2) {
    return __async(this, null, function* () {
      yield this.executeDbRequest(e3, "readwrite", (e4) => e4.put(n2, t2));
    });
  }
  findNonce(e3) {
    return this.find(yt.NONCE, this.buildKey(e3));
  }
  findKeyPair() {
    return this.find(yt.KEYPAIR, this.buildKey());
  }
  find(e3, t2) {
    return this.executeDbRequest(e3, "readonly", (e4) => e4.get(t2));
  }
  deleteBy(e3, t2) {
    return __async(this, null, function* () {
      const n2 = yield this.executeDbRequest(e3, "readonly", (e4) => e4.getAllKeys());
      yield Promise.all((null == n2 ? void 0 : n2.filter(t2).map((t3) => this.executeDbRequest(e3, "readwrite", (e4) => e4.delete(t3)))) || []);
    });
  }
  deleteByClientId(e3, t2) {
    return this.deleteBy(e3, (e4) => "string" == typeof e4 && e4.startsWith("".concat(t2, "::")));
  }
  clearNonces() {
    return this.deleteByClientId(yt.NONCE, this.clientId);
  }
  clearKeyPairs() {
    return this.deleteByClientId(yt.KEYPAIR, this.clientId);
  }
};
var gt = class {
  constructor(e3) {
    this.storage = new wt(e3);
  }
  getNonce(e3) {
    return this.storage.findNonce(e3);
  }
  setNonce(e3, t2) {
    return this.storage.setNonce(e3, t2);
  }
  getOrGenerateKeyPair() {
    return __async(this, null, function* () {
      let e3 = yield this.storage.findKeyPair();
      return e3 || (e3 = yield Se(), yield this.storage.setKeyPair(e3)), e3;
    });
  }
  generateProof(e3) {
    return __async(this, null, function* () {
      const t2 = yield this.getOrGenerateKeyPair();
      return Ee(Object.assign({ keyPair: t2 }, e3));
    });
  }
  calculateThumbprint() {
    return __async(this, null, function* () {
      return Te(yield this.getOrGenerateKeyPair());
    });
  }
  clear() {
    return __async(this, null, function* () {
      yield Promise.all([this.storage.clearNonces(), this.storage.clearKeyPairs()]);
    });
  }
};
var vt;
!(function(e3) {
  e3.Bearer = "Bearer", e3.DPoP = "DPoP";
})(vt || (vt = {}));
var bt = class {
  constructor(e3, t2) {
    this.hooks = t2, this.config = Object.assign(Object.assign({}, e3), { fetch: e3.fetch || ("undefined" == typeof window ? fetch : window.fetch.bind(window)) });
  }
  isAbsoluteUrl(e3) {
    return /^(https?:)?\/\//i.test(e3);
  }
  buildUrl(e3, t2) {
    if (t2) {
      if (this.isAbsoluteUrl(t2)) return t2;
      if (e3) return "".concat(e3.replace(/\/?\/$/, ""), "/").concat(t2.replace(/^\/+/, ""));
    }
    throw new TypeError("`url` must be absolute or `baseUrl` non-empty.");
  }
  getAccessToken(e3) {
    return this.config.getAccessToken ? this.config.getAccessToken(e3) : this.hooks.getAccessToken(e3);
  }
  extractUrl(e3) {
    return "string" == typeof e3 ? e3 : e3 instanceof URL ? e3.href : e3.url;
  }
  buildBaseRequest(e3, t2) {
    if (!this.config.baseUrl) return new Request(e3, t2);
    const n2 = this.buildUrl(this.config.baseUrl, this.extractUrl(e3)), o2 = e3 instanceof Request ? new Request(n2, e3) : n2;
    return new Request(o2, t2);
  }
  setAuthorizationHeader(e3, t2) {
    let n2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : vt.Bearer;
    e3.headers.set("authorization", "".concat(n2, " ").concat(t2));
  }
  setDpopProofHeader(e3, t2) {
    return __async(this, null, function* () {
      if (!this.config.dpopNonceId) return;
      const n2 = yield this.hooks.getDpopNonce(), o2 = yield this.hooks.generateDpopProof({ accessToken: t2, method: e3.method, nonce: n2, url: e3.url });
      e3.headers.set("dpop", o2);
    });
  }
  prepareRequest(e3, t2) {
    return __async(this, null, function* () {
      const n2 = yield this.getAccessToken(t2);
      let o2, r2;
      "string" == typeof n2 ? (o2 = this.config.dpopNonceId ? vt.DPoP : vt.Bearer, r2 = n2) : (o2 = n2.token_type, r2 = n2.access_token), this.setAuthorizationHeader(e3, r2, o2), o2 === vt.DPoP && (yield this.setDpopProofHeader(e3, r2));
    });
  }
  getHeader(e3, t2) {
    return Array.isArray(e3) ? new Headers(e3).get(t2) || "" : "function" == typeof e3.get ? e3.get(t2) || "" : e3[t2] || "";
  }
  hasUseDpopNonceError(e3) {
    if (401 !== e3.status) return false;
    const t2 = this.getHeader(e3.headers, "www-authenticate");
    return t2.includes("invalid_dpop_nonce") || t2.includes("use_dpop_nonce");
  }
  handleResponse(e3, t2) {
    return __async(this, null, function* () {
      const n2 = this.getHeader(e3.headers, ke);
      if (n2 && (yield this.hooks.setDpopNonce(n2)), !this.hasUseDpopNonceError(e3)) return e3;
      if (!n2 || !t2.onUseDpopNonceError) throw new O(n2);
      return t2.onUseDpopNonceError();
    });
  }
  internalFetchWithAuth(e3, t2, n2, o2) {
    return __async(this, null, function* () {
      const r2 = this.buildBaseRequest(e3, t2);
      yield this.prepareRequest(r2, o2);
      const i2 = yield this.config.fetch(r2);
      return this.handleResponse(i2, n2);
    });
  }
  fetchWithAuth(e3, t2, n2) {
    const o2 = { onUseDpopNonceError: () => this.internalFetchWithAuth(e3, t2, Object.assign(Object.assign({}, o2), { onUseDpopNonceError: void 0 }), n2) };
    return this.internalFetchWithAuth(e3, t2, o2, n2);
  }
};
var kt = class {
  constructor(e3, t2) {
    this.myAccountFetcher = e3, this.apiBase = t2;
  }
  connectAccount(e3) {
    return __async(this, null, function* () {
      const t2 = yield this.myAccountFetcher.fetchWithAuth("".concat(this.apiBase, "v1/connected-accounts/connect"), { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(e3) });
      return this._handleResponse(t2);
    });
  }
  completeAccount(e3) {
    return __async(this, null, function* () {
      const t2 = yield this.myAccountFetcher.fetchWithAuth("".concat(this.apiBase, "v1/connected-accounts/complete"), { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(e3) });
      return this._handleResponse(t2);
    });
  }
  _handleResponse(e3) {
    return __async(this, null, function* () {
      let t2;
      try {
        t2 = yield e3.text(), t2 = JSON.parse(t2);
      } catch (n2) {
        throw new _t({ type: "invalid_json", status: e3.status, title: "Invalid JSON response", detail: t2 || String(n2) });
      }
      if (e3.ok) return t2;
      throw new _t(t2);
    });
  }
};
var _t = class __t extends Error {
  constructor(e3) {
    let t2 = e3.type, n2 = e3.status, o2 = e3.title, r2 = e3.detail, i2 = e3.validation_errors;
    super(r2), this.name = "MyAccountApiError", this.type = t2, this.status = n2, this.title = o2, this.detail = r2, this.validation_errors = i2, Object.setPrototypeOf(this, __t.prototype);
  }
};
var St = { otp: { authenticatorTypes: ["otp"] }, sms: { authenticatorTypes: ["oob"], oobChannels: ["sms"] }, email: { authenticatorTypes: ["oob"], oobChannels: ["email"] }, push: { authenticatorTypes: ["oob"], oobChannels: ["auth0"] }, voice: { authenticatorTypes: ["oob"], oobChannels: ["voice"] } };
var Tt = "http://auth0.com/oauth/grant-type/mfa-otp";
var Et = "http://auth0.com/oauth/grant-type/mfa-oob";
var Pt = "http://auth0.com/oauth/grant-type/mfa-recovery-code";
var At;
var It;
var Rt;
if ("undefined" == typeof navigator || null === (At = navigator.userAgent) || void 0 === At || null === (It = At.startsWith) || void 0 === It || !It.call(At, "Mozilla/5.0 ")) {
  const e3 = "v3.8.6";
  Rt = "".concat("oauth4webapi", "/").concat(e3);
}
function xt(e3, t2) {
  if (null == e3) return false;
  try {
    return e3 instanceof t2 || Object.getPrototypeOf(e3)[Symbol.toStringTag] === t2.prototype[Symbol.toStringTag];
  } catch (e4) {
    return false;
  }
}
var Ct = "ERR_INVALID_ARG_VALUE";
var Ot = "ERR_INVALID_ARG_TYPE";
function jt(e3, t2, n2) {
  const o2 = new TypeError(e3, { cause: n2 });
  return Object.assign(o2, { code: t2 }), o2;
}
var Wt = /* @__PURE__ */ Symbol();
var Kt = /* @__PURE__ */ Symbol();
var Lt = /* @__PURE__ */ Symbol();
var Ut = /* @__PURE__ */ Symbol();
var Dt = /* @__PURE__ */ Symbol();
var Nt = /* @__PURE__ */ Symbol();
var Ht = new TextEncoder();
var Zt = new TextDecoder();
function Jt(e3) {
  return "string" == typeof e3 ? Ht.encode(e3) : Zt.decode(e3);
}
var zt;
var Mt;
if (Uint8Array.prototype.toBase64) zt = (e3) => (e3 instanceof ArrayBuffer && (e3 = new Uint8Array(e3)), e3.toBase64({ alphabet: "base64url", omitPadding: true }));
else {
  const e3 = 32768;
  zt = (t2) => {
    t2 instanceof ArrayBuffer && (t2 = new Uint8Array(t2));
    const n2 = [];
    for (let o2 = 0; o2 < t2.byteLength; o2 += e3) n2.push(String.fromCharCode.apply(null, t2.subarray(o2, o2 + e3)));
    return btoa(n2.join("")).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
  };
}
function Xt(e3) {
  return "string" == typeof e3 ? Mt(e3) : zt(e3);
}
Mt = Uint8Array.fromBase64 ? (e3) => {
  try {
    return Uint8Array.fromBase64(e3, { alphabet: "base64url" });
  } catch (e4) {
    throw jt("The input to be decoded is not correctly encoded.", Ct, e4);
  }
} : (e3) => {
  try {
    const t2 = atob(e3.replace(/-/g, "+").replace(/_/g, "/").replace(/\s/g, "")), n2 = new Uint8Array(t2.length);
    for (let e4 = 0; e4 < t2.length; e4++) n2[e4] = t2.charCodeAt(e4);
    return n2;
  } catch (e4) {
    throw jt("The input to be decoded is not correctly encoded.", Ct, e4);
  }
};
var Vt = class extends Error {
  constructor(e3, t2) {
    var n2;
    super(e3, t2), u(this, "code", void 0), this.name = this.constructor.name, this.code = Gn, null === (n2 = Error.captureStackTrace) || void 0 === n2 || n2.call(Error, this, this.constructor);
  }
};
var Ft = class extends Error {
  constructor(e3, t2) {
    var n2;
    super(e3, t2), u(this, "code", void 0), this.name = this.constructor.name, null != t2 && t2.code && (this.code = null == t2 ? void 0 : t2.code), null === (n2 = Error.captureStackTrace) || void 0 === n2 || n2.call(Error, this, this.constructor);
  }
};
function Gt(e3, t2, n2) {
  return new Ft(e3, { code: t2, cause: n2 });
}
function Yt(e3, t2) {
  if ((function(e4, t3) {
    if (!(e4 instanceof CryptoKey)) throw jt("".concat(t3, " must be a CryptoKey"), Ot);
  })(e3, t2), "private" !== e3.type) throw jt("".concat(t2, " must be a private CryptoKey"), Ct);
}
function Bt(e3) {
  return null !== e3 && "object" == typeof e3 && !Array.isArray(e3);
}
function qt(e3) {
  xt(e3, Headers) && (e3 = Object.fromEntries(e3.entries()));
  const t2 = new Headers(null != e3 ? e3 : {});
  if (Rt && !t2.has("user-agent") && t2.set("user-agent", Rt), t2.has("authorization")) throw jt('"options.headers" must not include the "authorization" header name', Ct);
  return t2;
}
function Qt(e3, t2) {
  if (void 0 !== t2) {
    if ("function" == typeof t2 && (t2 = t2(e3.href)), !(t2 instanceof AbortSignal)) throw jt('"options.signal" must return or be an instance of AbortSignal', Ot);
    return t2;
  }
}
function $t(e3) {
  return e3.includes("//") ? e3.replace("//", "/") : e3;
}
function en(e3, t2) {
  return __async(this, null, function* () {
    return (function(e4, t3, n2, o2) {
      return __async(this, null, function* () {
        if (!(e4 instanceof URL)) throw jt('"'.concat(t3, '" must be an instance of URL'), Ot);
        mn(e4, true !== (null == o2 ? void 0 : o2[Wt]));
        const r2 = n2(new URL(e4.href)), i2 = qt(null == o2 ? void 0 : o2.headers);
        return i2.set("accept", "application/json"), ((null == o2 ? void 0 : o2[Ut]) || fetch)(r2.href, { body: void 0, headers: Object.fromEntries(i2.entries()), method: "GET", redirect: "manual", signal: Qt(r2, null == o2 ? void 0 : o2.signal) });
      });
    })(e3, "issuerIdentifier", (e4) => {
      switch (null == t2 ? void 0 : t2.algorithm) {
        case void 0:
        case "oidc":
          !(function(e5, t3) {
            e5.pathname = $t("".concat(e5.pathname, "/").concat(t3));
          })(e4, ".well-known/openid-configuration");
          break;
        case "oauth2":
          !(function(e5, t3) {
            let n2 = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            "/" === e5.pathname ? e5.pathname = t3 : e5.pathname = $t("".concat(t3, "/").concat(n2 ? e5.pathname : e5.pathname.replace(/(\/)$/, "")));
          })(e4, ".well-known/oauth-authorization-server");
          break;
        default:
          throw jt('"options.algorithm" must be "oidc" (default), or "oauth2"', Ct);
      }
      return e4;
    }, t2);
  });
}
function tn(e3, t2, n2, o2, r2) {
  try {
    if ("number" != typeof e3 || !Number.isFinite(e3)) throw jt("".concat(n2, " must be a number"), Ot, r2);
    if (e3 > 0) return;
    if (t2) {
      if (0 !== e3) throw jt("".concat(n2, " must be a non-negative number"), Ct, r2);
      return;
    }
    throw jt("".concat(n2, " must be a positive number"), Ct, r2);
  } catch (e4) {
    if (o2) throw Gt(e4.message, o2, r2);
    throw e4;
  }
}
function nn(e3, t2, n2, o2) {
  try {
    if ("string" != typeof e3) throw jt("".concat(t2, " must be a string"), Ot, o2);
    if (0 === e3.length) throw jt("".concat(t2, " must not be empty"), Ct, o2);
  } catch (e4) {
    if (n2) throw Gt(e4.message, n2, o2);
    throw e4;
  }
}
function on(e3) {
  !(function(e4, t2) {
    if (xn(e4) !== t2) throw (function(e5) {
      let t3 = '"response" content-type must be ';
      for (var n2 = arguments.length, o2 = new Array(n2 > 1 ? n2 - 1 : 0), r2 = 1; r2 < n2; r2++) o2[r2 - 1] = arguments[r2];
      if (o2.length > 2) {
        const e6 = o2.pop();
        t3 += "".concat(o2.join(", "), ", or ").concat(e6);
      } else 2 === o2.length ? t3 += "".concat(o2[0], " or ").concat(o2[1]) : t3 += o2[0];
      return Gt(t3, Qn, e5);
    })(e4, t2);
  })(e3, "application/json");
}
function rn() {
  return Xt(crypto.getRandomValues(new Uint8Array(32)));
}
function an(e3) {
  switch (e3.algorithm.name) {
    case "RSA-PSS":
      return (function(e4) {
        switch (e4.algorithm.hash.name) {
          case "SHA-256":
            return "PS256";
          case "SHA-384":
            return "PS384";
          case "SHA-512":
            return "PS512";
          default:
            throw new Vt("unsupported RsaHashedKeyAlgorithm hash name", { cause: e4 });
        }
      })(e3);
    case "RSASSA-PKCS1-v1_5":
      return (function(e4) {
        switch (e4.algorithm.hash.name) {
          case "SHA-256":
            return "RS256";
          case "SHA-384":
            return "RS384";
          case "SHA-512":
            return "RS512";
          default:
            throw new Vt("unsupported RsaHashedKeyAlgorithm hash name", { cause: e4 });
        }
      })(e3);
    case "ECDSA":
      return (function(e4) {
        switch (e4.algorithm.namedCurve) {
          case "P-256":
            return "ES256";
          case "P-384":
            return "ES384";
          case "P-521":
            return "ES512";
          default:
            throw new Vt("unsupported EcKeyAlgorithm namedCurve", { cause: e4 });
        }
      })(e3);
    case "Ed25519":
    case "ML-DSA-44":
    case "ML-DSA-65":
    case "ML-DSA-87":
      return e3.algorithm.name;
    case "EdDSA":
      return "Ed25519";
    default:
      throw new Vt("unsupported CryptoKey algorithm name", { cause: e3 });
  }
}
function sn(e3) {
  const t2 = null == e3 ? void 0 : e3[Kt];
  return "number" == typeof t2 && Number.isFinite(t2) ? t2 : 0;
}
function cn(e3) {
  const t2 = null == e3 ? void 0 : e3[Lt];
  return "number" == typeof t2 && Number.isFinite(t2) && -1 !== Math.sign(t2) ? t2 : 30;
}
function un() {
  return Math.floor(Date.now() / 1e3);
}
function ln(e3) {
  if ("object" != typeof e3 || null === e3) throw jt('"as" must be an object', Ot);
  nn(e3.issuer, '"as.issuer"');
}
function hn(e3) {
  if ("object" != typeof e3 || null === e3) throw jt('"client" must be an object', Ot);
  nn(e3.client_id, '"client.client_id"');
}
function dn(e3) {
  return nn(e3, '"clientSecret"'), (t2, n2, o2, r2) => {
    o2.set("client_id", n2.client_id), o2.set("client_secret", e3);
  };
}
function pn(e3, t2) {
  const n2 = (i2 = e3) instanceof CryptoKey ? { key: i2 } : (null == i2 ? void 0 : i2.key) instanceof CryptoKey ? (void 0 !== i2.kid && nn(i2.kid, '"kid"'), { key: i2.key, kid: i2.kid }) : {}, o2 = n2.key, r2 = n2.kid;
  var i2;
  return Yt(o2, '"clientPrivateKey.key"'), (e4, n3, i3, a2) => __async(null, null, function* () {
    var s2;
    const c2 = { alg: an(o2), kid: r2 }, u2 = (function(e5, t3) {
      const n4 = un() + sn(t3);
      return { jti: rn(), aud: e5.issuer, exp: n4 + 60, iat: n4, nbf: n4, iss: t3.client_id, sub: t3.client_id };
    })(e4, n3);
    null == t2 || null === (s2 = t2[Dt]) || void 0 === s2 || s2.call(t2, c2, u2), i3.set("client_id", n3.client_id), i3.set("client_assertion_type", "urn:ietf:params:oauth:client-assertion-type:jwt-bearer"), i3.set("client_assertion", yield (function(e5, t3, n4) {
      return __async(this, null, function* () {
        if (!n4.usages.includes("sign")) throw jt('CryptoKey instances used for signing assertions must include "sign" in their "usages"', Ct);
        const o3 = "".concat(Xt(Jt(JSON.stringify(e5))), ".").concat(Xt(Jt(JSON.stringify(t3)))), r3 = Xt(yield crypto.subtle.sign((function(e6) {
          switch (e6.algorithm.name) {
            case "ECDSA":
              return { name: e6.algorithm.name, hash: uo(e6) };
            case "RSA-PSS":
              switch (co(e6), e6.algorithm.hash.name) {
                case "SHA-256":
                case "SHA-384":
                case "SHA-512":
                  return { name: e6.algorithm.name, saltLength: parseInt(e6.algorithm.hash.name.slice(-3), 10) >> 3 };
                default:
                  throw new Vt("unsupported RSA-PSS hash name", { cause: e6 });
              }
            case "RSASSA-PKCS1-v1_5":
              return co(e6), e6.algorithm.name;
            case "ML-DSA-44":
            case "ML-DSA-65":
            case "ML-DSA-87":
            case "Ed25519":
              return e6.algorithm.name;
          }
          throw new Vt("unsupported CryptoKey algorithm name", { cause: e6 });
        })(n4), n4, Jt(o3)));
        return "".concat(o3, ".").concat(r3);
      });
    })(c2, u2, o2));
  });
}
var fn = URL.parse ? (e3, t2) => URL.parse(e3, t2) : (e3, t2) => {
  try {
    return new URL(e3, t2);
  } catch (e4) {
    return null;
  }
};
function mn(e3, t2) {
  if (t2 && "https:" !== e3.protocol) throw Gt("only requests to HTTPS are allowed", eo, e3);
  if ("https:" !== e3.protocol && "http:" !== e3.protocol) throw Gt("only HTTP and HTTPS requests are allowed", to, e3);
}
function yn(e3, t2, n2, o2) {
  let r2;
  if ("string" != typeof e3 || !(r2 = fn(e3))) throw Gt("authorization server metadata does not contain a valid ".concat(n2 ? '"as.mtls_endpoint_aliases.'.concat(t2, '"') : '"as.'.concat(t2, '"')), void 0 === e3 ? io : ao, { attribute: n2 ? "mtls_endpoint_aliases.".concat(t2) : t2 });
  return mn(r2, o2), r2;
}
function wn(e3, t2, n2, o2) {
  return n2 && e3.mtls_endpoint_aliases && t2 in e3.mtls_endpoint_aliases ? yn(e3.mtls_endpoint_aliases[t2], t2, n2, o2) : yn(e3[t2], t2, n2, o2);
}
var gn = class extends Error {
  constructor(e3, t2) {
    var n2;
    super(e3, t2), u(this, "cause", void 0), u(this, "code", void 0), u(this, "error", void 0), u(this, "status", void 0), u(this, "error_description", void 0), u(this, "response", void 0), this.name = this.constructor.name, this.code = Fn, this.cause = t2.cause, this.error = t2.cause.error, this.status = t2.response.status, this.error_description = t2.cause.error_description, Object.defineProperty(this, "response", { enumerable: false, value: t2.response }), null === (n2 = Error.captureStackTrace) || void 0 === n2 || n2.call(Error, this, this.constructor);
  }
};
var vn = class extends Error {
  constructor(e3, t2) {
    var n2, o2;
    super(e3, t2), u(this, "cause", void 0), u(this, "code", void 0), u(this, "error", void 0), u(this, "error_description", void 0), this.name = this.constructor.name, this.code = Yn, this.cause = t2.cause, this.error = t2.cause.get("error"), this.error_description = null !== (n2 = t2.cause.get("error_description")) && void 0 !== n2 ? n2 : void 0, null === (o2 = Error.captureStackTrace) || void 0 === o2 || o2.call(Error, this, this.constructor);
  }
};
var bn = class extends Error {
  constructor(e3, t2) {
    var n2;
    super(e3, t2), u(this, "cause", void 0), u(this, "code", void 0), u(this, "response", void 0), u(this, "status", void 0), this.name = this.constructor.name, this.code = Vn, this.cause = t2.cause, this.status = t2.response.status, this.response = t2.response, Object.defineProperty(this, "response", { enumerable: false }), null === (n2 = Error.captureStackTrace) || void 0 === n2 || n2.call(Error, this, this.constructor);
  }
};
var kn = "[a-zA-Z0-9!#$%&\\'\\*\\+\\-\\.\\^_`\\|~]+";
var _n = "(" + kn + ')\\s*=\\s*"((?:[^"\\\\]|\\\\[\\s\\S])*)"';
var Sn = "(" + kn + ")\\s*=\\s*(" + kn + ")";
var Tn = new RegExp("^[,\\s]*(" + kn + ")");
var En = new RegExp("^[,\\s]*" + _n + "[,\\s]*(.*)");
var Pn = new RegExp("^[,\\s]*" + Sn + "[,\\s]*(.*)");
var An = new RegExp("^([a-zA-Z0-9\\-\\._\\~\\+\\/]+={0,2})(?:$|[,\\s])(.*)");
function In(e3, t2, n2) {
  return __async(this, null, function* () {
    if (e3.status !== t2) {
      let t3;
      var o2;
      if ((function(e4) {
        let t4;
        if (t4 = (function(e5) {
          if (!xt(e5, Response)) throw jt('"response" must be an instance of Response', Ot);
          const t5 = e5.headers.get("www-authenticate");
          if (null === t5) return;
          const n3 = [];
          let o3 = t5;
          for (; o3; ) {
            var r2;
            let e6 = o3.match(Tn);
            const t6 = null === (r2 = e6) || void 0 === r2 ? void 0 : r2[1].toLowerCase();
            if (!t6) return;
            const c2 = o3.substring(e6[0].length);
            if (c2 && !c2.match(/^[\s,]/)) return;
            const u2 = c2.match(/^\s+(.*)$/), l2 = !!u2;
            o3 = u2 ? u2[1] : void 0;
            const h2 = {};
            let d2;
            if (l2) for (; o3; ) {
              let t7, n4;
              if (e6 = o3.match(En)) {
                var i2 = p(e6, 4);
                if (t7 = i2[1], n4 = i2[2], o3 = i2[3], n4.includes("\\")) try {
                  n4 = JSON.parse('"'.concat(n4, '"'));
                } catch (e7) {
                }
                h2[t7.toLowerCase()] = n4;
              } else {
                if (!(e6 = o3.match(Pn))) {
                  if (e6 = o3.match(An)) {
                    if (Object.keys(h2).length) break;
                    var a2 = p(e6, 3);
                    d2 = a2[1], o3 = a2[2];
                    break;
                  }
                  return;
                }
                var s2 = p(e6, 4);
                t7 = s2[1], n4 = s2[2], o3 = s2[3], h2[t7.toLowerCase()] = n4;
              }
            }
            else o3 = c2 || void 0;
            const f2 = { scheme: t6, parameters: h2 };
            d2 && (f2.token68 = d2), n3.push(f2);
          }
          return n3.length ? n3 : void 0;
        })(e4)) throw new bn("server responded with a challenge in the WWW-Authenticate HTTP Header", { cause: t4, response: e4 });
      })(e3), t3 = yield (function(e4) {
        return __async(this, null, function* () {
          if (e4.status > 399 && e4.status < 500) {
            so(e4), on(e4);
            try {
              const t4 = yield e4.clone().json();
              if (Bt(t4) && "string" == typeof t4.error && t4.error.length) return t4;
            } catch (e5) {
            }
          }
        });
      })(e3)) throw yield null === (o2 = e3.body) || void 0 === o2 ? void 0 : o2.cancel(), new gn("server responded with an error in the response body", { cause: t3, response: e3 });
      throw Gt('"response" is not a conform '.concat(n2, " response (unexpected HTTP status code)"), $n, e3);
    }
  });
}
function Rn(e3) {
  if (!Nn.has(e3)) throw jt('"options.DPoP" is not a valid DPoPHandle', Ct);
}
function xn(e3) {
  var t2;
  return null === (t2 = e3.headers.get("content-type")) || void 0 === t2 ? void 0 : t2.split(";")[0];
}
function Cn(e3, t2, n2, o2, r2, i2, a2) {
  return __async(this, null, function* () {
    return yield n2(e3, t2, r2, i2), i2.set("content-type", "application/x-www-form-urlencoded;charset=UTF-8"), ((null == a2 ? void 0 : a2[Ut]) || fetch)(o2.href, { body: r2, headers: Object.fromEntries(i2.entries()), method: "POST", redirect: "manual", signal: Qt(o2, null == a2 ? void 0 : a2.signal) });
  });
}
function On(e3, t2, n2, o2, r2, i2) {
  return __async(this, null, function* () {
    var a2;
    const s2 = wn(e3, "token_endpoint", t2.use_mtls_endpoint_aliases, true !== (null == i2 ? void 0 : i2[Wt]));
    r2.set("grant_type", o2);
    const c2 = qt(null == i2 ? void 0 : i2.headers);
    c2.set("accept", "application/json"), void 0 !== (null == i2 ? void 0 : i2.DPoP) && (Rn(i2.DPoP), yield i2.DPoP.addProof(s2, c2, "POST"));
    const u2 = yield Cn(e3, t2, n2, s2, r2, c2, i2);
    return null == i2 || null === (a2 = i2.DPoP) || void 0 === a2 || a2.cacheNonce(u2, s2), u2;
  });
}
var jn = /* @__PURE__ */ new WeakMap();
var Wn = /* @__PURE__ */ new WeakMap();
function Kn(e3) {
  if (!e3.id_token) return;
  const t2 = jn.get(e3);
  if (!t2) throw jt('"ref" was already garbage collected or did not resolve from the proper sources', Ct);
  return t2;
}
function Ln(e3, t2, n2, o2, r2, i2) {
  return __async(this, null, function* () {
    if (ln(e3), hn(t2), !xt(n2, Response)) throw jt('"response" must be an instance of Response', Ot);
    yield In(n2, 200, "Token Endpoint"), so(n2);
    const a2 = yield wo(n2);
    if (nn(a2.access_token, '"response" body "access_token" property', qn, { body: a2 }), nn(a2.token_type, '"response" body "token_type" property', qn, { body: a2 }), a2.token_type = a2.token_type.toLowerCase(), void 0 !== a2.expires_in) {
      let e4 = "number" != typeof a2.expires_in ? parseFloat(a2.expires_in) : a2.expires_in;
      tn(e4, true, '"response" body "expires_in" property', qn, { body: a2 }), a2.expires_in = e4;
    }
    if (void 0 !== a2.refresh_token && nn(a2.refresh_token, '"response" body "refresh_token" property', qn, { body: a2 }), void 0 !== a2.scope && "string" != typeof a2.scope) throw Gt('"response" body "scope" property must be a string', qn, { body: a2 });
    if (void 0 !== a2.id_token) {
      nn(a2.id_token, '"response" body "id_token" property', qn, { body: a2 });
      const i3 = ["aud", "exp", "iat", "iss", "sub"];
      true === t2.require_auth_time && i3.push("auth_time"), void 0 !== t2.default_max_age && (tn(t2.default_max_age, true, '"client.default_max_age"'), i3.push("auth_time")), null != o2 && o2.length && i3.push(...o2);
      const s2 = yield (function(e4, t3, n3, o3, r3) {
        return __async(this, null, function* () {
          let i4, a3, s3 = e4.split("."), c3 = s3[0], u3 = s3[1], l2 = s3.length;
          if (5 === l2) {
            if (void 0 === r3) throw new Vt("JWE decryption is not configured", { cause: e4 });
            var h2 = (e4 = yield r3(e4)).split(".");
            c3 = h2[0], u3 = h2[1], l2 = h2.length;
          }
          if (3 !== l2) throw Gt("Invalid JWT", qn, e4);
          try {
            i4 = JSON.parse(Jt(Xt(c3)));
          } catch (e5) {
            throw Gt("failed to parse JWT Header body as base64url encoded JSON", Bn, e5);
          }
          if (!Bt(i4)) throw Gt("JWT Header must be a top level object", qn, e4);
          if (t3(i4), void 0 !== i4.crit) throw new Vt('no JWT "crit" header parameter extensions are supported', { cause: { header: i4 } });
          try {
            a3 = JSON.parse(Jt(Xt(u3)));
          } catch (e5) {
            throw Gt("failed to parse JWT Payload body as base64url encoded JSON", Bn, e5);
          }
          if (!Bt(a3)) throw Gt("JWT Payload must be a top level object", qn, e4);
          const d2 = un() + n3;
          if (void 0 !== a3.exp) {
            if ("number" != typeof a3.exp) throw Gt('unexpected JWT "exp" (expiration time) claim type', qn, { claims: a3 });
            if (a3.exp <= d2 - o3) throw Gt('unexpected JWT "exp" (expiration time) claim value, expiration is past current timestamp', no, { claims: a3, now: d2, tolerance: o3, claim: "exp" });
          }
          if (void 0 !== a3.iat && "number" != typeof a3.iat) throw Gt('unexpected JWT "iat" (issued at) claim type', qn, { claims: a3 });
          if (void 0 !== a3.iss && "string" != typeof a3.iss) throw Gt('unexpected JWT "iss" (issuer) claim type', qn, { claims: a3 });
          if (void 0 !== a3.nbf) {
            if ("number" != typeof a3.nbf) throw Gt('unexpected JWT "nbf" (not before) claim type', qn, { claims: a3 });
            if (a3.nbf > d2 + o3) throw Gt('unexpected JWT "nbf" (not before) claim value', no, { claims: a3, now: d2, tolerance: o3, claim: "nbf" });
          }
          if (void 0 !== a3.aud && "string" != typeof a3.aud && !Array.isArray(a3.aud)) throw Gt('unexpected JWT "aud" (audience) claim type', qn, { claims: a3 });
          return { header: i4, claims: a3, jwt: e4 };
        });
      })(a2.id_token, ho.bind(void 0, t2.id_token_signed_response_alg, e3.id_token_signing_alg_values_supported, "RS256"), sn(t2), cn(t2), r2).then(Jn.bind(void 0, i3)).then(Dn.bind(void 0, e3)).then(Un.bind(void 0, t2.client_id)), c2 = s2.claims, u2 = s2.jwt;
      if (Array.isArray(c2.aud) && 1 !== c2.aud.length) {
        if (void 0 === c2.azp) throw Gt('ID Token "aud" (audience) claim includes additional untrusted audiences', oo, { claims: c2, claim: "aud" });
        if (c2.azp !== t2.client_id) throw Gt('unexpected ID Token "azp" (authorized party) claim value', oo, { expected: t2.client_id, claims: c2, claim: "azp" });
      }
      void 0 !== c2.auth_time && tn(c2.auth_time, true, 'ID Token "auth_time" (authentication time)', qn, { claims: c2 }), Wn.set(n2, u2), jn.set(a2, c2);
    }
    if (void 0 !== (null == i2 ? void 0 : i2[a2.token_type])) i2[a2.token_type](n2, a2);
    else if ("dpop" !== a2.token_type && "bearer" !== a2.token_type) throw new Vt("unsupported `token_type` value", { cause: { body: a2 } });
    return a2;
  });
}
function Un(e3, t2) {
  if (Array.isArray(t2.claims.aud)) {
    if (!t2.claims.aud.includes(e3)) throw Gt('unexpected JWT "aud" (audience) claim value', oo, { expected: e3, claims: t2.claims, claim: "aud" });
  } else if (t2.claims.aud !== e3) throw Gt('unexpected JWT "aud" (audience) claim value', oo, { expected: e3, claims: t2.claims, claim: "aud" });
  return t2;
}
function Dn(e3, t2) {
  var n2, o2;
  const r2 = null !== (n2 = null === (o2 = e3[vo]) || void 0 === o2 ? void 0 : o2.call(e3, t2)) && void 0 !== n2 ? n2 : e3.issuer;
  if (t2.claims.iss !== r2) throw Gt('unexpected JWT "iss" (issuer) claim value', oo, { expected: r2, claims: t2.claims, claim: "iss" });
  return t2;
}
var Nn = /* @__PURE__ */ new WeakSet();
var Hn = /* @__PURE__ */ Symbol();
var Zn = { aud: "audience", c_hash: "code hash", client_id: "client id", exp: "expiration time", iat: "issued at", iss: "issuer", jti: "jwt id", nonce: "nonce", s_hash: "state hash", sub: "subject", ath: "access token hash", htm: "http method", htu: "http uri", cnf: "confirmation", auth_time: "authentication time" };
function Jn(e3, t2) {
  for (const n2 of e3) if (void 0 === t2.claims[n2]) throw Gt('JWT "'.concat(n2, '" (').concat(Zn[n2], ") claim missing"), qn, { claims: t2.claims });
  return t2;
}
var zn = /* @__PURE__ */ Symbol();
var Mn = /* @__PURE__ */ Symbol();
function Xn(e3, t2, n2, o2) {
  return __async(this, null, function* () {
    return "string" == typeof (null == o2 ? void 0 : o2.expectedNonce) || "number" == typeof (null == o2 ? void 0 : o2.maxAge) || null != o2 && o2.requireIdToken ? (function(e4, t3, n3, o3, r2, i2, a2) {
      return __async(this, null, function* () {
        const s2 = [];
        switch (o3) {
          case void 0:
            o3 = zn;
            break;
          case zn:
            break;
          default:
            nn(o3, '"expectedNonce" argument'), s2.push("nonce");
        }
        switch (null != r2 || (r2 = t3.default_max_age), r2) {
          case void 0:
            r2 = Mn;
            break;
          case Mn:
            break;
          default:
            tn(r2, true, '"maxAge" argument'), s2.push("auth_time");
        }
        const c2 = yield Ln(e4, t3, n3, s2, i2, a2);
        nn(c2.id_token, '"response" body "id_token" property', qn, { body: c2 });
        const u2 = Kn(c2);
        if (r2 !== Mn) {
          const e5 = un() + sn(t3), n4 = cn(t3);
          if (u2.auth_time + r2 < e5 - n4) throw Gt("too much time has elapsed since the last End-User authentication", no, { claims: u2, now: e5, tolerance: n4, claim: "auth_time" });
        }
        if (o3 === zn) {
          if (void 0 !== u2.nonce) throw Gt('unexpected ID Token "nonce" claim value', oo, { expected: void 0, claims: u2, claim: "nonce" });
        } else if (u2.nonce !== o3) throw Gt('unexpected ID Token "nonce" claim value', oo, { expected: o3, claims: u2, claim: "nonce" });
        return c2;
      });
    })(e3, t2, n2, o2.expectedNonce, o2.maxAge, o2[Nt], o2.recognizedTokenTypes) : (function(e4, t3, n3, o3, r2) {
      return __async(this, null, function* () {
        const i2 = yield Ln(e4, t3, n3, void 0, o3, r2), a2 = Kn(i2);
        if (a2) {
          if (void 0 !== t3.default_max_age) {
            tn(t3.default_max_age, true, '"client.default_max_age"');
            const e5 = un() + sn(t3), n4 = cn(t3);
            if (a2.auth_time + t3.default_max_age < e5 - n4) throw Gt("too much time has elapsed since the last End-User authentication", no, { claims: a2, now: e5, tolerance: n4, claim: "auth_time" });
          }
          if (void 0 !== a2.nonce) throw Gt('unexpected ID Token "nonce" claim value', oo, { expected: void 0, claims: a2, claim: "nonce" });
        }
        return i2;
      });
    })(e3, t2, n2, null == o2 ? void 0 : o2[Nt], null == o2 ? void 0 : o2.recognizedTokenTypes);
  });
}
var Vn = "OAUTH_WWW_AUTHENTICATE_CHALLENGE";
var Fn = "OAUTH_RESPONSE_BODY_ERROR";
var Gn = "OAUTH_UNSUPPORTED_OPERATION";
var Yn = "OAUTH_AUTHORIZATION_RESPONSE_ERROR";
var Bn = "OAUTH_PARSE_ERROR";
var qn = "OAUTH_INVALID_RESPONSE";
var Qn = "OAUTH_RESPONSE_IS_NOT_JSON";
var $n = "OAUTH_RESPONSE_IS_NOT_CONFORM";
var eo = "OAUTH_HTTP_REQUEST_FORBIDDEN";
var to = "OAUTH_REQUEST_PROTOCOL_FORBIDDEN";
var no = "OAUTH_JWT_TIMESTAMP_CHECK_FAILED";
var oo = "OAUTH_JWT_CLAIM_COMPARISON_FAILED";
var ro = "OAUTH_JSON_ATTRIBUTE_COMPARISON_FAILED";
var io = "OAUTH_MISSING_SERVER_METADATA";
var ao = "OAUTH_INVALID_SERVER_METADATA";
function so(e3) {
  if (e3.bodyUsed) throw jt('"response" body has been used already', Ct);
}
function co(e3) {
  const t2 = e3.algorithm;
  if ("number" != typeof t2.modulusLength || t2.modulusLength < 2048) throw new Vt("unsupported ".concat(t2.name, " modulusLength"), { cause: e3 });
}
function uo(e3) {
  switch (e3.algorithm.namedCurve) {
    case "P-256":
      return "SHA-256";
    case "P-384":
      return "SHA-384";
    case "P-521":
      return "SHA-512";
    default:
      throw new Vt("unsupported ECDSA namedCurve", { cause: e3 });
  }
}
function lo(e3) {
  return __async(this, null, function* () {
    if ("POST" !== e3.method) throw jt("form_post responses are expected to use the POST method", Ct, { cause: e3 });
    if ("application/x-www-form-urlencoded" !== xn(e3)) throw jt("form_post responses are expected to use the application/x-www-form-urlencoded content-type", Ct, { cause: e3 });
    return (function(e4) {
      return __async(this, null, function* () {
        if (e4.bodyUsed) throw jt("form_post Request instances must contain a readable body", Ct, { cause: e4 });
        return e4.text();
      });
    })(e3);
  });
}
function ho(e3, t2, n2, o2) {
  if (void 0 === e3) if (Array.isArray(t2)) {
    if (!t2.includes(o2.alg)) throw Gt('unexpected JWT "alg" header parameter', qn, { header: o2, expected: t2, reason: "authorization server metadata" });
  } else {
    if (void 0 === n2) throw Gt('missing client or server configuration to verify used JWT "alg" header parameter', void 0, { client: e3, issuer: t2, fallback: n2 });
    if ("string" == typeof n2 ? o2.alg !== n2 : "function" == typeof n2 ? !n2(o2.alg) : !n2.includes(o2.alg)) throw Gt('unexpected JWT "alg" header parameter', qn, { header: o2, expected: n2, reason: "default value" });
  }
  else if ("string" == typeof e3 ? o2.alg !== e3 : !e3.includes(o2.alg)) throw Gt('unexpected JWT "alg" header parameter', qn, { header: o2, expected: e3, reason: "client configuration" });
}
function po(e3, t2) {
  const n2 = e3.getAll(t2), o2 = n2[0];
  if (n2.length > 1) throw Gt('"'.concat(t2, '" parameter must be provided only once'), qn);
  return o2;
}
var fo = /* @__PURE__ */ Symbol();
var mo = /* @__PURE__ */ Symbol();
function yo(e3, t2, n2, o2) {
  if (ln(e3), hn(t2), n2 instanceof URL && (n2 = n2.searchParams), !(n2 instanceof URLSearchParams)) throw jt('"parameters" must be an instance of URLSearchParams, or URL', Ot);
  if (po(n2, "response")) throw Gt('"parameters" contains a JARM response, use validateJwtAuthResponse() instead of validateAuthResponse()', qn, { parameters: n2 });
  const r2 = po(n2, "iss"), i2 = po(n2, "state");
  if (!r2 && e3.authorization_response_iss_parameter_supported) throw Gt('response parameter "iss" (issuer) missing', qn, { parameters: n2 });
  if (r2 && r2 !== e3.issuer) throw Gt('unexpected "iss" (issuer) response parameter value', qn, { expected: e3.issuer, parameters: n2 });
  switch (o2) {
    case void 0:
    case mo:
      if (void 0 !== i2) throw Gt('unexpected "state" response parameter encountered', qn, { expected: void 0, parameters: n2 });
      break;
    case fo:
      break;
    default:
      if (nn(o2, '"expectedState" argument'), i2 !== o2) throw Gt(void 0 === i2 ? 'response parameter "state" missing' : 'unexpected "state" response parameter value', qn, { expected: o2, parameters: n2 });
  }
  if (po(n2, "error")) throw new vn("authorization response from the server is an error", { cause: n2 });
  const a2 = po(n2, "id_token"), s2 = po(n2, "token");
  if (void 0 !== a2 || void 0 !== s2) throw new Vt("implicit and hybrid flows are not supported");
  return c2 = new URLSearchParams(n2), Nn.add(c2), c2;
  var c2;
}
function wo(_0) {
  return __async(this, arguments, function* (e3) {
    let t2, n2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : on;
    try {
      t2 = yield e3.json();
    } catch (t3) {
      throw n2(e3), Gt('failed to parse "response" body as JSON', Bn, t3);
    }
    if (!Bt(t2)) throw Gt('"response" body must be a top level object', qn, { body: t2 });
    return t2;
  });
}
var go = /* @__PURE__ */ Symbol();
var vo = /* @__PURE__ */ Symbol();
var bo = new TextEncoder();
var ko = new TextDecoder();
function _o(e3) {
  const t2 = new Uint8Array(e3.length);
  for (let n2 = 0; n2 < e3.length; n2++) {
    const o2 = e3.charCodeAt(n2);
    if (o2 > 127) throw new TypeError("non-ASCII string encountered in encode()");
    t2[n2] = o2;
  }
  return t2;
}
function So(e3) {
  if (Uint8Array.fromBase64) return Uint8Array.fromBase64(e3);
  const t2 = atob(e3), n2 = new Uint8Array(t2.length);
  for (let e4 = 0; e4 < t2.length; e4++) n2[e4] = t2.charCodeAt(e4);
  return n2;
}
function To(e3) {
  if (Uint8Array.fromBase64) return Uint8Array.fromBase64("string" == typeof e3 ? e3 : ko.decode(e3), { alphabet: "base64url" });
  let t2 = e3;
  t2 instanceof Uint8Array && (t2 = ko.decode(t2)), t2 = t2.replace(/-/g, "+").replace(/_/g, "/");
  try {
    return So(t2);
  } catch (e4) {
    throw new TypeError("The input to be decoded is not correctly encoded.");
  }
}
var Eo = function(e3) {
  return new TypeError("CryptoKey does not support this operation, its ".concat(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "algorithm.name", " must be ").concat(e3));
};
var Po = (e3, t2) => e3.name === t2;
function Ao(e3, t2) {
  var n2;
  if ((n2 = e3.hash, parseInt(n2.name.slice(4), 10)) !== t2) throw Eo("SHA-".concat(t2), "algorithm.hash");
}
function Io(e3, t2, n2) {
  switch (t2) {
    case "HS256":
    case "HS384":
    case "HS512":
      if (!Po(e3.algorithm, "HMAC")) throw Eo("HMAC");
      Ao(e3.algorithm, parseInt(t2.slice(2), 10));
      break;
    case "RS256":
    case "RS384":
    case "RS512":
      if (!Po(e3.algorithm, "RSASSA-PKCS1-v1_5")) throw Eo("RSASSA-PKCS1-v1_5");
      Ao(e3.algorithm, parseInt(t2.slice(2), 10));
      break;
    case "PS256":
    case "PS384":
    case "PS512":
      if (!Po(e3.algorithm, "RSA-PSS")) throw Eo("RSA-PSS");
      Ao(e3.algorithm, parseInt(t2.slice(2), 10));
      break;
    case "Ed25519":
    case "EdDSA":
      if (!Po(e3.algorithm, "Ed25519")) throw Eo("Ed25519");
      break;
    case "ML-DSA-44":
    case "ML-DSA-65":
    case "ML-DSA-87":
      if (!Po(e3.algorithm, t2)) throw Eo(t2);
      break;
    case "ES256":
    case "ES384":
    case "ES512": {
      if (!Po(e3.algorithm, "ECDSA")) throw Eo("ECDSA");
      const n3 = (function(e4) {
        switch (e4) {
          case "ES256":
            return "P-256";
          case "ES384":
            return "P-384";
          case "ES512":
            return "P-521";
          default:
            throw new Error("unreachable");
        }
      })(t2);
      if (e3.algorithm.namedCurve !== n3) throw Eo(n3, "algorithm.namedCurve");
      break;
    }
    default:
      throw new TypeError("CryptoKey does not support this operation");
  }
  !(function(e4, t3) {
    if (t3 && !e4.usages.includes(t3)) throw new TypeError("CryptoKey does not support this operation, its usages must include ".concat(t3, "."));
  })(e3, n2);
}
function Ro(e3, t2) {
  for (var n2 = arguments.length, o2 = new Array(n2 > 2 ? n2 - 2 : 0), r2 = 2; r2 < n2; r2++) o2[r2 - 2] = arguments[r2];
  if ((o2 = o2.filter(Boolean)).length > 2) {
    const t3 = o2.pop();
    e3 += "one of type ".concat(o2.join(", "), ", or ").concat(t3, ".");
  } else 2 === o2.length ? e3 += "one of type ".concat(o2[0], " or ").concat(o2[1], ".") : e3 += "of type ".concat(o2[0], ".");
  if (null == t2) e3 += " Received ".concat(t2);
  else if ("function" == typeof t2 && t2.name) e3 += " Received function ".concat(t2.name);
  else if ("object" == typeof t2 && null != t2) {
    var i2;
    null !== (i2 = t2.constructor) && void 0 !== i2 && i2.name && (e3 += " Received an instance of ".concat(t2.constructor.name));
  }
  return e3;
}
var xo = function(e3, t2) {
  for (var n2 = arguments.length, o2 = new Array(n2 > 2 ? n2 - 2 : 0), r2 = 2; r2 < n2; r2++) o2[r2 - 2] = arguments[r2];
  return Ro("Key for the ".concat(e3, " algorithm must be "), t2, ...o2);
};
var Co = class extends Error {
  constructor(e3, t2) {
    var n2;
    super(e3, t2), u(this, "code", "ERR_JOSE_GENERIC"), this.name = this.constructor.name, null === (n2 = Error.captureStackTrace) || void 0 === n2 || n2.call(Error, this, this.constructor);
  }
};
u(Co, "code", "ERR_JOSE_GENERIC");
var Oo = class extends Co {
  constructor(e3, t2) {
    let n2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "unspecified", o2 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "unspecified";
    super(e3, { cause: { claim: n2, reason: o2, payload: t2 } }), u(this, "code", "ERR_JWT_CLAIM_VALIDATION_FAILED"), u(this, "claim", void 0), u(this, "reason", void 0), u(this, "payload", void 0), this.claim = n2, this.reason = o2, this.payload = t2;
  }
};
u(Oo, "code", "ERR_JWT_CLAIM_VALIDATION_FAILED");
var jo = class extends Co {
  constructor(e3, t2) {
    let n2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "unspecified", o2 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "unspecified";
    super(e3, { cause: { claim: n2, reason: o2, payload: t2 } }), u(this, "code", "ERR_JWT_EXPIRED"), u(this, "claim", void 0), u(this, "reason", void 0), u(this, "payload", void 0), this.claim = n2, this.reason = o2, this.payload = t2;
  }
};
u(jo, "code", "ERR_JWT_EXPIRED");
var Wo = class extends Co {
  constructor() {
    super(...arguments), u(this, "code", "ERR_JOSE_ALG_NOT_ALLOWED");
  }
};
u(Wo, "code", "ERR_JOSE_ALG_NOT_ALLOWED");
var Ko = class extends Co {
  constructor() {
    super(...arguments), u(this, "code", "ERR_JOSE_NOT_SUPPORTED");
  }
};
u(Ko, "code", "ERR_JOSE_NOT_SUPPORTED");
u(class extends Co {
  constructor() {
    super(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "decryption operation failed", arguments.length > 1 ? arguments[1] : void 0), u(this, "code", "ERR_JWE_DECRYPTION_FAILED");
  }
}, "code", "ERR_JWE_DECRYPTION_FAILED");
u(class extends Co {
  constructor() {
    super(...arguments), u(this, "code", "ERR_JWE_INVALID");
  }
}, "code", "ERR_JWE_INVALID");
var Lo = class extends Co {
  constructor() {
    super(...arguments), u(this, "code", "ERR_JWS_INVALID");
  }
};
u(Lo, "code", "ERR_JWS_INVALID");
var Uo = class extends Co {
  constructor() {
    super(...arguments), u(this, "code", "ERR_JWT_INVALID");
  }
};
u(Uo, "code", "ERR_JWT_INVALID");
u(class extends Co {
  constructor() {
    super(...arguments), u(this, "code", "ERR_JWK_INVALID");
  }
}, "code", "ERR_JWK_INVALID");
var Do = class extends Co {
  constructor() {
    super(...arguments), u(this, "code", "ERR_JWKS_INVALID");
  }
};
u(Do, "code", "ERR_JWKS_INVALID");
var No = class extends Co {
  constructor() {
    super(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "no applicable key found in the JSON Web Key Set", arguments.length > 1 ? arguments[1] : void 0), u(this, "code", "ERR_JWKS_NO_MATCHING_KEY");
  }
};
u(No, "code", "ERR_JWKS_NO_MATCHING_KEY");
var Ho = class extends Co {
  constructor() {
    super(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "multiple matching keys found in the JSON Web Key Set", arguments.length > 1 ? arguments[1] : void 0), u(this, Symbol.asyncIterator, void 0), u(this, "code", "ERR_JWKS_MULTIPLE_MATCHING_KEYS");
  }
};
u(Ho, "code", "ERR_JWKS_MULTIPLE_MATCHING_KEYS");
var Zo = class extends Co {
  constructor() {
    super(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "request timed out", arguments.length > 1 ? arguments[1] : void 0), u(this, "code", "ERR_JWKS_TIMEOUT");
  }
};
u(Zo, "code", "ERR_JWKS_TIMEOUT");
var Jo = class extends Co {
  constructor() {
    super(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "signature verification failed", arguments.length > 1 ? arguments[1] : void 0), u(this, "code", "ERR_JWS_SIGNATURE_VERIFICATION_FAILED");
  }
};
u(Jo, "code", "ERR_JWS_SIGNATURE_VERIFICATION_FAILED");
var zo = (e3) => {
  if ("CryptoKey" === (null == e3 ? void 0 : e3[Symbol.toStringTag])) return true;
  try {
    return e3 instanceof CryptoKey;
  } catch (e4) {
    return false;
  }
};
var Mo = (e3) => "KeyObject" === (null == e3 ? void 0 : e3[Symbol.toStringTag]);
var Xo = (e3) => zo(e3) || Mo(e3);
function Vo(e3, t2, n2) {
  try {
    return To(e3);
  } catch (e4) {
    throw new n2("Failed to base64url decode the ".concat(t2));
  }
}
function Fo(e3) {
  if ("object" != typeof (t2 = e3) || null === t2 || "[object Object]" !== Object.prototype.toString.call(e3)) return false;
  var t2;
  if (null === Object.getPrototypeOf(e3)) return true;
  let n2 = e3;
  for (; null !== Object.getPrototypeOf(n2); ) n2 = Object.getPrototypeOf(n2);
  return Object.getPrototypeOf(e3) === n2;
}
var Go = (e3) => Fo(e3) && "string" == typeof e3.kty;
function Yo(e3, t2, n2) {
  return __async(this, null, function* () {
    if (t2 instanceof Uint8Array) {
      if (!e3.startsWith("HS")) throw new TypeError((function(e4) {
        for (var t3 = arguments.length, n3 = new Array(t3 > 1 ? t3 - 1 : 0), o2 = 1; o2 < t3; o2++) n3[o2 - 1] = arguments[o2];
        return Ro("Key must be ", e4, ...n3);
      })(t2, "CryptoKey", "KeyObject", "JSON Web Key"));
      return crypto.subtle.importKey("raw", t2, { hash: "SHA-".concat(e3.slice(-3)), name: "HMAC" }, false, [n2]);
    }
    return Io(t2, e3, n2), t2;
  });
}
function Bo(e3, t2, n2, o2) {
  return __async(this, null, function* () {
    const r2 = yield Yo(e3, t2, "verify");
    !(function(e4, t3) {
      if (e4.startsWith("RS") || e4.startsWith("PS")) {
        const n3 = t3.algorithm.modulusLength;
        if ("number" != typeof n3 || n3 < 2048) throw new TypeError("".concat(e4, " requires key modulusLength to be 2048 bits or larger"));
      }
    })(e3, r2);
    const i2 = (function(e4, t3) {
      const n3 = "SHA-".concat(e4.slice(-3));
      switch (e4) {
        case "HS256":
        case "HS384":
        case "HS512":
          return { hash: n3, name: "HMAC" };
        case "PS256":
        case "PS384":
        case "PS512":
          return { hash: n3, name: "RSA-PSS", saltLength: parseInt(e4.slice(-3), 10) >> 3 };
        case "RS256":
        case "RS384":
        case "RS512":
          return { hash: n3, name: "RSASSA-PKCS1-v1_5" };
        case "ES256":
        case "ES384":
        case "ES512":
          return { hash: n3, name: "ECDSA", namedCurve: t3.namedCurve };
        case "Ed25519":
        case "EdDSA":
          return { name: "Ed25519" };
        case "ML-DSA-44":
        case "ML-DSA-65":
        case "ML-DSA-87":
          return { name: e4 };
        default:
          throw new Ko("alg ".concat(e4, " is not supported either by JOSE or your javascript runtime"));
      }
    })(e3, r2.algorithm);
    try {
      return yield crypto.subtle.verify(i2, r2, n2, o2);
    } catch (e4) {
      return false;
    }
  });
}
var qo = 'Invalid or unsupported JWK "alg" (Algorithm) Parameter value';
function Qo(e3) {
  return __async(this, null, function* () {
    var t2, n2;
    if (!e3.alg) throw new TypeError('"alg" argument is required when "jwk.alg" is not present');
    const o2 = (function(e4) {
      let t3, n3;
      switch (e4.kty) {
        case "AKP":
          switch (e4.alg) {
            case "ML-DSA-44":
            case "ML-DSA-65":
            case "ML-DSA-87":
              t3 = { name: e4.alg }, n3 = e4.priv ? ["sign"] : ["verify"];
              break;
            default:
              throw new Ko(qo);
          }
          break;
        case "RSA":
          switch (e4.alg) {
            case "PS256":
            case "PS384":
            case "PS512":
              t3 = { name: "RSA-PSS", hash: "SHA-".concat(e4.alg.slice(-3)) }, n3 = e4.d ? ["sign"] : ["verify"];
              break;
            case "RS256":
            case "RS384":
            case "RS512":
              t3 = { name: "RSASSA-PKCS1-v1_5", hash: "SHA-".concat(e4.alg.slice(-3)) }, n3 = e4.d ? ["sign"] : ["verify"];
              break;
            case "RSA-OAEP":
            case "RSA-OAEP-256":
            case "RSA-OAEP-384":
            case "RSA-OAEP-512":
              t3 = { name: "RSA-OAEP", hash: "SHA-".concat(parseInt(e4.alg.slice(-3), 10) || 1) }, n3 = e4.d ? ["decrypt", "unwrapKey"] : ["encrypt", "wrapKey"];
              break;
            default:
              throw new Ko(qo);
          }
          break;
        case "EC":
          switch (e4.alg) {
            case "ES256":
            case "ES384":
            case "ES512":
              t3 = { name: "ECDSA", namedCurve: { ES256: "P-256", ES384: "P-384", ES512: "P-521" }[e4.alg] }, n3 = e4.d ? ["sign"] : ["verify"];
              break;
            case "ECDH-ES":
            case "ECDH-ES+A128KW":
            case "ECDH-ES+A192KW":
            case "ECDH-ES+A256KW":
              t3 = { name: "ECDH", namedCurve: e4.crv }, n3 = e4.d ? ["deriveBits"] : [];
              break;
            default:
              throw new Ko(qo);
          }
          break;
        case "OKP":
          switch (e4.alg) {
            case "Ed25519":
            case "EdDSA":
              t3 = { name: "Ed25519" }, n3 = e4.d ? ["sign"] : ["verify"];
              break;
            case "ECDH-ES":
            case "ECDH-ES+A128KW":
            case "ECDH-ES+A192KW":
            case "ECDH-ES+A256KW":
              t3 = { name: e4.crv }, n3 = e4.d ? ["deriveBits"] : [];
              break;
            default:
              throw new Ko(qo);
          }
          break;
        default:
          throw new Ko('Invalid or unsupported JWK "kty" (Key Type) Parameter value');
      }
      return { algorithm: t3, keyUsages: n3 };
    })(e3), r2 = o2.algorithm, i2 = o2.keyUsages, a2 = h({}, e3);
    return "AKP" !== a2.kty && delete a2.alg, delete a2.use, crypto.subtle.importKey("jwk", a2, r2, null !== (t2 = e3.ext) && void 0 !== t2 ? t2 : !e3.d && !e3.priv, null !== (n2 = e3.key_ops) && void 0 !== n2 ? n2 : i2);
  });
}
var $o = "given KeyObject instance cannot be used for this algorithm";
var er;
var tr = function(_0, _1, _2) {
  return __async(this, arguments, function* (e3, t2, n2) {
    let o2 = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
    er || (er = /* @__PURE__ */ new WeakMap());
    let r2 = er.get(e3);
    if (null != r2 && r2[n2]) return r2[n2];
    const i2 = yield Qo(h(h({}, t2), {}, { alg: n2 }));
    return o2 && Object.freeze(e3), r2 ? r2[n2] = i2 : er.set(e3, { [n2]: i2 }), i2;
  });
};
function nr(e3, t2) {
  return __async(this, null, function* () {
    if (e3 instanceof Uint8Array) return e3;
    if (zo(e3)) return e3;
    if (Mo(e3)) {
      if ("secret" === e3.type) return e3.export();
      if ("toCryptoKey" in e3 && "function" == typeof e3.toCryptoKey) try {
        return ((e4, t3) => {
          er || (er = /* @__PURE__ */ new WeakMap());
          let n3 = er.get(e4);
          if (null != n3 && n3[t3]) return n3[t3];
          const o2 = "public" === e4.type, r2 = !!o2;
          let i2;
          if ("x25519" === e4.asymmetricKeyType) {
            switch (t3) {
              case "ECDH-ES":
              case "ECDH-ES+A128KW":
              case "ECDH-ES+A192KW":
              case "ECDH-ES+A256KW":
                break;
              default:
                throw new TypeError($o);
            }
            i2 = e4.toCryptoKey(e4.asymmetricKeyType, r2, o2 ? [] : ["deriveBits"]);
          }
          if ("ed25519" === e4.asymmetricKeyType) {
            if ("EdDSA" !== t3 && "Ed25519" !== t3) throw new TypeError($o);
            i2 = e4.toCryptoKey(e4.asymmetricKeyType, r2, [o2 ? "verify" : "sign"]);
          }
          switch (e4.asymmetricKeyType) {
            case "ml-dsa-44":
            case "ml-dsa-65":
            case "ml-dsa-87":
              if (t3 !== e4.asymmetricKeyType.toUpperCase()) throw new TypeError($o);
              i2 = e4.toCryptoKey(e4.asymmetricKeyType, r2, [o2 ? "verify" : "sign"]);
          }
          if ("rsa" === e4.asymmetricKeyType) {
            let n4;
            switch (t3) {
              case "RSA-OAEP":
                n4 = "SHA-1";
                break;
              case "RS256":
              case "PS256":
              case "RSA-OAEP-256":
                n4 = "SHA-256";
                break;
              case "RS384":
              case "PS384":
              case "RSA-OAEP-384":
                n4 = "SHA-384";
                break;
              case "RS512":
              case "PS512":
              case "RSA-OAEP-512":
                n4 = "SHA-512";
                break;
              default:
                throw new TypeError($o);
            }
            if (t3.startsWith("RSA-OAEP")) return e4.toCryptoKey({ name: "RSA-OAEP", hash: n4 }, r2, o2 ? ["encrypt"] : ["decrypt"]);
            i2 = e4.toCryptoKey({ name: t3.startsWith("PS") ? "RSA-PSS" : "RSASSA-PKCS1-v1_5", hash: n4 }, r2, [o2 ? "verify" : "sign"]);
          }
          if ("ec" === e4.asymmetricKeyType) {
            var a2;
            const n4 = (/* @__PURE__ */ new Map([["prime256v1", "P-256"], ["secp384r1", "P-384"], ["secp521r1", "P-521"]])).get(null === (a2 = e4.asymmetricKeyDetails) || void 0 === a2 ? void 0 : a2.namedCurve);
            if (!n4) throw new TypeError($o);
            const s2 = { ES256: "P-256", ES384: "P-384", ES512: "P-521" };
            s2[t3] && n4 === s2[t3] && (i2 = e4.toCryptoKey({ name: "ECDSA", namedCurve: n4 }, r2, [o2 ? "verify" : "sign"])), t3.startsWith("ECDH-ES") && (i2 = e4.toCryptoKey({ name: "ECDH", namedCurve: n4 }, r2, o2 ? [] : ["deriveBits"]));
          }
          if (!i2) throw new TypeError($o);
          return n3 ? n3[t3] = i2 : er.set(e4, { [t3]: i2 }), i2;
        })(e3, t2);
      } catch (e4) {
        if (e4 instanceof TypeError) throw e4;
      }
      let n2 = e3.export({ format: "jwk" });
      return tr(e3, n2, t2);
    }
    if (Go(e3)) return e3.k ? To(e3.k) : tr(e3, e3, t2, true);
    throw new Error("unreachable");
  });
}
var or = (e3, t2) => {
  if (e3.byteLength !== t2.length) return false;
  for (let n2 = 0; n2 < e3.byteLength; n2++) if (e3[n2] !== t2[n2]) return false;
  return true;
};
var rr = (e3) => {
  const t2 = e3.data[e3.pos++];
  if (128 & t2) {
    const n2 = 127 & t2;
    let o2 = 0;
    for (let t3 = 0; t3 < n2; t3++) o2 = o2 << 8 | e3.data[e3.pos++];
    return o2;
  }
  return t2;
};
var ir = (e3, t2, n2) => {
  if (e3.data[e3.pos++] !== t2) throw new Error(n2);
};
var ar = (e3, t2) => {
  const n2 = e3.data.subarray(e3.pos, e3.pos + t2);
  return e3.pos += t2, n2;
};
var sr = (e3) => {
  const t2 = ((e4) => {
    ir(e4, 6, "Expected algorithm OID");
    const t3 = rr(e4);
    return ar(e4, t3);
  })(e3);
  if (or(t2, [43, 101, 110])) return "X25519";
  if (!or(t2, [42, 134, 72, 206, 61, 2, 1])) throw new Error("Unsupported key algorithm");
  ir(e3, 6, "Expected curve OID");
  const n2 = rr(e3), o2 = ar(e3, n2);
  for (const e4 of [{ name: "P-256", oid: [42, 134, 72, 206, 61, 3, 1, 7] }, { name: "P-384", oid: [43, 129, 4, 0, 34] }, { name: "P-521", oid: [43, 129, 4, 0, 35] }]) {
    const t3 = e4.name, n3 = e4.oid;
    if (or(o2, n3)) return t3;
  }
  throw new Error("Unsupported named curve");
};
var cr = (e3, t2, n2, o2) => __async(null, null, function* () {
  var r2;
  let i2, a2;
  const s2 = "spki" === e3, c2 = () => s2 ? ["verify"] : ["sign"];
  switch (n2) {
    case "PS256":
    case "PS384":
    case "PS512":
      i2 = { name: "RSA-PSS", hash: "SHA-".concat(n2.slice(-3)) }, a2 = c2();
      break;
    case "RS256":
    case "RS384":
    case "RS512":
      i2 = { name: "RSASSA-PKCS1-v1_5", hash: "SHA-".concat(n2.slice(-3)) }, a2 = c2();
      break;
    case "RSA-OAEP":
    case "RSA-OAEP-256":
    case "RSA-OAEP-384":
    case "RSA-OAEP-512":
      i2 = { name: "RSA-OAEP", hash: "SHA-".concat(parseInt(n2.slice(-3), 10) || 1) }, a2 = s2 ? ["encrypt", "wrapKey"] : ["decrypt", "unwrapKey"];
      break;
    case "ES256":
    case "ES384":
    case "ES512":
      i2 = { name: "ECDSA", namedCurve: { ES256: "P-256", ES384: "P-384", ES512: "P-521" }[n2] }, a2 = c2();
      break;
    case "ECDH-ES":
    case "ECDH-ES+A128KW":
    case "ECDH-ES+A192KW":
    case "ECDH-ES+A256KW":
      try {
        const e4 = o2.getNamedCurve(t2);
        i2 = "X25519" === e4 ? { name: "X25519" } : { name: "ECDH", namedCurve: e4 };
      } catch (e4) {
        throw new Ko("Invalid or unsupported key format");
      }
      a2 = s2 ? [] : ["deriveBits"];
      break;
    case "Ed25519":
    case "EdDSA":
      i2 = { name: "Ed25519" }, a2 = c2();
      break;
    case "ML-DSA-44":
    case "ML-DSA-65":
    case "ML-DSA-87":
      i2 = { name: n2 }, a2 = c2();
      break;
    default:
      throw new Ko('Invalid or unsupported "alg" (Algorithm) value');
  }
  return crypto.subtle.importKey(e3, t2, i2, null !== (r2 = null == o2 ? void 0 : o2.extractable) && void 0 !== r2 ? r2 : !!s2, a2);
});
var ur = (e3, t2, n2) => {
  var o2;
  const r2 = ((e4, t3) => So(e4.replace(t3, "")))(e3, /(?:-----(?:BEGIN|END) PRIVATE KEY-----|\s)/g);
  let i2 = n2;
  return null != t2 && null !== (o2 = t2.startsWith) && void 0 !== o2 && o2.call(t2, "ECDH-ES") && (i2 || (i2 = {}), i2.getNamedCurve = (e4) => {
    const t3 = { data: e4, pos: 0 };
    return (function(e5) {
      ir(e5, 48, "Invalid PKCS#8 structure"), rr(e5), ir(e5, 2, "Expected version field");
      const t4 = rr(e5);
      e5.pos += t4, ir(e5, 48, "Expected algorithm identifier");
      const n3 = rr(e5);
      e5.pos;
    })(t3), sr(t3);
  }), cr("pkcs8", r2, t2, i2);
};
var lr = (e3) => null == e3 ? void 0 : e3[Symbol.toStringTag];
var hr = (e3, t2, n2) => {
  if (void 0 !== t2.use) {
    let e4;
    switch (n2) {
      case "sign":
      case "verify":
        e4 = "sig";
        break;
      case "encrypt":
      case "decrypt":
        e4 = "enc";
    }
    if (t2.use !== e4) throw new TypeError('Invalid key for this operation, its "use" must be "'.concat(e4, '" when present'));
  }
  if (void 0 !== t2.alg && t2.alg !== e3) throw new TypeError('Invalid key for this operation, its "alg" must be "'.concat(e3, '" when present'));
  if (Array.isArray(t2.key_ops)) {
    var o2, r2;
    let i2;
    switch (true) {
      case ("sign" === n2 || "verify" === n2):
      case "dir" === e3:
      case e3.includes("CBC-HS"):
        i2 = n2;
        break;
      case e3.startsWith("PBES2"):
        i2 = "deriveBits";
        break;
      case /^A\d{3}(?:GCM)?(?:KW)?$/.test(e3):
        i2 = !e3.includes("GCM") && e3.endsWith("KW") ? "encrypt" === n2 ? "wrapKey" : "unwrapKey" : n2;
        break;
      case ("encrypt" === n2 && e3.startsWith("RSA")):
        i2 = "wrapKey";
        break;
      case "decrypt" === n2:
        i2 = e3.startsWith("RSA") ? "unwrapKey" : "deriveBits";
    }
    if (i2 && false === (null === (o2 = t2.key_ops) || void 0 === o2 || null === (r2 = o2.includes) || void 0 === r2 ? void 0 : r2.call(o2, i2))) throw new TypeError('Invalid key for this operation, its "key_ops" must include "'.concat(i2, '" when present'));
  }
  return true;
};
function dr(e3, t2, n2) {
  switch (e3.substring(0, 2)) {
    case "A1":
    case "A2":
    case "di":
    case "HS":
    case "PB":
      ((e4, t3, n3) => {
        if (!(t3 instanceof Uint8Array)) {
          if (Go(t3)) {
            if (((e5) => "oct" === e5.kty && "string" == typeof e5.k)(t3) && hr(e4, t3, n3)) return;
            throw new TypeError('JSON Web Key for symmetric algorithms must have JWK "kty" (Key Type) equal to "oct" and the JWK "k" (Key Value) present');
          }
          if (!Xo(t3)) throw new TypeError(xo(e4, t3, "CryptoKey", "KeyObject", "JSON Web Key", "Uint8Array"));
          if ("secret" !== t3.type) throw new TypeError("".concat(lr(t3), ' instances for symmetric algorithms must be of type "secret"'));
        }
      })(e3, t2, n2);
      break;
    default:
      ((e4, t3, n3) => {
        if (Go(t3)) switch (n3) {
          case "decrypt":
          case "sign":
            if (((e5) => "oct" !== e5.kty && ("AKP" === e5.kty && "string" == typeof e5.priv || "string" == typeof e5.d))(t3) && hr(e4, t3, n3)) return;
            throw new TypeError("JSON Web Key for this operation must be a private JWK");
          case "encrypt":
          case "verify":
            if (((e5) => "oct" !== e5.kty && void 0 === e5.d && void 0 === e5.priv)(t3) && hr(e4, t3, n3)) return;
            throw new TypeError("JSON Web Key for this operation must be a public JWK");
        }
        if (!Xo(t3)) throw new TypeError(xo(e4, t3, "CryptoKey", "KeyObject", "JSON Web Key"));
        if ("secret" === t3.type) throw new TypeError("".concat(lr(t3), ' instances for asymmetric algorithms must not be of type "secret"'));
        if ("public" === t3.type) switch (n3) {
          case "sign":
            throw new TypeError("".concat(lr(t3), ' instances for asymmetric algorithm signing must be of type "private"'));
          case "decrypt":
            throw new TypeError("".concat(lr(t3), ' instances for asymmetric algorithm decryption must be of type "private"'));
        }
        if ("private" === t3.type) switch (n3) {
          case "verify":
            throw new TypeError("".concat(lr(t3), ' instances for asymmetric algorithm verifying must be of type "public"'));
          case "encrypt":
            throw new TypeError("".concat(lr(t3), ' instances for asymmetric algorithm encryption must be of type "public"'));
        }
      })(e3, t2, n2);
  }
}
var pr;
var fr;
var mr;
var yr;
if ("undefined" == typeof navigator || null === (pr = navigator.userAgent) || void 0 === pr || null === (fr = pr.startsWith) || void 0 === fr || !fr.call(pr, "Mozilla/5.0 ")) {
  const e3 = "v6.8.4";
  yr = "".concat("openid-client", "/").concat(e3), mr = { "user-agent": yr };
}
var wr = (e3) => gr.get(e3);
var gr;
var vr;
function br(e3) {
  return void 0 !== e3 ? dn(e3) : (vr || (vr = /* @__PURE__ */ new WeakMap()), (e4, t2, n2, o2) => {
    let r2;
    return (r2 = vr.get(t2)) || (!(function(e5, t3) {
      if ("string" != typeof e5) throw Tr("".concat(t3, " must be a string"), Sr);
      if (0 === e5.length) throw Tr("".concat(t3, " must not be empty"), _r);
    })(t2.client_secret, '"metadata.client_secret"'), r2 = dn(t2.client_secret), vr.set(t2, r2)), r2(e4, t2, n2, o2);
  });
}
var kr = Ut;
var _r = "ERR_INVALID_ARG_VALUE";
var Sr = "ERR_INVALID_ARG_TYPE";
function Tr(e3, t2, n2) {
  const o2 = new TypeError(e3, { cause: n2 });
  return Object.assign(o2, { code: t2 }), o2;
}
function Er(e3) {
  return (function(e4) {
    return __async(this, null, function* () {
      return nn(e4, "codeVerifier"), Xt(yield crypto.subtle.digest("SHA-256", Jt(e4)));
    });
  })(e3);
}
function Pr() {
  return rn();
}
var Ar = class extends Error {
  constructor(e3, t2) {
    var n2;
    super(e3, t2), u(this, "code", void 0), this.name = this.constructor.name, this.code = null == t2 ? void 0 : t2.code, null === (n2 = Error.captureStackTrace) || void 0 === n2 || n2.call(Error, this, this.constructor);
  }
};
function Ir(e3, t2, n2) {
  return new Ar(e3, { cause: t2, code: n2 });
}
function Rr(e3) {
  if (e3 instanceof TypeError || e3 instanceof Ar || e3 instanceof gn || e3 instanceof vn || e3 instanceof bn) throw e3;
  if (e3 instanceof Ft) switch (e3.code) {
    case eo:
      throw Ir("only requests to HTTPS are allowed", e3, e3.code);
    case to:
      throw Ir("only requests to HTTP or HTTPS are allowed", e3, e3.code);
    case $n:
      throw Ir("unexpected HTTP response status code", e3.cause, e3.code);
    case Qn:
      throw Ir("unexpected response content-type", e3.cause, e3.code);
    case Bn:
      throw Ir("parsing error occured", e3, e3.code);
    case qn:
      throw Ir("invalid response encountered", e3, e3.code);
    case oo:
      throw Ir("unexpected JWT claim value encountered", e3, e3.code);
    case ro:
      throw Ir("unexpected JSON attribute value encountered", e3, e3.code);
    case no:
      throw Ir("JWT timestamp claim value failed validation", e3, e3.code);
    default:
      throw Ir(e3.message, e3, e3.code);
  }
  if (e3 instanceof Vt) throw Ir("unsupported operation", e3, e3.code);
  if (e3 instanceof DOMException) switch (e3.name) {
    case "OperationError":
      throw Ir("runtime operation error", e3, Gn);
    case "NotSupportedError":
      throw Ir("runtime unsupported operation", e3, Gn);
    case "TimeoutError":
      throw Ir("operation timed out", e3, "OAUTH_TIMEOUT");
    case "AbortError":
      throw Ir("operation aborted", e3, "OAUTH_ABORT");
  }
  throw new Ar("something went wrong", { cause: e3 });
}
function xr(e3, t2, n2, o2, r2) {
  return __async(this, null, function* () {
    const i2 = yield (function(e4, t3) {
      return __async(this, null, function* () {
        var n3, o3;
        if (!(e4 instanceof URL)) throw Tr('"server" must be an instance of URL', Sr);
        const r3 = !e4.href.includes("/.well-known/"), i3 = null !== (n3 = null == t3 ? void 0 : t3.timeout) && void 0 !== n3 ? n3 : 30, a3 = AbortSignal.timeout(1e3 * i3), s3 = yield (r3 ? en(e4, { algorithm: null == t3 ? void 0 : t3.algorithm, [Ut]: null == t3 ? void 0 : t3[kr], [Wt]: null == t3 || null === (o3 = t3.execute) || void 0 === o3 ? void 0 : o3.includes(Dr), signal: a3, headers: new Headers(mr) }) : ((null == t3 ? void 0 : t3[kr]) || fetch)((mn(e4, null == t3 || null === (c2 = t3.execute) || void 0 === c2 || !c2.includes(Dr)), e4.href), { headers: Object.fromEntries(new Headers(h({ accept: "application/json" }, mr)).entries()), body: void 0, method: "GET", redirect: "manual", signal: a3 })).then((e5) => (function(e6, t4) {
          return __async(this, null, function* () {
            const n4 = e6;
            if (!(n4 instanceof URL) && n4 !== go) throw jt('"expectedIssuerIdentifier" must be an instance of URL', Ot);
            if (!xt(t4, Response)) throw jt('"response" must be an instance of Response', Ot);
            if (200 !== t4.status) throw Gt('"response" is not a conform Authorization Server Metadata response (unexpected HTTP status code)', $n, t4);
            so(t4);
            const o4 = yield wo(t4);
            if (nn(o4.issuer, '"response" body "issuer" property', qn, { body: o4 }), n4 !== go && new URL(o4.issuer).href !== n4.href) throw Gt('"response" body "issuer" property does not match the expected value', ro, { expected: n4.href, body: o4, attribute: "issuer" });
            return o4;
          });
        })(go, e5)).catch(Rr);
        var c2;
        r3 && new URL(s3.issuer).href !== e4.href && ((function(e5, t4, n4) {
          return !("https://login.microsoftonline.com" !== e5.origin || null != n4 && n4.algorithm && "oidc" !== n4.algorithm || (t4[Cr] = true, 0));
        })(e4, s3, t3) || (function(e5, t4) {
          return !(!e5.hostname.endsWith(".b2clogin.com") || null != t4 && t4.algorithm && "oidc" !== t4.algorithm);
        })(e4, t3) || (() => {
          throw new Ar("discovered metadata issuer does not match the expected issuer", { code: ro, cause: { expected: e4.href, body: s3, attribute: "issuer" } });
        })());
        return s3;
      });
    })(e3, r2), a2 = new Or(i2, t2, n2, o2);
    let s2 = wr(a2);
    if (null != r2 && r2[kr] && (s2.fetch = r2[kr]), null != r2 && r2.timeout && (s2.timeout = r2.timeout), null != r2 && r2.execute) for (const e4 of r2.execute) e4(a2);
    return a2;
  });
}
new TextDecoder();
var Cr = /* @__PURE__ */ Symbol();
var Or = class {
  constructor(e3, t2, n2, o2) {
    var r2, i2, a2, s2, c2;
    if ("string" != typeof t2 || !t2.length) throw Tr('"clientId" must be a non-empty string', Sr);
    if ("string" == typeof n2 && (n2 = { client_secret: n2 }), void 0 !== (null === (r2 = n2) || void 0 === r2 ? void 0 : r2.client_id) && t2 !== n2.client_id) throw Tr('"clientId" and "metadata.client_id" must be the same', _r);
    const u2 = h(h({}, structuredClone(n2)), {}, { client_id: t2 });
    let l2;
    u2[Kt] = null !== (i2 = null === (a2 = n2) || void 0 === a2 ? void 0 : a2[Kt]) && void 0 !== i2 ? i2 : 0, u2[Lt] = null !== (s2 = null === (c2 = n2) || void 0 === c2 ? void 0 : c2[Lt]) && void 0 !== s2 ? s2 : 30, l2 = o2 || ("string" == typeof u2.client_secret && u2.client_secret.length ? br(u2.client_secret) : (e4, t3, n3, o3) => {
      n3.set("client_id", t3.client_id);
    });
    let d2 = Object.freeze(u2);
    const p2 = structuredClone(e3);
    Cr in e3 && (p2[vo] = (t3) => {
      let n3 = t3.claims.tid;
      return e3.issuer.replace("{tenantid}", n3);
    });
    let f2 = Object.freeze(p2);
    gr || (gr = /* @__PURE__ */ new WeakMap()), gr.set(this, { __proto__: null, as: f2, c: d2, auth: l2, tlsOnly: true, jwksCache: {} });
  }
  serverMetadata() {
    const e3 = structuredClone(wr(this).as);
    return (function(e4) {
      Object.defineProperties(e4, /* @__PURE__ */ (function(e5) {
        return { supportsPKCE: { __proto__: null, value() {
          var t2;
          let n2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "S256";
          return true === (null === (t2 = e5.code_challenge_methods_supported) || void 0 === t2 ? void 0 : t2.includes(n2));
        } } };
      })(e4));
    })(e3), e3;
  }
  clientMetadata() {
    return structuredClone(wr(this).c);
  }
  get timeout() {
    return wr(this).timeout;
  }
  set timeout(e3) {
    wr(this).timeout = e3;
  }
  get [kr]() {
    return wr(this).fetch;
  }
  set [kr](e3) {
    wr(this).fetch = e3;
  }
};
function jr(e3) {
  Object.defineProperties(e3, (function(e4) {
    let t2;
    if (void 0 !== e4.expires_in) {
      const n2 = /* @__PURE__ */ new Date();
      n2.setSeconds(n2.getSeconds() + e4.expires_in), t2 = n2.getTime();
    }
    return { expiresIn: { __proto__: null, value() {
      if (t2) {
        const e5 = Date.now();
        return t2 > e5 ? Math.floor((t2 - e5) / 1e3) : 0;
      }
    } }, claims: { __proto__: null, value() {
      try {
        return Kn(this);
      } catch (e5) {
        return;
      }
    } } };
  })(e3));
}
function Wr(_0, _1, _2) {
  return __async(this, arguments, function* (e3, t2, n2) {
    var o2;
    let r2 = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
    const i2 = null === (o2 = e3.headers.get("retry-after")) || void 0 === o2 ? void 0 : o2.trim();
    if (void 0 === i2) return;
    let a2;
    if (/^\d+$/.test(i2)) a2 = parseInt(i2, 10);
    else {
      const e4 = new Date(i2);
      if (Number.isFinite(e4.getTime())) {
        const t3 = /* @__PURE__ */ new Date(), n3 = e4.getTime() - t3.getTime();
        n3 > 0 && (a2 = Math.ceil(n3 / 1e3));
      }
    }
    if (r2 && !Number.isFinite(a2)) throw new Ft("invalid Retry-After header value", { cause: e3 });
    a2 > t2 && (yield Kr(a2 - t2, n2));
  });
}
function Kr(e3, t2) {
  return new Promise((n2, o2) => {
    const r2 = (e4) => {
      try {
        t2.throwIfAborted();
      } catch (e5) {
        return void o2(e5);
      }
      if (e4 <= 0) return void n2();
      const i2 = Math.min(e4, 5);
      setTimeout(() => r2(e4 - i2), 1e3 * i2);
    };
    r2(e3);
  });
}
function Lr(e3, t2) {
  return __async(this, null, function* () {
    Mr(e3);
    const n2 = wr(e3), o2 = n2.as, r2 = n2.c, i2 = n2.auth, a2 = n2.fetch, s2 = n2.tlsOnly, c2 = n2.timeout;
    return (function(e4, t3, n3, o3, r3) {
      return __async(this, null, function* () {
        ln(e4), hn(t3);
        const i3 = wn(e4, "backchannel_authentication_endpoint", t3.use_mtls_endpoint_aliases, true !== (null == r3 ? void 0 : r3[Wt])), a3 = new URLSearchParams(o3);
        a3.set("client_id", t3.client_id);
        const s3 = qt(null == r3 ? void 0 : r3.headers);
        return s3.set("accept", "application/json"), Cn(e4, t3, n3, i3, a3, s3, r3);
      });
    })(o2, r2, i2, t2, { [Ut]: a2, [Wt]: !s2, headers: new Headers(mr), signal: Xr(c2) }).then((e4) => (function(e5, t3, n3) {
      return __async(this, null, function* () {
        if (ln(e5), hn(t3), !xt(n3, Response)) throw jt('"response" must be an instance of Response', Ot);
        yield In(n3, 200, "Backchannel Authentication Endpoint"), so(n3);
        const o3 = yield wo(n3);
        nn(o3.auth_req_id, '"response" body "auth_req_id" property', qn, { body: o3 });
        let r3 = "number" != typeof o3.expires_in ? parseFloat(o3.expires_in) : o3.expires_in;
        return tn(r3, true, '"response" body "expires_in" property', qn, { body: o3 }), o3.expires_in = r3, void 0 !== o3.interval && tn(o3.interval, false, '"response" body "interval" property', qn, { body: o3 }), o3;
      });
    })(o2, r2, e4)).catch(Rr);
  });
}
function Ur(e3, t2, n2, o2) {
  return __async(this, null, function* () {
    var r2, i2;
    Mr(e3), n2 = new URLSearchParams(n2);
    let a2 = null !== (r2 = t2.interval) && void 0 !== r2 ? r2 : 5;
    const s2 = null !== (i2 = null == o2 ? void 0 : o2.signal) && void 0 !== i2 ? i2 : AbortSignal.timeout(1e3 * t2.expires_in);
    try {
      yield Kr(a2, s2);
    } catch (e4) {
      Rr(e4);
    }
    const c2 = wr(e3), u2 = c2.as, l2 = c2.c, d2 = c2.auth, p2 = c2.fetch, f2 = c2.tlsOnly, m2 = c2.nonRepudiation, y2 = c2.timeout, w2 = c2.decrypt, g2 = (r3, i3) => Ur(e3, h(h({}, t2), {}, { interval: r3 }), n2, h(h({}, o2), {}, { signal: s2, flag: i3 })), v2 = (function(e4, t3) {
      const n3 = Xr(t3);
      if (!n3) return { signal: e4, cleanup() {
      } };
      const o3 = new AbortController(), r3 = (e5) => {
        const t4 = e5.target;
        o3.abort(t4.reason);
      };
      return e4.aborted ? o3.abort(e4.reason) : n3.aborted ? o3.abort(n3.reason) : (e4.addEventListener("abort", r3, { once: true }), n3.addEventListener("abort", r3, { once: true })), { signal: o3.signal, cleanup() {
        e4.removeEventListener("abort", r3), n3.removeEventListener("abort", r3);
      } };
    })(s2, y2), b2 = yield (function(e4, t3, n3, o3, r3) {
      return __async(this, null, function* () {
        ln(e4), hn(t3), nn(o3, '"authReqId"');
        const i3 = new URLSearchParams(null == r3 ? void 0 : r3.additionalParameters);
        return i3.set("auth_req_id", o3), On(e4, t3, n3, "urn:openid:params:grant-type:ciba", i3, r3);
      });
    })(u2, l2, d2, t2.auth_req_id, { [Ut]: p2, [Wt]: !f2, additionalParameters: n2, DPoP: null == o2 ? void 0 : o2.DPoP, headers: new Headers(mr), signal: v2.signal }).catch(Rr).finally(v2.cleanup);
    var k2;
    if (503 === b2.status && b2.headers.has("retry-after")) return yield Wr(b2, a2, s2, true), yield null === (k2 = b2.body) || void 0 === k2 ? void 0 : k2.cancel(), g2(a2);
    const _2 = (function(e4, t3, n3, o3) {
      return __async(this, null, function* () {
        return Ln(e4, t3, n3, void 0, null == o3 ? void 0 : o3[Nt], null == o3 ? void 0 : o3.recognizedTokenTypes);
      });
    })(u2, l2, b2, { [Nt]: w2 });
    let S2;
    try {
      S2 = yield _2;
    } catch (e4) {
      if (Vr(e4, o2)) return g2(a2, Fr);
      if (e4 instanceof gn) switch (e4.error) {
        case "slow_down":
          a2 += 5;
        case "authorization_pending":
          return yield Wr(e4.response, a2, s2), g2(a2);
      }
      Rr(e4);
    }
    return S2.id_token && (yield null == m2 ? void 0 : m2(b2)), jr(S2), S2;
  });
}
function Dr(e3) {
  wr(e3).tlsOnly = false;
}
function Nr(e3, t2, n2, o2, r2) {
  return __async(this, null, function* () {
    if (Mr(e3), !((null == r2 ? void 0 : r2.flag) === Fr || t2 instanceof URL || (function(e4, t3) {
      try {
        return Object.getPrototypeOf(e4)[Symbol.toStringTag] === t3;
      } catch (e5) {
        return false;
      }
    })(t2, "Request"))) throw Tr('"currentUrl" must be an instance of URL, or Request', Sr);
    let i2, a2;
    const s2 = wr(e3), c2 = s2.as, u2 = s2.c, l2 = s2.auth, d2 = s2.fetch, f2 = s2.tlsOnly, m2 = s2.jarm, y2 = s2.hybrid, w2 = s2.nonRepudiation, g2 = s2.timeout, v2 = s2.decrypt, b2 = s2.implicit;
    if ((null == r2 ? void 0 : r2.flag) === Fr) i2 = r2.authResponse, a2 = r2.redirectUri;
    else {
      if (!(t2 instanceof URL)) {
        const e4 = t2;
        switch (t2 = new URL(t2.url), e4.method) {
          case "GET":
            break;
          case "POST":
            const n3 = new URLSearchParams(yield lo(e4));
            if (y2) t2.hash = n3.toString();
            else for (const e5 of n3.entries()) {
              var k2 = p(e5, 2);
              const n4 = k2[0], o3 = k2[1];
              t2.searchParams.append(n4, o3);
            }
            break;
          default:
            throw Tr("unexpected Request HTTP method", _r);
        }
      }
      switch (a2 = (function(e4) {
        return (e4 = new URL(e4)).search = "", e4.hash = "", e4.href;
      })(t2), true) {
        case !!m2:
          i2 = yield m2(t2, null == n2 ? void 0 : n2.expectedState);
          break;
        case !!y2:
          i2 = yield y2(t2, null == n2 ? void 0 : n2.expectedNonce, null == n2 ? void 0 : n2.expectedState, null == n2 ? void 0 : n2.maxAge);
          break;
        case !!b2:
          throw new TypeError("authorizationCodeGrant() cannot be used by response_type=id_token clients");
        default:
          try {
            i2 = yo(c2, u2, t2.searchParams, null == n2 ? void 0 : n2.expectedState);
          } catch (e4) {
            Rr(e4);
          }
      }
    }
    const _2 = yield (function(e4, t3, n3, o3, r3, i3, a3) {
      return __async(this, null, function* () {
        if (ln(e4), hn(t3), !Nn.has(o3)) throw jt('"callbackParameters" must be an instance of URLSearchParams obtained from "validateAuthResponse()", or "validateJwtAuthResponse()', Ct);
        nn(r3, '"redirectUri"');
        const s3 = po(o3, "code");
        if (!s3) throw Gt('no authorization code in "callbackParameters"', qn);
        const c3 = new URLSearchParams(null == a3 ? void 0 : a3.additionalParameters);
        return c3.set("redirect_uri", r3), c3.set("code", s3), i3 !== Hn && (nn(i3, '"codeVerifier"'), c3.set("code_verifier", i3)), On(e4, t3, n3, "authorization_code", c3, a3);
      });
    })(c2, u2, l2, i2, a2, (null == n2 ? void 0 : n2.pkceCodeVerifier) || Hn, { additionalParameters: o2, [Ut]: d2, [Wt]: !f2, DPoP: null == r2 ? void 0 : r2.DPoP, headers: new Headers(mr), signal: Xr(g2) }).catch(Rr);
    "string" != typeof (null == n2 ? void 0 : n2.expectedNonce) && "number" != typeof (null == n2 ? void 0 : n2.maxAge) || (n2.idTokenExpected = true);
    const S2 = Xn(c2, u2, _2, { expectedNonce: null == n2 ? void 0 : n2.expectedNonce, maxAge: null == n2 ? void 0 : n2.maxAge, requireIdToken: null == n2 ? void 0 : n2.idTokenExpected, [Nt]: v2 });
    let T2;
    try {
      T2 = yield S2;
    } catch (t3) {
      if (Vr(t3, r2)) return Nr(e3, void 0, n2, o2, h(h({}, r2), {}, { flag: Fr, authResponse: i2, redirectUri: a2 }));
      Rr(t3);
    }
    return T2.id_token && (yield null == w2 ? void 0 : w2(_2)), jr(T2), T2;
  });
}
function Hr(e3, t2, n2, o2) {
  return __async(this, null, function* () {
    Mr(e3), n2 = new URLSearchParams(n2);
    const r2 = wr(e3), i2 = r2.as, a2 = r2.c, s2 = r2.auth, c2 = r2.fetch, u2 = r2.tlsOnly, l2 = r2.nonRepudiation, d2 = r2.timeout, p2 = r2.decrypt, f2 = yield (function(e4, t3, n3, o3, r3) {
      return __async(this, null, function* () {
        ln(e4), hn(t3), nn(o3, '"refreshToken"');
        const i3 = new URLSearchParams(null == r3 ? void 0 : r3.additionalParameters);
        return i3.set("refresh_token", o3), On(e4, t3, n3, "refresh_token", i3, r3);
      });
    })(i2, a2, s2, t2, { [Ut]: c2, [Wt]: !u2, additionalParameters: n2, DPoP: null == o2 ? void 0 : o2.DPoP, headers: new Headers(mr), signal: Xr(d2) }).catch(Rr), m2 = (function(e4, t3, n3, o3) {
      return __async(this, null, function* () {
        return Ln(e4, t3, n3, void 0, null == o3 ? void 0 : o3[Nt], null == o3 ? void 0 : o3.recognizedTokenTypes);
      });
    })(i2, a2, f2, { [Nt]: p2 });
    let y2;
    try {
      y2 = yield m2;
    } catch (r3) {
      if (Vr(r3, o2)) return Hr(e3, t2, n2, h(h({}, o2), {}, { flag: Fr }));
      Rr(r3);
    }
    return y2.id_token && (yield null == l2 ? void 0 : l2(f2)), jr(y2), y2;
  });
}
function Zr(e3, t2, n2) {
  return __async(this, null, function* () {
    Mr(e3), t2 = new URLSearchParams(t2);
    const o2 = wr(e3), r2 = o2.as, i2 = o2.c, a2 = o2.auth, s2 = o2.fetch, c2 = o2.tlsOnly, u2 = o2.timeout, l2 = yield (function(e4, t3, n3, o3, r3) {
      return __async(this, null, function* () {
        return ln(e4), hn(t3), On(e4, t3, n3, "client_credentials", new URLSearchParams(o3), r3);
      });
    })(r2, i2, a2, t2, { [Ut]: s2, [Wt]: !c2, DPoP: null == n2 ? void 0 : n2.DPoP, headers: new Headers(mr), signal: Xr(u2) }).catch(Rr), d2 = (function(e4, t3, n3, o3) {
      return __async(this, null, function* () {
        return Ln(e4, t3, n3, void 0, null == o3 ? void 0 : o3[Nt], null == o3 ? void 0 : o3.recognizedTokenTypes);
      });
    })(r2, i2, l2);
    let p2;
    try {
      p2 = yield d2;
    } catch (o3) {
      if (Vr(o3, n2)) return Zr(e3, t2, h(h({}, n2), {}, { flag: Fr }));
      Rr(o3);
    }
    return jr(p2), p2;
  });
}
function Jr(e3, t2) {
  Mr(e3);
  const n2 = wr(e3), o2 = n2.as, r2 = n2.c, i2 = n2.tlsOnly, a2 = n2.hybrid, s2 = n2.jarm, c2 = n2.implicit, u2 = wn(o2, "authorization_endpoint", false, i2);
  if ((t2 = new URLSearchParams(t2)).has("client_id") || t2.set("client_id", r2.client_id), !t2.has("request_uri") && !t2.has("request")) {
    if (t2.has("response_type") || t2.set("response_type", a2 ? "code id_token" : c2 ? "id_token" : "code"), c2 && !t2.has("nonce")) throw Tr("response_type=id_token clients must provide a nonce parameter in their authorization request parameters", _r);
    s2 && t2.set("response_mode", "jwt");
  }
  for (const e4 of t2.entries()) {
    var l2 = p(e4, 2);
    const t3 = l2[0], n3 = l2[1];
    u2.searchParams.append(t3, n3);
  }
  return u2;
}
function zr(e3, t2, n2) {
  return __async(this, null, function* () {
    Mr(e3);
    const o2 = Jr(e3, t2), r2 = wr(e3), i2 = r2.as, a2 = r2.c, s2 = r2.auth, c2 = r2.fetch, u2 = r2.tlsOnly, l2 = r2.timeout, d2 = yield (function(e4, t3, n3, o3, r3) {
      return __async(this, null, function* () {
        var i3;
        ln(e4), hn(t3);
        const a3 = wn(e4, "pushed_authorization_request_endpoint", t3.use_mtls_endpoint_aliases, true !== (null == r3 ? void 0 : r3[Wt])), s3 = new URLSearchParams(o3);
        s3.set("client_id", t3.client_id);
        const c3 = qt(null == r3 ? void 0 : r3.headers);
        c3.set("accept", "application/json"), void 0 !== (null == r3 ? void 0 : r3.DPoP) && (Rn(r3.DPoP), yield r3.DPoP.addProof(a3, c3, "POST"));
        const u3 = yield Cn(e4, t3, n3, a3, s3, c3, r3);
        return null == r3 || null === (i3 = r3.DPoP) || void 0 === i3 || i3.cacheNonce(u3, a3), u3;
      });
    })(i2, a2, s2, o2.searchParams, { [Ut]: c2, [Wt]: !u2, DPoP: null == n2 ? void 0 : n2.DPoP, headers: new Headers(mr), signal: Xr(l2) }).catch(Rr), p2 = (function(e4, t3, n3) {
      return __async(this, null, function* () {
        if (ln(e4), hn(t3), !xt(n3, Response)) throw jt('"response" must be an instance of Response', Ot);
        yield In(n3, 201, "Pushed Authorization Request Endpoint"), so(n3);
        const o3 = yield wo(n3);
        nn(o3.request_uri, '"response" body "request_uri" property', qn, { body: o3 });
        let r3 = "number" != typeof o3.expires_in ? parseFloat(o3.expires_in) : o3.expires_in;
        return tn(r3, true, '"response" body "expires_in" property', qn, { body: o3 }), o3.expires_in = r3, o3;
      });
    })(i2, a2, d2);
    let f2;
    try {
      f2 = yield p2;
    } catch (o3) {
      if (Vr(o3, n2)) return zr(e3, t2, h(h({}, n2), {}, { flag: Fr }));
      Rr(o3);
    }
    return Jr(e3, { request_uri: f2.request_uri });
  });
}
function Mr(e3) {
  if (!(e3 instanceof Or)) throw Tr('"config" must be an instance of Configuration', Sr);
  if (Object.getPrototypeOf(e3) !== Or.prototype) throw Tr("subclassing Configuration is not allowed", _r);
}
function Xr(e3) {
  return e3 ? AbortSignal.timeout(1e3 * e3) : void 0;
}
function Vr(e3, t2) {
  return !(null == t2 || !t2.DPoP || t2.flag === Fr) && (function(e4) {
    if (e4 instanceof bn) {
      const t3 = e4.cause, n2 = t3[0];
      return 1 === t3.length && "dpop" === n2.scheme && "use_dpop_nonce" === n2.parameters.error;
    }
    return e4 instanceof gn && "use_dpop_nonce" === e4.error;
  })(e3);
}
Object.freeze(Or.prototype);
var Fr = /* @__PURE__ */ Symbol();
function Gr(e3, t2, n2, o2) {
  return __async(this, null, function* () {
    Mr(e3);
    const r2 = wr(e3), i2 = r2.as, a2 = r2.c, s2 = r2.auth, c2 = r2.fetch, u2 = r2.tlsOnly, l2 = r2.timeout, d2 = r2.decrypt, p2 = r2.nonRepudiation, f2 = yield (function(e4, t3, n3, o3, r3, i3) {
      return __async(this, null, function* () {
        return ln(e4), hn(t3), nn(o3, '"grantType"'), On(e4, t3, n3, o3, new URLSearchParams(r3), i3);
      });
    })(i2, a2, s2, t2, new URLSearchParams(n2), { [Ut]: c2, [Wt]: !u2, DPoP: null == o2 ? void 0 : o2.DPoP, headers: new Headers(mr), signal: Xr(l2) }).catch(Rr);
    let m2;
    "urn:ietf:params:oauth:grant-type:token-exchange" === t2 && (m2 = { n_a: () => {
    } });
    const y2 = (function(e4, t3, n3, o3) {
      return __async(this, null, function* () {
        return Ln(e4, t3, n3, void 0, null == o3 ? void 0 : o3[Nt], null == o3 ? void 0 : o3.recognizedTokenTypes);
      });
    })(i2, a2, f2, { [Nt]: d2, recognizedTokenTypes: m2 });
    let w2;
    try {
      w2 = yield y2;
    } catch (r3) {
      if (Vr(r3, o2)) return Gr(e3, t2, n2, h(h({}, o2), {}, { flag: Fr }));
      Rr(r3);
    }
    return w2.id_token && (yield null == p2 ? void 0 : p2(f2)), jr(w2), w2;
  });
}
function Yr(e3, t2, n2) {
  return __async(this, null, function* () {
    if (!Fo(e3)) throw new Lo("Flattened JWS must be an object");
    if (void 0 === e3.protected && void 0 === e3.header) throw new Lo('Flattened JWS must have either of the "protected" or "header" members');
    if (void 0 !== e3.protected && "string" != typeof e3.protected) throw new Lo("JWS Protected Header incorrect type");
    if (void 0 === e3.payload) throw new Lo("JWS Payload missing");
    if ("string" != typeof e3.signature) throw new Lo("JWS Signature missing or incorrect type");
    if (void 0 !== e3.header && !Fo(e3.header)) throw new Lo("JWS Unprotected Header incorrect type");
    let o2 = {};
    if (e3.protected) try {
      const t3 = To(e3.protected);
      o2 = JSON.parse(ko.decode(t3));
    } catch (e4) {
      throw new Lo("JWS Protected Header is invalid");
    }
    if (!(function() {
      for (var e4 = arguments.length, t3 = new Array(e4), n3 = 0; n3 < e4; n3++) t3[n3] = arguments[n3];
      const o3 = t3.filter(Boolean);
      if (0 === o3.length || 1 === o3.length) return true;
      let r3;
      for (const e5 of o3) {
        const t4 = Object.keys(e5);
        if (r3 && 0 !== r3.size) for (const e6 of t4) {
          if (r3.has(e6)) return false;
          r3.add(e6);
        }
        else r3 = new Set(t4);
      }
      return true;
    })(o2, e3.header)) throw new Lo("JWS Protected and JWS Unprotected Header Parameter names must be disjoint");
    const r2 = h(h({}, o2), e3.header), i2 = (function(e4, t3, n3, o3, r3) {
      if (void 0 !== r3.crit && void 0 === (null == o3 ? void 0 : o3.crit)) throw new e4('"crit" (Critical) Header Parameter MUST be integrity protected');
      if (!o3 || void 0 === o3.crit) return /* @__PURE__ */ new Set();
      if (!Array.isArray(o3.crit) || 0 === o3.crit.length || o3.crit.some((e5) => "string" != typeof e5 || 0 === e5.length)) throw new e4('"crit" (Critical) Header Parameter MUST be an array of non-empty strings when present');
      let i3;
      i3 = void 0 !== n3 ? new Map([...Object.entries(n3), ...t3.entries()]) : t3;
      for (const t4 of o3.crit) {
        if (!i3.has(t4)) throw new Ko('Extension Header Parameter "'.concat(t4, '" is not recognized'));
        if (void 0 === r3[t4]) throw new e4('Extension Header Parameter "'.concat(t4, '" is missing'));
        if (i3.get(t4) && void 0 === o3[t4]) throw new e4('Extension Header Parameter "'.concat(t4, '" MUST be integrity protected'));
      }
      return new Set(o3.crit);
    })(Lo, /* @__PURE__ */ new Map([["b64", true]]), null == n2 ? void 0 : n2.crit, o2, r2);
    let a2 = true;
    if (i2.has("b64") && (a2 = o2.b64, "boolean" != typeof a2)) throw new Lo('The "b64" (base64url-encode payload) Header Parameter must be a boolean');
    const s2 = r2.alg;
    if ("string" != typeof s2 || !s2) throw new Lo('JWS "alg" (Algorithm) Header Parameter missing or invalid');
    const c2 = n2 && (function(e4, t3) {
      if (void 0 !== t3 && (!Array.isArray(t3) || t3.some((e5) => "string" != typeof e5))) throw new TypeError('"'.concat(e4, '" option must be an array of strings'));
      if (t3) return new Set(t3);
    })("algorithms", n2.algorithms);
    if (c2 && !c2.has(s2)) throw new Wo('"alg" (Algorithm) Header Parameter value not allowed');
    if (a2) {
      if ("string" != typeof e3.payload) throw new Lo("JWS Payload must be a string");
    } else if ("string" != typeof e3.payload && !(e3.payload instanceof Uint8Array)) throw new Lo("JWS Payload must be a string or an Uint8Array instance");
    let u2 = false;
    "function" == typeof t2 && (t2 = yield t2(o2, e3), u2 = true), dr(s2, t2, "verify");
    const l2 = (function() {
      for (var e4 = arguments.length, t3 = new Array(e4), n3 = 0; n3 < e4; n3++) t3[n3] = arguments[n3];
      const o3 = t3.reduce((e5, t4) => e5 + t4.length, 0), r3 = new Uint8Array(o3);
      let i3 = 0;
      for (const e5 of t3) r3.set(e5, i3), i3 += e5.length;
      return r3;
    })(void 0 !== e3.protected ? _o(e3.protected) : new Uint8Array(), _o("."), "string" == typeof e3.payload ? a2 ? _o(e3.payload) : bo.encode(e3.payload) : e3.payload), d2 = Vo(e3.signature, "signature", Lo), p2 = yield nr(t2, s2);
    if (!(yield Bo(s2, p2, d2, l2))) throw new Jo();
    let f2;
    f2 = a2 ? Vo(e3.payload, "payload", Lo) : "string" == typeof e3.payload ? bo.encode(e3.payload) : e3.payload;
    const m2 = { payload: f2 };
    return void 0 !== e3.protected && (m2.protectedHeader = o2), void 0 !== e3.header && (m2.unprotectedHeader = e3.header), u2 ? h(h({}, m2), {}, { key: p2 }) : m2;
  });
}
var Br = 86400;
var qr = /^(\+|\-)? ?(\d+|\d+\.\d+) ?(seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)(?: (ago|from now))?$/i;
function Qr(e3) {
  const t2 = qr.exec(e3);
  if (!t2 || t2[4] && t2[1]) throw new TypeError("Invalid time period format");
  const n2 = parseFloat(t2[2]);
  let o2;
  switch (t2[3].toLowerCase()) {
    case "sec":
    case "secs":
    case "second":
    case "seconds":
    case "s":
      o2 = Math.round(n2);
      break;
    case "minute":
    case "minutes":
    case "min":
    case "mins":
    case "m":
      o2 = Math.round(60 * n2);
      break;
    case "hour":
    case "hours":
    case "hr":
    case "hrs":
    case "h":
      o2 = Math.round(3600 * n2);
      break;
    case "day":
    case "days":
    case "d":
      o2 = Math.round(n2 * Br);
      break;
    case "week":
    case "weeks":
    case "w":
      o2 = Math.round(604800 * n2);
      break;
    default:
      o2 = Math.round(31557600 * n2);
  }
  return "-" === t2[1] || "ago" === t2[4] ? -o2 : o2;
}
var $r = (e3) => e3.includes("/") ? e3.toLowerCase() : "application/".concat(e3.toLowerCase());
function ei(e3, t2) {
  let n2, o2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
  try {
    n2 = JSON.parse(ko.decode(t2));
  } catch (e4) {
  }
  if (!Fo(n2)) throw new Uo("JWT Claims Set must be a top-level JSON object");
  const r2 = o2.typ;
  if (r2 && ("string" != typeof e3.typ || $r(e3.typ) !== $r(r2))) throw new Oo('unexpected "typ" JWT header value', n2, "typ", "check_failed");
  const i2 = o2.requiredClaims, a2 = void 0 === i2 ? [] : i2, s2 = o2.issuer, c2 = o2.subject, u2 = o2.audience, l2 = o2.maxTokenAge, h2 = [...a2];
  void 0 !== l2 && h2.push("iat"), void 0 !== u2 && h2.push("aud"), void 0 !== c2 && h2.push("sub"), void 0 !== s2 && h2.push("iss");
  for (const e4 of new Set(h2.reverse())) if (!(e4 in n2)) throw new Oo('missing required "'.concat(e4, '" claim'), n2, e4, "missing");
  if (s2 && !(Array.isArray(s2) ? s2 : [s2]).includes(n2.iss)) throw new Oo('unexpected "iss" claim value', n2, "iss", "check_failed");
  if (c2 && n2.sub !== c2) throw new Oo('unexpected "sub" claim value', n2, "sub", "check_failed");
  if (u2 && (d2 = n2.aud, p2 = "string" == typeof u2 ? [u2] : u2, !("string" == typeof d2 ? p2.includes(d2) : Array.isArray(d2) && p2.some(Set.prototype.has.bind(new Set(d2)))))) throw new Oo('unexpected "aud" claim value', n2, "aud", "check_failed");
  var d2, p2;
  let f2;
  switch (typeof o2.clockTolerance) {
    case "string":
      f2 = Qr(o2.clockTolerance);
      break;
    case "number":
      f2 = o2.clockTolerance;
      break;
    case "undefined":
      f2 = 0;
      break;
    default:
      throw new TypeError("Invalid clockTolerance option type");
  }
  const m2 = o2.currentDate, y2 = (w2 = m2 || /* @__PURE__ */ new Date(), Math.floor(w2.getTime() / 1e3));
  var w2;
  if ((void 0 !== n2.iat || l2) && "number" != typeof n2.iat) throw new Oo('"iat" claim must be a number', n2, "iat", "invalid");
  if (void 0 !== n2.nbf) {
    if ("number" != typeof n2.nbf) throw new Oo('"nbf" claim must be a number', n2, "nbf", "invalid");
    if (n2.nbf > y2 + f2) throw new Oo('"nbf" claim timestamp check failed', n2, "nbf", "check_failed");
  }
  if (void 0 !== n2.exp) {
    if ("number" != typeof n2.exp) throw new Oo('"exp" claim must be a number', n2, "exp", "invalid");
    if (n2.exp <= y2 - f2) throw new jo('"exp" claim timestamp check failed', n2, "exp", "check_failed");
  }
  if (l2) {
    const e4 = y2 - n2.iat;
    if (e4 - f2 > ("number" == typeof l2 ? l2 : Qr(l2))) throw new jo('"iat" claim timestamp check failed (too far in the past)', n2, "iat", "check_failed");
    if (e4 < 0 - f2) throw new Oo('"iat" claim timestamp check failed (it should be in the past)', n2, "iat", "check_failed");
  }
  return n2;
}
function ti(e3, t2, n2) {
  return __async(this, null, function* () {
    var o2;
    const r2 = yield (function(e4, t3, n3) {
      return __async(this, null, function* () {
        if (e4 instanceof Uint8Array && (e4 = ko.decode(e4)), "string" != typeof e4) throw new Lo("Compact JWS must be a string or Uint8Array");
        const o3 = e4.split("."), r3 = o3[0], i3 = o3[1], a2 = o3[2];
        if (3 !== o3.length) throw new Lo("Invalid Compact JWS");
        const s2 = yield Yr({ payload: i3, protected: r3, signature: a2 }, t3, n3), c2 = { payload: s2.payload, protectedHeader: s2.protectedHeader };
        return "function" == typeof t3 ? h(h({}, c2), {}, { key: s2.key }) : c2;
      });
    })(e3, t2, n2);
    if (null !== (o2 = r2.protectedHeader.crit) && void 0 !== o2 && o2.includes("b64") && false === r2.protectedHeader.b64) throw new Uo("JWTs MUST NOT use unencoded payload");
    const i2 = { payload: ei(r2.protectedHeader, r2.payload, n2), protectedHeader: r2.protectedHeader };
    return "function" == typeof t2 ? h(h({}, i2), {}, { key: r2.key }) : i2;
  });
}
function ni(e3) {
  return Fo(e3);
}
var oi;
var ri;
var ii = /* @__PURE__ */ new WeakMap();
var ai = /* @__PURE__ */ new WeakMap();
var si = class {
  constructor(e3) {
    if (s(this, ii, void 0), s(this, ai, /* @__PURE__ */ new WeakMap()), !(function(e4) {
      return e4 && "object" == typeof e4 && Array.isArray(e4.keys) && e4.keys.every(ni);
    })(e3)) throw new Do("JSON Web Key Set malformed");
    c(ii, this, structuredClone(e3));
  }
  jwks() {
    return a(ii, this);
  }
  getKey(e3, t2) {
    return __async(this, null, function* () {
      const n2 = h(h({}, e3), null == t2 ? void 0 : t2.header), o2 = n2.alg, i2 = n2.kid, s2 = (function(e4) {
        switch ("string" == typeof e4 && e4.slice(0, 2)) {
          case "RS":
          case "PS":
            return "RSA";
          case "ES":
            return "EC";
          case "Ed":
            return "OKP";
          case "ML":
            return "AKP";
          default:
            throw new Ko('Unsupported "alg" value for a JSON Web Key Set');
        }
      })(o2), c2 = a(ii, this).keys.filter((e4) => {
        let t3 = s2 === e4.kty;
        if (t3 && "string" == typeof i2 && (t3 = i2 === e4.kid), !t3 || "string" != typeof e4.alg && "AKP" !== s2 || (t3 = o2 === e4.alg), t3 && "string" == typeof e4.use && (t3 = "sig" === e4.use), t3 && Array.isArray(e4.key_ops) && (t3 = e4.key_ops.includes("verify")), t3) switch (o2) {
          case "ES256":
            t3 = "P-256" === e4.crv;
            break;
          case "ES384":
            t3 = "P-384" === e4.crv;
            break;
          case "ES512":
            t3 = "P-521" === e4.crv;
            break;
          case "Ed25519":
          case "EdDSA":
            t3 = "Ed25519" === e4.crv;
        }
        return t3;
      }), u2 = c2[0], l2 = c2.length;
      if (0 === l2) throw new No();
      if (1 !== l2) {
        const e4 = new Ho(), t3 = a(ai, this);
        throw e4[Symbol.asyncIterator] = f(function* () {
          for (const e5 of c2) try {
            yield yield r(ci(t3, e5, o2));
          } catch (e6) {
          }
        }), e4;
      }
      return ci(a(ai, this), u2, o2);
    });
  }
};
function ci(e3, t2, n2) {
  return __async(this, null, function* () {
    const o2 = e3.get(t2) || e3.set(t2, {}).get(t2);
    if (void 0 === o2[n2]) {
      const e4 = yield (function(e5, t3, n3) {
        return __async(this, null, function* () {
          var o3;
          if (!Fo(e5)) throw new TypeError("JWK must be an object");
          let r2;
          switch (null != t3 || (t3 = e5.alg), null != r2 || (r2 = null !== (o3 = null == n3 ? void 0 : n3.extractable) && void 0 !== o3 ? o3 : e5.ext), e5.kty) {
            case "oct":
              if ("string" != typeof e5.k || !e5.k) throw new TypeError('missing "k" (Key Value) Parameter value');
              return To(e5.k);
            case "RSA":
              if ("oth" in e5 && void 0 !== e5.oth) throw new Ko('RSA JWK "oth" (Other Primes Info) Parameter value is not supported');
              return Qo(h(h({}, e5), {}, { alg: t3, ext: r2 }));
            case "AKP":
              if ("string" != typeof e5.alg || !e5.alg) throw new TypeError('missing "alg" (Algorithm) Parameter value');
              if (void 0 !== t3 && t3 !== e5.alg) throw new TypeError("JWK alg and alg option value mismatch");
              return Qo(h(h({}, e5), {}, { ext: r2 }));
            case "EC":
            case "OKP":
              return Qo(h(h({}, e5), {}, { alg: t3, ext: r2 }));
            default:
              throw new Ko('Unsupported "kty" (Key Type) Parameter value');
          }
        });
      })(h(h({}, t2), {}, { ext: true }), n2);
      if (e4 instanceof Uint8Array || "public" !== e4.type) throw new Do("JSON Web Key Set members must be public keys");
      o2[n2] = e4;
    }
    return o2[n2];
  });
}
function ui(e3) {
  const t2 = new si(e3), n2 = (e4, n3) => __async(null, null, function* () {
    return t2.getKey(e4, n3);
  });
  return Object.defineProperties(n2, { jwks: { value: () => structuredClone(t2.jwks()), enumerable: false, configurable: false, writable: false } }), n2;
}
var li;
if ("undefined" == typeof navigator || null === (oi = navigator.userAgent) || void 0 === oi || null === (ri = oi.startsWith) || void 0 === ri || !ri.call(oi, "Mozilla/5.0 ")) {
  const e3 = "v6.2.3";
  li = "".concat("jose", "/").concat(e3);
}
var hi = /* @__PURE__ */ Symbol();
var di = /* @__PURE__ */ Symbol();
var pi = /* @__PURE__ */ new WeakMap();
var fi = /* @__PURE__ */ new WeakMap();
var mi = /* @__PURE__ */ new WeakMap();
var yi = /* @__PURE__ */ new WeakMap();
var wi = /* @__PURE__ */ new WeakMap();
var gi = /* @__PURE__ */ new WeakMap();
var vi = /* @__PURE__ */ new WeakMap();
var bi = /* @__PURE__ */ new WeakMap();
var ki = /* @__PURE__ */ new WeakMap();
var _i = /* @__PURE__ */ new WeakMap();
var Si = class {
  constructor(e3, t2) {
    if (s(this, pi, void 0), s(this, fi, void 0), s(this, mi, void 0), s(this, yi, void 0), s(this, wi, void 0), s(this, gi, void 0), s(this, vi, void 0), s(this, bi, void 0), s(this, ki, void 0), s(this, _i, void 0), !(e3 instanceof URL)) throw new TypeError("url must be an instance of URL");
    var n2, o2;
    c(pi, this, new URL(e3.href)), c(fi, this, "number" == typeof (null == t2 ? void 0 : t2.timeoutDuration) ? null == t2 ? void 0 : t2.timeoutDuration : 5e3), c(mi, this, "number" == typeof (null == t2 ? void 0 : t2.cooldownDuration) ? null == t2 ? void 0 : t2.cooldownDuration : 3e4), c(yi, this, "number" == typeof (null == t2 ? void 0 : t2.cacheMaxAge) ? null == t2 ? void 0 : t2.cacheMaxAge : 6e5), c(vi, this, new Headers(null == t2 ? void 0 : t2.headers)), li && !a(vi, this).has("User-Agent") && a(vi, this).set("User-Agent", li), a(vi, this).has("accept") || (a(vi, this).set("accept", "application/json"), a(vi, this).append("accept", "application/jwk-set+json")), c(bi, this, null == t2 ? void 0 : t2[hi]), void 0 !== (null == t2 ? void 0 : t2[di]) && (c(_i, this, null == t2 ? void 0 : t2[di]), n2 = null == t2 ? void 0 : t2[di], o2 = a(yi, this), "object" == typeof n2 && null !== n2 && "uat" in n2 && "number" == typeof n2.uat && !(Date.now() - n2.uat >= o2) && "jwks" in n2 && Fo(n2.jwks) && Array.isArray(n2.jwks.keys) && Array.prototype.every.call(n2.jwks.keys, Fo) && (c(wi, this, a(_i, this).uat), c(ki, this, ui(a(_i, this).jwks))));
  }
  pendingFetch() {
    return !!a(gi, this);
  }
  coolingDown() {
    return "number" == typeof a(wi, this) && Date.now() < a(wi, this) + a(mi, this);
  }
  fresh() {
    return "number" == typeof a(wi, this) && Date.now() < a(wi, this) + a(yi, this);
  }
  jwks() {
    var e3;
    return null === (e3 = a(ki, this)) || void 0 === e3 ? void 0 : e3.jwks();
  }
  getKey(e3, t2) {
    return __async(this, null, function* () {
      a(ki, this) && this.fresh() || (yield this.reload());
      try {
        return yield a(ki, this).call(this, e3, t2);
      } catch (n2) {
        if (n2 instanceof No && false === this.coolingDown()) return yield this.reload(), a(ki, this).call(this, e3, t2);
        throw n2;
      }
    });
  }
  reload() {
    return __async(this, null, function* () {
      a(gi, this) && ("undefined" != typeof WebSocketPair || "undefined" != typeof navigator && "Cloudflare-Workers" === navigator.userAgent || "undefined" != typeof EdgeRuntime && "vercel" === EdgeRuntime) && c(gi, this, void 0), a(gi, this) || c(gi, this, (function(_0, _1, _2) {
        return __async(this, arguments, function* (e3, t2, n2) {
          let o2 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : fetch;
          const r2 = yield o2(e3, { method: "GET", signal: n2, redirect: "manual", headers: t2 }).catch((e4) => {
            if ("TimeoutError" === e4.name) throw new Zo();
            throw e4;
          });
          if (200 !== r2.status) throw new Co("Expected 200 OK from the JSON Web Key Set HTTP response");
          try {
            return yield r2.json();
          } catch (e4) {
            throw new Co("Failed to parse the JSON Web Key Set HTTP response as JSON");
          }
        });
      })(a(pi, this).href, a(vi, this), AbortSignal.timeout(a(fi, this)), a(bi, this)).then((e3) => {
        c(ki, this, ui(e3)), a(_i, this) && (a(_i, this).uat = Date.now(), a(_i, this).jwks = e3), c(wi, this, Date.now()), c(gi, this, void 0);
      }).catch((e3) => {
        throw c(gi, this, void 0), e3;
      })), yield a(gi, this);
    });
  }
};
var Ti = ["mfaToken"];
var Ei = ["mfaToken"];
var Pi;
var Ai;
var Ii;
var Ri;
var xi;
var Ci;
var Oi;
var ji;
var Wi;
var Ki;
var Li;
var Ui;
var Di;
var Ni;
var Hi;
var Zi;
var Ji = class extends Error {
  constructor(e3, t2) {
    super(t2), u(this, "code", void 0), this.name = "NotSupportedError", this.code = e3;
  }
};
var zi = class extends Error {
  constructor(e3, t2, n2) {
    super(t2), u(this, "cause", void 0), u(this, "code", void 0), this.code = e3, this.cause = n2 && { error: n2.error, error_description: n2.error_description, message: n2.message };
  }
};
var Mi = class extends zi {
  constructor(e3, t2) {
    super("token_by_code_error", e3, t2), this.name = "TokenByCodeError";
  }
};
var Xi = class extends zi {
  constructor(e3, t2) {
    super("token_by_client_credentials_error", e3, t2), this.name = "TokenByClientCredentialsError";
  }
};
var Vi = class extends zi {
  constructor(e3, t2) {
    super("token_by_refresh_token_error", e3, t2), this.name = "TokenByRefreshTokenError";
  }
};
var Fi = class extends zi {
  constructor(e3, t2) {
    super("token_by_password_error", e3, t2), this.name = "TokenByPasswordError";
  }
};
var Gi = class extends zi {
  constructor(e3, t2) {
    super("token_for_connection_error", e3, t2), this.name = "TokenForConnectionErrorCode";
  }
};
var Yi = class extends zi {
  constructor(e3, t2) {
    super("token_exchange_error", e3, t2), this.name = "TokenExchangeError";
  }
};
var Bi = class extends Error {
  constructor(e3) {
    super(e3), u(this, "code", "verify_logout_token_error"), this.name = "VerifyLogoutTokenError";
  }
};
var qi = class extends zi {
  constructor(e3) {
    super("backchannel_authentication_error", "There was an error when trying to use Client-Initiated Backchannel Authentication.", e3), u(this, "code", "backchannel_authentication_error"), this.name = "BackchannelAuthenticationError";
  }
};
var Qi = class extends zi {
  constructor(e3) {
    super("build_authorization_url_error", "There was an error when trying to build the authorization URL.", e3), this.name = "BuildAuthorizationUrlError";
  }
};
var $i = class extends zi {
  constructor(e3) {
    super("build_link_user_url_error", "There was an error when trying to build the Link User URL.", e3), this.name = "BuildLinkUserUrlError";
  }
};
var ea = class extends zi {
  constructor(e3) {
    super("build_unlink_user_url_error", "There was an error when trying to build the Unlink User URL.", e3), this.name = "BuildUnlinkUserUrlError";
  }
};
var ta = class extends Error {
  constructor() {
    super("The client secret or client assertion signing key must be provided."), u(this, "code", "missing_client_auth_error"), this.name = "MissingClientAuthError";
  }
};
function na(e3) {
  return Object.entries(e3).filter((e4) => void 0 !== p(e4, 2)[1]).reduce((e4, t2) => h(h({}, e4), {}, { [t2[0]]: t2[1] }), {});
}
var oa = class extends Error {
  constructor(e3, t2, n2) {
    super(t2), u(this, "cause", void 0), u(this, "code", void 0), this.code = e3, this.cause = n2 && { error: n2.error, error_description: n2.error_description, message: n2.message };
  }
};
var ra = class extends oa {
  constructor(e3, t2) {
    super("mfa_list_authenticators_error", e3, t2), this.name = "MfaListAuthenticatorsError";
  }
};
var ia = class extends oa {
  constructor(e3, t2) {
    super("mfa_enrollment_error", e3, t2), this.name = "MfaEnrollmentError";
  }
};
var aa = class extends oa {
  constructor(e3, t2) {
    super("mfa_delete_authenticator_error", e3, t2), this.name = "MfaDeleteAuthenticatorError";
  }
};
var sa = class extends oa {
  constructor(e3, t2) {
    super("mfa_challenge_error", e3, t2), this.name = "MfaChallengeError";
  }
};
function ca(e3) {
  return { id: e3.id, authenticatorType: e3.authenticator_type, active: e3.active, name: e3.name, oobChannels: e3.oob_channels, type: e3.type };
}
var ua = (Pi = /* @__PURE__ */ new WeakMap(), Ai = /* @__PURE__ */ new WeakMap(), Ii = /* @__PURE__ */ new WeakMap(), class {
  constructor(e3) {
    var t2;
    s(this, Pi, void 0), s(this, Ai, void 0), s(this, Ii, void 0), c(Pi, this, "https://".concat(e3.domain)), c(Ai, this, e3.clientId), c(Ii, this, null !== (t2 = e3.customFetch) && void 0 !== t2 ? t2 : function() {
      return fetch(...arguments);
    });
  }
  listAuthenticators(e3) {
    return __async(this, null, function* () {
      const t2 = "".concat(a(Pi, this), "/mfa/authenticators"), n2 = e3.mfaToken, o2 = yield a(Ii, this).call(this, t2, { method: "GET", headers: { Authorization: "Bearer ".concat(n2), "Content-Type": "application/json" } });
      if (!o2.ok) {
        const e4 = yield o2.json();
        throw new ra(e4.error_description || "Failed to list authenticators", e4);
      }
      return (yield o2.json()).map(ca);
    });
  }
  enrollAuthenticator(e3) {
    return __async(this, null, function* () {
      const t2 = "".concat(a(Pi, this), "/mfa/associate"), n2 = e3.mfaToken, o2 = d(e3, Ti), r2 = { authenticator_types: o2.authenticatorTypes };
      "oobChannels" in o2 && (r2.oob_channels = o2.oobChannels), "phoneNumber" in o2 && o2.phoneNumber && (r2.phone_number = o2.phoneNumber), "email" in o2 && o2.email && (r2.email = o2.email);
      const i2 = yield a(Ii, this).call(this, t2, { method: "POST", headers: { Authorization: "Bearer ".concat(n2), "Content-Type": "application/json" }, body: JSON.stringify(r2) });
      if (!i2.ok) {
        const e4 = yield i2.json();
        throw new ia(e4.error_description || "Failed to enroll authenticator", e4);
      }
      return (function(e4) {
        if ("otp" === e4.authenticator_type) return { authenticatorType: "otp", secret: e4.secret, barcodeUri: e4.barcode_uri, recoveryCodes: e4.recovery_codes, id: e4.id };
        if ("oob" === e4.authenticator_type) return { authenticatorType: "oob", oobChannel: e4.oob_channel, oobCode: e4.oob_code, bindingMethod: e4.binding_method, id: e4.id, barcodeUri: e4.barcode_uri, recoveryCodes: e4.recovery_codes };
        throw new Error("Unexpected authenticator type: ".concat(e4.authenticator_type));
      })(yield i2.json());
    });
  }
  deleteAuthenticator(e3) {
    return __async(this, null, function* () {
      const t2 = e3.authenticatorId, n2 = e3.mfaToken, o2 = "".concat(a(Pi, this), "/mfa/authenticators/").concat(encodeURIComponent(t2)), r2 = yield a(Ii, this).call(this, o2, { method: "DELETE", headers: { Authorization: "Bearer ".concat(n2), "Content-Type": "application/json" } });
      if (!r2.ok) {
        const e4 = yield r2.json();
        throw new aa(e4.error_description || "Failed to delete authenticator", e4);
      }
    });
  }
  challengeAuthenticator(e3) {
    return __async(this, null, function* () {
      const t2 = "".concat(a(Pi, this), "/mfa/challenge"), n2 = e3.mfaToken, o2 = d(e3, Ei), r2 = { mfa_token: n2, client_id: a(Ai, this), challenge_type: o2.challengeType };
      o2.authenticatorId && (r2.authenticator_id = o2.authenticatorId);
      const i2 = yield a(Ii, this).call(this, t2, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(r2) });
      if (!i2.ok) {
        const e4 = yield i2.json();
        throw new sa(e4.error_description || "Failed to challenge authenticator", e4);
      }
      return (function(e4) {
        const t3 = { challengeType: e4.challenge_type };
        return void 0 !== e4.oob_code && (t3.oobCode = e4.oob_code), void 0 !== e4.binding_method && (t3.bindingMethod = e4.binding_method), t3;
      })(yield i2.json());
    });
  }
});
var la = class e2 {
  constructor(e3, t2, n2, o2, r2, i2, a2) {
    u(this, "accessToken", void 0), u(this, "idToken", void 0), u(this, "refreshToken", void 0), u(this, "expiresAt", void 0), u(this, "scope", void 0), u(this, "claims", void 0), u(this, "authorizationDetails", void 0), u(this, "tokenType", void 0), u(this, "issuedTokenType", void 0), this.accessToken = e3, this.idToken = n2, this.refreshToken = o2, this.expiresAt = t2, this.scope = r2, this.claims = i2, this.authorizationDetails = a2;
  }
  static fromTokenEndpointResponse(t2) {
    const n2 = t2.id_token ? t2.claims() : void 0, o2 = new e2(t2.access_token, Math.floor(Date.now() / 1e3) + Number(t2.expires_in), t2.id_token, t2.refresh_token, t2.scope, n2, t2.authorization_details);
    return o2.tokenType = t2.token_type, o2.issuedTokenType = t2.issued_token_type, o2;
  }
};
var ha = (Ri = /* @__PURE__ */ new WeakMap(), xi = /* @__PURE__ */ new WeakMap(), Ci = /* @__PURE__ */ new WeakMap(), class {
  constructor(e3, t2) {
    s(this, Ri, /* @__PURE__ */ new Map()), s(this, xi, void 0), s(this, Ci, void 0), c(Ci, this, Math.max(1, Math.floor(e3))), c(xi, this, Math.max(0, Math.floor(t2)));
  }
  get(e3) {
    const t2 = a(Ri, this).get(e3);
    if (t2) {
      if (!(Date.now() >= t2.expiresAt)) return a(Ri, this).delete(e3), a(Ri, this).set(e3, t2), t2.value;
      a(Ri, this).delete(e3);
    }
  }
  set(e3, t2) {
    for (a(Ri, this).has(e3) && a(Ri, this).delete(e3), a(Ri, this).set(e3, { value: t2, expiresAt: Date.now() + a(xi, this) }); a(Ri, this).size > a(Ci, this); ) {
      const e4 = a(Ri, this).keys().next().value;
      if (void 0 === e4) break;
      a(Ri, this).delete(e4);
    }
  }
});
var da = /* @__PURE__ */ new Map();
function pa(e3) {
  return { ttlMs: 1e3 * ("number" == typeof (null == e3 ? void 0 : e3.ttl) ? e3.ttl : 600), maxEntries: "number" == typeof (null == e3 ? void 0 : e3.maxEntries) && e3.maxEntries > 0 ? e3.maxEntries : 100 };
}
var fa = class {
  static createDiscoveryCache(e3) {
    const t2 = (n2 = e3.maxEntries, o2 = e3.ttlMs, "".concat(n2, ":").concat(o2));
    var n2, o2;
    let r2 = (i2 = t2, da.get(i2));
    var i2;
    return r2 || (r2 = new ha(e3.maxEntries, e3.ttlMs), da.set(t2, r2)), r2;
  }
  static createJwksCache() {
    return {};
  }
};
var ma = "openid profile email offline_access";
var ya = Object.freeze(/* @__PURE__ */ new Set(["grant_type", "client_id", "client_secret", "client_assertion", "client_assertion_type", "subject_token", "subject_token_type", "requested_token_type", "actor_token", "actor_token_type", "audience", "aud", "resource", "resources", "resource_indicator", "scope", "connection", "login_hint", "organization", "assertion"]));
function wa(e3) {
  if (null == e3) throw new Yi("subject_token is required");
  if ("string" != typeof e3) throw new Yi("subject_token must be a string");
  if (0 === e3.trim().length) throw new Yi("subject_token cannot be blank or whitespace");
  if (e3 !== e3.trim()) throw new Yi("subject_token must not include leading or trailing whitespace");
  if (/^bearer\s+/i.test(e3)) throw new Yi("subject_token must not include the 'Bearer ' prefix");
}
function ga(e3, t2) {
  if (t2) for (const o2 of Object.entries(t2)) {
    var n2 = p(o2, 2);
    const t3 = n2[0], r2 = n2[1];
    if (!ya.has(t3)) if (Array.isArray(r2)) {
      if (r2.length > 20) throw new Yi("Parameter '".concat(t3, "' exceeds maximum array size of ").concat(20));
      r2.forEach((n3) => {
        e3.append(t3, n3);
      });
    } else e3.append(t3, r2);
  }
}
var va = "urn:ietf:params:oauth:token-type:access_token";
var ba = (Oi = /* @__PURE__ */ new WeakMap(), ji = /* @__PURE__ */ new WeakMap(), Wi = /* @__PURE__ */ new WeakMap(), Ki = /* @__PURE__ */ new WeakMap(), Li = /* @__PURE__ */ new WeakMap(), Ui = /* @__PURE__ */ new WeakMap(), Di = /* @__PURE__ */ new WeakMap(), Ni = /* @__PURE__ */ new WeakMap(), Hi = /* @__PURE__ */ new WeakMap(), Zi = /* @__PURE__ */ new WeakSet(), class {
  constructor(e3) {
    var t2, n2, o2, r2;
    if ((function(e4, t3) {
      i(e4, t3), t3.add(e4);
    })(this, Zi), s(this, Oi, void 0), s(this, ji, void 0), s(this, Wi, void 0), s(this, Ki, void 0), s(this, Li, void 0), s(this, Ui, void 0), s(this, Di, void 0), s(this, Ni, void 0), s(this, Hi, void 0), u(this, "mfa", void 0), c(Ki, this, e3), e3.useMtls && !e3.customFetch) throw new Ji("mtls_without_custom_fetch_not_supported", "Using mTLS without a custom fetch implementation is not supported");
    c(Li, this, (function(e4, t3) {
      if (false === t3.enabled) return e4;
      const n3 = { name: t3.name, version: t3.version }, o3 = btoa(JSON.stringify(n3));
      return (t4, n4) => __async(null, null, function* () {
        const r3 = t4 instanceof Request ? new Headers(t4.headers) : new Headers();
        return null != n4 && n4.headers && new Headers(n4.headers).forEach((e5, t5) => {
          r3.set(t5, e5);
        }), r3.set("Auth0-Client", o3), e4(t4, h(h({}, n4), {}, { headers: r3 }));
      });
    })(null !== (t2 = e3.customFetch) && void 0 !== t2 ? t2 : function() {
      return fetch(...arguments);
    }, false === (null == (n2 = e3.telemetry) ? void 0 : n2.enabled) ? n2 : { enabled: true, name: null !== (o2 = null == n2 ? void 0 : n2.name) && void 0 !== o2 ? o2 : "@auth0/auth0-auth-js", version: null !== (r2 = null == n2 ? void 0 : n2.version) && void 0 !== r2 ? r2 : "1.6.0" }));
    const l2 = pa(e3.discoveryCache);
    c(Di, this, fa.createDiscoveryCache(l2)), c(Ni, this, /* @__PURE__ */ new Map()), c(Hi, this, fa.createJwksCache()), this.mfa = new ua({ domain: a(Ki, this).domain, clientId: a(Ki, this).clientId, customFetch: a(Li, this) });
  }
  getServerMetadata() {
    return __async(this, null, function* () {
      return (yield o(Zi, this, Sa).call(this)).serverMetadata;
    });
  }
  buildAuthorizationUrl(e3) {
    return __async(this, null, function* () {
      const t2 = (yield o(Zi, this, Sa).call(this)).serverMetadata;
      if (null != e3 && e3.pushedAuthorizationRequests && !t2.pushed_authorization_request_endpoint) throw new Ji("par_not_supported_error", "The Auth0 tenant does not have pushed authorization requests enabled. Learn how to enable it here: https://auth0.com/docs/get-started/applications/configure-par");
      try {
        return yield o(Zi, this, Aa).call(this, e3);
      } catch (e4) {
        throw new Qi(e4);
      }
    });
  }
  buildLinkUserUrl(e3) {
    return __async(this, null, function* () {
      try {
        const t2 = yield o(Zi, this, Aa).call(this, { authorizationParams: h(h({}, e3.authorizationParams), {}, { requested_connection: e3.connection, requested_connection_scope: e3.connectionScope, scope: "openid link_account offline_access", id_token_hint: e3.idToken }) });
        return { linkUserUrl: t2.authorizationUrl, codeVerifier: t2.codeVerifier };
      } catch (e4) {
        throw new $i(e4);
      }
    });
  }
  buildUnlinkUserUrl(e3) {
    return __async(this, null, function* () {
      try {
        const t2 = yield o(Zi, this, Aa).call(this, { authorizationParams: h(h({}, e3.authorizationParams), {}, { requested_connection: e3.connection, scope: "openid unlink_account", id_token_hint: e3.idToken }) });
        return { unlinkUserUrl: t2.authorizationUrl, codeVerifier: t2.codeVerifier };
      } catch (e4) {
        throw new ea(e4);
      }
    });
  }
  backchannelAuthentication(e3) {
    return __async(this, null, function* () {
      const t2 = yield o(Zi, this, Sa).call(this), n2 = t2.configuration, r2 = t2.serverMetadata, i2 = na(h(h({}, a(Ki, this).authorizationParams), null == e3 ? void 0 : e3.authorizationParams)), s2 = new URLSearchParams(h(h({ scope: ma }, i2), {}, { client_id: a(Ki, this).clientId, binding_message: e3.bindingMessage, login_hint: JSON.stringify({ format: "iss_sub", iss: r2.issuer, sub: e3.loginHint.sub }) }));
      e3.requestedExpiry && s2.append("requested_expiry", e3.requestedExpiry.toString()), e3.authorizationDetails && s2.append("authorization_details", JSON.stringify(e3.authorizationDetails));
      try {
        const e4 = yield Lr(n2, s2), t3 = yield Ur(n2, e4);
        return la.fromTokenEndpointResponse(t3);
      } catch (e4) {
        throw new qi(e4);
      }
    });
  }
  initiateBackchannelAuthentication(e3) {
    return __async(this, null, function* () {
      const t2 = yield o(Zi, this, Sa).call(this), n2 = t2.configuration, r2 = t2.serverMetadata, i2 = na(h(h({}, a(Ki, this).authorizationParams), null == e3 ? void 0 : e3.authorizationParams)), s2 = new URLSearchParams(h(h({ scope: ma }, i2), {}, { client_id: a(Ki, this).clientId, binding_message: e3.bindingMessage, login_hint: JSON.stringify({ format: "iss_sub", iss: r2.issuer, sub: e3.loginHint.sub }) }));
      e3.requestedExpiry && s2.append("requested_expiry", e3.requestedExpiry.toString()), e3.authorizationDetails && s2.append("authorization_details", JSON.stringify(e3.authorizationDetails));
      try {
        const e4 = yield Lr(n2, s2);
        return { authReqId: e4.auth_req_id, expiresIn: e4.expires_in, interval: e4.interval };
      } catch (e4) {
        throw new qi(e4);
      }
    });
  }
  backchannelAuthenticationGrant(e3) {
    return __async(this, null, function* () {
      let t2 = e3.authReqId;
      const n2 = (yield o(Zi, this, Sa).call(this)).configuration, r2 = new URLSearchParams({ auth_req_id: t2 });
      try {
        const e4 = yield Gr(n2, "urn:openid:params:grant-type:ciba", r2);
        return la.fromTokenEndpointResponse(e4);
      } catch (e4) {
        throw new qi(e4);
      }
    });
  }
  getTokenForConnection(e3) {
    return __async(this, null, function* () {
      var t2;
      if (e3.refreshToken && e3.accessToken) throw new Gi("Either a refresh or access token should be specified, but not both.");
      const n2 = null !== (t2 = e3.accessToken) && void 0 !== t2 ? t2 : e3.refreshToken;
      if (!n2) throw new Gi("Either a refresh or access token must be specified.");
      try {
        return yield this.exchangeToken({ connection: e3.connection, subjectToken: n2, subjectTokenType: e3.accessToken ? va : "urn:ietf:params:oauth:token-type:refresh_token", loginHint: e3.loginHint });
      } catch (e4) {
        if (e4 instanceof Yi) throw new Gi(e4.message, e4.cause);
        throw e4;
      }
    });
  }
  exchangeToken(e3) {
    return __async(this, null, function* () {
      return "connection" in e3 ? o(Zi, this, Ta).call(this, e3) : o(Zi, this, Ea).call(this, e3);
    });
  }
  getTokenByCode(e3, t2) {
    return __async(this, null, function* () {
      const n2 = (yield o(Zi, this, Sa).call(this)).configuration;
      try {
        const o2 = yield Nr(n2, e3, { pkceCodeVerifier: t2.codeVerifier });
        return la.fromTokenEndpointResponse(o2);
      } catch (e4) {
        throw new Mi("There was an error while trying to request a token.", e4);
      }
    });
  }
  getTokenByRefreshToken(e3) {
    return __async(this, null, function* () {
      const t2 = (yield o(Zi, this, Sa).call(this)).configuration, n2 = new URLSearchParams();
      e3.audience && n2.append("audience", e3.audience), e3.scope && n2.append("scope", e3.scope);
      try {
        const o2 = yield Hr(t2, e3.refreshToken, n2);
        return la.fromTokenEndpointResponse(o2);
      } catch (e4) {
        throw new Vi("The access token has expired and there was an error while trying to refresh it.", e4);
      }
    });
  }
  getTokenByPassword(e3) {
    return __async(this, null, function* () {
      const t2 = (yield o(Zi, this, Sa).call(this)).configuration, n2 = new URLSearchParams({ username: e3.username, password: e3.password });
      e3.audience && n2.append("audience", e3.audience), e3.scope && n2.append("scope", e3.scope), e3.realm && n2.append("realm", e3.realm);
      let r2 = t2;
      if (e3.auth0ForwardedFor) {
        const n3 = yield o(Zi, this, Pa).call(this);
        r2 = new Or(t2.serverMetadata(), a(Ki, this).clientId, a(Ki, this).clientSecret, n3), r2[kr] = (t3, n4) => a(Li, this).call(this, t3, h(h({}, n4), {}, { headers: h(h({}, n4.headers), {}, { "auth0-forwarded-for": e3.auth0ForwardedFor }) }));
      }
      try {
        const e4 = yield Gr(r2, "password", n2);
        return la.fromTokenEndpointResponse(e4);
      } catch (e4) {
        throw new Fi("There was an error while trying to request a token.", e4);
      }
    });
  }
  getTokenByClientCredentials(e3) {
    return __async(this, null, function* () {
      const t2 = (yield o(Zi, this, Sa).call(this)).configuration;
      try {
        const n2 = new URLSearchParams({ audience: e3.audience });
        e3.organization && n2.append("organization", e3.organization);
        const o2 = yield Zr(t2, n2);
        return la.fromTokenEndpointResponse(o2);
      } catch (e4) {
        throw new Xi("There was an error while trying to request a token.", e4);
      }
    });
  }
  buildLogoutUrl(e3) {
    return __async(this, null, function* () {
      const t2 = yield o(Zi, this, Sa).call(this), n2 = t2.configuration;
      if (!t2.serverMetadata.end_session_endpoint) {
        const t3 = new URL("https://".concat(a(Ki, this).domain, "/v2/logout"));
        return t3.searchParams.set("returnTo", e3.returnTo), t3.searchParams.set("client_id", a(Ki, this).clientId), t3;
      }
      return (function(e4, t3) {
        Mr(e4);
        const n3 = wr(e4), o2 = n3.as, r2 = n3.c, i2 = wn(o2, "end_session_endpoint", false, n3.tlsOnly);
        (t3 = new URLSearchParams(t3)).has("client_id") || t3.set("client_id", r2.client_id);
        for (const e5 of t3.entries()) {
          var a2 = p(e5, 2);
          const t4 = a2[0], n4 = a2[1];
          i2.searchParams.append(t4, n4);
        }
        return i2;
      })(n2, { post_logout_redirect_uri: e3.returnTo });
    });
  }
  verifyLogoutToken(e3) {
    return __async(this, null, function* () {
      const t2 = (yield o(Zi, this, Sa).call(this)).serverMetadata, n2 = pa(a(Ki, this).discoveryCache), r2 = t2.jwks_uri;
      a(Ui, this) || c(Ui, this, (function(e4, t3) {
        const n3 = new Si(e4, t3), o2 = (e5, t4) => __async(null, null, function* () {
          return n3.getKey(e5, t4);
        });
        return Object.defineProperties(o2, { coolingDown: { get: () => n3.coolingDown(), enumerable: true, configurable: false }, fresh: { get: () => n3.fresh(), enumerable: true, configurable: false }, reload: { value: () => n3.reload(), enumerable: true, configurable: false, writable: false }, reloading: { get: () => n3.pendingFetch(), enumerable: true, configurable: false }, jwks: { value: () => n3.jwks(), enumerable: true, configurable: false, writable: false } }), o2;
      })(new URL(r2), { cacheMaxAge: n2.ttlMs, [hi]: a(Li, this), [di]: a(Hi, this) }));
      const i2 = (yield ti(e3.logoutToken, a(Ui, this), { issuer: t2.issuer, audience: a(Ki, this).clientId, algorithms: ["RS256"], requiredClaims: ["iat"] })).payload;
      if (!("sid" in i2) && !("sub" in i2)) throw new Bi('either "sid" or "sub" (or both) claims must be present');
      if ("sid" in i2 && "string" != typeof i2.sid) throw new Bi('"sid" claim must be a string');
      if ("sub" in i2 && "string" != typeof i2.sub) throw new Bi('"sub" claim must be a string');
      if ("nonce" in i2) throw new Bi('"nonce" claim is prohibited');
      if (!("events" in i2)) throw new Bi('"events" claim is missing');
      if ("object" != typeof i2.events || null === i2.events) throw new Bi('"events" claim must be an object');
      if (!("http://schemas.openid.net/event/backchannel-logout" in i2.events)) throw new Bi('"http://schemas.openid.net/event/backchannel-logout" member is missing in the "events" claim');
      if ("object" != typeof i2.events["http://schemas.openid.net/event/backchannel-logout"]) throw new Bi('"http://schemas.openid.net/event/backchannel-logout" member in the "events" claim must be an object');
      return { sid: i2.sid, sub: i2.sub };
    });
  }
});
function ka() {
  const e3 = a(Ki, this).domain.toLowerCase();
  return "".concat(e3, "|mtls:").concat(a(Ki, this).useMtls ? "1" : "0");
}
function _a(e3) {
  return __async(this, null, function* () {
    const t2 = yield o(Zi, this, Pa).call(this), n2 = new Or(e3, a(Ki, this).clientId, a(Ki, this).clientSecret, t2);
    return n2[kr] = a(Li, this), n2;
  });
}
function Sa() {
  return __async(this, null, function* () {
    if (a(Oi, this) && a(ji, this)) return { configuration: a(Oi, this), serverMetadata: a(ji, this) };
    const e3 = o(Zi, this, ka).call(this), t2 = a(Di, this).get(e3);
    if (t2) return c(ji, this, t2.serverMetadata), c(Oi, this, yield o(Zi, this, _a).call(this, t2.serverMetadata)), { configuration: a(Oi, this), serverMetadata: a(ji, this) };
    const n2 = a(Ni, this).get(e3);
    if (n2) {
      const e4 = yield n2;
      return c(ji, this, e4.serverMetadata), c(Oi, this, yield o(Zi, this, _a).call(this, e4.serverMetadata)), { configuration: a(Oi, this), serverMetadata: a(ji, this) };
    }
    const r2 = (() => __async(this, null, function* () {
      const t3 = yield o(Zi, this, Pa).call(this), n3 = yield xr(new URL("https://".concat(a(Ki, this).domain)), a(Ki, this).clientId, { use_mtls_endpoint_aliases: a(Ki, this).useMtls }, t3, { [kr]: a(Li, this) }), r3 = n3.serverMetadata();
      return a(Di, this).set(e3, { serverMetadata: r3 }), { configuration: n3, serverMetadata: r3 };
    }))(), i2 = r2.then((e4) => ({ serverMetadata: e4.serverMetadata }));
    i2.catch(() => {
    }), a(Ni, this).set(e3, i2);
    try {
      const e4 = yield r2, t3 = e4.configuration, n3 = e4.serverMetadata;
      c(Oi, this, t3), c(ji, this, n3), a(Oi, this)[kr] = a(Li, this);
    } finally {
      a(Ni, this).delete(e3);
    }
    return { configuration: a(Oi, this), serverMetadata: a(ji, this) };
  });
}
function Ta(e3) {
  return __async(this, null, function* () {
    var t2, n2;
    const r2 = (yield o(Zi, this, Sa).call(this)).configuration;
    if ("audience" in e3 || "resource" in e3) throw new Yi("audience and resource parameters are not supported for Token Vault exchanges");
    wa(e3.subjectToken);
    const i2 = new URLSearchParams({ connection: e3.connection, subject_token: e3.subjectToken, subject_token_type: null !== (t2 = e3.subjectTokenType) && void 0 !== t2 ? t2 : va, requested_token_type: null !== (n2 = e3.requestedTokenType) && void 0 !== n2 ? n2 : "http://auth0.com/oauth/token-type/federated-connection-access-token" });
    e3.loginHint && i2.append("login_hint", e3.loginHint), e3.scope && i2.append("scope", e3.scope), ga(i2, e3.extra);
    try {
      const e4 = yield Gr(r2, "urn:auth0:params:oauth:grant-type:token-exchange:federated-connection-access-token", i2);
      return la.fromTokenEndpointResponse(e4);
    } catch (t3) {
      throw new Yi("Failed to exchange token for connection '".concat(e3.connection, "'."), t3);
    }
  });
}
function Ea(e3) {
  return __async(this, null, function* () {
    const t2 = (yield o(Zi, this, Sa).call(this)).configuration;
    wa(e3.subjectToken);
    const n2 = new URLSearchParams({ subject_token_type: e3.subjectTokenType, subject_token: e3.subjectToken });
    e3.audience && n2.append("audience", e3.audience), e3.scope && n2.append("scope", e3.scope), e3.requestedTokenType && n2.append("requested_token_type", e3.requestedTokenType), e3.organization && n2.append("organization", e3.organization), ga(n2, e3.extra);
    try {
      const e4 = yield Gr(t2, "urn:ietf:params:oauth:grant-type:token-exchange", n2);
      return la.fromTokenEndpointResponse(e4);
    } catch (t3) {
      throw new Yi("Failed to exchange token of type '".concat(e3.subjectTokenType, "'").concat(e3.audience ? " for audience '".concat(e3.audience, "'") : "", "."), t3);
    }
  });
}
function Pa() {
  return __async(this, null, function* () {
    return a(Wi, this) || c(Wi, this, (() => __async(this, null, function* () {
      if (!a(Ki, this).clientSecret && !a(Ki, this).clientAssertionSigningKey && !a(Ki, this).useMtls) throw new ta();
      if (a(Ki, this).useMtls) return (e4, t2, n2, o2) => {
        n2.set("client_id", t2.client_id);
      };
      let e3 = a(Ki, this).clientAssertionSigningKey;
      return !e3 || e3 instanceof CryptoKey || (e3 = yield (function(e4, t2, n2) {
        return __async(this, null, function* () {
          if ("string" != typeof e4 || 0 !== e4.indexOf("-----BEGIN PRIVATE KEY-----")) throw new TypeError('"pkcs8" must be PKCS#8 formatted string');
          return ur(e4, t2, n2);
        });
      })(e3, a(Ki, this).clientAssertionSigningAlg || "RS256")), e3 ? (function(e4, t2) {
        return pn(e4, t2);
      })(e3) : br(a(Ki, this).clientSecret);
    }))().catch((e3) => {
      throw c(Wi, this, void 0), e3;
    })), a(Wi, this);
  });
}
function Aa(e3) {
  return __async(this, null, function* () {
    const t2 = (yield o(Zi, this, Sa).call(this)).configuration, n2 = Pr(), r2 = yield Er(n2), i2 = na(h(h({}, a(Ki, this).authorizationParams), null == e3 ? void 0 : e3.authorizationParams)), s2 = new URLSearchParams(h(h({ scope: ma }, i2), {}, { client_id: a(Ki, this).clientId, code_challenge: r2, code_challenge_method: "S256" }));
    return { authorizationUrl: null != e3 && e3.pushedAuthorizationRequests ? yield zr(t2, s2) : yield Jr(t2, s2), codeVerifier: n2 };
  });
}
var Ia = class _Ia extends _ {
  constructor(e3, t2) {
    super(e3, t2), Object.setPrototypeOf(this, _Ia.prototype);
  }
  static fromPayload(e3) {
    let t2 = e3.error, n2 = e3.error_description;
    return new _Ia(t2, n2);
  }
};
var Ra = class _Ra extends Ia {
  constructor(e3, t2) {
    super(e3, t2), Object.setPrototypeOf(this, _Ra.prototype);
  }
};
var xa = class _xa extends Ia {
  constructor(e3, t2) {
    super(e3, t2), Object.setPrototypeOf(this, _xa.prototype);
  }
};
var Ca = class _Ca extends Ia {
  constructor(e3, t2) {
    super(e3, t2), Object.setPrototypeOf(this, _Ca.prototype);
  }
};
var Oa = class _Oa extends Ia {
  constructor(e3, t2) {
    super(e3, t2), Object.setPrototypeOf(this, _Oa.prototype);
  }
};
var ja = class _ja extends Ia {
  constructor(e3, t2) {
    super(e3, t2), Object.setPrototypeOf(this, _ja.prototype);
  }
};
var Wa = class {
  constructor() {
    let e3 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 6e5;
    this.contexts = /* @__PURE__ */ new Map(), this.ttlMs = e3;
  }
  set(e3, t2) {
    this.cleanup(), this.contexts.set(e3, Object.assign(Object.assign({}, t2), { createdAt: Date.now() }));
  }
  get(e3) {
    const t2 = this.contexts.get(e3);
    if (t2) {
      if (!(Date.now() - t2.createdAt > this.ttlMs)) return t2;
      this.contexts.delete(e3);
    }
  }
  remove(e3) {
    this.contexts.delete(e3);
  }
  cleanup() {
    const e3 = Date.now();
    for (const n2 of this.contexts) {
      var t2 = p(n2, 2);
      const o2 = t2[0];
      e3 - t2[1].createdAt > this.ttlMs && this.contexts.delete(o2);
    }
  }
  get size() {
    return this.contexts.size;
  }
};
var Ka = class {
  constructor(e3, t2) {
    this.authJsMfaClient = e3, this.auth0Client = t2, this.contextManager = new Wa();
  }
  setMFAAuthDetails(e3, t2, n2, o2) {
    this.contextManager.set(e3, { scope: t2, audience: n2, mfaRequirements: o2 });
  }
  getAuthenticators(e3) {
    return __async(this, null, function* () {
      var t2, n2;
      const o2 = this.contextManager.get(e3);
      if (!(null === (t2 = null == o2 ? void 0 : o2.mfaRequirements) || void 0 === t2 ? void 0 : t2.challenge) || 0 === o2.mfaRequirements.challenge.length) throw new Ra("invalid_request", "challengeType is required and must contain at least one challenge type, please check mfa_required error payload");
      const r2 = o2.mfaRequirements.challenge.map((e4) => e4.type);
      try {
        return (yield this.authJsMfaClient.listAuthenticators({ mfaToken: e3 })).filter((e4) => !!e4.type && r2.includes(e4.type));
      } catch (e4) {
        if (e4 instanceof ra) throw new Ra(null === (n2 = e4.cause) || void 0 === n2 ? void 0 : n2.error, e4.message);
        throw e4;
      }
    });
  }
  enroll(e3) {
    return __async(this, null, function* () {
      var t2;
      const n2 = (function(e4) {
        const t3 = St[e4.factorType];
        return Object.assign(Object.assign(Object.assign({ mfaToken: e4.mfaToken, authenticatorTypes: t3.authenticatorTypes }, t3.oobChannels && { oobChannels: t3.oobChannels }), "phoneNumber" in e4 && { phoneNumber: e4.phoneNumber }), "email" in e4 && { email: e4.email });
      })(e3);
      try {
        return yield this.authJsMfaClient.enrollAuthenticator(n2);
      } catch (e4) {
        if (e4 instanceof ia) throw new xa(null === (t2 = e4.cause) || void 0 === t2 ? void 0 : t2.error, e4.message);
        throw e4;
      }
    });
  }
  challenge(e3) {
    return __async(this, null, function* () {
      var t2;
      try {
        const t3 = { challengeType: e3.challengeType, mfaToken: e3.mfaToken };
        return e3.authenticatorId && (t3.authenticatorId = e3.authenticatorId), yield this.authJsMfaClient.challengeAuthenticator(t3);
      } catch (e4) {
        if (e4 instanceof sa) throw new Ca(null === (t2 = e4.cause) || void 0 === t2 ? void 0 : t2.error, e4.message);
        throw e4;
      }
    });
  }
  getEnrollmentFactors(e3) {
    return __async(this, null, function* () {
      const t2 = this.contextManager.get(e3);
      if (!t2 || !t2.mfaRequirements) throw new ja("mfa_context_not_found", "MFA context not found for this MFA token. Please retry the original request to get a new MFA token.");
      return t2.mfaRequirements.enroll && 0 !== t2.mfaRequirements.enroll.length ? t2.mfaRequirements.enroll : [];
    });
  }
  verify(e3) {
    return __async(this, null, function* () {
      const t2 = this.contextManager.get(e3.mfaToken);
      if (!t2) throw new Oa("mfa_context_not_found", "MFA context not found for this MFA token. Please retry the original request to get a new MFA token.");
      const n2 = (function(e4) {
        return "otp" in e4 && e4.otp ? Tt : "oobCode" in e4 && e4.oobCode ? Et : "recoveryCode" in e4 && e4.recoveryCode ? Pt : void 0;
      })(e3);
      if (!n2) throw new Oa("invalid_request", "Unable to determine grant type. Provide one of: otp, oobCode, or recoveryCode.");
      const o2 = t2.scope, r2 = t2.audience;
      try {
        const t3 = yield this.auth0Client._requestTokenForMfa({ grant_type: n2, mfaToken: e3.mfaToken, scope: o2, audience: r2, otp: e3.otp, oob_code: e3.oobCode, binding_code: e3.bindingCode, recovery_code: e3.recoveryCode });
        return this.contextManager.remove(e3.mfaToken), t3;
      } catch (e4) {
        if (e4 instanceof R) this.setMFAAuthDetails(e4.mfa_token, o2, r2, e4.mfa_requirements);
        else if (e4 instanceof Oa) throw new Oa(e4.error, e4.error_description);
        throw e4;
      }
    });
  }
};
var La = class {
  constructor(e3) {
    let t2, n2;
    if (this.userCache = new Ue().enclosedCache, this.defaultOptions = { authorizationParams: { scope: "openid profile email" }, useRefreshTokensFallback: false, useFormData: true }, this.options = Object.assign(Object.assign(Object.assign({}, this.defaultOptions), e3), { authorizationParams: Object.assign(Object.assign({}, this.defaultOptions.authorizationParams), e3.authorizationParams) }), "undefined" != typeof window && (() => {
      if (!W()) throw new Error("For security reasons, `window.crypto` is required to run `auth0-spa-js`.");
      if (void 0 === W().subtle) throw new Error("\n      auth0-spa-js must run on a secure origin. See https://github.com/auth0/auth0-spa-js/blob/main/FAQ.md#why-do-i-get-auth0-spa-js-must-run-on-a-secure-origin for more information.\n    ");
    })(), this.lockManager = (ae || (ae = ie()), ae), e3.cache && e3.cacheLocation && console.warn("Both `cache` and `cacheLocation` options have been specified in the Auth0Client configuration; ignoring `cacheLocation` and using `cache`."), e3.cache) n2 = e3.cache;
    else {
      if (t2 = e3.cacheLocation || g, !pt(t2)) throw new Error('Invalid cache location "'.concat(t2, '"'));
      n2 = pt(t2)();
    }
    var o2;
    this.httpTimeoutMs = e3.httpTimeoutInSeconds ? 1e3 * e3.httpTimeoutInSeconds : w, this.cookieStorage = false === e3.legacySameSiteCookie ? qe : $e, this.orgHintCookieName = (o2 = this.options.clientId, "auth0.".concat(o2, ".organization_hint")), this.isAuthenticatedCookieName = ((e4) => "auth0.".concat(e4, ".is.authenticated"))(this.options.clientId), this.sessionCheckExpiryDays = e3.sessionCheckExpiryDays || 1;
    const r2 = e3.useCookiesForTransactions ? this.cookieStorage : et;
    var i2;
    this.scope = (function(e4, t3) {
      for (var n3 = arguments.length, o3 = new Array(n3 > 2 ? n3 - 2 : 0), r3 = 2; r3 < n3; r3++) o3[r3 - 2] = arguments[r3];
      if ("object" != typeof e4) return { [k]: Ce(t3, e4, ...o3) };
      let i3 = { [k]: Ce(t3, ...o3) };
      return Object.keys(e4).forEach((n4) => {
        const r4 = e4[n4];
        i3[n4] = Ce(t3, r4, ...o3);
      }), i3;
    })(this.options.authorizationParams.scope, "openid", this.options.useRefreshTokens ? "offline_access" : ""), this.transactionManager = new Ne(r2, this.options.clientId, this.options.cookieDomain), this.nowProvider = this.options.nowProvider || b, this.cacheManager = new De(n2, n2.allKeys ? void 0 : new lt(n2, this.options.clientId), this.nowProvider), this.dpop = this.options.useDpop ? new gt(this.options.clientId) : void 0, this.domainUrl = (i2 = this.options.domain, /^https?:\/\//.test(i2) ? i2 : "https://".concat(i2)), this.tokenIssuer = ((e4, t3) => e4 ? e4.startsWith("https://") ? e4 : "https://".concat(e4, "/") : "".concat(t3, "/"))(this.options.issuer, this.domainUrl);
    const a2 = "".concat(this.domainUrl, "/me/"), s2 = this.createFetcher(Object.assign(Object.assign({}, this.options.useDpop && { dpopNonceId: "__auth0_my_account_api__" }), { getAccessToken: () => this.getTokenSilently({ authorizationParams: { scope: "create:me:connected_accounts", audience: a2 }, detailedResponse: true }) }));
    this.myAccountApi = new kt(s2, a2), this.authJsClient = new ba({ domain: this.options.domain, clientId: this.options.clientId }), this.mfa = new Ka(this.authJsClient.mfa, this), "undefined" != typeof window && window.Worker && this.options.useRefreshTokens && t2 === g && (this.options.workerUrl ? this.worker = new Worker(this.options.workerUrl) : this.worker = new ct(), this.worker.postMessage({ type: "init", allowedBaseUrl: this.domainUrl }));
  }
  getConfiguration() {
    return Object.freeze({ domain: this.options.domain, clientId: this.options.clientId });
  }
  _url(e3) {
    const t2 = this.options.auth0Client || v, n2 = D(t2, true), o2 = encodeURIComponent(btoa(JSON.stringify(n2)));
    return "".concat(this.domainUrl).concat(e3, "&auth0Client=").concat(o2);
  }
  _authorizeUrl(e3) {
    return this._url("/authorize?".concat(N(e3)));
  }
  _verifyIdToken(e3, t2, n2) {
    return __async(this, null, function* () {
      const o2 = yield this.nowProvider();
      return Je({ iss: this.tokenIssuer, aud: this.options.clientId, id_token: e3, nonce: t2, organization: n2, leeway: this.options.leeway, max_age: (r2 = this.options.authorizationParams.max_age, "string" != typeof r2 ? r2 : parseInt(r2, 10) || void 0), now: o2 });
      var r2;
    });
  }
  _processOrgHint(e3) {
    e3 ? this.cookieStorage.save(this.orgHintCookieName, e3, { daysUntilExpire: this.sessionCheckExpiryDays, cookieDomain: this.options.cookieDomain }) : this.cookieStorage.remove(this.orgHintCookieName, { cookieDomain: this.options.cookieDomain });
  }
  _extractSessionTransferToken(e3) {
    return new URLSearchParams(window.location.search).get(e3) || void 0;
  }
  _clearSessionTransferTokenFromUrl(e3) {
    try {
      const t2 = new URL(window.location.href);
      t2.searchParams.has(e3) && (t2.searchParams.delete(e3), window.history.replaceState({}, "", t2.toString()));
    } catch (e4) {
    }
  }
  _applySessionTransferToken(e3) {
    const t2 = this.options.sessionTransferTokenQueryParamName;
    if (!t2 || e3.session_transfer_token) return e3;
    const n2 = this._extractSessionTransferToken(t2);
    return n2 ? (this._clearSessionTransferTokenFromUrl(t2), Object.assign(Object.assign({}, e3), { session_transfer_token: n2 })) : e3;
  }
  _prepareAuthorizeUrl(e3, t2, n2) {
    return __async(this, null, function* () {
      var o2;
      const r2 = L(K()), i2 = L(K()), a2 = K(), s2 = yield H(a2), c2 = J(s2), u2 = yield null === (o2 = this.dpop) || void 0 === o2 ? void 0 : o2.calculateThumbprint(), l2 = ((e4, t3, n3, o3, r3, i3, a3, s3, c3) => Object.assign(Object.assign(Object.assign({ client_id: e4.clientId }, e4.authorizationParams), n3), { scope: Oe(t3, n3.scope, n3.audience), response_type: "code", response_mode: s3 || "query", state: o3, nonce: r3, redirect_uri: a3 || e4.authorizationParams.redirect_uri, code_challenge: i3, code_challenge_method: "S256", dpop_jkt: c3 }))(this.options, this.scope, e3, r2, i2, c2, e3.redirect_uri || this.options.authorizationParams.redirect_uri || n2, null == t2 ? void 0 : t2.response_mode, u2), h2 = this._authorizeUrl(l2);
      return { nonce: i2, code_verifier: a2, scope: l2.scope, audience: l2.audience || k, redirect_uri: l2.redirect_uri, state: r2, url: h2 };
    });
  }
  loginWithPopup(e3, t2) {
    return __async(this, null, function* () {
      var n2;
      if (e3 = e3 || {}, !(t2 = t2 || {}).popup && (t2.popup = ((e4) => {
        const t3 = window.screenX + (window.innerWidth - 400) / 2, n3 = window.screenY + (window.innerHeight - 600) / 2;
        return window.open(e4, "auth0:authorize:popup", "left=".concat(t3, ",top=").concat(n3, ",width=").concat(400, ",height=").concat(600, ",resizable,scrollbars=yes,status=1"));
      })(""), !t2.popup)) throw new I();
      const o2 = this._applySessionTransferToken(e3.authorizationParams || {}), r2 = yield this._prepareAuthorizeUrl(o2, { response_mode: "web_message" }, window.location.origin);
      t2.popup.location.href = r2.url;
      const i2 = yield ((e4, t3) => new Promise((n3, o3) => {
        let r3;
        const i3 = setInterval(() => {
          e4.popup && e4.popup.closed && (clearInterval(i3), clearTimeout(a3), window.removeEventListener("message", r3, false), o3(new A(e4.popup)));
        }, 1e3), a3 = setTimeout(() => {
          clearInterval(i3), o3(new P(e4.popup)), window.removeEventListener("message", r3, false);
        }, 1e3 * (e4.timeoutInSeconds || 60));
        r3 = function(s2) {
          if (s2.origin === t3 && s2.data && "authorization_response" === s2.data.type) {
            if (clearTimeout(a3), clearInterval(i3), window.removeEventListener("message", r3, false), false !== e4.closePopup && e4.popup.close(), s2.data.response.error) return o3(_.fromPayload(s2.data.response));
            n3(s2.data.response);
          }
        }, window.addEventListener("message", r3);
      }))(Object.assign(Object.assign({}, t2), { timeoutInSeconds: t2.timeoutInSeconds || this.options.authorizeTimeoutInSeconds || 60 }), new URL(r2.url).origin);
      if (r2.state !== i2.state) throw new _("state_mismatch", "Invalid state");
      const a2 = (null === (n2 = e3.authorizationParams) || void 0 === n2 ? void 0 : n2.organization) || this.options.authorizationParams.organization;
      yield this._requestToken({ audience: r2.audience, scope: r2.scope, code_verifier: r2.code_verifier, grant_type: "authorization_code", code: i2.code, redirect_uri: r2.redirect_uri }, { nonceIn: r2.nonce, organization: a2 });
    });
  }
  getUser() {
    return __async(this, null, function* () {
      var e3;
      const t2 = yield this._getIdTokenFromCache();
      return null === (e3 = null == t2 ? void 0 : t2.decodedToken) || void 0 === e3 ? void 0 : e3.user;
    });
  }
  getIdTokenClaims() {
    return __async(this, null, function* () {
      var e3;
      const t2 = yield this._getIdTokenFromCache();
      return null === (e3 = null == t2 ? void 0 : t2.decodedToken) || void 0 === e3 ? void 0 : e3.claims;
    });
  }
  loginWithRedirect() {
    return __async(this, arguments, function* () {
      var t2;
      const n2 = ft(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}), o2 = n2.openUrl, r2 = n2.fragment, i2 = n2.appState, a2 = e(n2, ["openUrl", "fragment", "appState"]), s2 = (null === (t2 = a2.authorizationParams) || void 0 === t2 ? void 0 : t2.organization) || this.options.authorizationParams.organization, c2 = this._applySessionTransferToken(a2.authorizationParams || {}), u2 = yield this._prepareAuthorizeUrl(c2), l2 = u2.url, h2 = e(u2, ["url"]);
      this.transactionManager.create(Object.assign(Object.assign(Object.assign({}, h2), { appState: i2, response_type: tt.Code }), s2 && { organization: s2 }));
      const d2 = r2 ? "".concat(l2, "#").concat(r2) : l2;
      o2 ? yield o2(d2) : window.location.assign(d2);
    });
  }
  handleRedirectCallback() {
    return __async(this, arguments, function* () {
      const e3 = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.href).split("?").slice(1);
      if (0 === e3.length) throw new Error("There are no query params available for parsing.");
      const t2 = this.transactionManager.get();
      if (!t2) throw new _("missing_transaction", "Invalid state");
      this.transactionManager.remove();
      const n2 = ((e4) => {
        e4.indexOf("#") > -1 && (e4 = e4.substring(0, e4.indexOf("#")));
        const t3 = new URLSearchParams(e4);
        return { state: t3.get("state"), code: t3.get("code") || void 0, connect_code: t3.get("connect_code") || void 0, error: t3.get("error") || void 0, error_description: t3.get("error_description") || void 0 };
      })(e3.join(""));
      return t2.response_type === tt.ConnectCode ? this._handleConnectAccountRedirectCallback(n2, t2) : this._handleLoginRedirectCallback(n2, t2);
    });
  }
  _handleLoginRedirectCallback(e3, t2) {
    return __async(this, null, function* () {
      const n2 = e3.code, o2 = e3.state, r2 = e3.error, i2 = e3.error_description;
      if (r2) throw new S(r2, i2 || r2, o2, t2.appState);
      if (!t2.code_verifier || t2.state && t2.state !== o2) throw new _("state_mismatch", "Invalid state");
      const a2 = t2.organization, s2 = t2.nonce, c2 = t2.redirect_uri;
      return yield this._requestToken(Object.assign({ audience: t2.audience, scope: t2.scope, code_verifier: t2.code_verifier, grant_type: "authorization_code", code: n2 }, c2 ? { redirect_uri: c2 } : {}), { nonceIn: s2, organization: a2 }), { appState: t2.appState, response_type: tt.Code };
    });
  }
  _handleConnectAccountRedirectCallback(e3, t2) {
    return __async(this, null, function* () {
      const n2 = e3.connect_code, o2 = e3.state, r2 = e3.error, i2 = e3.error_description;
      if (r2) throw new T(r2, i2 || r2, t2.connection, o2, t2.appState);
      if (!n2) throw new _("missing_connect_code", "Missing connect code");
      if (!(t2.code_verifier && t2.state && t2.auth_session && t2.redirect_uri && t2.state === o2)) throw new _("state_mismatch", "Invalid state");
      const a2 = yield this.myAccountApi.completeAccount({ auth_session: t2.auth_session, connect_code: n2, redirect_uri: t2.redirect_uri, code_verifier: t2.code_verifier });
      return Object.assign(Object.assign({}, a2), { appState: t2.appState, response_type: tt.ConnectCode });
    });
  }
  checkSession(e3) {
    return __async(this, null, function* () {
      if (!this.cookieStorage.get(this.isAuthenticatedCookieName)) {
        if (!this.cookieStorage.get(ht)) return;
        this.cookieStorage.save(this.isAuthenticatedCookieName, true, { daysUntilExpire: this.sessionCheckExpiryDays, cookieDomain: this.options.cookieDomain }), this.cookieStorage.remove(ht);
      }
      try {
        yield this.getTokenSilently(e3);
      } catch (e4) {
      }
    });
  }
  getTokenSilently() {
    return __async(this, arguments, function* () {
      let e3 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      var t2, n2;
      const o2 = Object.assign(Object.assign({ cacheMode: "on" }, e3), { authorizationParams: Object.assign(Object.assign(Object.assign({}, this.options.authorizationParams), e3.authorizationParams), { scope: Oe(this.scope, null === (t2 = e3.authorizationParams) || void 0 === t2 ? void 0 : t2.scope, (null === (n2 = e3.authorizationParams) || void 0 === n2 ? void 0 : n2.audience) || this.options.authorizationParams.audience) }) }), r2 = yield ((e4, t3) => {
        let n3 = ut[t3];
        return n3 || (n3 = e4().finally(() => {
          delete ut[t3], n3 = null;
        }), ut[t3] = n3), n3;
      })(() => this._getTokenSilently(o2), "".concat(this.options.clientId, "::").concat(o2.authorizationParams.audience, "::").concat(o2.authorizationParams.scope));
      return e3.detailedResponse ? r2 : null == r2 ? void 0 : r2.access_token;
    });
  }
  _getTokenSilently(t2) {
    return __async(this, null, function* () {
      const n2 = t2.cacheMode, o2 = e(t2, ["cacheMode"]);
      if ("off" !== n2) {
        const e3 = yield this._getEntryFromCache({ scope: o2.authorizationParams.scope, audience: o2.authorizationParams.audience || k, clientId: this.options.clientId, cacheMode: n2 });
        if (e3) return e3;
      }
      if ("cache-only" === n2) return;
      const r2 = (i2 = this.options.clientId, a2 = o2.authorizationParams.audience || "default", "".concat("auth0.lock.getTokenSilently", ".").concat(i2, ".").concat(a2));
      var i2, a2;
      try {
        return yield this.lockManager.runWithLock(r2, 5e3, () => __async(this, null, function* () {
          if ("off" !== n2) {
            const e4 = yield this._getEntryFromCache({ scope: o2.authorizationParams.scope, audience: o2.authorizationParams.audience || k, clientId: this.options.clientId });
            if (e4) return e4;
          }
          const e3 = this.options.useRefreshTokens ? yield this._getTokenUsingRefreshToken(o2) : yield this._getTokenFromIFrame(o2), t3 = e3.id_token, r3 = e3.token_type, i3 = e3.access_token, a3 = e3.oauthTokenScope, s2 = e3.expires_in;
          return Object.assign(Object.assign({ id_token: t3, token_type: r3, access_token: i3 }, a3 ? { scope: a3 } : null), { expires_in: s2 });
        }));
      } catch (e3) {
        if (this._isInteractiveError(e3) && "popup" === this.options.interactiveErrorHandler) return yield this._handleInteractiveErrorWithPopup(o2);
        throw e3;
      }
    });
  }
  _isInteractiveError(e3) {
    return e3 instanceof R || e3 instanceof _ && this._isIframeMfaError(e3);
  }
  _isIframeMfaError(e3) {
    return "login_required" === e3.error && "Multifactor authentication required" === e3.error_description;
  }
  _handleInteractiveErrorWithPopup(e3) {
    return __async(this, null, function* () {
      try {
        yield this.loginWithPopup({ authorizationParams: e3.authorizationParams });
        const t2 = yield this._getEntryFromCache({ scope: e3.authorizationParams.scope, audience: e3.authorizationParams.audience || k, clientId: this.options.clientId });
        if (!t2) throw new _("interactive_handler_cache_miss", "Token not found in cache after interactive authentication");
        return t2;
      } catch (e4) {
        throw e4;
      }
    });
  }
  getTokenWithPopup() {
    return __async(this, arguments, function* () {
      let e3 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, t2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      var n2, o2;
      const r2 = Object.assign(Object.assign({}, e3), { authorizationParams: Object.assign(Object.assign(Object.assign({}, this.options.authorizationParams), e3.authorizationParams), { scope: Oe(this.scope, null === (n2 = e3.authorizationParams) || void 0 === n2 ? void 0 : n2.scope, (null === (o2 = e3.authorizationParams) || void 0 === o2 ? void 0 : o2.audience) || this.options.authorizationParams.audience) }) });
      t2 = Object.assign(Object.assign({}, y), t2), yield this.loginWithPopup(r2, t2);
      return (yield this.cacheManager.get(new Ke({ scope: r2.authorizationParams.scope, audience: r2.authorizationParams.audience || k, clientId: this.options.clientId }), void 0, this.options.useMrrt)).access_token;
    });
  }
  isAuthenticated() {
    return __async(this, null, function* () {
      return !!(yield this.getUser());
    });
  }
  _buildLogoutUrl(t2) {
    null !== t2.clientId ? t2.clientId = t2.clientId || this.options.clientId : delete t2.clientId;
    const n2 = t2.logoutParams || {}, o2 = n2.federated, r2 = e(n2, ["federated"]), i2 = o2 ? "&federated" : "";
    return this._url("/v2/logout?".concat(N(Object.assign({ clientId: t2.clientId }, r2)))) + i2;
  }
  revokeRefreshToken() {
    return __async(this, arguments, function* () {
      let e3 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (!this.options.useRefreshTokens) return;
      const t2 = e3.audience || this.options.authorizationParams.audience || k, n2 = yield this.cacheManager.getRefreshTokensByAudience(t2, this.options.clientId);
      yield (function(e4, t3) {
        return __async(this, null, function* () {
          let n3 = e4.baseUrl, o2 = e4.timeout, r2 = e4.auth0Client, i2 = e4.useFormData, a2 = e4.refreshTokens, s2 = e4.audience, c2 = e4.client_id, u2 = e4.onRefreshTokenRevoked;
          const l2 = o2 || w, h2 = "refresh_token", d2 = "".concat(n3, "/oauth/revoke"), p2 = { "Content-Type": i2 ? "application/x-www-form-urlencoded" : "application/json", "Auth0-Client": btoa(JSON.stringify(D(r2 || v))) };
          if (t3) {
            const e5 = { client_id: c2, token_type_hint: h2 }, n4 = i2 ? N(e5) : JSON.stringify(e5);
            try {
              return yield Pe({ type: "revoke", timeout: l2, fetchUrl: d2, fetchOptions: { method: "POST", body: n4, headers: p2 }, useFormData: i2, auth: { audience: null != s2 ? s2 : k } }, t3);
            } catch (e6) {
              throw new _("revoke_error", e6.message);
            }
          }
          for (const e5 of a2) {
            const t4 = { client_id: c2, token_type_hint: h2, token: e5 }, n4 = i2 ? N(t4) : JSON.stringify(t4), o3 = yield Ae(d2, { method: "POST", body: n4, headers: p2 }, l2);
            if (!o3.ok) {
              let e6, t5;
              try {
                var f2 = JSON.parse(yield o3.text());
                e6 = f2.error, t5 = f2.error_description;
              } catch (e7) {
              }
              throw new _(e6 || "revoke_error", t5 || "HTTP error ".concat(o3.status));
            }
            yield null == u2 ? void 0 : u2(e5);
          }
        });
      })({ baseUrl: this.domainUrl, timeout: this.httpTimeoutMs, auth0Client: this.options.auth0Client, useFormData: this.options.useFormData, client_id: this.options.clientId, refreshTokens: n2, audience: t2, onRefreshTokenRevoked: (e4) => this.cacheManager.stripRefreshToken(e4) }, this.worker);
    });
  }
  logout() {
    return __async(this, arguments, function* () {
      let t2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      var n2;
      const o2 = ft(t2), r2 = o2.openUrl, i2 = e(o2, ["openUrl"]);
      null === t2.clientId ? yield this.cacheManager.clear() : yield this.cacheManager.clear(t2.clientId || this.options.clientId), this.cookieStorage.remove(this.orgHintCookieName, { cookieDomain: this.options.cookieDomain }), this.cookieStorage.remove(this.isAuthenticatedCookieName, { cookieDomain: this.options.cookieDomain }), this.userCache.remove(We);
      try {
        yield null === (n2 = this.dpop) || void 0 === n2 ? void 0 : n2.clear();
      } catch (e3) {
      }
      if (this.worker) try {
        yield Pe({ type: "clear" }, this.worker);
      } catch (e3) {
      }
      const a2 = this._buildLogoutUrl(i2);
      r2 ? yield r2(a2) : false !== r2 && window.location.assign(a2);
    });
  }
  _getTokenFromIFrame(e3) {
    return __async(this, null, function* () {
      const t2 = (n2 = this.options.clientId, "".concat("auth0.lock.getTokenFromIFrame", ".").concat(n2));
      var n2;
      try {
        return yield this.lockManager.runWithLock(t2, 5e3, () => __async(this, null, function* () {
          const t3 = Object.assign(Object.assign({}, e3.authorizationParams), { prompt: "none" }), n3 = this.cookieStorage.get(this.orgHintCookieName);
          n3 && !t3.organization && (t3.organization = n3);
          const o2 = yield this._prepareAuthorizeUrl(t3, { response_mode: "web_message" }, window.location.origin), r2 = o2.url, i2 = o2.state, a2 = o2.nonce, s2 = o2.code_verifier, c2 = o2.redirect_uri, u2 = o2.scope, l2 = o2.audience;
          if (window.crossOriginIsolated) throw new _("login_required", "The application is running in a Cross-Origin Isolated context, silently retrieving a token without refresh token is not possible.");
          const h2 = e3.timeoutInSeconds || this.options.authorizeTimeoutInSeconds;
          let d2;
          try {
            d2 = new URL(this.domainUrl).origin;
          } catch (e4) {
            d2 = this.domainUrl;
          }
          const p2 = yield (function(e4, t4) {
            let n4 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 60;
            return new Promise((o3, r3) => {
              const i3 = window.document.createElement("iframe");
              i3.setAttribute("width", "0"), i3.setAttribute("height", "0"), i3.style.display = "none";
              const a3 = () => {
                window.document.body.contains(i3) && (window.document.body.removeChild(i3), window.removeEventListener("message", s3, false));
              };
              let s3;
              const c3 = setTimeout(() => {
                r3(new E()), a3();
              }, 1e3 * n4);
              s3 = function(e5) {
                if (e5.origin != t4) return;
                if (!e5.data || "authorization_response" !== e5.data.type) return;
                const n5 = e5.source;
                n5 && n5.close(), e5.data.response.error ? r3(_.fromPayload(e5.data.response)) : o3(e5.data.response), clearTimeout(c3), window.removeEventListener("message", s3, false), setTimeout(a3, 2e3);
              }, window.addEventListener("message", s3, false), window.document.body.appendChild(i3), i3.setAttribute("src", e4);
            });
          })(r2, d2, h2);
          if (i2 !== p2.state) throw new _("state_mismatch", "Invalid state");
          const f2 = yield this._requestToken(Object.assign(Object.assign({}, e3.authorizationParams), { code_verifier: s2, code: p2.code, grant_type: "authorization_code", redirect_uri: c2, timeout: e3.authorizationParams.timeout || this.httpTimeoutMs }), { nonceIn: a2, organization: t3.organization });
          return Object.assign(Object.assign({}, f2), { scope: u2, oauthTokenScope: f2.scope, audience: l2 });
        }));
      } catch (e4) {
        if ("login_required" === e4.error) {
          e4 instanceof _ && this._isIframeMfaError(e4) && "popup" === this.options.interactiveErrorHandler || this.logout({ openUrl: false });
        }
        throw e4;
      }
    });
  }
  _getTokenUsingRefreshToken(e3) {
    return __async(this, null, function* () {
      var t2, n2;
      const o2 = yield this.cacheManager.get(new Ke({ scope: e3.authorizationParams.scope, audience: e3.authorizationParams.audience || k, clientId: this.options.clientId }), void 0, this.options.useMrrt);
      if (!(o2 && o2.refresh_token || this.worker)) {
        if (this.options.useRefreshTokensFallback) return yield this._getTokenFromIFrame(e3);
        throw new x(e3.authorizationParams.audience || k, e3.authorizationParams.scope);
      }
      const r2 = e3.authorizationParams.redirect_uri || this.options.authorizationParams.redirect_uri || window.location.origin, i2 = "number" == typeof e3.timeoutInSeconds ? 1e3 * e3.timeoutInSeconds : null, a2 = ((e4, t3, n3, o3) => {
        var r3;
        if (e4 && n3 && o3) {
          if (t3.audience !== n3) return t3.scope;
          const e5 = o3.split(" "), i3 = (null === (r3 = t3.scope) || void 0 === r3 ? void 0 : r3.split(" ")) || [], a3 = i3.every((t4) => e5.includes(t4));
          return e5.length >= i3.length && a3 ? o3 : t3.scope;
        }
        return t3.scope;
      })(this.options.useMrrt, e3.authorizationParams, null == o2 ? void 0 : o2.audience, null == o2 ? void 0 : o2.scope);
      try {
        const t3 = yield this._requestToken(Object.assign(Object.assign(Object.assign({}, e3.authorizationParams), { grant_type: "refresh_token", refresh_token: o2 && o2.refresh_token, redirect_uri: r2 }), i2 && { timeout: i2 }), { scopesToRequest: a2 });
        if (t3.refresh_token && (null == o2 ? void 0 : o2.refresh_token) && (yield this.cacheManager.updateEntry(o2.refresh_token, t3.refresh_token)), this.options.useMrrt) {
          if (s2 = null == o2 ? void 0 : o2.audience, c2 = null == o2 ? void 0 : o2.scope, u2 = e3.authorizationParams.audience, l2 = e3.authorizationParams.scope, s2 !== u2 || !mt(l2, c2)) {
            if (!mt(a2, t3.scope)) {
              if (this.options.useRefreshTokensFallback) return yield this._getTokenFromIFrame(e3);
              yield this.cacheManager.remove(this.options.clientId, e3.authorizationParams.audience, e3.authorizationParams.scope);
              const n3 = ((e4, t4) => {
                const n4 = (null == e4 ? void 0 : e4.split(" ")) || [], o3 = (null == t4 ? void 0 : t4.split(" ")) || [];
                return n4.filter((e5) => -1 == o3.indexOf(e5)).join(",");
              })(a2, t3.scope);
              throw new C(e3.authorizationParams.audience || "default", n3);
            }
          }
        }
        return Object.assign(Object.assign({}, t3), { scope: e3.authorizationParams.scope, oauthTokenScope: t3.scope, audience: e3.authorizationParams.audience || k });
      } catch (o3) {
        if (o3.message) {
          if (o3.message.includes("user is blocked")) throw yield this.logout({ openUrl: false }), o3;
          if ((o3.message.includes("Missing Refresh Token") || o3.message.includes("invalid refresh token")) && this.options.useRefreshTokensFallback) return yield this._getTokenFromIFrame(e3);
        }
        throw o3 instanceof R && this.mfa.setMFAAuthDetails(o3.mfa_token, null === (t2 = e3.authorizationParams) || void 0 === t2 ? void 0 : t2.scope, null === (n2 = e3.authorizationParams) || void 0 === n2 ? void 0 : n2.audience, o3.mfa_requirements), o3;
      }
      var s2, c2, u2, l2;
    });
  }
  _saveEntryInCache(t2) {
    return __async(this, null, function* () {
      const n2 = t2.id_token, o2 = t2.decodedToken, r2 = e(t2, ["id_token", "decodedToken"]);
      this.userCache.set(We, { id_token: n2, decodedToken: o2 }), yield this.cacheManager.setIdToken(this.options.clientId, t2.id_token, t2.decodedToken), yield this.cacheManager.set(r2);
    });
  }
  _getIdTokenFromCache() {
    return __async(this, null, function* () {
      const e3 = this.options.authorizationParams.audience || k, t2 = this.scope[e3], n2 = yield this.cacheManager.getIdToken(new Ke({ clientId: this.options.clientId, audience: e3, scope: t2 })), o2 = this.userCache.get(We);
      return n2 && n2.id_token === (null == o2 ? void 0 : o2.id_token) ? o2 : (this.userCache.set(We, n2), n2);
    });
  }
  _getEntryFromCache(e3) {
    return __async(this, null, function* () {
      let t2 = e3.scope, n2 = e3.audience, o2 = e3.clientId, r2 = e3.cacheMode;
      const i2 = yield this.cacheManager.get(new Ke({ scope: t2, audience: n2, clientId: o2 }), 60, this.options.useMrrt, r2);
      if (i2 && i2.access_token) {
        const e4 = i2.token_type, t3 = i2.access_token, n3 = i2.oauthTokenScope, o3 = i2.expires_in, r3 = yield this._getIdTokenFromCache();
        return r3 && Object.assign(Object.assign({ id_token: r3.id_token, token_type: e4 || "Bearer", access_token: t3 }, n3 ? { scope: n3 } : null), { expires_in: o3 });
      }
    });
  }
  _requestToken(e3, t2) {
    return __async(this, null, function* () {
      var n2, o2;
      const r2 = t2 || {}, i2 = r2.nonceIn, a2 = r2.organization, s2 = r2.scopesToRequest, c2 = yield xe(Object.assign(Object.assign({ baseUrl: this.domainUrl, client_id: this.options.clientId, auth0Client: this.options.auth0Client, useFormData: this.options.useFormData, timeout: this.httpTimeoutMs, useMrrt: this.options.useMrrt, dpop: this.dpop }, e3), { scope: s2 || e3.scope }), this.worker), u2 = yield this._verifyIdToken(c2.id_token, i2, a2);
      if ("authorization_code" === e3.grant_type) {
        const e4 = yield this._getIdTokenFromCache();
        (null === (o2 = null === (n2 = null == e4 ? void 0 : e4.decodedToken) || void 0 === n2 ? void 0 : n2.claims) || void 0 === o2 ? void 0 : o2.sub) && e4.decodedToken.claims.sub !== u2.claims.sub && (yield this.cacheManager.clear(this.options.clientId), this.userCache.remove(We));
      }
      return yield this._saveEntryInCache(Object.assign(Object.assign(Object.assign(Object.assign({}, c2), { decodedToken: u2, scope: e3.scope, audience: e3.audience || k }), c2.scope ? { oauthTokenScope: c2.scope } : null), { client_id: this.options.clientId })), this.cookieStorage.save(this.isAuthenticatedCookieName, true, { daysUntilExpire: this.sessionCheckExpiryDays, cookieDomain: this.options.cookieDomain }), this._processOrgHint(a2 || u2.claims.org_id), Object.assign(Object.assign({}, c2), { decodedToken: u2 });
    });
  }
  _buildTokenExchangeParams(e3) {
    return Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, e3), { grant_type: "urn:ietf:params:oauth:grant-type:token-exchange", subject_token: e3.subject_token, subject_token_type: e3.subject_token_type }), e3.actor_token && { actor_token: e3.actor_token }), e3.actor_token_type && { actor_token_type: e3.actor_token_type }), { scope: Oe(this.scope, e3.scope, e3.audience || this.options.authorizationParams.audience), audience: e3.audience || this.options.authorizationParams.audience, organization: e3.organization || this.options.authorizationParams.organization });
  }
  loginWithCustomTokenExchange(e3) {
    return __async(this, null, function* () {
      return this._requestToken(this._buildTokenExchangeParams(e3));
    });
  }
  customTokenExchange(e3) {
    return __async(this, null, function* () {
      const t2 = yield xe(Object.assign(Object.assign({}, this._buildTokenExchangeParams(e3)), { baseUrl: this.domainUrl, client_id: this.options.clientId, auth0Client: this.options.auth0Client, useFormData: this.options.useFormData, timeout: this.httpTimeoutMs, dpop: this.dpop }), this.worker, true);
      return t2.id_token && (yield this._verifyIdToken(t2.id_token, void 0, e3.organization)), t2;
    });
  }
  exchangeToken(e3) {
    return __async(this, null, function* () {
      return this.loginWithCustomTokenExchange(e3);
    });
  }
  _assertDpop(e3) {
    if (!e3) throw new Error("`useDpop` option must be enabled before using DPoP.");
  }
  getDpopNonce(e3) {
    return this._assertDpop(this.dpop), this.dpop.getNonce(e3);
  }
  setDpopNonce(e3, t2) {
    return this._assertDpop(this.dpop), this.dpop.setNonce(e3, t2);
  }
  generateDpopProof(e3) {
    return this._assertDpop(this.dpop), this.dpop.generateProof(e3);
  }
  createFetcher() {
    let e3 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
    return new bt(e3, { isDpopEnabled: () => !!this.options.useDpop, getAccessToken: (e4) => {
      var t2;
      return this.getTokenSilently({ authorizationParams: { scope: null === (t2 = null == e4 ? void 0 : e4.scope) || void 0 === t2 ? void 0 : t2.join(" "), audience: null == e4 ? void 0 : e4.audience }, detailedResponse: true });
    }, getDpopNonce: () => this.getDpopNonce(e3.dpopNonceId), setDpopNonce: (t2) => this.setDpopNonce(t2, e3.dpopNonceId), generateDpopProof: (e4) => this.generateDpopProof(e4) });
  }
  connectAccountWithRedirect(e3) {
    return __async(this, null, function* () {
      const t2 = e3.openUrl, n2 = e3.appState, o2 = e3.connection, r2 = e3.scopes, i2 = e3.authorization_params, a2 = e3.redirectUri, s2 = void 0 === a2 ? this.options.authorizationParams.redirect_uri || window.location.origin : a2;
      if (!o2) throw new Error("connection is required");
      const c2 = L(K()), u2 = K(), l2 = yield H(u2), h2 = J(l2), d2 = yield this.myAccountApi.connectAccount({ connection: o2, scopes: r2, redirect_uri: s2, state: c2, code_challenge: h2, code_challenge_method: "S256", authorization_params: i2 }), p2 = d2.connect_uri, f2 = d2.connect_params, m2 = d2.auth_session;
      this.transactionManager.create({ state: c2, code_verifier: u2, auth_session: m2, redirect_uri: s2, appState: n2, connection: o2, response_type: tt.ConnectCode });
      const y2 = new URL(p2);
      y2.searchParams.set("ticket", f2.ticket), t2 ? yield t2(y2.toString()) : window.location.assign(y2);
    });
  }
  _requestTokenForMfa(t2, n2) {
    return __async(this, null, function* () {
      const o2 = t2.mfaToken, r2 = e(t2, ["mfaToken"]);
      return this._requestToken(Object.assign(Object.assign({}, r2), { mfa_token: o2 }), n2);
    });
  }
};

// ../../node_modules/@auth0/auth0-angular/fesm2022/auth0-auth0-angular.mjs
var useragent = {
  name: "@auth0/auth0-angular",
  version: "2.4.0"
};
var Auth0ClientFactory = class {
  static createClient(configFactory) {
    const config = configFactory.get();
    if (!config) {
      throw new Error("Configuration must be specified either through AuthModule.forRoot or through AuthClientConfig.set");
    }
    return new La(__spreadProps(__spreadValues({}, config), {
      auth0Client: {
        name: useragent.name,
        version: useragent.version,
        env: {
          "angular/core": VERSION.full
        }
      }
    }));
  }
};
var Auth0ClientService = new InjectionToken("auth0.client");
function isHttpInterceptorRouteConfig(def) {
  return typeof def !== "string";
}
var AuthConfigService = new InjectionToken("auth0-angular.config");
var AuthClientConfig = class _AuthClientConfig {
  constructor(config) {
    if (config) {
      this.set(config);
    }
  }
  /**
   * Sets configuration to be read by other consumers of the service (see usage notes)
   *
   * @param config The configuration to set
   */
  set(config) {
    this.config = config;
  }
  /**
   * Gets the config that has been set by other consumers of the service
   */
  get() {
    return this.config;
  }
  static {
    this.ɵfac = function AuthClientConfig_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AuthClientConfig)(ɵɵinject(AuthConfigService, 8));
    };
  }
  static {
    this.ɵprov = ɵɵdefineInjectable({
      token: _AuthClientConfig,
      factory: _AuthClientConfig.ɵfac,
      providedIn: "root"
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AuthClientConfig, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [AuthConfigService]
    }]
  }], null);
})();
var AbstractNavigator = class _AbstractNavigator {
  constructor(location2, injector) {
    this.location = location2;
    try {
      this.router = injector.get(Router);
    } catch (e3) {
    }
  }
  /**
   * Navigates to the specified url. The router will be used if one is available, otherwise it falls back
   * to `window.history.replaceState`.
   *
   * @param url The url to navigate to
   */
  navigateByUrl(url) {
    if (this.router) {
      this.router.navigateByUrl(url);
      return;
    }
    this.location.replaceState(url);
  }
  static {
    this.ɵfac = function AbstractNavigator_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AbstractNavigator)(ɵɵinject(Location), ɵɵinject(Injector));
    };
  }
  static {
    this.ɵprov = ɵɵdefineInjectable({
      token: _AbstractNavigator,
      factory: _AbstractNavigator.ɵfac,
      providedIn: "root"
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AbstractNavigator, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Location
  }, {
    type: Injector
  }], null);
})();
var AuthState = class _AuthState {
  constructor(auth0Client) {
    this.auth0Client = auth0Client;
    this.isLoadingSubject$ = new BehaviorSubject(true);
    this.refresh$ = new Subject();
    this.accessToken$ = new ReplaySubject(1);
    this.errorSubject$ = new ReplaySubject(1);
    this.isLoading$ = this.isLoadingSubject$.asObservable();
    this.accessTokenTrigger$ = this.accessToken$.pipe(scan((acc, current) => ({
      previous: acc.current,
      current
    }), {
      current: null,
      previous: null
    }), filter(({
      previous,
      current
    }) => previous !== current));
    this.isAuthenticatedTrigger$ = this.isLoading$.pipe(filter((loading) => !loading), distinctUntilChanged(), switchMap(() => (
      // To track the value of isAuthenticated over time, we need to merge:
      //  - the current value
      //  - the value whenever the access token changes. (this should always be true of there is an access token
      //    but it is safer to pass this through this.auth0Client.isAuthenticated() nevertheless)
      //  - the value whenever refreshState$ emits
      merge(defer(() => this.auth0Client.isAuthenticated()), this.accessTokenTrigger$.pipe(mergeMap(() => this.auth0Client.isAuthenticated())), this.refresh$.pipe(mergeMap(() => this.auth0Client.isAuthenticated())))
    )));
    this.isAuthenticated$ = this.isAuthenticatedTrigger$.pipe(distinctUntilChanged(), shareReplay(1));
    this.user$ = this.isAuthenticatedTrigger$.pipe(concatMap((authenticated) => authenticated ? this.auth0Client.getUser() : of(null)), distinctUntilChanged());
    this.idTokenClaims$ = this.isAuthenticatedTrigger$.pipe(concatMap((authenticated) => authenticated ? this.auth0Client.getIdTokenClaims() : of(null)));
    this.error$ = this.errorSubject$.asObservable();
  }
  /**
   * Update the isLoading state using the provided value
   *
   * @param isLoading The new value for isLoading
   */
  setIsLoading(isLoading) {
    this.isLoadingSubject$.next(isLoading);
  }
  /**
   * Refresh the state to ensure the `isAuthenticated`, `user$` and `idTokenClaims$`
   * reflect the most up-to-date values from  Auth0Client.
   */
  refresh() {
    this.refresh$.next();
  }
  /**
   * Update the access token, doing so will also refresh the state.
   *
   * @param accessToken The new Access Token
   */
  setAccessToken(accessToken) {
    this.accessToken$.next(accessToken);
  }
  /**
   * Emits the error in the `error$` observable.
   *
   * @param error The new error
   */
  setError(error) {
    this.errorSubject$.next(error);
  }
  static {
    this.ɵfac = function AuthState_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AuthState)(ɵɵinject(Auth0ClientService));
    };
  }
  static {
    this.ɵprov = ɵɵdefineInjectable({
      token: _AuthState,
      factory: _AuthState.ɵfac,
      providedIn: "root"
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AuthState, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: La,
    decorators: [{
      type: Inject,
      args: [Auth0ClientService]
    }]
  }], null);
})();
var AuthService = class _AuthService {
  constructor(auth0Client, configFactory, navigator2, authState) {
    this.auth0Client = auth0Client;
    this.configFactory = configFactory;
    this.navigator = navigator2;
    this.authState = authState;
    this.appStateSubject$ = new ReplaySubject(1);
    this.ngUnsubscribe$ = new Subject();
    this.isLoading$ = this.authState.isLoading$;
    this.isAuthenticated$ = this.authState.isAuthenticated$;
    this.user$ = this.authState.user$;
    this.idTokenClaims$ = this.authState.idTokenClaims$;
    this.error$ = this.authState.error$;
    this.appState$ = this.appStateSubject$.asObservable();
    this.mfa = {
      getAuthenticators: (mfaToken) => from(this.auth0Client.mfa.getAuthenticators(mfaToken)),
      enroll: (params) => from(this.auth0Client.mfa.enroll(params)),
      challenge: (params) => from(this.auth0Client.mfa.challenge(params)),
      getEnrollmentFactors: (mfaToken) => from(this.auth0Client.mfa.getEnrollmentFactors(mfaToken)),
      verify: (params) => from(this.auth0Client.mfa.verify(params))
    };
    const checkSessionOrCallback$ = (isCallback) => iif(() => isCallback, this.handleRedirectCallback(), defer(() => this.auth0Client.checkSession()));
    this.shouldHandleCallback().pipe(switchMap((isCallback) => checkSessionOrCallback$(isCallback).pipe(catchError((error) => {
      const config = this.configFactory.get();
      this.navigator.navigateByUrl(config.errorPath || "/");
      this.authState.setError(error);
      return of(void 0);
    }))), tap(() => {
      this.authState.setIsLoading(false);
    }), takeUntil(this.ngUnsubscribe$)).subscribe();
  }
  /**
   * Called when the service is destroyed
   */
  ngOnDestroy() {
    this.ngUnsubscribe$.next();
    this.ngUnsubscribe$.complete();
  }
  /**
   * ```js
   * loginWithRedirect(options);
   * ```
   *
   * Performs a redirect to `/authorize` using the parameters
   * provided as arguments. Random and secure `state` and `nonce`
   * parameters will be auto-generated.
   *
   * @param options The login options
   */
  loginWithRedirect(options) {
    return from(this.auth0Client.loginWithRedirect(options));
  }
  /**
   * ```js
   * connectAccountWithRedirect({
   *   connection: 'google-oauth2',
   *   scopes: ['openid', 'profile', 'email', 'https://www.googleapis.com/auth/drive.readonly'],
   *   authorization_params: {
   *     // additional authorization params to forward to the authorization server
   *   }
   * });
   * ```
   *
   * Redirects to the `/connect` URL using the parameters
   * provided as arguments. This then redirects to the connection's login page
   * where the user can authenticate and authorize the account to be connected.
   *
   * If connecting the account is successful, `handleRedirectCallback` will be called
   * with the details of the connected account.
   *
   * @param options The connect account options
   */
  connectAccountWithRedirect(options) {
    return from(this.auth0Client.connectAccountWithRedirect(options));
  }
  /**
   * ```js
   * await loginWithPopup(options);
   * ```
   *
   * Opens a popup with the `/authorize` URL using the parameters
   * provided as arguments. Random and secure `state` and `nonce`
   * parameters will be auto-generated. If the response is successful,
   * results will be valid according to their expiration times.
   *
   * IMPORTANT: This method has to be called from an event handler
   * that was started by the user like a button click, for example,
   * otherwise the popup will be blocked in most browsers.
   *
   * @param options The login options
   * @param config Configuration for the popup window
   */
  loginWithPopup(options, config) {
    return from(this.auth0Client.loginWithPopup(options, config).then(() => {
      this.authState.refresh();
    }));
  }
  /**
   * ```js
   * logout();
   * ```
   *
   * Clears the application session and performs a redirect to `/v2/logout`, using
   * the parameters provided as arguments, to clear the Auth0 session.
   * If the `federated` option is specified it also clears the Identity Provider session.
   * If the `openUrl` option is set to false, it only clears the application session.
   * It is invalid to set both the `federated` to true and `openUrl` to `false`,
   * and an error will be thrown if you do.
   * [Read more about how Logout works at Auth0](https://auth0.com/docs/logout).
   *
   * @param options The logout options
   */
  logout(options) {
    return from(this.auth0Client.logout(options).then(() => {
      if (options?.openUrl === false || options?.openUrl) {
        this.authState.refresh();
      }
    }));
  }
  /**
   * ```js
   * getAccessTokenSilently(options).subscribe(token => ...)
   * ```
   *
   * If there's a valid token stored, return it. Otherwise, opens an
   * iframe with the `/authorize` URL using the parameters provided
   * as arguments. Random and secure `state` and `nonce` parameters
   * will be auto-generated. If the response is successful, results
   * will be valid according to their expiration times.
   *
   * If refresh tokens are used, the token endpoint is called directly with the
   * 'refresh_token' grant. If no refresh token is available to make this call,
   * the SDK falls back to using an iframe to the '/authorize' URL.
   *
   * This method may use a web worker to perform the token call if the in-memory
   * cache is used.
   *
   * If an `audience` value is given to this function, the SDK always falls
   * back to using an iframe to make the token exchange.
   *
   * Note that in all cases, falling back to an iframe requires access to
   * the `auth0` cookie, and thus will not work in browsers that block third-party
   * cookies by default (Safari, Brave, etc).
   *
   * @param options The options for configuring the token fetch.
   */
  getAccessTokenSilently(options = {}) {
    return of(this.auth0Client).pipe(concatMap((client) => options.detailedResponse === true ? client.getTokenSilently(__spreadProps(__spreadValues({}, options), {
      detailedResponse: true
    })) : client.getTokenSilently(options)), tap((token) => {
      if (token) {
        this.authState.setAccessToken(typeof token === "string" ? token : token.access_token);
      }
    }), catchError((error) => {
      this.authState.setError(error);
      this.authState.refresh();
      return throwError(error);
    }));
  }
  /**
   * ```js
   * getTokenWithPopup(options).subscribe(token => ...)
   * ```
   *
   * Get an access token interactively.
   *
   * Opens a popup with the `/authorize` URL using the parameters
   * provided as arguments. Random and secure `state` and `nonce`
   * parameters will be auto-generated. If the response is successful,
   * results will be valid according to their expiration times.
   */
  getAccessTokenWithPopup(options) {
    return of(this.auth0Client).pipe(concatMap((client) => client.getTokenWithPopup(options)), tap((token) => {
      if (token) {
        this.authState.setAccessToken(token);
      }
    }), catchError((error) => {
      this.authState.setError(error);
      this.authState.refresh();
      return throwError(error);
    }));
  }
  /**
   * ```js
   * loginWithCustomTokenExchange(options).subscribe(tokenResponse => ...)
   * ```
   *
   * Exchanges an external subject token for Auth0 tokens and establishes an authenticated session.
   *
   * This method implements the token exchange grant as specified in RFC 8693.
   * It performs a token exchange by sending a request to the `/oauth/token` endpoint
   * with the external token and returns Auth0 tokens (access token, ID token, etc.).
   *
   * The request includes the following parameters:
   * - `grant_type`: Hard-coded to "urn:ietf:params:oauth:grant-type:token-exchange"
   * - `subject_token`: The external token to be exchanged
   * - `subject_token_type`: A namespaced URI identifying the token type (must be under your organization's control)
   * - `audience`: The target audience (falls back to the SDK's default audience if not provided)
   * - `scope`: Space-separated list of scopes (merged with the SDK's default scopes)
   *
   * After a successful token exchange, this method updates the authentication state
   * to ensure consistency with the standard authentication flows.
   *
   * @param options The options required to perform the token exchange
   * @returns An Observable that emits the token endpoint response containing Auth0 tokens
   */
  loginWithCustomTokenExchange(options) {
    return of(this.auth0Client).pipe(concatMap((client) => client.loginWithCustomTokenExchange(options)), tap((tokenResponse) => {
      if (tokenResponse.access_token) {
        this.authState.setAccessToken(tokenResponse.access_token);
      }
    }), catchError((error) => {
      this.authState.setError(error);
      this.authState.refresh();
      return throwError(error);
    }));
  }
  /**
   * ```js
   * handleRedirectCallback(url).subscribe(result => ...)
   * ```
   *
   * After the browser redirects back to the callback page,
   * call `handleRedirectCallback` to handle success and error
   * responses from Auth0. If the response is successful, results
   * will be valid according to their expiration times.
   *
   * Calling this method also refreshes the authentication and user states.
   *
   * @param url The URL to that should be used to retrieve the `state` and `code` values. Defaults to `window.location.href` if not given.
   */
  handleRedirectCallback(url) {
    return defer(() => this.auth0Client.handleRedirectCallback(url)).pipe(withLatestFrom(this.authState.isLoading$), tap(([result, isLoading]) => {
      if (!isLoading) {
        this.authState.refresh();
      }
      const _a2 = result, {
        appState,
        response_type
      } = _a2, rest = __objRest(_a2, [
        "appState",
        "response_type"
      ]);
      const target = appState?.target ?? "/";
      if (response_type === tt.ConnectCode) {
        this.appStateSubject$.next(__spreadProps(__spreadValues({}, appState ?? {}), {
          response_type,
          connectedAccount: rest
        }));
      } else if (appState) {
        this.appStateSubject$.next(appState);
      }
      this.navigator.navigateByUrl(target);
    }), map(([result]) => result));
  }
  /**
   * ```js
   * getDpopNonce(id).subscribe(nonce => ...)
   * ```
   *
   * Gets the DPoP nonce for the specified domain or the default domain.
   * The nonce is used in DPoP proof generation for token binding.
   *
   * @param id Optional identifier for the domain. If not provided, uses the default domain.
   * @returns An Observable that emits the DPoP nonce string or undefined if not available.
   */
  getDpopNonce(id) {
    return from(this.auth0Client.getDpopNonce(id));
  }
  /**
   * ```js
   * setDpopNonce(nonce, id).subscribe(() => ...)
   * ```
   *
   * Sets the DPoP nonce for the specified domain or the default domain.
   * This is typically used after receiving a new nonce from the authorization server.
   *
   * @param nonce The DPoP nonce value to set.
   * @param id Optional identifier for the domain. If not provided, uses the default domain.
   * @returns An Observable that completes when the nonce is set.
   */
  setDpopNonce(nonce, id) {
    return from(this.auth0Client.setDpopNonce(nonce, id));
  }
  /**
   * ```js
   * generateDpopProof(params).subscribe(proof => ...)
   * ```
   *
   * Generates a DPoP (Demonstrating Proof-of-Possession) proof JWT.
   * This proof is used to bind access tokens to a specific client, providing
   * an additional layer of security for token usage.
   *
   * @param params Configuration for generating the DPoP proof
   * @param params.url The URL of the resource server endpoint
   * @param params.method The HTTP method (e.g., 'GET', 'POST')
   * @param params.nonce Optional DPoP nonce from the authorization server
   * @param params.accessToken The access token to bind to the proof
   * @returns An Observable that emits the generated DPoP proof as a JWT string.
   */
  generateDpopProof(params) {
    return from(this.auth0Client.generateDpopProof(params));
  }
  /**
   * ```js
   * const fetcher = createFetcher(config);
   * ```
   *
   * Creates a custom fetcher instance that can be used to make authenticated
   * HTTP requests. The fetcher automatically handles token refresh and can
   * be configured with custom request/response handling.
   *
   * @param config Optional configuration for the fetcher
   * @returns A Fetcher instance configured with the Auth0 client.
   */
  createFetcher(config) {
    return this.auth0Client.createFetcher(config);
  }
  shouldHandleCallback() {
    return of(location.search).pipe(map((search) => {
      const searchParams = new URLSearchParams(search);
      return (searchParams.has("code") || searchParams.has("connect_code") || searchParams.has("error")) && searchParams.has("state") && !this.configFactory.get().skipRedirectCallback;
    }));
  }
  static {
    this.ɵfac = function AuthService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AuthService)(ɵɵinject(Auth0ClientService), ɵɵinject(AuthClientConfig), ɵɵinject(AbstractNavigator), ɵɵinject(AuthState));
    };
  }
  static {
    this.ɵprov = ɵɵdefineInjectable({
      token: _AuthService,
      factory: _AuthService.ɵfac,
      providedIn: "root"
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AuthService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: La,
    decorators: [{
      type: Inject,
      args: [Auth0ClientService]
    }]
  }, {
    type: AuthClientConfig
  }, {
    type: AbstractNavigator
  }, {
    type: AuthState
  }], null);
})();
var AuthGuard = class _AuthGuard {
  constructor(auth) {
    this.auth = auth;
  }
  canLoad(route, segments) {
    return this.auth.isAuthenticated$.pipe(take(1));
  }
  canActivate(next, state) {
    return this.redirectIfUnauthenticated(state);
  }
  canActivateChild(childRoute, state) {
    return this.redirectIfUnauthenticated(state);
  }
  redirectIfUnauthenticated(state) {
    return this.auth.isAuthenticated$.pipe(switchMap((loggedIn) => {
      if (!loggedIn) {
        return this.auth.loginWithRedirect({
          appState: {
            target: state.url
          }
        }).pipe(map(() => false));
      }
      return of(true);
    }));
  }
  static {
    this.ɵfac = function AuthGuard_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AuthGuard)(ɵɵinject(AuthService));
    };
  }
  static {
    this.ɵprov = ɵɵdefineInjectable({
      token: _AuthGuard,
      factory: _AuthGuard.ɵfac,
      providedIn: "root"
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AuthGuard, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: AuthService
  }], null);
})();
var AuthModule = class _AuthModule {
  /**
   * Initialize the authentication module system. Configuration can either be specified here,
   * or by calling AuthClientConfig.set (perhaps from an APP_INITIALIZER factory function).
   *
   * @param config The optional configuration for the SDK.
   */
  static forRoot(config) {
    return {
      ngModule: _AuthModule,
      providers: [AuthService, AuthGuard, {
        provide: AuthConfigService,
        useValue: config
      }, {
        provide: Auth0ClientService,
        useFactory: Auth0ClientFactory.createClient,
        deps: [AuthClientConfig]
      }]
    };
  }
  static {
    this.ɵfac = function AuthModule_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AuthModule)();
    };
  }
  static {
    this.ɵmod = ɵɵdefineNgModule({
      type: _AuthModule
    });
  }
  static {
    this.ɵinj = ɵɵdefineInjector({});
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AuthModule, [{
    type: NgModule
  }], null, null);
})();
var waitUntil = (signal$) => (source$) => source$.pipe(mergeMap((value) => signal$.pipe(first(), mapTo(value))));
var AuthHttpInterceptor = class _AuthHttpInterceptor {
  constructor(configFactory, auth0Client, authState, authService) {
    this.configFactory = configFactory;
    this.auth0Client = auth0Client;
    this.authState = authState;
    this.authService = authService;
  }
  intercept(req, next) {
    const config = this.configFactory.get();
    if (!config.httpInterceptor?.allowedList) {
      return next.handle(req);
    }
    const isLoaded$ = this.authService.isLoading$.pipe(filter((isLoading) => !isLoading));
    return this.findMatchingRoute(req, config.httpInterceptor).pipe(concatMap((route) => iif(
      // Check if a route was matched
      () => route !== null,
      // If we have a matching route, call getTokenSilently and attach the token to the
      // outgoing request
      of(route).pipe(waitUntil(isLoaded$), pluck("tokenOptions"), concatMap((options) => this.getAccessTokenSilently(options).pipe(catchError((err) => {
        if (this.allowAnonymous(route, err)) {
          return of("");
        }
        this.authState.setError(err);
        return throwError(err);
      }))), switchMap((token) => {
        const clone = token ? req.clone({
          headers: req.headers.set("Authorization", `Bearer ${token}`)
        }) : req;
        return next.handle(clone);
      })),
      // If the URI being called was not found in our httpInterceptor config, simply
      // pass the request through without attaching a token
      next.handle(req)
    )));
  }
  /**
   * Duplicate of AuthService.getAccessTokenSilently, but with a slightly different error handling.
   * Only used internally in the interceptor.
   *
   * @param options The options for configuring the token fetch.
   */
  getAccessTokenSilently(options) {
    return of(this.auth0Client).pipe(concatMap((client) => client.getTokenSilently(options)), map((tokenOrResponse) => {
      if (typeof tokenOrResponse === "string") return tokenOrResponse;
      return tokenOrResponse.access_token;
    }), tap((token) => this.authState.setAccessToken(token)), catchError((error) => {
      this.authState.refresh();
      return throwError(error);
    }));
  }
  /**
   * Strips the query and fragment from the given uri
   *
   * @param uri The uri to remove the query and fragment from
   */
  stripQueryFrom(uri) {
    if (uri.indexOf("?") > -1) {
      uri = uri.substr(0, uri.indexOf("?"));
    }
    if (uri.indexOf("#") > -1) {
      uri = uri.substr(0, uri.indexOf("#"));
    }
    return uri;
  }
  /**
   * Determines whether the specified route can have an access token attached to it, based on matching the HTTP request against
   * the interceptor route configuration.
   *
   * @param route The route to test
   * @param request The HTTP request
   */
  canAttachToken(route, request) {
    const testPrimitive = (value) => {
      if (!value) {
        return false;
      }
      const requestPath = this.stripQueryFrom(request.url);
      if (value === requestPath) {
        return true;
      }
      return value.indexOf("*") === value.length - 1 && request.url.startsWith(value.substr(0, value.length - 1));
    };
    if (isHttpInterceptorRouteConfig(route)) {
      if (route.httpMethod && route.httpMethod !== request.method) {
        return false;
      }
      if (!route.uri && !route.uriMatcher) {
        console.warn("Either a uri or uriMatcher is required when configuring the HTTP interceptor.");
      }
      return route.uriMatcher ? route.uriMatcher(request.url) : testPrimitive(route.uri);
    }
    return testPrimitive(route);
  }
  /**
   * Tries to match a route from the SDK configuration to the HTTP request.
   * If a match is found, the route configuration is returned.
   *
   * @param request The Http request
   * @param config HttpInterceptorConfig
   */
  findMatchingRoute(request, config) {
    return from(config.allowedList).pipe(first((route) => this.canAttachToken(route, request), null));
  }
  allowAnonymous(route, err) {
    return !!route && isHttpInterceptorRouteConfig(route) && !!route.allowAnonymous && ["login_required", "consent_required", "missing_refresh_token"].includes(err.error);
  }
  static {
    this.ɵfac = function AuthHttpInterceptor_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AuthHttpInterceptor)(ɵɵinject(AuthClientConfig), ɵɵinject(Auth0ClientService), ɵɵinject(AuthState), ɵɵinject(AuthService));
    };
  }
  static {
    this.ɵprov = ɵɵdefineInjectable({
      token: _AuthHttpInterceptor,
      factory: _AuthHttpInterceptor.ɵfac
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AuthHttpInterceptor, [{
    type: Injectable
  }], () => [{
    type: AuthClientConfig
  }, {
    type: La,
    decorators: [{
      type: Inject,
      args: [Auth0ClientService]
    }]
  }, {
    type: AuthState
  }, {
    type: AuthService
  }], null);
})();
function provideAuth0(config) {
  return makeEnvironmentProviders([AuthService, AuthHttpInterceptor, AuthGuard, {
    provide: AuthConfigService,
    useValue: config
  }, {
    provide: Auth0ClientService,
    useFactory: Auth0ClientFactory.createClient,
    deps: [AuthClientConfig]
  }]);
}
var authGuardFn = (route, state) => inject(AuthGuard).canActivate(route, state);
var authHttpInterceptorFn = (req, handle) => inject(AuthHttpInterceptor).intercept(req, {
  handle
});
export {
  AbstractNavigator,
  Auth0ClientFactory,
  Auth0ClientService,
  AuthClientConfig,
  AuthConfigService,
  AuthGuard,
  AuthHttpInterceptor,
  AuthModule,
  AuthService,
  AuthState,
  S as AuthenticationError,
  T as ConnectError,
  _ as GenericError,
  Ue as InMemoryCache,
  Le as LocalStorageCache,
  Ca as MfaChallengeError,
  xa as MfaEnrollmentError,
  ja as MfaEnrollmentFactorsError,
  Ia as MfaError,
  Ra as MfaListAuthenticatorsError,
  R as MfaRequiredError,
  Oa as MfaVerifyError,
  x as MissingRefreshTokenError,
  A as PopupCancelledError,
  I as PopupOpenError,
  P as PopupTimeoutError,
  tt as ResponseType,
  E as TimeoutError,
  O as UseDpopNonceError,
  nt as User,
  authGuardFn,
  authHttpInterceptorFn,
  isHttpInterceptorRouteConfig,
  provideAuth0
};
//# sourceMappingURL=@auth0_auth0-angular.js.map
