import {
  GraphQLError,
  execute,
  getOperationAST,
  parse,
  subscribe,
  validate,
  versionInfo
} from "./chunk-JBAKNSFR.js";
import {
  __async,
  __asyncGenerator,
  __await,
  __forAwait,
  __objRest,
  __spreadProps,
  __spreadValues
} from "./chunk-EGNDA33F.js";

// ../../node_modules/graphql-ws/dist/common-CGW11Fyb.js
function extendedTypeof(val) {
  if (val === null) {
    return "null";
  }
  if (Array.isArray(val)) {
    return "array";
  }
  return typeof val;
}
function isObject(val) {
  return extendedTypeof(val) === "object";
}
function isAsyncIterable(val) {
  return typeof Object(val)[Symbol.asyncIterator] === "function";
}
function isAsyncGenerator(val) {
  return isObject(val) && typeof Object(val)[Symbol.asyncIterator] === "function" && typeof val.return === "function";
}
function areGraphQLFormattedErrors(obj) {
  return Array.isArray(obj) && // must be at least one error
  obj.length > 0 && // error has at least a message
  obj.every((ob) => "message" in ob);
}
function limitCloseReason(reason, whenTooLong) {
  return reason.length < 124 ? reason : whenTooLong;
}
var GRAPHQL_TRANSPORT_WS_PROTOCOL = "graphql-transport-ws";
var DEPRECATED_GRAPHQL_WS_PROTOCOL = "graphql-ws";
var CloseCode = ((CloseCode2) => {
  CloseCode2[CloseCode2["InternalServerError"] = 4500] = "InternalServerError";
  CloseCode2[CloseCode2["InternalClientError"] = 4005] = "InternalClientError";
  CloseCode2[CloseCode2["BadRequest"] = 4400] = "BadRequest";
  CloseCode2[CloseCode2["BadResponse"] = 4004] = "BadResponse";
  CloseCode2[CloseCode2["Unauthorized"] = 4401] = "Unauthorized";
  CloseCode2[CloseCode2["Forbidden"] = 4403] = "Forbidden";
  CloseCode2[CloseCode2["SubprotocolNotAcceptable"] = 4406] = "SubprotocolNotAcceptable";
  CloseCode2[CloseCode2["ConnectionInitialisationTimeout"] = 4408] = "ConnectionInitialisationTimeout";
  CloseCode2[CloseCode2["ConnectionAcknowledgementTimeout"] = 4504] = "ConnectionAcknowledgementTimeout";
  CloseCode2[CloseCode2["SubscriberAlreadyExists"] = 4409] = "SubscriberAlreadyExists";
  CloseCode2[CloseCode2["TooManyInitialisationRequests"] = 4429] = "TooManyInitialisationRequests";
  return CloseCode2;
})(CloseCode || {});
var MessageType = ((MessageType2) => {
  MessageType2["ConnectionInit"] = "connection_init";
  MessageType2["ConnectionAck"] = "connection_ack";
  MessageType2["Ping"] = "ping";
  MessageType2["Pong"] = "pong";
  MessageType2["Subscribe"] = "subscribe";
  MessageType2["Next"] = "next";
  MessageType2["Error"] = "error";
  MessageType2["Complete"] = "complete";
  return MessageType2;
})(MessageType || {});
function validateMessage(val) {
  if (!isObject(val)) {
    throw new Error(
      `Message is expected to be an object, but got ${extendedTypeof(val)}`
    );
  }
  if (!val.type) {
    throw new Error(`Message is missing the 'type' property`);
  }
  if (typeof val.type !== "string") {
    throw new Error(
      `Message is expects the 'type' property to be a string, but got ${extendedTypeof(
        val.type
      )}`
    );
  }
  switch (val.type) {
    case "connection_init":
    case "connection_ack":
    case "ping":
    case "pong": {
      if (val.payload != null && !isObject(val.payload)) {
        throw new Error(
          `"${val.type}" message expects the 'payload' property to be an object or nullish or missing, but got "${val.payload}"`
        );
      }
      break;
    }
    case "subscribe": {
      if (typeof val.id !== "string") {
        throw new Error(
          `"${val.type}" message expects the 'id' property to be a string, but got ${extendedTypeof(
            val.id
          )}`
        );
      }
      if (!val.id) {
        throw new Error(
          `"${val.type}" message requires a non-empty 'id' property`
        );
      }
      if (!isObject(val.payload)) {
        throw new Error(
          `"${val.type}" message expects the 'payload' property to be an object, but got ${extendedTypeof(
            val.payload
          )}`
        );
      }
      if (typeof val.payload.query !== "string") {
        throw new Error(
          `"${val.type}" message payload expects the 'query' property to be a string, but got ${extendedTypeof(
            val.payload.query
          )}`
        );
      }
      if (val.payload.variables != null && !isObject(val.payload.variables)) {
        throw new Error(
          `"${val.type}" message payload expects the 'variables' property to be a an object or nullish or missing, but got ${extendedTypeof(
            val.payload.variables
          )}`
        );
      }
      if (val.payload.operationName != null && extendedTypeof(val.payload.operationName) !== "string") {
        throw new Error(
          `"${val.type}" message payload expects the 'operationName' property to be a string or nullish or missing, but got ${extendedTypeof(
            val.payload.operationName
          )}`
        );
      }
      if (val.payload.extensions != null && !isObject(val.payload.extensions)) {
        throw new Error(
          `"${val.type}" message payload expects the 'extensions' property to be a an object or nullish or missing, but got ${extendedTypeof(
            val.payload.extensions
          )}`
        );
      }
      break;
    }
    case "next": {
      if (typeof val.id !== "string") {
        throw new Error(
          `"${val.type}" message expects the 'id' property to be a string, but got ${extendedTypeof(
            val.id
          )}`
        );
      }
      if (!val.id) {
        throw new Error(
          `"${val.type}" message requires a non-empty 'id' property`
        );
      }
      if (!isObject(val.payload)) {
        throw new Error(
          `"${val.type}" message expects the 'payload' property to be an object, but got ${extendedTypeof(
            val.payload
          )}`
        );
      }
      break;
    }
    case "error": {
      if (typeof val.id !== "string") {
        throw new Error(
          `"${val.type}" message expects the 'id' property to be a string, but got ${extendedTypeof(
            val.id
          )}`
        );
      }
      if (!val.id) {
        throw new Error(
          `"${val.type}" message requires a non-empty 'id' property`
        );
      }
      if (!areGraphQLFormattedErrors(val.payload)) {
        throw new Error(
          `"${val.type}" message expects the 'payload' property to be an array of GraphQL errors, but got ${JSON.stringify(
            val.payload
          )}`
        );
      }
      break;
    }
    case "complete": {
      if (typeof val.id !== "string") {
        throw new Error(
          `"${val.type}" message expects the 'id' property to be a string, but got ${extendedTypeof(
            val.id
          )}`
        );
      }
      if (!val.id) {
        throw new Error(
          `"${val.type}" message requires a non-empty 'id' property`
        );
      }
      break;
    }
    default:
      throw new Error(`Invalid message 'type' property "${val.type}"`);
  }
  return val;
}
function parseMessage(data, reviver) {
  return validateMessage(
    typeof data === "string" ? JSON.parse(data, reviver) : data
  );
}
function stringifyMessage(msg, replacer) {
  validateMessage(msg);
  return JSON.stringify(msg, replacer);
}

// ../../node_modules/graphql-ws/dist/client.js
function createClient(options) {
  const {
    url,
    connectionParams,
    lazy = true,
    onNonLazyError = console.error,
    lazyCloseTimeout: lazyCloseTimeoutMs = 0,
    keepAlive = 0,
    disablePong,
    connectionAckWaitTimeout = 0,
    retryAttempts = 5,
    retryWait = function randomisedExponentialBackoff(retries2) {
      return __async(this, null, function* () {
        const retryDelaySeconds = Math.pow(2, retries2);
        yield new Promise(
          (resolve) => setTimeout(
            resolve,
            retryDelaySeconds * 1e3 + // add random timeout from 300ms to 3s
            Math.floor(Math.random() * (3e3 - 300) + 300)
          )
        );
      });
    },
    shouldRetry = isLikeCloseEvent,
    on,
    webSocketImpl,
    /**
     * Generates a v4 UUID to be used as the ID using `Math`
     * as the random number generator. Supply your own generator
     * in case you need more uniqueness.
     *
     * Reference: https://gist.github.com/jed/982883
     */
    generateID = function generateUUID() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
        const r = Math.random() * 16 | 0, v = c == "x" ? r : r & 3 | 8;
        return v.toString(16);
      });
    },
    jsonMessageReplacer: replacer,
    jsonMessageReviver: reviver
  } = options;
  let ws;
  if (webSocketImpl) {
    if (!isWebSocket(webSocketImpl)) {
      throw new Error("Invalid WebSocket implementation provided");
    }
    ws = webSocketImpl;
  } else if (typeof WebSocket !== "undefined") {
    ws = WebSocket;
  } else if (typeof global !== "undefined") {
    ws = global.WebSocket || // @ts-expect-error: Support more browsers
    global.MozWebSocket;
  } else if (typeof window !== "undefined") {
    ws = window.WebSocket || // @ts-expect-error: Support more browsers
    window.MozWebSocket;
  }
  if (!ws)
    throw new Error(
      "WebSocket implementation missing; on Node you can `import WebSocket from 'ws';` and pass `webSocketImpl: WebSocket` to `createClient`"
    );
  const WebSocketImpl = ws;
  const emitter = (() => {
    const message = /* @__PURE__ */ (() => {
      const listeners2 = {};
      return {
        on(id, listener) {
          listeners2[id] = listener;
          return () => {
            delete listeners2[id];
          };
        },
        emit(message2) {
          if ("id" in message2) listeners2[message2.id]?.(message2);
        }
      };
    })();
    const listeners = {
      connecting: on?.connecting ? [on.connecting] : [],
      opened: on?.opened ? [on.opened] : [],
      connected: on?.connected ? [on.connected] : [],
      ping: on?.ping ? [on.ping] : [],
      pong: on?.pong ? [on.pong] : [],
      message: on?.message ? [message.emit, on.message] : [message.emit],
      closed: on?.closed ? [on.closed] : [],
      error: on?.error ? [on.error] : []
    };
    return {
      onMessage: message.on,
      on(event, listener) {
        const l = listeners[event];
        l.push(listener);
        return () => {
          l.splice(l.indexOf(listener), 1);
        };
      },
      emit(event, ...args) {
        for (const listener of [...listeners[event]]) {
          listener(...args);
        }
      }
    };
  })();
  function errorOrClosed(cb) {
    const listening = [
      // errors are fatal and more critical than close events, throw them first
      emitter.on("error", (err) => {
        listening.forEach((unlisten) => unlisten());
        cb(err);
      }),
      // closes can be graceful and not fatal, throw them second (if error didnt throw)
      emitter.on("closed", (event) => {
        listening.forEach((unlisten) => unlisten());
        cb(event);
      })
    ];
  }
  let connecting, locks = 0, lazyCloseTimeout, retrying = false, retries = 0, disposed = false;
  function connect() {
    return __async(this, null, function* () {
      clearTimeout(lazyCloseTimeout);
      const [socket, throwOnClose] = yield connecting ?? (connecting = new Promise(
        (connected, denied) => (() => __async(null, null, function* () {
          if (retrying) {
            yield retryWait(retries);
            if (!locks) {
              connecting = void 0;
              return denied({ code: 1e3, reason: "All Subscriptions Gone" });
            }
            retries++;
          }
          emitter.emit("connecting", retrying);
          const socket2 = new WebSocketImpl(
            typeof url === "function" ? yield url() : url,
            GRAPHQL_TRANSPORT_WS_PROTOCOL
          );
          let connectionAckTimeout, queuedPing;
          function enqueuePing() {
            if (isFinite(keepAlive) && keepAlive > 0) {
              clearTimeout(queuedPing);
              queuedPing = setTimeout(() => {
                if (socket2.readyState === WebSocketImpl.OPEN) {
                  socket2.send(stringifyMessage({ type: MessageType.Ping }));
                  emitter.emit("ping", false, void 0);
                }
              }, keepAlive);
            }
          }
          errorOrClosed((errOrEvent) => {
            connecting = void 0;
            clearTimeout(connectionAckTimeout);
            clearTimeout(queuedPing);
            denied(errOrEvent);
            if (errOrEvent instanceof TerminatedCloseEvent) {
              socket2.close(4499, "Terminated");
              socket2.onerror = null;
              socket2.onclose = null;
            }
          });
          socket2.onerror = (err) => emitter.emit("error", err);
          socket2.onclose = (event) => emitter.emit("closed", event);
          socket2.onopen = () => __async(null, null, function* () {
            try {
              emitter.emit("opened", socket2);
              const payload = typeof connectionParams === "function" ? yield connectionParams() : connectionParams;
              if (socket2.readyState !== WebSocketImpl.OPEN) return;
              socket2.send(
                stringifyMessage(
                  payload ? {
                    type: MessageType.ConnectionInit,
                    payload
                  } : {
                    type: MessageType.ConnectionInit
                    // payload is completely absent if not provided
                  },
                  replacer
                )
              );
              if (isFinite(connectionAckWaitTimeout) && connectionAckWaitTimeout > 0) {
                connectionAckTimeout = setTimeout(() => {
                  socket2.close(
                    CloseCode.ConnectionAcknowledgementTimeout,
                    "Connection acknowledgement timeout"
                  );
                }, connectionAckWaitTimeout);
              }
              enqueuePing();
            } catch (err) {
              emitter.emit("error", err);
              socket2.close(
                CloseCode.InternalClientError,
                limitCloseReason(
                  err instanceof Error ? err.message : String(err),
                  "Internal client error"
                )
              );
            }
          });
          let acknowledged = false;
          socket2.onmessage = ({ data }) => {
            try {
              const message = parseMessage(data, reviver);
              emitter.emit("message", message);
              if (message.type === "ping" || message.type === "pong") {
                emitter.emit(message.type, true, message.payload);
                if (message.type === "pong") {
                  enqueuePing();
                } else if (!disablePong) {
                  socket2.send(
                    stringifyMessage(
                      message.payload ? {
                        type: MessageType.Pong,
                        payload: message.payload
                      } : {
                        type: MessageType.Pong
                        // payload is completely absent if not provided
                      }
                    )
                  );
                  emitter.emit("pong", false, message.payload);
                }
                return;
              }
              if (acknowledged) return;
              if (message.type !== MessageType.ConnectionAck)
                throw new Error(
                  `First message cannot be of type ${message.type}`
                );
              clearTimeout(connectionAckTimeout);
              acknowledged = true;
              emitter.emit("connected", socket2, message.payload, retrying);
              retrying = false;
              retries = 0;
              connected([
                socket2,
                new Promise((_, reject) => errorOrClosed(reject))
              ]);
            } catch (err) {
              socket2.onmessage = null;
              emitter.emit("error", err);
              socket2.close(
                CloseCode.BadResponse,
                limitCloseReason(
                  err instanceof Error ? err.message : String(err),
                  "Bad response"
                )
              );
            }
          };
        }))()
      ));
      if (socket.readyState === WebSocketImpl.CLOSING) yield throwOnClose;
      let release = () => {
      };
      const released = new Promise((resolve) => release = resolve);
      return [
        socket,
        release,
        Promise.race([
          // wait for
          released.then(() => {
            if (!locks) {
              const complete = () => socket.close(1e3, "Normal Closure");
              if (isFinite(lazyCloseTimeoutMs) && lazyCloseTimeoutMs > 0) {
                lazyCloseTimeout = setTimeout(() => {
                  if (socket.readyState === WebSocketImpl.OPEN) complete();
                }, lazyCloseTimeoutMs);
              } else {
                complete();
              }
            }
          }),
          // or
          throwOnClose
        ])
      ];
    });
  }
  function shouldRetryConnectOrThrow(errOrCloseEvent) {
    if (isLikeCloseEvent(errOrCloseEvent) && (isFatalInternalCloseCode(errOrCloseEvent.code) || [
      CloseCode.InternalServerError,
      CloseCode.InternalClientError,
      CloseCode.BadRequest,
      CloseCode.BadResponse,
      CloseCode.Unauthorized,
      // CloseCode.Forbidden, might grant access out after retry
      CloseCode.SubprotocolNotAcceptable,
      // CloseCode.ConnectionInitialisationTimeout, might not time out after retry
      // CloseCode.ConnectionAcknowledgementTimeout, might not time out after retry
      CloseCode.SubscriberAlreadyExists,
      CloseCode.TooManyInitialisationRequests
      // 4499, // Terminated, probably because the socket froze, we want to retry
    ].includes(errOrCloseEvent.code)))
      throw errOrCloseEvent;
    if (disposed) return false;
    if (isLikeCloseEvent(errOrCloseEvent) && errOrCloseEvent.code === 1e3)
      return locks > 0;
    if (!retryAttempts || retries >= retryAttempts) throw errOrCloseEvent;
    if (!shouldRetry(errOrCloseEvent)) throw errOrCloseEvent;
    return retrying = true;
  }
  if (!lazy) {
    (() => __async(null, null, function* () {
      locks++;
      for (; ; ) {
        try {
          const [, , throwOnClose] = yield connect();
          yield throwOnClose;
        } catch (errOrCloseEvent) {
          try {
            if (!shouldRetryConnectOrThrow(errOrCloseEvent)) return;
          } catch (errOrCloseEvent2) {
            return onNonLazyError?.(errOrCloseEvent2);
          }
        }
      }
    }))();
  }
  function subscribe2(payload, sink) {
    const id = generateID(payload);
    let done = false, errored = false, releaser = () => {
      locks--;
      done = true;
    };
    (() => __async(null, null, function* () {
      locks++;
      for (; ; ) {
        try {
          const [socket, release, waitForReleaseOrThrowOnClose] = yield connect();
          if (done) return release();
          const unlisten = emitter.onMessage(id, (message) => {
            switch (message.type) {
              case MessageType.Next: {
                sink.next(message.payload);
                return;
              }
              case MessageType.Error: {
                errored = true, done = true;
                sink.error(message.payload);
                releaser();
                return;
              }
              case MessageType.Complete: {
                done = true;
                releaser();
                return;
              }
            }
          });
          socket.send(
            stringifyMessage(
              {
                id,
                type: MessageType.Subscribe,
                payload
              },
              replacer
            )
          );
          releaser = () => {
            if (!done && socket.readyState === WebSocketImpl.OPEN)
              socket.send(
                stringifyMessage(
                  {
                    id,
                    type: MessageType.Complete
                  },
                  replacer
                )
              );
            locks--;
            done = true;
            release();
          };
          yield waitForReleaseOrThrowOnClose.finally(unlisten);
          return;
        } catch (errOrCloseEvent) {
          if (!shouldRetryConnectOrThrow(errOrCloseEvent)) return;
        }
      }
    }))().then(() => {
      if (!errored) sink.complete();
    }).catch((err) => {
      sink.error(err);
    });
    return () => {
      if (!done) releaser();
    };
  }
  return {
    on: emitter.on,
    subscribe: subscribe2,
    iterate(request) {
      const pending = [];
      const deferred = {
        done: false,
        error: null,
        resolve: () => {
        }
      };
      const dispose = subscribe2(request, {
        next(val) {
          pending.push(val);
          deferred.resolve();
        },
        error(err) {
          deferred.done = true;
          deferred.error = err;
          deferred.resolve();
        },
        complete() {
          deferred.done = true;
          deferred.resolve();
        }
      });
      const iterator = (function iterator2() {
        return __asyncGenerator(this, null, function* () {
          for (; ; ) {
            if (!pending.length) {
              yield new __await(new Promise((resolve) => deferred.resolve = resolve));
            }
            while (pending.length) {
              yield pending.shift();
            }
            if (deferred.error) {
              throw deferred.error;
            }
            if (deferred.done) {
              return;
            }
          }
        });
      })();
      iterator.throw = (err) => __async(null, null, function* () {
        if (!deferred.done) {
          deferred.done = true;
          deferred.error = err;
          deferred.resolve();
        }
        return { done: true, value: void 0 };
      });
      iterator.return = () => __async(null, null, function* () {
        dispose();
        return { done: true, value: void 0 };
      });
      return iterator;
    },
    dispose() {
      return __async(this, null, function* () {
        disposed = true;
        if (connecting) {
          const [socket] = yield connecting;
          socket.close(1e3, "Normal Closure");
        }
      });
    },
    terminate() {
      if (connecting) {
        emitter.emit("closed", new TerminatedCloseEvent());
      }
    }
  };
}
var TerminatedCloseEvent = class extends Error {
  name = "TerminatedCloseEvent";
  message = "4499: Terminated";
  code = 4499;
  reason = "Terminated";
  wasClean = false;
};
function isLikeCloseEvent(val) {
  return isObject(val) && "code" in val && "reason" in val;
}
function isFatalInternalCloseCode(code) {
  if ([
    1e3,
    // Normal Closure is not an erroneous close code
    1001,
    // Going Away
    1006,
    // Abnormal Closure
    1005,
    // No Status Received
    1012,
    // Service Restart
    1013,
    // Try Again Later
    1014
    // Bad Gateway
  ].includes(code))
    return false;
  return code >= 1e3 && code <= 1999;
}
function isWebSocket(val) {
  return typeof val === "function" && "constructor" in val && "CLOSED" in val && "CLOSING" in val && "CONNECTING" in val && "OPEN" in val;
}

// ../../node_modules/graphql-ws/dist/server-Q0e3NPty.js
function makeServer(options) {
  const {
    schema,
    context,
    roots,
    validate: validate$1,
    execute: execute$1,
    subscribe: subscribe$1,
    connectionInitWaitTimeout = 3e3,
    // 3 seconds
    onConnect,
    onDisconnect,
    onClose,
    onSubscribe,
    onOperation,
    onNext,
    onError,
    onComplete,
    jsonMessageReviver: reviver,
    jsonMessageReplacer: replacer
  } = options;
  return {
    opened(socket, extra) {
      const ctx = {
        connectionInitReceived: false,
        acknowledged: false,
        subscriptions: {},
        extra
      };
      if (socket.protocol !== GRAPHQL_TRANSPORT_WS_PROTOCOL) {
        socket.close(
          CloseCode.SubprotocolNotAcceptable,
          "Subprotocol not acceptable"
        );
        return (code, reason) => __async(null, null, function* () {
          yield onClose?.(ctx, code, reason);
        });
      }
      const connectionInitWait = connectionInitWaitTimeout > 0 && isFinite(connectionInitWaitTimeout) ? setTimeout(() => {
        if (!ctx.connectionInitReceived)
          socket.close(
            CloseCode.ConnectionInitialisationTimeout,
            "Connection initialisation timeout"
          );
      }, connectionInitWaitTimeout) : null;
      socket.onMessage(function onMessage(data) {
        return __async(this, null, function* () {
          let message;
          try {
            message = parseMessage(data, reviver);
          } catch (err) {
            return socket.close(CloseCode.BadRequest, "Invalid message received");
          }
          switch (message.type) {
            case MessageType.ConnectionInit: {
              if (ctx.connectionInitReceived)
                return socket.close(
                  CloseCode.TooManyInitialisationRequests,
                  "Too many initialisation requests"
                );
              ctx.connectionInitReceived = true;
              if (isObject(message.payload))
                ctx.connectionParams = message.payload;
              const permittedOrPayload = yield onConnect?.(ctx);
              if (permittedOrPayload === false)
                return socket.close(CloseCode.Forbidden, "Forbidden");
              ctx.acknowledged = true;
              yield socket.send(
                stringifyMessage(
                  isObject(permittedOrPayload) ? {
                    type: MessageType.ConnectionAck,
                    payload: permittedOrPayload
                  } : {
                    type: MessageType.ConnectionAck
                    // payload is completely absent if not provided
                  },
                  replacer
                )
              );
              return;
            }
            case MessageType.Ping: {
              if (socket.onPing)
                return yield socket.onPing(message.payload);
              yield socket.send(
                stringifyMessage(
                  message.payload ? { type: MessageType.Pong, payload: message.payload } : {
                    type: MessageType.Pong
                    // payload is completely absent if not provided
                  }
                )
              );
              return;
            }
            case MessageType.Pong:
              return yield socket.onPong?.(message.payload);
            case MessageType.Subscribe: {
              if (!ctx.acknowledged)
                return socket.close(CloseCode.Unauthorized, "Unauthorized");
              const { id, payload } = message;
              if (id in ctx.subscriptions)
                return socket.close(
                  CloseCode.SubscriberAlreadyExists,
                  `Subscriber for ${id} already exists`
                );
              ctx.subscriptions[id] = null;
              const emit = {
                next: (_0, _1, _2) => __async(null, [_0, _1, _2], function* (result, { id: id2, payload: payload2 }, args) {
                  const _a = result, { errors } = _a, resultWithoutErrors = __objRest(_a, ["errors"]);
                  const maybeResult = yield onNext?.(
                    ctx,
                    id2,
                    payload2,
                    args,
                    result
                  );
                  yield socket.send(
                    stringifyMessage(
                      {
                        id: id2,
                        type: MessageType.Next,
                        payload: maybeResult || __spreadValues(__spreadValues({}, resultWithoutErrors), errors ? { errors: errors.map((e) => e.toJSON()) } : {})
                      },
                      replacer
                    )
                  );
                }),
                error: (_0, _1) => __async(null, [_0, _1], function* (errors, { id: id2, payload: payload2 }) {
                  const maybeErrors = yield onError?.(ctx, id2, payload2, errors);
                  yield socket.send(
                    stringifyMessage(
                      {
                        id: id2,
                        type: MessageType.Error,
                        payload: maybeErrors || errors.map((e) => e.toJSON())
                      },
                      replacer
                    )
                  );
                }),
                complete: (_0, _1) => __async(null, [_0, _1], function* (notifyClient, { id: id2, payload: payload2 }) {
                  yield onComplete?.(ctx, id2, payload2);
                  if (notifyClient)
                    yield socket.send(
                      stringifyMessage(
                        {
                          id: id2,
                          type: MessageType.Complete
                        },
                        replacer
                      )
                    );
                })
              };
              try {
                let execArgs;
                const maybeExecArgsOrErrors = yield onSubscribe?.(
                  ctx,
                  message.id,
                  message.payload
                );
                if (maybeExecArgsOrErrors) {
                  if (areGraphQLErrors(maybeExecArgsOrErrors))
                    return id in ctx.subscriptions ? yield emit.error(maybeExecArgsOrErrors, message) : void 0;
                  else if (Array.isArray(maybeExecArgsOrErrors))
                    throw new Error(
                      "Invalid return value from onSubscribe hook, expected an array of GraphQLError objects"
                    );
                  execArgs = maybeExecArgsOrErrors;
                } else {
                  if (!schema)
                    throw new Error("The GraphQL schema is not provided");
                  const args = {
                    operationName: payload.operationName,
                    document: parse(payload.query),
                    variableValues: payload.variables
                  };
                  execArgs = __spreadProps(__spreadValues({}, args), {
                    schema: typeof schema === "function" ? yield schema(ctx, id, payload, args) : schema
                  });
                  const validationErrors = (validate$1 ?? validate)(
                    execArgs.schema,
                    execArgs.document
                  );
                  if (validationErrors.length > 0)
                    return id in ctx.subscriptions ? yield emit.error(validationErrors, message) : void 0;
                }
                const operationAST = getOperationAST(
                  execArgs.document,
                  execArgs.operationName
                );
                if (!operationAST)
                  return id in ctx.subscriptions ? yield emit.error(
                    [new GraphQLError("Unable to identify operation")],
                    message
                  ) : void 0;
                if (!("rootValue" in execArgs))
                  execArgs.rootValue = roots?.[operationAST.operation];
                if (!("contextValue" in execArgs))
                  execArgs.contextValue = typeof context === "function" ? yield context(ctx, id, payload, execArgs) : context;
                let operationResult;
                if (operationAST.operation === "subscription")
                  operationResult = yield (subscribe$1 ?? subscribe)(
                    execArgs
                  );
                else
                  operationResult = yield (execute$1 ?? execute)(execArgs);
                const maybeResult = yield onOperation?.(
                  ctx,
                  id,
                  payload,
                  execArgs,
                  operationResult
                );
                if (maybeResult) operationResult = maybeResult;
                if (isAsyncIterable(operationResult)) {
                  if (!(id in ctx.subscriptions)) {
                    if (isAsyncGenerator(operationResult))
                      operationResult.return(void 0);
                  } else {
                    ctx.subscriptions[id] = operationResult;
                    try {
                      try {
                        for (var iter = __forAwait(operationResult), more, temp, error; more = !(temp = yield iter.next()).done; more = false) {
                          const result = temp.value;
                          yield emit.next(result, message, execArgs);
                        }
                      } catch (temp) {
                        error = [temp];
                      } finally {
                        try {
                          more && (temp = iter.return) && (yield temp.call(iter));
                        } finally {
                          if (error)
                            throw error[0];
                        }
                      }
                    } catch (err) {
                      const originalError = err instanceof Error ? err : new Error(String(err));
                      yield emit.error(
                        [
                          versionInfo.major >= 16 ? new GraphQLError(
                            originalError.message,
                            // @ts-ignore graphql@15 and less dont have the second arg as object (version is ensured by versionInfo.major check above)
                            { originalError }
                          ) : (
                            // versionInfo.major <= 15
                            new GraphQLError(
                              originalError.message,
                              null,
                              null,
                              null,
                              null,
                              originalError
                            )
                          )
                        ],
                        message
                      );
                      delete ctx.subscriptions[id];
                    }
                  }
                } else {
                  if (id in ctx.subscriptions)
                    yield emit.next(operationResult, message, execArgs);
                }
                yield emit.complete(id in ctx.subscriptions, message);
              } finally {
                delete ctx.subscriptions[id];
              }
              return;
            }
            case MessageType.Complete: {
              const subscription = ctx.subscriptions[message.id];
              delete ctx.subscriptions[message.id];
              if (isAsyncGenerator(subscription))
                yield subscription.return(void 0);
              return;
            }
            default:
              throw new Error(
                `Unexpected message of type ${message.type} received`
              );
          }
        });
      });
      return (code, reason) => __async(null, null, function* () {
        if (connectionInitWait) clearTimeout(connectionInitWait);
        const subs = __spreadValues({}, ctx.subscriptions);
        ctx.subscriptions = {};
        yield Promise.all(
          Object.values(subs).filter(isAsyncGenerator).map((sub) => sub.return(void 0))
        );
        if (ctx.acknowledged) yield onDisconnect?.(ctx, code, reason);
        yield onClose?.(ctx, code, reason);
      });
    }
  };
}
function handleProtocols(protocols) {
  switch (true) {
    case (protocols instanceof Set && protocols.has(GRAPHQL_TRANSPORT_WS_PROTOCOL)):
    case (Array.isArray(protocols) && protocols.includes(GRAPHQL_TRANSPORT_WS_PROTOCOL)):
    case (typeof protocols === "string" && protocols.split(",").map((p) => p.trim()).includes(GRAPHQL_TRANSPORT_WS_PROTOCOL)):
      return GRAPHQL_TRANSPORT_WS_PROTOCOL;
    default:
      return false;
  }
}
function areGraphQLErrors(obj) {
  return Array.isArray(obj) && // must be at least one error
  obj.length > 0 && // error has at least a message
  obj.every((ob) => ob instanceof GraphQLError);
}
export {
  CloseCode,
  DEPRECATED_GRAPHQL_WS_PROTOCOL,
  GRAPHQL_TRANSPORT_WS_PROTOCOL,
  MessageType,
  TerminatedCloseEvent,
  areGraphQLErrors,
  createClient,
  handleProtocols,
  makeServer,
  parseMessage,
  stringifyMessage,
  validateMessage
};
//# sourceMappingURL=graphql-ws.js.map
