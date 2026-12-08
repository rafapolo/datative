var __create = Object.create;
var __getProtoOf = Object.getPrototypeOf;
var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
function __accessProp(key) {
  return this[key];
}
var __toESMCache_node;
var __toESMCache_esm;
var __toESM = (mod, isNodeMode, target) => {
  var canCache = mod != null && typeof mod === "object";
  if (canCache) {
    var cache = isNodeMode ? __toESMCache_node ??= new WeakMap : __toESMCache_esm ??= new WeakMap;
    var cached = cache.get(mod);
    if (cached)
      return cached;
  }
  target = mod != null ? __create(__getProtoOf(mod)) : {};
  const to = isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", { value: mod, enumerable: true }) : target;
  if (mod && typeof mod === "object" || typeof mod === "function") {
    for (let key of __getOwnPropNames(mod))
      if (!__hasOwnProp.call(to, key))
        __defProp(to, key, {
          get: __accessProp.bind(mod, key),
          enumerable: true
        });
  }
  if (canCache)
    cache.set(mod, to);
  return to;
};
var __commonJS = (cb, mod) => () => (mod || cb((mod = { exports: {} }).exports, mod), mod.exports);

// node_modules/graphology-utils/is-graph.js
var require_is_graph = __commonJS(function(exports, module) {
  module.exports = function isGraph(value) {
    return value !== null && typeof value === "object" && typeof value.addUndirectedEdgeWithKey === "function" && typeof value.dropNode === "function" && typeof value.multi === "boolean";
  };
});

// node_modules/graphology-utils/getters.js
var require_getters = __commonJS(function(exports) {
  function coerceWeight(value) {
    if (typeof value !== "number" || isNaN(value))
      return 1;
    return value;
  }
  function createNodeValueGetter(nameOrFunction, defaultValue) {
    var getter = {};
    var coerceToDefault = function(v) {
      if (typeof v === "undefined")
        return defaultValue;
      return v;
    };
    if (typeof defaultValue === "function")
      coerceToDefault = defaultValue;
    var get = function(attributes) {
      return coerceToDefault(attributes[nameOrFunction]);
    };
    var returnDefault = function() {
      return coerceToDefault(undefined);
    };
    if (typeof nameOrFunction === "string") {
      getter.fromAttributes = get;
      getter.fromGraph = function(graph, node) {
        return get(graph.getNodeAttributes(node));
      };
      getter.fromEntry = function(node, attributes) {
        return get(attributes);
      };
    } else if (typeof nameOrFunction === "function") {
      getter.fromAttributes = function() {
        throw new Error("graphology-utils/getters/createNodeValueGetter: irrelevant usage.");
      };
      getter.fromGraph = function(graph, node) {
        return coerceToDefault(nameOrFunction(node, graph.getNodeAttributes(node)));
      };
      getter.fromEntry = function(node, attributes) {
        return coerceToDefault(nameOrFunction(node, attributes));
      };
    } else {
      getter.fromAttributes = returnDefault;
      getter.fromGraph = returnDefault;
      getter.fromEntry = returnDefault;
    }
    return getter;
  }
  function createEdgeValueGetter(nameOrFunction, defaultValue) {
    var getter = {};
    var coerceToDefault = function(v) {
      if (typeof v === "undefined")
        return defaultValue;
      return v;
    };
    if (typeof defaultValue === "function")
      coerceToDefault = defaultValue;
    var get = function(attributes) {
      return coerceToDefault(attributes[nameOrFunction]);
    };
    var returnDefault = function() {
      return coerceToDefault(undefined);
    };
    if (typeof nameOrFunction === "string") {
      getter.fromAttributes = get;
      getter.fromGraph = function(graph, edge) {
        return get(graph.getEdgeAttributes(edge));
      };
      getter.fromEntry = function(edge, attributes) {
        return get(attributes);
      };
      getter.fromPartialEntry = getter.fromEntry;
      getter.fromMinimalEntry = getter.fromEntry;
    } else if (typeof nameOrFunction === "function") {
      getter.fromAttributes = function() {
        throw new Error("graphology-utils/getters/createEdgeValueGetter: irrelevant usage.");
      };
      getter.fromGraph = function(graph, edge) {
        var extremities = graph.extremities(edge);
        return coerceToDefault(nameOrFunction(edge, graph.getEdgeAttributes(edge), extremities[0], extremities[1], graph.getNodeAttributes(extremities[0]), graph.getNodeAttributes(extremities[1]), graph.isUndirected(edge)));
      };
      getter.fromEntry = function(e, a, s, t, sa, ta, u) {
        return coerceToDefault(nameOrFunction(e, a, s, t, sa, ta, u));
      };
      getter.fromPartialEntry = function(e, a, s, t) {
        return coerceToDefault(nameOrFunction(e, a, s, t));
      };
      getter.fromMinimalEntry = function(e, a) {
        return coerceToDefault(nameOrFunction(e, a));
      };
    } else {
      getter.fromAttributes = returnDefault;
      getter.fromGraph = returnDefault;
      getter.fromEntry = returnDefault;
      getter.fromMinimalEntry = returnDefault;
    }
    return getter;
  }
  exports.createNodeValueGetter = createNodeValueGetter;
  exports.createEdgeValueGetter = createEdgeValueGetter;
  exports.createEdgeWeightGetter = function(name) {
    return createEdgeValueGetter(name, coerceWeight);
  };
});

// node_modules/graphology-layout-forceatlas2/iterate.js
var require_iterate = __commonJS(function(exports, module) {
  var NODE_X = 0;
  var NODE_Y = 1;
  var NODE_DX = 2;
  var NODE_DY = 3;
  var NODE_OLD_DX = 4;
  var NODE_OLD_DY = 5;
  var NODE_MASS = 6;
  var NODE_CONVERGENCE = 7;
  var NODE_SIZE = 8;
  var NODE_FIXED = 9;
  var EDGE_SOURCE = 0;
  var EDGE_TARGET = 1;
  var EDGE_WEIGHT = 2;
  var REGION_NODE = 0;
  var REGION_CENTER_X = 1;
  var REGION_CENTER_Y = 2;
  var REGION_SIZE = 3;
  var REGION_NEXT_SIBLING = 4;
  var REGION_FIRST_CHILD = 5;
  var REGION_MASS = 6;
  var REGION_MASS_CENTER_X = 7;
  var REGION_MASS_CENTER_Y = 8;
  var SUBDIVISION_ATTEMPTS = 3;
  var PPN = 10;
  var PPE = 3;
  var PPR = 9;
  var MAX_FORCE = 10;
  module.exports = function iterate(options, NodeMatrix, EdgeMatrix) {
    var l, r, n, n1, n2, rn, e, w, g, s;
    var order = NodeMatrix.length, size = EdgeMatrix.length;
    var adjustSizes = options.adjustSizes;
    var thetaSquared = options.barnesHutTheta * options.barnesHutTheta;
    var outboundAttCompensation, coefficient, xDist, yDist, ewc, distance, factor;
    var RegionMatrix = [];
    for (n = 0;n < order; n += PPN) {
      NodeMatrix[n + NODE_OLD_DX] = NodeMatrix[n + NODE_DX];
      NodeMatrix[n + NODE_OLD_DY] = NodeMatrix[n + NODE_DY];
      NodeMatrix[n + NODE_DX] = 0;
      NodeMatrix[n + NODE_DY] = 0;
    }
    if (options.outboundAttractionDistribution) {
      outboundAttCompensation = 0;
      for (n = 0;n < order; n += PPN) {
        outboundAttCompensation += NodeMatrix[n + NODE_MASS];
      }
      outboundAttCompensation /= order / PPN;
    }
    if (options.barnesHutOptimize) {
      var minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity, q, q2, subdivisionAttempts;
      for (n = 0;n < order; n += PPN) {
        minX = Math.min(minX, NodeMatrix[n + NODE_X]);
        maxX = Math.max(maxX, NodeMatrix[n + NODE_X]);
        minY = Math.min(minY, NodeMatrix[n + NODE_Y]);
        maxY = Math.max(maxY, NodeMatrix[n + NODE_Y]);
      }
      var dx = maxX - minX, dy = maxY - minY;
      if (dx > dy) {
        minY -= (dx - dy) / 2;
        maxY = minY + dx;
      } else {
        minX -= (dy - dx) / 2;
        maxX = minX + dy;
      }
      RegionMatrix[0 + REGION_NODE] = -1;
      RegionMatrix[0 + REGION_CENTER_X] = (minX + maxX) / 2;
      RegionMatrix[0 + REGION_CENTER_Y] = (minY + maxY) / 2;
      RegionMatrix[0 + REGION_SIZE] = Math.max(maxX - minX, maxY - minY);
      RegionMatrix[0 + REGION_NEXT_SIBLING] = -1;
      RegionMatrix[0 + REGION_FIRST_CHILD] = -1;
      RegionMatrix[0 + REGION_MASS] = 0;
      RegionMatrix[0 + REGION_MASS_CENTER_X] = 0;
      RegionMatrix[0 + REGION_MASS_CENTER_Y] = 0;
      l = 1;
      for (n = 0;n < order; n += PPN) {
        r = 0;
        subdivisionAttempts = SUBDIVISION_ATTEMPTS;
        while (true) {
          if (RegionMatrix[r + REGION_FIRST_CHILD] >= 0) {
            if (NodeMatrix[n + NODE_X] < RegionMatrix[r + REGION_CENTER_X]) {
              if (NodeMatrix[n + NODE_Y] < RegionMatrix[r + REGION_CENTER_Y]) {
                q = RegionMatrix[r + REGION_FIRST_CHILD];
              } else {
                q = RegionMatrix[r + REGION_FIRST_CHILD] + PPR;
              }
            } else {
              if (NodeMatrix[n + NODE_Y] < RegionMatrix[r + REGION_CENTER_Y]) {
                q = RegionMatrix[r + REGION_FIRST_CHILD] + PPR * 2;
              } else {
                q = RegionMatrix[r + REGION_FIRST_CHILD] + PPR * 3;
              }
            }
            RegionMatrix[r + REGION_MASS_CENTER_X] = (RegionMatrix[r + REGION_MASS_CENTER_X] * RegionMatrix[r + REGION_MASS] + NodeMatrix[n + NODE_X] * NodeMatrix[n + NODE_MASS]) / (RegionMatrix[r + REGION_MASS] + NodeMatrix[n + NODE_MASS]);
            RegionMatrix[r + REGION_MASS_CENTER_Y] = (RegionMatrix[r + REGION_MASS_CENTER_Y] * RegionMatrix[r + REGION_MASS] + NodeMatrix[n + NODE_Y] * NodeMatrix[n + NODE_MASS]) / (RegionMatrix[r + REGION_MASS] + NodeMatrix[n + NODE_MASS]);
            RegionMatrix[r + REGION_MASS] += NodeMatrix[n + NODE_MASS];
            r = q;
            continue;
          } else {
            if (RegionMatrix[r + REGION_NODE] < 0) {
              RegionMatrix[r + REGION_NODE] = n;
              break;
            } else {
              RegionMatrix[r + REGION_FIRST_CHILD] = l * PPR;
              w = RegionMatrix[r + REGION_SIZE] / 2;
              g = RegionMatrix[r + REGION_FIRST_CHILD];
              RegionMatrix[g + REGION_NODE] = -1;
              RegionMatrix[g + REGION_CENTER_X] = RegionMatrix[r + REGION_CENTER_X] - w;
              RegionMatrix[g + REGION_CENTER_Y] = RegionMatrix[r + REGION_CENTER_Y] - w;
              RegionMatrix[g + REGION_SIZE] = w;
              RegionMatrix[g + REGION_NEXT_SIBLING] = g + PPR;
              RegionMatrix[g + REGION_FIRST_CHILD] = -1;
              RegionMatrix[g + REGION_MASS] = 0;
              RegionMatrix[g + REGION_MASS_CENTER_X] = 0;
              RegionMatrix[g + REGION_MASS_CENTER_Y] = 0;
              g += PPR;
              RegionMatrix[g + REGION_NODE] = -1;
              RegionMatrix[g + REGION_CENTER_X] = RegionMatrix[r + REGION_CENTER_X] - w;
              RegionMatrix[g + REGION_CENTER_Y] = RegionMatrix[r + REGION_CENTER_Y] + w;
              RegionMatrix[g + REGION_SIZE] = w;
              RegionMatrix[g + REGION_NEXT_SIBLING] = g + PPR;
              RegionMatrix[g + REGION_FIRST_CHILD] = -1;
              RegionMatrix[g + REGION_MASS] = 0;
              RegionMatrix[g + REGION_MASS_CENTER_X] = 0;
              RegionMatrix[g + REGION_MASS_CENTER_Y] = 0;
              g += PPR;
              RegionMatrix[g + REGION_NODE] = -1;
              RegionMatrix[g + REGION_CENTER_X] = RegionMatrix[r + REGION_CENTER_X] + w;
              RegionMatrix[g + REGION_CENTER_Y] = RegionMatrix[r + REGION_CENTER_Y] - w;
              RegionMatrix[g + REGION_SIZE] = w;
              RegionMatrix[g + REGION_NEXT_SIBLING] = g + PPR;
              RegionMatrix[g + REGION_FIRST_CHILD] = -1;
              RegionMatrix[g + REGION_MASS] = 0;
              RegionMatrix[g + REGION_MASS_CENTER_X] = 0;
              RegionMatrix[g + REGION_MASS_CENTER_Y] = 0;
              g += PPR;
              RegionMatrix[g + REGION_NODE] = -1;
              RegionMatrix[g + REGION_CENTER_X] = RegionMatrix[r + REGION_CENTER_X] + w;
              RegionMatrix[g + REGION_CENTER_Y] = RegionMatrix[r + REGION_CENTER_Y] + w;
              RegionMatrix[g + REGION_SIZE] = w;
              RegionMatrix[g + REGION_NEXT_SIBLING] = RegionMatrix[r + REGION_NEXT_SIBLING];
              RegionMatrix[g + REGION_FIRST_CHILD] = -1;
              RegionMatrix[g + REGION_MASS] = 0;
              RegionMatrix[g + REGION_MASS_CENTER_X] = 0;
              RegionMatrix[g + REGION_MASS_CENTER_Y] = 0;
              l += 4;
              if (NodeMatrix[RegionMatrix[r + REGION_NODE] + NODE_X] < RegionMatrix[r + REGION_CENTER_X]) {
                if (NodeMatrix[RegionMatrix[r + REGION_NODE] + NODE_Y] < RegionMatrix[r + REGION_CENTER_Y]) {
                  q = RegionMatrix[r + REGION_FIRST_CHILD];
                } else {
                  q = RegionMatrix[r + REGION_FIRST_CHILD] + PPR;
                }
              } else {
                if (NodeMatrix[RegionMatrix[r + REGION_NODE] + NODE_Y] < RegionMatrix[r + REGION_CENTER_Y]) {
                  q = RegionMatrix[r + REGION_FIRST_CHILD] + PPR * 2;
                } else {
                  q = RegionMatrix[r + REGION_FIRST_CHILD] + PPR * 3;
                }
              }
              RegionMatrix[r + REGION_MASS] = NodeMatrix[RegionMatrix[r + REGION_NODE] + NODE_MASS];
              RegionMatrix[r + REGION_MASS_CENTER_X] = NodeMatrix[RegionMatrix[r + REGION_NODE] + NODE_X];
              RegionMatrix[r + REGION_MASS_CENTER_Y] = NodeMatrix[RegionMatrix[r + REGION_NODE] + NODE_Y];
              RegionMatrix[q + REGION_NODE] = RegionMatrix[r + REGION_NODE];
              RegionMatrix[r + REGION_NODE] = -1;
              if (NodeMatrix[n + NODE_X] < RegionMatrix[r + REGION_CENTER_X]) {
                if (NodeMatrix[n + NODE_Y] < RegionMatrix[r + REGION_CENTER_Y]) {
                  q2 = RegionMatrix[r + REGION_FIRST_CHILD];
                } else {
                  q2 = RegionMatrix[r + REGION_FIRST_CHILD] + PPR;
                }
              } else {
                if (NodeMatrix[n + NODE_Y] < RegionMatrix[r + REGION_CENTER_Y]) {
                  q2 = RegionMatrix[r + REGION_FIRST_CHILD] + PPR * 2;
                } else {
                  q2 = RegionMatrix[r + REGION_FIRST_CHILD] + PPR * 3;
                }
              }
              if (q === q2) {
                if (subdivisionAttempts--) {
                  r = q;
                  continue;
                } else {
                  subdivisionAttempts = SUBDIVISION_ATTEMPTS;
                  break;
                }
              }
              RegionMatrix[q2 + REGION_NODE] = n;
              break;
            }
          }
        }
      }
    }
    if (options.barnesHutOptimize) {
      coefficient = options.scalingRatio;
      for (n = 0;n < order; n += PPN) {
        r = 0;
        while (true) {
          if (RegionMatrix[r + REGION_FIRST_CHILD] >= 0) {
            distance = Math.pow(NodeMatrix[n + NODE_X] - RegionMatrix[r + REGION_MASS_CENTER_X], 2) + Math.pow(NodeMatrix[n + NODE_Y] - RegionMatrix[r + REGION_MASS_CENTER_Y], 2);
            s = RegionMatrix[r + REGION_SIZE];
            if (4 * s * s / distance < thetaSquared) {
              xDist = NodeMatrix[n + NODE_X] - RegionMatrix[r + REGION_MASS_CENTER_X];
              yDist = NodeMatrix[n + NODE_Y] - RegionMatrix[r + REGION_MASS_CENTER_Y];
              if (adjustSizes === true) {
                if (distance > 0) {
                  factor = coefficient * NodeMatrix[n + NODE_MASS] * RegionMatrix[r + REGION_MASS] / distance;
                  NodeMatrix[n + NODE_DX] += xDist * factor;
                  NodeMatrix[n + NODE_DY] += yDist * factor;
                } else if (distance < 0) {
                  factor = -coefficient * NodeMatrix[n + NODE_MASS] * RegionMatrix[r + REGION_MASS] / Math.sqrt(distance);
                  NodeMatrix[n + NODE_DX] += xDist * factor;
                  NodeMatrix[n + NODE_DY] += yDist * factor;
                }
              } else {
                if (distance > 0) {
                  factor = coefficient * NodeMatrix[n + NODE_MASS] * RegionMatrix[r + REGION_MASS] / distance;
                  NodeMatrix[n + NODE_DX] += xDist * factor;
                  NodeMatrix[n + NODE_DY] += yDist * factor;
                }
              }
              r = RegionMatrix[r + REGION_NEXT_SIBLING];
              if (r < 0)
                break;
              continue;
            } else {
              r = RegionMatrix[r + REGION_FIRST_CHILD];
              continue;
            }
          } else {
            rn = RegionMatrix[r + REGION_NODE];
            if (rn >= 0 && rn !== n) {
              xDist = NodeMatrix[n + NODE_X] - NodeMatrix[rn + NODE_X];
              yDist = NodeMatrix[n + NODE_Y] - NodeMatrix[rn + NODE_Y];
              distance = xDist * xDist + yDist * yDist;
              if (adjustSizes === true) {
                if (distance > 0) {
                  factor = coefficient * NodeMatrix[n + NODE_MASS] * NodeMatrix[rn + NODE_MASS] / distance;
                  NodeMatrix[n + NODE_DX] += xDist * factor;
                  NodeMatrix[n + NODE_DY] += yDist * factor;
                } else if (distance < 0) {
                  factor = -coefficient * NodeMatrix[n + NODE_MASS] * NodeMatrix[rn + NODE_MASS] / Math.sqrt(distance);
                  NodeMatrix[n + NODE_DX] += xDist * factor;
                  NodeMatrix[n + NODE_DY] += yDist * factor;
                }
              } else {
                if (distance > 0) {
                  factor = coefficient * NodeMatrix[n + NODE_MASS] * NodeMatrix[rn + NODE_MASS] / distance;
                  NodeMatrix[n + NODE_DX] += xDist * factor;
                  NodeMatrix[n + NODE_DY] += yDist * factor;
                }
              }
            }
            r = RegionMatrix[r + REGION_NEXT_SIBLING];
            if (r < 0)
              break;
            continue;
          }
        }
      }
    } else {
      coefficient = options.scalingRatio;
      for (n1 = 0;n1 < order; n1 += PPN) {
        for (n2 = 0;n2 < n1; n2 += PPN) {
          xDist = NodeMatrix[n1 + NODE_X] - NodeMatrix[n2 + NODE_X];
          yDist = NodeMatrix[n1 + NODE_Y] - NodeMatrix[n2 + NODE_Y];
          if (adjustSizes === true) {
            distance = Math.sqrt(xDist * xDist + yDist * yDist) - NodeMatrix[n1 + NODE_SIZE] - NodeMatrix[n2 + NODE_SIZE];
            if (distance > 0) {
              factor = coefficient * NodeMatrix[n1 + NODE_MASS] * NodeMatrix[n2 + NODE_MASS] / distance / distance;
              NodeMatrix[n1 + NODE_DX] += xDist * factor;
              NodeMatrix[n1 + NODE_DY] += yDist * factor;
              NodeMatrix[n2 + NODE_DX] -= xDist * factor;
              NodeMatrix[n2 + NODE_DY] -= yDist * factor;
            } else if (distance < 0) {
              factor = 100 * coefficient * NodeMatrix[n1 + NODE_MASS] * NodeMatrix[n2 + NODE_MASS];
              NodeMatrix[n1 + NODE_DX] += xDist * factor;
              NodeMatrix[n1 + NODE_DY] += yDist * factor;
              NodeMatrix[n2 + NODE_DX] -= xDist * factor;
              NodeMatrix[n2 + NODE_DY] -= yDist * factor;
            }
          } else {
            distance = Math.sqrt(xDist * xDist + yDist * yDist);
            if (distance > 0) {
              factor = coefficient * NodeMatrix[n1 + NODE_MASS] * NodeMatrix[n2 + NODE_MASS] / distance / distance;
              NodeMatrix[n1 + NODE_DX] += xDist * factor;
              NodeMatrix[n1 + NODE_DY] += yDist * factor;
              NodeMatrix[n2 + NODE_DX] -= xDist * factor;
              NodeMatrix[n2 + NODE_DY] -= yDist * factor;
            }
          }
        }
      }
    }
    g = options.gravity / options.scalingRatio;
    coefficient = options.scalingRatio;
    for (n = 0;n < order; n += PPN) {
      factor = 0;
      xDist = NodeMatrix[n + NODE_X];
      yDist = NodeMatrix[n + NODE_Y];
      distance = Math.sqrt(Math.pow(xDist, 2) + Math.pow(yDist, 2));
      if (options.strongGravityMode) {
        if (distance > 0)
          factor = coefficient * NodeMatrix[n + NODE_MASS] * g;
      } else {
        if (distance > 0)
          factor = coefficient * NodeMatrix[n + NODE_MASS] * g / distance;
      }
      NodeMatrix[n + NODE_DX] -= xDist * factor;
      NodeMatrix[n + NODE_DY] -= yDist * factor;
    }
    coefficient = 1 * (options.outboundAttractionDistribution ? outboundAttCompensation : 1);
    for (e = 0;e < size; e += PPE) {
      n1 = EdgeMatrix[e + EDGE_SOURCE];
      n2 = EdgeMatrix[e + EDGE_TARGET];
      w = EdgeMatrix[e + EDGE_WEIGHT];
      ewc = Math.pow(w, options.edgeWeightInfluence);
      xDist = NodeMatrix[n1 + NODE_X] - NodeMatrix[n2 + NODE_X];
      yDist = NodeMatrix[n1 + NODE_Y] - NodeMatrix[n2 + NODE_Y];
      if (adjustSizes === true) {
        distance = Math.sqrt(xDist * xDist + yDist * yDist) - NodeMatrix[n1 + NODE_SIZE] - NodeMatrix[n2 + NODE_SIZE];
        if (options.linLogMode) {
          if (options.outboundAttractionDistribution) {
            if (distance > 0) {
              factor = -coefficient * ewc * Math.log(1 + distance) / distance / NodeMatrix[n1 + NODE_MASS];
            }
          } else {
            if (distance > 0) {
              factor = -coefficient * ewc * Math.log(1 + distance) / distance;
            }
          }
        } else {
          if (options.outboundAttractionDistribution) {
            if (distance > 0) {
              factor = -coefficient * ewc / NodeMatrix[n1 + NODE_MASS];
            }
          } else {
            if (distance > 0) {
              factor = -coefficient * ewc;
            }
          }
        }
      } else {
        distance = Math.sqrt(Math.pow(xDist, 2) + Math.pow(yDist, 2));
        if (options.linLogMode) {
          if (options.outboundAttractionDistribution) {
            if (distance > 0) {
              factor = -coefficient * ewc * Math.log(1 + distance) / distance / NodeMatrix[n1 + NODE_MASS];
            }
          } else {
            if (distance > 0)
              factor = -coefficient * ewc * Math.log(1 + distance) / distance;
          }
        } else {
          if (options.outboundAttractionDistribution) {
            distance = 1;
            factor = -coefficient * ewc / NodeMatrix[n1 + NODE_MASS];
          } else {
            distance = 1;
            factor = -coefficient * ewc;
          }
        }
      }
      if (distance > 0) {
        NodeMatrix[n1 + NODE_DX] += xDist * factor;
        NodeMatrix[n1 + NODE_DY] += yDist * factor;
        NodeMatrix[n2 + NODE_DX] -= xDist * factor;
        NodeMatrix[n2 + NODE_DY] -= yDist * factor;
      }
    }
    var force, swinging, traction, nodespeed, newX, newY;
    if (adjustSizes === true) {
      for (n = 0;n < order; n += PPN) {
        if (NodeMatrix[n + NODE_FIXED] !== 1) {
          force = Math.sqrt(Math.pow(NodeMatrix[n + NODE_DX], 2) + Math.pow(NodeMatrix[n + NODE_DY], 2));
          if (force > MAX_FORCE) {
            NodeMatrix[n + NODE_DX] = NodeMatrix[n + NODE_DX] * MAX_FORCE / force;
            NodeMatrix[n + NODE_DY] = NodeMatrix[n + NODE_DY] * MAX_FORCE / force;
          }
          swinging = NodeMatrix[n + NODE_MASS] * Math.sqrt((NodeMatrix[n + NODE_OLD_DX] - NodeMatrix[n + NODE_DX]) * (NodeMatrix[n + NODE_OLD_DX] - NodeMatrix[n + NODE_DX]) + (NodeMatrix[n + NODE_OLD_DY] - NodeMatrix[n + NODE_DY]) * (NodeMatrix[n + NODE_OLD_DY] - NodeMatrix[n + NODE_DY]));
          traction = Math.sqrt((NodeMatrix[n + NODE_OLD_DX] + NodeMatrix[n + NODE_DX]) * (NodeMatrix[n + NODE_OLD_DX] + NodeMatrix[n + NODE_DX]) + (NodeMatrix[n + NODE_OLD_DY] + NodeMatrix[n + NODE_DY]) * (NodeMatrix[n + NODE_OLD_DY] + NodeMatrix[n + NODE_DY])) / 2;
          nodespeed = 0.1 * Math.log(1 + traction) / (1 + Math.sqrt(swinging));
          newX = NodeMatrix[n + NODE_X] + NodeMatrix[n + NODE_DX] * (nodespeed / options.slowDown);
          NodeMatrix[n + NODE_X] = newX;
          newY = NodeMatrix[n + NODE_Y] + NodeMatrix[n + NODE_DY] * (nodespeed / options.slowDown);
          NodeMatrix[n + NODE_Y] = newY;
        }
      }
    } else {
      for (n = 0;n < order; n += PPN) {
        if (NodeMatrix[n + NODE_FIXED] !== 1) {
          swinging = NodeMatrix[n + NODE_MASS] * Math.sqrt((NodeMatrix[n + NODE_OLD_DX] - NodeMatrix[n + NODE_DX]) * (NodeMatrix[n + NODE_OLD_DX] - NodeMatrix[n + NODE_DX]) + (NodeMatrix[n + NODE_OLD_DY] - NodeMatrix[n + NODE_DY]) * (NodeMatrix[n + NODE_OLD_DY] - NodeMatrix[n + NODE_DY]));
          traction = Math.sqrt((NodeMatrix[n + NODE_OLD_DX] + NodeMatrix[n + NODE_DX]) * (NodeMatrix[n + NODE_OLD_DX] + NodeMatrix[n + NODE_DX]) + (NodeMatrix[n + NODE_OLD_DY] + NodeMatrix[n + NODE_DY]) * (NodeMatrix[n + NODE_OLD_DY] + NodeMatrix[n + NODE_DY])) / 2;
          nodespeed = NodeMatrix[n + NODE_CONVERGENCE] * Math.log(1 + traction) / (1 + Math.sqrt(swinging));
          NodeMatrix[n + NODE_CONVERGENCE] = Math.min(1, Math.sqrt(nodespeed * (Math.pow(NodeMatrix[n + NODE_DX], 2) + Math.pow(NodeMatrix[n + NODE_DY], 2)) / (1 + Math.sqrt(swinging))));
          newX = NodeMatrix[n + NODE_X] + NodeMatrix[n + NODE_DX] * (nodespeed / options.slowDown);
          NodeMatrix[n + NODE_X] = newX;
          newY = NodeMatrix[n + NODE_Y] + NodeMatrix[n + NODE_DY] * (nodespeed / options.slowDown);
          NodeMatrix[n + NODE_Y] = newY;
        }
      }
    }
    return {};
  };
});

// node_modules/graphology-layout-forceatlas2/helpers.js
var require_helpers = __commonJS(function(exports) {
  var PPN = 10;
  var PPE = 3;
  exports.assign = function(target) {
    target = target || {};
    var objects = Array.prototype.slice.call(arguments).slice(1), i, k, l;
    for (i = 0, l = objects.length;i < l; i++) {
      if (!objects[i])
        continue;
      for (k in objects[i])
        target[k] = objects[i][k];
    }
    return target;
  };
  exports.validateSettings = function(settings) {
    if ("linLogMode" in settings && typeof settings.linLogMode !== "boolean")
      return { message: "the `linLogMode` setting should be a boolean." };
    if ("outboundAttractionDistribution" in settings && typeof settings.outboundAttractionDistribution !== "boolean")
      return {
        message: "the `outboundAttractionDistribution` setting should be a boolean."
      };
    if ("adjustSizes" in settings && typeof settings.adjustSizes !== "boolean")
      return { message: "the `adjustSizes` setting should be a boolean." };
    if ("edgeWeightInfluence" in settings && typeof settings.edgeWeightInfluence !== "number")
      return {
        message: "the `edgeWeightInfluence` setting should be a number."
      };
    if ("scalingRatio" in settings && !(typeof settings.scalingRatio === "number" && settings.scalingRatio >= 0))
      return { message: "the `scalingRatio` setting should be a number >= 0." };
    if ("strongGravityMode" in settings && typeof settings.strongGravityMode !== "boolean")
      return { message: "the `strongGravityMode` setting should be a boolean." };
    if ("gravity" in settings && !(typeof settings.gravity === "number" && settings.gravity >= 0))
      return { message: "the `gravity` setting should be a number >= 0." };
    if ("slowDown" in settings && !(typeof settings.slowDown === "number" || settings.slowDown >= 0))
      return { message: "the `slowDown` setting should be a number >= 0." };
    if ("barnesHutOptimize" in settings && typeof settings.barnesHutOptimize !== "boolean")
      return { message: "the `barnesHutOptimize` setting should be a boolean." };
    if ("barnesHutTheta" in settings && !(typeof settings.barnesHutTheta === "number" && settings.barnesHutTheta >= 0))
      return { message: "the `barnesHutTheta` setting should be a number >= 0." };
    return null;
  };
  exports.graphToByteArrays = function(graph, getEdgeWeight) {
    var order = graph.order;
    var size = graph.size;
    var index = {};
    var j;
    var NodeMatrix = new Float32Array(order * PPN);
    var EdgeMatrix = new Float32Array(size * PPE);
    j = 0;
    graph.forEachNode(function(node, attr) {
      index[node] = j;
      NodeMatrix[j] = attr.x;
      NodeMatrix[j + 1] = attr.y;
      NodeMatrix[j + 2] = 0;
      NodeMatrix[j + 3] = 0;
      NodeMatrix[j + 4] = 0;
      NodeMatrix[j + 5] = 0;
      NodeMatrix[j + 6] = 1;
      NodeMatrix[j + 7] = 1;
      NodeMatrix[j + 8] = attr.size || 1;
      NodeMatrix[j + 9] = attr.fixed ? 1 : 0;
      j += PPN;
    });
    j = 0;
    graph.forEachEdge(function(edge, attr, source, target, sa, ta, u) {
      var sj = index[source];
      var tj = index[target];
      var weight = getEdgeWeight(edge, attr, source, target, sa, ta, u);
      NodeMatrix[sj + 6] += weight;
      NodeMatrix[tj + 6] += weight;
      EdgeMatrix[j] = sj;
      EdgeMatrix[j + 1] = tj;
      EdgeMatrix[j + 2] = weight;
      j += PPE;
    });
    return {
      nodes: NodeMatrix,
      edges: EdgeMatrix
    };
  };
  exports.assignLayoutChanges = function(graph, NodeMatrix, outputReducer) {
    var i = 0;
    graph.updateEachNodeAttributes(function(node, attr) {
      attr.x = NodeMatrix[i];
      attr.y = NodeMatrix[i + 1];
      i += PPN;
      return outputReducer ? outputReducer(node, attr) : attr;
    });
  };
  exports.readGraphPositions = function(graph, NodeMatrix) {
    var i = 0;
    graph.forEachNode(function(node, attr) {
      NodeMatrix[i] = attr.x;
      NodeMatrix[i + 1] = attr.y;
      i += PPN;
    });
  };
  exports.collectLayoutChanges = function(graph, NodeMatrix, outputReducer) {
    var nodes = graph.nodes(), positions = {};
    for (var i = 0, j = 0, l = NodeMatrix.length;i < l; i += PPN) {
      if (outputReducer) {
        var newAttr = Object.assign({}, graph.getNodeAttributes(nodes[j]));
        newAttr.x = NodeMatrix[i];
        newAttr.y = NodeMatrix[i + 1];
        newAttr = outputReducer(nodes[j], newAttr);
        positions[nodes[j]] = {
          x: newAttr.x,
          y: newAttr.y
        };
      } else {
        positions[nodes[j]] = {
          x: NodeMatrix[i],
          y: NodeMatrix[i + 1]
        };
      }
      j++;
    }
    return positions;
  };
  exports.createWorker = function createWorker(fn) {
    var xURL = window.URL || window.webkitURL;
    var code = fn.toString();
    var objectUrl = xURL.createObjectURL(new Blob(["(" + code + ").call(this);"], { type: "text/javascript" }));
    var worker = new Worker(objectUrl);
    xURL.revokeObjectURL(objectUrl);
    return worker;
  };
});

// node_modules/graphology-layout-forceatlas2/defaults.js
var require_defaults = __commonJS(function(exports, module) {
  module.exports = {
    linLogMode: false,
    outboundAttractionDistribution: false,
    adjustSizes: false,
    edgeWeightInfluence: 1,
    scalingRatio: 1,
    strongGravityMode: false,
    gravity: 1,
    slowDown: 1,
    barnesHutOptimize: false,
    barnesHutTheta: 0.5
  };
});

// node_modules/graphology-layout-forceatlas2/index.js
var require_graphology_layout_forceatlas2 = __commonJS(function(exports, module) {
  var isGraph = require_is_graph();
  var createEdgeWeightGetter = require_getters().createEdgeWeightGetter;
  var iterate = require_iterate();
  var helpers = require_helpers();
  var DEFAULT_SETTINGS = require_defaults();
  function abstractSynchronousLayout(assign, graph, params) {
    if (!isGraph(graph))
      throw new Error("graphology-layout-forceatlas2: the given graph is not a valid graphology instance.");
    if (typeof params === "number")
      params = { iterations: params };
    var iterations = params.iterations;
    if (typeof iterations !== "number")
      throw new Error("graphology-layout-forceatlas2: invalid number of iterations.");
    if (iterations <= 0)
      throw new Error("graphology-layout-forceatlas2: you should provide a positive number of iterations.");
    var getEdgeWeight = createEdgeWeightGetter("getEdgeWeight" in params ? params.getEdgeWeight : "weight").fromEntry;
    var outputReducer = typeof params.outputReducer === "function" ? params.outputReducer : null;
    var settings = helpers.assign({}, DEFAULT_SETTINGS, params.settings);
    var validationError = helpers.validateSettings(settings);
    if (validationError)
      throw new Error("graphology-layout-forceatlas2: " + validationError.message);
    var matrices = helpers.graphToByteArrays(graph, getEdgeWeight);
    var i;
    for (i = 0;i < iterations; i++)
      iterate(settings, matrices.nodes, matrices.edges);
    if (assign) {
      helpers.assignLayoutChanges(graph, matrices.nodes, outputReducer);
      return;
    }
    return helpers.collectLayoutChanges(graph, matrices.nodes);
  }
  function inferSettings(graph) {
    var order = typeof graph === "number" ? graph : graph.order;
    return {
      barnesHutOptimize: order > 2000,
      strongGravityMode: true,
      gravity: 0.05,
      scalingRatio: 10,
      slowDown: 1 + Math.log(order)
    };
  }
  var synchronousLayout = abstractSynchronousLayout.bind(null, false);
  synchronousLayout.assign = abstractSynchronousLayout.bind(null, true);
  synchronousLayout.inferSettings = inferSettings;
  module.exports = synchronousLayout;
});

// node:events
var SymbolFor = Symbol.for;
var kCapture = Symbol("kCapture");
var kErrorMonitor = SymbolFor("events.errorMonitor");
var kMaxEventTargetListeners = Symbol("events.maxEventTargetListeners");
var kMaxEventTargetListenersWarned = Symbol("events.maxEventTargetListenersWarned");
var kRejection = SymbolFor("nodejs.rejection");
var captureRejectionSymbol = SymbolFor("nodejs.rejection");
var ArrayPrototypeSlice = Array.prototype.slice;
var defaultMaxListeners = 10;
var EventEmitter = function(opts) {
  if (this._events === undefined || this._events === this.__proto__._events)
    this._events = { __proto__: null }, this._eventsCount = 0;
  if (this._maxListeners ??= undefined, this[kCapture] = opts?.captureRejections ? Boolean(opts?.captureRejections) : EventEmitterPrototype[kCapture])
    this.emit = emitWithRejectionCapture;
};
var EventEmitterPrototype = EventEmitter.prototype = {};
EventEmitterPrototype._events = undefined;
EventEmitterPrototype._eventsCount = 0;
EventEmitterPrototype._maxListeners = undefined;
EventEmitterPrototype.setMaxListeners = function(n) {
  return validateNumber(n, "setMaxListeners", 0), this._maxListeners = n, this;
};
EventEmitterPrototype.constructor = EventEmitter;
EventEmitterPrototype.getMaxListeners = function() {
  return this?._maxListeners ?? defaultMaxListeners;
};
function emitError(emitter, args) {
  var { _events: events } = emitter;
  if (args[0] ??= Error("Unhandled error."), !events)
    throw args[0];
  var errorMonitor = events[kErrorMonitor];
  if (errorMonitor)
    for (var handler of ArrayPrototypeSlice.call(errorMonitor))
      handler.apply(emitter, args);
  var handlers = events.error;
  if (!handlers)
    throw args[0];
  for (var handler of ArrayPrototypeSlice.call(handlers))
    handler.apply(emitter, args);
  return true;
}
function addCatch(emitter, promise, type, args) {
  promise.then(undefined, function(err) {
    queueMicrotask(() => emitUnhandledRejectionOrErr(emitter, err, type, args));
  });
}
function emitUnhandledRejectionOrErr(emitter, err, type, args) {
  if (typeof emitter[kRejection] === "function")
    emitter[kRejection](err, type, ...args);
  else
    try {
      emitter[kCapture] = false, emitter.emit("error", err);
    } finally {
      emitter[kCapture] = true;
    }
}
var emitWithoutRejectionCapture = function(type, ...args) {
  if (type === "error")
    return emitError(this, args);
  var { _events: events } = this;
  if (events === undefined)
    return false;
  var handlers = events[type];
  if (handlers === undefined)
    return false;
  let maybeClonedHandlers = handlers.length > 1 ? handlers.slice() : handlers;
  for (let i = 0, { length } = maybeClonedHandlers;i < length; i++) {
    let handler = maybeClonedHandlers[i];
    switch (args.length) {
      case 0:
        handler.call(this);
        break;
      case 1:
        handler.call(this, args[0]);
        break;
      case 2:
        handler.call(this, args[0], args[1]);
        break;
      case 3:
        handler.call(this, args[0], args[1], args[2]);
        break;
      default:
        handler.apply(this, args);
        break;
    }
  }
  return true;
};
var emitWithRejectionCapture = function(type, ...args) {
  if (type === "error")
    return emitError(this, args);
  var { _events: events } = this;
  if (events === undefined)
    return false;
  var handlers = events[type];
  if (handlers === undefined)
    return false;
  let maybeClonedHandlers = handlers.length > 1 ? handlers.slice() : handlers;
  for (let i = 0, { length } = maybeClonedHandlers;i < length; i++) {
    let handler = maybeClonedHandlers[i], result;
    switch (args.length) {
      case 0:
        result = handler.call(this);
        break;
      case 1:
        result = handler.call(this, args[0]);
        break;
      case 2:
        result = handler.call(this, args[0], args[1]);
        break;
      case 3:
        result = handler.call(this, args[0], args[1], args[2]);
        break;
      default:
        result = handler.apply(this, args);
        break;
    }
    if (result !== undefined && typeof result?.then === "function" && result.then === Promise.prototype.then)
      addCatch(this, result, type, args);
  }
  return true;
};
EventEmitterPrototype.emit = emitWithoutRejectionCapture;
EventEmitterPrototype.addListener = function(type, fn) {
  checkListener(fn);
  var events = this._events;
  if (!events)
    events = this._events = { __proto__: null }, this._eventsCount = 0;
  else if (events.newListener)
    this.emit("newListener", type, fn.listener ?? fn);
  var handlers = events[type];
  if (!handlers)
    events[type] = [fn], this._eventsCount++;
  else {
    handlers.push(fn);
    var m = this._maxListeners ?? defaultMaxListeners;
    if (m > 0 && handlers.length > m && !handlers.warned)
      overflowWarning(this, type, handlers);
  }
  return this;
};
EventEmitterPrototype.on = EventEmitterPrototype.addListener;
EventEmitterPrototype.prependListener = function(type, fn) {
  checkListener(fn);
  var events = this._events;
  if (!events)
    events = this._events = { __proto__: null }, this._eventsCount = 0;
  else if (events.newListener)
    this.emit("newListener", type, fn.listener ?? fn);
  var handlers = events[type];
  if (!handlers)
    events[type] = [fn], this._eventsCount++;
  else {
    handlers.unshift(fn);
    var m = this._maxListeners ?? defaultMaxListeners;
    if (m > 0 && handlers.length > m && !handlers.warned)
      overflowWarning(this, type, handlers);
  }
  return this;
};
function overflowWarning(emitter, type, handlers) {
  handlers.warned = true;
  let warn = Error(`Possible EventEmitter memory leak detected. ${handlers.length} ${String(type)} listeners added to [${emitter.constructor.name}]. Use emitter.setMaxListeners() to increase limit`);
  warn.name = "MaxListenersExceededWarning", warn.emitter = emitter, warn.type = type, warn.count = handlers.length, console.warn(warn);
}
function onceWrapper(type, listener, ...args) {
  this.removeListener(type, listener), listener.apply(this, args);
}
EventEmitterPrototype.once = function(type, fn) {
  checkListener(fn);
  let bound = onceWrapper.bind(this, type, fn);
  return bound.listener = fn, this.addListener(type, bound), this;
};
EventEmitterPrototype.prependOnceListener = function(type, fn) {
  checkListener(fn);
  let bound = onceWrapper.bind(this, type, fn);
  return bound.listener = fn, this.prependListener(type, bound), this;
};
EventEmitterPrototype.removeListener = function(type, fn) {
  checkListener(fn);
  var { _events: events } = this;
  if (!events)
    return this;
  var handlers = events[type];
  if (!handlers)
    return this;
  var length = handlers.length;
  let position = -1;
  for (let i = length - 1;i >= 0; i--)
    if (handlers[i] === fn || handlers[i].listener === fn) {
      position = i;
      break;
    }
  if (position < 0)
    return this;
  if (position === 0)
    handlers.shift();
  else
    handlers.splice(position, 1);
  if (handlers.length === 0)
    delete events[type], this._eventsCount--;
  return this;
};
EventEmitterPrototype.off = EventEmitterPrototype.removeListener;
EventEmitterPrototype.removeAllListeners = function(type) {
  var { _events: events } = this;
  if (type && events) {
    if (events[type])
      delete events[type], this._eventsCount--;
  } else
    this._events = { __proto__: null };
  return this;
};
EventEmitterPrototype.listeners = function(type) {
  var { _events: events } = this;
  if (!events)
    return [];
  var handlers = events[type];
  if (!handlers)
    return [];
  return handlers.map((x) => x.listener ?? x);
};
EventEmitterPrototype.rawListeners = function(type) {
  var { _events } = this;
  if (!_events)
    return [];
  var handlers = _events[type];
  if (!handlers)
    return [];
  return handlers.slice();
};
EventEmitterPrototype.listenerCount = function(type) {
  var { _events: events } = this;
  if (!events)
    return 0;
  return events[type]?.length ?? 0;
};
EventEmitterPrototype.eventNames = function() {
  return this._eventsCount > 0 ? Reflect.ownKeys(this._events) : [];
};
EventEmitterPrototype[kCapture] = false;
function once(emitter, type, options) {
  var signal = options?.signal;
  if (validateAbortSignal(signal, "options.signal"), signal?.aborted)
    throw new AbortError(undefined, { cause: signal?.reason });
  return new Promise((resolve, reject) => {
    let errorListener = (err) => {
      if (emitter.removeListener(type, resolver), signal != null)
        eventTargetAgnosticRemoveListener(signal, "abort", abortListener);
      reject(err);
    }, resolver = (...args) => {
      if (typeof emitter.removeListener === "function")
        emitter.removeListener("error", errorListener);
      if (signal != null)
        eventTargetAgnosticRemoveListener(signal, "abort", abortListener);
      resolve(args);
    };
    if (eventTargetAgnosticAddListener(emitter, type, resolver, { once: true }), type !== "error" && typeof emitter.once === "function")
      emitter.once("error", errorListener);
    function abortListener() {
      eventTargetAgnosticRemoveListener(emitter, type, resolver), eventTargetAgnosticRemoveListener(emitter, "error", errorListener), reject(new AbortError(undefined, { cause: signal?.reason }));
    }
    if (signal != null)
      eventTargetAgnosticAddListener(signal, "abort", abortListener, { once: true });
  });
}
function getEventListeners(emitter, type) {
  return emitter.listeners(type);
}
function setMaxListeners(n, ...eventTargets) {
  validateNumber(n, "setMaxListeners", 0);
  var length;
  if (eventTargets && (length = eventTargets.length))
    for (let i = 0;i < length; i++)
      eventTargets[i].setMaxListeners(n);
  else
    defaultMaxListeners = n;
}
function listenerCount(emitter, type) {
  return emitter.listenerCount(type);
}
function eventTargetAgnosticRemoveListener(emitter, name, listener, flags) {
  if (typeof emitter.removeListener === "function")
    emitter.removeListener(name, listener);
  else
    emitter.removeEventListener(name, listener, flags);
}
function eventTargetAgnosticAddListener(emitter, name, listener, flags) {
  if (typeof emitter.on === "function")
    if (flags.once)
      emitter.once(name, listener);
    else
      emitter.on(name, listener);
  else
    emitter.addEventListener(name, listener, flags);
}

class AbortError extends Error {
  constructor(message = "The operation was aborted", options = undefined) {
    if (options !== undefined && typeof options !== "object")
      throw ERR_INVALID_ARG_TYPE("options", "Object", options);
    super(message, options);
    this.code = "ABORT_ERR", this.name = "AbortError";
  }
}
function ERR_INVALID_ARG_TYPE(name, type, value) {
  let err = TypeError(`The "${name}" argument must be of type ${type}. Received ${value}`);
  return err.code = "ERR_INVALID_ARG_TYPE", err;
}
function ERR_OUT_OF_RANGE(name, range, value) {
  let err = RangeError(`The "${name}" argument is out of range. It must be ${range}. Received ${value}`);
  return err.code = "ERR_OUT_OF_RANGE", err;
}
function validateAbortSignal(signal, name) {
  if (signal !== undefined && (signal === null || typeof signal !== "object" || !("aborted" in signal)))
    throw ERR_INVALID_ARG_TYPE(name, "AbortSignal", signal);
}
function validateNumber(value, name, min, max) {
  if (typeof value !== "number")
    throw ERR_INVALID_ARG_TYPE(name, "number", value);
  if (min != null && value < min || max != null && value > max || (min != null || max != null) && Number.isNaN(value))
    throw ERR_OUT_OF_RANGE(name, `${min != null ? `>= ${min}` : ""}${min != null && max != null ? " && " : ""}${max != null ? `<= ${max}` : ""}`, value);
}
function checkListener(listener) {
  if (typeof listener !== "function")
    throw TypeError("The listener must be a function");
}
function validateBoolean(value, name) {
  if (typeof value !== "boolean")
    throw ERR_INVALID_ARG_TYPE(name, "boolean", value);
}
function getMaxListeners(emitterOrTarget) {
  return emitterOrTarget?._maxListeners ?? defaultMaxListeners;
}
function addAbortListener(signal, listener) {
  if (signal === undefined)
    throw ERR_INVALID_ARG_TYPE("signal", "AbortSignal", signal);
  if (validateAbortSignal(signal, "signal"), typeof listener !== "function")
    throw ERR_INVALID_ARG_TYPE("listener", "function", listener);
  let removeEventListener;
  if (signal.aborted)
    queueMicrotask(() => listener());
  else
    signal.addEventListener("abort", listener, { __proto__: null, once: true }), removeEventListener = () => {
      signal.removeEventListener("abort", listener);
    };
  return { __proto__: null, [Symbol.dispose]() {
    removeEventListener?.();
  } };
}
Object.defineProperties(EventEmitter, { captureRejections: { get() {
  return EventEmitterPrototype[kCapture];
}, set(value) {
  validateBoolean(value, "EventEmitter.captureRejections"), EventEmitterPrototype[kCapture] = value;
}, enumerable: true }, defaultMaxListeners: { enumerable: true, get: () => defaultMaxListeners, set: (arg) => {
  validateNumber(arg, "defaultMaxListeners", 0), defaultMaxListeners = arg;
} }, kMaxEventTargetListeners: { value: kMaxEventTargetListeners, enumerable: false, configurable: false, writable: false }, kMaxEventTargetListenersWarned: { value: kMaxEventTargetListenersWarned, enumerable: false, configurable: false, writable: false } });
Object.assign(EventEmitter, { once, getEventListeners, getMaxListeners, setMaxListeners, EventEmitter, usingDomains: false, captureRejectionSymbol, errorMonitor: kErrorMonitor, addAbortListener, init: EventEmitter, listenerCount });

// node_modules/graphology/dist/graphology.mjs
function assignPolyfill() {
  const target = arguments[0];
  for (let i = 1, l = arguments.length;i < l; i++) {
    if (!arguments[i])
      continue;
    for (const k in arguments[i])
      target[k] = arguments[i][k];
  }
  return target;
}
var assign = assignPolyfill;
if (typeof Object.assign === "function")
  assign = Object.assign;
function getMatchingEdge(graph, source, target, type) {
  const sourceData = graph._nodes.get(source);
  let edge = null;
  if (!sourceData)
    return edge;
  if (type === "mixed") {
    edge = sourceData.out && sourceData.out[target] || sourceData.undirected && sourceData.undirected[target];
  } else if (type === "directed") {
    edge = sourceData.out && sourceData.out[target];
  } else {
    edge = sourceData.undirected && sourceData.undirected[target];
  }
  return edge;
}
function isPlainObject(value) {
  return typeof value === "object" && value !== null;
}
function isEmpty(o) {
  let k;
  for (k in o)
    return false;
  return true;
}
function privateProperty(target, name, value) {
  Object.defineProperty(target, name, {
    enumerable: false,
    configurable: false,
    writable: true,
    value
  });
}
function readOnlyProperty(target, name, value) {
  const descriptor = {
    enumerable: true,
    configurable: true
  };
  if (typeof value === "function") {
    descriptor.get = value;
  } else {
    descriptor.value = value;
    descriptor.writable = false;
  }
  Object.defineProperty(target, name, descriptor);
}
function validateHints(hints) {
  if (!isPlainObject(hints))
    return false;
  if (hints.attributes && !Array.isArray(hints.attributes))
    return false;
  return true;
}
function incrementalIdStartingFromRandomByte() {
  let i = Math.floor(Math.random() * 256) & 255;
  return () => {
    return i++;
  };
}
function chain() {
  const iterables = arguments;
  let current = null;
  let i = -1;
  return {
    [Symbol.iterator]() {
      return this;
    },
    next() {
      let step = null;
      do {
        if (current === null) {
          i++;
          if (i >= iterables.length)
            return { done: true };
          current = iterables[i][Symbol.iterator]();
        }
        step = current.next();
        if (step.done) {
          current = null;
          continue;
        }
        break;
      } while (true);
      return step;
    }
  };
}
function emptyIterator() {
  return {
    [Symbol.iterator]() {
      return this;
    },
    next() {
      return { done: true };
    }
  };
}

class GraphError extends Error {
  constructor(message) {
    super();
    this.name = "GraphError";
    this.message = message;
  }
}

class InvalidArgumentsGraphError extends GraphError {
  constructor(message) {
    super(message);
    this.name = "InvalidArgumentsGraphError";
    if (typeof Error.captureStackTrace === "function")
      Error.captureStackTrace(this, InvalidArgumentsGraphError.prototype.constructor);
  }
}

class NotFoundGraphError extends GraphError {
  constructor(message) {
    super(message);
    this.name = "NotFoundGraphError";
    if (typeof Error.captureStackTrace === "function")
      Error.captureStackTrace(this, NotFoundGraphError.prototype.constructor);
  }
}

class UsageGraphError extends GraphError {
  constructor(message) {
    super(message);
    this.name = "UsageGraphError";
    if (typeof Error.captureStackTrace === "function")
      Error.captureStackTrace(this, UsageGraphError.prototype.constructor);
  }
}
function MixedNodeData(key, attributes) {
  this.key = key;
  this.attributes = attributes;
  this.clear();
}
MixedNodeData.prototype.clear = function() {
  this.inDegree = 0;
  this.outDegree = 0;
  this.undirectedDegree = 0;
  this.undirectedLoops = 0;
  this.directedLoops = 0;
  this.in = {};
  this.out = {};
  this.undirected = {};
};
function DirectedNodeData(key, attributes) {
  this.key = key;
  this.attributes = attributes;
  this.clear();
}
DirectedNodeData.prototype.clear = function() {
  this.inDegree = 0;
  this.outDegree = 0;
  this.directedLoops = 0;
  this.in = {};
  this.out = {};
};
function UndirectedNodeData(key, attributes) {
  this.key = key;
  this.attributes = attributes;
  this.clear();
}
UndirectedNodeData.prototype.clear = function() {
  this.undirectedDegree = 0;
  this.undirectedLoops = 0;
  this.undirected = {};
};
function EdgeData(undirected, key, source, target, attributes) {
  this.key = key;
  this.attributes = attributes;
  this.undirected = undirected;
  this.source = source;
  this.target = target;
}
EdgeData.prototype.attach = function() {
  let outKey = "out";
  let inKey = "in";
  if (this.undirected)
    outKey = inKey = "undirected";
  const source = this.source.key;
  const target = this.target.key;
  this.source[outKey][target] = this;
  if (this.undirected && source === target)
    return;
  this.target[inKey][source] = this;
};
EdgeData.prototype.attachMulti = function() {
  let outKey = "out";
  let inKey = "in";
  const source = this.source.key;
  const target = this.target.key;
  if (this.undirected)
    outKey = inKey = "undirected";
  const adj = this.source[outKey];
  const head = adj[target];
  if (typeof head === "undefined") {
    adj[target] = this;
    if (!(this.undirected && source === target)) {
      this.target[inKey][source] = this;
    }
    return;
  }
  head.previous = this;
  this.next = head;
  adj[target] = this;
  this.target[inKey][source] = this;
};
EdgeData.prototype.detach = function() {
  const source = this.source.key;
  const target = this.target.key;
  let outKey = "out";
  let inKey = "in";
  if (this.undirected)
    outKey = inKey = "undirected";
  delete this.source[outKey][target];
  delete this.target[inKey][source];
};
EdgeData.prototype.detachMulti = function() {
  const source = this.source.key;
  const target = this.target.key;
  let outKey = "out";
  let inKey = "in";
  if (this.undirected)
    outKey = inKey = "undirected";
  if (this.previous === undefined) {
    if (this.next === undefined) {
      delete this.source[outKey][target];
      delete this.target[inKey][source];
    } else {
      this.next.previous = undefined;
      this.source[outKey][target] = this.next;
      this.target[inKey][source] = this.next;
    }
  } else {
    this.previous.next = this.next;
    if (this.next !== undefined) {
      this.next.previous = this.previous;
    }
  }
};
var NODE = 0;
var SOURCE = 1;
var TARGET = 2;
var OPPOSITE = 3;
function findRelevantNodeData(graph, method, mode, nodeOrEdge, nameOrEdge, add1, add2) {
  let nodeData, edgeData, arg1, arg2;
  nodeOrEdge = "" + nodeOrEdge;
  if (mode === NODE) {
    nodeData = graph._nodes.get(nodeOrEdge);
    if (!nodeData)
      throw new NotFoundGraphError(`Graph.${method}: could not find the "${nodeOrEdge}" node in the graph.`);
    arg1 = nameOrEdge;
    arg2 = add1;
  } else if (mode === OPPOSITE) {
    nameOrEdge = "" + nameOrEdge;
    edgeData = graph._edges.get(nameOrEdge);
    if (!edgeData)
      throw new NotFoundGraphError(`Graph.${method}: could not find the "${nameOrEdge}" edge in the graph.`);
    const source = edgeData.source.key;
    const target = edgeData.target.key;
    if (nodeOrEdge === source) {
      nodeData = edgeData.target;
    } else if (nodeOrEdge === target) {
      nodeData = edgeData.source;
    } else {
      throw new NotFoundGraphError(`Graph.${method}: the "${nodeOrEdge}" node is not attached to the "${nameOrEdge}" edge (${source}, ${target}).`);
    }
    arg1 = add1;
    arg2 = add2;
  } else {
    edgeData = graph._edges.get(nodeOrEdge);
    if (!edgeData)
      throw new NotFoundGraphError(`Graph.${method}: could not find the "${nodeOrEdge}" edge in the graph.`);
    if (mode === SOURCE) {
      nodeData = edgeData.source;
    } else {
      nodeData = edgeData.target;
    }
    arg1 = nameOrEdge;
    arg2 = add1;
  }
  return [nodeData, arg1, arg2];
}
function attachNodeAttributeGetter(Class, method, mode) {
  Class.prototype[method] = function(nodeOrEdge, nameOrEdge, add1) {
    const [data, name] = findRelevantNodeData(this, method, mode, nodeOrEdge, nameOrEdge, add1);
    return data.attributes[name];
  };
}
function attachNodeAttributesGetter(Class, method, mode) {
  Class.prototype[method] = function(nodeOrEdge, nameOrEdge) {
    const [data] = findRelevantNodeData(this, method, mode, nodeOrEdge, nameOrEdge);
    return data.attributes;
  };
}
function attachNodeAttributeChecker(Class, method, mode) {
  Class.prototype[method] = function(nodeOrEdge, nameOrEdge, add1) {
    const [data, name] = findRelevantNodeData(this, method, mode, nodeOrEdge, nameOrEdge, add1);
    return data.attributes.hasOwnProperty(name);
  };
}
function attachNodeAttributeSetter(Class, method, mode) {
  Class.prototype[method] = function(nodeOrEdge, nameOrEdge, add1, add2) {
    const [data, name, value] = findRelevantNodeData(this, method, mode, nodeOrEdge, nameOrEdge, add1, add2);
    data.attributes[name] = value;
    this.emit("nodeAttributesUpdated", {
      key: data.key,
      type: "set",
      attributes: data.attributes,
      name
    });
    return this;
  };
}
function attachNodeAttributeUpdater(Class, method, mode) {
  Class.prototype[method] = function(nodeOrEdge, nameOrEdge, add1, add2) {
    const [data, name, updater] = findRelevantNodeData(this, method, mode, nodeOrEdge, nameOrEdge, add1, add2);
    if (typeof updater !== "function")
      throw new InvalidArgumentsGraphError(`Graph.${method}: updater should be a function.`);
    const attributes = data.attributes;
    const value = updater(attributes[name]);
    attributes[name] = value;
    this.emit("nodeAttributesUpdated", {
      key: data.key,
      type: "set",
      attributes: data.attributes,
      name
    });
    return this;
  };
}
function attachNodeAttributeRemover(Class, method, mode) {
  Class.prototype[method] = function(nodeOrEdge, nameOrEdge, add1) {
    const [data, name] = findRelevantNodeData(this, method, mode, nodeOrEdge, nameOrEdge, add1);
    delete data.attributes[name];
    this.emit("nodeAttributesUpdated", {
      key: data.key,
      type: "remove",
      attributes: data.attributes,
      name
    });
    return this;
  };
}
function attachNodeAttributesReplacer(Class, method, mode) {
  Class.prototype[method] = function(nodeOrEdge, nameOrEdge, add1) {
    const [data, attributes] = findRelevantNodeData(this, method, mode, nodeOrEdge, nameOrEdge, add1);
    if (!isPlainObject(attributes))
      throw new InvalidArgumentsGraphError(`Graph.${method}: provided attributes are not a plain object.`);
    data.attributes = attributes;
    this.emit("nodeAttributesUpdated", {
      key: data.key,
      type: "replace",
      attributes: data.attributes
    });
    return this;
  };
}
function attachNodeAttributesMerger(Class, method, mode) {
  Class.prototype[method] = function(nodeOrEdge, nameOrEdge, add1) {
    const [data, attributes] = findRelevantNodeData(this, method, mode, nodeOrEdge, nameOrEdge, add1);
    if (!isPlainObject(attributes))
      throw new InvalidArgumentsGraphError(`Graph.${method}: provided attributes are not a plain object.`);
    assign(data.attributes, attributes);
    this.emit("nodeAttributesUpdated", {
      key: data.key,
      type: "merge",
      attributes: data.attributes,
      data: attributes
    });
    return this;
  };
}
function attachNodeAttributesUpdater(Class, method, mode) {
  Class.prototype[method] = function(nodeOrEdge, nameOrEdge, add1) {
    const [data, updater] = findRelevantNodeData(this, method, mode, nodeOrEdge, nameOrEdge, add1);
    if (typeof updater !== "function")
      throw new InvalidArgumentsGraphError(`Graph.${method}: provided updater is not a function.`);
    data.attributes = updater(data.attributes);
    this.emit("nodeAttributesUpdated", {
      key: data.key,
      type: "update",
      attributes: data.attributes
    });
    return this;
  };
}
var NODE_ATTRIBUTES_METHODS = [
  {
    name: (element) => `get${element}Attribute`,
    attacher: attachNodeAttributeGetter
  },
  {
    name: (element) => `get${element}Attributes`,
    attacher: attachNodeAttributesGetter
  },
  {
    name: (element) => `has${element}Attribute`,
    attacher: attachNodeAttributeChecker
  },
  {
    name: (element) => `set${element}Attribute`,
    attacher: attachNodeAttributeSetter
  },
  {
    name: (element) => `update${element}Attribute`,
    attacher: attachNodeAttributeUpdater
  },
  {
    name: (element) => `remove${element}Attribute`,
    attacher: attachNodeAttributeRemover
  },
  {
    name: (element) => `replace${element}Attributes`,
    attacher: attachNodeAttributesReplacer
  },
  {
    name: (element) => `merge${element}Attributes`,
    attacher: attachNodeAttributesMerger
  },
  {
    name: (element) => `update${element}Attributes`,
    attacher: attachNodeAttributesUpdater
  }
];
function attachNodeAttributesMethods(Graph) {
  NODE_ATTRIBUTES_METHODS.forEach(function({ name, attacher }) {
    attacher(Graph, name("Node"), NODE);
    attacher(Graph, name("Source"), SOURCE);
    attacher(Graph, name("Target"), TARGET);
    attacher(Graph, name("Opposite"), OPPOSITE);
  });
}
function attachEdgeAttributeGetter(Class, method, type) {
  Class.prototype[method] = function(element, name) {
    let data;
    if (this.type !== "mixed" && type !== "mixed" && type !== this.type)
      throw new UsageGraphError(`Graph.${method}: cannot find this type of edges in your ${this.type} graph.`);
    if (arguments.length > 2) {
      if (this.multi)
        throw new UsageGraphError(`Graph.${method}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);
      const source = "" + element;
      const target = "" + name;
      name = arguments[2];
      data = getMatchingEdge(this, source, target, type);
      if (!data)
        throw new NotFoundGraphError(`Graph.${method}: could not find an edge for the given path ("${source}" - "${target}").`);
    } else {
      if (type !== "mixed")
        throw new UsageGraphError(`Graph.${method}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);
      element = "" + element;
      data = this._edges.get(element);
      if (!data)
        throw new NotFoundGraphError(`Graph.${method}: could not find the "${element}" edge in the graph.`);
    }
    return data.attributes[name];
  };
}
function attachEdgeAttributesGetter(Class, method, type) {
  Class.prototype[method] = function(element) {
    let data;
    if (this.type !== "mixed" && type !== "mixed" && type !== this.type)
      throw new UsageGraphError(`Graph.${method}: cannot find this type of edges in your ${this.type} graph.`);
    if (arguments.length > 1) {
      if (this.multi)
        throw new UsageGraphError(`Graph.${method}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);
      const source = "" + element, target = "" + arguments[1];
      data = getMatchingEdge(this, source, target, type);
      if (!data)
        throw new NotFoundGraphError(`Graph.${method}: could not find an edge for the given path ("${source}" - "${target}").`);
    } else {
      if (type !== "mixed")
        throw new UsageGraphError(`Graph.${method}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);
      element = "" + element;
      data = this._edges.get(element);
      if (!data)
        throw new NotFoundGraphError(`Graph.${method}: could not find the "${element}" edge in the graph.`);
    }
    return data.attributes;
  };
}
function attachEdgeAttributeChecker(Class, method, type) {
  Class.prototype[method] = function(element, name) {
    let data;
    if (this.type !== "mixed" && type !== "mixed" && type !== this.type)
      throw new UsageGraphError(`Graph.${method}: cannot find this type of edges in your ${this.type} graph.`);
    if (arguments.length > 2) {
      if (this.multi)
        throw new UsageGraphError(`Graph.${method}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);
      const source = "" + element;
      const target = "" + name;
      name = arguments[2];
      data = getMatchingEdge(this, source, target, type);
      if (!data)
        throw new NotFoundGraphError(`Graph.${method}: could not find an edge for the given path ("${source}" - "${target}").`);
    } else {
      if (type !== "mixed")
        throw new UsageGraphError(`Graph.${method}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);
      element = "" + element;
      data = this._edges.get(element);
      if (!data)
        throw new NotFoundGraphError(`Graph.${method}: could not find the "${element}" edge in the graph.`);
    }
    return data.attributes.hasOwnProperty(name);
  };
}
function attachEdgeAttributeSetter(Class, method, type) {
  Class.prototype[method] = function(element, name, value) {
    let data;
    if (this.type !== "mixed" && type !== "mixed" && type !== this.type)
      throw new UsageGraphError(`Graph.${method}: cannot find this type of edges in your ${this.type} graph.`);
    if (arguments.length > 3) {
      if (this.multi)
        throw new UsageGraphError(`Graph.${method}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);
      const source = "" + element;
      const target = "" + name;
      name = arguments[2];
      value = arguments[3];
      data = getMatchingEdge(this, source, target, type);
      if (!data)
        throw new NotFoundGraphError(`Graph.${method}: could not find an edge for the given path ("${source}" - "${target}").`);
    } else {
      if (type !== "mixed")
        throw new UsageGraphError(`Graph.${method}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);
      element = "" + element;
      data = this._edges.get(element);
      if (!data)
        throw new NotFoundGraphError(`Graph.${method}: could not find the "${element}" edge in the graph.`);
    }
    data.attributes[name] = value;
    this.emit("edgeAttributesUpdated", {
      key: data.key,
      type: "set",
      attributes: data.attributes,
      name
    });
    return this;
  };
}
function attachEdgeAttributeUpdater(Class, method, type) {
  Class.prototype[method] = function(element, name, updater) {
    let data;
    if (this.type !== "mixed" && type !== "mixed" && type !== this.type)
      throw new UsageGraphError(`Graph.${method}: cannot find this type of edges in your ${this.type} graph.`);
    if (arguments.length > 3) {
      if (this.multi)
        throw new UsageGraphError(`Graph.${method}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);
      const source = "" + element;
      const target = "" + name;
      name = arguments[2];
      updater = arguments[3];
      data = getMatchingEdge(this, source, target, type);
      if (!data)
        throw new NotFoundGraphError(`Graph.${method}: could not find an edge for the given path ("${source}" - "${target}").`);
    } else {
      if (type !== "mixed")
        throw new UsageGraphError(`Graph.${method}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);
      element = "" + element;
      data = this._edges.get(element);
      if (!data)
        throw new NotFoundGraphError(`Graph.${method}: could not find the "${element}" edge in the graph.`);
    }
    if (typeof updater !== "function")
      throw new InvalidArgumentsGraphError(`Graph.${method}: updater should be a function.`);
    data.attributes[name] = updater(data.attributes[name]);
    this.emit("edgeAttributesUpdated", {
      key: data.key,
      type: "set",
      attributes: data.attributes,
      name
    });
    return this;
  };
}
function attachEdgeAttributeRemover(Class, method, type) {
  Class.prototype[method] = function(element, name) {
    let data;
    if (this.type !== "mixed" && type !== "mixed" && type !== this.type)
      throw new UsageGraphError(`Graph.${method}: cannot find this type of edges in your ${this.type} graph.`);
    if (arguments.length > 2) {
      if (this.multi)
        throw new UsageGraphError(`Graph.${method}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);
      const source = "" + element;
      const target = "" + name;
      name = arguments[2];
      data = getMatchingEdge(this, source, target, type);
      if (!data)
        throw new NotFoundGraphError(`Graph.${method}: could not find an edge for the given path ("${source}" - "${target}").`);
    } else {
      if (type !== "mixed")
        throw new UsageGraphError(`Graph.${method}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);
      element = "" + element;
      data = this._edges.get(element);
      if (!data)
        throw new NotFoundGraphError(`Graph.${method}: could not find the "${element}" edge in the graph.`);
    }
    delete data.attributes[name];
    this.emit("edgeAttributesUpdated", {
      key: data.key,
      type: "remove",
      attributes: data.attributes,
      name
    });
    return this;
  };
}
function attachEdgeAttributesReplacer(Class, method, type) {
  Class.prototype[method] = function(element, attributes) {
    let data;
    if (this.type !== "mixed" && type !== "mixed" && type !== this.type)
      throw new UsageGraphError(`Graph.${method}: cannot find this type of edges in your ${this.type} graph.`);
    if (arguments.length > 2) {
      if (this.multi)
        throw new UsageGraphError(`Graph.${method}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);
      const source = "" + element, target = "" + attributes;
      attributes = arguments[2];
      data = getMatchingEdge(this, source, target, type);
      if (!data)
        throw new NotFoundGraphError(`Graph.${method}: could not find an edge for the given path ("${source}" - "${target}").`);
    } else {
      if (type !== "mixed")
        throw new UsageGraphError(`Graph.${method}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);
      element = "" + element;
      data = this._edges.get(element);
      if (!data)
        throw new NotFoundGraphError(`Graph.${method}: could not find the "${element}" edge in the graph.`);
    }
    if (!isPlainObject(attributes))
      throw new InvalidArgumentsGraphError(`Graph.${method}: provided attributes are not a plain object.`);
    data.attributes = attributes;
    this.emit("edgeAttributesUpdated", {
      key: data.key,
      type: "replace",
      attributes: data.attributes
    });
    return this;
  };
}
function attachEdgeAttributesMerger(Class, method, type) {
  Class.prototype[method] = function(element, attributes) {
    let data;
    if (this.type !== "mixed" && type !== "mixed" && type !== this.type)
      throw new UsageGraphError(`Graph.${method}: cannot find this type of edges in your ${this.type} graph.`);
    if (arguments.length > 2) {
      if (this.multi)
        throw new UsageGraphError(`Graph.${method}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);
      const source = "" + element, target = "" + attributes;
      attributes = arguments[2];
      data = getMatchingEdge(this, source, target, type);
      if (!data)
        throw new NotFoundGraphError(`Graph.${method}: could not find an edge for the given path ("${source}" - "${target}").`);
    } else {
      if (type !== "mixed")
        throw new UsageGraphError(`Graph.${method}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);
      element = "" + element;
      data = this._edges.get(element);
      if (!data)
        throw new NotFoundGraphError(`Graph.${method}: could not find the "${element}" edge in the graph.`);
    }
    if (!isPlainObject(attributes))
      throw new InvalidArgumentsGraphError(`Graph.${method}: provided attributes are not a plain object.`);
    assign(data.attributes, attributes);
    this.emit("edgeAttributesUpdated", {
      key: data.key,
      type: "merge",
      attributes: data.attributes,
      data: attributes
    });
    return this;
  };
}
function attachEdgeAttributesUpdater(Class, method, type) {
  Class.prototype[method] = function(element, updater) {
    let data;
    if (this.type !== "mixed" && type !== "mixed" && type !== this.type)
      throw new UsageGraphError(`Graph.${method}: cannot find this type of edges in your ${this.type} graph.`);
    if (arguments.length > 2) {
      if (this.multi)
        throw new UsageGraphError(`Graph.${method}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);
      const source = "" + element, target = "" + updater;
      updater = arguments[2];
      data = getMatchingEdge(this, source, target, type);
      if (!data)
        throw new NotFoundGraphError(`Graph.${method}: could not find an edge for the given path ("${source}" - "${target}").`);
    } else {
      if (type !== "mixed")
        throw new UsageGraphError(`Graph.${method}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);
      element = "" + element;
      data = this._edges.get(element);
      if (!data)
        throw new NotFoundGraphError(`Graph.${method}: could not find the "${element}" edge in the graph.`);
    }
    if (typeof updater !== "function")
      throw new InvalidArgumentsGraphError(`Graph.${method}: provided updater is not a function.`);
    data.attributes = updater(data.attributes);
    this.emit("edgeAttributesUpdated", {
      key: data.key,
      type: "update",
      attributes: data.attributes
    });
    return this;
  };
}
var EDGE_ATTRIBUTES_METHODS = [
  {
    name: (element) => `get${element}Attribute`,
    attacher: attachEdgeAttributeGetter
  },
  {
    name: (element) => `get${element}Attributes`,
    attacher: attachEdgeAttributesGetter
  },
  {
    name: (element) => `has${element}Attribute`,
    attacher: attachEdgeAttributeChecker
  },
  {
    name: (element) => `set${element}Attribute`,
    attacher: attachEdgeAttributeSetter
  },
  {
    name: (element) => `update${element}Attribute`,
    attacher: attachEdgeAttributeUpdater
  },
  {
    name: (element) => `remove${element}Attribute`,
    attacher: attachEdgeAttributeRemover
  },
  {
    name: (element) => `replace${element}Attributes`,
    attacher: attachEdgeAttributesReplacer
  },
  {
    name: (element) => `merge${element}Attributes`,
    attacher: attachEdgeAttributesMerger
  },
  {
    name: (element) => `update${element}Attributes`,
    attacher: attachEdgeAttributesUpdater
  }
];
function attachEdgeAttributesMethods(Graph) {
  EDGE_ATTRIBUTES_METHODS.forEach(function({ name, attacher }) {
    attacher(Graph, name("Edge"), "mixed");
    attacher(Graph, name("DirectedEdge"), "directed");
    attacher(Graph, name("UndirectedEdge"), "undirected");
  });
}
var EDGES_ITERATION = [
  {
    name: "edges",
    type: "mixed"
  },
  {
    name: "inEdges",
    type: "directed",
    direction: "in"
  },
  {
    name: "outEdges",
    type: "directed",
    direction: "out"
  },
  {
    name: "inboundEdges",
    type: "mixed",
    direction: "in"
  },
  {
    name: "outboundEdges",
    type: "mixed",
    direction: "out"
  },
  {
    name: "directedEdges",
    type: "directed"
  },
  {
    name: "undirectedEdges",
    type: "undirected"
  }
];
function forEachSimple(breakable, object, callback, avoid) {
  let shouldBreak = false;
  for (const k in object) {
    if (k === avoid)
      continue;
    const edgeData = object[k];
    shouldBreak = callback(edgeData.key, edgeData.attributes, edgeData.source.key, edgeData.target.key, edgeData.source.attributes, edgeData.target.attributes, edgeData.undirected);
    if (breakable && shouldBreak)
      return edgeData.key;
  }
  return;
}
function forEachMulti(breakable, object, callback, avoid) {
  let edgeData, source, target;
  let shouldBreak = false;
  for (const k in object) {
    if (k === avoid)
      continue;
    edgeData = object[k];
    do {
      source = edgeData.source;
      target = edgeData.target;
      shouldBreak = callback(edgeData.key, edgeData.attributes, source.key, target.key, source.attributes, target.attributes, edgeData.undirected);
      if (breakable && shouldBreak)
        return edgeData.key;
      edgeData = edgeData.next;
    } while (edgeData !== undefined);
  }
  return;
}
function createIterator(object, avoid) {
  const keys = Object.keys(object);
  const l = keys.length;
  let edgeData;
  let i = 0;
  return {
    [Symbol.iterator]() {
      return this;
    },
    next() {
      do {
        if (!edgeData) {
          if (i >= l)
            return { done: true };
          const k = keys[i++];
          if (k === avoid) {
            edgeData = undefined;
            continue;
          }
          edgeData = object[k];
        } else {
          edgeData = edgeData.next;
        }
      } while (!edgeData);
      return {
        done: false,
        value: {
          edge: edgeData.key,
          attributes: edgeData.attributes,
          source: edgeData.source.key,
          target: edgeData.target.key,
          sourceAttributes: edgeData.source.attributes,
          targetAttributes: edgeData.target.attributes,
          undirected: edgeData.undirected
        }
      };
    }
  };
}
function forEachForKeySimple(breakable, object, k, callback) {
  const edgeData = object[k];
  if (!edgeData)
    return;
  const sourceData = edgeData.source;
  const targetData = edgeData.target;
  if (callback(edgeData.key, edgeData.attributes, sourceData.key, targetData.key, sourceData.attributes, targetData.attributes, edgeData.undirected) && breakable)
    return edgeData.key;
}
function forEachForKeyMulti(breakable, object, k, callback) {
  let edgeData = object[k];
  if (!edgeData)
    return;
  let shouldBreak = false;
  do {
    shouldBreak = callback(edgeData.key, edgeData.attributes, edgeData.source.key, edgeData.target.key, edgeData.source.attributes, edgeData.target.attributes, edgeData.undirected);
    if (breakable && shouldBreak)
      return edgeData.key;
    edgeData = edgeData.next;
  } while (edgeData !== undefined);
  return;
}
function createIteratorForKey(object, k) {
  let edgeData = object[k];
  if (edgeData.next !== undefined) {
    return {
      [Symbol.iterator]() {
        return this;
      },
      next() {
        if (!edgeData)
          return { done: true };
        const value = {
          edge: edgeData.key,
          attributes: edgeData.attributes,
          source: edgeData.source.key,
          target: edgeData.target.key,
          sourceAttributes: edgeData.source.attributes,
          targetAttributes: edgeData.target.attributes,
          undirected: edgeData.undirected
        };
        edgeData = edgeData.next;
        return {
          done: false,
          value
        };
      }
    };
  }
  let done = false;
  return {
    [Symbol.iterator]() {
      return this;
    },
    next() {
      if (done === true)
        return { done: true };
      done = true;
      return {
        done: false,
        value: {
          edge: edgeData.key,
          attributes: edgeData.attributes,
          source: edgeData.source.key,
          target: edgeData.target.key,
          sourceAttributes: edgeData.source.attributes,
          targetAttributes: edgeData.target.attributes,
          undirected: edgeData.undirected
        }
      };
    }
  };
}
function createEdgeArray(graph, type) {
  if (graph.size === 0)
    return [];
  if (type === "mixed" || type === graph.type) {
    return Array.from(graph._edges.keys());
  }
  const size = type === "undirected" ? graph.undirectedSize : graph.directedSize;
  const list = new Array(size), mask = type === "undirected";
  const iterator = graph._edges.values();
  let i = 0;
  let step, data;
  while (step = iterator.next(), step.done !== true) {
    data = step.value;
    if (data.undirected === mask)
      list[i++] = data.key;
  }
  return list;
}
function forEachEdge(breakable, graph, type, callback) {
  if (graph.size === 0)
    return;
  const shouldFilter = type !== "mixed" && type !== graph.type;
  const mask = type === "undirected";
  let step, data;
  let shouldBreak = false;
  const iterator = graph._edges.values();
  while (step = iterator.next(), step.done !== true) {
    data = step.value;
    if (shouldFilter && data.undirected !== mask)
      continue;
    const { key, attributes, source, target } = data;
    shouldBreak = callback(key, attributes, source.key, target.key, source.attributes, target.attributes, data.undirected);
    if (breakable && shouldBreak)
      return key;
  }
  return;
}
function createEdgeIterator(graph, type) {
  if (graph.size === 0)
    return emptyIterator();
  const shouldFilter = type !== "mixed" && type !== graph.type;
  const mask = type === "undirected";
  const iterator = graph._edges.values();
  return {
    [Symbol.iterator]() {
      return this;
    },
    next() {
      let step, data;
      while (true) {
        step = iterator.next();
        if (step.done)
          return step;
        data = step.value;
        if (shouldFilter && data.undirected !== mask)
          continue;
        break;
      }
      const value = {
        edge: data.key,
        attributes: data.attributes,
        source: data.source.key,
        target: data.target.key,
        sourceAttributes: data.source.attributes,
        targetAttributes: data.target.attributes,
        undirected: data.undirected
      };
      return { value, done: false };
    }
  };
}
function forEachEdgeForNode(breakable, multi, type, direction, nodeData, callback) {
  const fn = multi ? forEachMulti : forEachSimple;
  let found;
  if (type !== "undirected") {
    if (direction !== "out") {
      found = fn(breakable, nodeData.in, callback);
      if (breakable && found)
        return found;
    }
    if (direction !== "in") {
      found = fn(breakable, nodeData.out, callback, !direction ? nodeData.key : undefined);
      if (breakable && found)
        return found;
    }
  }
  if (type !== "directed") {
    found = fn(breakable, nodeData.undirected, callback);
    if (breakable && found)
      return found;
  }
  return;
}
function createEdgeArrayForNode(multi, type, direction, nodeData) {
  const edges = [];
  forEachEdgeForNode(false, multi, type, direction, nodeData, function(key) {
    edges.push(key);
  });
  return edges;
}
function createEdgeIteratorForNode(type, direction, nodeData) {
  let iterator = emptyIterator();
  if (type !== "undirected") {
    if (direction !== "out" && typeof nodeData.in !== "undefined")
      iterator = chain(iterator, createIterator(nodeData.in));
    if (direction !== "in" && typeof nodeData.out !== "undefined")
      iterator = chain(iterator, createIterator(nodeData.out, !direction ? nodeData.key : undefined));
  }
  if (type !== "directed" && typeof nodeData.undirected !== "undefined") {
    iterator = chain(iterator, createIterator(nodeData.undirected));
  }
  return iterator;
}
function forEachEdgeForPath(breakable, type, multi, direction, sourceData, target, callback) {
  const fn = multi ? forEachForKeyMulti : forEachForKeySimple;
  let found;
  if (type !== "undirected") {
    if (typeof sourceData.in !== "undefined" && direction !== "out") {
      found = fn(breakable, sourceData.in, target, callback);
      if (breakable && found)
        return found;
    }
    if (typeof sourceData.out !== "undefined" && direction !== "in" && (direction || sourceData.key !== target)) {
      found = fn(breakable, sourceData.out, target, callback);
      if (breakable && found)
        return found;
    }
  }
  if (type !== "directed") {
    if (typeof sourceData.undirected !== "undefined") {
      found = fn(breakable, sourceData.undirected, target, callback);
      if (breakable && found)
        return found;
    }
  }
  return;
}
function createEdgeArrayForPath(type, multi, direction, sourceData, target) {
  const edges = [];
  forEachEdgeForPath(false, type, multi, direction, sourceData, target, function(key) {
    edges.push(key);
  });
  return edges;
}
function createEdgeIteratorForPath(type, direction, sourceData, target) {
  let iterator = emptyIterator();
  if (type !== "undirected") {
    if (typeof sourceData.in !== "undefined" && direction !== "out" && target in sourceData.in)
      iterator = chain(iterator, createIteratorForKey(sourceData.in, target));
    if (typeof sourceData.out !== "undefined" && direction !== "in" && target in sourceData.out && (direction || sourceData.key !== target))
      iterator = chain(iterator, createIteratorForKey(sourceData.out, target));
  }
  if (type !== "directed") {
    if (typeof sourceData.undirected !== "undefined" && target in sourceData.undirected)
      iterator = chain(iterator, createIteratorForKey(sourceData.undirected, target));
  }
  return iterator;
}
function attachEdgeArrayCreator(Class, description) {
  const { name, type, direction } = description;
  Class.prototype[name] = function(source, target) {
    if (type !== "mixed" && this.type !== "mixed" && type !== this.type)
      return [];
    if (!arguments.length)
      return createEdgeArray(this, type);
    if (arguments.length === 1) {
      source = "" + source;
      const nodeData = this._nodes.get(source);
      if (typeof nodeData === "undefined")
        throw new NotFoundGraphError(`Graph.${name}: could not find the "${source}" node in the graph.`);
      return createEdgeArrayForNode(this.multi, type === "mixed" ? this.type : type, direction, nodeData);
    }
    if (arguments.length === 2) {
      source = "" + source;
      target = "" + target;
      const sourceData = this._nodes.get(source);
      if (!sourceData)
        throw new NotFoundGraphError(`Graph.${name}:  could not find the "${source}" source node in the graph.`);
      if (!this._nodes.has(target))
        throw new NotFoundGraphError(`Graph.${name}:  could not find the "${target}" target node in the graph.`);
      return createEdgeArrayForPath(type, this.multi, direction, sourceData, target);
    }
    throw new InvalidArgumentsGraphError(`Graph.${name}: too many arguments (expecting 0, 1 or 2 and got ${arguments.length}).`);
  };
}
function attachForEachEdge(Class, description) {
  const { name, type, direction } = description;
  const forEachName = "forEach" + name[0].toUpperCase() + name.slice(1, -1);
  Class.prototype[forEachName] = function(source, target, callback) {
    if (type !== "mixed" && this.type !== "mixed" && type !== this.type)
      return;
    if (arguments.length === 1) {
      callback = source;
      return forEachEdge(false, this, type, callback);
    }
    if (arguments.length === 2) {
      source = "" + source;
      callback = target;
      const nodeData = this._nodes.get(source);
      if (typeof nodeData === "undefined")
        throw new NotFoundGraphError(`Graph.${forEachName}: could not find the "${source}" node in the graph.`);
      return forEachEdgeForNode(false, this.multi, type === "mixed" ? this.type : type, direction, nodeData, callback);
    }
    if (arguments.length === 3) {
      source = "" + source;
      target = "" + target;
      const sourceData = this._nodes.get(source);
      if (!sourceData)
        throw new NotFoundGraphError(`Graph.${forEachName}:  could not find the "${source}" source node in the graph.`);
      if (!this._nodes.has(target))
        throw new NotFoundGraphError(`Graph.${forEachName}:  could not find the "${target}" target node in the graph.`);
      return forEachEdgeForPath(false, type, this.multi, direction, sourceData, target, callback);
    }
    throw new InvalidArgumentsGraphError(`Graph.${forEachName}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`);
  };
  const mapName = "map" + name[0].toUpperCase() + name.slice(1);
  Class.prototype[mapName] = function() {
    const args = Array.prototype.slice.call(arguments);
    const callback = args.pop();
    let result;
    if (args.length === 0) {
      let length = 0;
      if (type !== "directed")
        length += this.undirectedSize;
      if (type !== "undirected")
        length += this.directedSize;
      result = new Array(length);
      let i = 0;
      args.push((e, ea, s, t, sa, ta, u) => {
        result[i++] = callback(e, ea, s, t, sa, ta, u);
      });
    } else {
      result = [];
      args.push((e, ea, s, t, sa, ta, u) => {
        result.push(callback(e, ea, s, t, sa, ta, u));
      });
    }
    this[forEachName].apply(this, args);
    return result;
  };
  const filterName = "filter" + name[0].toUpperCase() + name.slice(1);
  Class.prototype[filterName] = function() {
    const args = Array.prototype.slice.call(arguments);
    const callback = args.pop();
    const result = [];
    args.push((e, ea, s, t, sa, ta, u) => {
      if (callback(e, ea, s, t, sa, ta, u))
        result.push(e);
    });
    this[forEachName].apply(this, args);
    return result;
  };
  const reduceName = "reduce" + name[0].toUpperCase() + name.slice(1);
  Class.prototype[reduceName] = function() {
    let args = Array.prototype.slice.call(arguments);
    if (args.length < 2 || args.length > 4) {
      throw new InvalidArgumentsGraphError(`Graph.${reduceName}: invalid number of arguments (expecting 2, 3 or 4 and got ${args.length}).`);
    }
    if (typeof args[args.length - 1] === "function" && typeof args[args.length - 2] !== "function") {
      throw new InvalidArgumentsGraphError(`Graph.${reduceName}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`);
    }
    let callback;
    let initialValue;
    if (args.length === 2) {
      callback = args[0];
      initialValue = args[1];
      args = [];
    } else if (args.length === 3) {
      callback = args[1];
      initialValue = args[2];
      args = [args[0]];
    } else if (args.length === 4) {
      callback = args[2];
      initialValue = args[3];
      args = [args[0], args[1]];
    }
    let accumulator = initialValue;
    args.push((e, ea, s, t, sa, ta, u) => {
      accumulator = callback(accumulator, e, ea, s, t, sa, ta, u);
    });
    this[forEachName].apply(this, args);
    return accumulator;
  };
}
function attachFindEdge(Class, description) {
  const { name, type, direction } = description;
  const findEdgeName = "find" + name[0].toUpperCase() + name.slice(1, -1);
  Class.prototype[findEdgeName] = function(source, target, callback) {
    if (type !== "mixed" && this.type !== "mixed" && type !== this.type)
      return false;
    if (arguments.length === 1) {
      callback = source;
      return forEachEdge(true, this, type, callback);
    }
    if (arguments.length === 2) {
      source = "" + source;
      callback = target;
      const nodeData = this._nodes.get(source);
      if (typeof nodeData === "undefined")
        throw new NotFoundGraphError(`Graph.${findEdgeName}: could not find the "${source}" node in the graph.`);
      return forEachEdgeForNode(true, this.multi, type === "mixed" ? this.type : type, direction, nodeData, callback);
    }
    if (arguments.length === 3) {
      source = "" + source;
      target = "" + target;
      const sourceData = this._nodes.get(source);
      if (!sourceData)
        throw new NotFoundGraphError(`Graph.${findEdgeName}:  could not find the "${source}" source node in the graph.`);
      if (!this._nodes.has(target))
        throw new NotFoundGraphError(`Graph.${findEdgeName}:  could not find the "${target}" target node in the graph.`);
      return forEachEdgeForPath(true, type, this.multi, direction, sourceData, target, callback);
    }
    throw new InvalidArgumentsGraphError(`Graph.${findEdgeName}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`);
  };
  const someName = "some" + name[0].toUpperCase() + name.slice(1, -1);
  Class.prototype[someName] = function() {
    const args = Array.prototype.slice.call(arguments);
    const callback = args.pop();
    args.push((e, ea, s, t, sa, ta, u) => {
      return callback(e, ea, s, t, sa, ta, u);
    });
    const found = this[findEdgeName].apply(this, args);
    if (found)
      return true;
    return false;
  };
  const everyName = "every" + name[0].toUpperCase() + name.slice(1, -1);
  Class.prototype[everyName] = function() {
    const args = Array.prototype.slice.call(arguments);
    const callback = args.pop();
    args.push((e, ea, s, t, sa, ta, u) => {
      return !callback(e, ea, s, t, sa, ta, u);
    });
    const found = this[findEdgeName].apply(this, args);
    if (found)
      return false;
    return true;
  };
}
function attachEdgeIteratorCreator(Class, description) {
  const { name: originalName, type, direction } = description;
  const name = originalName.slice(0, -1) + "Entries";
  Class.prototype[name] = function(source, target) {
    if (type !== "mixed" && this.type !== "mixed" && type !== this.type)
      return emptyIterator();
    if (!arguments.length)
      return createEdgeIterator(this, type);
    if (arguments.length === 1) {
      source = "" + source;
      const sourceData = this._nodes.get(source);
      if (!sourceData)
        throw new NotFoundGraphError(`Graph.${name}: could not find the "${source}" node in the graph.`);
      return createEdgeIteratorForNode(type, direction, sourceData);
    }
    if (arguments.length === 2) {
      source = "" + source;
      target = "" + target;
      const sourceData = this._nodes.get(source);
      if (!sourceData)
        throw new NotFoundGraphError(`Graph.${name}:  could not find the "${source}" source node in the graph.`);
      if (!this._nodes.has(target))
        throw new NotFoundGraphError(`Graph.${name}:  could not find the "${target}" target node in the graph.`);
      return createEdgeIteratorForPath(type, direction, sourceData, target);
    }
    throw new InvalidArgumentsGraphError(`Graph.${name}: too many arguments (expecting 0, 1 or 2 and got ${arguments.length}).`);
  };
}
function attachEdgeIterationMethods(Graph) {
  EDGES_ITERATION.forEach((description) => {
    attachEdgeArrayCreator(Graph, description);
    attachForEachEdge(Graph, description);
    attachFindEdge(Graph, description);
    attachEdgeIteratorCreator(Graph, description);
  });
}
var NEIGHBORS_ITERATION = [
  {
    name: "neighbors",
    type: "mixed"
  },
  {
    name: "inNeighbors",
    type: "directed",
    direction: "in"
  },
  {
    name: "outNeighbors",
    type: "directed",
    direction: "out"
  },
  {
    name: "inboundNeighbors",
    type: "mixed",
    direction: "in"
  },
  {
    name: "outboundNeighbors",
    type: "mixed",
    direction: "out"
  },
  {
    name: "directedNeighbors",
    type: "directed"
  },
  {
    name: "undirectedNeighbors",
    type: "undirected"
  }
];
function CompositeSetWrapper() {
  this.A = null;
  this.B = null;
}
CompositeSetWrapper.prototype.wrap = function(set) {
  if (this.A === null)
    this.A = set;
  else if (this.B === null)
    this.B = set;
};
CompositeSetWrapper.prototype.has = function(key) {
  if (this.A !== null && key in this.A)
    return true;
  if (this.B !== null && key in this.B)
    return true;
  return false;
};
function forEachInObjectOnce(breakable, visited, nodeData, object, callback) {
  for (const k in object) {
    const edgeData = object[k];
    const sourceData = edgeData.source;
    const targetData = edgeData.target;
    const neighborData = sourceData === nodeData ? targetData : sourceData;
    if (visited && visited.has(neighborData.key))
      continue;
    const shouldBreak = callback(neighborData.key, neighborData.attributes);
    if (breakable && shouldBreak)
      return neighborData.key;
  }
  return;
}
function forEachNeighbor(breakable, type, direction, nodeData, callback) {
  if (type !== "mixed") {
    if (type === "undirected")
      return forEachInObjectOnce(breakable, null, nodeData, nodeData.undirected, callback);
    if (typeof direction === "string")
      return forEachInObjectOnce(breakable, null, nodeData, nodeData[direction], callback);
  }
  const visited = new CompositeSetWrapper;
  let found;
  if (type !== "undirected") {
    if (direction !== "out") {
      found = forEachInObjectOnce(breakable, null, nodeData, nodeData.in, callback);
      if (breakable && found)
        return found;
      visited.wrap(nodeData.in);
    }
    if (direction !== "in") {
      found = forEachInObjectOnce(breakable, visited, nodeData, nodeData.out, callback);
      if (breakable && found)
        return found;
      visited.wrap(nodeData.out);
    }
  }
  if (type !== "directed") {
    found = forEachInObjectOnce(breakable, visited, nodeData, nodeData.undirected, callback);
    if (breakable && found)
      return found;
  }
  return;
}
function createNeighborArrayForNode(type, direction, nodeData) {
  if (type !== "mixed") {
    if (type === "undirected")
      return Object.keys(nodeData.undirected);
    if (typeof direction === "string")
      return Object.keys(nodeData[direction]);
  }
  const neighbors = [];
  forEachNeighbor(false, type, direction, nodeData, function(key) {
    neighbors.push(key);
  });
  return neighbors;
}
function createDedupedObjectIterator(visited, nodeData, object) {
  const keys = Object.keys(object);
  const l = keys.length;
  let i = 0;
  return {
    [Symbol.iterator]() {
      return this;
    },
    next() {
      let neighborData = null;
      do {
        if (i >= l) {
          if (visited)
            visited.wrap(object);
          return { done: true };
        }
        const edgeData = object[keys[i++]];
        const sourceData = edgeData.source;
        const targetData = edgeData.target;
        neighborData = sourceData === nodeData ? targetData : sourceData;
        if (visited && visited.has(neighborData.key)) {
          neighborData = null;
          continue;
        }
      } while (neighborData === null);
      return {
        done: false,
        value: { neighbor: neighborData.key, attributes: neighborData.attributes }
      };
    }
  };
}
function createNeighborIterator(type, direction, nodeData) {
  if (type !== "mixed") {
    if (type === "undirected")
      return createDedupedObjectIterator(null, nodeData, nodeData.undirected);
    if (typeof direction === "string")
      return createDedupedObjectIterator(null, nodeData, nodeData[direction]);
  }
  let iterator = emptyIterator();
  const visited = new CompositeSetWrapper;
  if (type !== "undirected") {
    if (direction !== "out") {
      iterator = chain(iterator, createDedupedObjectIterator(visited, nodeData, nodeData.in));
    }
    if (direction !== "in") {
      iterator = chain(iterator, createDedupedObjectIterator(visited, nodeData, nodeData.out));
    }
  }
  if (type !== "directed") {
    iterator = chain(iterator, createDedupedObjectIterator(visited, nodeData, nodeData.undirected));
  }
  return iterator;
}
function attachNeighborArrayCreator(Class, description) {
  const { name, type, direction } = description;
  Class.prototype[name] = function(node) {
    if (type !== "mixed" && this.type !== "mixed" && type !== this.type)
      return [];
    node = "" + node;
    const nodeData = this._nodes.get(node);
    if (typeof nodeData === "undefined")
      throw new NotFoundGraphError(`Graph.${name}: could not find the "${node}" node in the graph.`);
    return createNeighborArrayForNode(type === "mixed" ? this.type : type, direction, nodeData);
  };
}
function attachForEachNeighbor(Class, description) {
  const { name, type, direction } = description;
  const forEachName = "forEach" + name[0].toUpperCase() + name.slice(1, -1);
  Class.prototype[forEachName] = function(node, callback) {
    if (type !== "mixed" && this.type !== "mixed" && type !== this.type)
      return;
    node = "" + node;
    const nodeData = this._nodes.get(node);
    if (typeof nodeData === "undefined")
      throw new NotFoundGraphError(`Graph.${forEachName}: could not find the "${node}" node in the graph.`);
    forEachNeighbor(false, type === "mixed" ? this.type : type, direction, nodeData, callback);
  };
  const mapName = "map" + name[0].toUpperCase() + name.slice(1);
  Class.prototype[mapName] = function(node, callback) {
    const result = [];
    this[forEachName](node, (n, a) => {
      result.push(callback(n, a));
    });
    return result;
  };
  const filterName = "filter" + name[0].toUpperCase() + name.slice(1);
  Class.prototype[filterName] = function(node, callback) {
    const result = [];
    this[forEachName](node, (n, a) => {
      if (callback(n, a))
        result.push(n);
    });
    return result;
  };
  const reduceName = "reduce" + name[0].toUpperCase() + name.slice(1);
  Class.prototype[reduceName] = function(node, callback, initialValue) {
    if (arguments.length < 3)
      throw new InvalidArgumentsGraphError(`Graph.${reduceName}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`);
    let accumulator = initialValue;
    this[forEachName](node, (n, a) => {
      accumulator = callback(accumulator, n, a);
    });
    return accumulator;
  };
}
function attachFindNeighbor(Class, description) {
  const { name, type, direction } = description;
  const capitalizedSingular = name[0].toUpperCase() + name.slice(1, -1);
  const findName = "find" + capitalizedSingular;
  Class.prototype[findName] = function(node, callback) {
    if (type !== "mixed" && this.type !== "mixed" && type !== this.type)
      return;
    node = "" + node;
    const nodeData = this._nodes.get(node);
    if (typeof nodeData === "undefined")
      throw new NotFoundGraphError(`Graph.${findName}: could not find the "${node}" node in the graph.`);
    return forEachNeighbor(true, type === "mixed" ? this.type : type, direction, nodeData, callback);
  };
  const someName = "some" + capitalizedSingular;
  Class.prototype[someName] = function(node, callback) {
    const found = this[findName](node, callback);
    if (found)
      return true;
    return false;
  };
  const everyName = "every" + capitalizedSingular;
  Class.prototype[everyName] = function(node, callback) {
    const found = this[findName](node, (n, a) => {
      return !callback(n, a);
    });
    if (found)
      return false;
    return true;
  };
}
function attachNeighborIteratorCreator(Class, description) {
  const { name, type, direction } = description;
  const iteratorName = name.slice(0, -1) + "Entries";
  Class.prototype[iteratorName] = function(node) {
    if (type !== "mixed" && this.type !== "mixed" && type !== this.type)
      return emptyIterator();
    node = "" + node;
    const nodeData = this._nodes.get(node);
    if (typeof nodeData === "undefined")
      throw new NotFoundGraphError(`Graph.${iteratorName}: could not find the "${node}" node in the graph.`);
    return createNeighborIterator(type === "mixed" ? this.type : type, direction, nodeData);
  };
}
function attachNeighborIterationMethods(Graph) {
  NEIGHBORS_ITERATION.forEach((description) => {
    attachNeighborArrayCreator(Graph, description);
    attachForEachNeighbor(Graph, description);
    attachFindNeighbor(Graph, description);
    attachNeighborIteratorCreator(Graph, description);
  });
}
function forEachAdjacency(breakable, assymetric, disconnectedNodes, graph, callback) {
  const iterator = graph._nodes.values();
  const type = graph.type;
  let step, sourceData, neighbor, adj, edgeData, targetData, shouldBreak;
  while (step = iterator.next(), step.done !== true) {
    let hasEdges = false;
    sourceData = step.value;
    if (type !== "undirected") {
      adj = sourceData.out;
      for (neighbor in adj) {
        edgeData = adj[neighbor];
        do {
          targetData = edgeData.target;
          hasEdges = true;
          shouldBreak = callback(sourceData.key, targetData.key, sourceData.attributes, targetData.attributes, edgeData.key, edgeData.attributes, edgeData.undirected);
          if (breakable && shouldBreak)
            return edgeData;
          edgeData = edgeData.next;
        } while (edgeData);
      }
    }
    if (type !== "directed") {
      adj = sourceData.undirected;
      for (neighbor in adj) {
        if (assymetric && sourceData.key > neighbor)
          continue;
        edgeData = adj[neighbor];
        do {
          targetData = edgeData.target;
          if (targetData.key !== neighbor)
            targetData = edgeData.source;
          hasEdges = true;
          shouldBreak = callback(sourceData.key, targetData.key, sourceData.attributes, targetData.attributes, edgeData.key, edgeData.attributes, edgeData.undirected);
          if (breakable && shouldBreak)
            return edgeData;
          edgeData = edgeData.next;
        } while (edgeData);
      }
    }
    if (disconnectedNodes && !hasEdges) {
      shouldBreak = callback(sourceData.key, null, sourceData.attributes, null, null, null, null);
      if (breakable && shouldBreak)
        return null;
    }
  }
  return;
}
function serializeNode(key, data) {
  const serialized = { key };
  if (!isEmpty(data.attributes))
    serialized.attributes = assign({}, data.attributes);
  return serialized;
}
function serializeEdge(type, key, data) {
  const serialized = {
    key,
    source: data.source.key,
    target: data.target.key
  };
  if (!isEmpty(data.attributes))
    serialized.attributes = assign({}, data.attributes);
  if (type === "mixed" && data.undirected)
    serialized.undirected = true;
  return serialized;
}
function validateSerializedNode(value) {
  if (!isPlainObject(value))
    throw new InvalidArgumentsGraphError('Graph.import: invalid serialized node. A serialized node should be a plain object with at least a "key" property.');
  if (!("key" in value))
    throw new InvalidArgumentsGraphError("Graph.import: serialized node is missing its key.");
  if ("attributes" in value && (!isPlainObject(value.attributes) || value.attributes === null))
    throw new InvalidArgumentsGraphError("Graph.import: invalid attributes. Attributes should be a plain object, null or omitted.");
}
function validateSerializedEdge(value) {
  if (!isPlainObject(value))
    throw new InvalidArgumentsGraphError('Graph.import: invalid serialized edge. A serialized edge should be a plain object with at least a "source" & "target" property.');
  if (!("source" in value))
    throw new InvalidArgumentsGraphError("Graph.import: serialized edge is missing its source.");
  if (!("target" in value))
    throw new InvalidArgumentsGraphError("Graph.import: serialized edge is missing its target.");
  if ("attributes" in value && (!isPlainObject(value.attributes) || value.attributes === null))
    throw new InvalidArgumentsGraphError("Graph.import: invalid attributes. Attributes should be a plain object, null or omitted.");
  if ("undirected" in value && typeof value.undirected !== "boolean")
    throw new InvalidArgumentsGraphError("Graph.import: invalid undirectedness information. Undirected should be boolean or omitted.");
}
var INSTANCE_ID = incrementalIdStartingFromRandomByte();
var TYPES = new Set(["directed", "undirected", "mixed"]);
var EMITTER_PROPS = new Set([
  "domain",
  "_events",
  "_eventsCount",
  "_maxListeners"
]);
var EDGE_ADD_METHODS = [
  {
    name: (verb) => `${verb}Edge`,
    generateKey: true
  },
  {
    name: (verb) => `${verb}DirectedEdge`,
    generateKey: true,
    type: "directed"
  },
  {
    name: (verb) => `${verb}UndirectedEdge`,
    generateKey: true,
    type: "undirected"
  },
  {
    name: (verb) => `${verb}EdgeWithKey`
  },
  {
    name: (verb) => `${verb}DirectedEdgeWithKey`,
    type: "directed"
  },
  {
    name: (verb) => `${verb}UndirectedEdgeWithKey`,
    type: "undirected"
  }
];
var DEFAULTS = {
  allowSelfLoops: true,
  multi: false,
  type: "mixed"
};
function addNode(graph, node, attributes) {
  if (attributes && !isPlainObject(attributes))
    throw new InvalidArgumentsGraphError(`Graph.addNode: invalid attributes. Expecting an object but got "${attributes}"`);
  node = "" + node;
  attributes = attributes || {};
  if (graph._nodes.has(node))
    throw new UsageGraphError(`Graph.addNode: the "${node}" node already exist in the graph.`);
  const data = new graph.NodeDataClass(node, attributes);
  graph._nodes.set(node, data);
  graph.emit("nodeAdded", {
    key: node,
    attributes
  });
  return data;
}
function unsafeAddNode(graph, node, attributes) {
  const data = new graph.NodeDataClass(node, attributes);
  graph._nodes.set(node, data);
  graph.emit("nodeAdded", {
    key: node,
    attributes
  });
  return data;
}
function addEdge(graph, name, mustGenerateKey, undirected, edge, source, target, attributes) {
  if (!undirected && graph.type === "undirected")
    throw new UsageGraphError(`Graph.${name}: you cannot add a directed edge to an undirected graph. Use the #.addEdge or #.addUndirectedEdge instead.`);
  if (undirected && graph.type === "directed")
    throw new UsageGraphError(`Graph.${name}: you cannot add an undirected edge to a directed graph. Use the #.addEdge or #.addDirectedEdge instead.`);
  if (attributes && !isPlainObject(attributes))
    throw new InvalidArgumentsGraphError(`Graph.${name}: invalid attributes. Expecting an object but got "${attributes}"`);
  source = "" + source;
  target = "" + target;
  attributes = attributes || {};
  if (!graph.allowSelfLoops && source === target)
    throw new UsageGraphError(`Graph.${name}: source & target are the same ("${source}"), thus creating a loop explicitly forbidden by this graph 'allowSelfLoops' option set to false.`);
  const sourceData = graph._nodes.get(source), targetData = graph._nodes.get(target);
  if (!sourceData)
    throw new NotFoundGraphError(`Graph.${name}: source node "${source}" not found.`);
  if (!targetData)
    throw new NotFoundGraphError(`Graph.${name}: target node "${target}" not found.`);
  const eventData = {
    key: null,
    undirected,
    source,
    target,
    attributes
  };
  if (mustGenerateKey) {
    edge = graph._edgeKeyGenerator();
  } else {
    edge = "" + edge;
    if (graph._edges.has(edge))
      throw new UsageGraphError(`Graph.${name}: the "${edge}" edge already exists in the graph.`);
  }
  if (!graph.multi && (undirected ? typeof sourceData.undirected[target] !== "undefined" : typeof sourceData.out[target] !== "undefined")) {
    throw new UsageGraphError(`Graph.${name}: an edge linking "${source}" to "${target}" already exists. If you really want to add multiple edges linking those nodes, you should create a multi graph by using the 'multi' option.`);
  }
  const edgeData = new EdgeData(undirected, edge, sourceData, targetData, attributes);
  graph._edges.set(edge, edgeData);
  const isSelfLoop = source === target;
  if (undirected) {
    sourceData.undirectedDegree++;
    targetData.undirectedDegree++;
    if (isSelfLoop) {
      sourceData.undirectedLoops++;
      graph._undirectedSelfLoopCount++;
    }
  } else {
    sourceData.outDegree++;
    targetData.inDegree++;
    if (isSelfLoop) {
      sourceData.directedLoops++;
      graph._directedSelfLoopCount++;
    }
  }
  if (graph.multi)
    edgeData.attachMulti();
  else
    edgeData.attach();
  if (undirected)
    graph._undirectedSize++;
  else
    graph._directedSize++;
  eventData.key = edge;
  graph.emit("edgeAdded", eventData);
  return edge;
}
function mergeEdge(graph, name, mustGenerateKey, undirected, edge, source, target, attributes, asUpdater) {
  if (!undirected && graph.type === "undirected")
    throw new UsageGraphError(`Graph.${name}: you cannot merge/update a directed edge to an undirected graph. Use the #.mergeEdge/#.updateEdge or #.addUndirectedEdge instead.`);
  if (undirected && graph.type === "directed")
    throw new UsageGraphError(`Graph.${name}: you cannot merge/update an undirected edge to a directed graph. Use the #.mergeEdge/#.updateEdge or #.addDirectedEdge instead.`);
  if (attributes) {
    if (asUpdater) {
      if (typeof attributes !== "function")
        throw new InvalidArgumentsGraphError(`Graph.${name}: invalid updater function. Expecting a function but got "${attributes}"`);
    } else {
      if (!isPlainObject(attributes))
        throw new InvalidArgumentsGraphError(`Graph.${name}: invalid attributes. Expecting an object but got "${attributes}"`);
    }
  }
  source = "" + source;
  target = "" + target;
  let updater;
  if (asUpdater) {
    updater = attributes;
    attributes = undefined;
  }
  if (!graph.allowSelfLoops && source === target)
    throw new UsageGraphError(`Graph.${name}: source & target are the same ("${source}"), thus creating a loop explicitly forbidden by this graph 'allowSelfLoops' option set to false.`);
  let sourceData = graph._nodes.get(source);
  let targetData = graph._nodes.get(target);
  let edgeData;
  let alreadyExistingEdgeData;
  if (!mustGenerateKey) {
    edgeData = graph._edges.get(edge);
    if (edgeData) {
      if (edgeData.source.key !== source || edgeData.target.key !== target) {
        if (!undirected || edgeData.source.key !== target || edgeData.target.key !== source) {
          throw new UsageGraphError(`Graph.${name}: inconsistency detected when attempting to merge the "${edge}" edge with "${source}" source & "${target}" target vs. ("${edgeData.source.key}", "${edgeData.target.key}").`);
        }
      }
      alreadyExistingEdgeData = edgeData;
    }
  }
  if (!alreadyExistingEdgeData && !graph.multi && sourceData) {
    alreadyExistingEdgeData = undirected ? sourceData.undirected[target] : sourceData.out[target];
  }
  if (alreadyExistingEdgeData) {
    const info = [alreadyExistingEdgeData.key, false, false, false];
    if (asUpdater ? !updater : !attributes)
      return info;
    if (asUpdater) {
      const oldAttributes = alreadyExistingEdgeData.attributes;
      alreadyExistingEdgeData.attributes = updater(oldAttributes);
      graph.emit("edgeAttributesUpdated", {
        type: "replace",
        key: alreadyExistingEdgeData.key,
        attributes: alreadyExistingEdgeData.attributes
      });
    } else {
      assign(alreadyExistingEdgeData.attributes, attributes);
      graph.emit("edgeAttributesUpdated", {
        type: "merge",
        key: alreadyExistingEdgeData.key,
        attributes: alreadyExistingEdgeData.attributes,
        data: attributes
      });
    }
    return info;
  }
  attributes = attributes || {};
  if (asUpdater && updater)
    attributes = updater(attributes);
  const eventData = {
    key: null,
    undirected,
    source,
    target,
    attributes
  };
  if (mustGenerateKey) {
    edge = graph._edgeKeyGenerator();
  } else {
    edge = "" + edge;
    if (graph._edges.has(edge))
      throw new UsageGraphError(`Graph.${name}: the "${edge}" edge already exists in the graph.`);
  }
  let sourceWasAdded = false;
  let targetWasAdded = false;
  if (!sourceData) {
    sourceData = unsafeAddNode(graph, source, {});
    sourceWasAdded = true;
    if (source === target) {
      targetData = sourceData;
      targetWasAdded = true;
    }
  }
  if (!targetData) {
    targetData = unsafeAddNode(graph, target, {});
    targetWasAdded = true;
  }
  edgeData = new EdgeData(undirected, edge, sourceData, targetData, attributes);
  graph._edges.set(edge, edgeData);
  const isSelfLoop = source === target;
  if (undirected) {
    sourceData.undirectedDegree++;
    targetData.undirectedDegree++;
    if (isSelfLoop) {
      sourceData.undirectedLoops++;
      graph._undirectedSelfLoopCount++;
    }
  } else {
    sourceData.outDegree++;
    targetData.inDegree++;
    if (isSelfLoop) {
      sourceData.directedLoops++;
      graph._directedSelfLoopCount++;
    }
  }
  if (graph.multi)
    edgeData.attachMulti();
  else
    edgeData.attach();
  if (undirected)
    graph._undirectedSize++;
  else
    graph._directedSize++;
  eventData.key = edge;
  graph.emit("edgeAdded", eventData);
  return [edge, true, sourceWasAdded, targetWasAdded];
}
function dropEdgeFromData(graph, edgeData) {
  graph._edges.delete(edgeData.key);
  const { source: sourceData, target: targetData, attributes } = edgeData;
  const undirected = edgeData.undirected;
  const isSelfLoop = sourceData === targetData;
  if (undirected) {
    sourceData.undirectedDegree--;
    targetData.undirectedDegree--;
    if (isSelfLoop) {
      sourceData.undirectedLoops--;
      graph._undirectedSelfLoopCount--;
    }
  } else {
    sourceData.outDegree--;
    targetData.inDegree--;
    if (isSelfLoop) {
      sourceData.directedLoops--;
      graph._directedSelfLoopCount--;
    }
  }
  if (graph.multi)
    edgeData.detachMulti();
  else
    edgeData.detach();
  if (undirected)
    graph._undirectedSize--;
  else
    graph._directedSize--;
  graph.emit("edgeDropped", {
    key: edgeData.key,
    attributes,
    source: sourceData.key,
    target: targetData.key,
    undirected
  });
}

class Graph extends EventEmitter {
  constructor(options) {
    super();
    options = assign({}, DEFAULTS, options);
    if (typeof options.multi !== "boolean")
      throw new InvalidArgumentsGraphError(`Graph.constructor: invalid 'multi' option. Expecting a boolean but got "${options.multi}".`);
    if (!TYPES.has(options.type))
      throw new InvalidArgumentsGraphError(`Graph.constructor: invalid 'type' option. Should be one of "mixed", "directed" or "undirected" but got "${options.type}".`);
    if (typeof options.allowSelfLoops !== "boolean")
      throw new InvalidArgumentsGraphError(`Graph.constructor: invalid 'allowSelfLoops' option. Expecting a boolean but got "${options.allowSelfLoops}".`);
    const NodeDataClass = options.type === "mixed" ? MixedNodeData : options.type === "directed" ? DirectedNodeData : UndirectedNodeData;
    privateProperty(this, "NodeDataClass", NodeDataClass);
    const instancePrefix = "geid_" + INSTANCE_ID() + "_";
    let edgeId = 0;
    const edgeKeyGenerator = () => {
      let availableEdgeKey;
      do {
        availableEdgeKey = instancePrefix + edgeId++;
      } while (this._edges.has(availableEdgeKey));
      return availableEdgeKey;
    };
    privateProperty(this, "_attributes", {});
    privateProperty(this, "_nodes", new Map);
    privateProperty(this, "_edges", new Map);
    privateProperty(this, "_directedSize", 0);
    privateProperty(this, "_undirectedSize", 0);
    privateProperty(this, "_directedSelfLoopCount", 0);
    privateProperty(this, "_undirectedSelfLoopCount", 0);
    privateProperty(this, "_edgeKeyGenerator", edgeKeyGenerator);
    privateProperty(this, "_options", options);
    EMITTER_PROPS.forEach((prop) => privateProperty(this, prop, this[prop]));
    readOnlyProperty(this, "order", () => this._nodes.size);
    readOnlyProperty(this, "size", () => this._edges.size);
    readOnlyProperty(this, "directedSize", () => this._directedSize);
    readOnlyProperty(this, "undirectedSize", () => this._undirectedSize);
    readOnlyProperty(this, "selfLoopCount", () => this._directedSelfLoopCount + this._undirectedSelfLoopCount);
    readOnlyProperty(this, "directedSelfLoopCount", () => this._directedSelfLoopCount);
    readOnlyProperty(this, "undirectedSelfLoopCount", () => this._undirectedSelfLoopCount);
    readOnlyProperty(this, "multi", this._options.multi);
    readOnlyProperty(this, "type", this._options.type);
    readOnlyProperty(this, "allowSelfLoops", this._options.allowSelfLoops);
    readOnlyProperty(this, "implementation", () => "graphology");
  }
  _resetInstanceCounters() {
    this._directedSize = 0;
    this._undirectedSize = 0;
    this._directedSelfLoopCount = 0;
    this._undirectedSelfLoopCount = 0;
  }
  hasNode(node) {
    return this._nodes.has("" + node);
  }
  hasDirectedEdge(source, target) {
    if (this.type === "undirected")
      return false;
    if (arguments.length === 1) {
      const edge = "" + source;
      const edgeData = this._edges.get(edge);
      return !!edgeData && !edgeData.undirected;
    } else if (arguments.length === 2) {
      source = "" + source;
      target = "" + target;
      const nodeData = this._nodes.get(source);
      if (!nodeData)
        return false;
      return nodeData.out.hasOwnProperty(target);
    }
    throw new InvalidArgumentsGraphError(`Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`);
  }
  hasUndirectedEdge(source, target) {
    if (this.type === "directed")
      return false;
    if (arguments.length === 1) {
      const edge = "" + source;
      const edgeData = this._edges.get(edge);
      return !!edgeData && edgeData.undirected;
    } else if (arguments.length === 2) {
      source = "" + source;
      target = "" + target;
      const nodeData = this._nodes.get(source);
      if (!nodeData)
        return false;
      return nodeData.undirected.hasOwnProperty(target);
    }
    throw new InvalidArgumentsGraphError(`Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`);
  }
  hasEdge(source, target) {
    if (arguments.length === 1) {
      const edge = "" + source;
      return this._edges.has(edge);
    } else if (arguments.length === 2) {
      source = "" + source;
      target = "" + target;
      const nodeData = this._nodes.get(source);
      if (!nodeData)
        return false;
      return typeof nodeData.out !== "undefined" && nodeData.out.hasOwnProperty(target) || typeof nodeData.undirected !== "undefined" && nodeData.undirected.hasOwnProperty(target);
    }
    throw new InvalidArgumentsGraphError(`Graph.hasEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`);
  }
  directedEdge(source, target) {
    if (this.type === "undirected")
      return;
    source = "" + source;
    target = "" + target;
    if (this.multi)
      throw new UsageGraphError("Graph.directedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.directedEdges instead.");
    const sourceData = this._nodes.get(source);
    if (!sourceData)
      throw new NotFoundGraphError(`Graph.directedEdge: could not find the "${source}" source node in the graph.`);
    if (!this._nodes.has(target))
      throw new NotFoundGraphError(`Graph.directedEdge: could not find the "${target}" target node in the graph.`);
    const edgeData = sourceData.out && sourceData.out[target] || undefined;
    if (edgeData)
      return edgeData.key;
  }
  undirectedEdge(source, target) {
    if (this.type === "directed")
      return;
    source = "" + source;
    target = "" + target;
    if (this.multi)
      throw new UsageGraphError("Graph.undirectedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.undirectedEdges instead.");
    const sourceData = this._nodes.get(source);
    if (!sourceData)
      throw new NotFoundGraphError(`Graph.undirectedEdge: could not find the "${source}" source node in the graph.`);
    if (!this._nodes.has(target))
      throw new NotFoundGraphError(`Graph.undirectedEdge: could not find the "${target}" target node in the graph.`);
    const edgeData = sourceData.undirected && sourceData.undirected[target] || undefined;
    if (edgeData)
      return edgeData.key;
  }
  edge(source, target) {
    if (this.multi)
      throw new UsageGraphError("Graph.edge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.edges instead.");
    source = "" + source;
    target = "" + target;
    const sourceData = this._nodes.get(source);
    if (!sourceData)
      throw new NotFoundGraphError(`Graph.edge: could not find the "${source}" source node in the graph.`);
    if (!this._nodes.has(target))
      throw new NotFoundGraphError(`Graph.edge: could not find the "${target}" target node in the graph.`);
    const edgeData = sourceData.out && sourceData.out[target] || sourceData.undirected && sourceData.undirected[target] || undefined;
    if (edgeData)
      return edgeData.key;
  }
  areDirectedNeighbors(node, neighbor) {
    node = "" + node;
    neighbor = "" + neighbor;
    const nodeData = this._nodes.get(node);
    if (!nodeData)
      throw new NotFoundGraphError(`Graph.areDirectedNeighbors: could not find the "${node}" node in the graph.`);
    if (this.type === "undirected")
      return false;
    return neighbor in nodeData.in || neighbor in nodeData.out;
  }
  areOutNeighbors(node, neighbor) {
    node = "" + node;
    neighbor = "" + neighbor;
    const nodeData = this._nodes.get(node);
    if (!nodeData)
      throw new NotFoundGraphError(`Graph.areOutNeighbors: could not find the "${node}" node in the graph.`);
    if (this.type === "undirected")
      return false;
    return neighbor in nodeData.out;
  }
  areInNeighbors(node, neighbor) {
    node = "" + node;
    neighbor = "" + neighbor;
    const nodeData = this._nodes.get(node);
    if (!nodeData)
      throw new NotFoundGraphError(`Graph.areInNeighbors: could not find the "${node}" node in the graph.`);
    if (this.type === "undirected")
      return false;
    return neighbor in nodeData.in;
  }
  areUndirectedNeighbors(node, neighbor) {
    node = "" + node;
    neighbor = "" + neighbor;
    const nodeData = this._nodes.get(node);
    if (!nodeData)
      throw new NotFoundGraphError(`Graph.areUndirectedNeighbors: could not find the "${node}" node in the graph.`);
    if (this.type === "directed")
      return false;
    return neighbor in nodeData.undirected;
  }
  areNeighbors(node, neighbor) {
    node = "" + node;
    neighbor = "" + neighbor;
    const nodeData = this._nodes.get(node);
    if (!nodeData)
      throw new NotFoundGraphError(`Graph.areNeighbors: could not find the "${node}" node in the graph.`);
    if (this.type !== "undirected") {
      if (neighbor in nodeData.in || neighbor in nodeData.out)
        return true;
    }
    if (this.type !== "directed") {
      if (neighbor in nodeData.undirected)
        return true;
    }
    return false;
  }
  areInboundNeighbors(node, neighbor) {
    node = "" + node;
    neighbor = "" + neighbor;
    const nodeData = this._nodes.get(node);
    if (!nodeData)
      throw new NotFoundGraphError(`Graph.areInboundNeighbors: could not find the "${node}" node in the graph.`);
    if (this.type !== "undirected") {
      if (neighbor in nodeData.in)
        return true;
    }
    if (this.type !== "directed") {
      if (neighbor in nodeData.undirected)
        return true;
    }
    return false;
  }
  areOutboundNeighbors(node, neighbor) {
    node = "" + node;
    neighbor = "" + neighbor;
    const nodeData = this._nodes.get(node);
    if (!nodeData)
      throw new NotFoundGraphError(`Graph.areOutboundNeighbors: could not find the "${node}" node in the graph.`);
    if (this.type !== "undirected") {
      if (neighbor in nodeData.out)
        return true;
    }
    if (this.type !== "directed") {
      if (neighbor in nodeData.undirected)
        return true;
    }
    return false;
  }
  inDegree(node) {
    node = "" + node;
    const nodeData = this._nodes.get(node);
    if (!nodeData)
      throw new NotFoundGraphError(`Graph.inDegree: could not find the "${node}" node in the graph.`);
    if (this.type === "undirected")
      return 0;
    return nodeData.inDegree;
  }
  outDegree(node) {
    node = "" + node;
    const nodeData = this._nodes.get(node);
    if (!nodeData)
      throw new NotFoundGraphError(`Graph.outDegree: could not find the "${node}" node in the graph.`);
    if (this.type === "undirected")
      return 0;
    return nodeData.outDegree;
  }
  directedDegree(node) {
    node = "" + node;
    const nodeData = this._nodes.get(node);
    if (!nodeData)
      throw new NotFoundGraphError(`Graph.directedDegree: could not find the "${node}" node in the graph.`);
    if (this.type === "undirected")
      return 0;
    return nodeData.inDegree + nodeData.outDegree;
  }
  undirectedDegree(node) {
    node = "" + node;
    const nodeData = this._nodes.get(node);
    if (!nodeData)
      throw new NotFoundGraphError(`Graph.undirectedDegree: could not find the "${node}" node in the graph.`);
    if (this.type === "directed")
      return 0;
    return nodeData.undirectedDegree;
  }
  inboundDegree(node) {
    node = "" + node;
    const nodeData = this._nodes.get(node);
    if (!nodeData)
      throw new NotFoundGraphError(`Graph.inboundDegree: could not find the "${node}" node in the graph.`);
    let degree = 0;
    if (this.type !== "directed") {
      degree += nodeData.undirectedDegree;
    }
    if (this.type !== "undirected") {
      degree += nodeData.inDegree;
    }
    return degree;
  }
  outboundDegree(node) {
    node = "" + node;
    const nodeData = this._nodes.get(node);
    if (!nodeData)
      throw new NotFoundGraphError(`Graph.outboundDegree: could not find the "${node}" node in the graph.`);
    let degree = 0;
    if (this.type !== "directed") {
      degree += nodeData.undirectedDegree;
    }
    if (this.type !== "undirected") {
      degree += nodeData.outDegree;
    }
    return degree;
  }
  degree(node) {
    node = "" + node;
    const nodeData = this._nodes.get(node);
    if (!nodeData)
      throw new NotFoundGraphError(`Graph.degree: could not find the "${node}" node in the graph.`);
    let degree = 0;
    if (this.type !== "directed") {
      degree += nodeData.undirectedDegree;
    }
    if (this.type !== "undirected") {
      degree += nodeData.inDegree + nodeData.outDegree;
    }
    return degree;
  }
  inDegreeWithoutSelfLoops(node) {
    node = "" + node;
    const nodeData = this._nodes.get(node);
    if (!nodeData)
      throw new NotFoundGraphError(`Graph.inDegreeWithoutSelfLoops: could not find the "${node}" node in the graph.`);
    if (this.type === "undirected")
      return 0;
    return nodeData.inDegree - nodeData.directedLoops;
  }
  outDegreeWithoutSelfLoops(node) {
    node = "" + node;
    const nodeData = this._nodes.get(node);
    if (!nodeData)
      throw new NotFoundGraphError(`Graph.outDegreeWithoutSelfLoops: could not find the "${node}" node in the graph.`);
    if (this.type === "undirected")
      return 0;
    return nodeData.outDegree - nodeData.directedLoops;
  }
  directedDegreeWithoutSelfLoops(node) {
    node = "" + node;
    const nodeData = this._nodes.get(node);
    if (!nodeData)
      throw new NotFoundGraphError(`Graph.directedDegreeWithoutSelfLoops: could not find the "${node}" node in the graph.`);
    if (this.type === "undirected")
      return 0;
    return nodeData.inDegree + nodeData.outDegree - nodeData.directedLoops * 2;
  }
  undirectedDegreeWithoutSelfLoops(node) {
    node = "" + node;
    const nodeData = this._nodes.get(node);
    if (!nodeData)
      throw new NotFoundGraphError(`Graph.undirectedDegreeWithoutSelfLoops: could not find the "${node}" node in the graph.`);
    if (this.type === "directed")
      return 0;
    return nodeData.undirectedDegree - nodeData.undirectedLoops * 2;
  }
  inboundDegreeWithoutSelfLoops(node) {
    node = "" + node;
    const nodeData = this._nodes.get(node);
    if (!nodeData)
      throw new NotFoundGraphError(`Graph.inboundDegreeWithoutSelfLoops: could not find the "${node}" node in the graph.`);
    let degree = 0;
    let loops = 0;
    if (this.type !== "directed") {
      degree += nodeData.undirectedDegree;
      loops += nodeData.undirectedLoops * 2;
    }
    if (this.type !== "undirected") {
      degree += nodeData.inDegree;
      loops += nodeData.directedLoops;
    }
    return degree - loops;
  }
  outboundDegreeWithoutSelfLoops(node) {
    node = "" + node;
    const nodeData = this._nodes.get(node);
    if (!nodeData)
      throw new NotFoundGraphError(`Graph.outboundDegreeWithoutSelfLoops: could not find the "${node}" node in the graph.`);
    let degree = 0;
    let loops = 0;
    if (this.type !== "directed") {
      degree += nodeData.undirectedDegree;
      loops += nodeData.undirectedLoops * 2;
    }
    if (this.type !== "undirected") {
      degree += nodeData.outDegree;
      loops += nodeData.directedLoops;
    }
    return degree - loops;
  }
  degreeWithoutSelfLoops(node) {
    node = "" + node;
    const nodeData = this._nodes.get(node);
    if (!nodeData)
      throw new NotFoundGraphError(`Graph.degreeWithoutSelfLoops: could not find the "${node}" node in the graph.`);
    let degree = 0;
    let loops = 0;
    if (this.type !== "directed") {
      degree += nodeData.undirectedDegree;
      loops += nodeData.undirectedLoops * 2;
    }
    if (this.type !== "undirected") {
      degree += nodeData.inDegree + nodeData.outDegree;
      loops += nodeData.directedLoops * 2;
    }
    return degree - loops;
  }
  source(edge) {
    edge = "" + edge;
    const data = this._edges.get(edge);
    if (!data)
      throw new NotFoundGraphError(`Graph.source: could not find the "${edge}" edge in the graph.`);
    return data.source.key;
  }
  target(edge) {
    edge = "" + edge;
    const data = this._edges.get(edge);
    if (!data)
      throw new NotFoundGraphError(`Graph.target: could not find the "${edge}" edge in the graph.`);
    return data.target.key;
  }
  extremities(edge) {
    edge = "" + edge;
    const edgeData = this._edges.get(edge);
    if (!edgeData)
      throw new NotFoundGraphError(`Graph.extremities: could not find the "${edge}" edge in the graph.`);
    return [edgeData.source.key, edgeData.target.key];
  }
  opposite(node, edge) {
    node = "" + node;
    edge = "" + edge;
    const data = this._edges.get(edge);
    if (!data)
      throw new NotFoundGraphError(`Graph.opposite: could not find the "${edge}" edge in the graph.`);
    const source = data.source.key;
    const target = data.target.key;
    if (node === source)
      return target;
    if (node === target)
      return source;
    throw new NotFoundGraphError(`Graph.opposite: the "${node}" node is not attached to the "${edge}" edge (${source}, ${target}).`);
  }
  hasExtremity(edge, node) {
    edge = "" + edge;
    node = "" + node;
    const data = this._edges.get(edge);
    if (!data)
      throw new NotFoundGraphError(`Graph.hasExtremity: could not find the "${edge}" edge in the graph.`);
    return data.source.key === node || data.target.key === node;
  }
  isUndirected(edge) {
    edge = "" + edge;
    const data = this._edges.get(edge);
    if (!data)
      throw new NotFoundGraphError(`Graph.isUndirected: could not find the "${edge}" edge in the graph.`);
    return data.undirected;
  }
  isDirected(edge) {
    edge = "" + edge;
    const data = this._edges.get(edge);
    if (!data)
      throw new NotFoundGraphError(`Graph.isDirected: could not find the "${edge}" edge in the graph.`);
    return !data.undirected;
  }
  isSelfLoop(edge) {
    edge = "" + edge;
    const data = this._edges.get(edge);
    if (!data)
      throw new NotFoundGraphError(`Graph.isSelfLoop: could not find the "${edge}" edge in the graph.`);
    return data.source === data.target;
  }
  addNode(node, attributes) {
    const nodeData = addNode(this, node, attributes);
    return nodeData.key;
  }
  mergeNode(node, attributes) {
    if (attributes && !isPlainObject(attributes))
      throw new InvalidArgumentsGraphError(`Graph.mergeNode: invalid attributes. Expecting an object but got "${attributes}"`);
    node = "" + node;
    attributes = attributes || {};
    let data = this._nodes.get(node);
    if (data) {
      if (attributes) {
        assign(data.attributes, attributes);
        this.emit("nodeAttributesUpdated", {
          type: "merge",
          key: node,
          attributes: data.attributes,
          data: attributes
        });
      }
      return [node, false];
    }
    data = new this.NodeDataClass(node, attributes);
    this._nodes.set(node, data);
    this.emit("nodeAdded", {
      key: node,
      attributes
    });
    return [node, true];
  }
  updateNode(node, updater) {
    if (updater && typeof updater !== "function")
      throw new InvalidArgumentsGraphError(`Graph.updateNode: invalid updater function. Expecting a function but got "${updater}"`);
    node = "" + node;
    let data = this._nodes.get(node);
    if (data) {
      if (updater) {
        const oldAttributes = data.attributes;
        data.attributes = updater(oldAttributes);
        this.emit("nodeAttributesUpdated", {
          type: "replace",
          key: node,
          attributes: data.attributes
        });
      }
      return [node, false];
    }
    const attributes = updater ? updater({}) : {};
    data = new this.NodeDataClass(node, attributes);
    this._nodes.set(node, data);
    this.emit("nodeAdded", {
      key: node,
      attributes
    });
    return [node, true];
  }
  dropNode(node) {
    node = "" + node;
    const nodeData = this._nodes.get(node);
    if (!nodeData)
      throw new NotFoundGraphError(`Graph.dropNode: could not find the "${node}" node in the graph.`);
    let edgeData;
    if (this.type !== "undirected") {
      for (const neighbor in nodeData.out) {
        edgeData = nodeData.out[neighbor];
        do {
          dropEdgeFromData(this, edgeData);
          edgeData = edgeData.next;
        } while (edgeData);
      }
      for (const neighbor in nodeData.in) {
        edgeData = nodeData.in[neighbor];
        do {
          dropEdgeFromData(this, edgeData);
          edgeData = edgeData.next;
        } while (edgeData);
      }
    }
    if (this.type !== "directed") {
      for (const neighbor in nodeData.undirected) {
        edgeData = nodeData.undirected[neighbor];
        do {
          dropEdgeFromData(this, edgeData);
          edgeData = edgeData.next;
        } while (edgeData);
      }
    }
    this._nodes.delete(node);
    this.emit("nodeDropped", {
      key: node,
      attributes: nodeData.attributes
    });
  }
  dropEdge(edge) {
    let edgeData;
    if (arguments.length > 1) {
      const source = "" + arguments[0];
      const target = "" + arguments[1];
      edgeData = getMatchingEdge(this, source, target, this.type);
      if (!edgeData)
        throw new NotFoundGraphError(`Graph.dropEdge: could not find the "${source}" -> "${target}" edge in the graph.`);
    } else {
      edge = "" + edge;
      edgeData = this._edges.get(edge);
      if (!edgeData)
        throw new NotFoundGraphError(`Graph.dropEdge: could not find the "${edge}" edge in the graph.`);
    }
    dropEdgeFromData(this, edgeData);
    return this;
  }
  dropDirectedEdge(source, target) {
    if (arguments.length < 2)
      throw new UsageGraphError("Graph.dropDirectedEdge: it does not make sense to try and drop a directed edge by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead.");
    if (this.multi)
      throw new UsageGraphError("Graph.dropDirectedEdge: cannot use a {source,target} combo when dropping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones.");
    source = "" + source;
    target = "" + target;
    const edgeData = getMatchingEdge(this, source, target, "directed");
    if (!edgeData)
      throw new NotFoundGraphError(`Graph.dropDirectedEdge: could not find a "${source}" -> "${target}" edge in the graph.`);
    dropEdgeFromData(this, edgeData);
    return this;
  }
  dropUndirectedEdge(source, target) {
    if (arguments.length < 2)
      throw new UsageGraphError("Graph.dropUndirectedEdge: it does not make sense to drop a directed edge by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead.");
    if (this.multi)
      throw new UsageGraphError("Graph.dropUndirectedEdge: cannot use a {source,target} combo when dropping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones.");
    const edgeData = getMatchingEdge(this, source, target, "undirected");
    if (!edgeData)
      throw new NotFoundGraphError(`Graph.dropUndirectedEdge: could not find a "${source}" -> "${target}" edge in the graph.`);
    dropEdgeFromData(this, edgeData);
    return this;
  }
  clear() {
    this._edges.clear();
    this._nodes.clear();
    this._resetInstanceCounters();
    this.emit("cleared");
  }
  clearEdges() {
    const iterator = this._nodes.values();
    let step;
    while (step = iterator.next(), step.done !== true) {
      step.value.clear();
    }
    this._edges.clear();
    this._resetInstanceCounters();
    this.emit("edgesCleared");
  }
  getAttribute(name) {
    return this._attributes[name];
  }
  getAttributes() {
    return this._attributes;
  }
  hasAttribute(name) {
    return this._attributes.hasOwnProperty(name);
  }
  setAttribute(name, value) {
    this._attributes[name] = value;
    this.emit("attributesUpdated", {
      type: "set",
      attributes: this._attributes,
      name
    });
    return this;
  }
  updateAttribute(name, updater) {
    if (typeof updater !== "function")
      throw new InvalidArgumentsGraphError("Graph.updateAttribute: updater should be a function.");
    const value = this._attributes[name];
    this._attributes[name] = updater(value);
    this.emit("attributesUpdated", {
      type: "set",
      attributes: this._attributes,
      name
    });
    return this;
  }
  removeAttribute(name) {
    delete this._attributes[name];
    this.emit("attributesUpdated", {
      type: "remove",
      attributes: this._attributes,
      name
    });
    return this;
  }
  replaceAttributes(attributes) {
    if (!isPlainObject(attributes))
      throw new InvalidArgumentsGraphError("Graph.replaceAttributes: provided attributes are not a plain object.");
    this._attributes = attributes;
    this.emit("attributesUpdated", {
      type: "replace",
      attributes: this._attributes
    });
    return this;
  }
  mergeAttributes(attributes) {
    if (!isPlainObject(attributes))
      throw new InvalidArgumentsGraphError("Graph.mergeAttributes: provided attributes are not a plain object.");
    assign(this._attributes, attributes);
    this.emit("attributesUpdated", {
      type: "merge",
      attributes: this._attributes,
      data: attributes
    });
    return this;
  }
  updateAttributes(updater) {
    if (typeof updater !== "function")
      throw new InvalidArgumentsGraphError("Graph.updateAttributes: provided updater is not a function.");
    this._attributes = updater(this._attributes);
    this.emit("attributesUpdated", {
      type: "update",
      attributes: this._attributes
    });
    return this;
  }
  updateEachNodeAttributes(updater, hints) {
    if (typeof updater !== "function")
      throw new InvalidArgumentsGraphError("Graph.updateEachNodeAttributes: expecting an updater function.");
    if (hints && !validateHints(hints))
      throw new InvalidArgumentsGraphError("Graph.updateEachNodeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}");
    const iterator = this._nodes.values();
    let step, nodeData;
    while (step = iterator.next(), step.done !== true) {
      nodeData = step.value;
      nodeData.attributes = updater(nodeData.key, nodeData.attributes);
    }
    this.emit("eachNodeAttributesUpdated", {
      hints: hints ? hints : null
    });
  }
  updateEachEdgeAttributes(updater, hints) {
    if (typeof updater !== "function")
      throw new InvalidArgumentsGraphError("Graph.updateEachEdgeAttributes: expecting an updater function.");
    if (hints && !validateHints(hints))
      throw new InvalidArgumentsGraphError("Graph.updateEachEdgeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}");
    const iterator = this._edges.values();
    let step, edgeData, sourceData, targetData;
    while (step = iterator.next(), step.done !== true) {
      edgeData = step.value;
      sourceData = edgeData.source;
      targetData = edgeData.target;
      edgeData.attributes = updater(edgeData.key, edgeData.attributes, sourceData.key, targetData.key, sourceData.attributes, targetData.attributes, edgeData.undirected);
    }
    this.emit("eachEdgeAttributesUpdated", {
      hints: hints ? hints : null
    });
  }
  forEachAdjacencyEntry(callback) {
    if (typeof callback !== "function")
      throw new InvalidArgumentsGraphError("Graph.forEachAdjacencyEntry: expecting a callback.");
    forEachAdjacency(false, false, false, this, callback);
  }
  forEachAdjacencyEntryWithOrphans(callback) {
    if (typeof callback !== "function")
      throw new InvalidArgumentsGraphError("Graph.forEachAdjacencyEntryWithOrphans: expecting a callback.");
    forEachAdjacency(false, false, true, this, callback);
  }
  forEachAssymetricAdjacencyEntry(callback) {
    if (typeof callback !== "function")
      throw new InvalidArgumentsGraphError("Graph.forEachAssymetricAdjacencyEntry: expecting a callback.");
    forEachAdjacency(false, true, false, this, callback);
  }
  forEachAssymetricAdjacencyEntryWithOrphans(callback) {
    if (typeof callback !== "function")
      throw new InvalidArgumentsGraphError("Graph.forEachAssymetricAdjacencyEntryWithOrphans: expecting a callback.");
    forEachAdjacency(false, true, true, this, callback);
  }
  nodes() {
    return Array.from(this._nodes.keys());
  }
  forEachNode(callback) {
    if (typeof callback !== "function")
      throw new InvalidArgumentsGraphError("Graph.forEachNode: expecting a callback.");
    const iterator = this._nodes.values();
    let step, nodeData;
    while (step = iterator.next(), step.done !== true) {
      nodeData = step.value;
      callback(nodeData.key, nodeData.attributes);
    }
  }
  findNode(callback) {
    if (typeof callback !== "function")
      throw new InvalidArgumentsGraphError("Graph.findNode: expecting a callback.");
    const iterator = this._nodes.values();
    let step, nodeData;
    while (step = iterator.next(), step.done !== true) {
      nodeData = step.value;
      if (callback(nodeData.key, nodeData.attributes))
        return nodeData.key;
    }
    return;
  }
  mapNodes(callback) {
    if (typeof callback !== "function")
      throw new InvalidArgumentsGraphError("Graph.mapNode: expecting a callback.");
    const iterator = this._nodes.values();
    let step, nodeData;
    const result = new Array(this.order);
    let i = 0;
    while (step = iterator.next(), step.done !== true) {
      nodeData = step.value;
      result[i++] = callback(nodeData.key, nodeData.attributes);
    }
    return result;
  }
  someNode(callback) {
    if (typeof callback !== "function")
      throw new InvalidArgumentsGraphError("Graph.someNode: expecting a callback.");
    const iterator = this._nodes.values();
    let step, nodeData;
    while (step = iterator.next(), step.done !== true) {
      nodeData = step.value;
      if (callback(nodeData.key, nodeData.attributes))
        return true;
    }
    return false;
  }
  everyNode(callback) {
    if (typeof callback !== "function")
      throw new InvalidArgumentsGraphError("Graph.everyNode: expecting a callback.");
    const iterator = this._nodes.values();
    let step, nodeData;
    while (step = iterator.next(), step.done !== true) {
      nodeData = step.value;
      if (!callback(nodeData.key, nodeData.attributes))
        return false;
    }
    return true;
  }
  filterNodes(callback) {
    if (typeof callback !== "function")
      throw new InvalidArgumentsGraphError("Graph.filterNodes: expecting a callback.");
    const iterator = this._nodes.values();
    let step, nodeData;
    const result = [];
    while (step = iterator.next(), step.done !== true) {
      nodeData = step.value;
      if (callback(nodeData.key, nodeData.attributes))
        result.push(nodeData.key);
    }
    return result;
  }
  reduceNodes(callback, initialValue) {
    if (typeof callback !== "function")
      throw new InvalidArgumentsGraphError("Graph.reduceNodes: expecting a callback.");
    if (arguments.length < 2)
      throw new InvalidArgumentsGraphError("Graph.reduceNodes: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.");
    let accumulator = initialValue;
    const iterator = this._nodes.values();
    let step, nodeData;
    while (step = iterator.next(), step.done !== true) {
      nodeData = step.value;
      accumulator = callback(accumulator, nodeData.key, nodeData.attributes);
    }
    return accumulator;
  }
  nodeEntries() {
    const iterator = this._nodes.values();
    return {
      [Symbol.iterator]() {
        return this;
      },
      next() {
        const step = iterator.next();
        if (step.done)
          return step;
        const data = step.value;
        return {
          value: { node: data.key, attributes: data.attributes },
          done: false
        };
      }
    };
  }
  export() {
    const nodes = new Array(this._nodes.size);
    let i = 0;
    this._nodes.forEach((data, key) => {
      nodes[i++] = serializeNode(key, data);
    });
    const edges = new Array(this._edges.size);
    i = 0;
    this._edges.forEach((data, key) => {
      edges[i++] = serializeEdge(this.type, key, data);
    });
    return {
      options: {
        type: this.type,
        multi: this.multi,
        allowSelfLoops: this.allowSelfLoops
      },
      attributes: this.getAttributes(),
      nodes,
      edges
    };
  }
  import(data, merge = false) {
    if (data instanceof Graph) {
      data.forEachNode((n, a) => {
        if (merge)
          this.mergeNode(n, a);
        else
          this.addNode(n, a);
      });
      data.forEachEdge((e, a, s, t, _sa, _ta, u) => {
        if (merge) {
          if (u)
            this.mergeUndirectedEdgeWithKey(e, s, t, a);
          else
            this.mergeDirectedEdgeWithKey(e, s, t, a);
        } else {
          if (u)
            this.addUndirectedEdgeWithKey(e, s, t, a);
          else
            this.addDirectedEdgeWithKey(e, s, t, a);
        }
      });
      return this;
    }
    if (!isPlainObject(data))
      throw new InvalidArgumentsGraphError("Graph.import: invalid argument. Expecting a serialized graph or, alternatively, a Graph instance.");
    if (data.attributes) {
      if (!isPlainObject(data.attributes))
        throw new InvalidArgumentsGraphError("Graph.import: invalid attributes. Expecting a plain object.");
      if (merge)
        this.mergeAttributes(data.attributes);
      else
        this.replaceAttributes(data.attributes);
    }
    let i, l, list, node, edge;
    if (data.nodes) {
      list = data.nodes;
      if (!Array.isArray(list))
        throw new InvalidArgumentsGraphError("Graph.import: invalid nodes. Expecting an array.");
      for (i = 0, l = list.length;i < l; i++) {
        node = list[i];
        validateSerializedNode(node);
        const { key, attributes } = node;
        if (merge)
          this.mergeNode(key, attributes);
        else
          this.addNode(key, attributes);
      }
    }
    if (data.edges) {
      let undirectedByDefault = false;
      if (this.type === "undirected") {
        undirectedByDefault = true;
      }
      list = data.edges;
      if (!Array.isArray(list))
        throw new InvalidArgumentsGraphError("Graph.import: invalid edges. Expecting an array.");
      for (i = 0, l = list.length;i < l; i++) {
        edge = list[i];
        validateSerializedEdge(edge);
        const {
          source,
          target,
          attributes,
          undirected = undirectedByDefault
        } = edge;
        let method;
        if ("key" in edge) {
          method = merge ? undirected ? this.mergeUndirectedEdgeWithKey : this.mergeDirectedEdgeWithKey : undirected ? this.addUndirectedEdgeWithKey : this.addDirectedEdgeWithKey;
          method.call(this, edge.key, source, target, attributes);
        } else {
          method = merge ? undirected ? this.mergeUndirectedEdge : this.mergeDirectedEdge : undirected ? this.addUndirectedEdge : this.addDirectedEdge;
          method.call(this, source, target, attributes);
        }
      }
    }
    return this;
  }
  nullCopy(options) {
    const graph = new Graph(assign({}, this._options, options));
    graph.replaceAttributes(assign({}, this.getAttributes()));
    return graph;
  }
  emptyCopy(options) {
    const graph = this.nullCopy(options);
    this._nodes.forEach((nodeData, key) => {
      const attributes = assign({}, nodeData.attributes);
      nodeData = new graph.NodeDataClass(key, attributes);
      graph._nodes.set(key, nodeData);
    });
    return graph;
  }
  copy(options) {
    options = options || {};
    if (typeof options.type === "string" && options.type !== this.type && options.type !== "mixed")
      throw new UsageGraphError(`Graph.copy: cannot create an incompatible copy from "${this.type}" type to "${options.type}" because this would mean losing information about the current graph.`);
    if (typeof options.multi === "boolean" && options.multi !== this.multi && options.multi !== true)
      throw new UsageGraphError("Graph.copy: cannot create an incompatible copy by downgrading a multi graph to a simple one because this would mean losing information about the current graph.");
    if (typeof options.allowSelfLoops === "boolean" && options.allowSelfLoops !== this.allowSelfLoops && options.allowSelfLoops !== true)
      throw new UsageGraphError("Graph.copy: cannot create an incompatible copy from a graph allowing self loops to one that does not because this would mean losing information about the current graph.");
    const graph = this.emptyCopy(options);
    const iterator = this._edges.values();
    let step, edgeData;
    while (step = iterator.next(), step.done !== true) {
      edgeData = step.value;
      addEdge(graph, "copy", false, edgeData.undirected, edgeData.key, edgeData.source.key, edgeData.target.key, assign({}, edgeData.attributes));
    }
    return graph;
  }
  toJSON() {
    return this.export();
  }
  toString() {
    return "[object Graph]";
  }
  inspect() {
    const nodes = {};
    this._nodes.forEach((data, key) => {
      nodes[key] = data.attributes;
    });
    const edges = {}, multiIndex = {};
    this._edges.forEach((data, key) => {
      const direction = data.undirected ? "--" : "->";
      let label = "";
      let source = data.source.key;
      let target = data.target.key;
      let tmp;
      if (data.undirected && source > target) {
        tmp = source;
        source = target;
        target = tmp;
      }
      const desc = `(${source})${direction}(${target})`;
      if (!key.startsWith("geid_")) {
        label += `[${key}]: `;
      } else if (this.multi) {
        if (typeof multiIndex[desc] === "undefined") {
          multiIndex[desc] = 0;
        } else {
          multiIndex[desc]++;
        }
        label += `${multiIndex[desc]}. `;
      }
      label += desc;
      edges[label] = data.attributes;
    });
    const dummy = {};
    for (const k in this) {
      if (this.hasOwnProperty(k) && !EMITTER_PROPS.has(k) && typeof this[k] !== "function" && typeof k !== "symbol")
        dummy[k] = this[k];
    }
    dummy.attributes = this._attributes;
    dummy.nodes = nodes;
    dummy.edges = edges;
    privateProperty(dummy, "constructor", this.constructor);
    return dummy;
  }
}
if (typeof Symbol !== "undefined")
  Graph.prototype[Symbol.for("nodejs.util.inspect.custom")] = Graph.prototype.inspect;
EDGE_ADD_METHODS.forEach((method) => {
  ["add", "merge", "update"].forEach((verb) => {
    const name = method.name(verb);
    const fn = verb === "add" ? addEdge : mergeEdge;
    if (method.generateKey) {
      Graph.prototype[name] = function(source, target, attributes) {
        return fn(this, name, true, (method.type || this.type) === "undirected", null, source, target, attributes, verb === "update");
      };
    } else {
      Graph.prototype[name] = function(edge, source, target, attributes) {
        return fn(this, name, false, (method.type || this.type) === "undirected", edge, source, target, attributes, verb === "update");
      };
    }
  });
});
attachNodeAttributesMethods(Graph);
attachEdgeAttributesMethods(Graph);
attachEdgeIterationMethods(Graph);
attachNeighborIterationMethods(Graph);

class DirectedGraph extends Graph {
  constructor(options) {
    const finalOptions = assign({ type: "directed" }, options);
    if ("multi" in finalOptions && finalOptions.multi !== false)
      throw new InvalidArgumentsGraphError("DirectedGraph.from: inconsistent indication that the graph should be multi in given options!");
    if (finalOptions.type !== "directed")
      throw new InvalidArgumentsGraphError('DirectedGraph.from: inconsistent "' + finalOptions.type + '" type in given options!');
    super(finalOptions);
  }
}

class UndirectedGraph extends Graph {
  constructor(options) {
    const finalOptions = assign({ type: "undirected" }, options);
    if ("multi" in finalOptions && finalOptions.multi !== false)
      throw new InvalidArgumentsGraphError("UndirectedGraph.from: inconsistent indication that the graph should be multi in given options!");
    if (finalOptions.type !== "undirected")
      throw new InvalidArgumentsGraphError('UndirectedGraph.from: inconsistent "' + finalOptions.type + '" type in given options!');
    super(finalOptions);
  }
}

class MultiGraph extends Graph {
  constructor(options) {
    const finalOptions = assign({ multi: true }, options);
    if ("multi" in finalOptions && finalOptions.multi !== true)
      throw new InvalidArgumentsGraphError("MultiGraph.from: inconsistent indication that the graph should be simple in given options!");
    super(finalOptions);
  }
}

class MultiDirectedGraph extends Graph {
  constructor(options) {
    const finalOptions = assign({ type: "directed", multi: true }, options);
    if ("multi" in finalOptions && finalOptions.multi !== true)
      throw new InvalidArgumentsGraphError("MultiDirectedGraph.from: inconsistent indication that the graph should be simple in given options!");
    if (finalOptions.type !== "directed")
      throw new InvalidArgumentsGraphError('MultiDirectedGraph.from: inconsistent "' + finalOptions.type + '" type in given options!');
    super(finalOptions);
  }
}

class MultiUndirectedGraph extends Graph {
  constructor(options) {
    const finalOptions = assign({ type: "undirected", multi: true }, options);
    if ("multi" in finalOptions && finalOptions.multi !== true)
      throw new InvalidArgumentsGraphError("MultiUndirectedGraph.from: inconsistent indication that the graph should be simple in given options!");
    if (finalOptions.type !== "undirected")
      throw new InvalidArgumentsGraphError('MultiUndirectedGraph.from: inconsistent "' + finalOptions.type + '" type in given options!');
    super(finalOptions);
  }
}
function attachStaticFromMethod(Class) {
  Class.from = function(data, options) {
    const finalOptions = assign({}, data.options, options);
    const instance = new Class(finalOptions);
    instance.import(data);
    return instance;
  };
}
attachStaticFromMethod(Graph);
attachStaticFromMethod(DirectedGraph);
attachStaticFromMethod(UndirectedGraph);
attachStaticFromMethod(MultiGraph);
attachStaticFromMethod(MultiDirectedGraph);
attachStaticFromMethod(MultiUndirectedGraph);
Graph.Graph = Graph;
Graph.DirectedGraph = DirectedGraph;
Graph.UndirectedGraph = UndirectedGraph;
Graph.MultiGraph = MultiGraph;
Graph.MultiDirectedGraph = MultiDirectedGraph;
Graph.MultiUndirectedGraph = MultiUndirectedGraph;
Graph.InvalidArgumentsGraphError = InvalidArgumentsGraphError;
Graph.NotFoundGraphError = NotFoundGraphError;
Graph.UsageGraphError = UsageGraphError;

// node_modules/sigma/dist/colors-3de957ad.esm.js
function _arrayLikeToArray(r, a) {
  (a == null || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a);e < a; e++)
    n[e] = r[e];
  return n;
}
function _unsupportedIterableToArray(r, a) {
  if (r) {
    if (typeof r == "string")
      return _arrayLikeToArray(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return t === "Object" && r.constructor && (t = r.constructor.name), t === "Map" || t === "Set" ? Array.from(r) : t === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : undefined;
  }
}
function _arrayWithHoles(r) {
  if (Array.isArray(r))
    return r;
}
function _iterableToArrayLimit(r, l) {
  var t = r == null ? null : typeof Symbol != "undefined" && r[Symbol.iterator] || r["@@iterator"];
  if (t != null) {
    var e, n, i, u, a = [], f = true, o = false;
    try {
      if (i = (t = t.call(r)).next, l === 0) {
        if (Object(t) !== t)
          return;
        f = false;
      } else
        for (;!(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = true)
          ;
    } catch (r) {
      o = true, n = r;
    } finally {
      try {
        if (!f && t.return != null && (u = t.return(), Object(u) !== u))
          return;
      } finally {
        if (o)
          throw n;
      }
    }
    return a;
  }
}
function _nonIterableRest() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function _slicedToArray(r, e) {
  return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest();
}
function _createForOfIteratorHelper(r, e) {
  var t = typeof Symbol != "undefined" && r[Symbol.iterator] || r["@@iterator"];
  if (!t) {
    if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && typeof r.length == "number") {
      t && (r = t);
      var n = 0, F = function() {};
      return {
        s: F,
        n: function() {
          return n >= r.length ? {
            done: true
          } : {
            done: false,
            value: r[n++]
          };
        },
        e: function(r) {
          throw r;
        },
        f: F
      };
    }
    throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
  }
  var o, a = true, u = false;
  return {
    s: function() {
      t = t.call(r);
    },
    n: function() {
      var r = t.next();
      return a = r.done, r;
    },
    e: function(r) {
      u = true, o = r;
    },
    f: function() {
      try {
        a || t.return == null || t.return();
      } finally {
        if (u)
          throw o;
      }
    }
  };
}
function identity() {
  return Float32Array.of(1, 0, 0, 0, 1, 0, 0, 0, 1);
}
function scale(m, x, y) {
  m[0] = x;
  m[4] = typeof y === "number" ? y : x;
  return m;
}
function rotate(m, r) {
  var s = Math.sin(r), c = Math.cos(r);
  m[0] = c;
  m[1] = s;
  m[3] = -s;
  m[4] = c;
  return m;
}
function translate(m, x, y) {
  m[6] = x;
  m[7] = y;
  return m;
}
function multiply(a, b) {
  var a00 = a[0], a01 = a[1], a02 = a[2];
  var a10 = a[3], a11 = a[4], a12 = a[5];
  var a20 = a[6], a21 = a[7], a22 = a[8];
  var b00 = b[0], b01 = b[1], b02 = b[2];
  var b10 = b[3], b11 = b[4], b12 = b[5];
  var b20 = b[6], b21 = b[7], b22 = b[8];
  a[0] = b00 * a00 + b01 * a10 + b02 * a20;
  a[1] = b00 * a01 + b01 * a11 + b02 * a21;
  a[2] = b00 * a02 + b01 * a12 + b02 * a22;
  a[3] = b10 * a00 + b11 * a10 + b12 * a20;
  a[4] = b10 * a01 + b11 * a11 + b12 * a21;
  a[5] = b10 * a02 + b11 * a12 + b12 * a22;
  a[6] = b20 * a00 + b21 * a10 + b22 * a20;
  a[7] = b20 * a01 + b21 * a11 + b22 * a21;
  a[8] = b20 * a02 + b21 * a12 + b22 * a22;
  return a;
}
function rotateVec2(p, angle) {
  var c = Math.cos(angle);
  var s = Math.sin(angle);
  return {
    x: c * p.x + s * p.y,
    y: -s * p.x + c * p.y
  };
}
function multiplyVec2(a, b) {
  var z = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 1;
  var a00 = a[0];
  var a01 = a[1];
  var a10 = a[3];
  var a11 = a[4];
  var a20 = a[6];
  var a21 = a[7];
  var b0 = b.x;
  var b1 = b.y;
  return {
    x: b0 * a00 + b1 * a10 + a20 * z,
    y: b0 * a01 + b1 * a11 + a21 * z
  };
}
function getCorrectionRatio(viewportDimensions, graphDimensions) {
  var viewportRatio = viewportDimensions.height / viewportDimensions.width;
  var graphRatio = graphDimensions.height / graphDimensions.width;
  if (viewportRatio < 1 && graphRatio > 1 || viewportRatio > 1 && graphRatio < 1) {
    return 1;
  }
  return Math.min(Math.max(graphRatio, 1 / graphRatio), Math.max(1 / viewportRatio, viewportRatio));
}
function matrixFromCamera(state, viewportDimensions, graphDimensions, padding, inverse) {
  var { angle, ratio, x, y } = state;
  var { width, height } = viewportDimensions;
  var matrix = identity();
  var smallestDimension = Math.min(width, height) - 2 * padding;
  var correctionRatio = getCorrectionRatio(viewportDimensions, graphDimensions);
  if (!inverse) {
    multiply(matrix, scale(identity(), 2 * (smallestDimension / width) * correctionRatio, 2 * (smallestDimension / height) * correctionRatio));
    multiply(matrix, rotate(identity(), -angle));
    multiply(matrix, scale(identity(), 1 / ratio));
    multiply(matrix, translate(identity(), -x, -y));
  } else {
    multiply(matrix, translate(identity(), x, y));
    multiply(matrix, scale(identity(), ratio));
    multiply(matrix, rotate(identity(), angle));
    multiply(matrix, scale(identity(), width / smallestDimension / 2 / correctionRatio, height / smallestDimension / 2 / correctionRatio));
  }
  return matrix;
}
function getMatrixImpact(matrix, cameraState, viewportDimensions) {
  var _multiplyVec = multiplyVec2(matrix, {
    x: Math.cos(cameraState.angle),
    y: Math.sin(cameraState.angle)
  }, 0), { x, y } = _multiplyVec;
  return 1 / Math.sqrt(Math.pow(x, 2) + Math.pow(y, 2)) / viewportDimensions.width;
}
function pickingPixelCoords(gl, x, y, pixelRatio, downSizingRatio) {
  var bufferX = Math.floor(x / downSizingRatio * pixelRatio);
  var bufferY = Math.floor(gl.drawingBufferHeight / downSizingRatio - y / downSizingRatio * pixelRatio);
  return [bufferX, bufferY];
}
var HTML_COLORS = {
  black: "#000000",
  silver: "#C0C0C0",
  gray: "#808080",
  grey: "#808080",
  white: "#FFFFFF",
  maroon: "#800000",
  red: "#FF0000",
  purple: "#800080",
  fuchsia: "#FF00FF",
  green: "#008000",
  lime: "#00FF00",
  olive: "#808000",
  yellow: "#FFFF00",
  navy: "#000080",
  blue: "#0000FF",
  teal: "#008080",
  aqua: "#00FFFF",
  darkblue: "#00008B",
  mediumblue: "#0000CD",
  darkgreen: "#006400",
  darkcyan: "#008B8B",
  deepskyblue: "#00BFFF",
  darkturquoise: "#00CED1",
  mediumspringgreen: "#00FA9A",
  springgreen: "#00FF7F",
  cyan: "#00FFFF",
  midnightblue: "#191970",
  dodgerblue: "#1E90FF",
  lightseagreen: "#20B2AA",
  forestgreen: "#228B22",
  seagreen: "#2E8B57",
  darkslategray: "#2F4F4F",
  darkslategrey: "#2F4F4F",
  limegreen: "#32CD32",
  mediumseagreen: "#3CB371",
  turquoise: "#40E0D0",
  royalblue: "#4169E1",
  steelblue: "#4682B4",
  darkslateblue: "#483D8B",
  mediumturquoise: "#48D1CC",
  indigo: "#4B0082",
  darkolivegreen: "#556B2F",
  cadetblue: "#5F9EA0",
  cornflowerblue: "#6495ED",
  rebeccapurple: "#663399",
  mediumaquamarine: "#66CDAA",
  dimgray: "#696969",
  dimgrey: "#696969",
  slateblue: "#6A5ACD",
  olivedrab: "#6B8E23",
  slategray: "#708090",
  slategrey: "#708090",
  lightslategray: "#778899",
  lightslategrey: "#778899",
  mediumslateblue: "#7B68EE",
  lawngreen: "#7CFC00",
  chartreuse: "#7FFF00",
  aquamarine: "#7FFFD4",
  skyblue: "#87CEEB",
  lightskyblue: "#87CEFA",
  blueviolet: "#8A2BE2",
  darkred: "#8B0000",
  darkmagenta: "#8B008B",
  saddlebrown: "#8B4513",
  darkseagreen: "#8FBC8F",
  lightgreen: "#90EE90",
  mediumpurple: "#9370DB",
  darkviolet: "#9400D3",
  palegreen: "#98FB98",
  darkorchid: "#9932CC",
  yellowgreen: "#9ACD32",
  sienna: "#A0522D",
  brown: "#A52A2A",
  darkgray: "#A9A9A9",
  darkgrey: "#A9A9A9",
  lightblue: "#ADD8E6",
  greenyellow: "#ADFF2F",
  paleturquoise: "#AFEEEE",
  lightsteelblue: "#B0C4DE",
  powderblue: "#B0E0E6",
  firebrick: "#B22222",
  darkgoldenrod: "#B8860B",
  mediumorchid: "#BA55D3",
  rosybrown: "#BC8F8F",
  darkkhaki: "#BDB76B",
  mediumvioletred: "#C71585",
  indianred: "#CD5C5C",
  peru: "#CD853F",
  chocolate: "#D2691E",
  tan: "#D2B48C",
  lightgray: "#D3D3D3",
  lightgrey: "#D3D3D3",
  thistle: "#D8BFD8",
  orchid: "#DA70D6",
  goldenrod: "#DAA520",
  palevioletred: "#DB7093",
  crimson: "#DC143C",
  gainsboro: "#DCDCDC",
  plum: "#DDA0DD",
  burlywood: "#DEB887",
  lightcyan: "#E0FFFF",
  lavender: "#E6E6FA",
  darksalmon: "#E9967A",
  violet: "#EE82EE",
  palegoldenrod: "#EEE8AA",
  lightcoral: "#F08080",
  khaki: "#F0E68C",
  aliceblue: "#F0F8FF",
  honeydew: "#F0FFF0",
  azure: "#F0FFFF",
  sandybrown: "#F4A460",
  wheat: "#F5DEB3",
  beige: "#F5F5DC",
  whitesmoke: "#F5F5F5",
  mintcream: "#F5FFFA",
  ghostwhite: "#F8F8FF",
  salmon: "#FA8072",
  antiquewhite: "#FAEBD7",
  linen: "#FAF0E6",
  lightgoldenrodyellow: "#FAFAD2",
  oldlace: "#FDF5E6",
  magenta: "#FF00FF",
  deeppink: "#FF1493",
  orangered: "#FF4500",
  tomato: "#FF6347",
  hotpink: "#FF69B4",
  coral: "#FF7F50",
  darkorange: "#FF8C00",
  lightsalmon: "#FFA07A",
  orange: "#FFA500",
  lightpink: "#FFB6C1",
  pink: "#FFC0CB",
  gold: "#FFD700",
  peachpuff: "#FFDAB9",
  navajowhite: "#FFDEAD",
  moccasin: "#FFE4B5",
  bisque: "#FFE4C4",
  mistyrose: "#FFE4E1",
  blanchedalmond: "#FFEBCD",
  papayawhip: "#FFEFD5",
  lavenderblush: "#FFF0F5",
  seashell: "#FFF5EE",
  cornsilk: "#FFF8DC",
  lemonchiffon: "#FFFACD",
  floralwhite: "#FFFAF0",
  snow: "#FFFAFA",
  lightyellow: "#FFFFE0",
  ivory: "#FFFFF0"
};
var INT8 = new Int8Array(4);
var INT32 = new Int32Array(INT8.buffer, 0, 1);
var FLOAT32 = new Float32Array(INT8.buffer, 0, 1);
var RGBA_TEST_REGEX = /^\s*rgba?\s*\(/;
var RGBA_EXTRACT_REGEX = /^\s*rgba?\s*\(\s*([0-9]*)\s*,\s*([0-9]*)\s*,\s*([0-9]*)(?:\s*,\s*(.*)?)?\)\s*$/;
function parseColor(val) {
  var r = 0;
  var g = 0;
  var b = 0;
  var a = 1;
  var lowerVal = val.toLowerCase();
  if (lowerVal === "transparent") {
    return {
      r: 0,
      g: 0,
      b: 0,
      a: 0
    };
  }
  if (lowerVal in HTML_COLORS) {
    return parseColor(HTML_COLORS[lowerVal]);
  }
  if (val[0] === "#") {
    if (val.length === 4) {
      r = parseInt(val.charAt(1) + val.charAt(1), 16);
      g = parseInt(val.charAt(2) + val.charAt(2), 16);
      b = parseInt(val.charAt(3) + val.charAt(3), 16);
    } else {
      r = parseInt(val.charAt(1) + val.charAt(2), 16);
      g = parseInt(val.charAt(3) + val.charAt(4), 16);
      b = parseInt(val.charAt(5) + val.charAt(6), 16);
    }
    if (val.length === 9) {
      a = parseInt(val.charAt(7) + val.charAt(8), 16) / 255;
    }
  } else if (RGBA_TEST_REGEX.test(val)) {
    var match = val.match(RGBA_EXTRACT_REGEX);
    if (match) {
      r = +match[1];
      g = +match[2];
      b = +match[3];
      if (match[4])
        a = +match[4];
    }
  }
  return {
    r,
    g,
    b,
    a
  };
}
function colorToVec4(val) {
  var premultipliedAlpha = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
  var _parseColor = parseColor(val), { r, g, b, a } = _parseColor;
  if (premultipliedAlpha)
    return [r / 255 * a, g / 255 * a, b / 255 * a, a];
  return [r / 255, g / 255, b / 255, a];
}
var FLOAT_COLOR_CACHE = {};
for (htmlColor in HTML_COLORS) {
  FLOAT_COLOR_CACHE[htmlColor] = floatColor(HTML_COLORS[htmlColor]);
  FLOAT_COLOR_CACHE[HTML_COLORS[htmlColor]] = FLOAT_COLOR_CACHE[htmlColor];
}
var htmlColor;
function rgbaToFloat(r, g, b, a, masking) {
  INT32[0] = a << 24 | b << 16 | g << 8 | r;
  if (masking)
    INT32[0] = INT32[0] & 4278190079;
  return FLOAT32[0];
}
function floatColor(val) {
  val = val.toLowerCase();
  if (typeof FLOAT_COLOR_CACHE[val] !== "undefined")
    return FLOAT_COLOR_CACHE[val];
  var parsed = parseColor(val);
  var { r, g, b } = parsed;
  var a = parsed.a;
  a = a * 255 | 0;
  var color = rgbaToFloat(r, g, b, a, true);
  FLOAT_COLOR_CACHE[val] = color;
  return color;
}
function colorToArray(val, masking) {
  FLOAT32[0] = floatColor(val);
  var intValue = INT32[0];
  if (masking) {
    intValue = intValue | 16777216;
  }
  var r = intValue & 255;
  var g = intValue >> 8 & 255;
  var b = intValue >> 16 & 255;
  var a = intValue >> 24 & 255;
  return [r, g, b, a];
}
function indexToColor(index) {
  var r = index >>> 8 & 255;
  var g = index >>> 16 & 255;
  var b = index >>> 24 & 255;
  var a = index & 255;
  return (a << 24 | b << 16 | g << 8 | r) >>> 0;
}
function colorToIndex(r, g, b, a) {
  return (b << 24 | g << 16 | r << 8 | a) >>> 0;
}
function getPixelColor(gl, frameBuffer, x, y, pixelRatio, downSizingRatio) {
  var _pickingPixelCoords = pickingPixelCoords(gl, x, y, pixelRatio, downSizingRatio), _pickingPixelCoords2 = _slicedToArray(_pickingPixelCoords, 2), bufferX = _pickingPixelCoords2[0], bufferY = _pickingPixelCoords2[1];
  var pixel = new Uint8Array(4);
  gl.bindFramebuffer(gl.FRAMEBUFFER, frameBuffer);
  gl.readPixels(bufferX, bufferY, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
  var _pixel = _slicedToArray(pixel, 4), r = _pixel[0], g = _pixel[1], b = _pixel[2], a = _pixel[3];
  return [r, g, b, a];
}
function colorToGLSLString(val) {
  var _parseColor2 = parseColor(val), { r, g, b, a } = _parseColor2;
  var rFloat = (r / 255).toFixed(6);
  var gFloat = (g / 255).toFixed(6);
  var bFloat = (b / 255).toFixed(6);
  var aFloat = a.toFixed(6);
  return "vec4(".concat(rFloat, ", ").concat(gFloat, ", ").concat(bFloat, ", ").concat(aFloat, ")");
}

// node_modules/sigma/dist/loop-25649538.esm.js
function _toPrimitive(t, e) {
  if (typeof t != "object" || !t)
    return t;
  var r;
  if (typeof Symbol != "undefined" && (r = t[Symbol.toPrimitive]) !== undefined) {
    var i = r.call(t, e || "default");
    if (typeof i != "object")
      return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
function _toPropertyKey(t) {
  var i = _toPrimitive(t, "string");
  return typeof i == "symbol" ? i : i + "";
}
function _defineProperty(e, r, t) {
  return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
    value: t,
    enumerable: true,
    configurable: true,
    writable: true
  }) : e[r] = t, e;
}
function ownKeys(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r && (o = o.filter(function(r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), t.push.apply(t, o);
  }
  return t;
}
function _objectSpread2(e) {
  for (var r = 1;r < arguments.length; r++) {
    var t = arguments[r] != null ? arguments[r] : {};
    r % 2 ? ownKeys(Object(t), true).forEach(function(r) {
      _defineProperty(e, r, t[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
    });
  }
  return e;
}
function _classCallCheck(a, n) {
  if (!(a instanceof n))
    throw new TypeError("Cannot call a class as a function");
}
function _defineProperties(e, r) {
  for (var t = 0;t < r.length; t++) {
    var o = r[t];
    o.enumerable = o.enumerable || false, o.configurable = true, "value" in o && (o.writable = true), Object.defineProperty(e, _toPropertyKey(o.key), o);
  }
}
function _createClass(e, r, t) {
  return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", {
    writable: false
  }), e;
}
function _getPrototypeOf(t) {
  return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(t) {
    return t.__proto__ || Object.getPrototypeOf(t);
  }, _getPrototypeOf(t);
}
function _isNativeReflectConstruct() {
  try {
    var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}));
  } catch (t) {}
  return (_isNativeReflectConstruct = function() {
    return !!t;
  })();
}
function _assertThisInitialized(e) {
  if (e === undefined)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return e;
}
function _possibleConstructorReturn(t, e) {
  if (e && (typeof e == "object" || typeof e == "function"))
    return e;
  if (e !== undefined)
    throw new TypeError("Derived constructors may only return object or undefined");
  return _assertThisInitialized(t);
}
function _callSuper(t, o, e) {
  return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e));
}
function _setPrototypeOf(t, e) {
  return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t, e) {
    return t.__proto__ = e, t;
  }, _setPrototypeOf(t, e);
}
function _inherits(t, e) {
  if (typeof e != "function" && e !== null)
    throw new TypeError("Super expression must either be null or a function");
  t.prototype = Object.create(e && e.prototype, {
    constructor: {
      value: t,
      writable: true,
      configurable: true
    }
  }), Object.defineProperty(t, "prototype", {
    writable: false
  }), e && _setPrototypeOf(t, e);
}
function _arrayWithoutHoles(r) {
  if (Array.isArray(r))
    return _arrayLikeToArray(r);
}
function _iterableToArray(r) {
  if (typeof Symbol != "undefined" && r[Symbol.iterator] != null || r["@@iterator"] != null)
    return Array.from(r);
}
function _nonIterableSpread() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function _toConsumableArray(r) {
  return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread();
}
function _typeof(o) {
  "@babel/helpers - typeof";
  return _typeof = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(o) {
    return typeof o;
  } : function(o) {
    return o && typeof Symbol == "function" && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
  }, _typeof(o);
}
function isAttributeSource(source) {
  return _typeof(source) === "object" && source !== null && "attribute" in source;
}
function sdfCircle() {
  var glsl = `
float sdf_circle(vec2 uv, float size) {
  return length(uv) - size;
}
`;
  return {
    name: "circle",
    glsl,
    uniforms: []
  };
}
function layerFill(options) {
  var _options$color;
  var _WebGL2RenderingConte = WebGL2RenderingContext, UNSIGNED_BYTE = _WebGL2RenderingConte.UNSIGNED_BYTE;
  var colorSource = (_options$color = options === null || options === undefined ? undefined : options.color) !== null && _options$color !== undefined ? _options$color : {
    attribute: "color"
  };
  if (!isAttributeSource(colorSource)) {
    var colorString = colorSource;
    var _glsl = `
vec4 layer_fill() {
  return `.concat(colorToGLSLString(colorString), `;
}
`);
    return {
      name: "fill",
      uniforms: [],
      attributes: [],
      glsl: _glsl
    };
  }
  var source = colorSource.attribute;
  var glsl = `
vec4 layer_fill(vec4 v_fillColor) {
  return v_fillColor;
}
`;
  return {
    name: "fill",
    uniforms: [],
    attributes: [{
      name: "fillColor",
      size: 4,
      type: UNSIGNED_BYTE,
      normalized: true,
      source
    }],
    glsl
  };
}
function resolveEdgeColorValue(value, attributeName) {
  if (typeof value === "string") {
    var _colorToVec4$map = colorToVec4(value).map(function(n) {
      return n.toFixed(6);
    }), _colorToVec4$map2 = _slicedToArray(_colorToVec4$map, 4), r = _colorToVec4$map2[0], g = _colorToVec4$map2[1], b = _colorToVec4$map2[2], a = _colorToVec4$map2[3];
    return {
      glsl: "vec4(".concat(r, ", ").concat(g, ", ").concat(b, ", ").concat(a, ")"),
      attributes: [],
      needsNodeColors: false
    };
  }
  if ("node" in value && value.node) {
    return {
      glsl: value.node === "source" ? "v_sourceColor" : "v_targetColor",
      attributes: [],
      needsNodeColors: true
    };
  }
  var attr = value;
  return {
    glsl: "v_".concat(attributeName),
    attributes: [{
      name: "a_".concat(attributeName),
      size: 4,
      type: WebGL2RenderingContext.UNSIGNED_BYTE,
      normalized: true,
      source: attr.attribute,
      defaultValue: attr["default"]
    }],
    needsNodeColors: false
  };
}
function layerPlain(options) {
  var color = options === null || options === undefined ? undefined : options.color;
  if (color === undefined) {
    var _glsl = `
// Plain solid color layer
vec4 layer_plain(EdgeContext ctx) {
  return v_color;
}
`;
    return {
      name: "plain",
      glsl: _glsl,
      uniforms: [],
      attributes: []
    };
  }
  var resolved = resolveEdgeColorValue(color, "plainColor");
  var glsl = `
// Plain solid color layer
vec4 layer_plain(EdgeContext ctx) {
  return `.concat(resolved.glsl, `;
}
`);
  return {
    name: "plain",
    glsl,
    uniforms: [],
    attributes: resolved.attributes,
    needsNodeColors: resolved.needsNodeColors
  };
}
function pathLine() {
  var glsl = `
// Position at parameter t ∈ [0, 1]
vec2 path_straight_position(float t, vec2 source, vec2 target) {
  return mix(source, target, t);
}

// Total length of the path (analytical - more efficient than sampling)
float path_straight_length(vec2 source, vec2 target) {
  return length(target - source);
}
`;
  return {
    name: "straight",
    segments: 1,
    minBodyLengthRatio: 0,
    linearParameterization: true,
    glsl,
    uniforms: [],
    attributes: []
  };
}
function pathLoop(options) {
  var _ref = options !== null && options !== undefined ? options : {}, _ref$segments = _ref.segments, segments = _ref$segments === undefined ? 32 : _ref$segments;
  var glsl = `
const float LOOP_PI = 3.141592653589793;

float loopWorldRadius() {
  float nodeWorldRadius = v_sourceNodeSize * u_correctionRatio / u_sizeRatio;
  return max(v_loopRadius * nodeWorldRadius, 0.001);
}

// Cubic Bézier with P0 = P3 = source.
// Control points extend outward orthogonal to the node surface at exit/entry angles.
vec2 path_loop_position(float t, vec2 source, vec2 target) {
  float R = loopWorldRadius();
  float angle = v_loopAngle + (v_loopFixedOrientation > 0.5 ? u_cameraAngle : 0.0);
  float halfSpread = v_loopSpread * 0.5;

  float exitAngle = angle - halfSpread;
  float entryAngle = angle + halfSpread;

  // Control point distance: at t=0.5 the Bézier reaches 0.75 * cpDist * cos(halfSpread)
  // from source. Solve for cpDist so the loop tip reaches exactly R.
  float cpDist = R / (0.75 * cos(halfSpread));

  vec2 cp1 = source + cpDist * vec2(cos(exitAngle), sin(exitAngle));
  vec2 cp2 = source + cpDist * vec2(cos(entryAngle), sin(entryAngle));

  float u = 1.0 - t;
  vec2 d1 = cp1 - source;
  vec2 d2 = cp2 - source;
  return source + 3.0 * t * u * (u * d1 + t * d2);
}

// Approximate arc length via chord sampling
float path_loop_length(vec2 source, vec2 target) {
  float len = 0.0;
  vec2 prev = path_loop_position(0.0, source, target);
  const int STEPS = 16;
  for (int i = 1; i <= STEPS; i++) {
    float t = float(i) / float(STEPS);
    vec2 cur = path_loop_position(t, source, target);
    len += length(cur - prev);
    prev = cur;
  }
  return len;
}
`;
  return {
    name: "loop",
    segments,
    glsl,
    needsNodeSize: true,
    uniforms: [],
    attributes: [{
      name: "loopRadius",
      size: 1,
      type: WebGL2RenderingContext.FLOAT
    }, {
      name: "loopAngle",
      size: 1,
      type: WebGL2RenderingContext.FLOAT
    }, {
      name: "loopSpread",
      size: 1,
      type: WebGL2RenderingContext.FLOAT
    }, {
      name: "loopFixedOrientation",
      size: 1,
      type: WebGL2RenderingContext.FLOAT
    }],
    variables: {
      loopRadius: {
        type: "number",
        default: 4
      },
      loopAngle: {
        type: "number",
        default: Math.PI / 4
      },
      loopSpread: {
        type: "number",
        default: 80 * Math.PI / 180
      },
      loopFixedOrientation: {
        type: "number",
        default: 0
      }
    },
    spread: {
      variable: "loopRadius",
      compute: function compute(index) {
        return index + 4;
      }
    }
  };
}

// node_modules/sigma/dist/types-d9c8ea2c.esm.js
function isCustomNodeLayer(spec) {
  return _typeof(spec) === "object" && "glsl" in spec && !("attributes" in spec);
}
function isCustomEdgeLayer(spec) {
  return _typeof(spec) === "object" && "glsl" in spec && !("attributes" in spec);
}
var DEFAULT_NODE_PRIMITIVES = {
  shapes: [sdfCircle()],
  variables: {},
  layers: [layerFill()],
  label: {},
  backdrop: {},
  labelAttachments: {}
};
var DEFAULT_EDGE_PRIMITIVES = {
  paths: [pathLine(), pathLoop()],
  extremities: [],
  variables: {},
  layers: [layerPlain()],
  defaultHead: "none",
  defaultTail: "none",
  label: {}
};
var DEFAULT_NODE_DEPTH_LAYERS = ["nodes", "topNodes"];
var DEFAULT_EDGE_DEPTH_LAYERS = ["edges", "topEdges"];
var DEFAULT_DEPTH_LAYERS = [].concat(DEFAULT_EDGE_DEPTH_LAYERS, DEFAULT_NODE_DEPTH_LAYERS);
var DEFAULT_PRIMITIVES = {
  nodes: DEFAULT_NODE_PRIMITIVES,
  edges: DEFAULT_EDGE_PRIMITIVES,
  depthLayers: _toConsumableArray(DEFAULT_DEPTH_LAYERS)
};

// node_modules/sigma/dist/easings-65f8fcb8.esm.js
var linear = function linear(k) {
  return k;
};
var quadraticIn = function quadraticIn(k) {
  return k * k;
};
var quadraticOut = function quadraticOut(k) {
  return k * (2 - k);
};
var quadraticInOut = function quadraticInOut(k) {
  if ((k *= 2) < 1)
    return 0.5 * k * k;
  return -0.5 * (--k * (k - 2) - 1);
};
var cubicIn = function cubicIn(k) {
  return k * k * k;
};
var cubicOut = function cubicOut(k) {
  return --k * k * k + 1;
};
var cubicInOut = function cubicInOut(k) {
  if ((k *= 2) < 1)
    return 0.5 * k * k * k;
  return 0.5 * ((k -= 2) * k * k + 2);
};
var exponentialIn = function exponentialIn(k) {
  return k === 0 ? 0 : Math.pow(2, 10 * (k - 1));
};
var exponentialOut = function exponentialOut(k) {
  return k === 1 ? 1 : 1 - Math.pow(2, -10 * k);
};
var exponentialInOut = function exponentialInOut(k) {
  if (k === 0)
    return 0;
  if (k === 1)
    return 1;
  if (k < 0.5)
    return Math.pow(2, 10 * (2 * k - 1)) / 2;
  return (2 - Math.pow(2, -10 * (2 * k - 1))) / 2;
};
var easings = {
  linear,
  quadraticIn,
  quadraticOut,
  quadraticInOut,
  cubicIn,
  cubicOut,
  cubicInOut,
  exponentialIn,
  exponentialOut,
  exponentialInOut
};
function resolveEasing(easing) {
  if (!easing)
    return easings.linear;
  if (typeof easing === "function")
    return easing;
  return easings[easing];
}

// node_modules/sigma/dist/types-6c7d477b.esm.js
function isAttributeBinding(value) {
  return _typeof(value) === "object" && value !== null && "attribute" in value;
}
function isValueFunction(value) {
  return typeof value === "function";
}
function isInlineFunctionConditional(value) {
  return _typeof(value) === "object" && value !== null && "when" in value && typeof value.when === "function" && "then" in value;
}
function isInlineStateConditional(value) {
  return _typeof(value) === "object" && value !== null && "whenState" in value && "then" in value;
}
function isInlineDataConditional(value) {
  return _typeof(value) === "object" && value !== null && "whenData" in value && "then" in value;
}
var DEFAULT_NODE_STATE = {
  isHovered: false,
  isLabelHovered: false,
  isHidden: false,
  isHighlighted: false,
  isDragged: false
};
var DEFAULT_EDGE_STATE = {
  isHovered: false,
  isLabelHovered: false,
  isHidden: false,
  isHighlighted: false,
  parallelIndex: 0,
  parallelCount: 1
};
var DEFAULT_GRAPH_STATE = {
  isIdle: true,
  isPanning: false,
  isZooming: false,
  isDragging: false,
  hasHovered: false,
  hasHighlighted: false
};
function createNodeState(defaults) {
  return _objectSpread2(_objectSpread2({}, DEFAULT_NODE_STATE), defaults);
}
function createEdgeState(defaults) {
  return _objectSpread2(_objectSpread2({}, DEFAULT_EDGE_STATE), defaults);
}
function createGraphState(defaults) {
  return _objectSpread2(_objectSpread2({}, DEFAULT_GRAPH_STATE), defaults);
}
var baseNodeStyle = {
  x: {
    attribute: "x"
  },
  y: {
    attribute: "y"
  },
  size: {
    whenState: "isHovered",
    then: {
      attribute: "size",
      defaultValue: 12
    },
    else: {
      attribute: "size",
      defaultValue: 10
    }
  },
  color: {
    attribute: "color",
    defaultValue: "#666"
  },
  label: {
    attribute: "label"
  },
  visibility: {
    whenState: "isHidden",
    then: "hidden",
    else: "visible"
  },
  labelVisibility: {
    whenState: "isHovered",
    then: "visible",
    else: "auto"
  },
  backdropVisibility: {
    whenState: "isHovered",
    then: "visible",
    else: "hidden"
  },
  backdropColor: "#ffffff",
  backdropShadowColor: "rgba(0, 0, 0, 0.5)",
  backdropShadowBlur: 12,
  backdropPadding: 6
};
var baseEdgeStyle = {
  size: {
    attribute: "size",
    defaultValue: 1
  },
  color: {
    attribute: "color",
    defaultValue: "#ccc"
  },
  label: {
    attribute: "label"
  },
  visibility: {
    whenState: "isHidden",
    then: "hidden",
    else: "visible"
  }
};
var DEFAULT_STYLES$1 = {
  nodes: _objectSpread2(_objectSpread2({}, baseNodeStyle), {}, {
    depth: {
      whenState: "isHovered",
      then: "topNodes",
      else: "nodes"
    }
  }),
  edges: _objectSpread2(_objectSpread2({}, baseEdgeStyle), {}, {
    depth: {
      whenState: ["isHighlighted", "isHovered"],
      then: "topEdges",
      else: "edges"
    }
  })
};
function defineSigmaOptions(options) {
  return options;
}
function isNumericalBinding(binding) {
  return "min" in binding || "max" in binding || "minValue" in binding || "maxValue" in binding || "easing" in binding;
}
function isCategoricalBinding(binding) {
  return "dict" in binding;
}
function evaluateStatePredicate(predicate, state) {
  if (typeof predicate === "string") {
    return state[predicate] === true;
  }
  if (Array.isArray(predicate)) {
    return predicate.every(function(flag) {
      return state[flag] === true;
    });
  }
  if (_typeof(predicate) === "object" && predicate !== null) {
    return Object.entries(predicate).every(function(_ref) {
      var _ref2 = _slicedToArray(_ref, 2), key = _ref2[0], value = _ref2[1];
      return state[key] === value;
    });
  }
  return false;
}
function resolveDirectBinding(binding, attributes) {
  var value = attributes[binding.attribute];
  if (value === undefined) {
    return binding.defaultValue;
  }
  return value;
}
function resolveNumericalBinding(binding, attributes, _graph) {
  var _binding$minValue, _binding$maxValue, _binding$min2, _binding$max;
  var rawValue = attributes[binding.attribute];
  if (rawValue === undefined) {
    return binding.defaultValue;
  }
  var value = Number(rawValue);
  if (isNaN(value)) {
    return binding.defaultValue;
  }
  if (binding.min === undefined && binding.max === undefined) {
    return value;
  }
  var minValue = (_binding$minValue = binding.minValue) !== null && _binding$minValue !== undefined ? _binding$minValue : value;
  var maxValue = (_binding$maxValue = binding.maxValue) !== null && _binding$maxValue !== undefined ? _binding$maxValue : value;
  if (maxValue === minValue) {
    var _binding$min;
    return (_binding$min = binding.min) !== null && _binding$min !== undefined ? _binding$min : value;
  }
  var t = (value - minValue) / (maxValue - minValue);
  t = Math.max(0, Math.min(1, t));
  var easingFn = resolveEasing(binding.easing);
  t = easingFn(t);
  var min = (_binding$min2 = binding.min) !== null && _binding$min2 !== undefined ? _binding$min2 : 0;
  var max = (_binding$max = binding.max) !== null && _binding$max !== undefined ? _binding$max : 1;
  return min + t * (max - min);
}
function resolveCategoricalBinding(binding, attributes) {
  var value = attributes[binding.attribute];
  if (value === undefined) {
    return binding.defaultValue;
  }
  var key = String(value);
  if (key in binding.dict) {
    return binding.dict[key];
  }
  return binding.defaultValue;
}
function resolveAttributeBinding(binding, attributes, graph) {
  if (isCategoricalBinding(binding)) {
    return resolveCategoricalBinding(binding, attributes);
  }
  if (isNumericalBinding(binding)) {
    return resolveNumericalBinding(binding, attributes);
  }
  return resolveDirectBinding(binding, attributes);
}
function evaluateDataPredicate(predicate, attributes) {
  if (typeof predicate === "string")
    return !!attributes[predicate];
  if (Array.isArray(predicate))
    return predicate.every(function(key) {
      return !!attributes[key];
    });
  if (_typeof(predicate) === "object" && predicate !== null) {
    return Object.entries(predicate).every(function(_ref3) {
      var _ref4 = _slicedToArray(_ref3, 2), key = _ref4[0], value = _ref4[1];
      return attributes[key] === value;
    });
  }
  return false;
}
function resolveGraphicValue(value, attributes, state, graphState, graph, defaultValue) {
  if (value === null || value === undefined)
    return defaultValue;
  if (_typeof(value) !== "object" && typeof value !== "function")
    return value;
  if (isInlineFunctionConditional(value)) {
    var branch = value.when(attributes, state, graphState, graph) ? value.then : value["else"];
    if (branch === undefined)
      return defaultValue;
    return resolveGraphicValue(branch, attributes, state, graphState, graph, defaultValue);
  }
  if (isInlineStateConditional(value)) {
    var _branch = evaluateStatePredicate(value.whenState, state) ? value.then : value["else"];
    if (_branch === undefined)
      return defaultValue;
    return resolveGraphicValue(_branch, attributes, state, graphState, graph, defaultValue);
  }
  if (isInlineDataConditional(value)) {
    var _branch2 = evaluateDataPredicate(value.whenData, attributes) ? value.then : value["else"];
    if (_branch2 === undefined)
      return defaultValue;
    return resolveGraphicValue(_branch2, attributes, state, graphState, graph, defaultValue);
  }
  if (isValueFunction(value)) {
    var result = value(attributes, state, graphState, graph);
    return result !== null && result !== undefined ? result : defaultValue;
  }
  if (isAttributeBinding(value)) {
    var _result = resolveAttributeBinding(value, attributes);
    return _result !== null && _result !== undefined ? _result : defaultValue;
  }
  return value;
}
function classifyValue(value) {
  if (value === null || value === undefined)
    return "static";
  if (isInlineFunctionConditional(value))
    return "graph-state";
  if (isInlineStateConditional(value)) {
    var thenDep = classifyValue(value.then);
    var elseDep = value["else"] !== undefined ? classifyValue(value["else"]) : "static";
    return worstDependency("item-state", worstDependency(thenDep, elseDep));
  }
  if (isInlineDataConditional(value)) {
    var _thenDep = classifyValue(value.then);
    var _elseDep = value["else"] !== undefined ? classifyValue(value["else"]) : "static";
    return worstDependency(_thenDep, _elseDep);
  }
  if (isValueFunction(value))
    return "graph-state";
  if (isAttributeBinding(value))
    return "static";
  return "static";
}
function worstDependency(a, b) {
  if (a === "graph-state" || b === "graph-state")
    return "graph-state";
  if (a === "item-state" || b === "item-state")
    return "item-state";
  return "static";
}
function analyzeStyleDeclaration(styleDeclaration) {
  if (!styleDeclaration)
    return {
      dependency: "static",
      xAttribute: null,
      yAttribute: null
    };
  var rules = Array.isArray(styleDeclaration) ? styleDeclaration : [styleDeclaration];
  var dependency = "static";
  var xAttribute = null;
  var yAttribute = null;
  var _iterator = _createForOfIteratorHelper(rules), _step;
  try {
    for (_iterator.s();!(_step = _iterator.n()).done; ) {
      var rule = _step.value;
      if ("matchData" in rule && "cases" in rule) {
        var cases = rule.cases;
        for (var _i = 0, _Object$values = Object.values(cases);_i < _Object$values.length; _i++) {
          var branch = _Object$values[_i];
          for (var _i2 = 0, _Object$values2 = Object.values(branch);_i2 < _Object$values2.length; _i2++) {
            var value = _Object$values2[_i2];
            dependency = worstDependency(dependency, classifyValue(value));
          }
        }
      } else if ("matchState" in rule && "cases" in rule) {
        dependency = worstDependency(dependency, "item-state");
        var _cases = rule.cases;
        for (var _i3 = 0, _Object$values3 = Object.values(_cases);_i3 < _Object$values3.length; _i3++) {
          var _branch3 = _Object$values3[_i3];
          for (var _i4 = 0, _Object$values4 = Object.values(_branch3);_i4 < _Object$values4.length; _i4++) {
            var _value = _Object$values4[_i4];
            dependency = worstDependency(dependency, classifyValue(_value));
          }
        }
      } else if ("when" in rule && "then" in rule) {
        dependency = "graph-state";
      } else if ("whenState" in rule) {
        dependency = worstDependency(dependency, "item-state");
        var thenObj = rule.then;
        if (thenObj && _typeof(thenObj) === "object") {
          for (var _i5 = 0, _Object$values5 = Object.values(thenObj);_i5 < _Object$values5.length; _i5++) {
            var _value2 = _Object$values5[_i5];
            dependency = worstDependency(dependency, classifyValue(_value2));
          }
        }
        var elseObj = rule["else"];
        if (elseObj && _typeof(elseObj) === "object") {
          for (var _i6 = 0, _Object$values6 = Object.values(elseObj);_i6 < _Object$values6.length; _i6++) {
            var _value3 = _Object$values6[_i6];
            dependency = worstDependency(dependency, classifyValue(_value3));
          }
        }
      } else if ("whenData" in rule) {
        var _thenObj = rule.then;
        if (_thenObj && _typeof(_thenObj) === "object") {
          for (var _i7 = 0, _Object$values7 = Object.values(_thenObj);_i7 < _Object$values7.length; _i7++) {
            var _value4 = _Object$values7[_i7];
            dependency = worstDependency(dependency, classifyValue(_value4));
          }
        }
        var _elseObj = rule["else"];
        if (_elseObj && _typeof(_elseObj) === "object") {
          for (var _i8 = 0, _Object$values8 = Object.values(_elseObj);_i8 < _Object$values8.length; _i8++) {
            var _value5 = _Object$values8[_i8];
            dependency = worstDependency(dependency, classifyValue(_value5));
          }
        }
      } else {
        for (var _i9 = 0, _Object$entries = Object.entries(rule);_i9 < _Object$entries.length; _i9++) {
          var _Object$entries$_i = _slicedToArray(_Object$entries[_i9], 2), key = _Object$entries$_i[0], _value6 = _Object$entries$_i[1];
          if (RULE_CONTROL_KEYS.has(key))
            continue;
          dependency = worstDependency(dependency, classifyValue(_value6));
          if ((key === "x" || key === "y") && isAttributeBinding(_value6)) {
            var attr = _value6.attribute;
            if (key === "x" && !xAttribute)
              xAttribute = attr;
            if (key === "y" && !yAttribute)
              yAttribute = attr;
          }
        }
      }
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return {
    dependency,
    xAttribute,
    yAttribute
  };
}
var DEFAULT_NODE_DISPLAY_DATA = {
  size: 10,
  color: "#666",
  opacity: 1,
  shape: "circle",
  rotationAlignment: "viewport",
  labelRotationAlignment: "viewport",
  visibility: "visible",
  depth: "nodes",
  zIndex: 0,
  label: "",
  labelColor: "#000",
  labelSize: 12,
  labelFont: "sans-serif",
  labelVisibility: "auto",
  labelPosition: "right",
  labelAngle: 0,
  labelDepth: "nodes",
  backdropVisibility: "hidden",
  backdropColor: "transparent",
  backdropShadowColor: "transparent",
  backdropShadowBlur: 0,
  backdropPadding: 0,
  backdropBorderColor: "transparent",
  backdropBorderWidth: 0,
  backdropCornerRadius: 0,
  backdropLabelPadding: -1,
  backdropArea: "both",
  labelAttachment: null,
  labelAttachmentPlacement: "below"
};
var DEFAULT_EDGE_DISPLAY_DATA = {
  size: 1,
  color: "#ccc",
  opacity: 1,
  path: "straight",
  selfLoopPath: "loop",
  parallelSpread: 0.25,
  tail: "none",
  head: "none",
  visibility: "visible",
  depth: "edges",
  zIndex: 0,
  label: "",
  labelColor: "#666",
  labelVisibility: "auto",
  labelDepth: "edges"
};
var RULE_CONTROL_KEYS = new Set(["when", "whenState", "whenData", "then", "else"]);
var NODE_DEFAULT_KEYS = Object.keys(DEFAULT_NODE_DISPLAY_DATA);
var NODE_DEFAULT_VALUES = Object.values(DEFAULT_NODE_DISPLAY_DATA);
var EDGE_DEFAULT_KEYS = Object.keys(DEFAULT_EDGE_DISPLAY_DATA);
var EDGE_DEFAULT_VALUES = Object.values(DEFAULT_EDGE_DISPLAY_DATA);
function applyStyleRule(result, rule, attributes, state, graphState, graph, staticDefaults) {
  for (var key in rule) {
    var _result$key;
    if (RULE_CONTROL_KEYS.has(key))
      continue;
    var defaultValue = (_result$key = result[key]) !== null && _result$key !== undefined ? _result$key : staticDefaults[key];
    result[key] = resolveGraphicValue(rule[key], attributes, state, graphState, graph, defaultValue);
  }
  if ("depth" in rule && !("labelDepth" in rule)) {
    result.labelDepth = result.depth;
  }
}
function applyStyleRules(result, rules, attributes, state, graphState, graph, staticDefaults) {
  var _iterator2 = _createForOfIteratorHelper(rules), _step2;
  try {
    for (_iterator2.s();!(_step2 = _iterator2.n()).done; ) {
      var rule = _step2.value;
      if ("matchData" in rule && "cases" in rule) {
        var _attributes;
        var key = String((_attributes = attributes[rule.matchData]) !== null && _attributes !== undefined ? _attributes : "");
        var cases = rule.cases;
        if (key in cases)
          applyStyleRule(result, cases[key], attributes, state, graphState, graph, staticDefaults);
      } else if ("matchState" in rule && "cases" in rule) {
        var _state;
        var _key = String((_state = state[rule.matchState]) !== null && _state !== undefined ? _state : "");
        var _cases2 = rule.cases;
        if (_key in _cases2)
          applyStyleRule(result, _cases2[_key], attributes, state, graphState, graph, staticDefaults);
      } else if ("when" in rule && "then" in rule) {
        var whenFn = rule.when;
        if (!whenFn(attributes, state, graphState, graph))
          continue;
        applyStyleRule(result, rule.then, attributes, state, graphState, graph, staticDefaults);
      } else if ("whenState" in rule && "then" in rule) {
        if (!evaluateStatePredicate(rule.whenState, state))
          continue;
        applyStyleRule(result, rule.then, attributes, state, graphState, graph, staticDefaults);
      } else if ("whenData" in rule && "then" in rule) {
        if (!evaluateDataPredicate(rule.whenData, attributes))
          continue;
        applyStyleRule(result, rule.then, attributes, state, graphState, graph, staticDefaults);
      } else {
        applyStyleRule(result, rule, attributes, state, graphState, graph, staticDefaults);
      }
    }
  } catch (err) {
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
}
function evaluateNodeStyle(styleDeclaration, attributes, state, graphState, graph, target) {
  var result = target || {};
  var r = result;
  for (var i = 0, l = NODE_DEFAULT_KEYS.length;i < l; i++) {
    r[NODE_DEFAULT_KEYS[i]] = NODE_DEFAULT_VALUES[i];
  }
  r.x = undefined;
  r.y = undefined;
  r.labelBackgroundColor = undefined;
  r.labelBackgroundPadding = undefined;
  r.labelCursor = undefined;
  if (!styleDeclaration) {
    var _ref5, _ref6, _ref7, _ref8, _ref9;
    r.x = (_ref5 = attributes.x) !== null && _ref5 !== undefined ? _ref5 : 0;
    r.y = (_ref6 = attributes.y) !== null && _ref6 !== undefined ? _ref6 : 0;
    result.size = (_ref7 = attributes.size) !== null && _ref7 !== undefined ? _ref7 : 10;
    result.color = (_ref8 = attributes.color) !== null && _ref8 !== undefined ? _ref8 : "#666";
    result.label = (_ref9 = attributes.label) !== null && _ref9 !== undefined ? _ref9 : "";
    return result;
  }
  var rules = Array.isArray(styleDeclaration) ? styleDeclaration : [styleDeclaration];
  applyStyleRules(r, rules, attributes, state, graphState, graph, DEFAULT_NODE_DISPLAY_DATA);
  return result;
}
function evaluateEdgeStyle(styleDeclaration, attributes, state, graphState, graph, target) {
  var result = target || {};
  var r = result;
  for (var i = 0, l = EDGE_DEFAULT_KEYS.length;i < l; i++) {
    r[EDGE_DEFAULT_KEYS[i]] = EDGE_DEFAULT_VALUES[i];
  }
  if (!styleDeclaration) {
    var _ref0, _ref1, _ref10;
    result.size = (_ref0 = attributes.size) !== null && _ref0 !== undefined ? _ref0 : 1;
    result.color = (_ref1 = attributes.color) !== null && _ref1 !== undefined ? _ref1 : "#ccc";
    result.label = (_ref10 = attributes.label) !== null && _ref10 !== undefined ? _ref10 : "";
    return result;
  }
  var rules = Array.isArray(styleDeclaration) ? styleDeclaration : [styleDeclaration];
  applyStyleRules(r, rules, attributes, state, graphState, graph, DEFAULT_EDGE_DISPLAY_DATA);
  if (typeof r.labelPosition === "number")
    r.labelPosition = undefined;
  return result;
}
function resolveStageStyleValue(value, graphState, defaultValue) {
  var _ref11, _ref14;
  if (value === undefined || value === null)
    return defaultValue;
  if (typeof value === "function")
    return (_ref11 = value(graphState)) !== null && _ref11 !== undefined ? _ref11 : defaultValue;
  if (_typeof(value) === "object" && "when" in value) {
    var _ref12;
    var cond = value;
    var matches = cond.when(graphState);
    var branch = matches ? cond.then : cond["else"];
    if (branch === undefined)
      return defaultValue;
    if (typeof branch === "function")
      return (_ref12 = branch(graphState)) !== null && _ref12 !== undefined ? _ref12 : defaultValue;
    return branch !== null && branch !== undefined ? branch : defaultValue;
  }
  if (_typeof(value) === "object" && "whenState" in value) {
    var _ref13;
    var _cond = value;
    var _matches = evaluateStatePredicate(_cond.whenState, graphState);
    var _branch4 = _matches ? _cond.then : _cond["else"];
    if (_branch4 === undefined)
      return defaultValue;
    if (typeof _branch4 === "function")
      return (_ref13 = _branch4(graphState)) !== null && _ref13 !== undefined ? _ref13 : defaultValue;
    return _branch4 !== null && _branch4 !== undefined ? _branch4 : defaultValue;
  }
  return (_ref14 = value) !== null && _ref14 !== undefined ? _ref14 : defaultValue;
}
function evaluateStageStyle(styleDeclaration, graphState) {
  var result = {};
  if (!styleDeclaration)
    return result;
  var rules = Array.isArray(styleDeclaration) ? styleDeclaration : [styleDeclaration];
  var _iterator3 = _createForOfIteratorHelper(rules), _step3;
  try {
    for (_iterator3.s();!(_step3 = _iterator3.n()).done; ) {
      var rule = _step3.value;
      if ("when" in rule && "then" in rule) {
        var matches = rule.when(graphState);
        var branch = matches ? rule.then : rule["else"];
        if (branch && _typeof(branch) === "object") {
          applyStageStyleRule(result, branch, graphState);
        }
      } else if ("whenState" in rule && "then" in rule) {
        var _matches2 = evaluateStatePredicate(rule.whenState, graphState);
        var _branch5 = _matches2 ? rule.then : rule["else"];
        if (_branch5 && _typeof(_branch5) === "object") {
          applyStageStyleRule(result, _branch5, graphState);
        }
      } else {
        applyStageStyleRule(result, rule, graphState);
      }
    }
  } catch (err) {
    _iterator3.e(err);
  } finally {
    _iterator3.f();
  }
  return result;
}
function applyStageStyleRule(result, rule, graphState) {
  for (var _i0 = 0, _Object$entries2 = Object.entries(rule);_i0 < _Object$entries2.length; _i0++) {
    var _Object$entries2$_i = _slicedToArray(_Object$entries2[_i0], 2), key = _Object$entries2$_i[0], value = _Object$entries2$_i[1];
    if (RULE_CONTROL_KEYS.has(key))
      continue;
    result[key] = resolveStageStyleValue(value, graphState);
  }
}
var TypedEventEmitter = /* @__PURE__ */ function(_ref) {
  function TypedEventEmitter() {
    var _this;
    _classCallCheck(this, TypedEventEmitter);
    _this = _callSuper(this, TypedEventEmitter);
    _this.rawEmitter = _this;
    return _this;
  }
  _inherits(TypedEventEmitter, _ref);
  return _createClass(TypedEventEmitter);
}(EventEmitter);
var DEFAULT_PRIMITIVES2 = DEFAULT_PRIMITIVES;
// node_modules/sigma/dist/data-733c2ee0.esm.js
function extend(array, values) {
  var l2 = values.size;
  if (l2 === 0)
    return;
  var l1 = array.length;
  array.length += l2;
  var i = 0;
  values.forEach(function(value) {
    array[l1 + i] = value;
    i++;
  });
}
function assign2(target) {
  target = target || {};
  for (var i = 0, l = arguments.length <= 1 ? 0 : arguments.length - 1;i < l; i++) {
    var o = i + 1 < 1 || arguments.length <= i + 1 ? undefined : arguments[i + 1];
    if (!o)
      continue;
    Object.assign(target, o);
  }
  return target;
}
function hasNewPartialProps(current, partial) {
  for (var k in partial) {
    if (!Object.prototype.hasOwnProperty.call(partial, k))
      continue;
    if (partial[k] !== current[k])
      return true;
  }
  return false;
}
function shallowEqual(a, b) {
  var aProps = a;
  var bProps = b;
  for (var k in aProps) {
    if (!Object.prototype.hasOwnProperty.call(aProps, k))
      continue;
    if (aProps[k] !== bProps[k])
      return false;
  }
  for (var _k in bProps) {
    if (!Object.prototype.hasOwnProperty.call(bProps, _k))
      continue;
    if (bProps[_k] !== aProps[_k])
      return false;
  }
  return true;
}
function setMembership(set, key, present) {
  if (present)
    set.add(key);
  else
    set["delete"](key);
}

// node_modules/sigma/dist/normalization-4a46e800.esm.js
var import_is_graph = __toESM(require_is_graph());
var ANIMATE_DEFAULTS = {
  easing: "quadraticInOut",
  duration: 150
};
function hasForcedLabel(data) {
  return data.labelVisibility === "visible" && data.visibility !== "hidden";
}
function hasBackdrop(data) {
  return data.backdropVisibility === "visible" && data.visibility !== "hidden";
}
function nodeRotationFlags(data) {
  return [data.rotationAlignment === "graph" ? 1 : 0, data.labelRotationAlignment === "graph" ? 1 : 0];
}
function removePositionFromDepthRanges(ranges, depth, position) {
  var fragments = ranges[depth];
  if (!fragments)
    return;
  for (var i = 0;i < fragments.length; i++) {
    var f = fragments[i];
    if (position < f.offset || position >= f.offset + f.count)
      continue;
    if (f.count === 1) {
      fragments.splice(i, 1);
    } else if (position === f.offset) {
      f.offset++;
      f.count--;
    } else if (position === f.offset + f.count - 1) {
      f.count--;
    } else {
      var secondOffset = position + 1;
      var secondCount = f.offset + f.count - secondOffset;
      f.count = position - f.offset;
      fragments.splice(i + 1, 0, {
        offset: secondOffset,
        count: secondCount
      });
    }
    return;
  }
}
function addPositionToDepthRanges(ranges, depth, position) {
  if (!ranges[depth]) {
    ranges[depth] = [{
      offset: position,
      count: 1
    }];
    return;
  }
  var fragments = ranges[depth];
  var insertIdx = fragments.length;
  for (var i = 0;i < fragments.length; i++) {
    if (position < fragments[i].offset) {
      insertIdx = i;
      break;
    }
  }
  var prev = insertIdx > 0 ? fragments[insertIdx - 1] : null;
  var next = insertIdx < fragments.length ? fragments[insertIdx] : null;
  var mergeWithPrev = prev && prev.offset + prev.count === position;
  var mergeWithNext = next && position + 1 === next.offset;
  if (mergeWithPrev && mergeWithNext) {
    prev.count += 1 + next.count;
    fragments.splice(insertIdx, 1);
  } else if (mergeWithPrev) {
    prev.count++;
  } else if (mergeWithNext) {
    next.offset--;
    next.count++;
  } else {
    fragments.splice(insertIdx, 0, {
      offset: position,
      count: 1
    });
  }
}
function validateGraph(graph) {
  if (!import_is_graph.default(graph))
    throw new Error("Sigma: invalid graph instance.");
}
function createNormalizationFunction(extent) {
  var _extent$x = _slicedToArray(extent.x, 2), minX = _extent$x[0], maxX = _extent$x[1], _extent$y = _slicedToArray(extent.y, 2), minY = _extent$y[0], maxY = _extent$y[1];
  var ratio = Math.max(maxX - minX, maxY - minY), dX = (maxX + minX) / 2, dY = (maxY + minY) / 2;
  if (ratio === 0 || Math.abs(ratio) === Infinity || isNaN(ratio))
    ratio = 1;
  if (isNaN(dX))
    dX = 0;
  if (isNaN(dY))
    dY = 0;
  var fn = function fn(data) {
    return {
      x: 0.5 + (data.x - dX) / ratio,
      y: 0.5 + (data.y - dY) / ratio
    };
  };
  fn.applyTo = function(data) {
    data.x = 0.5 + (data.x - dX) / ratio;
    data.y = 0.5 + (data.y - dY) / ratio;
  };
  fn.inverse = function(data) {
    return {
      x: dX + ratio * (data.x - 0.5),
      y: dY + ratio * (data.y - 0.5)
    };
  };
  fn.ratio = ratio;
  return fn;
}

// node_modules/sigma/settings/dist/sigma-settings.esm.js
var DEFAULT_SETTINGS = {
  hideEdgesOnMove: false,
  hideLabelsOnMove: false,
  renderLabels: true,
  renderEdgeLabels: false,
  edgeLabelAnchors: "nodeLabels",
  enableEdgeEvents: false,
  nodeLabelEvents: false,
  edgeLabelEvents: false,
  pickingDownSizingRatio: 2,
  nodePickingPadding: 0,
  edgePickingPadding: 4,
  labelPickingPadding: 10,
  stagePadding: 30,
  minEdgeThickness: 1.7,
  antiAliasingFeather: 1,
  antialiasEdges: true,
  antialiasNodes: true,
  dragTimeout: 100,
  draggedEventsTolerance: 3,
  inertiaDuration: 200,
  inertiaRatio: 3,
  zoomDuration: 250,
  zoomingRatio: 1.7,
  doubleClickTimeout: 300,
  doubleClickZoomingRatio: 2.2,
  doubleClickZoomingDuration: 200,
  tapMoveTolerance: 10,
  zoomToSizeRatioFunction: Math.sqrt,
  itemSizesReference: "positions",
  autoRescale: true,
  autoRescaleContent: "positions",
  enableNodeDrag: false,
  getDraggedNodes: function getDraggedNodes(node) {
    return [node];
  },
  dragPositionToAttributes: null,
  labelDensity: 1,
  labelGridCellSize: 100,
  labelRenderedSizeThreshold: 6,
  labelPixelSnapping: true,
  minCameraRatio: null,
  maxCameraRatio: null,
  enableCameraZooming: true,
  enableCameraPanning: true,
  enableCameraRotation: true,
  enableCameraMouseRotation: true,
  cameraPanBoundaries: null,
  gestureTarget: "graph",
  sharedGestureWheelMessage: "Use Ctrl + scroll to zoom the graph",
  sharedGestureAppleWheelMessage: "Use ⌘ + scroll to zoom the graph",
  sharedGestureTouchMessage: "Use two fingers to move the graph",
  allowInvalidContainer: false,
  DEBUG_displayPickingLayer: false,
  DEBUG_logShaders: false,
  DEBUG_logRenderStats: false,
  DEBUG_gpuTimerQueries: false
};
function validateSettings(settings) {
  if (typeof settings.labelDensity !== "number" || settings.labelDensity < 0) {
    throw new Error("Settings: invalid `labelDensity`. Expecting a positive number.");
  }
  var { minCameraRatio, maxCameraRatio } = settings;
  if (typeof minCameraRatio === "number" && typeof maxCameraRatio === "number" && maxCameraRatio < minCameraRatio) {
    throw new Error("Settings: invalid camera ratio boundaries. Expecting `maxCameraRatio` to be greater than `minCameraRatio`.");
  }
}
function resolveSettings(settings) {
  return assign2({}, DEFAULT_SETTINGS, settings);
}

// node_modules/sigma/dist/misc-0e506b5b.esm.js
var FONT_STYLE_KEYWORDS = new Set(["italic", "oblique"]);
var FONT_WEIGHT_KEYWORDS = new Set(["bold", "bolder", "lighter"]);
function parseFontString(font) {
  var weight = "normal";
  var style = "normal";
  var trimmed = font.trim();
  var parts = trimmed.split(/\s+/);
  var familyStart = 0;
  for (var i = 0;i < parts.length; i++) {
    var lower = parts[i].toLowerCase();
    if (FONT_STYLE_KEYWORDS.has(lower)) {
      style = lower;
      familyStart = i + 1;
    } else if (FONT_WEIGHT_KEYWORDS.has(lower) || /^\d{3}$/.test(lower)) {
      weight = lower;
      familyStart = i + 1;
    } else if (lower === "normal") {
      familyStart = i + 1;
    } else {
      break;
    }
  }
  var family = parts.slice(familyStart).join(" ");
  return {
    family: family || trimmed,
    weight,
    style
  };
}
function createElement(tag, style, attributes) {
  var element = document.createElement(tag);
  if (style) {
    for (var k in style) {
      element.style[k] = style[k];
    }
  }
  if (attributes) {
    for (var _k in attributes) {
      element.setAttribute(_k, attributes[_k]);
    }
  }
  return element;
}
function getPixelRatio() {
  if (typeof window.devicePixelRatio !== "undefined")
    return window.devicePixelRatio;
  return 1;
}

// node_modules/sigma/dist/factory-63e3ce33.esm.js
function getAttributeItemsCount(attr) {
  var isFloat = attr.type === WebGL2RenderingContext.FLOAT && !attr.normalized;
  var isPackedBytes = attr.type === WebGL2RenderingContext.UNSIGNED_BYTE && attr.size === 4 && attr.normalized;
  if (!isFloat && !isPackedBytes)
    throw new Error('Attribute "'.concat(attr.name, '" is invalid: only non-normalized FLOAT and normalized UNSIGNED_BYTE with size 4 are supported.'));
  return attr.normalized ? 1 : attr.size;
}
function getAttributesItemsCount(attrs) {
  var res = 0;
  attrs.forEach(function(attr) {
    return res += getAttributeItemsCount(attr);
  });
  return res;
}
function loadShader(type, gl, source) {
  var glType = type === "VERTEX" ? gl.VERTEX_SHADER : gl.FRAGMENT_SHADER;
  var shader = gl.createShader(glType);
  if (shader === null) {
    throw new Error("loadShader: error while creating the shader");
  }
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  var successfullyCompiled = gl.getShaderParameter(shader, gl.COMPILE_STATUS);
  if (!successfullyCompiled) {
    var infoLog = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(`loadShader: error while compiling the shader:
`.concat(infoLog, `
`).concat(source));
  }
  return shader;
}
function loadVertexShader(gl, source) {
  return loadShader("VERTEX", gl, source);
}
function loadFragmentShader(gl, source) {
  return loadShader("FRAGMENT", gl, source);
}
function loadProgram(gl, shaders) {
  var program = gl.createProgram();
  if (program === null) {
    throw new Error("loadProgram: error while creating the program.");
  }
  var i, l;
  for (i = 0, l = shaders.length;i < l; i++)
    gl.attachShader(program, shaders[i]);
  gl.linkProgram(program);
  var successfullyLinked = gl.getProgramParameter(program, gl.LINK_STATUS);
  if (!successfullyLinked) {
    var info = gl.getProgramInfoLog(program);
    gl.deleteProgram(program);
    throw new Error("loadProgram: error while linking the program: ".concat(info));
  }
  return program;
}
function killProgram(_ref) {
  var { gl, buffer, program, vertexShader, fragmentShader } = _ref;
  gl.deleteShader(vertexShader);
  gl.deleteShader(fragmentShader);
  gl.deleteProgram(program);
  gl.deleteBuffer(buffer);
}
function numberToGLSLFloat(n) {
  return n % 1 === 0 ? n.toFixed(1) : n.toString();
}
var shapeInstanceRegistry = new Map;
var shapeIdMap = new Map;
var nextShapeId = 0;
function getStaticAttributeDefault(shape, attr) {
  var _shape$variables;
  var declaredDefault = (_shape$variables = shape.variables) === null || _shape$variables === undefined || (_shape$variables = _shape$variables[attr.source || attr.name.replace(/^a_/, "")]) === null || _shape$variables === undefined ? undefined : _shape$variables["default"];
  var value = typeof declaredDefault === "number" ? declaredDefault : typeof attr.defaultValue === "number" ? attr.defaultValue : 0;
  return numberToGLSLFloat(value);
}
function generateSDFCall(shape, uv, size) {
  var _shape$attributes;
  var attributeExpr = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : function(attr) {
    return "v_".concat(attr.name.replace(/^a_/, ""));
  };
  var params = [uv, size].concat(_toConsumableArray(shape.uniforms.filter(function(u) {
    return u.type === "float";
  }).map(function(u) {
    var _ref;
    return numberToGLSLFloat((_ref = u.value) !== null && _ref !== undefined ? _ref : 0);
  })), _toConsumableArray(((_shape$attributes = shape.attributes) !== null && _shape$attributes !== undefined ? _shape$attributes : []).map(attributeExpr)));
  return "sdf_".concat(shape.name, "(").concat(params.join(", "), ")");
}
function generateShapeSlug(shape) {
  var _shape$attributes2;
  var slug = shape.name;
  var nonZeroParams = shape.uniforms.filter(function(u) {
    return u.type === "float" && u.value !== undefined && u.value !== 0;
  }).map(function(u) {
    return "".concat(u.name.replace("u_", ""), "=").concat(u.value);
  }).sort();
  var attributeParams = ((_shape$attributes2 = shape.attributes) !== null && _shape$attributes2 !== undefined ? _shape$attributes2 : []).map(function(a) {
    var _a$source;
    return "".concat(a.name, "@").concat((_a$source = a.source) !== null && _a$source !== undefined ? _a$source : "", "=").concat(getStaticAttributeDefault(shape, a));
  });
  var params = [].concat(_toConsumableArray(nonZeroParams), _toConsumableArray(attributeParams));
  if (params.length > 0)
    slug += "#" + params.join("#");
  return slug;
}
function registerShapeInstance(shape) {
  var slug = generateShapeSlug(shape);
  if (!shapeInstanceRegistry.has(slug)) {
    var uniformValues = {};
    var _iterator = _createForOfIteratorHelper(shape.uniforms), _step;
    try {
      for (_iterator.s();!(_step = _iterator.n()).done; ) {
        var u = _step.value;
        if (u.type === "float" && u.value !== undefined)
          uniformValues[u.name] = u.value;
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
    shapeInstanceRegistry.set(slug, {
      shape,
      uniformValues,
      slug
    });
    shapeIdMap.set(slug, nextShapeId++);
  }
  return slug;
}
function getShapeId(slug) {
  var _shapeIdMap$get;
  return (_shapeIdMap$get = shapeIdMap.get(slug)) !== null && _shapeIdMap$get !== undefined ? _shapeIdMap$get : -1;
}
function deduplicateShapeGLSL(shapes) {
  var glslParts = [];
  var seenHelpers = new Set;
  var seenShapes = new Set;
  var rotate2DPattern = /mat2 rotate2D\(float angle\)\s*\{[^}]+\}/;
  var _iterator2 = _createForOfIteratorHelper(shapes), _step2;
  try {
    for (_iterator2.s();!(_step2 = _iterator2.n()).done; ) {
      var shape = _step2.value;
      if (seenShapes.has(shape.name))
        continue;
      seenShapes.add(shape.name);
      var glsl = shape.glsl;
      if (rotate2DPattern.test(glsl)) {
        if (seenHelpers.has("rotate2D"))
          glsl = glsl.replace(rotate2DPattern, "");
        else
          seenHelpers.add("rotate2D");
      }
      glslParts.push(glsl);
    }
  } catch (err) {
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
  return glslParts.join(`
`);
}
function getAllShapeGLSL() {
  return deduplicateShapeGLSL(Array.from(shapeInstanceRegistry.values()).map(function(r) {
    return r.shape;
  }));
}
function generateShapeSelectorGLSL(dynamicAttributeNames) {
  var shapes = Array.from(shapeInstanceRegistry.entries());
  if (shapes.length === 0) {
    return `
float querySDF(int shapeId, vec2 uv, float size) {
  return length(uv) - size;
}
`;
  }
  var cases = shapes.map(function(_ref2, index) {
    var _ref3 = _slicedToArray(_ref2, 2), slug = _ref3[0], shape = _ref3[1].shape;
    var sdfCall = generateSDFCall(shape, "uv", "size", function(a) {
      var name = a.name.replace(/^a_/, "");
      return dynamicAttributeNames !== null && dynamicAttributeNames !== undefined && dynamicAttributeNames.has(name) ? "g_".concat(name) : getStaticAttributeDefault(shape, a);
    });
    return "    case ".concat(index, ": return ").concat(sdfCall, "; // ").concat(slug);
  }).join(`
`);
  return `
float querySDF(int shapeId, vec2 uv, float size) {
  switch (shapeId) {
`.concat(cases, `
    default: return length(uv) - size;
  }
}
`);
}
function getShapeGLSLForShapes(shapes) {
  return deduplicateShapeGLSL(shapes);
}
function dedupeShapeUniforms(shapes) {
  return _toConsumableArray(new Map(shapes.flatMap(function(s) {
    return s.uniforms;
  }).map(function(u) {
    return [u.name, u];
  })).values());
}
function generateNodeShapeSelectorGLSL(shapes, shapeGlobalIds) {
  if (shapes.length === 0) {
    return `
void queryNodeSDF(int shapeId, vec2 uv, float size) {
  context.sdf = length(uv) - size;
  context.inradiusFactor = 1.0;
}
`;
  }
  var getSdfCall = function getSdfCall(shape) {
    return generateSDFCall(shape, "uv", "size");
  };
  var getInradiusFactor = function getInradiusFactor(shape) {
    var _shape$inradiusFactor, _shape$inradiusFactor2;
    return (_shape$inradiusFactor = shape.inradiusFactorGLSL) !== null && _shape$inradiusFactor !== undefined ? _shape$inradiusFactor : numberToGLSLFloat((_shape$inradiusFactor2 = shape.inradiusFactor) !== null && _shape$inradiusFactor2 !== undefined ? _shape$inradiusFactor2 : 1);
  };
  if (shapes.length === 1) {
    var shape = shapes[0];
    return `
void queryNodeSDF(int shapeId, vec2 uv, float size) {
  context.sdf = `.concat(getSdfCall(shape), `;
  context.inradiusFactor = `).concat(getInradiusFactor(shape), `;
}
`);
  }
  var cases = shapes.map(function(shape, index) {
    return "    case ".concat(index, ": // ").concat(shape.name, `
      context.sdf = `).concat(getSdfCall(shape), `;
      context.inradiusFactor = `).concat(getInradiusFactor(shape), `;
      break;`);
  }).join(`
`);
  var defaultShape = shapes[0];
  var globalToLocalFunction = "";
  var shapeIdExpr = "shapeId";
  if (shapeGlobalIds && shapeGlobalIds.length > 1) {
    var conversionCases = shapeGlobalIds.map(function(globalId, localIndex) {
      return "    case ".concat(globalId, ": return ").concat(localIndex, "; // ").concat(shapes[localIndex].name);
    }).join(`
`);
    globalToLocalFunction = `
int globalToLocalShapeId(int globalId) {
  switch (globalId) {
`.concat(conversionCases, `
    default: return 0;
  }
}
`);
    shapeIdExpr = "globalToLocalShapeId(shapeId)";
  }
  return "".concat(globalToLocalFunction, `
void queryNodeSDF(int shapeId, vec2 uv, float size) {
  switch (`).concat(shapeIdExpr, `) {
`).concat(cases, `
    default:
      context.sdf = `).concat(getSdfCall(defaultShape), `;
      context.inradiusFactor = `).concat(getInradiusFactor(defaultShape), `;
  }
}
`);
}
var POSITION_MODE_MAP = {
  right: 0,
  left: 1,
  above: 2,
  below: 3,
  over: 4
};
var DEFAULT_LABEL_MARGIN = 5;
var DEFAULT_LABEL_BACKGROUND_PADDING = 3;
var GLSL_NODE_SIZE_TO_PIXELS = `
float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
float nodeRadiusGraphSpace = nodeSize * u_correctionRatio / u_sizeRatio * 2.0;
float nodeRadiusNDC = nodeRadiusGraphSpace * matrixScaleX;
float nodeRadiusPixels = nodeRadiusNDC * u_resolution.x / 2.0;
`;
var GLSL_ROTATE_2D = `
mat2 rotate2D(float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return mat2(c, -s, s, c);
}
`;
var GLSL_GET_LABEL_DIRECTION = `
vec2 getLabelDirection(float positionMode) {
  if (positionMode < 0.5) return vec2(1.0, 0.0);   // Right
  if (positionMode < 1.5) return vec2(-1.0, 0.0);  // Left
  if (positionMode < 2.5) return vec2(0.0, -1.0);  // Above
  if (positionMode < 3.5) return vec2(0.0, 1.0);   // Below
  return vec2(0.0);                                 // Over (centered)
}
`;
var GLSL_SDF_BOX = `
float sdfBox(vec2 p, vec2 halfSize) {
  vec2 d = abs(p) - halfSize;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}
`;
var GLSL_SDF_ROTATED_BOX = `
float sdfRotatedBox(vec2 p, vec2 halfSize, float angle) {
  float c = cos(-angle);
  float s = sin(-angle);
  vec2 rotatedP = mat2(c, -s, s, c) * p;
  return sdfBox(rotatedP, halfSize);
}
`;
var GLSL_SDF_ROUNDED_BOX = `
float sdfRoundedBox(vec2 p, vec2 halfSize, float radius) {
  vec2 d = abs(p) - halfSize + radius;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - radius;
}
`;
var GLSL_SDF_ROUNDED_ROTATED_BOX = `
float sdfRoundedRotatedBox(vec2 p, vec2 halfSize, float angle, float radius) {
  float c = cos(-angle);
  float s = sin(-angle);
  vec2 rotatedP = mat2(c, -s, s, c) * p;
  return sdfRoundedBox(rotatedP, halfSize, radius);
}
`;
var GLSL_LABEL_BOX_CENTER = `
vec2 labelBoxCenter(float positionMode, float labelStart, vec2 halfSize, float textHalfY) {
  if (positionMode < 0.5) return vec2(labelStart + halfSize.x, 0.0);    // right
  if (positionMode < 1.5) return vec2(-(labelStart + halfSize.x), 0.0); // left
  if (positionMode < 2.5) return vec2(0.0, -(labelStart + textHalfY));  // above
  if (positionMode < 3.5) return vec2(0.0, labelStart + textHalfY);     // below
  return vec2(0.0);                                                     // over
}
`;
var NODE_DATA_TEXELS_PER_NODE = 2;
var GLSL_READ_NODE_DATA = `
vec4 readNodeData(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(NODE_DATA_TEXELS_PER_NODE, `;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  return texelFetch(nodeDataTexture, coord, 0);
}
`);
var GLSL_READ_NODE_FLAGS = `
vec4 readNodeFlags(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(NODE_DATA_TEXELS_PER_NODE, ` + 1;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  return texelFetch(nodeDataTexture, coord, 0);
}
`);
var GLSL_READ_NODE_COLOR = `
vec4 readNodeColor(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(NODE_DATA_TEXELS_PER_NODE, ` + 1;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  vec4 texel = texelFetch(nodeDataTexture, coord, 0);
  float r = floor(texel.b / 65536.0);
  float g = floor(mod(texel.b, 65536.0) / 256.0);
  float b = mod(texel.b, 256.0);
  return vec4(r / 255.0, g / 255.0, b / 255.0, texel.a);
}
`);
var GLSL_READ_FRAME_TEXEL = `
vec4 readFrameTexel(sampler2D frameTexture, int frameTextureWidth, int index) {
  ivec2 coord = ivec2(index % frameTextureWidth, index / frameTextureWidth);
  return texelFetch(frameTexture, coord, 0);
}
`;
function generateFindEdgeDistanceForShapes(shapes, shapeGlobalIds) {
  var sdfCall = function sdfCall(shape) {
    return generateSDFCall(shape, "uv", "size");
  };
  if (shapes.length === 1) {
    return {
      code: findEdgeDistanceLoop(sdfCall(shapes[0])),
      multiShape: false
    };
  }
  var cases = shapes.map(function(shape, index) {
    return "    case ".concat(shapeGlobalIds ? shapeGlobalIds[index] : index, ": return ").concat(sdfCall(shape), ";");
  }).join(`
`);
  var code = `
float queryShapeSDF(int shapeId, vec2 uv, float size) {
  switch (shapeId) {
`.concat(cases, `
    default: return `).concat(sdfCall(shapes[0]), `;
  }
}
int g_shapeId;
`).concat(findEdgeDistanceLoop("queryShapeSDF(g_shapeId, uv, size)"), `
`);
  return {
    code,
    multiShape: true
  };
}
function findEdgeDistanceLoop(sdfExpr) {
  return `
float findEdgeDistance(vec2 direction, float size) {
  float lo = 0.0, hi = 2.0;
  for (int i = 0; i < 8; i++) {
    float mid = (lo + hi) * 0.5;
    vec2 uv = direction * mid;
    if (`.concat(sdfExpr, ` < 0.0) lo = mid; else hi = mid;
  }
  return (lo + hi) * 0.5;
}
`);
}
function _superPropBase(t, o) {
  for (;!{}.hasOwnProperty.call(t, o) && (t = _getPrototypeOf(t)) !== null; )
    ;
  return t;
}
function _get() {
  return _get = typeof Reflect != "undefined" && Reflect.get ? Reflect.get.bind() : function(e, t, r) {
    var p = _superPropBase(e, t);
    if (p) {
      var n = Object.getOwnPropertyDescriptor(p, t);
      return n.get ? n.get.call(arguments.length < 3 ? e : r) : n.value;
    }
  }, _get.apply(null, arguments);
}
function _superPropGet(t, o, e, r) {
  var p = _get(_getPrototypeOf(1 & r ? t.prototype : t), o, e);
  return 2 & r && typeof p == "function" ? function(t) {
    return p.apply(e, t);
  } : p;
}
var INITIAL_CAPACITY = 1024;
var GROWTH_FACTOR = 1.5;
var HIDDEN_ITEM_INDEX = -1;
var DataTexture = /* @__PURE__ */ function() {
  function DataTexture(gl, texelsPerItem) {
    var initialCapacity = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : INITIAL_CAPACITY;
    _classCallCheck(this, DataTexture);
    _defineProperty(this, "texture", null);
    _defineProperty(this, "dirty", false);
    _defineProperty(this, "dirtyRangeStart", Infinity);
    _defineProperty(this, "dirtyRangeEnd", -1);
    _defineProperty(this, "indexMap", new Map);
    _defineProperty(this, "freeIndices", []);
    _defineProperty(this, "nextIndex", 0);
    this.gl = gl;
    this.maxTextureSize = gl.getParameter(gl.MAX_TEXTURE_SIZE);
    this.TEXELS_PER_ITEM = texelsPerItem;
    this.capacity = this.roundUpToPowerOfTwo(initialCapacity);
    var dims = this.computeTextureDimensions(this.capacity);
    this.textureWidth = dims.width;
    this.textureHeight = dims.height;
    this.data = new Float32Array(this.textureWidth * this.textureHeight * 4);
    this.createTexture();
  }
  return _createClass(DataTexture, [{
    key: "computeTextureDimensions",
    value: function computeTextureDimensions(itemCapacity) {
      var totalTexels = itemCapacity * this.TEXELS_PER_ITEM;
      var width = Math.min(totalTexels, this.maxTextureSize);
      var height = Math.ceil(totalTexels / width);
      return {
        width,
        height
      };
    }
  }, {
    key: "roundUpToPowerOfTwo",
    value: function roundUpToPowerOfTwo(n) {
      return Math.pow(2, Math.ceil(Math.log2(Math.max(1, n))));
    }
  }, {
    key: "createTexture",
    value: function createTexture() {
      var gl = this.gl;
      this.texture = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, this.texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, this.textureWidth, this.textureHeight, 0, gl.RGBA, gl.FLOAT, this.data);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.bindTexture(gl.TEXTURE_2D, null);
    }
  }, {
    key: "resize",
    value: function resize(newCapacity) {
      if (newCapacity <= this.capacity)
        return;
      var targetCapacity = this.roundUpToPowerOfTwo(Math.ceil(newCapacity * GROWTH_FACTOR));
      var gl = this.gl;
      var newDims = this.computeTextureDimensions(targetCapacity);
      var newData = new Float32Array(newDims.width * newDims.height * 4);
      newData.set(this.data);
      if (this.texture) {
        gl.deleteTexture(this.texture);
      }
      this.data = newData;
      this.capacity = targetCapacity;
      this.textureWidth = newDims.width;
      this.textureHeight = newDims.height;
      this.createTexture();
      this.dirty = true;
      this.dirtyRangeStart = 0;
      this.dirtyRangeEnd = this.nextIndex;
    }
  }, {
    key: "allocate",
    value: function allocate(key) {
      var existing = this.indexMap.get(key);
      if (existing !== undefined) {
        return existing;
      }
      var index;
      if (this.freeIndices.length > 0) {
        index = this.freeIndices.pop();
      } else {
        index = this.nextIndex++;
        if (index >= this.capacity) {
          this.resize(index + 1);
        }
      }
      this.indexMap.set(key, index);
      return index;
    }
  }, {
    key: "free",
    value: function free(key) {
      var index = this.indexMap.get(key);
      if (index === undefined)
        return;
      this.indexMap["delete"](key);
      this.freeIndices.push(index);
      var texelBase = index * this.TEXELS_PER_ITEM * 4;
      for (var i = 0;i < this.TEXELS_PER_ITEM * 4; i++) {
        this.data[texelBase + i] = 0;
      }
      this.markDirty(index);
    }
  }, {
    key: "getIndex",
    value: function getIndex(key) {
      var _this$indexMap$get;
      return (_this$indexMap$get = this.indexMap.get(key)) !== null && _this$indexMap$get !== undefined ? _this$indexMap$get : -1;
    }
  }, {
    key: "has",
    value: function has(key) {
      return this.indexMap.has(key);
    }
  }, {
    key: "markDirty",
    value: function markDirty(index) {
      this.dirty = true;
      this.dirtyRangeStart = Math.min(this.dirtyRangeStart, index);
      this.dirtyRangeEnd = Math.max(this.dirtyRangeEnd, index + 1);
    }
  }, {
    key: "upload",
    value: function upload() {
      if (!this.dirty || !this.texture)
        return;
      var gl = this.gl, textureWidth = this.textureWidth;
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, this.texture);
      var startTexel = this.dirtyRangeStart * this.TEXELS_PER_ITEM;
      var endTexel = Math.min(this.dirtyRangeEnd * this.TEXELS_PER_ITEM, this.capacity * this.TEXELS_PER_ITEM);
      if (startTexel < endTexel) {
        var startRow = Math.floor(startTexel / textureWidth);
        var endRow = Math.floor((endTexel - 1) / textureWidth);
        for (var row = startRow;row <= endRow; row++) {
          var rowStart = row * textureWidth;
          var rowEnd = Math.min(rowStart + textureWidth, this.capacity * this.TEXELS_PER_ITEM);
          var uploadStart = Math.max(startTexel, rowStart);
          var uploadEnd = Math.min(endTexel, rowEnd);
          if (uploadStart < uploadEnd) {
            var xOffset = uploadStart - rowStart;
            var width = uploadEnd - uploadStart;
            var subData = this.data.subarray(uploadStart * 4, uploadEnd * 4);
            gl.texSubImage2D(gl.TEXTURE_2D, 0, xOffset, row, width, 1, gl.RGBA, gl.FLOAT, subData);
          }
        }
      }
      gl.bindTexture(gl.TEXTURE_2D, null);
      this.dirty = false;
      this.dirtyRangeStart = Infinity;
      this.dirtyRangeEnd = -1;
    }
  }, {
    key: "bind",
    value: function bind(textureUnit) {
      var gl = this.gl;
      gl.activeTexture(gl.TEXTURE0 + textureUnit);
      gl.bindTexture(gl.TEXTURE_2D, this.texture);
    }
  }, {
    key: "getTexture",
    value: function getTexture() {
      return this.texture;
    }
  }, {
    key: "getCapacity",
    value: function getCapacity() {
      return this.capacity;
    }
  }, {
    key: "getTextureWidth",
    value: function getTextureWidth() {
      return this.textureWidth;
    }
  }, {
    key: "getTextureHeight",
    value: function getTextureHeight() {
      return this.textureHeight;
    }
  }, {
    key: "getTexelsPerItem",
    value: function getTexelsPerItem() {
      return this.TEXELS_PER_ITEM;
    }
  }, {
    key: "getCount",
    value: function getCount() {
      return this.indexMap.size;
    }
  }, {
    key: "getHighWaterMark",
    value: function getHighWaterMark() {
      return this.nextIndex;
    }
  }, {
    key: "isDirty",
    value: function isDirty() {
      return this.dirty;
    }
  }, {
    key: "clear",
    value: function clear() {
      this.indexMap.clear();
      this.freeIndices = [];
      this.nextIndex = 0;
      this.data.fill(0);
      this.dirty = true;
      this.dirtyRangeStart = 0;
      this.dirtyRangeEnd = this.capacity;
    }
  }, {
    key: "restore",
    value: function restore() {
      this.createTexture();
      this.dirty = false;
      this.dirtyRangeStart = Infinity;
      this.dirtyRangeEnd = -1;
    }
  }, {
    key: "kill",
    value: function kill() {
      if (this.texture) {
        this.gl.deleteTexture(this.texture);
        this.texture = null;
      }
      this.indexMap.clear();
      this.freeIndices = [];
    }
  }]);
}();
function computeAttributeLayout(sources) {
  var offsets = {};
  var specs = {};
  var offset = 0;
  var _iterator = _createForOfIteratorHelper(sources), _step;
  try {
    for (_iterator.s();!(_step = _iterator.n()).done; ) {
      var source = _step.value;
      var _iterator2 = _createForOfIteratorHelper(source.attributes), _step2;
      try {
        for (_iterator2.s();!(_step2 = _iterator2.n()).done; ) {
          var attr = _step2.value;
          var name = attr.name.replace(/^a_/, "");
          if (!(name in offsets)) {
            offsets[name] = offset;
            specs[name] = attr;
            offset += attr.size;
          }
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return {
    floatsPerItem: offset,
    texelsPerItem: Math.max(1, Math.ceil(offset / 4)),
    offsets,
    specs
  };
}
var ItemAttributeTexture = /* @__PURE__ */ function(_DataTexture2) {
  function ItemAttributeTexture(gl, layout, initialCapacity) {
    var _this;
    _classCallCheck(this, ItemAttributeTexture);
    _this = _callSuper(this, ItemAttributeTexture, [gl, layout.texelsPerItem, initialCapacity]);
    _this.floatsPerItem = layout.floatsPerItem;
    return _this;
  }
  _inherits(ItemAttributeTexture, _DataTexture2);
  return _createClass(ItemAttributeTexture, [{
    key: "updateAllAttributes",
    value: function updateAllAttributes(key, packedData) {
      var index = this.indexMap.get(key);
      if (index === undefined) {
        index = this.allocate(key);
      }
      var baseOffset = index * this.TEXELS_PER_ITEM * 4;
      var length = Math.min(packedData.length, this.floatsPerItem);
      for (var i = 0;i < length; i++) {
        this.data[baseOffset + i] = packedData[i];
      }
      this.markDirty(index);
    }
  }, {
    key: "updateAllAttributesAtRow",
    value: function updateAllAttributesAtRow(row, packedData) {
      if (row >= this.capacity)
        this.resize(row + 1);
      var baseOffset = row * this.TEXELS_PER_ITEM * 4;
      var length = Math.min(packedData.length, this.floatsPerItem);
      for (var i = 0;i < length; i++) {
        this.data[baseOffset + i] = packedData[i];
      }
      this.markDirty(row);
    }
  }]);
}(DataTexture);
function buildAttrDescriptors(sources, layout, lifecycleMap) {
  var descriptors = [];
  var seen = new Set;
  for (var srcIdx = 0;srcIdx < sources.length; srcIdx++) {
    var source = sources[srcIdx];
    var _iterator3 = _createForOfIteratorHelper(source.attributes), _step3;
    try {
      for (_iterator3.s();!(_step3 = _iterator3.n()).done; ) {
        var attr = _step3.value;
        var name = attr.name.replace(/^a_/, "");
        if (seen.has(name))
          continue;
        seen.add(name);
        var offset = layout.offsets[name];
        if (offset === undefined)
          continue;
        var hooks = lifecycleMap === null || lifecycleMap === undefined ? undefined : lifecycleMap.get(srcIdx);
        descriptors.push({
          sourceKey: attr.source || name,
          packedOffset: offset,
          size: attr.size,
          isColor: attr.size === 4 && !!attr.normalized,
          defaultNum: typeof attr.defaultValue === "number" ? attr.defaultValue : attr.defaultValue === true ? 1 : 0,
          defaultColor: typeof attr.defaultValue === "string" ? attr.defaultValue : "",
          sourceIndex: srcIdx,
          hasLifecycleHook: !!(hooks !== null && hooks !== undefined && hooks.getAttributeData)
        });
      }
    } catch (err) {
      _iterator3.e(err);
    } finally {
      _iterator3.f();
    }
  }
  return descriptors;
}
function packAttributes(descriptors, data, packed, color, lifecycles, lifecycleIndexOffset) {
  packed.fill(0);
  for (var di = 0, dl = descriptors.length;di < dl; di++) {
    var d = descriptors[di];
    var off = d.packedOffset;
    var value = undefined;
    if (d.hasLifecycleHook) {
      var hooks = lifecycles.get(d.sourceIndex - lifecycleIndexOffset);
      value = hooks.getAttributeData(data, d.sourceKey);
      if (value === null)
        value = data[d.sourceKey];
    } else {
      value = data[d.sourceKey];
    }
    if (d.isColor) {
      var colorStr = typeof value === "string" ? value : d.defaultColor || color;
      var _colorToArray = colorToArray(colorStr), _colorToArray2 = _slicedToArray(_colorToArray, 4), r = _colorToArray2[0], g = _colorToArray2[1], b = _colorToArray2[2], a = _colorToArray2[3];
      packed[off] = r / 255;
      packed[off + 1] = g / 255;
      packed[off + 2] = b / 255;
      packed[off + 3] = a / 255;
    } else if (d.size === 1) {
      packed[off] = typeof value === "number" ? value : typeof value === "boolean" ? value ? 1 : 0 : d.defaultNum;
    } else {
      var arr = Array.isArray(value) ? value : null;
      if (arr) {
        for (var i = 0;i < d.size; i++) {
          var _arr$i;
          packed[off + i] = (_arr$i = arr[i]) !== null && _arr$i !== undefined ? _arr$i : 0;
        }
      }
    }
  }
}
var COMPONENTS = ["r", "g", "b", "a"];
function generateAttributeTextureFetch(layout, naming) {
  var { offsets, specs, texelsPerItem, floatsPerItem } = layout;
  var attributeNames = Object.keys(offsets);
  if (attributeNames.length === 0 || floatsPerItem === 0) {
    return {
      fetchCode: "",
      varyingAssignments: ""
    };
  }
  var { varPrefix, baseTexelExpr, textureWidthUniform, textureSamplerUniform, outputPrefix: _naming$outputPrefix } = naming, outputPrefix = _naming$outputPrefix === undefined ? "v_" : _naming$outputPrefix;
  var lines = [];
  lines.push("  int ".concat(varPrefix, "BaseTexel = ").concat(baseTexelExpr, ";"));
  lines.push("");
  for (var t = 0;t < texelsPerItem; t++) {
    lines.push("  ivec2 ".concat(varPrefix, "Coord").concat(t, " = ivec2((").concat(varPrefix, "BaseTexel + ").concat(t, ") % ").concat(textureWidthUniform, ", (").concat(varPrefix, "BaseTexel + ").concat(t, ") / ").concat(textureWidthUniform, ");"));
    lines.push("  vec4 ".concat(varPrefix, "Texel").concat(t, " = texelFetch(").concat(textureSamplerUniform, ", ").concat(varPrefix, "Coord").concat(t, ", 0);"));
  }
  lines.push("");
  var varyingLines = [];
  var _loop = function _loop() {
    var name = _attributeNames[_i];
    var spec = specs[name];
    var offset = offsets[name];
    var texelIndex = Math.floor(offset / 4);
    var component = offset % 4;
    var texel = "".concat(varPrefix, "Texel").concat(texelIndex);
    var nextTexel = "".concat(varPrefix, "Texel").concat(texelIndex + 1);
    var fetchedVar = "".concat(varPrefix, "Fetched_").concat(name);
    if (spec.size === 1) {
      lines.push("  float ".concat(fetchedVar, " = ").concat(texel, ".").concat(COMPONENTS[component], ";"));
    } else if (spec.size === 4 && component === 0) {
      lines.push("  vec4 ".concat(fetchedVar, " = ").concat(texel, ";"));
    } else {
      var endComponent = component + spec.size;
      if (endComponent <= 4) {
        var glslType = "vec".concat(spec.size);
        var swizzle = COMPONENTS.slice(component, endComponent).join("");
        lines.push("  ".concat(glslType, " ").concat(fetchedVar, " = ").concat(texel, ".").concat(swizzle, ";"));
      } else {
        var _glslType = spec.size === 4 ? "vec4" : "vec".concat(spec.size);
        var firstParts = COMPONENTS.slice(component).map(function(c) {
          return "".concat(texel, ".").concat(c);
        });
        var secondParts = COMPONENTS.slice(0, endComponent - 4).map(function(c) {
          return "".concat(nextTexel, ".").concat(c);
        });
        var allParts = [].concat(_toConsumableArray(firstParts), _toConsumableArray(secondParts)).join(", ");
        lines.push("  ".concat(_glslType, " ").concat(fetchedVar, " = ").concat(_glslType, "(").concat(allParts, ");"));
      }
    }
    varyingLines.push("  ".concat(outputPrefix).concat(name, " = ").concat(fetchedVar, ";"));
  };
  for (var _i = 0, _attributeNames = attributeNames;_i < _attributeNames.length; _i++) {
    _loop();
  }
  return {
    fetchCode: lines.join(`
`),
    varyingAssignments: varyingLines.join(`
`)
  };
}
function setGLSLUniform(gl, location2, uniform) {
  if (!location2 || uniform.type === "sampler2D")
    return;
  switch (uniform.type) {
    case "float":
      gl.uniform1f(location2, uniform.value);
      break;
    case "int":
    case "bool":
      gl.uniform1i(location2, uniform.value);
      break;
    case "vec2":
      gl.uniform2fv(location2, uniform.value);
      break;
    case "vec3":
      gl.uniform3fv(location2, uniform.value);
      break;
    case "vec4":
      gl.uniform4fv(location2, uniform.value);
      break;
    case "mat3":
      gl.uniformMatrix3fv(location2, false, uniform.value);
      break;
    case "mat4":
      gl.uniformMatrix4fv(location2, false, uniform.value);
      break;
  }
}
var SIZE_FACTOR_PER_ATTRIBUTE_TYPE = _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty({}, WebGL2RenderingContext.BOOL, 1), WebGL2RenderingContext.BYTE, 1), WebGL2RenderingContext.UNSIGNED_BYTE, 1), WebGL2RenderingContext.SHORT, 2), WebGL2RenderingContext.UNSIGNED_SHORT, 2), WebGL2RenderingContext.INT, 4), WebGL2RenderingContext.UNSIGNED_INT, 4), WebGL2RenderingContext.FLOAT, 4);
function insertPickingModeDefine(shaderSource) {
  var versionMatch = shaderSource.match(/^(#version[^\n]*\n)/);
  if (versionMatch) {
    return versionMatch[1] + `#define PICKING_MODE
` + shaderSource.slice(versionMatch[1].length);
  }
  return `#define PICKING_MODE
` + shaderSource;
}
var Program = /* @__PURE__ */ function() {
  function Program(gl, _pickingBuffer, renderer) {
    _classCallCheck(this, Program);
    _defineProperty(this, "floats", new Float32Array);
    _defineProperty(this, "ints", new Uint32Array);
    _defineProperty(this, "constantArray", new Float32Array);
    _defineProperty(this, "capacity", 0);
    _defineProperty(this, "verticesCount", 0);
    _defineProperty(this, "bufferGeneration", 0);
    _defineProperty(this, "uploadedGeneration", new Map);
    _defineProperty(this, "constantBufferGeneration", 0);
    _defineProperty(this, "uploadedConstantGeneration", new Map);
    _defineProperty(this, "renderOffset", 0);
    _defineProperty(this, "renderCount", -1);
    _defineProperty(this, "debugStats", {
      drawCalls: 0,
      verticesDrawn: 0,
      bufferUploadBytes: 0
    });
    _defineProperty(this, "shadersLogged", false);
    _defineProperty(this, "pickProgram", null);
    var def = this.getDefinition();
    this.VERTICES = def.VERTICES;
    this.VERTEX_SHADER_SOURCE = def.VERTEX_SHADER_SOURCE;
    this.FRAGMENT_SHADER_SOURCE = def.FRAGMENT_SHADER_SOURCE;
    this.UNIFORMS = def.UNIFORMS;
    this.ATTRIBUTES = def.ATTRIBUTES;
    this.METHOD = def.METHOD;
    this.CONSTANT_ATTRIBUTES = "CONSTANT_ATTRIBUTES" in def ? def.CONSTANT_ATTRIBUTES : [];
    this.CONSTANT_DATA = "CONSTANT_DATA" in def ? def.CONSTANT_DATA : [];
    this.isInstanced = "CONSTANT_ATTRIBUTES" in def;
    this.ATTRIBUTES_ITEMS_COUNT = getAttributesItemsCount(this.ATTRIBUTES);
    this.STRIDE = this.VERTICES * this.ATTRIBUTES_ITEMS_COUNT;
    this.renderer = renderer;
    this.normalProgram = this.getProgramInfo("normal", gl, def.VERTEX_SHADER_SOURCE, def.FRAGMENT_SHADER_SOURCE, null);
    this.pickProgram = this.getProgramInfo("pick", gl, insertPickingModeDefine(def.VERTEX_SHADER_SOURCE), insertPickingModeDefine(def.FRAGMENT_SHADER_SOURCE), null);
    if (this.isInstanced) {
      var constantAttributesItemsCount = getAttributesItemsCount(this.CONSTANT_ATTRIBUTES);
      if (this.CONSTANT_DATA.length !== this.VERTICES)
        throw new Error("Program: error while getting constant data (expected ".concat(this.VERTICES, " items, received ").concat(this.CONSTANT_DATA.length, " instead)"));
      this.constantArray = new Float32Array(this.CONSTANT_DATA.length * constantAttributesItemsCount);
      for (var i = 0;i < this.CONSTANT_DATA.length; i++) {
        var vector = this.CONSTANT_DATA[i];
        if (vector.length !== constantAttributesItemsCount)
          throw new Error("Program: error while getting constant data (one vector has ".concat(vector.length, " items instead of ").concat(constantAttributesItemsCount, ")"));
        for (var j = 0;j < vector.length; j++)
          this.constantArray[i * constantAttributesItemsCount + j] = vector[j];
      }
      this.STRIDE = this.ATTRIBUTES_ITEMS_COUNT;
    }
  }
  return _createClass(Program, [{
    key: "kill",
    value: function kill() {
      killProgram(this.normalProgram);
      if (this.pickProgram)
        killProgram(this.pickProgram);
    }
  }, {
    key: "resetDebugStats",
    value: function resetDebugStats() {
      this.debugStats.drawCalls = 0;
      this.debugStats.verticesDrawn = 0;
      this.debugStats.bufferUploadBytes = 0;
    }
  }, {
    key: "getProgramInfo",
    value: function getProgramInfo(name, gl, vertexShaderSource, fragmentShaderSource, frameBuffer) {
      var buffer = gl.createBuffer();
      if (buffer === null)
        throw new Error("Program: error while creating the WebGL buffer.");
      var vertexShader = loadVertexShader(gl, vertexShaderSource);
      var fragmentShader = loadFragmentShader(gl, fragmentShaderSource);
      var program = loadProgram(gl, [vertexShader, fragmentShader]);
      var uniformLocations = {};
      this.UNIFORMS.forEach(function(uniformName) {
        var location2 = gl.getUniformLocation(program, uniformName);
        if (location2)
          uniformLocations[uniformName] = location2;
      });
      var attributeLocations = {};
      this.ATTRIBUTES.forEach(function(attr) {
        attributeLocations[attr.name] = gl.getAttribLocation(program, attr.name);
      });
      var constantBuffer;
      if (this.isInstanced) {
        this.CONSTANT_ATTRIBUTES.forEach(function(attr) {
          attributeLocations[attr.name] = gl.getAttribLocation(program, attr.name);
        });
        constantBuffer = gl.createBuffer();
        if (constantBuffer === null)
          throw new Error("Program: error while creating the WebGL constant buffer.");
      }
      return {
        name,
        program,
        gl,
        frameBuffer,
        buffer,
        constantBuffer: constantBuffer || {},
        uniformLocations,
        attributeLocations,
        isPicking: name === "pick",
        vertexShader,
        fragmentShader
      };
    }
  }, {
    key: "bindProgram",
    value: function bindProgram(program) {
      var _this = this;
      var offset = 0;
      var { gl, buffer } = program;
      if (!this.isInstanced) {
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        offset = 0;
        this.ATTRIBUTES.forEach(function(attr) {
          return offset += _this.bindAttribute(attr, program, offset);
        });
        if (this.uploadedGeneration.get(buffer) !== this.bufferGeneration) {
          var _this$renderer;
          gl.bufferData(gl.ARRAY_BUFFER, this.floats, gl.DYNAMIC_DRAW);
          this.uploadedGeneration.set(buffer, this.bufferGeneration);
          if ((_this$renderer = this.renderer) !== null && _this$renderer !== undefined && _this$renderer.getSetting("DEBUG_logRenderStats"))
            this.debugStats.bufferUploadBytes += this.floats.byteLength;
        }
      } else {
        gl.bindBuffer(gl.ARRAY_BUFFER, program.constantBuffer);
        offset = 0;
        this.CONSTANT_ATTRIBUTES.forEach(function(attr) {
          return offset += _this.bindAttribute(attr, program, offset, false);
        });
        if (this.uploadedConstantGeneration.get(program.constantBuffer) !== this.constantBufferGeneration) {
          var _this$renderer2;
          gl.bufferData(gl.ARRAY_BUFFER, this.constantArray, gl.STATIC_DRAW);
          this.uploadedConstantGeneration.set(program.constantBuffer, this.constantBufferGeneration);
          if ((_this$renderer2 = this.renderer) !== null && _this$renderer2 !== undefined && _this$renderer2.getSetting("DEBUG_logRenderStats"))
            this.debugStats.bufferUploadBytes += this.constantArray.byteLength;
        }
        gl.bindBuffer(gl.ARRAY_BUFFER, program.buffer);
        offset = this.renderOffset * this.ATTRIBUTES_ITEMS_COUNT * Float32Array.BYTES_PER_ELEMENT;
        this.ATTRIBUTES.forEach(function(attr) {
          return offset += _this.bindAttribute(attr, program, offset, true);
        });
        if (this.uploadedGeneration.get(buffer) !== this.bufferGeneration) {
          var _this$renderer3;
          gl.bufferData(gl.ARRAY_BUFFER, this.floats, gl.DYNAMIC_DRAW);
          this.uploadedGeneration.set(buffer, this.bufferGeneration);
          if ((_this$renderer3 = this.renderer) !== null && _this$renderer3 !== undefined && _this$renderer3.getSetting("DEBUG_logRenderStats"))
            this.debugStats.bufferUploadBytes += this.floats.byteLength;
        }
      }
      gl.bindBuffer(gl.ARRAY_BUFFER, null);
    }
  }, {
    key: "unbindProgram",
    value: function unbindProgram(program) {
      var _this2 = this;
      if (!this.isInstanced) {
        this.ATTRIBUTES.forEach(function(attr) {
          return _this2.unbindAttribute(attr, program);
        });
      } else {
        this.CONSTANT_ATTRIBUTES.forEach(function(attr) {
          return _this2.unbindAttribute(attr, program, false);
        });
        this.ATTRIBUTES.forEach(function(attr) {
          return _this2.unbindAttribute(attr, program, true);
        });
      }
    }
  }, {
    key: "bindAttribute",
    value: function bindAttribute(attr, program, offset, setDivisor) {
      var sizeFactor = SIZE_FACTOR_PER_ATTRIBUTE_TYPE[attr.type];
      if (typeof sizeFactor !== "number")
        throw new Error('Program.bind: yet unsupported attribute type "'.concat(attr.type, '"'));
      var location2 = program.attributeLocations[attr.name];
      var gl = program.gl;
      if (location2 !== -1) {
        gl.enableVertexAttribArray(location2);
        var stride = !this.isInstanced ? this.ATTRIBUTES_ITEMS_COUNT * Float32Array.BYTES_PER_ELEMENT : (setDivisor ? this.ATTRIBUTES_ITEMS_COUNT : getAttributesItemsCount(this.CONSTANT_ATTRIBUTES)) * Float32Array.BYTES_PER_ELEMENT;
        gl.vertexAttribPointer(location2, attr.size, attr.type, attr.normalized || false, stride, offset);
        if (this.isInstanced && setDivisor) {
          gl.vertexAttribDivisor(location2, 1);
        }
      }
      return attr.size * sizeFactor;
    }
  }, {
    key: "unbindAttribute",
    value: function unbindAttribute(attr, program, unsetDivisor) {
      var location2 = program.attributeLocations[attr.name];
      var gl = program.gl;
      if (location2 !== -1) {
        gl.disableVertexAttribArray(location2);
        if (this.isInstanced && unsetDivisor) {
          gl.vertexAttribDivisor(location2, 0);
        }
      }
    }
  }, {
    key: "reallocate",
    value: function reallocate(capacity) {
      if (capacity === this.capacity)
        return;
      this.capacity = capacity;
      this.verticesCount = this.VERTICES * capacity;
      this.floats = new Float32Array(!this.isInstanced ? this.verticesCount * this.ATTRIBUTES_ITEMS_COUNT : this.capacity * this.ATTRIBUTES_ITEMS_COUNT);
      this.ints = new Uint32Array(this.floats.buffer);
      this.invalidateBuffers();
    }
  }, {
    key: "invalidateBuffers",
    value: function invalidateBuffers() {
      this.bufferGeneration++;
      this.constantBufferGeneration++;
    }
  }, {
    key: "hasNothingToRender",
    value: function hasNothingToRender() {
      return this.verticesCount === 0;
    }
  }, {
    key: "setTypedUniform",
    value: function setTypedUniform(uniform, programInfo) {
      var _programInfo$uniformL;
      setGLSLUniform(programInfo.gl, (_programInfo$uniformL = programInfo.uniformLocations[uniform.name]) !== null && _programInfo$uniformL !== undefined ? _programInfo$uniformL : null, uniform);
    }
  }, {
    key: "renderProgram",
    value: function renderProgram(params, programInfo) {
      var { gl, program, isPicking } = programInfo;
      if (isPicking) {
        gl.disable(gl.BLEND);
      } else {
        gl.enable(gl.BLEND);
      }
      gl.useProgram(program);
      this.setUniforms(params, programInfo);
      this.drawWebGL(this.METHOD, programInfo);
    }
  }, {
    key: "render",
    value: function render(params, offset, count) {
      var _this$renderer4;
      if (!this.shadersLogged && (_this$renderer4 = this.renderer) !== null && _this$renderer4 !== undefined && _this$renderer4.getSetting("DEBUG_logShaders")) {
        this.shadersLogged = true;
        console.log("[sigma] DEBUG_logShaders: ".concat(this.constructor.name), {
          normal: {
            vertexShaderSource: this.VERTEX_SHADER_SOURCE,
            fragmentShaderSource: this.FRAGMENT_SHADER_SOURCE
          },
          pick: {
            vertexShaderSource: insertPickingModeDefine(this.VERTEX_SHADER_SOURCE),
            fragmentShaderSource: insertPickingModeDefine(this.FRAGMENT_SHADER_SOURCE)
          }
        });
      }
      if (this.hasNothingToRender())
        return;
      this.renderOffset = offset !== null && offset !== undefined ? offset : 0;
      this.renderCount = count !== null && count !== undefined ? count : -1;
      var gl = this.normalProgram.gl;
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, params.width * params.pixelRatio, params.height * params.pixelRatio);
      this.bindProgram(this.normalProgram);
      this.renderProgram(params, this.normalProgram);
      this.unbindProgram(this.normalProgram);
      if (this.pickProgram && params.pickingFrameBuffer) {
        var pickingWidth = Math.ceil(params.width * params.pixelRatio / params.downSizingRatio);
        var pickingHeight = Math.ceil(params.height * params.pixelRatio / params.downSizingRatio);
        gl.bindFramebuffer(gl.FRAMEBUFFER, params.pickingFrameBuffer);
        gl.viewport(0, 0, pickingWidth, pickingHeight);
        this.bindProgram(this.pickProgram);
        this.renderProgram(params, this.pickProgram);
        this.unbindProgram(this.pickProgram);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.viewport(0, 0, params.width * params.pixelRatio, params.height * params.pixelRatio);
      }
    }
  }, {
    key: "drawWebGL",
    value: function drawWebGL(method, _ref) {
      var _this$renderer5;
      var gl = _ref.gl;
      var count = this.renderCount >= 0 ? this.renderCount : this.capacity;
      if ((_this$renderer5 = this.renderer) !== null && _this$renderer5 !== undefined && _this$renderer5.getSetting("DEBUG_logRenderStats")) {
        this.debugStats.drawCalls++;
        this.debugStats.verticesDrawn += count * this.VERTICES;
      }
      if (!this.isInstanced) {
        gl.drawArrays(method, this.renderOffset * this.VERTICES, count * this.VERTICES);
      } else {
        gl.drawArraysInstanced(method, 0, this.VERTICES, count);
      }
    }
  }]);
}();
var ATTACHMENT_GAP = 2;
var ATTACHMENT_TEXTURE_UNIT = 7;
var ATTACHMENT_PLACEMENT_MAP = {
  below: 0,
  above: 1,
  left: 2,
  right: 3
};
function generateVertexShader$4() {
  var shader = `#version 300 es
precision highp float;

uniform mat3 u_matrix;
uniform vec2 u_resolution;
uniform float u_labelPixelSnapping;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
uniform float u_pixelRatio;
uniform float u_labelMargin;
uniform float u_zoomLabelSizeRatio;

uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_nodeFrameTexture;
uniform int u_nodeFrameTextureWidth;

// Atlas size is fixed at 2048×2048 — matches AttachmentManager.ATLAS_SIZE.
uniform sampler2D u_atlasTexture;
const vec2 u_atlasSize = vec2(2048.0);

// Per-instance
in float a_nodeIndex;           // node-data texture index
in vec4 a_atlasRect;            // x, y, width, height in atlas pixels
in vec2 a_attachmentSize;       // attachment dimensions (CSS px)
in float a_positionMode;        // label position: 0=right 1=left 2=above 3=below 4=over
in float a_attachmentPlacement; // 0=below 1=above 2=left 3=right (relative to label)
in float a_labelWidth;          // label width (CSS px)
in float a_labelHeight;         // label height: font line box (CSS px)
in float a_textHeight;          // actual glyph height (CSS px)
in float a_labelAngle;          // label rotation angle (radians)

// Per-vertex (constant)
in vec2 a_quadCorner;           // [-1,-1], [1,-1], [-1,1], [1,1]

out vec2 v_texCoord;

`.concat(GLSL_READ_NODE_DATA, `
`).concat(GLSL_READ_NODE_FLAGS, `
`).concat(GLSL_READ_FRAME_TEXEL, `
`).concat(GLSL_LABEL_BOX_CENTER, `
`).concat(GLSL_ROTATE_2D, `

void main() {
  int nodeIdx = int(a_nodeIndex);

  // Node data: (x, y, size, shapeId).
  vec4 nodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  vec2 nodePos = nodeData.xy;
  float nodeSize = nodeData.z;

  // Normalized edge distance from the shared frame texture (the frame-pass ran
  // the SDF search once; we just read the result).
  float edgeDist = readFrameTexel(u_nodeFrameTexture, u_nodeFrameTextureWidth, nodeIdx).r;

  // Per-node label rotation alignment: 0 = viewport, 1 = label turns with camera.
  float labelRotation = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx).g;

  vec3 nodeClip = u_matrix * vec3(nodePos, 1.0);

  // Node radius in physical pixels (matches label/background).
  float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
  float nodeRadiusGraphSpace = nodeSize * u_correctionRatio / u_sizeRatio * 2.0;
  float nodeRadiusPixels = nodeRadiusGraphSpace * matrixScaleX * u_resolution.x / 2.0;

  // CSS-px inputs -> physical px, scaled by the zoom-dependent label ratio, so
  // the attachment stays glued to the label box exactly as the label scales.
  float zoomScale = u_zoomLabelSizeRatio;
  vec2 labelHalf = vec2(a_labelWidth, a_labelHeight) * 0.5 * zoomScale * u_pixelRatio;
  vec2 attachHalf = a_attachmentSize * 0.5 * zoomScale * u_pixelRatio;
  float gap = `).concat(ATTACHMENT_GAP.toFixed(1), ` * zoomScale * u_pixelRatio;
  float labelMargin = u_labelMargin * zoomScale * u_pixelRatio;

  // Graph-aligned labels add the camera angle so the attachment orbits with the box.
  mat2 labelRotMat = rotate2D(a_labelAngle - labelRotation * u_cameraAngle);

  // Label box center relative to the node center (pre-rotation). The shape-aware
  // edge distance comes from the frame texture, so placement matches the label.
  vec2 boxCenter = vec2(0.0);
  if (a_positionMode < 4.0) {
    float labelStart = nodeRadiusPixels * edgeDist + labelMargin;
    float textHalf = a_textHeight * 0.5 * zoomScale * u_pixelRatio;
    boxCenter = labelBoxCenter(a_positionMode, labelStart, labelHalf, textHalf);
  }

  // Horizontal anchor of below/above attachments tracks the label position, so
  // the attachment hangs from the label edge nearest the node (or is centered
  // when the label itself is node-centered): right->left, left->right, else center.
  float anchorX = 0.0;
  if (a_positionMode < 0.5) anchorX = -labelHalf.x + attachHalf.x;       // right label
  else if (a_positionMode < 1.5) anchorX = labelHalf.x - attachHalf.x;   // left label

  // Attachment center relative to the box (pre-rotation, Y-down). This offset
  // depends only on the box, the gap and the attachment size — never the shape.
  vec2 attachCenter;
  if (a_attachmentPlacement < 0.5) {
    // below
    attachCenter = boxCenter + vec2(anchorX, labelHalf.y + gap + attachHalf.y);
  } else if (a_attachmentPlacement < 1.5) {
    // above
    attachCenter = boxCenter + vec2(anchorX, -(labelHalf.y + gap + attachHalf.y));
  } else if (a_attachmentPlacement < 2.5) {
    // left, top-aligned
    attachCenter = boxCenter + vec2(-(labelHalf.x + gap + attachHalf.x), -labelHalf.y + attachHalf.y);
  } else {
    // right, top-aligned
    attachCenter = boxCenter + vec2(labelHalf.x + gap + attachHalf.x, -labelHalf.y + attachHalf.y);
  }

  // Rotate the whole assembly by the label angle, around the node center.
  vec2 rotatedCenter = labelRotMat * attachCenter;
  vec2 cornerOffset = labelRotMat * (a_quadCorner * attachHalf);

  // Node center in screen px (Y-down).
  vec2 nodeScreen = vec2(
    (nodeClip.x + 1.0) * u_resolution.x,
    (1.0 - nodeClip.y) * u_resolution.y
  ) * 0.5;

  // Snap node center to the pixel grid so label/backdrop/attachment move as one.
  vec2 snapDelta = (round(nodeScreen) - nodeScreen) * u_labelPixelSnapping;

  // Snap the quad's top-left to integer pixels so atlas texels map 1:1.
  vec2 centerScreen = nodeScreen + rotatedCenter + snapDelta;
  vec2 topLeft = centerScreen - attachHalf;
  topLeft = mix(topLeft, round(topLeft), u_labelPixelSnapping);
  centerScreen = topLeft + attachHalf;

  vec2 vertexScreen = centerScreen + cornerOffset;
  gl_Position = vec4(
    vertexScreen.x * 2.0 / u_resolution.x - 1.0,
    1.0 - vertexScreen.y * 2.0 / u_resolution.y,
    0.0, 1.0
  );

  vec2 texOrigin = a_atlasRect.xy / u_atlasSize;
  vec2 texSize = a_atlasRect.zw / u_atlasSize;
  vec2 uv = (a_quadCorner + 1.0) / 2.0;
  v_texCoord = texOrigin + uv * texSize;
}
`);
  return shader;
}
var FRAGMENT_SHADER$4 = `#version 300 es
precision highp float;

uniform sampler2D u_atlasTexture;

in vec2 v_texCoord;

layout(location = 0) out vec4 fragColor;
#ifdef PICKING_MODE
layout(location = 1) out vec4 pickColor;
#endif

void main() {
  // Canvas textures are premultiplied; output directly for (ONE, 1-SRC_ALPHA) blending
  vec4 color = texture(u_atlasTexture, v_texCoord);
  if (color.a < 0.01) discard;
  fragColor = color;
#ifdef PICKING_MODE
  pickColor = vec4(0.0); // Attachments are not pickable
#endif
}
`;
function createAttachmentProgram(gl, pickingBuffer, renderer, options) {
  var _labelOptions$margin, _labelOptions$zoomToL;
  var _options$label = options.label, labelOptions = _options$label === undefined ? {} : _options$label;
  var labelMargin = (_labelOptions$margin = labelOptions.margin) !== null && _labelOptions$margin !== undefined ? _labelOptions$margin : DEFAULT_LABEL_MARGIN;
  var zoomToLabelSizeRatioFunction = (_labelOptions$zoomToL = labelOptions.zoomToLabelSizeRatioFunction) !== null && _labelOptions$zoomToL !== undefined ? _labelOptions$zoomToL : function() {
    return 1;
  };
  var vertexShader = generateVertexShader$4();
  var fragmentShader = FRAGMENT_SHADER$4;
  var NodeAttachmentProgram = /* @__PURE__ */ function(_Program) {
    function NodeAttachmentProgram() {
      var _this;
      _classCallCheck(this, NodeAttachmentProgram);
      for (var _len = arguments.length, args = new Array(_len), _key = 0;_key < _len; _key++) {
        args[_key] = arguments[_key];
      }
      _this = _callSuper(this, NodeAttachmentProgram, [].concat(args));
      _defineProperty(_this, "totalCount", 0);
      _defineProperty(_this, "bufferCapacity", 0);
      return _this;
    }
    _inherits(NodeAttachmentProgram, _Program);
    return _createClass(NodeAttachmentProgram, [{
      key: "getDefinition",
      value: function getDefinition() {
        var _WebGL2RenderingConte = WebGL2RenderingContext, { FLOAT, TRIANGLE_STRIP } = _WebGL2RenderingConte;
        return {
          VERTICES: 4,
          VERTEX_SHADER_SOURCE: vertexShader,
          FRAGMENT_SHADER_SOURCE: fragmentShader,
          METHOD: TRIANGLE_STRIP,
          UNIFORMS: ["u_matrix", "u_resolution", "u_labelPixelSnapping", "u_sizeRatio", "u_correctionRatio", "u_cameraAngle", "u_pixelRatio", "u_labelMargin", "u_zoomLabelSizeRatio", "u_nodeDataTexture", "u_nodeDataTextureWidth", "u_nodeFrameTexture", "u_nodeFrameTextureWidth", "u_atlasTexture"],
          ATTRIBUTES: [{
            name: "a_nodeIndex",
            size: 1,
            type: FLOAT
          }, {
            name: "a_atlasRect",
            size: 4,
            type: FLOAT
          }, {
            name: "a_attachmentSize",
            size: 2,
            type: FLOAT
          }, {
            name: "a_positionMode",
            size: 1,
            type: FLOAT
          }, {
            name: "a_attachmentPlacement",
            size: 1,
            type: FLOAT
          }, {
            name: "a_labelWidth",
            size: 1,
            type: FLOAT
          }, {
            name: "a_labelHeight",
            size: 1,
            type: FLOAT
          }, {
            name: "a_textHeight",
            size: 1,
            type: FLOAT
          }, {
            name: "a_labelAngle",
            size: 1,
            type: FLOAT
          }],
          CONSTANT_ATTRIBUTES: [{
            name: "a_quadCorner",
            size: 2,
            type: FLOAT
          }],
          CONSTANT_DATA: [[-1, -1], [1, -1], [-1, 1], [1, 1]]
        };
      }
    }, {
      key: "processAttachment",
      value: function processAttachment(offset, data) {
        var floats = this.floats;
        var i = offset * this.STRIDE;
        floats[i++] = data.nodeIndex;
        floats[i++] = data.atlasX;
        floats[i++] = data.atlasY;
        floats[i++] = data.atlasW;
        floats[i++] = data.atlasH;
        floats[i++] = data.attachWidth;
        floats[i++] = data.attachHeight;
        floats[i++] = data.positionMode;
        floats[i++] = data.attachmentPlacement;
        floats[i++] = data.labelWidth;
        floats[i++] = data.labelHeight;
        floats[i++] = data.textHeight;
        floats[i++] = data.labelAngle;
      }
    }, {
      key: "setUniforms",
      value: function setUniforms(params, _ref) {
        var { gl, uniformLocations } = _ref;
        gl.uniformMatrix3fv(uniformLocations.u_matrix, false, params.matrix);
        gl.uniform2f(uniformLocations.u_resolution, params.width * params.pixelRatio, params.height * params.pixelRatio);
        gl.uniform1f(uniformLocations.u_labelPixelSnapping, params.labelPixelSnapping);
        gl.uniform1f(uniformLocations.u_sizeRatio, params.sizeRatio);
        gl.uniform1f(uniformLocations.u_correctionRatio, params.correctionRatio);
        gl.uniform1f(uniformLocations.u_cameraAngle, params.cameraAngle);
        gl.uniform1f(uniformLocations.u_pixelRatio, params.pixelRatio);
        gl.uniform1f(uniformLocations.u_labelMargin, NodeAttachmentProgram.labelMargin);
        gl.uniform1f(uniformLocations.u_zoomLabelSizeRatio, 1 / zoomToLabelSizeRatioFunction(params.zoomRatio));
        gl.uniform1i(uniformLocations.u_nodeDataTexture, params.nodeDataTextureUnit);
        gl.uniform1i(uniformLocations.u_nodeDataTextureWidth, params.nodeDataTextureWidth);
        gl.uniform1i(uniformLocations.u_nodeFrameTexture, params.nodeFrameTextureUnit);
        gl.uniform1i(uniformLocations.u_nodeFrameTextureWidth, params.nodeFrameTextureWidth);
        gl.uniform1i(uniformLocations.u_atlasTexture, ATTACHMENT_TEXTURE_UNIT);
      }
    }, {
      key: "reallocateAttachments",
      value: function reallocateAttachments(count) {
        this.totalCount = count;
        if (count > this.bufferCapacity) {
          this.bufferCapacity = Math.max(count, Math.ceil(this.bufferCapacity * 1.5) || 10);
          _superPropGet(NodeAttachmentProgram, "reallocate", this, 3)([this.bufferCapacity]);
        }
      }
    }, {
      key: "hasNothingToRender",
      value: function hasNothingToRender() {
        return this.totalCount === 0;
      }
    }, {
      key: "drawWebGL",
      value: function drawWebGL(method, _ref2) {
        var gl = _ref2.gl;
        if (this.totalCount === 0)
          return;
        gl.drawArraysInstanced(method, 0, this.VERTICES, this.totalCount);
      }
    }]);
  }(Program);
  _defineProperty(NodeAttachmentProgram, "labelMargin", labelMargin);
  return new NodeAttachmentProgram(gl, pickingBuffer, renderer);
}
var LAYER_ATTRIBUTE_TEXTURE_UNIT = 5;
function getNodeAttributeSources(shapes, layers) {
  return [].concat(_toConsumableArray(layers), _toConsumableArray(shapes.map(function(shape) {
    var _shape$attributes;
    return {
      attributes: (_shape$attributes = shape.attributes) !== null && _shape$attributes !== undefined ? _shape$attributes : []
    };
  })));
}
function getShapeAttributeLayout(shapes, layers) {
  var layout = computeAttributeLayout(getNodeAttributeSources(shapes, layers));
  var names = new Set(shapes.flatMap(function(shape) {
    var _shape$attributes2;
    return (_shape$attributes2 = shape.attributes) !== null && _shape$attributes2 !== undefined ? _shape$attributes2 : [];
  }).map(function(a) {
    return a.name.replace(/^a_/, "");
  }));
  var offsets = {};
  var specs = {};
  var _iterator = _createForOfIteratorHelper(names), _step;
  try {
    for (_iterator.s();!(_step = _iterator.n()).done; ) {
      var name = _step.value;
      offsets[name] = layout.offsets[name];
      specs[name] = layout.specs[name];
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return _objectSpread2(_objectSpread2({}, layout), {}, {
    offsets,
    specs
  });
}
function generateVertexShader$3(shapes, layers) {
  var standardUniforms = new Set(["u_matrix", "u_sizeRatio", "u_correctionRatio", "u_cameraAngle", "u_pickingPadding", "u_nodeDataTexture", "u_layerAttributeTexture"]);
  var seenUniforms = new Set;
  var shapeUniforms = shapes.flatMap(function(shape) {
    return shape.uniforms;
  }).filter(function(u) {
    if (standardUniforms.has(u.name) || seenUniforms.has(u.name))
      return false;
    seenUniforms.add(u.name);
    return true;
  }).map(function(u) {
    return "uniform ".concat(u.type, " ").concat(u.name, ";");
  }).join(`
`);
  var layerUniforms = layers.flatMap(function(layer) {
    return layer.uniforms;
  }).filter(function(u) {
    if (standardUniforms.has(u.name) || seenUniforms.has(u.name))
      return false;
    seenUniforms.add(u.name);
    return true;
  }).map(function(u) {
    return "uniform ".concat(u.type, " ").concat(u.name, ";");
  }).join(`
`);
  var attributeSources = getNodeAttributeSources(shapes, layers);
  var seenVaryings = new Set;
  var layerVaryings = attributeSources.flatMap(function(source) {
    return source.attributes;
  }).filter(function(a) {
    var name = a.name.replace(/^a_/, "");
    if (seenVaryings.has(name))
      return false;
    seenVaryings.add(name);
    return true;
  }).map(function(a) {
    var name = a.name.replace(/^a_/, "");
    var glslType = a.size === 1 ? "float" : "vec".concat(a.size);
    return "out ".concat(glslType, " v_").concat(name, ";");
  }).join(`
`);
  var _generateAttributeTex = generateAttributeTextureFetch(computeAttributeLayout(attributeSources), {
    varPrefix: "layer",
    baseTexelExpr: "nodeIdx * u_layerAttributeTexelsPerNode",
    textureWidthUniform: "u_layerAttributeTextureWidth",
    textureSamplerUniform: "u_layerAttributeTexture"
  }), { fetchCode, varyingAssignments } = _generateAttributeTex;
  var glsl = `#version 300 es

// Standard node attributes (per instance) - minimal buffer usage
in float a_nodeIndex;  // Index into node data texture AND layer attribute texture
in vec4 a_id;          // Node ID for picking
in float a_opacity;    // Node opacity, applied once to the final fragment

// Constant attributes (per vertex, same for all instances)
in vec2 a_quadCorner;  // (-1,-1), (1,-1), (1,1), (-1,1) for quad corners

// Standard uniforms
uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
#ifdef PICKING_MODE
uniform float u_pickingPadding;
#endif
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;

// Layer attribute texture uniforms
uniform sampler2D u_layerAttributeTexture;
uniform int u_layerAttributeTextureWidth;
uniform int u_layerAttributeTexelsPerNode;

`.concat(shapeUniforms, `
`).concat(layerUniforms, `

// Standard varyings
out vec2 v_uv;                    // Normalized coordinates [-1, 1]
out vec4 v_id;
out float v_opacity;
out float v_antialiasingWidth;    // Width for antialiasing in UV space
out float v_pixelSize;            // Node size in pixels (for pixel-mode borders)
out float v_pixelToUV;            // Conversion factor: multiply by this to convert screen pixels to UV units
out float v_shapeId;              // Shape ID for multi-shape programs

// Layer varyings
`).concat(layerVaryings, `

// Node-data fetch helpers (geometry texel + rotation-flags texel)
`).concat(GLSL_READ_NODE_DATA, `
`).concat(GLSL_READ_NODE_FLAGS, `

void main() {
  // Fetch node geometry: vec4(x, y, size, shapeId).
  int nodeIdx = int(a_nodeIndex);

  // Hidden nodes are flagged with a negative row by NodeProgram.process(). Push
  // the whole quad outside the clip volume: every vertex lands at the same
  // out-of-range position, so the primitive is fully clipped and rasterizes
  // nothing — neither to the frame buffer nor to the picking buffer.
  if (nodeIdx < 0) {
    gl_Position = vec4(2.0, 0.0, 0.0, 1.0);
    v_id = vec4(0.0);
    return;
  }

  vec4 nodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  vec2 a_position = nodeData.xy;
  float a_size = nodeData.z;
  v_shapeId = nodeData.w;  // Pass shape ID to fragment shader

  // Per-node rotation alignment: 0 = viewport (screen-upright), 1 = graph.
  float nodeRotation = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx).r;

`).concat(fetchCode, `

  // Calculate the actual size in pixels
  float size = a_size * u_correctionRatio / u_sizeRatio * 2.0;

  // In PICKING_MODE, inflate the quad by nodePickingPadding pixels on each side
  #ifdef PICKING_MODE
    float paddedSize = size + u_pickingPadding * u_correctionRatio;
    vec2 offset = a_quadCorner * paddedSize;
  #else
    vec2 offset = a_quadCorner * size;
  #endif
  // Counter-rotate the quad offset so viewport-aligned nodes stay upright as the
  // camera turns. Graph-aligned nodes (nodeRotation=1) skip it and turn with the
  // camera. The angle scales by (1 - nodeRotation) so both fall out of one path.
  {
    float ca = u_cameraAngle * (1.0 - nodeRotation);
    float c = cos(ca);
    float s = sin(ca);
    offset = mat2(c, s, -s, c) * offset;
  }
  vec2 position = a_position + offset;

  gl_Position = vec4(
    (u_matrix * vec3(position, 1)).xy,
    0,
    1
  );

  // In PICKING_MODE, UV is scaled beyond [-1, 1] to match the inflated quad
  #ifdef PICKING_MODE
    v_uv = a_quadCorner * (paddedSize / size);
  #else
    v_uv = a_quadCorner;
  #endif

  // Pass ID to fragment shader
  v_id = a_id;
  v_opacity = a_opacity;

  // Pass pixel size for layers that need pixel-mode calculations
  // Multiply by 2 because 'size' is half-width (offset from center), not full diameter
  v_pixelSize = size * 2.0;

  // Conversion factor from screen pixels to UV units
  // Same derivation as v_antialiasingWidth which represents ~1 pixel in UV space
  // P pixels in UV space = P * u_correctionRatio / size
  v_pixelToUV = u_correctionRatio / size;

  // We use an antialiasing width of 1px (so v_pixelToUV)
  v_antialiasingWidth = v_pixelToUV;

  // Pass layer attributes to fragment shader (fetched from texture)
`).concat(varyingAssignments, `
}
`);
  return glsl;
}
function generateFragmentShader(shapes, layers, shapeGlobalIds) {
  var antialias = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : true;
  var layerCalls = layers.map(function(layer, index) {
    var layerFunctionName = "layer_".concat(layer.name);
    var layerParams = [].concat(_toConsumableArray(layer.attributes.map(function(a) {
      return "v_".concat(a.name.replace(/^a_/, ""));
    })), _toConsumableArray(layer.uniforms.map(function(u) {
      return u.name;
    }))).join(", ");
    return "  // Layer ".concat(index + 1, ": ").concat(layer.name, `
  color = blendOver(color, `).concat(layerFunctionName, "(").concat(layerParams, "));");
  }).join(`

`);
  var standardFragmentUniforms = new Set(["u_correctionRatio"]);
  var seenUniforms = new Set;
  var shapeUniforms = shapes.flatMap(function(shape) {
    return shape.uniforms;
  }).filter(function(u) {
    if (standardFragmentUniforms.has(u.name) || seenUniforms.has(u.name))
      return false;
    seenUniforms.add(u.name);
    return true;
  }).map(function(u) {
    return "uniform ".concat(u.type, " ").concat(u.name, ";");
  }).join(`
`);
  var layerUniforms = layers.flatMap(function(layer) {
    return layer.uniforms;
  }).filter(function(u) {
    if (standardFragmentUniforms.has(u.name) || seenUniforms.has(u.name))
      return false;
    seenUniforms.add(u.name);
    return true;
  }).map(function(u) {
    return "uniform ".concat(u.type, " ").concat(u.name, ";");
  }).join(`
`);
  var seenVaryings = new Set;
  var layerVaryings = getNodeAttributeSources(shapes, layers).flatMap(function(source) {
    return source.attributes;
  }).filter(function(a) {
    var name = a.name.replace(/^a_/, "");
    if (seenVaryings.has(name))
      return false;
    seenVaryings.add(name);
    return true;
  }).map(function(a) {
    var name = a.name.replace(/^a_/, "");
    var glslType = a.size === 1 ? "float" : "vec".concat(a.size);
    return "in ".concat(glslType, " v_").concat(name, ";");
  }).join(`
`);
  var shapeGLSL = getShapeGLSLForShapes(shapes);
  var shapeSelectorGLSL = generateNodeShapeSelectorGLSL(shapes, shapeGlobalIds);
  var glsl = `#version 300 es
precision highp float;

// Standard varyings
in vec2 v_uv;
in vec4 v_id;
in float v_opacity;
in float v_antialiasingWidth;
in float v_pixelSize;
in float v_pixelToUV;
in float v_shapeId;  // Shape ID for multi-shape programs

// Standard uniforms (needed for some layer calculations like pixel-mode borders)
uniform float u_correctionRatio;
#ifdef PICKING_MODE
uniform float u_pickingPadding;
#endif

// Shape uniforms
`.concat(shapeUniforms, `

// Layer uniforms
`).concat(layerUniforms, `

// Layer varyings
`).concat(layerVaryings, `

// Fragment output (single target - picking handled via separate pass)
out vec4 fragColor;

// LayerContext struct - provides rendering context to all layers
struct LayerContext {
  float sdf;             // Signed distance from shape boundary (negative inside)
  vec2 uv;               // UV coordinates [-1, 1], center at (0,0)
  float shapeSize;       // Effective shape size (~diameter) in UV space (1.0 - aaWidth)
  float shapeHalfSize;   // Effective shape half size (~radius) in UV space
  float pixelSize;       // Node full size (~diameter) in screen pixels
  float aaWidth;         // Anti-aliasing width for smooth transitions
  float correctionRatio; // Scaling factor for consistent rendering across zoom levels
  float pixelToUV;       // Conversion factor: multiply screen pixels by this to get UV units
  float inradiusFactor;  // Ratio of inradius to circumradius (shape depth factor)
};

LayerContext context;  // Global instance, populated before layer calls

// Alpha "over" compositing for layer blending
vec4 blendOver(vec4 bg, vec4 fg) {
  float a = fg.a;
  return vec4(mix(bg.rgb, fg.rgb, a), bg.a + a * (1.0 - bg.a));
}

// SDF shape functions
`).concat(shapeGLSL, `

// Shape selector function (sets context.sdf and context.inradiusFactor)
`).concat(shapeSelectorGLSL, `

// Layer functions
`).concat(layers.map(function(layer) {
    return layer.glsl;
  }).join(`

`), `

void main() {
  // 1. Setup LayerContext (available to all layer functions)
  context.shapeSize = 1.0 - v_antialiasingWidth;
  context.shapeHalfSize = context.shapeSize * 0.5;
  context.pixelSize = v_pixelSize;
  context.uv = v_uv;
  context.aaWidth = v_antialiasingWidth;
  context.correctionRatio = u_correctionRatio;
  context.pixelToUV = v_pixelToUV;

  // Query shape SDF based on shapeId (sets context.sdf and context.inradiusFactor)
  queryNodeSDF(int(v_shapeId), v_uv, context.shapeSize);

  // 2. Early discard for pixels fully outside the shape (with AA margin)
  // In PICKING_MODE, allow extra fragments up to the picking padding distance
  #ifdef PICKING_MODE
    if (context.sdf > u_pickingPadding * v_pixelToUV + context.aaWidth) discard;
  #else
    if (context.sdf > context.aaWidth) discard;
  #endif

  // 3. Apply layers sequentially with "over" compositing
  vec4 color = vec4(0.0);

`).concat(layerCalls, `

  #ifdef PICKING_MODE
    // Picking pass: output node ID for pixels within the picking area.
    if (context.sdf > u_pickingPadding * v_pixelToUV) discard;
    fragColor = v_id;
  #else
`).concat(antialias ? `    // Visual pass: apply antialiasing at shape boundary, node opacity once
    // smoothstep provides smooth transition from opaque to transparent
    float alpha = smoothstep(context.aaWidth, -context.aaWidth, context.sdf) * v_opacity;` : `    // Visual pass: hard-edged (no anti-aliasing gradient) shape boundary, node opacity applied once
    float alpha = (context.sdf < 0.0 ? 1.0 : 0.0) * v_opacity;`, `
    // Mix with transparent to fade both color AND alpha together (avoids bright halo)
    fragColor = mix(vec4(0.0), color, alpha);
  #endif
}
`);
  return glsl;
}
function collectUniforms(shapes, layers) {
  var uniformNames = new Set;
  uniformNames.add("u_matrix");
  uniformNames.add("u_sizeRatio");
  uniformNames.add("u_correctionRatio");
  uniformNames.add("u_cameraAngle");
  uniformNames.add("u_pickingPadding");
  uniformNames.add("u_nodeDataTexture");
  uniformNames.add("u_nodeDataTextureWidth");
  uniformNames.add("u_layerAttributeTexture");
  uniformNames.add("u_layerAttributeTextureWidth");
  uniformNames.add("u_layerAttributeTexelsPerNode");
  shapes.forEach(function(shape) {
    shape.uniforms.forEach(function(u) {
      return uniformNames.add(u.name);
    });
  });
  layers.forEach(function(layer) {
    layer.uniforms.forEach(function(u) {
      return uniformNames.add(u.name);
    });
  });
  return Array.from(uniformNames);
}
function collectAttributes(_layers) {
  var _WebGL2RenderingConte = WebGL2RenderingContext, { UNSIGNED_BYTE, FLOAT } = _WebGL2RenderingConte;
  return [{
    name: "a_nodeIndex",
    size: 1,
    type: FLOAT
  }, {
    name: "a_id",
    size: 4,
    type: UNSIGNED_BYTE,
    normalized: true
  }, {
    name: "a_opacity",
    size: 1,
    type: FLOAT
  }];
}
function generateShaders(options) {
  var { shapes, layers, shapeGlobalIds, antialias: _options$antialias } = options, antialias = _options$antialias === undefined ? true : _options$antialias;
  return {
    vertexShader: generateVertexShader$3(shapes, layers),
    fragmentShader: generateFragmentShader(shapes, layers, shapeGlobalIds, antialias),
    uniforms: collectUniforms(shapes, layers),
    attributes: collectAttributes()
  };
}
function shapeAttributeVaryings(shapes, layers, qualifier) {
  var _getShapeAttributeLay = getShapeAttributeLayout(shapes, layers), specs = _getShapeAttributeLay.specs;
  return Object.keys(specs).map(function(name) {
    return "flat ".concat(qualifier, " ").concat(specs[name].size === 1 ? "float" : "vec".concat(specs[name].size), " v_").concat(name, ";");
  }).join(`
`);
}
function generateBackdropVertexShader(options) {
  var _shapes$0$inradiusFac, _shapes$0$inradiusFac2;
  var { shapes, layers, shapeGlobalIds } = options;
  var attributeFetch = generateAttributeTextureFetch(getShapeAttributeLayout(shapes, layers), {
    varPrefix: "nodeAttr",
    baseTexelExpr: "nodeIdx * u_layerAttributeTexelsPerNode",
    textureWidthUniform: "u_layerAttributeTextureWidth",
    textureSamplerUniform: "u_layerAttributeTexture"
  });
  var inradiusFactorSelector = shapes.length === 1 ? "float inradiusFactor = ".concat(numberToGLSLFloat((_shapes$0$inradiusFac = shapes[0].inradiusFactor) !== null && _shapes$0$inradiusFac !== undefined ? _shapes$0$inradiusFac : 1), ";") : "float inradiusFactor = ".concat(numberToGLSLFloat((_shapes$0$inradiusFac2 = shapes[0].inradiusFactor) !== null && _shapes$0$inradiusFac2 !== undefined ? _shapes$0$inradiusFac2 : 1), `;
  switch (int(shapeId)) {
`).concat(shapes.map(function(shape, index) {
    var _shape$inradiusFactor;
    var caseId = shapeGlobalIds ? shapeGlobalIds[index] : index;
    return "    case ".concat(caseId, ": inradiusFactor = ").concat(numberToGLSLFloat((_shape$inradiusFactor = shape.inradiusFactor) !== null && _shape$inradiusFactor !== undefined ? _shape$inradiusFactor : 1), "; break;");
  }).join(`
`), `
    default: break;
  }`);
  var glsl = `#version 300 es

in float a_nodeIndex;
in float a_labelWidth;
in float a_labelHeight;
in float a_textHeight;
in float a_positionMode;
in float a_labelAngle;
in vec4 a_backdropColor;
in vec4 a_backdropShadowColor;
in float a_backdropShadowBlur;
in float a_backdropPadding;
in vec4 a_backdropBorderColor;
in vec4 a_backdropExtra; // [borderWidth, cornerRadius, labelPadding, area]
in vec2 a_labelBoxOffset;
in vec2 a_quadCorner;

uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_labelMargin;
uniform float u_zoomLabelSizeRatio;
uniform float u_labelPixelSnapping;
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_nodeFrameTexture;
uniform int u_nodeFrameTextureWidth;
uniform sampler2D u_layerAttributeTexture;
uniform int u_layerAttributeTextureWidth;
uniform int u_layerAttributeTexelsPerNode;

out vec2 v_uv;
out vec2 v_nodeCenter;
out float v_nodeRadius;
out vec2 v_labelCenter;
out vec2 v_labelHalfSize;
out float v_aaWidth;
out float v_shapeId;
out float v_nodeRotation;
out float v_labelAngle;
out vec4 v_backdropColor;
out vec4 v_backdropShadowColor;
out float v_backdropShadowBlur;
out float v_backdropPadding;
out vec4 v_backdropBorderColor;
out float v_backdropBorderWidth;
out float v_backdropCornerRadius;
out float v_backdropArea;
`.concat(shapeAttributeVaryings(shapes, layers, "out"), `

`).concat(GLSL_READ_NODE_DATA, `
`).concat(GLSL_READ_NODE_FLAGS, `
`).concat(GLSL_READ_FRAME_TEXEL, `

void main() {
  int nodeIdx = int(a_nodeIndex);
`).concat(attributeFetch.fetchCode, `
`).concat(attributeFetch.varyingAssignments, `

  // Node data: (x, y, size, shapeId). shapeId (global) is forwarded to the
  // fragment shader, which keeps the shape SDF for the outline.
  vec4 nodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  vec2 nodePosition = nodeData.xy;
  float nodeSize = nodeData.z;
  float shapeId = nodeData.w;

  // Per-node rotation alignment (0 = viewport, 1 = graph). nodeRotation drives
  // the fragment's shape outline; labelRotation turns the label box with camera.
  vec4 nodeFlags = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  float nodeRotation = nodeFlags.r;
  float labelRotation = nodeFlags.g;
  v_nodeRotation = nodeRotation;

  `).concat(GLSL_NODE_SIZE_TO_PIXELS, `
  // CSS pixel attributes are multiplied by u_pixelRatio to match nodeRadiusPixels,
  // which is already in physical pixels (nodeRadiusNDC * u_resolution.x / 2.0).
  float padding = a_backdropPadding * u_pixelRatio;
  float shadowBlur = a_backdropShadowBlur * u_pixelRatio;
  // Unpack a_backdropExtra: [borderWidth, cornerRadius, labelPadding, area]
  float borderWidth = a_backdropExtra.x * u_pixelRatio;
  float cornerRadius = a_backdropExtra.y * u_pixelRatio;
  float labelPad = a_backdropExtra.z * u_pixelRatio;
  float backdropArea = a_backdropExtra.w;
  // Use 2x shadowBlur so the Gaussian fully decays before the quad edge
  float totalExpansion = shadowBlur * 2.0 + borderWidth;
  float enlargedRadius = nodeRadiusPixels + padding;

  // Circumscribed radius for the quad bounds. Non-circular shapes reach past
  // their inradius out to their circumradius (= enlargedRadius / inradiusFactor),
  // in any direction once rotated. The axis-aligned quad must contain that, or
  // the fill/shadow gets clipped (square corners, triangle tip, etc.).
  `).concat(inradiusFactorSelector, `
  float boundRadius = enlargedRadius / inradiusFactor;

  // Apply zoom-dependent label size scaling
  float zoomScale = u_zoomLabelSizeRatio;
  float labelW = a_labelWidth * zoomScale * u_pixelRatio;
  float labelH = a_labelHeight * zoomScale * u_pixelRatio;
  float labelMargin = u_labelMargin * zoomScale * u_pixelRatio;

  // Only apply labelPad when a label is actually present
  float effectiveLabelPad = labelW > 0.0 ? labelPad : 0.0;
  vec2 labelHalfSize = vec2(labelW * 0.5 + effectiveLabelPad, labelH * 0.5 + effectiveLabelPad);
  vec2 labelOffset = vec2(0.0);

  // Effective label angle: intrinsic angle plus the camera angle when the label
  // is graph-aligned, so the box orbits the node in lockstep with the frame-pass.
  float labelAngle = a_labelAngle - labelRotation * u_cameraAngle;
  float la_c = cos(labelAngle);
  float la_s = sin(labelAngle);
  mat2 labelRotMat = mat2(la_c, -la_s, la_s, la_c);

  vec3 nodeClip = u_matrix * vec3(nodePosition, 1.0);
  vec2 snapDelta = vec2(0.0);

  if (labelW > 0.0) {
    // labelW > 0.0 means this node's label is displayed, so the frame-pass wrote
    // its edge distance this frame.
    float edgeDistPixels = nodeRadiusPixels * readFrameTexel(u_nodeFrameTexture, u_nodeFrameTextureWidth, nodeIdx).r;
    // labelMargin matches the label shader's margin (gap from node edge to text)
    float labelStart = edgeDistPixels + labelMargin;
    // Above/below center on the actual glyph height, not the font line box, so
    // the box stays aligned with the rendered text (matches labelBoxCenter()).
    float textHalf = a_textHeight * zoomScale * u_pixelRatio * 0.5;

    // Snap node center to pixel grid so label/backdrop/attachment move as a unit
    vec2 nodeScreen = vec2(
      (nodeClip.x + 1.0) * u_resolution.x,
      (1.0 - nodeClip.y) * u_resolution.y
    ) * 0.5;
    snapDelta = (round(nodeScreen) - nodeScreen) * u_labelPixelSnapping;

    if (a_positionMode < 0.5) {
      // Right: box spans from node center to text end + padding
      float boxRightEdge = labelStart + labelW + labelPad;
      labelOffset = vec2(boxRightEdge * 0.5, 0.0);
      labelHalfSize.x = boxRightEdge * 0.5;
    } else if (a_positionMode < 1.5) {
      // Left: mirror of right
      float boxLeftEdge = labelStart + labelW + labelPad;
      labelOffset = vec2(-boxLeftEdge * 0.5, 0.0);
      labelHalfSize.x = boxLeftEdge * 0.5;
    } else if (a_positionMode < 2.5) {
      // Above: text bottom at labelStart, centered horizontally
      labelOffset = vec2(0.0, -(labelStart + textHalf));
    } else if (a_positionMode < 3.5) {
      // Below: text top at labelStart, centered horizontally
      labelOffset = vec2(0.0, labelStart + textHalf);
    }
    // over (>=4): labelOffset stays (0,0) — text centered on the node.

    // The attachment-cover shift is in label space (like the attachment itself),
    // so rotate it together with the position offset — otherwise the box drifts
    // off the attachment as the label angle grows.
    labelOffset = labelRotMat * (labelOffset + a_labelBoxOffset * zoomScale * u_pixelRatio);
  }

  // For node-only mode, zero out label dimensions
  if (backdropArea > 0.5 && backdropArea < 1.5) {
    labelHalfSize = vec2(0.0);
    labelOffset = vec2(0.0);
  }

  vec2 minBound, maxBound;

  bool hasLabelBounds = labelW > 0.0 && (backdropArea > 1.5 || backdropArea < 0.5);

  if (hasLabelBounds) {
    // Union with label bounds (area=both) or label-only bounds (area=label)
    vec2 labelMin, labelMax;

    if (a_labelAngle != 0.0) {
      vec2 corner1 = labelOffset + labelRotMat * vec2(-labelHalfSize.x, -labelHalfSize.y);
      vec2 corner2 = labelOffset + labelRotMat * vec2(labelHalfSize.x, -labelHalfSize.y);
      vec2 corner3 = labelOffset + labelRotMat * vec2(labelHalfSize.x, labelHalfSize.y);
      vec2 corner4 = labelOffset + labelRotMat * vec2(-labelHalfSize.x, labelHalfSize.y);
      labelMin = min(min(corner1, corner2), min(corner3, corner4));
      labelMax = max(max(corner1, corner2), max(corner3, corner4));
    } else {
      labelMin = labelOffset - labelHalfSize;
      labelMax = labelOffset + labelHalfSize;
    }

    if (backdropArea > 1.5) {
      // Label-only: bounds from label rect only
      minBound = labelMin - totalExpansion;
      maxBound = labelMax + totalExpansion;
    } else {
      // Both: union of node + label
      minBound = min(-vec2(boundRadius), labelMin) - totalExpansion;
      maxBound = max(vec2(boundRadius), labelMax) + totalExpansion;
    }
  } else {
    // Node-only or no visible label
    float totalRadius = boundRadius + totalExpansion;
    minBound = -vec2(totalRadius);
    maxBound = vec2(totalRadius);
  }

  vec2 quadSize = maxBound - minBound;
  vec2 quadCenter = (minBound + maxBound) * 0.5;

  vec2 localPos = quadCenter + a_quadCorner * quadSize * 0.5 + snapDelta;
  vec2 ndcOffset = localPos * 2.0 / u_resolution;
  ndcOffset.y = -ndcOffset.y;

  gl_Position = vec4(nodeClip.xy + ndcOffset, 0.0, 1.0);

  v_uv = localPos;
  v_nodeCenter = vec2(0.0);
  v_nodeRadius = nodeRadiusPixels;
  v_labelCenter = labelOffset;
  v_labelHalfSize = labelHalfSize;
  v_aaWidth = 1.0;
  v_shapeId = shapeId;
  v_labelAngle = labelAngle;
  v_backdropColor = a_backdropColor;
  v_backdropShadowColor = a_backdropShadowColor;
  v_backdropShadowBlur = a_backdropShadowBlur;
  v_backdropPadding = a_backdropPadding;
  v_backdropBorderColor = a_backdropBorderColor;
  v_backdropBorderWidth = borderWidth;
  v_backdropCornerRadius = cornerRadius;
  v_backdropArea = backdropArea;
}
`);
  return glsl;
}
function generateBackdropFragmentShader(options) {
  var { shapes, layers, shapeGlobalIds } = options;
  var shapeGLSL = getShapeGLSLForShapes(shapes);
  var shapeUniformDeclarations = dedupeShapeUniforms(shapes).map(function(u) {
    return "uniform ".concat(u.type, " ").concat(u.name, ";");
  }).join(`
`);
  var sdfCallGLSL = function sdfCallGLSL(shape) {
    return generateSDFCall(shape, "nodeUV", "1.0");
  };
  var shapeCallCode;
  if (shapes.length === 1) {
    shapeCallCode = "float nodeSdfNormalized = ".concat(sdfCallGLSL(shapes[0]), ";");
  } else {
    var cases = shapes.map(function(shape, index) {
      var caseId = shapeGlobalIds ? shapeGlobalIds[index] : index;
      return "    case ".concat(caseId, ": nodeSdfNormalized = ").concat(sdfCallGLSL(shape), "; break;");
    }).join(`
`);
    var defaultCall = sdfCallGLSL(shapes[0]);
    shapeCallCode = `float nodeSdfNormalized;
  int shapeId = int(v_shapeId);
  switch (shapeId) {
`.concat(cases, `
    default: nodeSdfNormalized = `).concat(defaultCall, `;
  }`);
  }
  var nodeUVCode = `float effectiveRadius = max(enlargedRadius - cornerRadius, 0.01);
  float ca = u_cameraAngle * v_nodeRotation;
  float ca_c = cos(ca);
  float ca_s = sin(ca);
  vec2 rotatedScreenUV = mat2(ca_c, -ca_s, ca_s, ca_c) * screenUV;
  vec2 nodeUV = vec2(rotatedScreenUV.x, -rotatedScreenUV.y) / effectiveRadius;`;
  var glsl = `#version 300 es
precision highp float;

in vec2 v_uv;
in vec2 v_nodeCenter;
in float v_nodeRadius;
in vec2 v_labelCenter;
in vec2 v_labelHalfSize;
in float v_aaWidth;
in float v_shapeId;
in float v_nodeRotation;
in float v_labelAngle;
in vec4 v_backdropColor;
in vec4 v_backdropShadowColor;
in float v_backdropShadowBlur;
in float v_backdropPadding;
in vec4 v_backdropBorderColor;
in float v_backdropBorderWidth;
in float v_backdropCornerRadius;
in float v_backdropArea;
`.concat(shapeAttributeVaryings(shapes, layers, "in"), `

uniform float u_cameraAngle;
`).concat(shapeUniformDeclarations, `

layout(location = 0) out vec4 fragColor;
layout(location = 1) out vec4 fragPicking;

`).concat(shapeGLSL, `
`).concat(GLSL_SDF_BOX, `
`).concat(GLSL_SDF_ROTATED_BOX, `
`).concat(GLSL_SDF_ROUNDED_BOX, `
`).concat(GLSL_SDF_ROUNDED_ROTATED_BOX, `

void main() {
  vec4 backdropColor = v_backdropColor;
  vec4 shadowColor = v_backdropShadowColor;
  float shadowBlur = v_backdropShadowBlur;
  float padding = v_backdropPadding;
  vec4 borderColor = v_backdropBorderColor;
  float borderWidth = v_backdropBorderWidth;
  float cornerRadius = v_backdropCornerRadius;

  float enlargedRadius = v_nodeRadius + padding;
  vec2 screenUV = v_uv - v_nodeCenter;
  `).concat(nodeUVCode, `

  // Query the correct shape SDF based on shapeId
  `).concat(shapeCallCode, `
  float nodeSdfPixels = nodeSdfNormalized * effectiveRadius - cornerRadius;

  // Label SDF with optional corner radius and rotation
  float labelSdfPixels;
  if (v_labelHalfSize.x > 0.0) {
    vec2 labelP = v_uv - v_labelCenter;
    labelSdfPixels = sdfRoundedRotatedBox(labelP, v_labelHalfSize, v_labelAngle, cornerRadius);
  } else {
    labelSdfPixels = 10000.0;
  }

  // Select area: 0=both, 1=node, 2=label
  float combinedSdf;
  if (v_backdropArea > 1.5) {
    combinedSdf = labelSdfPixels;
  } else if (v_backdropArea > 0.5) {
    combinedSdf = nodeSdfPixels;
  } else {
    combinedSdf = min(nodeSdfPixels, labelSdfPixels);
  }

  // Fill + border composite
  float outerEdge = smoothstep(v_aaWidth, -v_aaWidth, combinedSdf);
  vec4 background;
  if (borderWidth > 0.5) {
    float innerEdge = smoothstep(v_aaWidth, -v_aaWidth, combinedSdf + borderWidth);
    float fillAlpha = innerEdge * backdropColor.a;
    vec4 fill = vec4(backdropColor.rgb * fillAlpha, fillAlpha);
    float borderAlpha = (outerEdge - innerEdge) * borderColor.a;
    vec4 border = vec4(borderColor.rgb * borderAlpha, borderAlpha);
    background = fill + border * (1.0 - fill.a);
  } else {
    float fillAlpha = outerEdge * backdropColor.a;
    background = vec4(backdropColor.rgb * fillAlpha, fillAlpha);
  }

  // Gaussian-like shadow falloff (mimics canvas shadowBlur)
  vec4 shadow = vec4(0.0);
  float sigma = shadowBlur / 2.5;
  if (sigma > 0.001) {
    float shadowDist = max(0.0, combinedSdf);
    float shadowAlpha = exp(-(shadowDist * shadowDist) / (2.0 * sigma * sigma)) * shadowColor.a;
    shadow = vec4(shadowColor.rgb * shadowAlpha, shadowAlpha);
  }

  fragColor = background + shadow * (1.0 - background.a);
  fragPicking = vec4(0.0);
}
`);
  return glsl;
}
function collectBackdropUniforms(shapes) {
  var uniforms = ["u_matrix", "u_sizeRatio", "u_correctionRatio", "u_cameraAngle", "u_resolution", "u_pixelRatio", "u_labelMargin", "u_zoomLabelSizeRatio", "u_labelPixelSnapping", "u_nodeDataTexture", "u_nodeDataTextureWidth", "u_nodeFrameTexture", "u_nodeFrameTextureWidth", "u_layerAttributeTexture", "u_layerAttributeTextureWidth", "u_layerAttributeTexelsPerNode"];
  var _iterator = _createForOfIteratorHelper(dedupeShapeUniforms(shapes)), _step;
  try {
    for (_iterator.s();!(_step = _iterator.n()).done; ) {
      var uniform = _step.value;
      if (!uniforms.includes(uniform.name))
        uniforms.push(uniform.name);
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return uniforms;
}
function generateBackdropShaders(options) {
  return {
    vertexShader: generateBackdropVertexShader(options),
    fragmentShader: generateBackdropFragmentShader(options),
    uniforms: collectBackdropUniforms(options.shapes)
  };
}
function createBackdropProgram(gl, pickingBuffer, renderer, options) {
  var _labelOptions$margin, _labelOptions$zoomToL;
  var _options$label = options.label, labelOptions = _options$label === undefined ? {} : _options$label, { shapes, layers, getAttributeTexture, shapeGlobalIds } = options;
  if (shapes.length === 0) {
    throw new Error("createBackdropProgram: at least one shape must be provided in 'shapes'");
  }
  var labelMargin = (_labelOptions$margin = labelOptions.margin) !== null && _labelOptions$margin !== undefined ? _labelOptions$margin : 5;
  var zoomToLabelSizeRatioFunction = (_labelOptions$zoomToL = labelOptions.zoomToLabelSizeRatioFunction) !== null && _labelOptions$zoomToL !== undefined ? _labelOptions$zoomToL : function() {
    return 1;
  };
  var shaderOptions = {
    shapes,
    layers,
    shapeGlobalIds
  };
  var generatedShaders = generateBackdropShaders(shaderOptions);
  var NodeBackdropProgram = /* @__PURE__ */ function(_Program) {
    function NodeBackdropProgram() {
      var _this;
      _classCallCheck(this, NodeBackdropProgram);
      for (var _len = arguments.length, args = new Array(_len), _key = 0;_key < _len; _key++) {
        args[_key] = arguments[_key];
      }
      _this = _callSuper(this, NodeBackdropProgram, [].concat(args));
      _defineProperty(_this, "totalBackdropCount", 0);
      _defineProperty(_this, "bufferCapacity", 0);
      return _this;
    }
    _inherits(NodeBackdropProgram, _Program);
    return _createClass(NodeBackdropProgram, [{
      key: "getDefinition",
      value: function getDefinition() {
        var _WebGL2RenderingConte = WebGL2RenderingContext, { FLOAT, TRIANGLE_STRIP } = _WebGL2RenderingConte;
        return {
          VERTICES: 4,
          VERTEX_SHADER_SOURCE: generatedShaders.vertexShader,
          FRAGMENT_SHADER_SOURCE: generatedShaders.fragmentShader,
          METHOD: TRIANGLE_STRIP,
          UNIFORMS: generatedShaders.uniforms,
          ATTRIBUTES: [
            {
              name: "a_nodeIndex",
              size: 1,
              type: FLOAT
            },
            {
              name: "a_labelWidth",
              size: 1,
              type: FLOAT
            },
            {
              name: "a_labelHeight",
              size: 1,
              type: FLOAT
            },
            {
              name: "a_textHeight",
              size: 1,
              type: FLOAT
            },
            {
              name: "a_positionMode",
              size: 1,
              type: FLOAT
            },
            {
              name: "a_labelAngle",
              size: 1,
              type: FLOAT
            },
            {
              name: "a_backdropColor",
              size: 4,
              type: FLOAT
            },
            {
              name: "a_backdropShadowColor",
              size: 4,
              type: FLOAT
            },
            {
              name: "a_backdropShadowBlur",
              size: 1,
              type: FLOAT
            },
            {
              name: "a_backdropPadding",
              size: 1,
              type: FLOAT
            },
            {
              name: "a_backdropBorderColor",
              size: 4,
              type: FLOAT
            },
            {
              name: "a_backdropExtra",
              size: 4,
              type: FLOAT
            },
            {
              name: "a_labelBoxOffset",
              size: 2,
              type: FLOAT
            }
          ],
          CONSTANT_ATTRIBUTES: [{
            name: "a_quadCorner",
            size: 2,
            type: FLOAT
          }],
          CONSTANT_DATA: [[-1, -1], [1, -1], [-1, 1], [1, 1]]
        };
      }
    }, {
      key: "processBackdrop",
      value: function processBackdrop(offset, data) {
        var floats = this.floats, STRIDE = this.STRIDE;
        var i = offset * STRIDE;
        floats[i++] = data.nodeIndex;
        floats[i++] = data.labelWidth;
        floats[i++] = data.labelHeight;
        floats[i++] = data.textHeight;
        floats[i++] = POSITION_MODE_MAP[data.position];
        floats[i++] = data.labelAngle;
        floats[i++] = data.backdropColor[0];
        floats[i++] = data.backdropColor[1];
        floats[i++] = data.backdropColor[2];
        floats[i++] = data.backdropColor[3];
        floats[i++] = data.backdropShadowColor[0];
        floats[i++] = data.backdropShadowColor[1];
        floats[i++] = data.backdropShadowColor[2];
        floats[i++] = data.backdropShadowColor[3];
        floats[i++] = data.backdropShadowBlur;
        floats[i++] = data.backdropPadding;
        floats[i++] = data.backdropBorderColor[0];
        floats[i++] = data.backdropBorderColor[1];
        floats[i++] = data.backdropBorderColor[2];
        floats[i++] = data.backdropBorderColor[3];
        floats[i++] = data.backdropBorderWidth;
        floats[i++] = data.backdropCornerRadius;
        floats[i++] = data.backdropLabelPadding;
        floats[i++] = data.backdropArea;
        floats[i++] = data.labelBoxOffset[0];
        floats[i++] = data.labelBoxOffset[1];
      }
    }, {
      key: "setUniforms",
      value: function setUniforms(params, programInfo) {
        var { gl, uniformLocations } = programInfo;
        gl.uniformMatrix3fv(uniformLocations.u_matrix, false, params.matrix);
        gl.uniform1f(uniformLocations.u_sizeRatio, params.sizeRatio);
        gl.uniform1f(uniformLocations.u_correctionRatio, params.correctionRatio);
        gl.uniform1f(uniformLocations.u_cameraAngle, params.cameraAngle);
        gl.uniform2f(uniformLocations.u_resolution, params.width * params.pixelRatio, params.height * params.pixelRatio);
        gl.uniform1f(uniformLocations.u_pixelRatio, params.pixelRatio);
        gl.uniform1f(uniformLocations.u_labelMargin, NodeBackdropProgram.labelMargin);
        gl.uniform1f(uniformLocations.u_zoomLabelSizeRatio, 1 / zoomToLabelSizeRatioFunction(params.zoomRatio));
        gl.uniform1f(uniformLocations.u_labelPixelSnapping, params.labelPixelSnapping);
        gl.uniform1i(uniformLocations.u_nodeDataTexture, params.nodeDataTextureUnit);
        gl.uniform1i(uniformLocations.u_nodeDataTextureWidth, params.nodeDataTextureWidth);
        gl.uniform1i(uniformLocations.u_nodeFrameTexture, params.nodeFrameTextureUnit);
        gl.uniform1i(uniformLocations.u_nodeFrameTextureWidth, params.nodeFrameTextureWidth);
        var attributeTexture = getAttributeTexture();
        if (uniformLocations.u_layerAttributeTexture && attributeTexture) {
          attributeTexture.bind(LAYER_ATTRIBUTE_TEXTURE_UNIT);
          gl.uniform1i(uniformLocations.u_layerAttributeTexture, LAYER_ATTRIBUTE_TEXTURE_UNIT);
          gl.uniform1i(uniformLocations.u_layerAttributeTextureWidth, attributeTexture.getTextureWidth());
          gl.uniform1i(uniformLocations.u_layerAttributeTexelsPerNode, attributeTexture.getTexelsPerItem());
        }
        var _iterator = _createForOfIteratorHelper(dedupeShapeUniforms(shapes)), _step;
        try {
          for (_iterator.s();!(_step = _iterator.n()).done; ) {
            var uniform = _step.value;
            this.setTypedUniform(uniform, programInfo);
          }
        } catch (err) {
          _iterator.e(err);
        } finally {
          _iterator.f();
        }
      }
    }, {
      key: "hasNothingToRender",
      value: function hasNothingToRender() {
        return this.totalBackdropCount === 0;
      }
    }, {
      key: "drawWebGL",
      value: function drawWebGL(method, _ref) {
        var gl = _ref.gl;
        if (this.totalBackdropCount === 0)
          return;
        if (!this.isInstanced) {
          gl.drawArrays(method, 0, this.totalBackdropCount * this.VERTICES);
        } else {
          gl.drawArraysInstanced(method, 0, this.VERTICES, this.totalBackdropCount);
        }
      }
    }, {
      key: "reallocate",
      value: function reallocate(backdropCount) {
        this.totalBackdropCount = backdropCount;
        if (backdropCount > this.bufferCapacity) {
          this.bufferCapacity = Math.max(backdropCount, Math.ceil(this.bufferCapacity * 1.5) || 10);
          _superPropGet(NodeBackdropProgram, "reallocate", this, 3)([this.bufferCapacity]);
        }
      }
    }]);
  }(Program);
  _defineProperty(NodeBackdropProgram, "labelMargin", labelMargin);
  return new NodeBackdropProgram(gl, pickingBuffer, renderer);
}
var LabelProgram = /* @__PURE__ */ function(_Program) {
  function LabelProgram() {
    var _this;
    _classCallCheck(this, LabelProgram);
    for (var _len = arguments.length, args = new Array(_len), _key = 0;_key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this = _callSuper(this, LabelProgram, [].concat(args));
    _defineProperty(_this, "totalCharacterCount", 0);
    _defineProperty(_this, "bufferCapacity", 0);
    return _this;
  }
  _inherits(LabelProgram, _Program);
  return _createClass(LabelProgram, [{
    key: "processLabel",
    value: function processLabel(_labelKey, offset, data) {
      if (data.hidden || !data.text) {
        return 0;
      }
      var text = data.text;
      var charCount = text.length;
      for (var i = 0;i < charCount; i++) {
        var _char = text[i];
        this.processCharacter(offset + i, data, _char, i);
      }
      return charCount;
    }
  }, {
    key: "hasNothingToRender",
    value: function hasNothingToRender() {
      return this.totalCharacterCount === 0;
    }
  }, {
    key: "drawWebGL",
    value: function drawWebGL(method, _ref) {
      var gl = _ref.gl;
      if (this.totalCharacterCount === 0)
        return;
      if (!this.isInstanced) {
        gl.drawArrays(method, 0, this.totalCharacterCount * this.VERTICES);
      } else {
        gl.drawArraysInstanced(method, 0, this.VERTICES, this.totalCharacterCount);
      }
    }
  }, {
    key: "reallocate",
    value: function reallocate(characterCount) {
      this.totalCharacterCount = characterCount;
      if (characterCount > this.bufferCapacity) {
        this.bufferCapacity = Math.max(characterCount, Math.ceil(this.bufferCapacity * 1.5) || 1000);
        _superPropGet(LabelProgram, "reallocate", this, 3)([this.bufferCapacity]);
      }
    }
  }]);
}(Program);
function generateVertexShader$2() {
  var shader = `#version 300 es

in float a_nodeIndex;
in vec4 a_id;
in vec4 a_color;
in float a_labelWidth;
in float a_labelHeight;
in float a_textHeight;
in float a_positionMode;
in float a_labelAngle;
in float a_padding;
in vec2 a_quadCorner;

uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_labelMargin;
uniform float u_zoomLabelSizeRatio;
uniform float u_labelPixelSnapping;
uniform float u_pickingPadding;
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_nodeFrameTexture;
uniform int u_nodeFrameTextureWidth;

out vec4 v_id;
out vec4 v_color;

`.concat(GLSL_READ_NODE_DATA, `
`).concat(GLSL_READ_NODE_FLAGS, `
`).concat(GLSL_READ_FRAME_TEXEL, `
`).concat(GLSL_LABEL_BOX_CENTER, `

void main() {
  int nodeIdx = int(a_nodeIndex);

  // Node data: (x, y, size, shapeId).
  vec4 nodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  vec2 nodePosition = nodeData.xy;
  float nodeSize = nodeData.z;

  // Shape-aware edge distance, read once from the shared frame texture.
  float edgeDist = readFrameTexel(u_nodeFrameTexture, u_nodeFrameTextureWidth, nodeIdx).r;

  // Per-node label rotation alignment: 0 = viewport, 1 = label turns with camera.
  float labelRotation = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx).g;

  `).concat(GLSL_NODE_SIZE_TO_PIXELS, `

  float zoomScale = u_zoomLabelSizeRatio;
  float labelW = a_labelWidth * zoomScale * u_pixelRatio;
  float labelH = a_labelHeight * zoomScale * u_pixelRatio;
  float labelMargin = u_labelMargin * zoomScale * u_pixelRatio;
#ifdef PICKING_MODE
  float padding = u_pickingPadding * u_pixelRatio;
#else
  float padding = a_padding * u_pixelRatio;
#endif

  if (labelW <= 0.0) {
    gl_Position = vec4(2.0, 0.0, 0.0, 1.0);
    v_id = vec4(0.0);
    v_color = vec4(0.0);
    return;
  }

  vec2 labelHalfSize = vec2(labelW * 0.5 + padding, labelH * 0.5 + padding);
  vec2 labelOffset = vec2(0.0);

  // Graph-aligned labels add the camera angle so the rect orbits with the text.
  float labelAngle = a_labelAngle - labelRotation * u_cameraAngle;
  float la_c = cos(labelAngle);
  float la_s = sin(labelAngle);
  mat2 labelRotMat = mat2(la_c, -la_s, la_s, la_c);

  vec3 nodeClip = u_matrix * vec3(nodePosition, 1.0);
  vec2 nodeScreen = vec2(
    (nodeClip.x + 1.0) * u_resolution.x,
    (1.0 - nodeClip.y) * u_resolution.y
  ) * 0.5;
  vec2 snapDelta = (round(nodeScreen) - nodeScreen) * u_labelPixelSnapping;

  if (a_positionMode < 4.0) {
    float labelStart = nodeRadiusPixels * edgeDist + labelMargin;
    float textHalf = a_textHeight * zoomScale * u_pixelRatio * 0.5;
    // Box center uses the text half-size; the padding expands the quad below.
    labelOffset = labelRotMat * labelBoxCenter(a_positionMode, labelStart, vec2(labelW * 0.5, labelH * 0.5), textHalf);
  }

  // Rotate the rect with the label so it stays aligned with the (rotated) text.
  vec2 localPos = labelOffset + labelRotMat * (a_quadCorner * labelHalfSize);
  vec2 ndcOffset = (localPos + snapDelta) * 2.0 / u_resolution;
  ndcOffset.y = -ndcOffset.y;

  gl_Position = vec4(nodeClip.xy + ndcOffset, 0.0, 1.0);
  v_id = a_id;
  v_color = a_color;
}
`);
  return shader;
}
var FRAGMENT_SHADER$3 = `#version 300 es
precision highp float;

in vec4 v_id;
in vec4 v_color;

out vec4 fragColor;

void main() {
  #ifdef PICKING_MODE
    fragColor = v_id;
  #else
    if (v_color.a <= 0.0) discard;
    // v_color is non-premultiplied RGBA (0-1); convert to premultiplied for blending
    fragColor = vec4(v_color.rgb * v_color.a, v_color.a);
  #endif
}
`;
function createLabelBackgroundProgram(gl, pickingBuffer, renderer, options) {
  var _labelOptions$margin, _labelOptions$zoomToL;
  var _options$label = options.label, labelOptions = _options$label === undefined ? {} : _options$label;
  var labelMargin = (_labelOptions$margin = labelOptions.margin) !== null && _labelOptions$margin !== undefined ? _labelOptions$margin : DEFAULT_LABEL_MARGIN;
  var zoomToLabelSizeRatioFunction = (_labelOptions$zoomToL = labelOptions.zoomToLabelSizeRatioFunction) !== null && _labelOptions$zoomToL !== undefined ? _labelOptions$zoomToL : function() {
    return 1;
  };
  var vertexShader = generateVertexShader$2();
  var NodeLabelBackgroundProgram = /* @__PURE__ */ function(_Program) {
    function NodeLabelBackgroundProgram() {
      var _this;
      _classCallCheck(this, NodeLabelBackgroundProgram);
      for (var _len = arguments.length, args = new Array(_len), _key = 0;_key < _len; _key++) {
        args[_key] = arguments[_key];
      }
      _this = _callSuper(this, NodeLabelBackgroundProgram, [].concat(args));
      _defineProperty(_this, "totalCount", 0);
      _defineProperty(_this, "bufferCapacity", 0);
      return _this;
    }
    _inherits(NodeLabelBackgroundProgram, _Program);
    return _createClass(NodeLabelBackgroundProgram, [{
      key: "getDefinition",
      value: function getDefinition() {
        var _WebGL2RenderingConte = WebGL2RenderingContext, { FLOAT, UNSIGNED_BYTE, TRIANGLE_STRIP } = _WebGL2RenderingConte;
        return {
          VERTICES: 4,
          VERTEX_SHADER_SOURCE: vertexShader,
          FRAGMENT_SHADER_SOURCE: FRAGMENT_SHADER$3,
          METHOD: TRIANGLE_STRIP,
          UNIFORMS: ["u_matrix", "u_sizeRatio", "u_correctionRatio", "u_cameraAngle", "u_resolution", "u_pixelRatio", "u_labelMargin", "u_zoomLabelSizeRatio", "u_labelPixelSnapping", "u_pickingPadding", "u_nodeDataTexture", "u_nodeDataTextureWidth", "u_nodeFrameTexture", "u_nodeFrameTextureWidth"],
          ATTRIBUTES: [{
            name: "a_nodeIndex",
            size: 1,
            type: FLOAT
          }, {
            name: "a_id",
            size: 4,
            type: UNSIGNED_BYTE,
            normalized: true
          }, {
            name: "a_color",
            size: 4,
            type: UNSIGNED_BYTE,
            normalized: true
          }, {
            name: "a_labelWidth",
            size: 1,
            type: FLOAT
          }, {
            name: "a_labelHeight",
            size: 1,
            type: FLOAT
          }, {
            name: "a_textHeight",
            size: 1,
            type: FLOAT
          }, {
            name: "a_positionMode",
            size: 1,
            type: FLOAT
          }, {
            name: "a_labelAngle",
            size: 1,
            type: FLOAT
          }, {
            name: "a_padding",
            size: 1,
            type: FLOAT
          }],
          CONSTANT_ATTRIBUTES: [{
            name: "a_quadCorner",
            size: 2,
            type: FLOAT
          }],
          CONSTANT_DATA: [[-1, -1], [1, -1], [-1, 1], [1, 1]]
        };
      }
    }, {
      key: "processLabelBackground",
      value: function processLabelBackground(offset, data) {
        var floats = this.floats, ints = this.ints;
        var i = offset * this.STRIDE;
        floats[i++] = data.nodeIndex;
        ints[i++] = data.id;
        floats[i++] = data.color;
        floats[i++] = data.labelWidth;
        floats[i++] = data.labelHeight;
        floats[i++] = data.textHeight;
        floats[i++] = data.positionMode;
        floats[i++] = data.labelAngle;
        floats[i++] = data.padding;
      }
    }, {
      key: "setUniforms",
      value: function setUniforms(params, _ref) {
        var { gl, uniformLocations } = _ref;
        gl.uniformMatrix3fv(uniformLocations.u_matrix, false, params.matrix);
        gl.uniform1f(uniformLocations.u_sizeRatio, params.sizeRatio);
        gl.uniform1f(uniformLocations.u_correctionRatio, params.correctionRatio);
        gl.uniform1f(uniformLocations.u_cameraAngle, params.cameraAngle);
        gl.uniform2f(uniformLocations.u_resolution, params.width * params.pixelRatio, params.height * params.pixelRatio);
        gl.uniform1f(uniformLocations.u_pixelRatio, params.pixelRatio);
        gl.uniform1f(uniformLocations.u_labelMargin, NodeLabelBackgroundProgram.labelMargin);
        gl.uniform1f(uniformLocations.u_zoomLabelSizeRatio, 1 / zoomToLabelSizeRatioFunction(params.zoomRatio));
        gl.uniform1f(uniformLocations.u_labelPixelSnapping, params.labelPixelSnapping);
        gl.uniform1f(uniformLocations.u_pickingPadding, params.labelPickingPadding);
        gl.uniform1i(uniformLocations.u_nodeDataTexture, params.nodeDataTextureUnit);
        gl.uniform1i(uniformLocations.u_nodeDataTextureWidth, params.nodeDataTextureWidth);
        gl.uniform1i(uniformLocations.u_nodeFrameTexture, params.nodeFrameTextureUnit);
        gl.uniform1i(uniformLocations.u_nodeFrameTextureWidth, params.nodeFrameTextureWidth);
      }
    }, {
      key: "hasNothingToRender",
      value: function hasNothingToRender() {
        return this.totalCount === 0;
      }
    }, {
      key: "drawWebGL",
      value: function drawWebGL(_method, _ref2) {
        var gl = _ref2.gl;
        if (this.totalCount === 0)
          return;
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, this.VERTICES, this.totalCount);
      }
    }, {
      key: "reallocate",
      value: function reallocate(count) {
        this.totalCount = count;
        if (count > this.bufferCapacity) {
          this.bufferCapacity = Math.max(count, Math.ceil(this.bufferCapacity * 1.5) || 10);
          _superPropGet(NodeLabelBackgroundProgram, "reallocate", this, 3)([this.bufferCapacity]);
        }
      }
    }]);
  }(Program);
  _defineProperty(NodeLabelBackgroundProgram, "labelMargin", labelMargin);
  return new NodeLabelBackgroundProgram(gl, pickingBuffer, renderer);
}
var DEFAULT_SDF_ATLAS_OPTIONS = {
  fontSize: 64,
  buffer: 8,
  radius: 24,
  cutoff: 0.25,
  maxTextureSize: 2048,
  debounceTimeout: 100
};
var GLYPH_MARGIN = 2;
var INF = 100000000000000000000;
function createSDFGenerator(fontSize, fontFamily, fontWeight, fontStyle, buffer) {
  var canvasSize = fontSize + buffer * 4;
  var canvas = document.createElement("canvas");
  canvas.width = canvasSize;
  canvas.height = canvasSize;
  var ctx = canvas.getContext("2d", {
    willReadFrequently: true
  });
  ctx.font = "".concat(fontStyle, " ").concat(fontWeight, " ").concat(fontSize, "px ").concat(fontFamily);
  ctx.textBaseline = "alphabetic";
  ctx.textAlign = "left";
  ctx.fillStyle = "black";
  return {
    ctx,
    canvasSize,
    gridOuter: new Float64Array(canvasSize * canvasSize),
    gridInner: new Float64Array(canvasSize * canvasSize),
    f: new Float64Array(canvasSize),
    z: new Float64Array(canvasSize + 1),
    v: new Uint16Array(canvasSize)
  };
}
function generateSDFGlyph(gen, _char, buffer, radius, cutoff) {
  var { ctx, canvasSize } = gen;
  var metrics = ctx.measureText(_char);
  var glyphAdvance = metrics.width;
  var { actualBoundingBoxAscent, actualBoundingBoxDescent, actualBoundingBoxLeft, actualBoundingBoxRight } = metrics;
  var glyphTop = Math.ceil(actualBoundingBoxAscent);
  var glyphLeft = Math.ceil(actualBoundingBoxLeft);
  var glyphWidth = Math.max(0, Math.min(canvasSize - buffer, Math.ceil(actualBoundingBoxLeft) + Math.ceil(actualBoundingBoxRight)));
  var glyphHeight = Math.min(canvasSize - buffer, glyphTop + Math.ceil(actualBoundingBoxDescent));
  var width = glyphWidth + 2 * buffer;
  var height = glyphHeight + 2 * buffer;
  var len = Math.max(width * height, 0);
  var data = new Uint8ClampedArray(len);
  var glyph = {
    data,
    width,
    height,
    glyphWidth,
    glyphHeight,
    glyphTop,
    glyphLeft,
    glyphAdvance
  };
  if (glyphWidth === 0 || glyphHeight === 0)
    return glyph;
  var { gridInner, gridOuter } = gen;
  ctx.clearRect(buffer, buffer, glyphWidth, glyphHeight);
  ctx.fillText(_char, buffer + glyphLeft, buffer + glyphTop);
  var imgData = ctx.getImageData(buffer, buffer, glyphWidth, glyphHeight);
  gridOuter.fill(INF, 0, len);
  gridInner.fill(0, 0, len);
  for (var y = 0;y < glyphHeight; y++) {
    for (var x = 0;x < glyphWidth; x++) {
      var a = imgData.data[4 * (y * glyphWidth + x) + 3] / 255;
      if (a === 0)
        continue;
      var j = (y + buffer) * width + x + buffer;
      if (a === 1) {
        gridOuter[j] = 0;
        gridInner[j] = INF;
      } else {
        var d = 0.5 - a;
        gridOuter[j] = d > 0 ? d * d : 0;
        gridInner[j] = d < 0 ? d * d : 0;
      }
    }
  }
  edt(gridOuter, 0, 0, width, height, width, gen.f, gen.v, gen.z);
  edt(gridInner, buffer, buffer, glyphWidth, glyphHeight, width, gen.f, gen.v, gen.z);
  for (var i = 0;i < len; i++) {
    var _d = Math.sqrt(gridOuter[i]) - Math.sqrt(gridInner[i]);
    data[i] = Math.round(255 - 255 * (_d / radius + cutoff));
  }
  return glyph;
}
function edt(data, x0, y0, width, height, gridSize, f, v, z) {
  for (var x = x0;x < x0 + width; x++)
    edt1d(data, y0 * gridSize + x, gridSize, height, f, v, z);
  for (var y = y0;y < y0 + height; y++)
    edt1d(data, y * gridSize + x0, 1, width, f, v, z);
}
function edt1d(grid, offset, stride, length, f, v, z) {
  v[0] = 0;
  z[0] = -INF;
  z[1] = INF;
  f[0] = grid[offset];
  for (var q = 1, k = 0, s = 0;q < length; q++) {
    f[q] = grid[offset + q * stride];
    var q2 = q * q;
    do {
      var r = v[k];
      s = (f[q] - f[r] + q2 - r * r) / (q - r) / 2;
    } while (s <= z[k] && --k > -1);
    k++;
    v[k] = q;
    z[k] = s;
    z[k + 1] = INF;
  }
  for (var _q = 0, _k = 0;_q < length; _q++) {
    while (z[_k + 1] < _q)
      _k++;
    var _r = v[_k];
    var qr = _q - _r;
    grid[offset + _q * stride] = f[_r] + qr * qr;
  }
}
var SDFAtlasManager = /* @__PURE__ */ function(_EventEmitter) {
  function SDFAtlasManager() {
    var _this;
    var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
    _classCallCheck(this, SDFAtlasManager);
    _this = _callSuper(this, SDFAtlasManager);
    _defineProperty(_this, "fonts", new Map);
    _defineProperty(_this, "textures", []);
    _defineProperty(_this, "cursor", {
      x: 0,
      y: 0,
      rowHeight: 0,
      atlasIndex: 0
    });
    _defineProperty(_this, "pendingGlyphs", []);
    _defineProperty(_this, "debounceTimer", null);
    _this.options = _objectSpread2(_objectSpread2({}, DEFAULT_SDF_ATLAS_OPTIONS), options);
    _this.canvas = document.createElement("canvas");
    _this.canvas.width = _this.options.maxTextureSize;
    _this.canvas.height = _this.options.maxTextureSize;
    _this.ctx = _this.canvas.getContext("2d", {
      willReadFrequently: true
    });
    _this.measureCanvas = document.createElement("canvas");
    _this.measureCtx = _this.measureCanvas.getContext("2d");
    _this.textures.push(_this.ctx.getImageData(0, 0, 1, 1));
    return _this;
  }
  _inherits(SDFAtlasManager, _EventEmitter);
  return _createClass(SDFAtlasManager, [{
    key: "getFontKey",
    value: function getFontKey(font) {
      return "".concat(font.family, "-").concat(font.weight, "-").concat(font.style);
    }
  }, {
    key: "registerFont",
    value: function registerFont(font) {
      var key = this.getFontKey(font);
      if (this.fonts.has(key)) {
        return key;
      }
      var generator = createSDFGenerator(this.options.fontSize, font.family, font.weight, font.style, this.options.buffer);
      this.fonts.set(key, {
        descriptor: font,
        generator,
        glyphs: new Map
      });
      return key;
    }
  }, {
    key: "ensureGlyphs",
    value: function ensureGlyphs(text, fontKey) {
      var fontState = this.fonts.get(fontKey);
      if (!fontState) {
        throw new Error('Font "'.concat(fontKey, '" is not registered. Call registerFont() first.'));
      }
      var hasNewGlyphs = false;
      var _iterator = _createForOfIteratorHelper(text), _step;
      try {
        for (_iterator.s();!(_step = _iterator.n()).done; ) {
          var _char2 = _step.value;
          var charCode = _char2.codePointAt(0);
          if (charCode === undefined)
            continue;
          if (!fontState.glyphs.has(charCode)) {
            this.pendingGlyphs.push({
              fontKey,
              charCode
            });
            hasNewGlyphs = true;
          }
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      if (hasNewGlyphs) {
        this.scheduleTextureGeneration();
      }
    }
  }, {
    key: "measureText",
    value: function measureText(text, fontKey) {
      var fontState = this.fonts.get(fontKey);
      if (!fontState) {
        throw new Error('Font "'.concat(fontKey, '" is not registered.'));
      }
      var _fontState$descriptor = fontState.descriptor, { family, weight, style } = _fontState$descriptor;
      this.measureCtx.font = "".concat(style, " ").concat(weight, " ").concat(this.options.fontSize, "px ").concat(family);
      return this.measureCtx.measureText(text).width;
    }
  }, {
    key: "getGlyph",
    value: function getGlyph(charCode, fontKey) {
      var fontState = this.fonts.get(fontKey);
      if (!fontState)
        return;
      return fontState.glyphs.get(charCode);
    }
  }, {
    key: "getTextures",
    value: function getTextures() {
      return this.textures;
    }
  }, {
    key: "getFontCount",
    value: function getFontCount() {
      return this.fonts.size;
    }
  }, {
    key: "getGlyphCount",
    value: function getGlyphCount() {
      var count = 0;
      var _iterator2 = _createForOfIteratorHelper(this.fonts.values()), _step2;
      try {
        for (_iterator2.s();!(_step2 = _iterator2.n()).done; ) {
          var fontState = _step2.value;
          count += fontState.glyphs.size;
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
      return count;
    }
  }, {
    key: "hasPendingGlyphs",
    value: function hasPendingGlyphs() {
      return this.pendingGlyphs.length > 0;
    }
  }, {
    key: "flush",
    value: function flush() {
      if (this.debounceTimer) {
        clearTimeout(this.debounceTimer);
        this.debounceTimer = null;
      }
      this.generateTextures();
    }
  }, {
    key: "destroy",
    value: function destroy() {
      if (this.debounceTimer) {
        clearTimeout(this.debounceTimer);
      }
      this.fonts.clear();
      this.textures = [];
      this.pendingGlyphs = [];
      this.removeAllListeners();
    }
  }, {
    key: "scheduleTextureGeneration",
    value: function scheduleTextureGeneration() {
      var _this2 = this;
      if (this.debounceTimer !== null)
        return;
      if (this.options.debounceTimeout === null) {
        this.generateTextures();
      } else {
        this.debounceTimer = setTimeout(function() {
          _this2.debounceTimer = null;
          _this2.generateTextures();
        }, this.options.debounceTimeout);
      }
    }
  }, {
    key: "generateTextures",
    value: function generateTextures() {
      if (this.pendingGlyphs.length === 0)
        return;
      var _this$options = this.options, { maxTextureSize, buffer, radius, cutoff } = _this$options;
      var _iterator3 = _createForOfIteratorHelper(this.pendingGlyphs), _step3;
      try {
        for (_iterator3.s();!(_step3 = _iterator3.n()).done; ) {
          var _step3$value = _step3.value, { fontKey, charCode } = _step3$value;
          var fontState = this.fonts.get(fontKey);
          if (!fontState || fontState.glyphs.has(charCode))
            continue;
          var _char3 = String.fromCodePoint(charCode);
          var glyph = generateSDFGlyph(fontState.generator, _char3, buffer, radius, cutoff);
          var glyphWidth = glyph.width;
          var glyphHeight = glyph.height;
          if (this.cursor.x + glyphWidth + GLYPH_MARGIN > maxTextureSize) {
            this.cursor.x = 0;
            this.cursor.y += this.cursor.rowHeight + GLYPH_MARGIN;
            this.cursor.rowHeight = 0;
          }
          if (this.cursor.y + glyphHeight + GLYPH_MARGIN > maxTextureSize) {
            this.finalizeCurrentTexture();
            this.cursor = {
              x: 0,
              y: 0,
              rowHeight: 0,
              atlasIndex: this.cursor.atlasIndex + 1
            };
            this.ctx.clearRect(0, 0, maxTextureSize, maxTextureSize);
          }
          var sdfData = glyph.data;
          var rgbaData = new Uint8ClampedArray(glyphWidth * glyphHeight * 4);
          for (var i = 0;i < sdfData.length; i++) {
            var rgbaIndex = i * 4;
            rgbaData[rgbaIndex] = 255;
            rgbaData[rgbaIndex + 1] = 255;
            rgbaData[rgbaIndex + 2] = 255;
            rgbaData[rgbaIndex + 3] = sdfData[i];
          }
          var imageData = new ImageData(rgbaData, glyphWidth, glyphHeight);
          this.ctx.putImageData(imageData, this.cursor.x, this.cursor.y);
          var metrics = {
            charCode,
            width: glyph.glyphWidth,
            height: glyph.glyphHeight,
            bearingX: -glyph.glyphLeft - buffer,
            bearingY: glyph.glyphTop + buffer,
            advance: glyph.glyphAdvance,
            atlasX: this.cursor.x,
            atlasY: this.cursor.y,
            atlasWidth: glyphWidth,
            atlasHeight: glyphHeight,
            atlasIndex: this.cursor.atlasIndex
          };
          fontState.glyphs.set(charCode, metrics);
          this.cursor.x += glyphWidth + GLYPH_MARGIN;
          this.cursor.rowHeight = Math.max(this.cursor.rowHeight, glyphHeight);
        }
      } catch (err) {
        _iterator3.e(err);
      } finally {
        _iterator3.f();
      }
      this.finalizeCurrentTexture();
      this.pendingGlyphs = [];
      this.emit(SDFAtlasManager.ATLAS_UPDATED_EVENT, {
        textures: this.textures,
        glyphCount: this.getGlyphCount()
      });
    }
  }, {
    key: "finalizeCurrentTexture",
    value: function finalizeCurrentTexture() {
      var maxTextureSize = this.options.maxTextureSize;
      var hasCompletedRow = this.cursor.y > 0 || this.cursor.rowHeight > 0;
      var effectiveWidth = Math.min(maxTextureSize, Math.max(this.cursor.x, hasCompletedRow ? maxTextureSize : 1));
      var effectiveHeight = Math.min(maxTextureSize, this.cursor.y + this.cursor.rowHeight + GLYPH_MARGIN);
      var textureData = this.ctx.getImageData(0, 0, effectiveWidth, effectiveHeight);
      if (this.cursor.atlasIndex >= this.textures.length) {
        this.textures.push(textureData);
      } else {
        this.textures[this.cursor.atlasIndex] = textureData;
      }
    }
  }]);
}(EventEmitter);
_defineProperty(SDFAtlasManager, "ATLAS_UPDATED_EVENT", "atlasUpdated");
var ATLAS_FONT_SIZE$2 = DEFAULT_SDF_ATLAS_OPTIONS.fontSize;
function generateLabelVertexShader() {
  var step3Code = `  // -------------------------------------------------------------------------
  // Step 3: Calculate position offset from the shared edge distance
  // -------------------------------------------------------------------------
  vec2 positionOffset = vec2(0.0);

  if (a_positionMode < 4.0) {
    vec2 screenDir = getLabelDirection(a_positionMode);
    float boundaryDistPixels = nodeRadiusPixels * edgeDist;
    positionOffset = screenDir * (boundaryDistPixels + margin);
  }`;
  var glsl = `#version 300 es

// ============================================================================
// Attributes
// ============================================================================

// Per-character (instanced)
in float a_nodeIndex;        // Index into node data texture
in vec2 a_charOffset;        // Character offset from label origin (pixels)
in vec2 a_charSize;          // Character dimensions (pixels)
in vec4 a_texCoords;         // Atlas coords: (x, y, width, height) in pixels
in vec4 a_color;             // Text color (RGBA)
in float a_margin;           // Gap between node edge and label (pixels)
in float a_positionMode;     // Position: 0=right, 1=left, 2=above, 3=below, 4=over
in float a_labelWidth;       // Total label width (pixels)
in float a_labelHeight;      // Label height (pixels)
in float a_verticalCenter;   // Vertical center offset from baseline (pixels)
in float a_textHeight;       // Actual text height: maxAscent + maxDescent (pixels)
in float a_labelAngle;       // Label rotation angle (radians)

// Per-vertex (constant quad corners)
in vec2 a_quadCorner;        // Quad corner: [-1,-1], [1,-1], [-1,1], [1,1]

// ============================================================================
// Uniforms
// ============================================================================

uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
uniform vec2 u_resolution;
uniform vec2 u_atlasSize;
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_nodeFrameTexture;
uniform int u_nodeFrameTextureWidth;
uniform float u_zoomLabelSizeRatio;
uniform float u_labelPixelSnapping;
uniform float u_pixelRatio;

// ============================================================================
// Varyings
// ============================================================================

out vec2 v_texCoord;
out vec4 v_color;
out float v_fontScale;

// ============================================================================
// Constants
// ============================================================================

const float bias = 255.0 / 254.0;
const float ATLAS_FONT_SIZE = `.concat(numberToGLSLFloat(ATLAS_FONT_SIZE$2), `;

// ============================================================================
// Helper Functions
// ============================================================================

`).concat(GLSL_READ_NODE_DATA, `
`).concat(GLSL_READ_NODE_FLAGS, `
`).concat(GLSL_READ_FRAME_TEXEL, `
`).concat(GLSL_GET_LABEL_DIRECTION, `

// ============================================================================
// Main
// ============================================================================

void main() {
  // -------------------------------------------------------------------------
  // Step 0: Fetch node data + shared edge distance from textures
  // -------------------------------------------------------------------------
  // Node-data texture format: vec4(x, y, size, shapeId)
  // 2D texture layout: texCoord = (index % width, index / width)
  int nodeIdx = int(a_nodeIndex);
  vec4 nodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  vec2 a_anchorPosition = nodeData.xy;
  float a_nodeSize = nodeData.z;

  // Normalized edge distance from the shared frame texture (the frame-pass ran
  // the SDF search once; the label just reads the result).
  float edgeDist = readFrameTexel(u_nodeFrameTexture, u_nodeFrameTextureWidth, nodeIdx).r;

  // Per-node label rotation alignment: 0 = viewport, 1 = label turns with camera.
  float labelRotation = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx).g;

  // Apply zoom-dependent label size scaling
  // Positional values are in CSS pixels; multiply by u_pixelRatio to convert to
  // physical pixels, which is what the NDC conversion (/ u_resolution) expects.
  float zoomScale = u_zoomLabelSizeRatio;
  float margin = a_margin * zoomScale * u_pixelRatio;
  vec2 charOffset = a_charOffset * zoomScale * u_pixelRatio;
  vec2 charSize = a_charSize * zoomScale * u_pixelRatio;
  float labelWidth = a_labelWidth * zoomScale * u_pixelRatio;
  float labelHeight = a_labelHeight * zoomScale;

  // Font scale: ratio of CSS label size to the base atlas font size.
  // Divided by u_pixelRatio because the atlas is generated at ATLAS_FONT_SIZE * pixelRatio,
  // which cancels out the u_pixelRatio in the fragment shader's gamma formula and keeps
  // the anti-aliasing band width consistent across pixel densities.
  v_fontScale = a_labelHeight * zoomScale / (ATLAS_FONT_SIZE * u_pixelRatio);

  // -------------------------------------------------------------------------
  // Step 1: Transform node position to clip space
  // -------------------------------------------------------------------------
  vec3 anchorClip = u_matrix * vec3(a_anchorPosition, 1.0);

  // -------------------------------------------------------------------------
  // Step 2: Convert node size to screen pixels
  // -------------------------------------------------------------------------
  float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
  float nodeRadiusGraphSpace = a_nodeSize * u_correctionRatio / u_sizeRatio * 2.0;
  float nodeRadiusNDC = nodeRadiusGraphSpace * matrixScaleX;
  float nodeRadiusPixels = nodeRadiusNDC * u_resolution.x / 2.0;

`).concat(step3Code, `

  // -------------------------------------------------------------------------
  // Step 4: Calculate final vertex position
  // -------------------------------------------------------------------------
  vec2 cornerOffset = (a_quadCorner + 1.0) * 0.5;
  vec2 charPixelPos = positionOffset + charOffset + cornerOffset * charSize;

  // Apply text alignment based on position mode
  float verticalCenter = a_verticalCenter * zoomScale * u_pixelRatio;
  float textHeight = a_textHeight * zoomScale * u_pixelRatio;
  float baselineToDescent = textHeight / 2.0 - verticalCenter;
  float baselineToAscent = textHeight / 2.0 + verticalCenter;

  if (a_positionMode < 0.5) {
    // Right: vertically center
    charPixelPos.y += verticalCenter;
  } else if (a_positionMode < 1.5) {
    // Left: right-align and vertically center
    charPixelPos.x -= labelWidth;
    charPixelPos.y += verticalCenter;
  } else if (a_positionMode < 2.5) {
    // Above: center horizontally, bottom of text at anchor
    charPixelPos.x -= labelWidth * 0.5;
    charPixelPos.y -= baselineToDescent;
  } else if (a_positionMode < 3.5) {
    // Below: center horizontally, top of text at anchor
    charPixelPos.x -= labelWidth * 0.5;
    charPixelPos.y += baselineToAscent;
  } else {
    // Over: center both
    charPixelPos.x -= labelWidth * 0.5;
    charPixelPos.y += verticalCenter;
  }

  // Apply label angle rotation. Graph-aligned labels add the camera angle so the
  // whole label orbits the node in lockstep with the frame-pass edge distance.
  float labelAngle = a_labelAngle - labelRotation * u_cameraAngle;
  float la_c = cos(labelAngle);
  float la_s = sin(labelAngle);
  mat2 labelRotMat = mat2(la_c, -la_s, la_s, la_c);
  charPixelPos = labelRotMat * charPixelPos;

  // Snap node center to pixel grid so label/backdrop/attachment move as a unit
  vec2 nodeScreen = vec2(
    (anchorClip.x + 1.0) * u_resolution.x,
    (1.0 - anchorClip.y) * u_resolution.y
  ) * 0.5;
  charPixelPos += (round(nodeScreen) - nodeScreen) * u_labelPixelSnapping;

  // Convert to NDC (flip Y: screen Y-down -> clip Y-up)
  vec2 ndcOffset = vec2(charPixelPos.x, -charPixelPos.y) * 2.0 / u_resolution;
  gl_Position = vec4(anchorClip.xy + ndcOffset, 0.0, 1.0);

  // -------------------------------------------------------------------------
  // Step 5: Texture coordinates
  // -------------------------------------------------------------------------
  v_texCoord = (a_texCoords.xy + cornerOffset * a_texCoords.zw) / u_atlasSize;

  // -------------------------------------------------------------------------
  // Step 6: Pass color
  // -------------------------------------------------------------------------
  v_color = a_color;
  v_color.a *= bias;
}
`);
  return glsl;
}
function generateLabelFragmentShader() {
  var glsl = `#version 300 es
precision highp float;

in vec2 v_texCoord;
in vec4 v_color;
in float v_fontScale;

uniform sampler2D u_atlas;
uniform float u_gamma;
uniform float u_sdfBuffer;
uniform float u_pixelRatio;

// Fragment output (single target - picking handled via separate pass)
out vec4 fragColor;

void main() {
  #ifdef PICKING_MODE
    // Labels are not pickable - discard all fragments in picking mode
    fragColor = vec4(0.0);
    discard;
  #else
    // Sample SDF value from atlas (high = inside glyph, low = outside)
    float sdfValue = texture(u_atlas, v_texCoord).a;

    // Edge threshold: 1.0 - cutoff = 0.75 for default cutoff=0.25
    // This is where the glyph edge is located in the SDF
    float edgeThreshold = 1.0 - u_sdfBuffer;

    // Gamma controls the anti-aliasing band width.
    // Scale inversely with font scale so small labels get a wider AA band
    // (smoother) and large labels get a tighter band (sharper).
    float gamma = u_gamma / (u_pixelRatio * v_fontScale);

    // Pure gamma-based anti-aliasing using smoothstep
    // The AA band extends from (threshold - gamma) to (threshold + gamma)
    float alpha = smoothstep(edgeThreshold - gamma, edgeThreshold + gamma, sdfValue);

    // Premultiplied alpha output for correct blending
    float finalAlpha = v_color.a * alpha;
    fragColor = vec4(v_color.rgb * finalAlpha, finalAlpha);
  #endif
}
`;
  return glsl;
}
function collectLabelUniforms() {
  return ["u_matrix", "u_sizeRatio", "u_correctionRatio", "u_cameraAngle", "u_resolution", "u_atlasSize", "u_atlas", "u_gamma", "u_sdfBuffer", "u_pixelRatio", "u_nodeDataTexture", "u_nodeDataTextureWidth", "u_nodeFrameTexture", "u_nodeFrameTextureWidth", "u_zoomLabelSizeRatio", "u_labelPixelSnapping"];
}
function generateLabelShaders() {
  return {
    vertexShader: generateLabelVertexShader(),
    fragmentShader: generateLabelFragmentShader(),
    uniforms: collectLabelUniforms()
  };
}
function createLabelProgram(gl, pickingBuffer, renderer, options) {
  var _labelOptions$margin, _labelOptions$zoomToL;
  var _options$label = options.label, labelOptions = _options$label === undefined ? {} : _options$label;
  var labelMargin = (_labelOptions$margin = labelOptions.margin) !== null && _labelOptions$margin !== undefined ? _labelOptions$margin : DEFAULT_LABEL_MARGIN;
  var zoomToLabelSizeRatioFunction = (_labelOptions$zoomToL = labelOptions.zoomToLabelSizeRatioFunction) !== null && _labelOptions$zoomToL !== undefined ? _labelOptions$zoomToL : function() {
    return 1;
  };
  var generatedShaders = generateLabelShaders();
  var NodeLabelProgram = /* @__PURE__ */ function(_LabelProgram) {
    function NodeLabelProgram(gl, pickingBuffer, renderer) {
      var _labelOptions$font, _labelOptions$font2, _labelOptions$font3;
      var _this;
      _classCallCheck(this, NodeLabelProgram);
      _this = _callSuper(this, NodeLabelProgram, [gl, pickingBuffer, renderer]);
      _defineProperty(_this, "atlasTexture", null);
      _defineProperty(_this, "atlasNeedsUpdate", false);
      _defineProperty(_this, "labelGlyphCache", new Map);
      _this.atlasFontSize = DEFAULT_SDF_ATLAS_OPTIONS.fontSize * getPixelRatio();
      _this.atlasManager = new SDFAtlasManager({
        fontSize: _this.atlasFontSize
      });
      _this.gamma = 0.025;
      _this.sdfBuffer = DEFAULT_SDF_ATLAS_OPTIONS.cutoff;
      _this.atlasTexture = gl.createTexture();
      if (!_this.atlasTexture) {
        throw new Error("NodeLabelProgram: failed to create atlas texture");
      }
      gl.bindTexture(gl.TEXTURE_2D, _this.atlasTexture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.bindTexture(gl.TEXTURE_2D, null);
      _this.atlasManager.on(SDFAtlasManager.ATLAS_UPDATED_EVENT, function() {
        _this.atlasNeedsUpdate = true;
      });
      var fontConfig = {
        family: ((_labelOptions$font = labelOptions.font) === null || _labelOptions$font === undefined ? undefined : _labelOptions$font.family) || "sans-serif",
        weight: ((_labelOptions$font2 = labelOptions.font) === null || _labelOptions$font2 === undefined ? undefined : _labelOptions$font2.weight) || "normal",
        style: ((_labelOptions$font3 = labelOptions.font) === null || _labelOptions$font3 === undefined ? undefined : _labelOptions$font3.style) || "normal"
      };
      _this.defaultFontKey = _this.atlasManager.registerFont(fontConfig);
      return _this;
    }
    _inherits(NodeLabelProgram, _LabelProgram);
    return _createClass(NodeLabelProgram, [{
      key: "getDefinition",
      value: function getDefinition() {
        var _WebGL2RenderingConte = WebGL2RenderingContext, { FLOAT, UNSIGNED_BYTE, TRIANGLE_STRIP } = _WebGL2RenderingConte;
        return {
          VERTICES: 4,
          VERTEX_SHADER_SOURCE: generatedShaders.vertexShader,
          FRAGMENT_SHADER_SOURCE: generatedShaders.fragmentShader,
          METHOD: TRIANGLE_STRIP,
          UNIFORMS: generatedShaders.uniforms,
          ATTRIBUTES: [
            {
              name: "a_nodeIndex",
              size: 1,
              type: FLOAT
            },
            {
              name: "a_charOffset",
              size: 2,
              type: FLOAT
            },
            {
              name: "a_charSize",
              size: 2,
              type: FLOAT
            },
            {
              name: "a_texCoords",
              size: 4,
              type: FLOAT
            },
            {
              name: "a_color",
              size: 4,
              type: UNSIGNED_BYTE,
              normalized: true
            },
            {
              name: "a_margin",
              size: 1,
              type: FLOAT
            },
            {
              name: "a_positionMode",
              size: 1,
              type: FLOAT
            },
            {
              name: "a_labelWidth",
              size: 1,
              type: FLOAT
            },
            {
              name: "a_labelHeight",
              size: 1,
              type: FLOAT
            },
            {
              name: "a_verticalCenter",
              size: 1,
              type: FLOAT
            },
            {
              name: "a_textHeight",
              size: 1,
              type: FLOAT
            },
            {
              name: "a_labelAngle",
              size: 1,
              type: FLOAT
            }
          ],
          CONSTANT_ATTRIBUTES: [{
            name: "a_quadCorner",
            size: 2,
            type: FLOAT
          }],
          CONSTANT_DATA: [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]
        };
      }
    }, {
      key: "prepareLabelGlyphs",
      value: function prepareLabelGlyphs(labelKey, data) {
        if (data.hidden || !data.text) {
          this.labelGlyphCache["delete"](labelKey);
          return;
        }
        var text = data.text;
        var fontKey = data.fontKey || this.defaultFontKey;
        this.atlasManager.ensureGlyphs(text, fontKey);
        var glyphs = [];
        var xOffsets = [];
        var xOffset = 0;
        var maxAscent = 0;
        var maxDescent = 0;
        var _iterator = _createForOfIteratorHelper(text), _step;
        try {
          for (_iterator.s();!(_step = _iterator.n()).done; ) {
            var _char2 = _step.value;
            var charCode = _char2.codePointAt(0);
            if (charCode === undefined) {
              glyphs.push(undefined);
              xOffsets.push(xOffset);
              continue;
            }
            var glyph = this.atlasManager.getGlyph(charCode, fontKey);
            glyphs.push(glyph);
            xOffsets.push(xOffset);
            if (glyph) {
              xOffset += glyph.advance;
              maxAscent = Math.max(maxAscent, glyph.bearingY);
              maxDescent = Math.max(maxDescent, glyph.atlasHeight - glyph.bearingY);
            }
          }
        } catch (err) {
          _iterator.e(err);
        } finally {
          _iterator.f();
        }
        this.labelGlyphCache.set(labelKey, {
          glyphs,
          xOffsets,
          totalWidth: xOffset,
          totalHeight: maxAscent + maxDescent,
          verticalCenterOffset: (maxAscent - maxDescent) / 2
        });
      }
    }, {
      key: "processCharacter",
      value: function processCharacter(index, labelData, _char, charIndex) {
        var floats = this.floats, STRIDE = this.STRIDE;
        var startIndex = index * STRIDE;
        var cache = this.labelGlyphCache.get(labelData.parentKey);
        if (!cache || !cache.glyphs[charIndex]) {
          for (var _i = 0;_i < STRIDE; _i++) {
            floats[startIndex + _i] = 0;
          }
          return;
        }
        var glyph = cache.glyphs[charIndex];
        var xOffset = cache.xOffsets[charIndex];
        var scale = labelData.size / this.atlasFontSize;
        var color = floatColor(labelData.color);
        var i = startIndex;
        floats[i++] = labelData.nodeIndex;
        floats[i++] = (xOffset + glyph.bearingX) * scale;
        floats[i++] = -glyph.bearingY * scale;
        floats[i++] = glyph.atlasWidth * scale;
        floats[i++] = glyph.atlasHeight * scale;
        floats[i++] = glyph.atlasX;
        floats[i++] = glyph.atlasY;
        floats[i++] = glyph.atlasWidth;
        floats[i++] = glyph.atlasHeight;
        floats[i++] = color;
        floats[i++] = labelData.margin;
        floats[i++] = POSITION_MODE_MAP[labelData.position];
        floats[i++] = cache.totalWidth * scale;
        floats[i++] = labelData.size;
        floats[i++] = cache.verticalCenterOffset * scale;
        floats[i++] = cache.totalHeight * scale;
        floats[i++] = labelData.labelAngle;
      }
    }, {
      key: "processLabel",
      value: function processLabel(labelKey, offset, data) {
        this.prepareLabelGlyphs(labelKey, data);
        return _superPropGet(NodeLabelProgram, "processLabel", this, 3)([labelKey, offset, data]);
      }
    }, {
      key: "updateAtlasTexture",
      value: function updateAtlasTexture() {
        if (!this.atlasNeedsUpdate)
          return;
        var gl = this.normalProgram.gl;
        var textures = this.atlasManager.getTextures();
        if (textures.length === 0)
          return;
        var imageData = textures[0];
        gl.bindTexture(gl.TEXTURE_2D, this.atlasTexture);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, imageData.width, imageData.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, imageData.data);
        gl.bindTexture(gl.TEXTURE_2D, null);
        this.atlasNeedsUpdate = false;
      }
    }, {
      key: "setUniforms",
      value: function setUniforms(params, programInfo) {
        var { gl, uniformLocations } = programInfo;
        gl.uniformMatrix3fv(uniformLocations.u_matrix, false, params.matrix);
        gl.uniform1f(uniformLocations.u_sizeRatio, params.sizeRatio);
        gl.uniform1f(uniformLocations.u_correctionRatio, params.correctionRatio);
        gl.uniform1f(uniformLocations.u_cameraAngle, params.cameraAngle);
        gl.uniform2f(uniformLocations.u_resolution, params.width * params.pixelRatio, params.height * params.pixelRatio);
        var textures = this.atlasManager.getTextures();
        if (textures.length > 0) {
          gl.uniform2f(uniformLocations.u_atlasSize, textures[0].width, textures[0].height);
        } else {
          gl.uniform2f(uniformLocations.u_atlasSize, 1, 1);
        }
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, this.atlasTexture);
        gl.uniform1i(uniformLocations.u_atlas, 0);
        if (uniformLocations.u_nodeDataTexture !== undefined) {
          gl.uniform1i(uniformLocations.u_nodeDataTexture, params.nodeDataTextureUnit);
        }
        if (uniformLocations.u_nodeDataTextureWidth !== undefined) {
          gl.uniform1i(uniformLocations.u_nodeDataTextureWidth, params.nodeDataTextureWidth);
        }
        gl.uniform1i(uniformLocations.u_nodeFrameTexture, params.nodeFrameTextureUnit);
        gl.uniform1i(uniformLocations.u_nodeFrameTextureWidth, params.nodeFrameTextureWidth);
        gl.uniform1f(uniformLocations.u_gamma, this.gamma);
        gl.uniform1f(uniformLocations.u_sdfBuffer, this.sdfBuffer);
        gl.uniform1f(uniformLocations.u_pixelRatio, params.pixelRatio);
        gl.uniform1f(uniformLocations.u_zoomLabelSizeRatio, 1 / NodeLabelProgram.zoomToLabelSizeRatioFunction(params.zoomRatio));
        gl.uniform1f(uniformLocations.u_labelPixelSnapping, params.labelPixelSnapping);
      }
    }, {
      key: "renderProgram",
      value: function renderProgram(params, programInfo) {
        this.updateAtlasTexture();
        if (this.atlasManager.hasPendingGlyphs()) {
          this.atlasManager.flush();
          this.updateAtlasTexture();
        }
        _superPropGet(NodeLabelProgram, "renderProgram", this, 3)([params, programInfo]);
      }
    }, {
      key: "registerFont",
      value: function registerFont(family) {
        var weight = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "normal";
        var style = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : "normal";
        return this.atlasManager.registerFont({
          family,
          weight,
          style
        });
      }
    }, {
      key: "getAtlasManager",
      value: function getAtlasManager() {
        return this.atlasManager;
      }
    }, {
      key: "measureLabel",
      value: function measureLabel(text, fontSize, fontKey) {
        var actualFontKey = fontKey || this.defaultFontKey;
        this.atlasManager.ensureGlyphs(text, actualFontKey);
        if (this.atlasManager.hasPendingGlyphs()) {
          this.atlasManager.flush();
        }
        var totalWidth = 0;
        var maxAscent = 0;
        var maxDescent = 0;
        var _iterator2 = _createForOfIteratorHelper(text), _step2;
        try {
          for (_iterator2.s();!(_step2 = _iterator2.n()).done; ) {
            var _char3 = _step2.value;
            var charCode = _char3.codePointAt(0);
            if (charCode === undefined)
              continue;
            var glyph = this.atlasManager.getGlyph(charCode, actualFontKey);
            if (glyph) {
              totalWidth += glyph.advance;
              maxAscent = Math.max(maxAscent, glyph.bearingY);
              maxDescent = Math.max(maxDescent, glyph.atlasHeight - glyph.bearingY);
            }
          }
        } catch (err) {
          _iterator2.e(err);
        } finally {
          _iterator2.f();
        }
        var scale = fontSize / this.atlasFontSize;
        return {
          width: totalWidth * scale,
          height: fontSize,
          textHeight: (maxAscent + maxDescent) * scale
        };
      }
    }, {
      key: "ensureGlyphsReady",
      value: function ensureGlyphsReady(texts, fontKey) {
        var actualFontKey = fontKey || this.defaultFontKey;
        var _iterator3 = _createForOfIteratorHelper(texts), _step3;
        try {
          for (_iterator3.s();!(_step3 = _iterator3.n()).done; ) {
            var text = _step3.value;
            this.atlasManager.ensureGlyphs(text, actualFontKey);
          }
        } catch (err) {
          _iterator3.e(err);
        } finally {
          _iterator3.f();
        }
        this.atlasManager.flush();
      }
    }, {
      key: "kill",
      value: function kill() {
        var gl = this.normalProgram.gl;
        if (this.atlasTexture) {
          gl.deleteTexture(this.atlasTexture);
          this.atlasTexture = null;
        }
        this.atlasManager.destroy();
        this.labelGlyphCache.clear();
        _superPropGet(NodeLabelProgram, "kill", this, 3)([]);
      }
    }]);
  }(LabelProgram);
  _defineProperty(NodeLabelProgram, "labelMargin", labelMargin);
  _defineProperty(NodeLabelProgram, "zoomToLabelSizeRatioFunction", zoomToLabelSizeRatioFunction);
  return new NodeLabelProgram(gl, pickingBuffer, renderer);
}
var FRAGMENT_SHADER$2 = `#version 300 es
precision highp float;

in float v_edgeDist;

// R32F target: only the .r channel is stored.
out vec4 fragColor;

void main() {
  fragColor = vec4(v_edgeDist, 0.0, 0.0, 0.0);
}
`;
function generateVertexShader$1(shapes, layers, shapeGlobalIds) {
  var shapeGLSL = getShapeGLSLForShapes(shapes);
  var shapeUniformDeclarations = dedupeShapeUniforms(shapes).map(function(u) {
    return "uniform ".concat(u.type, " ").concat(u.name, ";");
  }).join(`
`);
  var _generateFindEdgeDist = generateFindEdgeDistanceForShapes(shapes, shapeGlobalIds), { code: findEdgeDistanceCode, multiShape } = _generateFindEdgeDist;
  var attributeLayout = getShapeAttributeLayout(shapes, layers);
  var attributeDeclarations = Object.keys(attributeLayout.specs).map(function(name) {
    return "float v_".concat(name, ";");
  }).join(`
`);
  var _generateAttributeTex = generateAttributeTextureFetch(attributeLayout, {
    varPrefix: "nodeAttr",
    baseTexelExpr: "nodeIdx * u_layerAttributeTexelsPerNode",
    textureWidthUniform: "u_layerAttributeTextureWidth",
    textureSamplerUniform: "u_layerAttributeTexture"
  }), { fetchCode, varyingAssignments } = _generateAttributeTex;
  var shader = `#version 300 es
precision highp float;

uniform float u_cameraAngle;
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform float u_frameTextureWidth;
uniform float u_frameTextureHeight;
uniform sampler2D u_layerAttributeTexture;
uniform int u_layerAttributeTextureWidth;
uniform int u_layerAttributeTexelsPerNode;
`.concat(shapeUniformDeclarations, `

in float a_nodeIndex;     // node-data texture index (also the target frame texel)
in float a_positionMode;  // 0=right 1=left 2=above 3=below 4=over
in float a_labelAngle;    // intrinsic label angle (radians)

out float v_edgeDist;

// Shape attributes (plain globals: this pass is vertex-only)
`).concat(attributeDeclarations, `

`).concat(GLSL_READ_NODE_DATA, `
`).concat(GLSL_READ_NODE_FLAGS, `
`).concat(shapeGLSL, `
`).concat(findEdgeDistanceCode, `
`).concat(GLSL_GET_LABEL_DIRECTION, `

void main() {
  int nodeIdx = int(a_nodeIndex);
`).concat(fetchCode, `
`).concat(varyingAssignments, `
  `).concat(multiShape ? `// Multi-shape: the shape id lives in the node-data texture's .w channel:
  g_shapeId = int(readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx).w);` : "// Single-shape mode, shape id not needed", `

  // Per-node rotation alignment (0 = viewport, 1 = graph).
  vec4 nodeFlags = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  float nodeRotation = nodeFlags.r;
  float labelRotation = nodeFlags.g;

  // Effective angle: intrinsic (style-given) plus the camera angle when the label
  // is graph-aligned. The companions place the box at this same angle.
  float effectiveAngle = a_labelAngle - labelRotation * u_cameraAngle;

  // The "over" mode (4) sits on the node center, so it has no edge distance.
  float edgeDist = 0.0;
  if (a_positionMode < 4.0) {
    vec2 screenDir = getLabelDirection(a_positionMode);
    // Rotate by the effective label angle. Inlined rather than via rotate2D()
    // because the shape SDFs (getShapeGLSLForShapes) already define that helper
    // for multi-shape programs, and redefining it would be a GLSL error.
    float ea_c = cos(effectiveAngle);
    float ea_s = sin(effectiveAngle);
    vec2 rotatedScreenDir = mat2(ea_c, -ea_s, ea_s, ea_c) * screenDir;
    // Screen (Y-down) -> SDF (Y-up).
    vec2 sdfDir = vec2(rotatedScreenDir.x, -rotatedScreenDir.y);
    // Counter-rotate into the shape's local frame for graph-aligned nodes, so the
    // boundary is queried against the shape's actual on-screen orientation.
    float nodeCa = -u_cameraAngle * nodeRotation;
    float nc = cos(nodeCa), ns = sin(nodeCa);
    sdfDir = mat2(nc, -ns, ns, nc) * sdfDir;
    edgeDist = findEdgeDistance(sdfDir, 1.0);
  }
  v_edgeDist = edgeDist;

  // Scatter to this node's texel center in the frame texture.
  float x = mod(a_nodeIndex, u_frameTextureWidth);
  float y = floor(a_nodeIndex / u_frameTextureWidth);
  vec2 ndc = (vec2(x, y) + 0.5) / vec2(u_frameTextureWidth, u_frameTextureHeight) * 2.0 - 1.0;
  gl_Position = vec4(ndc, 0.0, 1.0);
  gl_PointSize = 1.0;
}
`);
  return shader;
}
var NodeLabelFramePass = /* @__PURE__ */ function() {
  function NodeLabelFramePass(gl, options) {
    _classCallCheck(this, NodeLabelFramePass);
    _defineProperty(this, "uniformLocations", {});
    var { shapes, layers, shapeGlobalIds } = options;
    if (shapes.length === 0)
      throw new Error("NodeLabelFramePass: at least one shape must be provided");
    this.gl = gl;
    this.shapeUniforms = dedupeShapeUniforms(shapes);
    this.hasAttributeData = Object.keys(getShapeAttributeLayout(shapes, layers).offsets).length > 0;
    this.vertexShader = loadVertexShader(gl, generateVertexShader$1(shapes, layers, shapeGlobalIds));
    this.fragmentShader = loadFragmentShader(gl, FRAGMENT_SHADER$2);
    this.program = loadProgram(gl, [this.vertexShader, this.fragmentShader]);
    var uniformNames = ["u_cameraAngle", "u_nodeDataTexture", "u_nodeDataTextureWidth", "u_frameTextureWidth", "u_frameTextureHeight", "u_layerAttributeTexture", "u_layerAttributeTextureWidth", "u_layerAttributeTexelsPerNode"].concat(_toConsumableArray(this.shapeUniforms.map(function(u) {
      return u.name;
    })));
    var _iterator = _createForOfIteratorHelper(uniformNames), _step;
    try {
      for (_iterator.s();!(_step = _iterator.n()).done; ) {
        var name = _step.value;
        this.uniformLocations[name] = gl.getUniformLocation(this.program, name);
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
    var stride = NodeLabelFramePass.FLOATS_PER_POINT * 4;
    this.vao = gl.createVertexArray();
    this.buffer = gl.createBuffer();
    gl.bindVertexArray(this.vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
    var _iterator2 = _createForOfIteratorHelper([["a_nodeIndex", 0], ["a_positionMode", 4], ["a_labelAngle", 8]]), _step2;
    try {
      for (_iterator2.s();!(_step2 = _iterator2.n()).done; ) {
        var _step2$value = _slicedToArray(_step2.value, 2), _name = _step2$value[0], offset = _step2$value[1];
        var loc = gl.getAttribLocation(this.program, _name);
        if (loc >= 0) {
          gl.enableVertexAttribArray(loc);
          gl.vertexAttribPointer(loc, 1, gl.FLOAT, false, stride, offset);
        }
      }
    } catch (err) {
      _iterator2.e(err);
    } finally {
      _iterator2.f();
    }
    gl.bindVertexArray(null);
  }
  return _createClass(NodeLabelFramePass, [{
    key: "run",
    value: function run(pointData, count, frameTexture, params, attributeTexture) {
      if (count === 0)
        return;
      var gl = this.gl;
      gl.useProgram(this.program);
      gl.bindVertexArray(this.vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
      gl.bufferData(gl.ARRAY_BUFFER, pointData.subarray(0, count * NodeLabelFramePass.FLOATS_PER_POINT), gl.DYNAMIC_DRAW);
      var u = this.uniformLocations;
      gl.uniform1f(u.u_cameraAngle, params.cameraAngle);
      gl.uniform1i(u.u_nodeDataTexture, params.nodeDataTextureUnit);
      gl.uniform1i(u.u_nodeDataTextureWidth, params.nodeDataTextureWidth);
      gl.uniform1f(u.u_frameTextureWidth, frameTexture.getTextureWidth());
      gl.uniform1f(u.u_frameTextureHeight, frameTexture.getTextureHeight());
      if (this.hasAttributeData && attributeTexture) {
        attributeTexture.bind(LAYER_ATTRIBUTE_TEXTURE_UNIT);
        if (u.u_layerAttributeTexture)
          gl.uniform1i(u.u_layerAttributeTexture, LAYER_ATTRIBUTE_TEXTURE_UNIT);
        if (u.u_layerAttributeTextureWidth)
          gl.uniform1i(u.u_layerAttributeTextureWidth, attributeTexture.getTextureWidth());
        if (u.u_layerAttributeTexelsPerNode)
          gl.uniform1i(u.u_layerAttributeTexelsPerNode, attributeTexture.getTexelsPerItem());
      }
      var _iterator3 = _createForOfIteratorHelper(this.shapeUniforms), _step3;
      try {
        for (_iterator3.s();!(_step3 = _iterator3.n()).done; ) {
          var uniform = _step3.value;
          setGLSLUniform(gl, this.uniformLocations[uniform.name], uniform);
        }
      } catch (err) {
        _iterator3.e(err);
      } finally {
        _iterator3.f();
      }
      frameTexture.bindAsRenderTarget();
      gl.disable(gl.BLEND);
      gl.disable(gl.DEPTH_TEST);
      gl.drawArrays(gl.POINTS, 0, count);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.bindVertexArray(null);
    }
  }, {
    key: "kill",
    value: function kill() {
      var gl = this.gl;
      gl.deleteProgram(this.program);
      gl.deleteShader(this.vertexShader);
      gl.deleteShader(this.fragmentShader);
      gl.deleteBuffer(this.buffer);
      gl.deleteVertexArray(this.vao);
    }
  }]);
}();
_defineProperty(NodeLabelFramePass, "FLOATS_PER_POINT", 3);
function createNodeProgram(gl, pickingBuffer, renderer, options, antialias) {
  var _Class;
  var _options$label = options.label, labelOptions = _options$label === undefined ? {} : _options$label, shapes = options.shapes;
  if (shapes.length === 0) {
    throw new Error("createNodeProgram: at least one shape must be provided in 'shapes'");
  }
  var shapeNameToIndex = {};
  var shapeGlobalIds = [];
  var primaryShapeSlug;
  shapes.forEach(function(shape, index) {
    var slug = registerShapeInstance(shape);
    if (index === 0)
      primaryShapeSlug = slug;
    shapeNameToIndex[shape.name] = index;
    shapeGlobalIds[index] = getShapeId(slug);
  });
  var layers = _toConsumableArray(options.layers);
  var generated = generateShaders({
    shapes,
    layers,
    shapeGlobalIds: shapes.length > 1 ? shapeGlobalIds : undefined,
    antialias
  });
  var labelProgram = createLabelProgram(gl, null, renderer, {
    label: labelOptions
  });
  var backdropProgram = createBackdropProgram(gl, null, renderer, {
    shapes,
    layers,
    getAttributeTexture: function getAttributeTexture() {
      return nodeProgram.getAttributeTexture();
    },
    label: labelOptions,
    shapeGlobalIds: shapes.length > 1 ? shapeGlobalIds : undefined
  });
  var labelBackgroundProgram = createLabelBackgroundProgram(gl, pickingBuffer, renderer, {
    label: labelOptions
  });
  var attachmentProgram = options.labelAttachments && Object.keys(options.labelAttachments).length > 0 ? createAttachmentProgram(gl, null, renderer, {
    label: labelOptions
  }) : null;
  var framePass = new NodeLabelFramePass(gl, {
    shapes,
    layers,
    shapeGlobalIds: shapes.length > 1 ? shapeGlobalIds : undefined
  });
  var nodeAttributeSources = getNodeAttributeSources(shapes, layers);
  var layerAttributeLayout = computeAttributeLayout(nodeAttributeSources);
  var _NodeProgramClass = (_Class = /* @__PURE__ */ function(_Program) {
    function NodeProgramClass(gl, pickingBuffer, renderer) {
      var _this;
      _classCallCheck(this, NodeProgramClass);
      _this = _callSuper(this, NodeProgramClass, [gl, pickingBuffer, renderer]);
      _defineProperty(_this, "layerLifecycles", new Map);
      _defineProperty(_this, "layersNeedingRegeneration", new Set);
      _defineProperty(_this, "attrDescriptors", []);
      _this._pickingBuffer = pickingBuffer;
      var texture = _NodeProgramClass.layerTextures.get(gl);
      if (!texture) {
        texture = new ItemAttributeTexture(gl, layerAttributeLayout);
        _NodeProgramClass.layerTextures.set(gl, texture);
      }
      _this.layerAttributeTexture = texture;
      var refCount = _NodeProgramClass.textureRefCounts.get(gl) || 0;
      _NodeProgramClass.textureRefCounts.set(gl, refCount + 1);
      _this.packedAttributeData = new Float32Array(layerAttributeLayout.floatsPerItem);
      layers.forEach(function(layer, index) {
        if (layer.lifecycle) {
          var context = {
            gl,
            renderer: {
              refresh: function refresh() {
                return renderer.refresh();
              }
            },
            getUniformLocation: function getUniformLocation(name) {
              return gl.getUniformLocation(_this.normalProgram.program, name);
            },
            requestShaderRegeneration: function requestShaderRegeneration() {
              _this.layersNeedingRegeneration.add(index);
            },
            requestRefresh: function requestRefresh() {
              renderer.refresh();
            }
          };
          var hooks = layer.lifecycle(context);
          _this.layerLifecycles.set(index, hooks);
        }
      });
      _this.layerLifecycles.forEach(function(hooks) {
        var _hooks$init;
        (_hooks$init = hooks.init) === null || _hooks$init === undefined || _hooks$init.call(hooks);
      });
      var lifecycleMapForDescriptors = new Map;
      _this.layerLifecycles.forEach(function(hooks, layerIndex) {
        if (hooks.getAttributeData) {
          lifecycleMapForDescriptors.set(layerIndex, hooks);
        }
      });
      _this.attrDescriptors = buildAttrDescriptors(nodeAttributeSources, layerAttributeLayout, lifecycleMapForDescriptors);
      return _this;
    }
    _inherits(NodeProgramClass, _Program);
    return _createClass(NodeProgramClass, [{
      key: "getDefinition",
      value: function getDefinition() {
        var _WebGL2RenderingConte = WebGL2RenderingContext, { FLOAT, TRIANGLE_STRIP } = _WebGL2RenderingConte;
        return {
          VERTICES: 4,
          VERTEX_SHADER_SOURCE: generated.vertexShader,
          FRAGMENT_SHADER_SOURCE: generated.fragmentShader,
          METHOD: TRIANGLE_STRIP,
          UNIFORMS: generated.uniforms,
          ATTRIBUTES: generated.attributes,
          CONSTANT_ATTRIBUTES: [{
            name: "a_quadCorner",
            size: 2,
            type: FLOAT
          }],
          CONSTANT_DATA: [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]
        };
      }
    }, {
      key: "maybeRegenerateShaders",
      value: function maybeRegenerateShaders() {
        var _this2 = this;
        if (this.layersNeedingRegeneration.size === 0)
          return;
        layers = layers.map(function(layer, index) {
          if (_this2.layersNeedingRegeneration.has(index)) {
            var hooks = _this2.layerLifecycles.get(index);
            if (hooks !== null && hooks !== undefined && hooks.regenerate) {
              var newLayer = hooks.regenerate();
              return _objectSpread2(_objectSpread2({}, newLayer), {}, {
                lifecycle: layer.lifecycle
              });
            }
          }
          return layer;
        });
        this.layersNeedingRegeneration.clear();
        generated = generateShaders({
          shapes,
          layers,
          shapeGlobalIds: shapes.length > 1 ? shapeGlobalIds : undefined,
          antialias: this.renderer.getSetting("antialiasNodes")
        });
        var gl = this.normalProgram.gl;
        var _this$normalProgram = this.normalProgram, { program, buffer, vertexShader, fragmentShader } = _this$normalProgram;
        gl.deleteProgram(program);
        gl.deleteBuffer(buffer);
        gl.deleteShader(vertexShader);
        gl.deleteShader(fragmentShader);
        this.normalProgram = this.getProgramInfo("normal", gl, generated.vertexShader, generated.fragmentShader, this._pickingBuffer);
      }
    }, {
      key: "getAttributeTexture",
      value: function getAttributeTexture() {
        return this.layerAttributeTexture;
      }
    }, {
      key: "uploadLayerTexture",
      value: function uploadLayerTexture() {
        this.layerAttributeTexture.upload();
      }
    }, {
      key: "process",
      value: function process(nodeIndex, offset, data, textureIndex) {
        var i = offset * this.STRIDE;
        if (data.visibility === "hidden") {
          for (var l = i + this.STRIDE;i < l; i++) {
            this.floats[i] = 0;
          }
          this.floats[offset * this.STRIDE] = HIDDEN_ITEM_INDEX;
          return;
        }
        this.processVisibleItem(indexToColor(nodeIndex), i, data, textureIndex);
      }
    }, {
      key: "processVisibleItem",
      value: function processVisibleItem(nodeIndex, startIndex, data, textureIndex) {
        var _data$opacity;
        var floats = this.floats, ints = this.ints;
        floats[startIndex++] = textureIndex;
        ints[startIndex++] = nodeIndex;
        floats[startIndex++] = (_data$opacity = data.opacity) !== null && _data$opacity !== undefined ? _data$opacity : 1;
        if (layerAttributeLayout.floatsPerItem === 0)
          return;
        var packed = this.packedAttributeData;
        packAttributes(this.attrDescriptors, data, packed, data.color, this.layerLifecycles, 0);
        this.layerAttributeTexture.updateAllAttributesAtRow(textureIndex, packed);
      }
    }, {
      key: "setUniforms",
      value: function setUniforms(params, programInfo) {
        var _this3 = this;
        var { gl, uniformLocations } = programInfo;
        if (uniformLocations.u_matrix) {
          gl.uniformMatrix3fv(uniformLocations.u_matrix, false, params.matrix);
        }
        if (uniformLocations.u_sizeRatio) {
          gl.uniform1f(uniformLocations.u_sizeRatio, params.sizeRatio);
        }
        if (uniformLocations.u_correctionRatio) {
          gl.uniform1f(uniformLocations.u_correctionRatio, params.correctionRatio);
        }
        if (uniformLocations.u_pickingPadding) {
          gl.uniform1f(uniformLocations.u_pickingPadding, params.nodePickingPadding);
        }
        if (uniformLocations.u_cameraAngle) {
          gl.uniform1f(uniformLocations.u_cameraAngle, params.cameraAngle);
        }
        if (uniformLocations.u_nodeDataTexture) {
          gl.uniform1i(uniformLocations.u_nodeDataTexture, params.nodeDataTextureUnit);
        }
        if (uniformLocations.u_nodeDataTextureWidth) {
          gl.uniform1i(uniformLocations.u_nodeDataTextureWidth, params.nodeDataTextureWidth);
        }
        if (uniformLocations.u_layerAttributeTexture) {
          this.layerAttributeTexture.bind(LAYER_ATTRIBUTE_TEXTURE_UNIT);
          gl.uniform1i(uniformLocations.u_layerAttributeTexture, LAYER_ATTRIBUTE_TEXTURE_UNIT);
        }
        if (uniformLocations.u_layerAttributeTextureWidth) {
          gl.uniform1i(uniformLocations.u_layerAttributeTextureWidth, this.layerAttributeTexture.getTextureWidth());
        }
        if (uniformLocations.u_layerAttributeTexelsPerNode) {
          gl.uniform1i(uniformLocations.u_layerAttributeTexelsPerNode, this.layerAttributeTexture.getTexelsPerItem());
        }
        shapes.forEach(function(shape) {
          shape.uniforms.forEach(function(uniform) {
            _this3.setTypedUniform(uniform, programInfo);
          });
        });
        layers.forEach(function(layer) {
          layer.uniforms.forEach(function(uniform) {
            _this3.setTypedUniform(uniform, programInfo);
          });
        });
      }
    }, {
      key: "render",
      value: function render(params, offset, count) {
        this.maybeRegenerateShaders();
        _superPropGet(NodeProgramClass, "render", this, 3)([params, offset, count]);
      }
    }, {
      key: "renderProgram",
      value: function renderProgram(params, programInfo) {
        var { gl, program } = programInfo;
        gl.useProgram(program);
        if (programInfo === this.normalProgram) {
          this.layerLifecycles.forEach(function(hooks) {
            var _hooks$beforeRender;
            (_hooks$beforeRender = hooks.beforeRender) === null || _hooks$beforeRender === undefined || _hooks$beforeRender.call(hooks);
          });
        }
        _superPropGet(NodeProgramClass, "renderProgram", this, 3)([params, programInfo]);
      }
    }, {
      key: "kill",
      value: function kill() {
        this.layerLifecycles.forEach(function(hooks) {
          var _hooks$kill;
          (_hooks$kill = hooks.kill) === null || _hooks$kill === undefined || _hooks$kill.call(hooks);
        });
        this.layerLifecycles.clear();
        var gl = this.normalProgram.gl;
        var refCount = (_NodeProgramClass.textureRefCounts.get(gl) || 1) - 1;
        if (refCount <= 0) {
          this.layerAttributeTexture.kill();
          _NodeProgramClass.layerTextures["delete"](gl);
          _NodeProgramClass.textureRefCounts["delete"](gl);
        } else {
          _NodeProgramClass.textureRefCounts.set(gl, refCount);
        }
        _superPropGet(NodeProgramClass, "kill", this, 3)([]);
      }
    }]);
  }(Program), _defineProperty(_Class, "layerTextures", new WeakMap), _defineProperty(_Class, "textureRefCounts", new WeakMap), _Class);
  var nodeProgram = new _NodeProgramClass(gl, null, renderer);
  return {
    nodeProgram,
    labelProgram,
    backdropProgram,
    labelBackgroundProgram,
    attachmentProgram,
    framePass,
    shapeSlug: primaryShapeSlug,
    shapeNameToIndex: shapes.length > 1 ? shapeNameToIndex : undefined,
    shapeGlobalIds: shapes.length > 1 ? shapeGlobalIds : undefined
  };
}
var EDGE_ATTRIBUTE_TEXTURE_UNIT = 6;
function generateEdgeAttributeTextureFetch(layout) {
  var { offsets, specs, floatsPerItem } = layout;
  var attributeNames = Object.keys(offsets);
  if (attributeNames.length === 0 || floatsPerItem === 0) {
    return {
      uniformDeclarations: "",
      uniformNames: [],
      vertexVaryingDeclarations: "",
      fragmentVaryingDeclarations: "",
      fetchCode: "",
      varyingAssignments: ""
    };
  }
  var uniformDeclarations = `
uniform sampler2D u_edgeAttributeTexture;
uniform int u_edgeAttributeTextureWidth;
uniform int u_edgeAttributeTexelsPerEdge;`;
  var uniformNames = ["u_edgeAttributeTexture", "u_edgeAttributeTextureWidth", "u_edgeAttributeTexelsPerEdge"];
  var varyingLines = attributeNames.map(function(name) {
    var glslType = specs[name].size === 1 ? "float" : "vec".concat(specs[name].size);
    return "".concat(glslType, " v_").concat(name, ";");
  });
  var vertexVaryingDeclarations = varyingLines.map(function(line) {
    return "out ".concat(line);
  }).join(`
`);
  var fragmentVaryingDeclarations = varyingLines.map(function(line) {
    return "in ".concat(line);
  }).join(`
`);
  var _generateAttributeTex = generateAttributeTextureFetch(layout, {
    varPrefix: "attr",
    baseTexelExpr: "edgeIdx * u_edgeAttributeTexelsPerEdge",
    textureWidthUniform: "u_edgeAttributeTextureWidth",
    textureSamplerUniform: "u_edgeAttributeTexture"
  }), { fetchCode, varyingAssignments } = _generateAttributeTex;
  return {
    uniformDeclarations,
    uniformNames,
    vertexVaryingDeclarations,
    fragmentVaryingDeclarations,
    fetchCode,
    varyingAssignments
  };
}
function generateFindSourceClampT(pathName) {
  return `
float findSourceClampT_`.concat(pathName, `(vec2 source, float sourceSize, int sourceShapeId, float sourceRotateAlign, vec2 target, float margin) {
  float lo = 0.0, hi = 0.5;
  float nodeExtent = sourceSize * u_correctionRatio / u_sizeRatio * 2.0;
  float effectiveSize = 1.0 - u_correctionRatio / nodeExtent;

  // Counter-rotate the query point so viewport-aligned nodes (rotateAlign=0) are
  // clamped against their on-screen orientation; graph-aligned nodes skip it.
  float ca = u_cameraAngle * (1.0 - sourceRotateAlign);
  float rc = cos(ca), rs = sin(ca);
  mat2 rot = mat2(rc, -rs, rs, rc);

  for (int i = 0; i < 12; i++) {
    float mid = (lo + hi) * 0.5;
    vec2 pos = path_`).concat(pathName, `_position(mid, source, target);
    vec2 localPos = rot * ((pos - source) / nodeExtent);
    float sdf = querySDF(sourceShapeId, localPos, effectiveSize);
    if (sdf < 0.0) lo = mid;
    else hi = mid;
  }

  float pathLen = path_`).concat(pathName, `_length(source, target);
  float marginT = (margin * u_correctionRatio / u_sizeRatio) / pathLen;
  return (lo + hi) * 0.5 + marginT;
}
`);
}
function generateFindTargetClampT(pathName) {
  return `
float findTargetClampT_`.concat(pathName, `(vec2 source, vec2 target, float targetSize, int targetShapeId, float targetRotateAlign, float margin) {
  float lo = 0.5, hi = 1.0;
  float nodeExtent = targetSize * u_correctionRatio / u_sizeRatio * 2.0;
  float effectiveSize = 1.0 - u_correctionRatio / nodeExtent;

  // See findSourceClampT_ for the rotation rationale.
  float ca = u_cameraAngle * (1.0 - targetRotateAlign);
  float rc = cos(ca), rs = sin(ca);
  mat2 rot = mat2(rc, -rs, rs, rc);

  for (int i = 0; i < 12; i++) {
    float mid = (lo + hi) * 0.5;
    vec2 pos = path_`).concat(pathName, `_position(mid, source, target);
    vec2 localPos = rot * ((pos - target) / nodeExtent);
    float sdf = querySDF(targetShapeId, localPos, effectiveSize);
    if (sdf < 0.0) hi = mid;
    else lo = mid;
  }

  float pathLen = path_`).concat(pathName, `_length(source, target);
  float marginT = (margin * u_correctionRatio / u_sizeRatio) / pathLen;
  return (lo + hi) * 0.5 - marginT;
}
`);
}
function generateNumericalTangentNormal(pathName) {
  return `
// Auto-generated numerical tangent (from position via finite differences)
vec2 path_`.concat(pathName, `_tangent(float t, vec2 source, vec2 target) {
  float epsilon = 0.001;
  float t1 = max(0.0, t - epsilon);
  float t2 = min(1.0, t + epsilon);
  vec2 p1 = path_`).concat(pathName, `_position(t1, source, target);
  vec2 p2 = path_`).concat(pathName, `_position(t2, source, target);
  return normalize(p2 - p1);
}

// Auto-generated normal (perpendicular to tangent)
vec2 path_`).concat(pathName, `_normal(float t, vec2 source, vec2 target) {
  vec2 tangent = path_`).concat(pathName, `_tangent(t, source, target);
  return vec2(-tangent.y, tangent.x);
}
`);
}
function generateAutoLength(pathName) {
  return `
// Auto-generated path length (samples position 16 times)
float path_`.concat(pathName, `_length(vec2 source, vec2 target) {
  float len = 0.0;
  vec2 prev = path_`).concat(pathName, `_position(0.0, source, target);
  for (int i = 1; i <= 16; i++) {
    float t = float(i) / 16.0;
    vec2 curr = path_`).concat(pathName, `_position(t, source, target);
    len += length(curr - prev);
    prev = curr;
  }
  return len;
}
`);
}
function generateAutoClosestT(pathName) {
  return `
// Auto-generated closest_t (coarse sample + ternary search)
float path_`.concat(pathName, `_closest_t(vec2 p, vec2 source, vec2 target) {
  // Coarse search: find best among 10 samples
  float bestT = 0.0;
  float bestDist = 1e10;
  for (int i = 0; i <= 10; i++) {
    float t = float(i) / 10.0;
    vec2 pos = path_`).concat(pathName, `_position(t, source, target);
    float d = length(p - pos);
    if (d < bestDist) {
      bestDist = d;
      bestT = t;
    }
  }

  // Refine with ternary search
  float lo = max(0.0, bestT - 0.1);
  float hi = min(1.0, bestT + 0.1);
  for (int i = 0; i < 10; i++) {
    float mid1 = lo + (hi - lo) / 3.0;
    float mid2 = hi - (hi - lo) / 3.0;
    float d1 = length(p - path_`).concat(pathName, `_position(mid1, source, target));
    float d2 = length(p - path_`).concat(pathName, `_position(mid2, source, target));
    if (d1 < d2) {
      hi = mid2;
    } else {
      lo = mid1;
    }
  }
  return (lo + hi) * 0.5;
}
`);
}
function generateAutoDistance(pathName) {
  return `
// Auto-generated signed distance (via closest_t + normal)
float path_`.concat(pathName, `_distance(vec2 p, vec2 source, vec2 target) {
  float closestT = path_`).concat(pathName, `_closest_t(p, source, target);
  vec2 closest = path_`).concat(pathName, `_position(closestT, source, target);
  vec2 diff = p - closest;
  float dist = length(diff);
  if (dist < 0.0001) return 0.0;

  // Get normal at closest point
  vec2 normal = path_`).concat(pathName, `_normal(closestT, source, target);
  return dist * sign(dot(diff, normal));
}
`);
}
function generateAutoTAtDistance(pathName) {
  return `
// Auto-generated t_at_distance (binary search)
float path_`.concat(pathName, `_t_at_distance(float targetDist, vec2 source, vec2 target) {
  if (targetDist <= 0.0) return 0.0;

  float totalLen = path_`).concat(pathName, `_length(source, target);
  if (targetDist >= totalLen) return 1.0;

  // Binary search for t
  float lo = 0.0, hi = 1.0;
  for (int i = 0; i < 12; i++) {
    float mid = (lo + hi) * 0.5;

    // Compute arc length from 0 to mid
    float arcLen = 0.0;
    vec2 prev = path_`).concat(pathName, `_position(0.0, source, target);
    for (int j = 1; j <= 8; j++) {
      float t = mid * float(j) / 8.0;
      vec2 curr = path_`).concat(pathName, `_position(t, source, target);
      arcLen += length(curr - prev);
      prev = curr;
    }

    if (arcLen < targetDist) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  return (lo + hi) * 0.5;
}
`);
}
function hasGlslFunction(glsl, functionName) {
  var pattern = new RegExp("\\b(float|vec[234]|void|int|bool)\\s+".concat(functionName, "\\s*\\("));
  return pattern.test(glsl);
}
function generatePathFallbacks(pathName, pathGlsl) {
  var fallbacks = [];
  if (!hasGlslFunction(pathGlsl, "path_".concat(pathName, "_length"))) {
    fallbacks.push(generateAutoLength(pathName));
  }
  if (!hasGlslFunction(pathGlsl, "path_".concat(pathName, "_closest_t"))) {
    fallbacks.push(generateAutoClosestT(pathName));
  }
  if (!hasGlslFunction(pathGlsl, "path_".concat(pathName, "_distance"))) {
    fallbacks.push(generateAutoDistance(pathName));
  }
  if (!hasGlslFunction(pathGlsl, "path_".concat(pathName, "_t_at_distance"))) {
    fallbacks.push(generateAutoTAtDistance(pathName));
  }
  if (fallbacks.length > 0) {
    return `
// ============================================================================
// Auto-generated fallback functions (path only provided position)
// ============================================================================
`.concat(fallbacks.join(`
`));
  }
  return "";
}
function normalizeEdgeProgramOptions(options) {
  var _options$extremities, _options$defaultHead, _options$defaultTail;
  var { paths, layers } = options;
  var extremities = (_options$extremities = options.extremities) !== null && _options$extremities !== undefined ? _options$extremities : [];
  if (paths.length === 0)
    throw new Error("At least one path is required in 'paths'");
  if (layers.length === 0)
    throw new Error("At least one layer is required in 'layers'");
  var defaultHead = (_options$defaultHead = options.defaultHead) !== null && _options$defaultHead !== undefined ? _options$defaultHead : "none";
  var defaultTail = (_options$defaultTail = options.defaultTail) !== null && _options$defaultTail !== undefined ? _options$defaultTail : "none";
  return {
    paths,
    extremities,
    layers,
    path: paths[0],
    layer: layers[0],
    defaultHead,
    defaultTail
  };
}
var _WebGL2RenderingConte = WebGL2RenderingContext;
var FLOAT = _WebGL2RenderingConte.FLOAT;
var UNSIGNED_BYTE = _WebGL2RenderingConte.UNSIGNED_BYTE;
function collectUniformsMulti(paths, extremities, layers) {
  var standardUniforms = new Set([
    "u_matrix",
    "u_sizeRatio",
    "u_correctionRatio",
    "u_zoomRatio",
    "u_pixelRatio",
    "u_cameraAngle",
    "u_minEdgeThickness",
    "u_pickingPadding",
    "u_nodeDataTexture",
    "u_nodeDataTextureWidth",
    "u_edgeDataTexture",
    "u_edgeDataTextureWidth",
    "u_edgeFrameTexture",
    "u_edgeFrameTextureWidth",
    "u_edgeAttributeTexture",
    "u_edgeAttributeTextureWidth",
    "u_edgeAttributeTexelsPerEdge"
  ]);
  var uniforms = new Set(standardUniforms);
  paths.forEach(function(p) {
    return p.uniforms.forEach(function(u) {
      return uniforms.add(u.name);
    });
  });
  extremities.forEach(function(e) {
    return e.uniforms.forEach(function(u) {
      return uniforms.add(u.name);
    });
  });
  layers.forEach(function(layer) {
    return layer.uniforms.forEach(function(u) {
      return uniforms.add(u.name);
    });
  });
  return Array.from(uniforms);
}
function generateAllPathsGLSL(paths) {
  var seen = new Set;
  var parts = [];
  var _iterator = _createForOfIteratorHelper(paths), _step;
  try {
    for (_iterator.s();!(_step = _iterator.n()).done; ) {
      var path = _step.value;
      if (!seen.has(path.name)) {
        seen.add(path.name);
        parts.push("// Path: ".concat(path.name));
        parts.push(path.glsl);
        parts.push(generateNumericalTangentNormal(path.name));
        parts.push(generatePathFallbacks(path.name, path.glsl));
      }
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return parts.join(`

`);
}
function generateAllExtremitiesGLSL(extremities) {
  var parts = [];
  var _iterator2 = _createForOfIteratorHelper(extremities), _step2;
  try {
    for (_iterator2.s();!(_step2 = _iterator2.n()).done; ) {
      var ext = _step2.value;
      parts.push("// Extremity: ".concat(ext.name));
      parts.push(ext.glsl);
    }
  } catch (err) {
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
  return parts.join(`

`);
}
var PATH_SELECTOR_CONFIGS = [{
  queryName: "queryPathPosition",
  pathFunc: "position",
  returnType: "vec2",
  params: "float t, vec2 source, vec2 target",
  args: "t, source, target"
}, {
  queryName: "queryPathTangent",
  pathFunc: "tangent",
  returnType: "vec2",
  params: "float t, vec2 source, vec2 target",
  args: "t, source, target"
}, {
  queryName: "queryPathNormal",
  pathFunc: "normal",
  returnType: "vec2",
  params: "float t, vec2 source, vec2 target",
  args: "t, source, target"
}, {
  queryName: "queryPathLength",
  pathFunc: "length",
  returnType: "float",
  params: "vec2 source, vec2 target",
  args: "source, target"
}, {
  queryName: "queryPathClosestT",
  pathFunc: "closest_t",
  returnType: "float",
  params: "vec2 p, vec2 source, vec2 target",
  args: "p, source, target"
}];
function generatePathSelector$1(paths, config) {
  var { queryName, pathFunc, returnType, params, args } = config;
  if (paths.length === 1) {
    return "".concat(returnType, " ").concat(queryName, "(int pathId, ").concat(params, `) {
  return path_`).concat(paths[0].name, "_").concat(pathFunc, "(").concat(args, `);
}`);
  }
  var cases = paths.map(function(p, i) {
    return "    case ".concat(i, ": return path_").concat(p.name, "_").concat(pathFunc, "(").concat(args, ");");
  }).join(`
`);
  return "".concat(returnType, " ").concat(queryName, "(int pathId, ").concat(params, `) {
  switch (pathId) {
`).concat(cases, `
    default: return path_`).concat(paths[0].name, "_").concat(pathFunc, "(").concat(args, `);
  }
}`);
}
function generateAllPathSelectors(paths) {
  return PATH_SELECTOR_CONFIGS.map(function(config) {
    return generatePathSelector$1(paths, config);
  }).join(`

`);
}
function generateExtremitySdfSelector(extremities) {
  if (extremities.length === 1) {
    return `float queryExtremitySDF(int extremityId, vec2 uv, float lengthRatio, float widthRatio) {
  return extremity_`.concat(extremities[0].name, `(uv, lengthRatio, widthRatio);
}`);
  }
  var cases = extremities.map(function(e, i) {
    return "    case ".concat(i, ": return extremity_").concat(e.name, "(uv, lengthRatio, widthRatio);");
  }).join(`
`);
  return `float queryExtremitySDF(int extremityId, vec2 uv, float lengthRatio, float widthRatio) {
  switch (extremityId) {
`.concat(cases, `
    default: return extremity_`).concat(extremities[0].name, `(uv, lengthRatio, widthRatio);
  }
}`);
}
function generateAllClampFunctions(paths) {
  var parts = [];
  var _iterator3 = _createForOfIteratorHelper(paths), _step3;
  try {
    for (_iterator3.s();!(_step3 = _iterator3.n()).done; ) {
      var path = _step3.value;
      parts.push(generateFindSourceClampT(path.name));
      parts.push(generateFindTargetClampT(path.name));
    }
  } catch (err) {
    _iterator3.e(err);
  } finally {
    _iterator3.f();
  }
  if (paths.length === 1) {
    parts.push(`
float queryFindSourceClampT(int pathId, vec2 source, float sourceSize, int sourceShapeId, float sourceRotateAlign, vec2 target, float margin) {
  return findSourceClampT_`.concat(paths[0].name, `(source, sourceSize, sourceShapeId, sourceRotateAlign, target, margin);
}

float queryFindTargetClampT(int pathId, vec2 source, vec2 target, float targetSize, int targetShapeId, float targetRotateAlign, float margin) {
  return findTargetClampT_`).concat(paths[0].name, `(source, target, targetSize, targetShapeId, targetRotateAlign, margin);
}`));
  } else {
    var sourceCases = paths.map(function(p, i) {
      return "    case ".concat(i, ": return findSourceClampT_").concat(p.name, "(source, sourceSize, sourceShapeId, sourceRotateAlign, target, margin);");
    }).join(`
`);
    var targetCases = paths.map(function(p, i) {
      return "    case ".concat(i, ": return findTargetClampT_").concat(p.name, "(source, target, targetSize, targetShapeId, targetRotateAlign, margin);");
    }).join(`
`);
    parts.push(`
float queryFindSourceClampT(int pathId, vec2 source, float sourceSize, int sourceShapeId, float sourceRotateAlign, vec2 target, float margin) {
  switch (pathId) {
`.concat(sourceCases, `
    default: return findSourceClampT_`).concat(paths[0].name, `(source, sourceSize, sourceShapeId, sourceRotateAlign, target, margin);
  }
}

float queryFindTargetClampT(int pathId, vec2 source, vec2 target, float targetSize, int targetShapeId, float targetRotateAlign, float margin) {
  switch (pathId) {
`).concat(targetCases, `
    default: return findTargetClampT_`).concat(paths[0].name, `(source, target, targetSize, targetShapeId, targetRotateAlign, margin);
  }
}`));
  }
  return parts.join(`

`);
}
function generateEdgeFramePassVertexShader(paths, extremities, layers, nodeShapes, nodeLayers) {
  var attributeLayout = computeAttributeLayout([].concat(_toConsumableArray(paths), _toConsumableArray(layers)));
  var textureFetch = generateEdgeAttributeTextureFetch(attributeLayout);
  var nodeAttributeLayout = getShapeAttributeLayout(nodeShapes, nodeLayers);
  var nodeAttributeNames = Object.keys(nodeAttributeLayout.offsets);
  var glslTypeOf = function glslTypeOf(name) {
    var size = nodeAttributeLayout.specs[name].size;
    return size === 1 ? "float" : "vec".concat(size);
  };
  var nodeAttributeDeclarations = nodeAttributeNames.map(function(name) {
    return "".concat(glslTypeOf(name), " v_source_").concat(name, `;
`).concat(glslTypeOf(name), " v_target_").concat(name, ";");
  }).join(`
`);
  var sourceAttributeFetch = generateAttributeTextureFetch(nodeAttributeLayout, {
    varPrefix: "srcNodeAttr",
    baseTexelExpr: "srcIdx * u_layerAttributeTexelsPerNode",
    textureWidthUniform: "u_layerAttributeTextureWidth",
    textureSamplerUniform: "u_layerAttributeTexture",
    outputPrefix: "v_source_"
  });
  var targetAttributeFetch = generateAttributeTextureFetch(nodeAttributeLayout, {
    varPrefix: "tgtNodeAttr",
    baseTexelExpr: "tgtIdx * u_layerAttributeTexelsPerNode",
    textureWidthUniform: "u_layerAttributeTextureWidth",
    textureSamplerUniform: "u_layerAttributeTexture",
    outputPrefix: "v_target_"
  });
  var dynamicAttributeGlobals = nodeAttributeNames.map(function(name) {
    return "".concat(glslTypeOf(name), " g_").concat(name, ";");
  }).join(`
`);
  var setGlobalsFromSource = nodeAttributeNames.map(function(name) {
    return "  g_".concat(name, " = v_source_").concat(name, ";");
  }).join(`
`);
  var setGlobalsFromTarget = nodeAttributeNames.map(function(name) {
    return "  g_".concat(name, " = v_target_").concat(name, ";");
  }).join(`
`);
  var seenUniforms = new Set;
  var customUniforms = [];
  var addUniform = function addUniform(u) {
    if (!seenUniforms.has(u.name)) {
      seenUniforms.add(u.name);
      customUniforms.push("uniform ".concat(u.type, " ").concat(u.name, ";"));
    }
  };
  paths.forEach(function(p) {
    return p.uniforms.forEach(addUniform);
  });
  extremities.forEach(function(e) {
    return e.uniforms.forEach(addUniform);
  });
  var extremityWidthFactors = extremities.map(function(e) {
    return numberToGLSLFloat(e.widthFactor);
  }).join(", ");
  var maxMinBodyLengthRatio = Math.max.apply(Math, _toConsumableArray(paths.map(function(p) {
    return p.minBodyLengthRatio || 0;
  })));
  var shader = `#version 300 es

// Node and edge data textures
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_edgeDataTexture;
uniform int u_edgeDataTextureWidth;

// Edge attribute texture (for path-specific attributes like curvature)
`.concat(textureFetch.uniformDeclarations, `

// Node attribute texture (for node shape attributes)
uniform sampler2D u_layerAttributeTexture;
uniform int u_layerAttributeTextureWidth;
uniform int u_layerAttributeTexelsPerNode;

// Render params needed for clamping
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
uniform float u_minEdgeThickness;

// Edge-frame texture dimensions, for scattering each point to its texel
uniform float u_frameTextureWidth;
uniform float u_frameTextureHeight;

// Custom path/extremity uniforms
`).concat(customUniforms.join(`
`), `

// Path attribute varyings — assigned so path functions can read them as globals
`).concat(textureFetch.vertexVaryingDeclarations, `

// Node size varyings — read by path functions like loop
out float v_sourceNodeSize;
out float v_targetNodeSize;

// Node shape attributes per endpoint, and the ones querySDF reads
`).concat(nodeAttributeDeclarations, `
`).concat(dynamicAttributeGlobals, `

// Scattered output written to the edge-frame texel: [tStart, tEnd, straightenFactor, pathLength]
out vec4 v_clamp;

// Extremity width factor array (needed for extremityScale computation)
const float EXTREMITY_WIDTH_FACTORS[`).concat(extremities.length, "] = float[](").concat(extremityWidthFactors, `);

// Node-data fetch helpers (geometry texel + rotation-flags texel)
`).concat(GLSL_READ_NODE_DATA, `
`).concat(GLSL_READ_NODE_FLAGS, `

// Shape SDFs for node boundary clamping
`).concat(getAllShapeGLSL(), `
`).concat(generateShapeSelectorGLSL(new Set(nodeAttributeNames)), `

// Path functions
`).concat(generateAllPathsGLSL(paths), `
`).concat(generateAllPathSelectors(paths), `
`).concat(generateAllClampFunctions(paths), `

void main() {
  // One point per edge-data row; the row index is the edge-frame texel target.
  int edgeIdx = gl_VertexID;
  int texel0Idx = edgeIdx * 2;
  int texel1Idx = edgeIdx * 2 + 1;
  ivec2 edgeTexCoord0 = ivec2(texel0Idx % u_edgeDataTextureWidth, texel0Idx / u_edgeDataTextureWidth);
  ivec2 edgeTexCoord1 = ivec2(texel1Idx % u_edgeDataTextureWidth, texel1Idx / u_edgeDataTextureWidth);
  vec4 edgeData0 = texelFetch(u_edgeDataTexture, edgeTexCoord0, 0);
  vec4 edgeData1 = texelFetch(u_edgeDataTexture, edgeTexCoord1, 0);

  int srcIdx = int(edgeData0.x);
  int tgtIdx = int(edgeData0.y);
  float a_thickness = edgeData0.z;
  float a_headLengthRatio = edgeData1.x;
  float a_tailLengthRatio = edgeData1.y;
  int pathId = int(edgeData1.z);
  int extremityPacked = int(edgeData1.w);
  int headId = extremityPacked >> 4;
  int tailId = extremityPacked & 15;

  // Fetch path/layer attributes and assign to path-function globals
`).concat(textureFetch.fetchCode, `
`).concat(textureFetch.varyingAssignments, `

  // Fetch node shape attributes for both endpoints
`).concat(sourceAttributeFetch.fetchCode, `
`).concat(sourceAttributeFetch.varyingAssignments, `
`).concat(targetAttributeFetch.fetchCode, `
`).concat(targetAttributeFetch.varyingAssignments, `

  // Fetch node geometry (texel 0) and rotation flags (texel 1).
  vec4 srcNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, srcIdx);
  vec4 tgtNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, tgtIdx);

  vec2 a_source = srcNodeData.xy;
  vec2 a_target = tgtNodeData.xy;
  float a_sourceSize = srcNodeData.z;
  float a_targetSize = tgtNodeData.z;
  float a_sourceShapeId = srcNodeData.w;
  float a_targetShapeId = tgtNodeData.w;
  // Per-node rotation alignment (0 = viewport, 1 = graph), for boundary clamping.
  float a_sourceRotateAlign = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, srcIdx).r;
  float a_targetRotateAlign = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, tgtIdx).r;

  v_sourceNodeSize = a_sourceSize;
  v_targetNodeSize = a_targetSize;

  float headLengthRatio = a_headLengthRatio;
  float tailLengthRatio = a_tailLengthRatio;
  float headWidthFactor = EXTREMITY_WIDTH_FACTORS[headId];
  float tailWidthFactor = EXTREMITY_WIDTH_FACTORS[tailId];
  float minBodyLengthRatio = `).concat(numberToGLSLFloat(maxMinBodyLengthRatio), `;

  // Thickness in WebGL units (needed to compute clamping margin and extremity lengths)
  float pixelsThickness = max(a_thickness, u_minEdgeThickness * u_sizeRatio);
  float webGLThickness = pixelsThickness * u_correctionRatio / u_sizeRatio;

  // SDF clamping: find where the edge body meets the node boundaries. Always
  // searched (ungated) so labels get a true boundary clamp; the body re-applies
  // its extremity gating in-shader.
`).concat(setGlobalsFromSource, `
  float tStart = queryFindSourceClampT(pathId, a_source, a_sourceSize, int(a_sourceShapeId), a_sourceRotateAlign, a_target, 0.0);
`).concat(setGlobalsFromTarget, `
  float tEnd = queryFindTargetClampT(pathId, a_source, a_target, a_targetSize, int(a_targetShapeId), a_targetRotateAlign, 0.0);

  // straightenFactor (frame .z) is consumed only by the body, which runs to the
  // node center when an extremity is absent. Derive the straightening math from
  // these gated clamps — not the ungated boundary ones above — so it matches the
  // geometry it drives. The ungated tStart/tEnd remain what labels read.
  float bodyTStart = tailLengthRatio > 0.0 ? tStart : 0.0;
  float bodyTEnd = headLengthRatio > 0.0 ? tEnd : 1.0;

  // Path length and zone boundaries (needed for straightening check)
  float pathLength = queryPathLength(pathId, a_source, a_target);
  float visibleLength = pathLength * (bodyTEnd - bodyTStart);

  float headLength = headLengthRatio * webGLThickness;
  float tailLength = tailLengthRatio * webGLThickness;
  float minBodyLength = minBodyLengthRatio * webGLThickness;

  float totalNeededLength = headLength + tailLength + minBodyLength;
  float extremityScale = 1.0;
  if (totalNeededLength > visibleLength && totalNeededLength > 0.0001) {
    extremityScale = visibleLength / totalNeededLength;
    headLength *= extremityScale;
    tailLength *= extremityScale;
  }

  float headLengthT = pathLength > 0.0001 ? headLength / pathLength : 0.0;
  float tailLengthT = pathLength > 0.0001 ? tailLength / pathLength : 0.0;

  float tTailEnd = bodyTStart + tailLengthT;
  float tHeadStart = bodyTEnd - headLengthT;
  if (tTailEnd > tHeadStart) {
    float mid = (bodyTStart + bodyTEnd) * 0.5;
    tTailEnd = mid;
    tHeadStart = mid;
  }

  // Straighten factor: blend toward straight line when path twists in extremity zones
  float straightenFactor = 0.0;
  {
    float maxDeviation = 0.0;
    if (tailLengthT > 0.0001) {
      vec2 tailTang = queryPathTangent(pathId, tTailEnd, a_source, a_target);
      vec2 tailChord = queryPathPosition(pathId, bodyTStart, a_source, a_target)
                     - queryPathPosition(pathId, tTailEnd, a_source, a_target);
      float tailChordLen = length(tailChord);
      if (tailChordLen > 0.0001) {
        maxDeviation = max(maxDeviation, 1.0 - dot(-tailTang, tailChord / tailChordLen));
      }
    }
    if (headLengthT > 0.0001) {
      vec2 headTang = queryPathTangent(pathId, tHeadStart, a_source, a_target);
      vec2 headChord = queryPathPosition(pathId, bodyTEnd, a_source, a_target)
                     - queryPathPosition(pathId, tHeadStart, a_source, a_target);
      float headChordLen = length(headChord);
      if (headChordLen > 0.0001) {
        maxDeviation = max(maxDeviation, 1.0 - dot(headTang, headChord / headChordLen));
      }
    }
    straightenFactor = smoothstep(0.035, 0.5, maxDeviation);
  }

  // When straightening, blend the ungated tStart/tEnd (the label-facing clamps)
  // toward straight-line clamp positions.
  if (straightenFactor > 0.001) {
    if (tailLengthRatio > 0.0) {
`).concat(setGlobalsFromSource, `
      float srcExtent = a_sourceSize * u_correctionRatio / u_sizeRatio * 2.0;
      float srcEffective = 1.0 - u_correctionRatio / srcExtent;
      float srcCa = u_cameraAngle * (1.0 - a_sourceRotateAlign);
      mat2 srcRot = mat2(cos(srcCa), -sin(srcCa), sin(srcCa), cos(srcCa));
      float lo = 0.0, hi = 0.5;
      for (int i = 0; i < 12; i++) {
        float mid = (lo + hi) * 0.5;
        vec2 pos = mix(a_source, a_target, mid);
        vec2 localPos = srcRot * ((pos - a_source) / srcExtent);
        float sdf = querySDF(int(a_sourceShapeId), localPos, srcEffective);
        if (sdf < 0.0) lo = mid; else hi = mid;
      }
      tStart = mix(tStart, (lo + hi) * 0.5, straightenFactor);
    }
    if (headLengthRatio > 0.0) {
`).concat(setGlobalsFromTarget, `
      float tgtExtent = a_targetSize * u_correctionRatio / u_sizeRatio * 2.0;
      float tgtEffective = 1.0 - u_correctionRatio / tgtExtent;
      float tgtCa = u_cameraAngle * (1.0 - a_targetRotateAlign);
      mat2 tgtRot = mat2(cos(tgtCa), -sin(tgtCa), sin(tgtCa), cos(tgtCa));
      float lo = 0.5, hi = 1.0;
      for (int i = 0; i < 12; i++) {
        float mid = (lo + hi) * 0.5;
        vec2 pos = mix(a_source, a_target, mid);
        vec2 localPos = tgtRot * ((pos - a_target) / tgtExtent);
        float sdf = querySDF(int(a_targetShapeId), localPos, tgtEffective);
        if (sdf < 0.0) hi = mid; else lo = mid;
      }
      tEnd = mix(tEnd, (lo + hi) * 0.5, straightenFactor);
    }
  }

  v_clamp = vec4(tStart, tEnd, straightenFactor, pathLength);

  // Scatter this point to its edge's texel center in the frame texture.
  float x = mod(float(edgeIdx), u_frameTextureWidth);
  float y = floor(float(edgeIdx) / u_frameTextureWidth);
  vec2 ndc = (vec2(x, y) + 0.5) / vec2(u_frameTextureWidth, u_frameTextureHeight) * 2.0 - 1.0;
  gl_Position = vec4(ndc, 0.0, 1.0);
  gl_PointSize = 1.0;
}
`);
  return shader;
}
var ZONE_TAIL = 0;
var ZONE_BODY = 1;
var ZONE_HEAD = 2;
function generateZonedConstantData(bodySegments, hasHead, hasTail) {
  var data = [];
  if (hasTail) {
    data.push([ZONE_TAIL, 0, -1], [ZONE_TAIL, 0, 1]);
    data.push([ZONE_TAIL, 1, -1], [ZONE_TAIL, 1, 1]);
  }
  for (var i = 0;i <= bodySegments; i++) {
    var t = i / bodySegments;
    data.push([ZONE_BODY, t, -1], [ZONE_BODY, t, 1]);
  }
  if (hasHead) {
    data.push([ZONE_HEAD, 0, -1], [ZONE_HEAD, 0, 1]);
    data.push([ZONE_HEAD, 1, -1], [ZONE_HEAD, 1, 1]);
  }
  return {
    data,
    attributes: [{
      name: "a_zone",
      size: 1,
      type: FLOAT
    }, {
      name: "a_zoneT",
      size: 1,
      type: FLOAT
    }, {
      name: "a_side",
      size: 1,
      type: FLOAT
    }],
    verticesPerEdge: data.length
  };
}
function generateVertexShaderMulti(paths, extremities, layers, constantAttributes) {
  var attributeLayout = computeAttributeLayout([].concat(_toConsumableArray(paths), _toConsumableArray(layers)));
  var textureFetch = generateEdgeAttributeTextureFetch(attributeLayout);
  var standardUniforms = new Set(["u_matrix", "u_sizeRatio", "u_correctionRatio", "u_zoomRatio", "u_pixelRatio", "u_cameraAngle", "u_minEdgeThickness", "u_pickingPadding", "u_nodeDataTexture"]);
  var seenUniforms = new Set;
  var customUniforms = [];
  var addUniform = function addUniform(u) {
    if (!standardUniforms.has(u.name) && !seenUniforms.has(u.name)) {
      seenUniforms.add(u.name);
      customUniforms.push("uniform ".concat(u.type, " ").concat(u.name, ";"));
    }
  };
  paths.forEach(function(p) {
    return p.uniforms.forEach(addUniform);
  });
  extremities.forEach(function(e) {
    return e.uniforms.forEach(addUniform);
  });
  layers.forEach(function(layer) {
    return layer.uniforms.forEach(addUniform);
  });
  var constantAttrDeclarations = constantAttributes.map(function(attr) {
    var glslType = attr.size === 1 ? "float" : "vec".concat(attr.size);
    return "in ".concat(glslType, " ").concat(attr.name, ";");
  }).join(`
`);
  var extremityWidthFactors = extremities.map(function(e) {
    return numberToGLSLFloat(e.widthFactor);
  }).join(", ");
  var maxMinBodyLengthRatio = Math.max.apply(Math, _toConsumableArray(paths.map(function(p) {
    return p.minBodyLengthRatio || 0;
  })));
  var needsNodeColors = layers.some(function(layer) {
    return layer.needsNodeColors;
  });
  var needsNodeSize = paths.some(function(p) {
    return p.needsNodeSize;
  });
  var glsl = `#version 300 es

// Constant attributes (per vertex)
`.concat(constantAttrDeclarations, `

// Per-edge attributes
// Edge data (source/target indices, thickness, extremity ratios, path/extremity IDs)
// is fetched from edge data texture via edge index
in float a_edgeIndex;   // Index into edge data texture
in vec4 a_color;        // Edge color
in vec4 a_id;           // Edge ID for picking
in float a_opacity;     // Edge opacity

// Standard uniforms
uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_zoomRatio;
uniform float u_pixelRatio;
uniform float u_cameraAngle;
uniform float u_minEdgeThickness;
#ifdef PICKING_MODE
uniform float u_pickingPadding;
#endif
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_edgeDataTexture;
uniform int u_edgeDataTextureWidth;
uniform sampler2D u_edgeFrameTexture;
uniform int u_edgeFrameTextureWidth;

// Edge path attribute texture uniforms
`).concat(textureFetch.uniformDeclarations, `

// Custom uniforms
`).concat(customUniforms.join(`
`), `

// Standard varyings
out vec4 v_color;
out float v_opacity;
out vec4 v_id;
out float v_thickness;       // Edge body thickness (in consistent units)
out float v_t;
out float v_tStart;
out float v_tEnd;
out float v_side;
out float v_antialiasingWidth;  // Anti-aliasing width (normalized: u_correctionRatio / thickness)
out vec2 v_source;
out vec2 v_target;
out float v_edgeLength;
`).concat(needsNodeSize ? `
out float v_sourceNodeSize;  // Source node size (mirrored in labels/generator.ts as plain float)
out float v_targetNodeSize;  // Target node size (mirrored in labels/generator.ts as plain float)` : "", `
`).concat(needsNodeColors ? `
out vec4 v_sourceColor;
out vec4 v_targetColor;` : "", `
// Zone varyings
out float v_zone;            // 0=tail, 1=body, 2=head
out float v_zoneT;           // Position within zone [0,1]
out float v_headLengthRatio; // Head length as ratio of thickness
out float v_tailLengthRatio; // Tail length as ratio of thickness
out float v_headWidthRatio;  // Head width factor
out float v_tailWidthRatio;  // Tail width factor

// Multi-path/extremity varyings
flat out int v_pathId;
flat out int v_headId;
flat out int v_tailId;

// Path/layer attribute varyings (fetched from edge attribute texture)
`).concat(textureFetch.vertexVaryingDeclarations, `

const float bias = 255.0 / 254.0;

// Width factor array for extremities (shared pool for head/tail)
const float EXTREMITY_WIDTH_FACTORS[`).concat(extremities.length, "] = float[](").concat(extremityWidthFactors, `);

// All path functions
`).concat(generateAllPathsGLSL(paths), `

// Path selector functions
`).concat(generateAllPathSelectors(paths), `

// Node-data fetch helper (geometry texel of the two-texel node stride)
`).concat(GLSL_READ_NODE_DATA, `
`).concat(needsNodeColors ? GLSL_READ_NODE_COLOR : "", `
// Per-edge clamp from the frame-pass (tStart, tEnd, straightenFactor, pathLength)
`).concat(GLSL_READ_FRAME_TEXEL, `

void main() {
  // Fetch edge data from edge texture (2 texels per edge)
  // Texel 0: sourceNodeIndex, targetNodeIndex, thickness, reserved
  // Texel 1: headLengthRatio, tailLengthRatio, pathId, (headId << 4) | tailId
  int edgeIdx = int(a_edgeIndex);

  // Hidden edges are flagged with a negative row by EdgeProgram.process(). Push
  // the whole primitive outside the clip volume: every vertex lands at the same
  // out-of-range position, so it is fully clipped and rasterizes nothing —
  // neither to the frame buffer nor to the picking buffer.
  if (edgeIdx < 0) {
    gl_Position = vec4(2.0, 0.0, 0.0, 1.0);
    v_color = vec4(0.0);
    v_id = vec4(0.0);
    return;
  }

  int texel0Idx = edgeIdx * 2;
  int texel1Idx = edgeIdx * 2 + 1;
  ivec2 edgeTexCoord0 = ivec2(texel0Idx % u_edgeDataTextureWidth, texel0Idx / u_edgeDataTextureWidth);
  ivec2 edgeTexCoord1 = ivec2(texel1Idx % u_edgeDataTextureWidth, texel1Idx / u_edgeDataTextureWidth);
  vec4 edgeData0 = texelFetch(u_edgeDataTexture, edgeTexCoord0, 0);
  vec4 edgeData1 = texelFetch(u_edgeDataTexture, edgeTexCoord1, 0);

  // Unpack edge data
  int srcIdx = int(edgeData0.x);
  int tgtIdx = int(edgeData0.y);
  float a_thickness = edgeData0.z;
  // edgeData0.w is now reserved (curvature moved to path attribute texture)
  float a_headLengthRatio = edgeData1.x;
  float a_tailLengthRatio = edgeData1.y;
  int pathId = int(edgeData1.z);
  int extremityPacked = int(edgeData1.w);
  int headId = extremityPacked >> 4;
  int tailId = extremityPacked & 15;

  // Fetch path/layer attributes from edge attribute texture
`).concat(textureFetch.fetchCode, `

  // Assign path/layer attribute varyings
`).concat(textureFetch.varyingAssignments, `

  // Fetch source and target node geometry (texel 0 of the two-texel node stride)
  vec4 srcNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, srcIdx);
  vec4 tgtNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, tgtIdx);

  vec2 a_source = srcNodeData.xy;
  vec2 a_target = tgtNodeData.xy;
`).concat(needsNodeSize ? `
  // Assign node size varyings early (path functions like loops need them during clamping)
  v_sourceNodeSize = srcNodeData.z;
  v_targetNodeSize = tgtNodeData.z;` : "", `
`).concat(needsNodeColors ? `
  v_sourceColor = readNodeColor(u_nodeDataTexture, u_nodeDataTextureWidth, srcIdx);
  v_targetColor = readNodeColor(u_nodeDataTexture, u_nodeDataTextureWidth, tgtIdx);` : "", `

  // Convert thickness to WebGL units
  float minThickness = u_minEdgeThickness;
  float pixelsThickness = max(a_thickness, minThickness * u_sizeRatio);
  float webGLThickness = pixelsThickness * u_correctionRatio / u_sizeRatio;

  // Extremity parameters from ID lookups (shared pool)
  float headLengthRatio = a_headLengthRatio;
  float tailLengthRatio = a_tailLengthRatio;
  float headWidthFactor = EXTREMITY_WIDTH_FACTORS[headId];
  float tailWidthFactor = EXTREMITY_WIDTH_FACTORS[tailId];
  float minBodyLengthRatio = `).concat(numberToGLSLFloat(maxMinBodyLengthRatio), `;

  // Per-edge values from the frame-pass texture (read by edge index).
  // tStart/tEnd are the ungated boundary clamps: re-apply the body's extremity
  // gating here (no extremity → body runs to the node center, 0/1).
  vec4 frameClamp = readFrameTexel(u_edgeFrameTexture, u_edgeFrameTextureWidth, edgeIdx);
  float tStart           = a_tailLengthRatio > 0.0 ? frameClamp.x : 0.0;
  float tEnd             = a_headLengthRatio > 0.0 ? frameClamp.y : 1.0;
  float straightenFactor = frameClamp.z;
  float pathLength       = frameClamp.w;

  // Anti-aliasing width (~1 pixel, normalized by thickness)
  float antialiasingWidth = u_correctionRatio / webGLThickness;

  float visibleLength = pathLength * (tEnd - tStart);

  // Compute extremity lengths in world units
  float headLength = headLengthRatio * webGLThickness;
  float tailLength = tailLengthRatio * webGLThickness;
  float minBodyLength = minBodyLengthRatio * webGLThickness;

  // Handle short edges: scale down extremities if needed
  float totalNeededLength = headLength + tailLength + minBodyLength;
  float extremityScale = 1.0;
  if (totalNeededLength > visibleLength && totalNeededLength > 0.0001) {
    extremityScale = visibleLength / totalNeededLength;
    headLength *= extremityScale;
    tailLength *= extremityScale;
  }

  // Convert lengths to t-values
  float headLengthT = pathLength > 0.0001 ? headLength / pathLength : 0.0;
  float tailLengthT = pathLength > 0.0001 ? tailLength / pathLength : 0.0;

  // Zone boundaries in t-space
  float tTailEnd = tStart + tailLengthT;
  float tHeadStart = tEnd - headLengthT;

  // Ensure body has non-negative length
  if (tTailEnd > tHeadStart) {
    float mid = (tStart + tEnd) * 0.5;
    tTailEnd = mid;
    tHeadStart = mid;
  }

  // Convert to webGL units for geometry expansion
  float aaWidthWebGL = antialiasingWidth * webGLThickness;

  // Extra geometry width for picking padding (0 in visual mode)
  #ifdef PICKING_MODE
    float pickingPaddingWebGL = u_pickingPadding * u_correctionRatio;
  #else
    float pickingPaddingWebGL = 0.0;
  #endif

  // Straight-line direction and normal (for blending when straightenFactor > 0)
  vec2 straightDir = length(a_target - a_source) > 0.0001
    ? normalize(a_target - a_source) : vec2(1.0, 0.0);
  vec2 straightNormal = vec2(-straightDir.y, straightDir.x);

  // Zone-based vertex processing using path selectors
  vec2 position;
  vec2 normal;
  float t;
  float zone = a_zone;
  float zoneT = a_zoneT;
  float side = a_side;

  // Scaled extremity width factors (geometry must be at least as wide as body)
  float scaledTailWidth = max(tailWidthFactor * extremityScale, 1.0);
  float scaledHeadWidth = max(headWidthFactor * extremityScale, 1.0);

  if (zone < 0.5) {
    // TAIL ZONE: rectangular quad with scaled width
    vec2 tang = queryPathTangent(pathId, tTailEnd, a_source, a_target);
    normal = vec2(-tang.y, tang.x);
    vec2 centerPos = mix(queryPathPosition(pathId, tStart, a_source, a_target),
                         queryPathPosition(pathId, tTailEnd, a_source, a_target), zoneT);
    float halfWidth = webGLThickness * scaledTailWidth * 0.5 + aaWidthWebGL + pickingPaddingWebGL;
    position = centerPos + normal * side * halfWidth;
    t = mix(tStart, tTailEnd, zoneT);

  } else if (zone < 1.5) {
    // BODY ZONE: follows path curvature with width = 1.0
    t = mix(tTailEnd, tHeadStart, zoneT);
    normal = queryPathNormal(pathId, t, a_source, a_target);
    float halfWidth = webGLThickness * 0.5 + aaWidthWebGL + pickingPaddingWebGL;
    position = queryPathPosition(pathId, t, a_source, a_target) + normal * side * halfWidth;

  } else {
    // HEAD ZONE: rectangular quad with scaled width
    vec2 tang = queryPathTangent(pathId, tHeadStart, a_source, a_target);
    normal = vec2(-tang.y, tang.x);
    vec2 centerPos = mix(queryPathPosition(pathId, tHeadStart, a_source, a_target),
                         queryPathPosition(pathId, tEnd, a_source, a_target), zoneT);
    float halfWidth = webGLThickness * scaledHeadWidth * 0.5 + aaWidthWebGL + pickingPaddingWebGL;
    position = centerPos + normal * side * halfWidth;
    t = mix(tHeadStart, tEnd, zoneT);
  }

  // Blend toward straight line based on path twist in extremity zones
  if (straightenFactor > 0.001) {
    float zoneWidth = zone < 0.5 ? webGLThickness * scaledTailWidth * 0.5 + aaWidthWebGL + pickingPaddingWebGL :
                      zone < 1.5 ? webGLThickness * 0.5 + aaWidthWebGL + pickingPaddingWebGL :
                      webGLThickness * scaledHeadWidth * 0.5 + aaWidthWebGL + pickingPaddingWebGL;
    vec2 straightPos = mix(a_source, a_target, t) + straightNormal * side * zoneWidth;
    position = mix(position, straightPos, straightenFactor);
  }

  gl_Position = vec4((u_matrix * vec3(position, 1.0)).xy, 0.0, 1.0);

  // Pass varyings to fragment shader
  v_color = a_color;
  v_color.a *= bias;
  v_opacity = a_opacity;
  v_id = a_id;
  v_thickness = webGLThickness;
  v_t = t;
  v_tStart = tStart;
  v_tEnd = tEnd;
  v_side = side;
  v_antialiasingWidth = antialiasingWidth;
  v_source = a_source;
  v_target = a_target;
  v_edgeLength = pathLength;

  // Zone varyings
  v_zone = zone;
  v_zoneT = zoneT;
  v_headLengthRatio = headLengthRatio * extremityScale;
  v_tailLengthRatio = tailLengthRatio * extremityScale;
  // Scale extremity width proportionally with length when crushed
  v_headWidthRatio = headWidthFactor * extremityScale;
  v_tailWidthRatio = tailWidthFactor * extremityScale;

  // Multi-path varyings
  v_pathId = pathId;
  v_headId = headId;
  v_tailId = tailId;
}
`);
  return glsl;
}
function generateFragmentShaderMulti(paths, extremities, layers, antialias) {
  var attributeLayout = computeAttributeLayout([].concat(_toConsumableArray(paths), _toConsumableArray(layers)));
  var textureFetch = generateEdgeAttributeTextureFetch(attributeLayout);
  var standardUniforms = new Set(["u_matrix", "u_sizeRatio", "u_correctionRatio", "u_zoomRatio", "u_pixelRatio", "u_cameraAngle", "u_minEdgeThickness", "u_pickingPadding"]);
  var seenUniforms = new Set;
  var customUniforms = [];
  var addUniform = function addUniform(u) {
    if (!standardUniforms.has(u.name) && !seenUniforms.has(u.name)) {
      seenUniforms.add(u.name);
      customUniforms.push("uniform ".concat(u.type, " ").concat(u.name, ";"));
    }
  };
  paths.forEach(function(p) {
    return p.uniforms.forEach(addUniform);
  });
  extremities.forEach(function(e) {
    return e.uniforms.forEach(addUniform);
  });
  layers.forEach(function(layer) {
    return layer.uniforms.forEach(addUniform);
  });
  var extremityBaseRatios = extremities.map(function(e) {
    var _e$baseRatio;
    return numberToGLSLFloat((_e$baseRatio = e.baseRatio) !== null && _e$baseRatio !== undefined ? _e$baseRatio : 0.5);
  }).join(", ");
  var baseRatioLookup = function baseRatioLookup(idVar) {
    var _extremities$0$baseRa, _extremities$;
    return extremities.length > 1 ? "EXTREMITY_BASE_RATIOS[".concat(idVar, "]") : numberToGLSLFloat((_extremities$0$baseRa = (_extremities$ = extremities[0]) === null || _extremities$ === undefined ? undefined : _extremities$.baseRatio) !== null && _extremities$0$baseRa !== undefined ? _extremities$0$baseRa : 0.5);
  };
  var hasAnyExtremityGeometry = extremities.some(function(e) {
    return !isAttributeSource(e.length) ? e.length > 0 : true;
  });
  var needsNodeColors = layers.some(function(layer) {
    return layer.needsNodeColors;
  });
  var needsNodeSize = paths.some(function(p) {
    return p.needsNodeSize;
  });
  var layerCalls = layers.map(function(layer, index) {
    return "  // Layer ".concat(index + 1, ": ").concat(layer.name, `
  color = blendOver(color, layer_`).concat(layer.name, "(context));");
  }).join(`

`);
  var glsl = `#version 300 es
precision highp float;

// Standard varyings
in vec4 v_color;
in float v_opacity;
in vec4 v_id;
in float v_thickness;       // Edge body thickness
in float v_t;
in float v_tStart;
in float v_tEnd;
in float v_side;
in float v_antialiasingWidth;  // Anti-aliasing width (normalized: u_correctionRatio / thickness)
in vec2 v_source;
in vec2 v_target;
in float v_edgeLength;
`.concat(needsNodeSize ? `
in float v_sourceNodeSize;   // Source node size (mirrored in labels/generator.ts as plain float)
in float v_targetNodeSize;   // Target node size (mirrored in labels/generator.ts as plain float)` : "", `
`).concat(needsNodeColors ? `
in vec4 v_sourceColor;
in vec4 v_targetColor;` : "", `
// Zone varyings
in float v_zone;            // 0=tail, 1=body, 2=head
in float v_zoneT;           // Position within zone [0,1]
in float v_headLengthRatio; // Head length as ratio of thickness (scaled for short edges)
in float v_tailLengthRatio; // Tail length as ratio of thickness (scaled for short edges)
in float v_headWidthRatio;  // Head width factor
in float v_tailWidthRatio;  // Tail width factor

// Multi-path/extremity varyings
flat in int v_pathId;
flat in int v_headId;
flat in int v_tailId;

// Path/layer attribute varyings (from vertex shader texture fetch)
`).concat(textureFetch.fragmentVaryingDeclarations, `

// Standard uniforms (needed by some path types)
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
#ifdef PICKING_MODE
uniform float u_pickingPadding;
#endif

// Custom uniforms
`).concat(customUniforms.join(`
`), `

// Fragment output (single target - picking handled via separate pass)
out vec4 fragColor;

`).concat(extremities.length > 1 ? `// Base ratio array for extremities (shared pool for head/tail)
const float EXTREMITY_BASE_RATIOS[`.concat(extremities.length, "] = float[](").concat(extremityBaseRatios, ");") : "", `

// EdgeContext struct
struct EdgeContext {
  float t;                   // Position along path [0, 1]
  float sdf;                 // Signed distance from centerline
  vec2 position;             // World position
  vec2 tangent;              // Path tangent
  vec2 normal;               // Path normal
  float thickness;           // Edge thickness
  float aaWidth;             // Anti-aliasing width
  float edgeLength;          // Total path length
  float tStart;              // Clamped start t
  float tEnd;                // Clamped end t
  float distanceFromSource;  // Arc distance from source
  float distanceToTarget;    // Arc distance to target
};

EdgeContext context;

// Alpha "over" compositing for layer blending
vec4 blendOver(vec4 bg, vec4 fg) {
  float a = fg.a;
  return vec4(mix(bg.rgb, fg.rgb, a), bg.a + a * (1.0 - bg.a));
}

// All path functions
`).concat(generateAllPathsGLSL(paths), `

// Path selector functions
`).concat(generateAllPathSelectors(paths), `

// All extremity functions
`).concat(generateAllExtremitiesGLSL(extremities), `

// Extremity SDF selector (shared pool for head/tail)
`).concat(generateExtremitySdfSelector(extremities), `

// Layer functions
`).concat(layers.map(function(layer) {
    return layer.glsl;
  }).join(`

`), `

// Helper: Compute arc length using path selector
float computeArcLengthMulti(int pathId, float t0, float t1, vec2 source, vec2 target, int samples) {
  float arcLen = 0.0;
  vec2 prev = queryPathPosition(pathId, t0, source, target);
  for (int i = 1; i <= samples; i++) {
    float t = t0 + (t1 - t0) * float(i) / float(samples);
    vec2 curr = queryPathPosition(pathId, t, source, target);
    arcLen += length(curr - prev);
    prev = curr;
  }
  return arcLen;
}

void main() {
  // Compute normalized t within visible edge (0 = start, 1 = end)
  float tNorm = (v_t - v_tStart) / max(v_tEnd - v_tStart, 0.0001);

  // Edge body half-thickness
  float halfThickness = v_thickness * 0.5;

  // Convert normalized AA width to webGL units (~1 pixel)
  float aaWidthWebGL = v_antialiasingWidth * v_thickness;

  // Distance from centerline based on v_side interpolation
  float zoneWidthFactor = v_zone < 0.5 ? v_tailWidthRatio :
                          v_zone < 1.5 ? 1.0 :
                          v_headWidthRatio;
  // In PICKING_MODE, inflate halfGeometryWidth to match the inflated vertex geometry
  #ifdef PICKING_MODE
    float halfGeometryWidth = halfThickness * zoneWidthFactor + aaWidthWebGL + u_pickingPadding * aaWidthWebGL;
  #else
    float halfGeometryWidth = halfThickness * zoneWidthFactor + aaWidthWebGL;
  #endif
  float distFromCenter = abs(v_side) * halfGeometryWidth;

  // Populate EdgeContext (for layer functions)
  context.t = tNorm;
  context.sdf = distFromCenter - halfThickness;
  context.position = queryPathPosition(v_pathId, v_t, v_source, v_target);
  context.tangent = queryPathTangent(v_pathId, v_t, v_source, v_target);
  context.normal = vec2(-context.tangent.y, context.tangent.x);
  context.thickness = v_thickness;
  context.aaWidth = aaWidthWebGL;
  context.edgeLength = v_edgeLength;
  context.tStart = v_tStart;
  context.tEnd = v_tEnd;

  // Compute arc distances
  float visibleLength = v_edgeLength * (v_tEnd - v_tStart);
  float pathT = v_t;
  float pathTNorm = tNorm;
`).concat(paths.every(function(p) {
    return p.linearParameterization;
  }) ? `  // All paths have linear parameterization: t maps directly to arc distance
  context.distanceFromSource = pathTNorm * visibleLength;
  context.distanceToTarget = (1.0 - pathTNorm) * visibleLength;` : paths.every(function(p) {
    return !p.linearParameterization;
  }) ? `  // No paths have linear parameterization: use numerical integration
  context.distanceFromSource = computeArcLengthMulti(v_pathId, v_tStart, pathT, v_source, v_target, 16);
  context.distanceToTarget = computeArcLengthMulti(v_pathId, pathT, v_tEnd, v_source, v_target, 16);` : `  // Mixed parameterization: use analytical for linear paths, numerical for others
  if (`.concat(paths.filter(function(p) {
    return p.linearParameterization;
  }).map(function(p) {
    return "v_pathId == ".concat(paths.indexOf(p));
  }).join(" || "), `) {
    context.distanceFromSource = pathTNorm * visibleLength;
    context.distanceToTarget = (1.0 - pathTNorm) * visibleLength;
  } else {
    context.distanceFromSource = computeArcLengthMulti(v_pathId, v_tStart, pathT, v_source, v_target, 16);
    context.distanceToTarget = computeArcLengthMulti(v_pathId, pathT, v_tEnd, v_source, v_target, 16);
  }`), `

  // Compute SDF based on zone using extremity selector (shared pool)
  float bodySDF = distFromCenter - halfThickness;
  float finalSDF;

`).concat(hasAnyExtremityGeometry ? `  // Base ratios, from baseRatioLookup
  float headBaseRatio = `.concat(baseRatioLookup("v_headId"), `;
  float tailBaseRatio = `).concat(baseRatioLookup("v_tailId"), `;

  if (v_zone < 0.5) {
    // TAIL ZONE: v_zoneT goes 0 (tip) to 1 (base)
    vec2 uv = vec2((1.0 - v_zoneT) * v_tailLengthRatio, v_side * v_tailWidthRatio * 0.5);
    float tailSDF = queryExtremitySDF(v_tailId, uv, v_tailLengthRatio, v_tailWidthRatio) * v_thickness;

    // Apply union only near base (v_zoneT > 1 - baseRatio)
    if (v_zoneT > 1.0 - tailBaseRatio) {
      finalSDF = min(tailSDF, bodySDF);
    } else {
      finalSDF = tailSDF;
    }
  } else if (v_zone < 1.5) {
    // BODY ZONE: distance from centerline
    finalSDF = bodySDF;
  } else {
    // HEAD ZONE: v_zoneT goes 0 (base) to 1 (tip)
    vec2 uv = vec2(v_zoneT * v_headLengthRatio, v_side * v_headWidthRatio * 0.5);
    float headSDF = queryExtremitySDF(v_headId, uv, v_headLengthRatio, v_headWidthRatio) * v_thickness;

    // Apply union only near base (v_zoneT < baseRatio)
    if (v_zoneT < headBaseRatio) {
      finalSDF = min(headSDF, bodySDF);
    } else {
      finalSDF = headSDF;
    }
  }`) : `  // No extremity draws tail/head geometry, so every vertex is body zone.
  finalSDF = bodySDF;`, `

  #ifdef PICKING_MODE
    // Picking pass: output edge ID for pixels within the picking area
    if (finalSDF > u_pickingPadding * aaWidthWebGL) discard;
    fragColor = v_id;
  #else
`).concat(antialias ? `    // Visual pass: anti-aliased edge with layers, edge opacity applied once
    float alpha = smoothstep(aaWidthWebGL, -aaWidthWebGL, finalSDF) * v_opacity;` : `    // Visual pass: hard-edged (no anti-aliasing gradient) edge with layers, edge opacity applied once
    float alpha = (finalSDF < 0.0 ? 1.0 : 0.0) * v_opacity;`, `
    if (alpha < 0.01) discard;

    // Apply layers sequentially with "over" compositing
    vec4 color = vec4(0.0);

`).concat(layerCalls, `

    // Mix with transparent to fade both color AND alpha (pre-multiplied alpha for correct blending)
    fragColor = mix(vec4(0.0), color, alpha);
  #endif
}
`);
  return glsl;
}
function getConstantDataForCombination(path, head, tail) {
  var hasHead = !isAttributeSource(head.length) ? head.length > 0 : true;
  var hasTail = !isAttributeSource(tail.length) ? tail.length > 0 : true;
  if (path.generateConstantData) {
    var custom = path.generateConstantData();
    return {
      data: custom.data,
      attributes: custom.attributes,
      verticesPerEdge: custom.verticesPerEdge
    };
  }
  return generateZonedConstantData(path.segments, hasHead, hasTail);
}
function generateEdgeShaders(options) {
  var _options$antialias;
  var _normalizeEdgeProgram = normalizeEdgeProgramOptions(options), { paths, extremities, layers } = _normalizeEdgeProgram;
  var antialias = (_options$antialias = options.antialias) !== null && _options$antialias !== undefined ? _options$antialias : true;
  var vertexCountsPerCombination = new Map;
  var constantDataPerCombination = new Map;
  var constantAttributesMap = new Map;
  var _iterator4 = _createForOfIteratorHelper(paths), _step4;
  try {
    for (_iterator4.s();!(_step4 = _iterator4.n()).done; ) {
      var p = _step4.value;
      var _iterator6 = _createForOfIteratorHelper(extremities), _step6;
      try {
        for (_iterator6.s();!(_step6 = _iterator6.n()).done; ) {
          var headExt = _step6.value;
          var _iterator7 = _createForOfIteratorHelper(extremities), _step7;
          try {
            for (_iterator7.s();!(_step7 = _iterator7.n()).done; ) {
              var tailExt = _step7.value;
              var key = "".concat(p.name, ":").concat(headExt.name, ":").concat(tailExt.name);
              var constantData = getConstantDataForCombination(p, headExt, tailExt);
              vertexCountsPerCombination.set(key, constantData.verticesPerEdge);
              constantDataPerCombination.set(key, constantData.data);
              var _iterator8 = _createForOfIteratorHelper(constantData.attributes), _step8;
              try {
                for (_iterator8.s();!(_step8 = _iterator8.n()).done; ) {
                  var attr = _step8.value;
                  if (!constantAttributesMap.has(attr.name)) {
                    constantAttributesMap.set(attr.name, attr);
                  }
                }
              } catch (err) {
                _iterator8.e(err);
              } finally {
                _iterator8.f();
              }
            }
          } catch (err) {
            _iterator7.e(err);
          } finally {
            _iterator7.f();
          }
        }
      } catch (err) {
        _iterator6.e(err);
      } finally {
        _iterator6.f();
      }
    }
  } catch (err) {
    _iterator4.e(err);
  } finally {
    _iterator4.f();
  }
  var constantAttributes = Array.from(constantAttributesMap.values());
  var attrNameToIndex = {};
  constantAttributes.forEach(function(attr, idx) {
    attrNameToIndex[attr.name] = idx;
  });
  var maxVerticesPerEdge = 0;
  var maxConstantDataKey = "";
  var _iterator5 = _createForOfIteratorHelper(vertexCountsPerCombination), _step5;
  try {
    for (_iterator5.s();!(_step5 = _iterator5.n()).done; ) {
      var _step5$value = _slicedToArray(_step5.value, 2), _key = _step5$value[0], vertexCount = _step5$value[1];
      if (vertexCount > maxVerticesPerEdge) {
        maxVerticesPerEdge = vertexCount;
        maxConstantDataKey = _key;
      }
    }
  } catch (err) {
    _iterator5.e(err);
  } finally {
    _iterator5.f();
  }
  var rawConstantData = constantDataPerCombination.get(maxConstantDataKey) || [];
  var _maxConstantDataKey$s = maxConstantDataKey.split(":"), _maxConstantDataKey$s2 = _slicedToArray(_maxConstantDataKey$s, 1), pathName = _maxConstantDataKey$s2[0];
  var path = paths.find(function(p) {
    return p.name === pathName;
  });
  var originalAttrs = [];
  if (path !== null && path !== undefined && path.generateConstantData) {
    originalAttrs = path.generateConstantData().attributes;
  } else {
    originalAttrs = [{
      name: "a_zone"
    }, {
      name: "a_zoneT"
    }, {
      name: "a_side"
    }];
  }
  var maxConstantData = rawConstantData.map(function(vertex) {
    var padded = new Array(constantAttributes.length).fill(0);
    originalAttrs.forEach(function(attr, i) {
      var targetIdx = attrNameToIndex[attr.name];
      if (targetIdx !== undefined && i < vertex.length) {
        padded[targetIdx] = vertex[i];
      }
    });
    return padded;
  });
  return {
    vertexShader: generateVertexShaderMulti(paths, extremities, layers, constantAttributes),
    fragmentShader: generateFragmentShaderMulti(paths, extremities, layers, antialias),
    uniforms: collectUniformsMulti(paths, extremities, layers),
    attributes: collectAttributesMulti(),
    verticesPerEdge: maxVerticesPerEdge,
    constantData: maxConstantData,
    constantAttributes,
    vertexCountsPerCombination,
    constantDataPerCombination
  };
}
function collectAttributesMulti(_paths, _extremities, _layers) {
  return [
    {
      name: "a_edgeIndex",
      size: 1,
      type: FLOAT
    },
    {
      name: "a_color",
      size: 4,
      type: UNSIGNED_BYTE,
      normalized: true
    },
    {
      name: "a_id",
      size: 4,
      type: UNSIGNED_BYTE,
      normalized: true
    },
    {
      name: "a_opacity",
      size: 1,
      type: FLOAT
    }
  ];
}
var FRAGMENT_SHADER$1 = `#version 300 es
precision highp float;

in vec4 v_clamp;

// RGBA32F target: stores (tStart, tEnd, straightenFactor, pathLength).
out vec4 fragColor;

void main() {
  fragColor = v_clamp;
}
`;
var EdgeFramePass = /* @__PURE__ */ function() {
  function EdgeFramePass(gl, options) {
    _classCallCheck(this, EdgeFramePass);
    _defineProperty(this, "uniformLocations", {});
    var { paths, extremities, layers, nodeShapes, nodeLayers } = options;
    this.gl = gl;
    this.hasAttributeData = computeAttributeLayout([].concat(_toConsumableArray(paths), _toConsumableArray(layers))).floatsPerItem > 0;
    this.hasNodeAttributeData = Object.keys(getShapeAttributeLayout(nodeShapes, nodeLayers).offsets).length > 0;
    this.vertexShader = loadVertexShader(gl, generateEdgeFramePassVertexShader(paths, extremities, layers, nodeShapes, nodeLayers));
    this.fragmentShader = loadFragmentShader(gl, FRAGMENT_SHADER$1);
    this.program = loadProgram(gl, [this.vertexShader, this.fragmentShader]);
    var seen = new Set;
    this.customUniforms = [];
    for (var _i = 0, _arr = [].concat(_toConsumableArray(paths), _toConsumableArray(extremities));_i < _arr.length; _i++) {
      var source = _arr[_i];
      var _iterator = _createForOfIteratorHelper(source.uniforms), _step;
      try {
        for (_iterator.s();!(_step = _iterator.n()).done; ) {
          var u = _step.value;
          if (seen.has(u.name))
            continue;
          seen.add(u.name);
          this.customUniforms.push(u);
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
    }
    var uniformNames = ["u_sizeRatio", "u_correctionRatio", "u_cameraAngle", "u_minEdgeThickness", "u_nodeDataTexture", "u_nodeDataTextureWidth", "u_edgeDataTexture", "u_edgeDataTextureWidth", "u_edgeAttributeTexture", "u_edgeAttributeTextureWidth", "u_edgeAttributeTexelsPerEdge", "u_layerAttributeTexture", "u_layerAttributeTextureWidth", "u_layerAttributeTexelsPerNode", "u_frameTextureWidth", "u_frameTextureHeight"].concat(_toConsumableArray(this.customUniforms.map(function(u) {
      return u.name;
    })));
    var _iterator2 = _createForOfIteratorHelper(uniformNames), _step2;
    try {
      for (_iterator2.s();!(_step2 = _iterator2.n()).done; ) {
        var name = _step2.value;
        this.uniformLocations[name] = gl.getUniformLocation(this.program, name);
      }
    } catch (err) {
      _iterator2.e(err);
    } finally {
      _iterator2.f();
    }
    this.vao = gl.createVertexArray();
  }
  return _createClass(EdgeFramePass, [{
    key: "run",
    value: function run(params, frameTexture, edgeCount, edgeAttributeTexture, nodeAttributeTexture) {
      if (edgeCount === 0)
        return;
      var gl = this.gl;
      var u = this.uniformLocations;
      gl.useProgram(this.program);
      gl.bindVertexArray(this.vao);
      if (u.u_sizeRatio)
        gl.uniform1f(u.u_sizeRatio, params.sizeRatio);
      if (u.u_correctionRatio)
        gl.uniform1f(u.u_correctionRatio, params.correctionRatio);
      if (u.u_cameraAngle)
        gl.uniform1f(u.u_cameraAngle, params.cameraAngle);
      if (u.u_minEdgeThickness)
        gl.uniform1f(u.u_minEdgeThickness, params.minEdgeThickness);
      if (u.u_nodeDataTexture)
        gl.uniform1i(u.u_nodeDataTexture, params.nodeDataTextureUnit);
      if (u.u_nodeDataTextureWidth)
        gl.uniform1i(u.u_nodeDataTextureWidth, params.nodeDataTextureWidth);
      if (u.u_edgeDataTexture)
        gl.uniform1i(u.u_edgeDataTexture, params.edgeDataTextureUnit);
      if (u.u_edgeDataTextureWidth)
        gl.uniform1i(u.u_edgeDataTextureWidth, params.edgeDataTextureWidth);
      if (u.u_frameTextureWidth)
        gl.uniform1f(u.u_frameTextureWidth, frameTexture.getTextureWidth());
      if (u.u_frameTextureHeight)
        gl.uniform1f(u.u_frameTextureHeight, frameTexture.getTextureHeight());
      if (this.hasAttributeData && edgeAttributeTexture) {
        edgeAttributeTexture.bind(EDGE_ATTRIBUTE_TEXTURE_UNIT);
        if (u.u_edgeAttributeTexture)
          gl.uniform1i(u.u_edgeAttributeTexture, EDGE_ATTRIBUTE_TEXTURE_UNIT);
        if (u.u_edgeAttributeTextureWidth)
          gl.uniform1i(u.u_edgeAttributeTextureWidth, edgeAttributeTexture.getTextureWidth());
        if (u.u_edgeAttributeTexelsPerEdge)
          gl.uniform1i(u.u_edgeAttributeTexelsPerEdge, edgeAttributeTexture.getTexelsPerItem());
      }
      if (this.hasNodeAttributeData && nodeAttributeTexture) {
        nodeAttributeTexture.bind(LAYER_ATTRIBUTE_TEXTURE_UNIT);
        if (u.u_layerAttributeTexture)
          gl.uniform1i(u.u_layerAttributeTexture, LAYER_ATTRIBUTE_TEXTURE_UNIT);
        if (u.u_layerAttributeTextureWidth)
          gl.uniform1i(u.u_layerAttributeTextureWidth, nodeAttributeTexture.getTextureWidth());
        if (u.u_layerAttributeTexelsPerNode)
          gl.uniform1i(u.u_layerAttributeTexelsPerNode, nodeAttributeTexture.getTexelsPerItem());
      }
      var _iterator3 = _createForOfIteratorHelper(this.customUniforms), _step3;
      try {
        for (_iterator3.s();!(_step3 = _iterator3.n()).done; ) {
          var uniform = _step3.value;
          setGLSLUniform(gl, this.uniformLocations[uniform.name], uniform);
        }
      } catch (err) {
        _iterator3.e(err);
      } finally {
        _iterator3.f();
      }
      frameTexture.bindAsRenderTarget();
      gl.disable(gl.BLEND);
      gl.disable(gl.DEPTH_TEST);
      gl.drawArrays(gl.POINTS, 0, edgeCount);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.bindVertexArray(null);
    }
  }, {
    key: "kill",
    value: function kill() {
      var gl = this.gl;
      gl.deleteProgram(this.program);
      gl.deleteShader(this.vertexShader);
      gl.deleteShader(this.fragmentShader);
      gl.deleteVertexArray(this.vao);
    }
  }]);
}();
function generatePathSelector(paths, queryName, pathFunc, returnType, params, args) {
  if (paths.length === 1) {
    return "".concat(returnType, " ").concat(queryName, "(int pathId, ").concat(params, `) {
  return path_`).concat(paths[0].name, "_").concat(pathFunc, "(").concat(args, `);
}`);
  }
  var cases = paths.map(function(p, i) {
    return "    case ".concat(i, ": return path_").concat(p.name, "_").concat(pathFunc, "(").concat(args, ");");
  }).join(`
`);
  return "".concat(returnType, " ").concat(queryName, "(int pathId, ").concat(params, `) {
  switch (pathId) {
`).concat(cases, `
    default: return path_`).concat(paths[0].name, "_").concat(pathFunc, "(").concat(args, `);
  }
}`);
}
var EDGE_LABEL_BODY_BOUNDS_GLSL = `
vec3 computeEdgeLabelBodyBounds(
  float tStart, float tEnd, float pathLength,
  float webGLThickness, float headLengthRatio, float tailLengthRatio
) {
  float visibleLength = pathLength * (tEnd - tStart);

  float headLength = headLengthRatio * webGLThickness;
  float tailLength = tailLengthRatio * webGLThickness;
  float totalNeededLength = headLength + tailLength;
  if (totalNeededLength > visibleLength && totalNeededLength > 0.0001) {
    float extremityScale = visibleLength / totalNeededLength;
    headLength *= extremityScale;
    tailLength *= extremityScale;
  }

  float bodyStartDist = tStart * pathLength + tailLength;
  float bodyEndDist = tEnd * pathLength - headLength;
  return vec3(bodyStartDist, bodyEndDist, max(bodyEndDist - bodyStartDist, 0.0));
}
`;
function generateEdgeLabelAlphaGlsl(minVisibilityThreshold, fullVisibilityThreshold) {
  var minVis = numberToGLSLFloat(minVisibilityThreshold);
  var fullVis = numberToGLSLFloat(fullVisibilityThreshold);
  return `
float computeEdgeLabelAlpha(float bodyLength, float textWidthWebGL) {
  float ratio = textWidthWebGL > 0.0001 ? min(bodyLength / textWidthWebGL, 1.0) : 1.0;
  if (ratio < `.concat(minVis, `) return 0.0;
  if (ratio < `).concat(fullVis, ") return (ratio - ").concat(minVis, ") / (").concat(fullVis, " - ").concat(minVis, `);
  return 1.0;
}
`);
}
var EDGE_LABEL_SCREEN_DIR_GLSL = `
float computeEdgeLabelScreenDir(int pathId, float t, vec2 source, vec2 target, mat3 matrix) {
  vec2 tangent = queryPathTangent(pathId, t, source, target);
  return (matrix * vec3(tangent, 0.0)).x < 0.0 ? -1.0 : 1.0;
}
`;
var EDGE_LABEL_PERP_OFFSET_GLSL = `
float computeEdgeLabelPerpOffset(
  float positionMode,
  float halfThickness, float marginWebGL, float halfTextHeight,
  float readingSign, float screenDir
) {
  float magnitude = halfThickness + marginWebGL + halfTextHeight;
  if (positionMode == 1.0) return magnitude * readingSign;
  if (positionMode == 2.0) return -magnitude * readingSign;
  if (positionMode == 3.0) return magnitude * screenDir;
  return 0.0;
}
`;
function generateEdgeLabelShaderPreamble(options) {
  var { paths, minVisibilityThreshold, fullVisibilityThreshold } = options;
  var hasAnySharpCorners = paths.some(function(p) {
    return p.hasSharpCorners;
  });
  var pathGlsl = paths.map(function(p) {
    return "// --- Path: ".concat(p.name, ` ---
`).concat(p.glsl, `

// Tangent/normal functions: analytical if provided, otherwise numerical
`).concat(p.analyticalTangentGlsl || generateNumericalTangentNormal(p.name), `

// Auto-generated fallbacks for any missing path functions
`).concat(generatePathFallbacks(p.name, p.glsl), `

// Corner skip helpers (for paths with sharp corners like step/taxi)
`).concat(p.cornerSkipGlsl || "", `
`);
  }).join(`
`);
  var sharpCornersDispatch = hasAnySharpCorners ? `// Corner function selectors (only some paths have sharp corners)
vec2 queryGetCornerTs(int pathId, vec2 source, vec2 target) {
  switch (pathId) {
`.concat(paths.map(function(p, i) {
    return p.hasSharpCorners ? "    case ".concat(i, ": return path_").concat(p.name, "_getCornerTs(source, target);") : "    case ".concat(i, ": return vec2(-1.0, -1.0); // No corners for ").concat(p.name);
  }).join(`
`), `
    default: return vec2(-1.0, -1.0);
  }
}

vec2 queryGetCornerConcavity(int pathId, vec2 source, vec2 target, float perpOffset) {
  switch (pathId) {
`).concat(paths.map(function(p, i) {
    return p.hasSharpCorners ? "    case ".concat(i, ": return path_").concat(p.name, "_getCornerConcavity(source, target, perpOffset);") : "    case ".concat(i, ": return vec2(0.0, 0.0); // No corners for ").concat(p.name);
  }).join(`
`), `
    default: return vec2(0.0, 0.0);
  }
}`) : "";
  return `
// ============================================================================
// Node data fetch (geometry texel) and per-edge clamp fetch (edge-frame texture)
// ============================================================================

`.concat(GLSL_READ_NODE_DATA, `
`).concat(GLSL_READ_FRAME_TEXEL, `

// ============================================================================
// Path Functions (one block per path)
// ============================================================================

`).concat(pathGlsl, `

// ============================================================================
// Path Query Selectors (dispatch by pathId)
// ============================================================================

`).concat(generatePathSelector(paths, "queryPathPosition", "position", "vec2", "float t, vec2 source, vec2 target", "t, source, target"), `

`).concat(generatePathSelector(paths, "queryPathTangent", "tangent", "vec2", "float t, vec2 source, vec2 target", "t, source, target"), `

`).concat(generatePathSelector(paths, "queryPathNormal", "normal", "vec2", "float t, vec2 source, vec2 target", "t, source, target"), `

`).concat(generatePathSelector(paths, "queryPathLength", "length", "float", "vec2 source, vec2 target", "source, target"), `

`).concat(generatePathSelector(paths, "queryPathTAtDistance", "t_at_distance", "float", "float dist, vec2 source, vec2 target", "dist, source, target"), `

`).concat(sharpCornersDispatch, `

// ============================================================================
// Shared helpers (body bounds, alpha ramp, screen direction, perpendicular offset)
// ============================================================================

`).concat(EDGE_LABEL_BODY_BOUNDS_GLSL, `
`).concat(generateEdgeLabelAlphaGlsl(minVisibilityThreshold, fullVisibilityThreshold), `
`).concat(EDGE_LABEL_SCREEN_DIR_GLSL, `
`).concat(EDGE_LABEL_PERP_OFFSET_GLSL, `
`);
}
var ATLAS_FONT_SIZE$1 = DEFAULT_SDF_ATLAS_OPTIONS.fontSize;
var NO_LIFECYCLES$1 = new Map;
var RIBBON_SEGMENTS = 24;
var RIBBON_VERTICES = (RIBBON_SEGMENTS + 1) * 2;
function generateVertexShader(config) {
  var { paths, fontSizeMode, headLengthRatio, tailLengthRatio, minVisibilityThreshold, fullVisibilityThreshold, keepUpright } = config;
  var isScaledMode = fontSizeMode === "scaled";
  var layer = layerPlain();
  var attributeLayout = computeAttributeLayout([].concat(_toConsumableArray(paths), [layer]));
  var textureFetch = generateEdgeAttributeTextureFetch(attributeLayout);
  var shader = `#version 300 es

// Per-instance attributes
in float a_edgeIndex;
in float a_edgeAttrIndex;
in float a_baseFontSize;
in float a_totalTextWidth;
in float a_positionMode;
in float a_margin;
in float a_padding;
in vec4 a_color;
in vec4 a_id;

// Per-vertex (constant) attribute: strip vertex index
in float a_vertexIndex;

uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_pixelRatio;
uniform float u_cameraAngle;
uniform vec2 u_resolution;
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_edgeDataTexture;
uniform int u_edgeDataTextureWidth;
uniform sampler2D u_edgeFrameTexture; // Per-edge clamp (tStart, tEnd, straightenFactor, pathLength)
uniform int u_edgeFrameTextureWidth;
`.concat(isScaledMode ? "uniform float u_zoomSizeRatio;" : "", `

`).concat(textureFetch.uniformDeclarations, `

out vec4 v_color;
out vec4 v_id;
out float v_alphaModifier;

const float ATLAS_FONT_SIZE = `).concat(numberToGLSLFloat(ATLAS_FONT_SIZE$1), `;
const float HEAD_RATIO = `).concat(numberToGLSLFloat(headLengthRatio), `;
const float TAIL_RATIO = `).concat(numberToGLSLFloat(tailLengthRatio), `;
const int RIBBON_SEGMENTS = `).concat(RIBBON_SEGMENTS, `;

// Path attribute varyings (declared as plain locals since this shader has no FS inputs for them)
`).concat(textureFetch.vertexVaryingDeclarations.replace(/out /g, ""), `

// Node size variables used by some path functions (self-loops, etc.)
float v_sourceNodeSize;
float v_targetNodeSize;

// Shared preamble: shape SDFs, path functions + selectors, clamp, helpers.
`).concat(generateEdgeLabelShaderPreamble({
    paths,
    minVisibilityThreshold,
    fullVisibilityThreshold
  }), `

void main() {
  int vIdx = int(a_vertexIndex);
  int pairIdx = vIdx / 2;
  int side = vIdx - pairIdx * 2; // 0 = left/bottom, 1 = right/top

  // --- Fetch edge data (2 texels per edge) ---
  int edgeIdx = int(a_edgeIndex);
  int texel0Idx = edgeIdx * 2;
  int texel1Idx = edgeIdx * 2 + 1;
  ivec2 e0 = ivec2(texel0Idx % u_edgeDataTextureWidth, texel0Idx / u_edgeDataTextureWidth);
  ivec2 e1 = ivec2(texel1Idx % u_edgeDataTextureWidth, texel1Idx / u_edgeDataTextureWidth);
  vec4 edgeData0 = texelFetch(u_edgeDataTexture, e0, 0);
  vec4 edgeData1 = texelFetch(u_edgeDataTexture, e1, 0);

  int srcIdx = int(edgeData0.x);
  int tgtIdx = int(edgeData0.y);
  float thickness = edgeData0.z;
  int pathId = int(edgeData1.z);

  // --- Fetch path attributes (curvature, etc.) ---
  {
    int edgeIdx = int(a_edgeAttrIndex);
`).concat(textureFetch.fetchCode, `
`).concat(textureFetch.varyingAssignments, `
  }

  // --- Fetch node data: geometry (texel 0) + rotation flags (texel 1) ---
  vec4 srcN = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, srcIdx);
  vec4 tgtN = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, tgtIdx);

  vec2 source = srcN.xy;
  vec2 target = tgtN.xy;
  float sourceSize = srcN.z;
  float targetSize = tgtN.z;
  v_sourceNodeSize = sourceSize;
  v_targetNodeSize = targetSize;

  // --- Pixel-to-graph conversion (fixed font mode) ---
  float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
  float pixelToGraph = 2.0 / (matrixScaleX * u_resolution.x);

  float webGLThickness = thickness * u_correctionRatio / u_sizeRatio;

  // --- Body bounds (shared with edge label shader) ---
  vec4 edgeClamp = readFrameTexel(u_edgeFrameTexture, u_edgeFrameTextureWidth, edgeIdx);
  vec3 bodyBounds = computeEdgeLabelBodyBounds(
    edgeClamp.x, edgeClamp.y, edgeClamp.w,
    webGLThickness, HEAD_RATIO, TAIL_RATIO
  );
  float bodyStartDist = bodyBounds.x;
  float bodyEndDist = bodyBounds.y;
  float bodyLength = bodyBounds.z;

  // --- Text dimensions ---
  float baseFontSize = a_baseFontSize;
  `).concat(isScaledMode ? `float fontScale = baseFontSize / ATLAS_FONT_SIZE * u_zoomSizeRatio;
  float textWidthWebGL = a_totalTextWidth * fontScale * u_correctionRatio / u_sizeRatio;
  float halfTextHeight = baseFontSize * 0.35 * u_zoomSizeRatio * u_correctionRatio / u_sizeRatio;
  float marginWebGL = a_margin * u_zoomSizeRatio * u_correctionRatio / u_sizeRatio;` : `float fontScale = baseFontSize / ATLAS_FONT_SIZE;
  float textWidthWebGL = a_totalTextWidth * fontScale * pixelToGraph;
  float halfTextHeight = baseFontSize * 0.35 * pixelToGraph;
  float marginWebGL = a_margin * pixelToGraph;`, `
  float paddingWebGL = a_padding * pixelToGraph;

  // --- Alpha modifier (shared with edge label shader) ---
  float alphaModifier = computeEdgeLabelAlpha(bodyLength, textWidthWebGL);
  if (alphaModifier <= 0.0 || textWidthWebGL <= 0.0) {
    gl_Position = vec4(2.0, 0.0, 0.0, 1.0);
    v_color = vec4(0.0);
    v_id = vec4(0.0);
    v_alphaModifier = 0.0;
    return;
  }

  // --- Perpendicular offset (shared with edge label shader) ---
  float bodyCenterDist = (bodyStartDist + bodyEndDist) * 0.5;
  float centerT = queryPathTAtDistance(pathId, bodyCenterDist, source, target);
  float screenDir = computeEdgeLabelScreenDir(pathId, centerT, source, target, u_matrix);
  float readingSign = `).concat(keepUpright ? "screenDir" : "1.0", `;
  float halfThickness = webGLThickness * 0.5;
  float perpOffset = computeEdgeLabelPerpOffset(
    a_positionMode, halfThickness, marginWebGL, halfTextHeight, readingSign, screenDir
  );

  // --- Ribbon span (clipped to body) ---
  float halfTextWebGL = textWidthWebGL * 0.5;
  float labelStartDist = max(bodyCenterDist - halfTextWebGL, bodyStartDist);
  float labelEndDist = min(bodyCenterDist + halfTextWebGL, bodyEndDist);

  // Sample centerline at this pair, then apply perpendicular offset.
  // The ribbon follows the centerline path (simple & robust); for curved edges
  // this closely matches the offset path the characters sit on.
  float u = float(pairIdx) / float(RIBBON_SEGMENTS);
  float arcDist = mix(labelStartDist, labelEndDist, u);
  float t = queryPathTAtDistance(pathId, arcDist, source, target);
  vec2 pos = queryPathPosition(pathId, t, source, target);
  vec2 tan = queryPathTangent(pathId, t, source, target);
  vec2 perp = vec2(-tan.y, tan.x);

  vec2 centerPos = pos + perp * perpOffset;

  float halfRibbon = halfTextHeight + paddingWebGL;
  float sideSign = side == 0 ? -1.0 : 1.0;
  vec2 ribbonPos = centerPos + perp * (sideSign * halfRibbon);

  vec3 clipPos = u_matrix * vec3(ribbonPos, 1.0);
  gl_Position = vec4(clipPos.xy, 0.0, 1.0);

  v_color = a_color;
  v_id = a_id;
  v_alphaModifier = alphaModifier;
}
`);
  return shader;
}
var FRAGMENT_SHADER = `#version 300 es
precision highp float;

in vec4 v_color;
in vec4 v_id;
in float v_alphaModifier;

out vec4 fragColor;

void main() {
#ifdef PICKING_MODE
  if (v_alphaModifier <= 0.0) discard;
  fragColor = v_id;
#else
  float alpha = v_color.a * v_alphaModifier;
  if (alpha <= 0.0) discard;
  fragColor = vec4(v_color.rgb * alpha, alpha);
#endif
}
`;
function createEdgeLabelBackgroundProgram(gl, pickingBuffer, renderer, options) {
  var shaderConfig = options.shaderConfig;
  var { paths, fontSizeMode } = shaderConfig;
  if (paths.length === 0) {
    throw new Error("createEdgeLabelBackgroundProgram: shaderConfig must declare at least one path");
  }
  var labelLayer = layerPlain();
  var attributeLayout = computeAttributeLayout([].concat(_toConsumableArray(paths), [labelLayer]));
  var attrDescriptors = buildAttrDescriptors([].concat(_toConsumableArray(paths), [labelLayer]), attributeLayout);
  var vertexShader = generateVertexShader(shaderConfig);
  var GeneratedEdgeLabelBackgroundProgram = /* @__PURE__ */ function(_Program) {
    function GeneratedEdgeLabelBackgroundProgram(gl, pickingBuffer, renderer) {
      var _this;
      _classCallCheck(this, GeneratedEdgeLabelBackgroundProgram);
      _this = _callSuper(this, GeneratedEdgeLabelBackgroundProgram, [gl, pickingBuffer, renderer]);
      _defineProperty(_this, "totalCount", 0);
      _defineProperty(_this, "bufferCapacity", 0);
      _defineProperty(_this, "edgeAttributeTexture", null);
      _this.edgeAttributeTexture = new ItemAttributeTexture(gl, attributeLayout);
      _this.packedAttributeData = new Float32Array(attributeLayout.floatsPerItem);
      return _this;
    }
    _inherits(GeneratedEdgeLabelBackgroundProgram, _Program);
    return _createClass(GeneratedEdgeLabelBackgroundProgram, [{
      key: "getDefinition",
      value: function getDefinition() {
        var _WebGL2RenderingConte = WebGL2RenderingContext, { FLOAT, UNSIGNED_BYTE, TRIANGLE_STRIP } = _WebGL2RenderingConte;
        var constantData = [];
        for (var i = 0;i < RIBBON_VERTICES; i++)
          constantData.push([i]);
        var uniforms = ["u_matrix", "u_sizeRatio", "u_correctionRatio", "u_pixelRatio", "u_cameraAngle", "u_resolution", "u_nodeDataTexture", "u_nodeDataTextureWidth", "u_edgeDataTexture", "u_edgeDataTextureWidth", "u_edgeFrameTexture", "u_edgeFrameTextureWidth"];
        if (fontSizeMode === "scaled")
          uniforms.push("u_zoomSizeRatio");
        if (attributeLayout.floatsPerItem > 0) {
          uniforms.push("u_edgeAttributeTexture", "u_edgeAttributeTextureWidth", "u_edgeAttributeTexelsPerEdge");
        }
        return {
          VERTICES: RIBBON_VERTICES,
          VERTEX_SHADER_SOURCE: vertexShader,
          FRAGMENT_SHADER_SOURCE: FRAGMENT_SHADER,
          METHOD: TRIANGLE_STRIP,
          UNIFORMS: uniforms,
          ATTRIBUTES: [{
            name: "a_edgeIndex",
            size: 1,
            type: FLOAT
          }, {
            name: "a_edgeAttrIndex",
            size: 1,
            type: FLOAT
          }, {
            name: "a_baseFontSize",
            size: 1,
            type: FLOAT
          }, {
            name: "a_totalTextWidth",
            size: 1,
            type: FLOAT
          }, {
            name: "a_positionMode",
            size: 1,
            type: FLOAT
          }, {
            name: "a_margin",
            size: 1,
            type: FLOAT
          }, {
            name: "a_padding",
            size: 1,
            type: FLOAT
          }, {
            name: "a_color",
            size: 4,
            type: UNSIGNED_BYTE,
            normalized: true
          }, {
            name: "a_id",
            size: 4,
            type: UNSIGNED_BYTE,
            normalized: true
          }],
          CONSTANT_ATTRIBUTES: [{
            name: "a_vertexIndex",
            size: 1,
            type: FLOAT
          }],
          CONSTANT_DATA: constantData
        };
      }
    }, {
      key: "processEdgeLabelBackground",
      value: function processEdgeLabelBackground(offset, labelKey, data) {
        var attrIndex = 0;
        if (this.edgeAttributeTexture && attributeLayout.floatsPerItem > 0) {
          attrIndex = this.edgeAttributeTexture.allocate(labelKey);
          var packed = this.packedAttributeData;
          packAttributes(attrDescriptors, data.edgeAttributes, packed, "", NO_LIFECYCLES$1, 0);
          this.edgeAttributeTexture.updateAllAttributes(labelKey, packed);
        }
        var floats = this.floats, ints = this.ints;
        var i = offset * this.STRIDE;
        floats[i++] = data.edgeIndex;
        floats[i++] = attrIndex;
        floats[i++] = data.baseFontSize;
        floats[i++] = data.totalTextWidth;
        floats[i++] = data.positionMode;
        floats[i++] = data.margin;
        floats[i++] = data.padding;
        floats[i++] = data.color;
        ints[i++] = data.id;
      }
    }, {
      key: "setUniforms",
      value: function setUniforms(params, _ref) {
        var { gl, uniformLocations } = _ref;
        gl.uniformMatrix3fv(uniformLocations.u_matrix, false, params.matrix);
        gl.uniform1f(uniformLocations.u_sizeRatio, params.sizeRatio);
        gl.uniform1f(uniformLocations.u_correctionRatio, params.correctionRatio);
        gl.uniform1f(uniformLocations.u_pixelRatio, params.pixelRatio);
        gl.uniform1f(uniformLocations.u_cameraAngle, params.cameraAngle);
        gl.uniform2f(uniformLocations.u_resolution, params.width, params.height);
        if (uniformLocations.u_nodeDataTexture !== undefined)
          gl.uniform1i(uniformLocations.u_nodeDataTexture, params.nodeDataTextureUnit);
        if (uniformLocations.u_nodeDataTextureWidth !== undefined)
          gl.uniform1i(uniformLocations.u_nodeDataTextureWidth, params.nodeDataTextureWidth);
        if (uniformLocations.u_edgeDataTexture !== undefined)
          gl.uniform1i(uniformLocations.u_edgeDataTexture, params.edgeDataTextureUnit);
        if (uniformLocations.u_edgeDataTextureWidth !== undefined)
          gl.uniform1i(uniformLocations.u_edgeDataTextureWidth, params.edgeDataTextureWidth);
        if (uniformLocations.u_edgeFrameTexture !== undefined)
          gl.uniform1i(uniformLocations.u_edgeFrameTexture, params.edgeFrameTextureUnit);
        if (uniformLocations.u_edgeFrameTextureWidth !== undefined)
          gl.uniform1i(uniformLocations.u_edgeFrameTextureWidth, params.edgeFrameTextureWidth);
        if (fontSizeMode === "scaled" && uniformLocations.u_zoomSizeRatio !== undefined) {
          var zoomToSizeRatioFunction = this.renderer.getSetting("zoomToSizeRatioFunction");
          gl.uniform1f(uniformLocations.u_zoomSizeRatio, 1 / zoomToSizeRatioFunction(params.zoomRatio));
        }
        if (this.edgeAttributeTexture && attributeLayout.floatsPerItem > 0 && uniformLocations.u_edgeAttributeTexture !== undefined) {
          this.edgeAttributeTexture.bind(EDGE_ATTRIBUTE_TEXTURE_UNIT);
          gl.uniform1i(uniformLocations.u_edgeAttributeTexture, EDGE_ATTRIBUTE_TEXTURE_UNIT);
          gl.uniform1i(uniformLocations.u_edgeAttributeTextureWidth, this.edgeAttributeTexture.getTextureWidth());
          gl.uniform1i(uniformLocations.u_edgeAttributeTexelsPerEdge, this.edgeAttributeTexture.getTexelsPerItem());
        }
      }
    }, {
      key: "renderProgram",
      value: function renderProgram(params, programInfo) {
        if (this.edgeAttributeTexture && attributeLayout.floatsPerItem > 0) {
          this.edgeAttributeTexture.upload();
        }
        _superPropGet(GeneratedEdgeLabelBackgroundProgram, "renderProgram", this, 3)([params, programInfo]);
      }
    }, {
      key: "kill",
      value: function kill() {
        if (this.edgeAttributeTexture) {
          this.edgeAttributeTexture.kill();
          this.edgeAttributeTexture = null;
        }
        _superPropGet(GeneratedEdgeLabelBackgroundProgram, "kill", this, 3)([]);
      }
    }, {
      key: "drawWebGL",
      value: function drawWebGL(_method, _ref2) {
        var gl = _ref2.gl;
        if (this.totalCount === 0)
          return;
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, this.VERTICES, this.totalCount);
      }
    }, {
      key: "reallocate",
      value: function reallocate(count) {
        this.totalCount = count;
        if (count > this.bufferCapacity) {
          this.bufferCapacity = Math.max(count, Math.ceil(this.bufferCapacity * 1.5) || 10);
          _superPropGet(GeneratedEdgeLabelBackgroundProgram, "reallocate", this, 3)([this.bufferCapacity]);
        }
      }
    }]);
  }(Program);
  return new GeneratedEdgeLabelBackgroundProgram(gl, pickingBuffer, renderer);
}
function resolveEdgeLabelShaderConfig(options) {
  var _options$headLengthRa, _options$tailLengthRa, _options$fontSizeMode, _options$minVisibilit, _options$fullVisibili, _options$keepUpright;
  return {
    paths: options.paths,
    headLengthRatio: (_options$headLengthRa = options.headLengthRatio) !== null && _options$headLengthRa !== undefined ? _options$headLengthRa : 0,
    tailLengthRatio: (_options$tailLengthRa = options.tailLengthRatio) !== null && _options$tailLengthRa !== undefined ? _options$tailLengthRa : 0,
    fontSizeMode: (_options$fontSizeMode = options.fontSizeMode) !== null && _options$fontSizeMode !== undefined ? _options$fontSizeMode : "fixed",
    minVisibilityThreshold: (_options$minVisibilit = options.minVisibilityThreshold) !== null && _options$minVisibilit !== undefined ? _options$minVisibilit : 0.7,
    fullVisibilityThreshold: (_options$fullVisibili = options.fullVisibilityThreshold) !== null && _options$fullVisibili !== undefined ? _options$fullVisibili : 0.8,
    keepUpright: (_options$keepUpright = options.keepUpright) !== null && _options$keepUpright !== undefined ? _options$keepUpright : true
  };
}
var ATLAS_FONT_SIZE = DEFAULT_SDF_ATLAS_OPTIONS.fontSize;
var VERTICAL_CENTER_RATIO = 17 / 64;
function generateEdgeLabelVertexShader(options) {
  var { paths, hasBorder: _options$hasBorder } = options, hasBorder = _options$hasBorder === undefined ? false : _options$hasBorder, _options$fontSizeMode = options.fontSizeMode, fontSizeMode = _options$fontSizeMode === undefined ? "fixed" : _options$fontSizeMode, _options$minVisibilit = options.minVisibilityThreshold, minVisibilityThreshold = _options$minVisibilit === undefined ? 0.5 : _options$minVisibilit, _options$fullVisibili = options.fullVisibilityThreshold, fullVisibilityThreshold = _options$fullVisibili === undefined ? 0.6 : _options$fullVisibili, _options$keepUpright = options.keepUpright, keepUpright = _options$keepUpright === undefined ? true : _options$keepUpright;
  var isScaledMode = fontSizeMode === "scaled";
  var hasAnySharpCorners = paths.some(function(p) {
    return p.hasSharpCorners;
  });
  var layer = layerPlain();
  var attributeLayout = computeAttributeLayout([].concat(_toConsumableArray(paths), [layer]));
  var textureFetch = generateEdgeAttributeTextureFetch(attributeLayout);
  var glsl = `#version 300 es

// ============================================================================
// Attributes - Per Character (Instanced)
// ============================================================================

// Edge geometry: indices for texture lookup
// Edge data (source/target node indices, thickness, head/tail ratios) is fetched from edge data texture
// Edge path attributes (curvature, etc.) are fetched from edge attribute texture
in float a_edgeIndex;       // Index into edge data texture
in float a_edgeAttrIndex;   // Index into edge attribute texture (for curvature, etc.)
in float a_baseFontSize;    // Base font size in pixels (per-label)

// Character metrics (in glyph units = atlas font size pixels)
in vec4 a_charMetrics;      // (charTextOffset, charAdvance, totalTextWidth, positionMode)
in vec4 a_charDims;         // (charSize.x, charSize.y, charOffset.x, charOffset.y)

// Atlas texture coordinates
in vec4 a_texCoords;        // (x, y, width, height) in atlas pixels

// Label parameters
in vec2 a_labelParams;      // (margin, unused)

// Appearance
in vec4 a_color;            // Character color (RGBA, normalized)
`.concat(hasBorder ? "in vec4 a_borderColor;      // Border color (RGBA, normalized)" : "", `

// ============================================================================
// Attributes - Per Vertex (Constant)
// ============================================================================

in vec2 a_quadCorner;       // Quad corner: (0,0), (1,0), (0,1), (1,1)

// ============================================================================
// Uniforms
// ============================================================================

uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_pixelRatio;
uniform float u_cameraAngle;    // Required by node shape SDFs
// u_sdfBufferPixels kept for ABI compatibility but unused in shader
uniform float u_sdfBufferPixels;
uniform vec2 u_resolution;
uniform vec2 u_atlasSize;
uniform sampler2D u_nodeDataTexture; // Shared texture with node position/size/shape data
uniform int u_nodeDataTextureWidth;  // Width of 2D node data texture for coordinate calculation
uniform sampler2D u_edgeDataTexture; // Shared texture with edge data
uniform int u_edgeDataTextureWidth;  // Width of 2D edge data texture for coordinate calculation
uniform sampler2D u_edgeFrameTexture; // Per-edge clamp (tStart, tEnd, straightenFactor, pathLength)
uniform int u_edgeFrameTextureWidth;
`).concat(isScaledMode ? "uniform float u_zoomSizeRatio;  // Zoom-based size ratio from zoomToSizeRatioFunction" : "", `

// Edge path attribute texture uniforms (for curvature and other path attributes)
`).concat(textureFetch.uniformDeclarations, `

// ============================================================================
// Varyings
// ============================================================================

out vec2 v_texCoord;
out vec4 v_color;
`).concat(hasBorder ? "out vec4 v_borderColor;" : "", `
out float v_edgeFade;  // 0 = fully visible, 1 = fully faded (outside body)
out float v_alphaModifier;  // 0-1 based on label visibility ratio
out float v_fontScale;  // Ratio of rendered font size to atlas font size
`).concat(hasBorder ? "out float v_positionMode;  // Position mode for conditional border (0=over needs border)" : "", `

// ============================================================================
// Constants
// ============================================================================

const float bias = 255.0 / 254.0;
const float FADE_WIDTH_PIXELS = 15.0;  // Width of fade gradient in pixels
const float ATLAS_FONT_SIZE = `).concat(numberToGLSLFloat(ATLAS_FONT_SIZE), `;  // Base font size used in SDF atlas
const float VERTICAL_CENTER_RATIO = `).concat(numberToGLSLFloat(VERTICAL_CENTER_RATIO), `;  // Baseline to visual center ratio

// ============================================================================
// Path Attribute Variables (set in main, used by path functions)
// ============================================================================
// Path attributes are fetched from the edge attribute texture and stored in
// variables with v_ prefix (e.g., v_curvature) for path functions to access.
`).concat(textureFetch.vertexVaryingDeclarations.replace(/out /g, ""), `

// Node size variables (set in main, used by some path functions like loops).
// These mirror the v_sourceNodeSize / v_targetNodeSize varyings in generator.ts,
// but are plain floats here since the label shader is vertex-only.
float v_sourceNodeSize;
float v_targetNodeSize;

// Shared preamble: shape SDFs, path functions + selectors, clamp, helpers.
`).concat(generateEdgeLabelShaderPreamble({
    paths,
    minVisibilityThreshold,
    fullVisibilityThreshold
  }), `

// ============================================================================
// Main
// ============================================================================

void main() {
  // -------------------------------------------------------------------------
  // Fetch edge data from edge texture (2 texels per edge)
  // -------------------------------------------------------------------------
  // Texel 0: sourceNodeIndex, targetNodeIndex, thickness, reserved
  // Texel 1: headLengthRatio, tailLengthRatio, pathId, extremityIds
  int edgeIdx = int(a_edgeIndex);
  int texel0Idx = edgeIdx * 2;
  int texel1Idx = edgeIdx * 2 + 1;
  ivec2 edgeTexCoord0 = ivec2(texel0Idx % u_edgeDataTextureWidth, texel0Idx / u_edgeDataTextureWidth);
  ivec2 edgeTexCoord1 = ivec2(texel1Idx % u_edgeDataTextureWidth, texel1Idx / u_edgeDataTextureWidth);
  vec4 edgeData0 = texelFetch(u_edgeDataTexture, edgeTexCoord0, 0);
  vec4 edgeData1 = texelFetch(u_edgeDataTexture, edgeTexCoord1, 0);

  // Unpack edge data
  int srcIdx = int(edgeData0.x);
  int tgtIdx = int(edgeData0.y);
  float thickness = edgeData0.z;
  // edgeData0.w is reserved
  float headLengthRatio = edgeData1.x;
  float tailLengthRatio = edgeData1.y;
  int pathId = int(edgeData1.z);  // Path type for multi-path support
  float baseFontSize = a_baseFontSize;

  // -------------------------------------------------------------------------
  // Fetch path attributes from edge attribute texture
  // -------------------------------------------------------------------------
  // Note: The fetch code uses 'edgeIdx' variable, so we set it to the attribute texture index
  {
    int edgeIdx = int(a_edgeAttrIndex);  // Use attribute texture index for path attributes
`).concat(textureFetch.fetchCode, `
`).concat(textureFetch.varyingAssignments, `
  }

  // -------------------------------------------------------------------------
  // Fetch node data from node texture (geometry texel + rotation-flags texel)
  // -------------------------------------------------------------------------
  vec4 srcNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, srcIdx);
  vec4 tgtNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, tgtIdx);

  vec2 source = srcNodeData.xy;
  vec2 target = tgtNodeData.xy;
  float sourceSize = srcNodeData.z;
  float targetSize = tgtNodeData.z;
  v_sourceNodeSize = sourceSize;
  v_targetNodeSize = targetSize;
  float charTextOffset = a_charMetrics.x;
  float charAdvance = a_charMetrics.y;
  float totalTextWidth = a_charMetrics.z;
  float positionMode = a_charMetrics.w;
  vec2 charSize = a_charDims.xy;
  vec2 charOffset = a_charDims.zw;
  float margin = a_labelParams.x;

  // -------------------------------------------------------------------------
  // Compute pixel-to-graph conversion (for fixed font size mode)
  // -------------------------------------------------------------------------
  // This converts screen pixels to graph units such that N pixels on screen
  // becomes N pixels regardless of zoom level.
  // matrixScaleX is how much the matrix scales graph units to clip space
  float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
  float pixelToGraph = 2.0 / (matrixScaleX * u_resolution.x);

  // -------------------------------------------------------------------------
  // Step 1: Convert thickness to WebGL units
  // -------------------------------------------------------------------------
  float webGLThickness = thickness * u_correctionRatio / u_sizeRatio;

  // -------------------------------------------------------------------------
  // Step 2: Compute body bounds (truncated at node boundaries + extremities)
  // -------------------------------------------------------------------------
  vec4 edgeClamp = readFrameTexel(u_edgeFrameTexture, u_edgeFrameTextureWidth, edgeIdx);
  vec3 bodyBounds = computeEdgeLabelBodyBounds(
    edgeClamp.x, edgeClamp.y, edgeClamp.w,
    webGLThickness, headLengthRatio, tailLengthRatio
  );
  float bodyStartDist = bodyBounds.x;
  float bodyEndDist = bodyBounds.y;
  float bodyLength = bodyBounds.z;

  // -------------------------------------------------------------------------
  // Step 3: Compute font scale and text dimensions
  // -------------------------------------------------------------------------
  // Font size modes:
  // - "fixed": Constant pixel size regardless of zoom, using pixelToGraph conversion
  // - "scaled": Scales with zoom using zoomToSizeRatioFunction
  `).concat(isScaledMode ? `// Scaled mode: font scales with zoom
  float fontScale = baseFontSize / ATLAS_FONT_SIZE * u_zoomSizeRatio;
  // Convert glyph-unit metrics to WebGL units (scales with zoom)
  float textWidthWebGL = totalTextWidth * fontScale * u_correctionRatio / u_sizeRatio;
  float charOffsetWebGL = charTextOffset * fontScale * u_correctionRatio / u_sizeRatio;
  float charAdvanceWebGL = charAdvance * fontScale * u_correctionRatio / u_sizeRatio;` : `// Fixed mode: font stays constant in screen pixels
  float fontScale = baseFontSize / ATLAS_FONT_SIZE;
  // Convert glyph-unit metrics to graph units using pixelToGraph (zoom-independent)
  float textWidthWebGL = totalTextWidth * fontScale * pixelToGraph;
  float charOffsetWebGL = charTextOffset * fontScale * pixelToGraph;
  float charAdvanceWebGL = charAdvance * fontScale * pixelToGraph;`, `

  // Font scale varying for fragment shader gamma scaling.
  // Ratio of rendered font size to atlas font size — used to tighten the
  // anti-aliasing band for large labels so they stay sharp.
  v_fontScale = fontScale;

  // -------------------------------------------------------------------------
  // Step 4: Alpha modifier from how much of the label fits in the body
  // -------------------------------------------------------------------------
  float alphaModifier = computeEdgeLabelAlpha(bodyLength, textWidthWebGL);

  // -------------------------------------------------------------------------
  // Step 5: Compute character center offset (truncation check moved to after curvature adjustment)
  // -------------------------------------------------------------------------
  // Body center in arc distance
  float bodyCenterDist = (bodyStartDist + bodyEndDist) * 0.5;

  float centerT = queryPathTAtDistance(pathId, bodyCenterDist, source, target);
  float screenDir = computeEdgeLabelScreenDir(pathId, centerT, source, target, u_matrix);

  // Reversed labels lay their characters out from target to source
  float readingSign = `).concat(keepUpright ? "screenDir" : "1.0", `;

  // Character center position relative to label center (on centerline, before curvature adjustment)
  float charCenterOffset = readingSign * (charOffsetWebGL + charAdvanceWebGL * 0.5 - textWidthWebGL * 0.5);

  // -------------------------------------------------------------------------
  // Step 6: Compute perpendicular offset based on position mode
  // -------------------------------------------------------------------------
  // Position modes: 0=over, 1=above, 2=below, 3=auto
  // Needed early for curvature-adaptive character spacing in Step 7
  float halfThickness = webGLThickness * 0.5;
  `).concat(isScaledMode ? `// Scaled mode: margin and text height scale with zoom (same factor as font)
  float marginWebGL = margin * u_zoomSizeRatio * u_correctionRatio / u_sizeRatio;
  float halfTextHeight = baseFontSize * 0.35 * u_zoomSizeRatio * u_correctionRatio / u_sizeRatio;` : `// Fixed mode: margin and text height stay constant in screen pixels
  float marginWebGL = margin * pixelToGraph;
  float halfTextHeight = baseFontSize * 0.35 * pixelToGraph;`, `
  float perpOffset = computeEdgeLabelPerpOffset(
    positionMode, halfThickness, marginWebGL, halfTextHeight, readingSign, screenDir
  );

  // -------------------------------------------------------------------------
  // Step 7: Position character on path using offset path traversal
  // -------------------------------------------------------------------------
  // For "over" mode (perpOffset = 0), use simple centerline placement
  // For above/below modes, walk along the offset path to find correct position
  float charT;

  if (perpOffset == 0.0) {
    // Simple case: place on centerline
    float charArcDist = bodyCenterDist + charCenterOffset;
    charT = queryPathTAtDistance(pathId, charArcDist, source, target);
  } else {
    // Offset path traversal: walk along the offset curve to find character position
    // This ensures even character spacing regardless of curvature

    `).concat(hasAnySharpCorners ? `// -----------------------------------------------------------------------
    // Corner skip setup for step/taxi edges with above/below labels
    // -----------------------------------------------------------------------
    // At concave corners (inner side of the bend), characters would bunch up
    // because the offset path has near-zero arc length. We detect corner
    // crossings during the offset path traversal and add skip distance.

    // Get corner t values and concavity
    vec2 cornerTs = queryGetCornerTs(pathId, source, target);
    vec2 concavity = queryGetCornerConcavity(pathId, source, target, perpOffset);

    // Skip distance in graph units, proportional to on-screen font size
    // For fixed mode: use pixelToGraph so gap stays constant regardless of zoom
    // For scaled mode: use the same conversion as text width
    `.concat(isScaledMode ? "float skipDistGraph = STEP_INNER_CORNER_SKIP_FACTOR * baseFontSize * u_zoomSizeRatio * u_correctionRatio / u_sizeRatio;" : "float skipDistGraph = STEP_INNER_CORNER_SKIP_FACTOR * baseFontSize * pixelToGraph;", `

    // Corner t values for detecting crossings during traversal
    float corner1T = cornerTs.x;
    float corner2T = cornerTs.y;
    bool corner1IsConcave = concavity.x > 0.5;
    bool corner2IsConcave = concavity.y > 0.5;`) : "", `

    // Target distance along offset path from center
    float targetOffsetDist = abs(charCenterOffset);

    // Handle center character (charCenterOffset ≈ 0) - no search needed
    if (targetOffsetDist < 0.0001) {
      charT = centerT;
    } else {
      vec2 centerPos = queryPathPosition(pathId, centerT, source, target);
      vec2 centerNormal = queryPathNormal(pathId, centerT, source, target);
      vec2 offsetCenter = centerPos + centerNormal * perpOffset;

      float searchDir = charCenterOffset > 0.0 ? 1.0 : -1.0;

      // Search bounds (t values for body start and end)
      float tBodyStart = queryPathTAtDistance(pathId, bodyStartDist, source, target);
      float tBodyEnd = queryPathTAtDistance(pathId, bodyEndDist, source, target);

      // Walk along offset path to find character position
      float accumDist = 0.0;
      vec2 prevOffsetPos = offsetCenter;
      float prevT = centerT;
      float foundT = centerT;

      // Search range depends on direction
      float tSearchEnd = searchDir > 0.0 ? tBodyEnd : tBodyStart;

      `).concat(hasAnySharpCorners ? `// Track which concave corners we've crossed to add skip distance
      bool crossedCorner1 = false;
      bool crossedCorner2 = false;
      float effectiveTargetDist = targetOffsetDist;` : "", `

      const int STEPS = 32;
      for (int i = 1; i <= STEPS; i++) {
        // Step along centerline t, from center toward target
        float stepT = centerT + searchDir * float(i) * abs(tSearchEnd - centerT) / float(STEPS);

        `).concat(hasAnySharpCorners ? `// Check for concave corner crossings and add skip distance
        // Corner 1 crossing check
        if (corner1IsConcave && !crossedCorner1) {
          bool crossingCorner1 = (searchDir > 0.0)
            ? (prevT < corner1T && stepT >= corner1T)
            : (prevT > corner1T && stepT <= corner1T);
          if (crossingCorner1) {
            crossedCorner1 = true;
            effectiveTargetDist += skipDistGraph;
          }
        }

        // Corner 2 crossing check
        if (corner2IsConcave && !crossedCorner2) {
          bool crossingCorner2 = (searchDir > 0.0)
            ? (prevT < corner2T && stepT >= corner2T)
            : (prevT > corner2T && stepT <= corner2T);
          if (crossingCorner2) {
            crossedCorner2 = true;
            effectiveTargetDist += skipDistGraph;
          }
        }` : "", `

        // Compute offset position at this t
        vec2 stepPos = queryPathPosition(pathId, stepT, source, target);
        vec2 stepNormal = queryPathNormal(pathId, stepT, source, target);
        vec2 offsetPos = stepPos + stepNormal * perpOffset;

        // Distance along offset path
        float segDist = length(offsetPos - prevOffsetPos);

        `).concat(hasAnySharpCorners ? `if (accumDist + segDist >= effectiveTargetDist) {
          // Interpolate within segment to find exact t
          float remaining = effectiveTargetDist - accumDist;
          float segT = remaining / max(segDist, 0.0001);
          foundT = mix(prevT, stepT, segT);
          break;
        }` : `if (accumDist + segDist >= targetOffsetDist) {
          // Interpolate within segment to find exact t
          float remaining = targetOffsetDist - accumDist;
          float segT = remaining / max(segDist, 0.0001);
          foundT = mix(prevT, stepT, segT);
          break;
        }`, `

        accumDist += segDist;
        prevOffsetPos = offsetPos;
        prevT = stepT;
        // Update foundT to last valid position in case loop exhausts without finding target
        foundT = stepT;
      }

      charT = foundT;
    }
  }

  // Get position and tangent at final character position
  vec2 pathPos = queryPathPosition(pathId, charT, source, target);
  vec2 tangent = queryPathTangent(pathId, charT, source, target);

  // Compute perpendicular direction (90 degrees from tangent)
  vec2 perpDir = vec2(-tangent.y, tangent.x);

  // Apply perpendicular offset to path position
  vec2 offsetPathPos = pathPos + perpDir * perpOffset;

  // -------------------------------------------------------------------------
  // Step 8: Build character quad
  // -------------------------------------------------------------------------
  // Character size in screen pixels
  vec2 charSizePixels = charSize * fontScale;

  // Character offset from origin to the atlas region's top-left corner.
  // bearingX/bearingY already include the SDF buffer.
  vec2 charOffsetPixels = charOffset * fontScale;

  // The character's local X offset from pathPos (which is at character center)
  float charLocalX = -charAdvance * 0.5 * fontScale;

  // Build quad position:
  // - Start at character origin (charLocalX on X axis, 0 on Y axis = baseline)
  // - Add bearing offset to get to atlas region corner
  // - Add quad corner * size to get vertex position
  vec2 quadPos;
  quadPos.x = charLocalX + charOffsetPixels.x + a_quadCorner.x * charSizePixels.x;
  // charOffset.y = -bearingY (negated), so -charOffsetPixels.y = bearingY * fontScale
  // (distance from baseline to atlas region top, positive = upward)
  // Quad corner (0,0) = bottom-left, (1,1) = top-right
  quadPos.y = -charOffsetPixels.y - charSizePixels.y * (1.0 - a_quadCorner.y);

  // Center vertically on the path by offsetting by half the visual text height
  // VERTICAL_CENTER_RATIO is the distance from baseline to visual center as a ratio of atlas font size
  float verticalCenterOffset = VERTICAL_CENTER_RATIO * ATLAS_FONT_SIZE * fontScale;
  quadPos.y -= verticalCenterOffset;

  // -------------------------------------------------------------------------
  // Step 9: Rotate quad to align with tangent
  // -------------------------------------------------------------------------
  // Rotation matrix from the reading direction
  // readingDir = (cos(angle), sin(angle)), so we can build rotation directly
  vec2 readingDir = tangent * readingSign;
  mat2 rotation = mat2(readingDir.x, readingDir.y, -readingDir.y, readingDir.x);

  // Convert pixel offset to WebGL units for rotation
  `).concat(isScaledMode ? "vec2 quadPosWebGL = quadPos * u_correctionRatio / u_sizeRatio; // Scaled mode" : "vec2 quadPosWebGL = quadPos * pixelToGraph; // Fixed mode: use pixelToGraph for zoom-independent size", `

  // Rotate around character center on path
  vec2 rotatedOffset = rotation * quadPosWebGL;

  // Final position in graph space (using offset path position for above/below modes)
  vec2 worldPos = offsetPathPos + rotatedOffset;

  // -------------------------------------------------------------------------
  // Step 10: Transform to clip space
  // -------------------------------------------------------------------------
  vec3 clipPos = u_matrix * vec3(worldPos, 1.0);
  gl_Position = vec4(clipPos.xy, 0.0, 1.0);

  // -------------------------------------------------------------------------
  // Step 11: Texture coordinates
  // -------------------------------------------------------------------------
  // Flip Y for texture coordinates (texture Y goes down, quad Y goes up)
  vec2 texCorner = vec2(a_quadCorner.x, 1.0 - a_quadCorner.y);
  v_texCoord = (a_texCoords.xy + texCorner * a_texCoords.zw) / u_atlasSize;

  // -------------------------------------------------------------------------
  // Step 12: Pass color, border color, and alpha modifier
  // -------------------------------------------------------------------------
  v_color = a_color;
  v_color.a *= bias;
`).concat(hasBorder ? `  v_borderColor = a_borderColor;
  v_borderColor.a *= bias;
  v_positionMode = positionMode;` : "", `
  v_alphaModifier = alphaModifier;

  // -------------------------------------------------------------------------
  // Step 13: Compute edge fade for soft truncation
  // -------------------------------------------------------------------------
  // Convert fade width from pixels to WebGL units
  `).concat(isScaledMode ? "float fadeWidthWebGL = FADE_WIDTH_PIXELS * u_correctionRatio / u_sizeRatio;" : "float fadeWidthWebGL = FADE_WIDTH_PIXELS * pixelToGraph;", `

  // Compute the arc position of THIS VERTEX (not just character center)
  // The quad extends from charCenter - advance/2 to charCenter + advance/2
  // a_quadCorner.x is 0 for left edge, 1 for right edge
  float vertexLocalOffset = readingSign * (a_quadCorner.x - 0.5) * charAdvanceWebGL;
  float vertexArcOffset = charCenterOffset + vertexLocalOffset;

  // Compute distance from body edges (positive = inside body, negative = outside)
  float halfBody = bodyLength * 0.5;
  float distFromStart = vertexArcOffset + halfBody;  // Distance from body start edge
  float distFromEnd = halfBody - vertexArcOffset;    // Distance from body end edge
  float distFromEdge = min(distFromStart, distFromEnd);

  // Compute fade: 0 = fully visible (deep inside body), 1 = fully faded (at body edge)
  // Fade goes from 0 (at 2*fadeWidth inside) to 1 (at body edge)
  // This ensures text is fully transparent before reaching extremities
  v_edgeFade = 1.0 - smoothstep(0.0, fadeWidthWebGL * 2.0, distFromEdge);
}
`);
  return glsl;
}
function generateEdgeLabelFragmentShader() {
  var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var _options$hasBorder2 = options.hasBorder, hasBorder = _options$hasBorder2 === undefined ? false : _options$hasBorder2;
  var glsl = `#version 300 es
precision highp float;

in vec2 v_texCoord;
in vec4 v_color;
`.concat(hasBorder ? "in vec4 v_borderColor;" : "", `
in float v_edgeFade;  // 0 = fully visible, 1 = fully faded
in float v_alphaModifier;  // 0-1 based on label visibility ratio
in float v_fontScale;  // Ratio of rendered font size to atlas font size
`).concat(hasBorder ? "in float v_positionMode;  // Position mode (0=over, 1=above, 2=below, 3=auto)" : "", `

uniform sampler2D u_atlas;
uniform float u_gamma;
uniform float u_sdfBuffer;
uniform float u_pixelRatio;
`).concat(hasBorder ? "uniform float u_borderWidth;  // Border width in SDF units (normalized)" : "", `

// Fragment output (single target - picking handled via separate pass)
out vec4 fragColor;

void main() {
  #ifdef PICKING_MODE
    // Edge labels are not pickable - discard all fragments in picking mode
    fragColor = vec4(0.0);
    discard;
  #else
  // SDF stores normalized distance: 0.5 = on edge, >0.5 = inside glyph
  float sdfValue = texture(u_atlas, v_texCoord).a;

  // Edge threshold accounting for SDF buffer padding
  float edge = 1.0 - u_sdfBuffer;

  // Scale gamma inversely with font scale so small labels get a wider AA band
  // (smoother) and large labels get a tighter band (sharper).
  float aaWidth = u_gamma / (u_pixelRatio * v_fontScale);

  // Apply edge fade for soft truncation at body boundaries
  // Also apply visibility-based alpha modifier for short edge labels
  float edgeAlpha = (1.0 - v_edgeFade) * v_alphaModifier;

`).concat(hasBorder ? `  // Fill alpha: fully opaque inside the glyph
  float fillAlpha = smoothstep(edge - aaWidth, edge + aaWidth, sdfValue);

  // Only apply border for "over" position mode (v_positionMode == 0.0)
  // Labels positioned above/below/auto don't overlap the edge line and don't need borders
  if (v_positionMode < 0.5) {
    // Border rendering: compute alpha for both fill and border regions
    // Border extends from (edge - borderWidth) to edge
    float borderEdge = edge - u_borderWidth;

    // Border alpha: opaque in the border region (between borderEdge and edge)
    float borderAlpha = smoothstep(borderEdge - aaWidth, borderEdge + aaWidth, sdfValue);

    // Composite: fill on top of border
    // Border is visible where borderAlpha > 0 but fillAlpha < 1
    vec3 borderColorPremult = v_borderColor.rgb * v_borderColor.a * borderAlpha * edgeAlpha;
    vec3 fillColorPremult = v_color.rgb * v_color.a * fillAlpha * edgeAlpha;

    // Blend fill over border (fill replaces border where fill is opaque)
    float finalBorderAlpha = borderAlpha * (1.0 - fillAlpha);
    vec3 finalColor = fillColorPremult + v_borderColor.rgb * v_borderColor.a * finalBorderAlpha * edgeAlpha;
    float finalAlpha = (v_color.a * fillAlpha + v_borderColor.a * finalBorderAlpha) * edgeAlpha;

    fragColor = vec4(finalColor, finalAlpha);
  } else {
    // No border for above/below/auto positions - simple text rendering
    float finalAlpha = v_color.a * fillAlpha * edgeAlpha;
    fragColor = vec4(v_color.rgb * finalAlpha, finalAlpha);
  }` : `  // Smooth transition from transparent to opaque at glyph edge
  float alpha = smoothstep(edge - aaWidth, edge + aaWidth, sdfValue);

  // Premultiplied alpha output
  float finalAlpha = v_color.a * alpha * edgeAlpha;
  fragColor = vec4(v_color.rgb * finalAlpha, finalAlpha);`, `
  #endif
}
`);
  return glsl;
}
function collectEdgeLabelUniforms(paths) {
  var hasBorder = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
  var fontSizeMode = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : "fixed";
  var uniforms = [
    "u_matrix",
    "u_sizeRatio",
    "u_correctionRatio",
    "u_pixelRatio",
    "u_cameraAngle",
    "u_sdfBufferPixels",
    "u_resolution",
    "u_atlasSize",
    "u_atlas",
    "u_gamma",
    "u_sdfBuffer",
    "u_nodeDataTexture",
    "u_nodeDataTextureWidth",
    "u_edgeDataTexture",
    "u_edgeDataTextureWidth",
    "u_edgeFrameTexture",
    "u_edgeFrameTextureWidth",
    "u_edgeAttributeTexture",
    "u_edgeAttributeTextureWidth",
    "u_edgeAttributeTexelsPerEdge"
  ];
  if (fontSizeMode === "scaled") {
    uniforms.push("u_zoomSizeRatio");
  }
  if (hasBorder) {
    uniforms.push("u_borderWidth");
  }
  var _iterator = _createForOfIteratorHelper(paths), _step;
  try {
    for (_iterator.s();!(_step = _iterator.n()).done; ) {
      var path = _step.value;
      var _iterator2 = _createForOfIteratorHelper(path.uniforms), _step2;
      try {
        for (_iterator2.s();!(_step2 = _iterator2.n()).done; ) {
          var uniform = _step2.value;
          if (!uniforms.includes(uniform.name)) {
            uniforms.push(uniform.name);
          }
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return uniforms;
}
function generateEdgeLabelShaders(options) {
  var _options$hasBorder3 = options.hasBorder, hasBorder = _options$hasBorder3 === undefined ? false : _options$hasBorder3, _options$fontSizeMode2 = options.fontSizeMode, fontSizeMode = _options$fontSizeMode2 === undefined ? "fixed" : _options$fontSizeMode2;
  return {
    vertexShader: generateEdgeLabelVertexShader(options),
    fragmentShader: generateEdgeLabelFragmentShader({
      hasBorder
    }),
    uniforms: collectEdgeLabelUniforms(options.paths, hasBorder, fontSizeMode)
  };
}
var NO_LIFECYCLES = new Map;
function positionToMode(position) {
  switch (position) {
    case "over":
      return 0;
    case "above":
      return 1;
    case "below":
      return 2;
    case "auto":
      return 3;
    default:
      return 0;
  }
}
function createEdgeLabelProgram(gl, pickingBuffer, renderer, options) {
  var { color: labelColor, margin: labelMargin, textBorder } = options;
  var labelShaderConfig = resolveEdgeLabelShaderConfig(options);
  var { paths, fontSizeMode, minVisibilityThreshold, fullVisibilityThreshold, keepUpright } = labelShaderConfig;
  var hasBorder = !!textBorder;
  var generated = generateEdgeLabelShaders({
    paths,
    hasBorder,
    fontSizeMode,
    minVisibilityThreshold,
    fullVisibilityThreshold,
    keepUpright
  });
  var GeneratedEdgeLabelProgram = /* @__PURE__ */ function(_LabelProgram) {
    function GeneratedEdgeLabelProgram(gl, pickingBuffer, renderer) {
      var _this;
      _classCallCheck(this, GeneratedEdgeLabelProgram);
      _this = _callSuper(this, GeneratedEdgeLabelProgram, [gl, pickingBuffer, renderer]);
      _defineProperty(_this, "atlasTexture", null);
      _defineProperty(_this, "atlasNeedsUpdate", false);
      _defineProperty(_this, "refreshTimeout", null);
      _defineProperty(_this, "labelGlyphCache", new Map);
      _defineProperty(_this, "edgeAttributeTexture", null);
      var layer = layerPlain();
      _this.attributeLayout = computeAttributeLayout([].concat(_toConsumableArray(paths), [layer]));
      _this.attrDescriptors = buildAttrDescriptors([].concat(_toConsumableArray(paths), [layer]), _this.attributeLayout);
      _this.edgeAttributeTexture = new ItemAttributeTexture(gl, _this.attributeLayout);
      _this.packedAttributeData = new Float32Array(_this.attributeLayout.floatsPerItem);
      _this.atlasManager = new SDFAtlasManager;
      _this.gamma = 0.025;
      _this.sdfBuffer = DEFAULT_SDF_ATLAS_OPTIONS.cutoff;
      _this.atlasTexture = gl.createTexture();
      if (!_this.atlasTexture) {
        throw new Error("EdgeLabelProgram: failed to create atlas texture");
      }
      gl.bindTexture(gl.TEXTURE_2D, _this.atlasTexture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.bindTexture(gl.TEXTURE_2D, null);
      _this.atlasManager.on(SDFAtlasManager.ATLAS_UPDATED_EVENT, function() {
        _this.atlasNeedsUpdate = true;
        if (_this.refreshTimeout !== null)
          clearTimeout(_this.refreshTimeout);
        _this.refreshTimeout = setTimeout(function() {
          _this.refreshTimeout = null;
          _this.renderer.refresh();
        }, 0);
      });
      var fontConfig = {
        family: "sans-serif",
        weight: "normal",
        style: "normal"
      };
      _this.defaultFontKey = _this.atlasManager.registerFont(fontConfig);
      return _this;
    }
    _inherits(GeneratedEdgeLabelProgram, _LabelProgram);
    return _createClass(GeneratedEdgeLabelProgram, [{
      key: "getDefinition",
      value: function getDefinition() {
        var _WebGL2RenderingConte = WebGL2RenderingContext, { FLOAT, UNSIGNED_BYTE, TRIANGLE_STRIP } = _WebGL2RenderingConte;
        var seenAttributes = new Set;
        var pathAttributes = [];
        var _iterator = _createForOfIteratorHelper(paths), _step;
        try {
          for (_iterator.s();!(_step = _iterator.n()).done; ) {
            var p = _step.value;
            var _iterator2 = _createForOfIteratorHelper(p.attributes), _step2;
            try {
              for (_iterator2.s();!(_step2 = _iterator2.n()).done; ) {
                var attr = _step2.value;
                var name = attr.name.startsWith("a_") ? attr.name : "a_".concat(attr.name);
                if (!seenAttributes.has(name)) {
                  seenAttributes.add(name);
                  pathAttributes.push({
                    name,
                    size: attr.size,
                    type: attr.type
                  });
                }
              }
            } catch (err) {
              _iterator2.e(err);
            } finally {
              _iterator2.f();
            }
          }
        } catch (err) {
          _iterator.e(err);
        } finally {
          _iterator.f();
        }
        return {
          VERTICES: 4,
          VERTEX_SHADER_SOURCE: generated.vertexShader,
          FRAGMENT_SHADER_SOURCE: generated.fragmentShader,
          METHOD: TRIANGLE_STRIP,
          UNIFORMS: generated.uniforms,
          ATTRIBUTES: [
            {
              name: "a_edgeIndex",
              size: 1,
              type: FLOAT
            },
            {
              name: "a_edgeAttrIndex",
              size: 1,
              type: FLOAT
            },
            {
              name: "a_baseFontSize",
              size: 1,
              type: FLOAT
            },
            {
              name: "a_charMetrics",
              size: 4,
              type: FLOAT
            },
            {
              name: "a_charDims",
              size: 4,
              type: FLOAT
            },
            {
              name: "a_texCoords",
              size: 4,
              type: FLOAT
            },
            {
              name: "a_labelParams",
              size: 2,
              type: FLOAT
            },
            {
              name: "a_color",
              size: 4,
              type: UNSIGNED_BYTE,
              normalized: true
            }
          ].concat(_toConsumableArray(hasBorder ? [{
            name: "a_borderColor",
            size: 4,
            type: UNSIGNED_BYTE,
            normalized: true
          }] : []), _toConsumableArray(pathAttributes.filter(function(attr) {
            return !["a_curvature", "curvature"].includes(attr.name);
          }))),
          CONSTANT_ATTRIBUTES: [{
            name: "a_quadCorner",
            size: 2,
            type: FLOAT
          }],
          CONSTANT_DATA: [
            [0, 0],
            [1, 0],
            [0, 1],
            [1, 1]
          ]
        };
      }
    }, {
      key: "prepareLabelGlyphs",
      value: function prepareLabelGlyphs(labelKey, data) {
        if (data.hidden || !data.text) {
          this.labelGlyphCache["delete"](labelKey);
          return;
        }
        var text = data.text;
        var fontKey = data.fontKey || this.defaultFontKey;
        this.atlasManager.ensureGlyphs(text, fontKey);
        var glyphs = [];
        var xOffsets = [];
        var xOffset = 0;
        var _iterator3 = _createForOfIteratorHelper(text), _step3;
        try {
          for (_iterator3.s();!(_step3 = _iterator3.n()).done; ) {
            var _char2 = _step3.value;
            var charCode = _char2.codePointAt(0);
            if (charCode === undefined) {
              glyphs.push(undefined);
              xOffsets.push(xOffset);
              continue;
            }
            var glyph = this.atlasManager.getGlyph(charCode, fontKey);
            glyphs.push(glyph);
            xOffsets.push(xOffset);
            if (glyph) {
              xOffset += glyph.advance;
            }
          }
        } catch (err) {
          _iterator3.e(err);
        } finally {
          _iterator3.f();
        }
        this.labelGlyphCache.set(labelKey, {
          glyphs,
          xOffsets,
          totalWidth: xOffset
        });
      }
    }, {
      key: "processCharacter",
      value: function processCharacter(index, labelData, _char, charIndex) {
        var _this$edgeAttributeTe, _this$edgeAttributeTe2, _GeneratedEdgeLabelPr;
        var floats = this.floats;
        var stride = this.STRIDE;
        var startIndex = index * stride;
        var cache = this.labelGlyphCache.get(labelData.parentKey);
        if (!cache || !cache.glyphs[charIndex]) {
          for (var _i = 0;_i < stride; _i++) {
            floats[startIndex + _i] = 0;
          }
          return;
        }
        var glyph = cache.glyphs[charIndex];
        var xOffset = cache.xOffsets[charIndex];
        var programColor = GeneratedEdgeLabelProgram.labelColor;
        var effectiveColor = programColor && _typeof(programColor) === "object" && "color" in programColor && programColor.color ? programColor.color : labelData.color;
        var color = floatColor(effectiveColor);
        var i = startIndex;
        floats[i++] = labelData.edgeIndex;
        floats[i++] = (_this$edgeAttributeTe = (_this$edgeAttributeTe2 = this.edgeAttributeTexture) === null || _this$edgeAttributeTe2 === undefined ? undefined : _this$edgeAttributeTe2.getIndex(labelData.parentKey)) !== null && _this$edgeAttributeTe !== undefined ? _this$edgeAttributeTe : 0;
        floats[i++] = labelData.size;
        floats[i++] = xOffset;
        floats[i++] = glyph.advance;
        floats[i++] = cache.totalWidth;
        floats[i++] = positionToMode(labelData.position);
        floats[i++] = glyph.atlasWidth;
        floats[i++] = glyph.atlasHeight;
        floats[i++] = glyph.bearingX;
        floats[i++] = -glyph.bearingY;
        floats[i++] = glyph.atlasX;
        floats[i++] = glyph.atlasY;
        floats[i++] = glyph.atlasWidth;
        floats[i++] = glyph.atlasHeight;
        var effectiveMargin = (_GeneratedEdgeLabelPr = GeneratedEdgeLabelProgram.labelMargin) !== null && _GeneratedEdgeLabelPr !== undefined ? _GeneratedEdgeLabelPr : labelData.margin;
        floats[i++] = effectiveMargin;
        floats[i++] = 0;
        floats[i++] = color;
        if (hasBorder && textBorder) {
          var borderColorValue;
          if (typeof textBorder.color === "string") {
            borderColorValue = textBorder.color;
          } else {
            borderColorValue = textBorder.color.color || "#ffffff";
          }
          floats[i++] = floatColor(borderColorValue);
        }
        var seenAttrs = new Set;
        var _iterator4 = _createForOfIteratorHelper(paths), _step4;
        try {
          for (_iterator4.s();!(_step4 = _iterator4.n()).done; ) {
            var p = _step4.value;
            var _iterator5 = _createForOfIteratorHelper(p.attributes), _step5;
            try {
              for (_iterator5.s();!(_step5 = _iterator5.n()).done; ) {
                var attr = _step5.value;
                var attrName = attr.name.startsWith("a_") ? attr.name.slice(2) : attr.name;
                if (attrName === "curvature") {
                  continue;
                }
                if (!seenAttrs.has(attrName)) {
                  seenAttrs.add(attrName);
                  for (var j = 0;j < attr.size; j++) {
                    floats[i++] = 0;
                  }
                }
              }
            } catch (err) {
              _iterator5.e(err);
            } finally {
              _iterator5.f();
            }
          }
        } catch (err) {
          _iterator4.e(err);
        } finally {
          _iterator4.f();
        }
      }
    }, {
      key: "processEdgeLabel",
      value: function processEdgeLabel(labelKey, offset, data) {
        this.prepareLabelGlyphs(labelKey, data);
        if (this.edgeAttributeTexture && !data.hidden && data.text) {
          this.edgeAttributeTexture.allocate(labelKey);
          var packed = this.packedAttributeData;
          packAttributes(this.attrDescriptors, data.edgeAttributes, packed, "", NO_LIFECYCLES, 0);
          this.edgeAttributeTexture.updateAllAttributes(labelKey, packed);
        }
        return _superPropGet(GeneratedEdgeLabelProgram, "processLabel", this, 3)([labelKey, offset, data]);
      }
    }, {
      key: "updateAtlasTexture",
      value: function updateAtlasTexture() {
        if (!this.atlasNeedsUpdate)
          return;
        var gl = this.normalProgram.gl;
        var textures = this.atlasManager.getTextures();
        if (textures.length === 0)
          return;
        var imageData = textures[0];
        gl.bindTexture(gl.TEXTURE_2D, this.atlasTexture);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, imageData.width, imageData.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, imageData.data);
        gl.bindTexture(gl.TEXTURE_2D, null);
        this.atlasNeedsUpdate = false;
      }
    }, {
      key: "setUniforms",
      value: function setUniforms(params, programInfo) {
        var { gl, uniformLocations } = programInfo;
        var textures = this.atlasManager.getTextures();
        var atlasSize = textures.length > 0 ? [textures[0].width, textures[0].height] : [1, 1];
        gl.uniformMatrix3fv(uniformLocations.u_matrix, false, params.matrix);
        gl.uniform1f(uniformLocations.u_sizeRatio, params.sizeRatio);
        gl.uniform1f(uniformLocations.u_correctionRatio, params.correctionRatio);
        gl.uniform1f(uniformLocations.u_pixelRatio, params.pixelRatio);
        gl.uniform1f(uniformLocations.u_cameraAngle, params.cameraAngle);
        gl.uniform1f(uniformLocations.u_sdfBufferPixels, DEFAULT_SDF_ATLAS_OPTIONS.buffer);
        gl.uniform2f(uniformLocations.u_resolution, params.width, params.height);
        gl.uniform2f(uniformLocations.u_atlasSize, atlasSize[0], atlasSize[1]);
        gl.uniform1f(uniformLocations.u_gamma, this.gamma);
        gl.uniform1f(uniformLocations.u_sdfBuffer, this.sdfBuffer);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, this.atlasTexture);
        gl.uniform1i(uniformLocations.u_atlas, 0);
        if (uniformLocations.u_nodeDataTexture !== undefined) {
          gl.uniform1i(uniformLocations.u_nodeDataTexture, params.nodeDataTextureUnit);
        }
        if (uniformLocations.u_nodeDataTextureWidth !== undefined) {
          gl.uniform1i(uniformLocations.u_nodeDataTextureWidth, params.nodeDataTextureWidth);
        }
        if (uniformLocations.u_edgeDataTexture !== undefined) {
          gl.uniform1i(uniformLocations.u_edgeDataTexture, params.edgeDataTextureUnit);
        }
        if (uniformLocations.u_edgeDataTextureWidth !== undefined) {
          gl.uniform1i(uniformLocations.u_edgeDataTextureWidth, params.edgeDataTextureWidth);
        }
        if (uniformLocations.u_edgeFrameTexture !== undefined) {
          gl.uniform1i(uniformLocations.u_edgeFrameTexture, params.edgeFrameTextureUnit);
        }
        if (uniformLocations.u_edgeFrameTextureWidth !== undefined) {
          gl.uniform1i(uniformLocations.u_edgeFrameTextureWidth, params.edgeFrameTextureWidth);
        }
        if (hasBorder && textBorder && uniformLocations.u_borderWidth !== undefined) {
          var borderWidthNormalized = textBorder.width / DEFAULT_SDF_ATLAS_OPTIONS.buffer * this.sdfBuffer;
          gl.uniform1f(uniformLocations.u_borderWidth, borderWidthNormalized);
        }
        if (this.edgeAttributeTexture && uniformLocations.u_edgeAttributeTexture !== undefined) {
          this.edgeAttributeTexture.bind(EDGE_ATTRIBUTE_TEXTURE_UNIT);
          gl.uniform1i(uniformLocations.u_edgeAttributeTexture, EDGE_ATTRIBUTE_TEXTURE_UNIT);
          gl.uniform1i(uniformLocations.u_edgeAttributeTextureWidth, this.edgeAttributeTexture.getTextureWidth());
          gl.uniform1i(uniformLocations.u_edgeAttributeTexelsPerEdge, this.edgeAttributeTexture.getTexelsPerItem());
        }
        if (fontSizeMode === "scaled" && uniformLocations.u_zoomSizeRatio !== undefined) {
          var zoomToSizeRatioFunction = this.renderer.getSetting("zoomToSizeRatioFunction");
          var zoomSizeRatio = 1 / zoomToSizeRatioFunction(params.zoomRatio);
          gl.uniform1f(uniformLocations.u_zoomSizeRatio, zoomSizeRatio);
        }
      }
    }, {
      key: "renderProgram",
      value: function renderProgram(params, programInfo) {
        this.updateAtlasTexture();
        if (this.atlasManager.hasPendingGlyphs()) {
          this.atlasManager.flush();
          this.updateAtlasTexture();
        }
        if (this.edgeAttributeTexture) {
          this.edgeAttributeTexture.upload();
        }
        _superPropGet(GeneratedEdgeLabelProgram, "renderProgram", this, 3)([params, programInfo]);
      }
    }, {
      key: "registerFont",
      value: function registerFont(family) {
        var weight = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "normal";
        var style = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : "normal";
        return this.atlasManager.registerFont({
          family,
          weight,
          style
        });
      }
    }, {
      key: "getAtlasManager",
      value: function getAtlasManager() {
        return this.atlasManager;
      }
    }, {
      key: "ensureGlyphsReady",
      value: function ensureGlyphsReady(texts, fontKey) {
        var actualFontKey = fontKey || this.defaultFontKey;
        var _iterator6 = _createForOfIteratorHelper(texts), _step6;
        try {
          for (_iterator6.s();!(_step6 = _iterator6.n()).done; ) {
            var _text = _step6.value;
            this.atlasManager.ensureGlyphs(_text, actualFontKey);
          }
        } catch (err) {
          _iterator6.e(err);
        } finally {
          _iterator6.f();
        }
        this.atlasManager.flush();
      }
    }, {
      key: "measureLabelAtlasWidth",
      value: function measureLabelAtlasWidth(text, fontKey) {
        var actualFontKey = fontKey || this.defaultFontKey;
        this.atlasManager.ensureGlyphs(text, actualFontKey);
        if (this.atlasManager.hasPendingGlyphs())
          this.atlasManager.flush();
        var width = 0;
        var _iterator7 = _createForOfIteratorHelper(text), _step7;
        try {
          for (_iterator7.s();!(_step7 = _iterator7.n()).done; ) {
            var _char3 = _step7.value;
            var cp = _char3.codePointAt(0);
            if (cp === undefined)
              continue;
            var glyph = this.atlasManager.getGlyph(cp, actualFontKey);
            if (glyph)
              width += glyph.advance;
          }
        } catch (err) {
          _iterator7.e(err);
        } finally {
          _iterator7.f();
        }
        return width;
      }
    }, {
      key: "measureLabel",
      value: function measureLabel(text, fontSize, fontKey) {
        var atlasWidth = this.measureLabelAtlasWidth(text, fontKey);
        var scale = fontSize / DEFAULT_SDF_ATLAS_OPTIONS.fontSize;
        return {
          width: atlasWidth * scale,
          height: fontSize,
          textHeight: fontSize
        };
      }
    }, {
      key: "kill",
      value: function kill() {
        var gl = this.normalProgram.gl;
        if (this.refreshTimeout !== null) {
          clearTimeout(this.refreshTimeout);
          this.refreshTimeout = null;
        }
        if (this.atlasTexture) {
          gl.deleteTexture(this.atlasTexture);
          this.atlasTexture = null;
        }
        if (this.edgeAttributeTexture) {
          this.edgeAttributeTexture.kill();
          this.edgeAttributeTexture = null;
        }
        this.atlasManager.destroy();
        this.labelGlyphCache.clear();
        _superPropGet(GeneratedEdgeLabelProgram, "kill", this, 3)([]);
      }
    }]);
  }(LabelProgram);
  _defineProperty(GeneratedEdgeLabelProgram, "labelColor", labelColor);
  _defineProperty(GeneratedEdgeLabelProgram, "labelMargin", labelMargin);
  return new GeneratedEdgeLabelProgram(gl, pickingBuffer, renderer);
}
function extremityNone() {
  var glsl = `
// No extremity - always returns positive (outside)
float extremity_none(vec2 uv, float lengthRatio, float widthRatio) {
  return 1.0;
}
`;
  return {
    name: "none",
    glsl,
    length: 0,
    widthFactor: 1,
    margin: 0,
    uniforms: [],
    attributes: []
  };
}
function createEdgeProgram(gl, pickingBuffer, renderer, options, antialias, nodeShapes, nodeLayers) {
  var _extremityNameToIndex, _extremityNameToIndex2;
  var normalized = normalizeEdgeProgramOptions(options);
  var { paths, layers, defaultHead, defaultTail } = normalized;
  var extremities = [extremityNone()].concat(_toConsumableArray(normalized.extremities));
  var pathNameToIndex = {};
  var extremityNameToIndex = {};
  paths.forEach(function(p, i) {
    return pathNameToIndex[p.name] = i;
  });
  extremities.forEach(function(e, i) {
    return extremityNameToIndex[e.name] = i;
  });
  var defaultHeadIndex = (_extremityNameToIndex = extremityNameToIndex[defaultHead]) !== null && _extremityNameToIndex !== undefined ? _extremityNameToIndex : 0;
  var defaultTailIndex = (_extremityNameToIndex2 = extremityNameToIndex[defaultTail]) !== null && _extremityNameToIndex2 !== undefined ? _extremityNameToIndex2 : 0;
  var generated = null;
  var attributeLayout = computeAttributeLayout([].concat(_toConsumableArray(paths), _toConsumableArray(layers)));
  var EdgeProgramClass = /* @__PURE__ */ function(_Program) {
    function EdgeProgramClass(gl, pickingBuffer, renderer) {
      var _this;
      _classCallCheck(this, EdgeProgramClass);
      if (!generated) {
        generated = generateEdgeShaders({
          paths,
          extremities,
          layers,
          antialias
        });
      }
      _this = _callSuper(this, EdgeProgramClass, [gl, pickingBuffer, renderer]);
      _defineProperty(_this, "layerLifecycles", new Map);
      _defineProperty(_this, "needsShaderRegeneration", false);
      _defineProperty(_this, "edgeAttributeTexture", null);
      _defineProperty(_this, "layout", attributeLayout);
      _defineProperty(_this, "attrDescriptors", []);
      _defineProperty(_this, "lifecycleIndexOffset", paths.length);
      _this._pickingBuffer = pickingBuffer;
      _this.edgeAttributeTexture = new ItemAttributeTexture(gl, _this.layout);
      _this.packedAttributeData = new Float32Array(_this.layout.floatsPerItem);
      layers.forEach(function(layer, index) {
        if (layer.lifecycle) {
          var context = {
            gl,
            renderer: {
              refresh: function refresh() {
                return renderer.refresh();
              }
            },
            getUniformLocation: function getUniformLocation(name) {
              return gl.getUniformLocation(_this.normalProgram.program, name);
            },
            requestShaderRegeneration: function requestShaderRegeneration() {
              _this.needsShaderRegeneration = true;
            },
            requestRefresh: function requestRefresh() {
              renderer.refresh();
            }
          };
          _this.layerLifecycles.set(index, layer.lifecycle(context));
        }
      });
      _this.layerLifecycles.forEach(function(hooks) {
        var _hooks$init;
        return (_hooks$init = hooks.init) === null || _hooks$init === undefined ? undefined : _hooks$init.call(hooks);
      });
      var lifecycleMapForDescriptors = new Map;
      _this.layerLifecycles.forEach(function(hooks, layerIndex) {
        if (hooks.getAttributeData) {
          lifecycleMapForDescriptors.set(paths.length + layerIndex, hooks);
        }
      });
      _this.attrDescriptors = buildAttrDescriptors([].concat(_toConsumableArray(paths), _toConsumableArray(layers)), _this.layout, lifecycleMapForDescriptors);
      return _this;
    }
    _inherits(EdgeProgramClass, _Program);
    return _createClass(EdgeProgramClass, [{
      key: "getAttributeTexture",
      value: function getAttributeTexture() {
        return this.edgeAttributeTexture;
      }
    }, {
      key: "resolveEdgeIds",
      value: function resolveEdgeIds(data, isSelfLoop, isParallel) {
        var edgeData = data;
        var pathId = 0;
        var headId = defaultHeadIndex;
        var tailId = defaultTailIndex;
        var pathName = isSelfLoop ? edgeData.selfLoopPath : isParallel && edgeData.parallelPath ? edgeData.parallelPath : edgeData.path;
        if (pathName && pathNameToIndex[pathName] !== undefined) {
          pathId = pathNameToIndex[pathName];
        }
        if (edgeData.head && edgeData.head !== "none" && extremityNameToIndex[edgeData.head] !== undefined) {
          headId = extremityNameToIndex[edgeData.head];
        }
        if (edgeData.tail && edgeData.tail !== "none" && extremityNameToIndex[edgeData.tail] !== undefined) {
          tailId = extremityNameToIndex[edgeData.tail];
        }
        var headExt = extremities[headId];
        var tailExt = extremities[tailId];
        return {
          pathId,
          headId,
          tailId,
          headLengthRatio: !isAttributeSource(headExt.length) ? headExt.length : 0,
          tailLengthRatio: !isAttributeSource(tailExt.length) ? tailExt.length : 0
        };
      }
    }, {
      key: "getDefinition",
      value: function getDefinition() {
        var _WebGL2RenderingConte = WebGL2RenderingContext, TRIANGLE_STRIP = _WebGL2RenderingConte.TRIANGLE_STRIP;
        var method = TRIANGLE_STRIP;
        var shaders = generated;
        return {
          VERTICES: shaders.verticesPerEdge,
          VERTEX_SHADER_SOURCE: shaders.vertexShader,
          FRAGMENT_SHADER_SOURCE: shaders.fragmentShader,
          METHOD: method,
          UNIFORMS: shaders.uniforms,
          ATTRIBUTES: shaders.attributes,
          CONSTANT_ATTRIBUTES: shaders.constantAttributes,
          CONSTANT_DATA: shaders.constantData
        };
      }
    }, {
      key: "maybeRegenerateShaders",
      value: function maybeRegenerateShaders() {
        var _this2 = this;
        if (!this.needsShaderRegeneration)
          return;
        this.needsShaderRegeneration = false;
        var newLayers = layers.map(function(layer, index) {
          var hooks = _this2.layerLifecycles.get(index);
          if (hooks !== null && hooks !== undefined && hooks.regenerate) {
            return hooks.regenerate();
          }
          return layer;
        });
        generated = generateEdgeShaders({
          paths,
          extremities,
          layers: newLayers,
          antialias: this.renderer.getSetting("antialiasEdges")
        });
        var gl = this.normalProgram.gl;
        var _this$normalProgram = this.normalProgram, { program, buffer, vertexShader, fragmentShader } = _this$normalProgram;
        gl.deleteProgram(program);
        gl.deleteBuffer(buffer);
        gl.deleteShader(vertexShader);
        gl.deleteShader(fragmentShader);
        this.normalProgram = this.getProgramInfo("normal", gl, generated.vertexShader, generated.fragmentShader, this._pickingBuffer);
      }
    }, {
      key: "process",
      value: function process(edgeIndex, offset, sourceData, targetData, data, edgeTextureIndex) {
        var i = offset * this.STRIDE;
        if (data.visibility === "hidden" || sourceData.visibility === "hidden" || targetData.visibility === "hidden") {
          for (var l = i + this.STRIDE;i < l; i++) {
            this.floats[i] = 0;
          }
          this.floats[offset * this.STRIDE] = HIDDEN_ITEM_INDEX;
          return;
        }
        this.processVisibleItem(indexToColor(edgeIndex), i, sourceData, targetData, data, edgeTextureIndex);
      }
    }, {
      key: "processVisibleItem",
      value: function processVisibleItem(edgeIndex, startIndex, _sourceData, _targetData, data, edgeTextureIndex) {
        var _data$opacity;
        var floats = this.floats, ints = this.ints;
        floats[startIndex++] = edgeTextureIndex;
        floats[startIndex++] = floatColor(data.color);
        ints[startIndex++] = edgeIndex;
        floats[startIndex++] = (_data$opacity = data.opacity) !== null && _data$opacity !== undefined ? _data$opacity : 1;
        var packed = this.packedAttributeData;
        packAttributes(this.attrDescriptors, data, packed, data.color, this.layerLifecycles, this.lifecycleIndexOffset);
        this.edgeAttributeTexture.updateAllAttributesAtRow(edgeTextureIndex, packed);
      }
    }, {
      key: "setUniforms",
      value: function setUniforms(params, programInfo) {
        var _this3 = this;
        var { gl, uniformLocations } = programInfo;
        if (uniformLocations.u_matrix) {
          gl.uniformMatrix3fv(uniformLocations.u_matrix, false, params.matrix);
        }
        if (uniformLocations.u_sizeRatio) {
          gl.uniform1f(uniformLocations.u_sizeRatio, params.sizeRatio);
        }
        if (uniformLocations.u_correctionRatio) {
          gl.uniform1f(uniformLocations.u_correctionRatio, params.correctionRatio);
        }
        if (uniformLocations.u_zoomRatio) {
          gl.uniform1f(uniformLocations.u_zoomRatio, params.zoomRatio);
        }
        if (uniformLocations.u_pixelRatio) {
          gl.uniform1f(uniformLocations.u_pixelRatio, params.pixelRatio);
        }
        if (uniformLocations.u_cameraAngle) {
          gl.uniform1f(uniformLocations.u_cameraAngle, params.cameraAngle);
        }
        if (uniformLocations.u_feather) {
          gl.uniform1f(uniformLocations.u_feather, params.antiAliasingFeather);
        }
        if (uniformLocations.u_minEdgeThickness) {
          gl.uniform1f(uniformLocations.u_minEdgeThickness, params.minEdgeThickness);
        }
        if (uniformLocations.u_pickingPadding) {
          gl.uniform1f(uniformLocations.u_pickingPadding, params.edgePickingPadding);
        }
        if (uniformLocations.u_nodeDataTexture) {
          gl.uniform1i(uniformLocations.u_nodeDataTexture, params.nodeDataTextureUnit);
        }
        if (uniformLocations.u_nodeDataTextureWidth) {
          gl.uniform1i(uniformLocations.u_nodeDataTextureWidth, params.nodeDataTextureWidth);
        }
        if (uniformLocations.u_edgeDataTexture) {
          gl.uniform1i(uniformLocations.u_edgeDataTexture, params.edgeDataTextureUnit);
        }
        if (uniformLocations.u_edgeDataTextureWidth) {
          gl.uniform1i(uniformLocations.u_edgeDataTextureWidth, params.edgeDataTextureWidth);
        }
        if (uniformLocations.u_edgeFrameTexture) {
          gl.uniform1i(uniformLocations.u_edgeFrameTexture, params.edgeFrameTextureUnit);
        }
        if (uniformLocations.u_edgeFrameTextureWidth) {
          gl.uniform1i(uniformLocations.u_edgeFrameTextureWidth, params.edgeFrameTextureWidth);
        }
        if (this.edgeAttributeTexture && this.layout.floatsPerItem > 0) {
          this.edgeAttributeTexture.bind(EDGE_ATTRIBUTE_TEXTURE_UNIT);
          if (uniformLocations.u_edgeAttributeTexture) {
            gl.uniform1i(uniformLocations.u_edgeAttributeTexture, EDGE_ATTRIBUTE_TEXTURE_UNIT);
          }
          if (uniformLocations.u_edgeAttributeTextureWidth) {
            gl.uniform1i(uniformLocations.u_edgeAttributeTextureWidth, this.edgeAttributeTexture.getTextureWidth());
          }
          if (uniformLocations.u_edgeAttributeTexelsPerEdge) {
            gl.uniform1i(uniformLocations.u_edgeAttributeTexelsPerEdge, this.edgeAttributeTexture.getTexelsPerItem());
          }
        }
        var processedUniforms = new Set;
        paths.forEach(function(p) {
          p.uniforms.forEach(function(uniform) {
            if (processedUniforms.has(uniform.name))
              return;
            processedUniforms.add(uniform.name);
            _this3.setTypedUniform(uniform, programInfo);
          });
        });
        extremities.forEach(function(ext) {
          ext.uniforms.forEach(function(uniform) {
            if (processedUniforms.has(uniform.name))
              return;
            processedUniforms.add(uniform.name);
            _this3.setTypedUniform(uniform, programInfo);
          });
        });
        layers.forEach(function(layer) {
          layer.uniforms.forEach(function(uniform) {
            if (processedUniforms.has(uniform.name))
              return;
            processedUniforms.add(uniform.name);
            _this3.setTypedUniform(uniform, programInfo);
          });
        });
      }
    }, {
      key: "render",
      value: function render(params, offset, count) {
        this.maybeRegenerateShaders();
        _superPropGet(EdgeProgramClass, "render", this, 3)([params, offset, count]);
      }
    }, {
      key: "renderProgram",
      value: function renderProgram(params, programInfo) {
        this.layerLifecycles.forEach(function(hooks) {
          var _hooks$beforeRender;
          return (_hooks$beforeRender = hooks.beforeRender) === null || _hooks$beforeRender === undefined ? undefined : _hooks$beforeRender.call(hooks);
        });
        _superPropGet(EdgeProgramClass, "renderProgram", this, 3)([params, programInfo]);
      }
    }, {
      key: "uploadAttributeTexture",
      value: function uploadAttributeTexture() {
        if (this.edgeAttributeTexture && this.layout.floatsPerItem > 0) {
          this.edgeAttributeTexture.upload();
        }
      }
    }, {
      key: "kill",
      value: function kill() {
        this.layerLifecycles.forEach(function(hooks) {
          var _hooks$kill;
          return (_hooks$kill = hooks.kill) === null || _hooks$kill === undefined ? undefined : _hooks$kill.call(hooks);
        });
        if (this.edgeAttributeTexture) {
          this.edgeAttributeTexture.kill();
          this.edgeAttributeTexture = null;
        }
        _superPropGet(EdgeProgramClass, "kill", this, 3)([]);
      }
    }]);
  }(Program);
  var defaultHeadExtremity = extremities[defaultHeadIndex];
  var defaultTailExtremity = extremities[defaultTailIndex];
  var labelFactoryOptions = _objectSpread2({
    paths,
    headLengthRatio: !isAttributeSource(defaultHeadExtremity.length) ? defaultHeadExtremity.length : 0,
    tailLengthRatio: !isAttributeSource(defaultTailExtremity.length) ? defaultTailExtremity.length : 0
  }, options.label);
  var labelShaderConfig = resolveEdgeLabelShaderConfig(labelFactoryOptions);
  var createLabelPrograms = function createLabelPrograms() {
    return {
      labelProgram: createEdgeLabelProgram(gl, null, renderer, labelFactoryOptions),
      labelBackgroundProgram: createEdgeLabelBackgroundProgram(gl, pickingBuffer, renderer, {
        shaderConfig: labelShaderConfig
      })
    };
  };
  var framePass = new EdgeFramePass(gl, {
    paths,
    extremities,
    layers,
    nodeShapes,
    nodeLayers
  });
  return {
    edgeProgram: new EdgeProgramClass(gl, null, renderer),
    createLabelPrograms,
    framePass
  };
}

// node_modules/sigma/dist/parser-fb271470.esm.js
function isSDFShape(spec) {
  return _typeof(spec) === "object" && "uniforms" in spec && Array.isArray(spec.uniforms);
}
function isFragmentLayer(spec) {
  return _typeof(spec) === "object" && "uniforms" in spec && "attributes" in spec && "glsl" in spec;
}
function isEdgePath(spec) {
  return _typeof(spec) === "object" && "uniforms" in spec && "attributes" in spec && "segments" in spec;
}
function isEdgeExtremity(spec) {
  return _typeof(spec) === "object" && "uniforms" in spec && "attributes" in spec && "length" in spec;
}
function isEdgeLayer(spec) {
  return _typeof(spec) === "object" && "uniforms" in spec && "attributes" in spec && "glsl" in spec;
}
function isCustomNodeShape(spec) {
  return _typeof(spec) === "object" && "glsl" in spec && "name" in spec && !("uniforms" in spec);
}
function isCustomEdgePath(spec) {
  return _typeof(spec) === "object" && "glsl" in spec && "name" in spec && !("uniforms" in spec);
}
function isCustomEdgeExtremity(spec) {
  return _typeof(spec) === "object" && "glsl" in spec && "name" in spec && !("uniforms" in spec);
}
function parseNodeShape(spec) {
  if (isSDFShape(spec)) {
    return spec;
  }
  if (isCustomNodeShape(spec)) {
    return {
      name: spec.name,
      glsl: spec.glsl,
      inradiusFactor: spec.inradiusFactor,
      uniforms: []
    };
  }
  throw new Error("Invalid node shape specification: ".concat(JSON.stringify(spec)));
}
function parseNodeLayer(spec) {
  if (isFragmentLayer(spec)) {
    return spec;
  }
  if (isCustomNodeLayer(spec)) {
    return {
      name: spec.name,
      glsl: spec.glsl,
      uniforms: [],
      attributes: []
    };
  }
  throw new Error("Invalid node layer specification: ".concat(JSON.stringify(spec)));
}
function parseEdgePath(spec) {
  if (isEdgePath(spec)) {
    return spec;
  }
  if (isCustomEdgePath(spec)) {
    return {
      name: spec.name,
      glsl: spec.glsl,
      segments: spec.segments,
      uniforms: [],
      attributes: []
    };
  }
  throw new Error("Invalid edge path specification: ".concat(JSON.stringify(spec)));
}
function parseEdgeLayer(spec) {
  if (isEdgeLayer(spec)) {
    return spec;
  }
  if (isCustomEdgeLayer(spec)) {
    return {
      name: spec.name,
      glsl: spec.glsl,
      uniforms: [],
      attributes: []
    };
  }
  throw new Error("Invalid edge layer specification: ".concat(JSON.stringify(spec)));
}
function parseEdgeExtremity(spec) {
  if (isEdgeExtremity(spec)) {
    return spec;
  }
  if (isCustomEdgeExtremity(spec)) {
    return {
      name: spec.name,
      glsl: spec.glsl,
      length: spec.length,
      widthFactor: spec.widthFactor,
      margin: 0,
      uniforms: [],
      attributes: []
    };
  }
  throw new Error("Invalid edge extremity specification: ".concat(JSON.stringify(spec)));
}
function parseNodePrimitives(nodePrimitives) {
  var _nodePrimitives$shape, _nodePrimitives$layer;
  var shapesSpecs = (_nodePrimitives$shape = nodePrimitives === null || nodePrimitives === undefined ? undefined : nodePrimitives.shapes) !== null && _nodePrimitives$shape !== undefined ? _nodePrimitives$shape : DEFAULT_NODE_PRIMITIVES.shapes;
  var layersSpecs = (_nodePrimitives$layer = nodePrimitives === null || nodePrimitives === undefined ? undefined : nodePrimitives.layers) !== null && _nodePrimitives$layer !== undefined ? _nodePrimitives$layer : DEFAULT_NODE_PRIMITIVES.layers;
  var shapes = shapesSpecs.map(parseNodeShape);
  var layers = layersSpecs.map(parseNodeLayer);
  if (shapes.length === 0) {
    throw new Error("At least one node shape must be specified.");
  }
  if (layers.length === 0) {
    throw new Error("At least one node layer must be specified.");
  }
  return {
    shapes,
    layers
  };
}
function parseEdgePrimitives(edgePrimitives) {
  var _edgePrimitives$paths, _edgePrimitives$extre, _edgePrimitives$layer;
  var pathsSpecs = (_edgePrimitives$paths = edgePrimitives === null || edgePrimitives === undefined ? undefined : edgePrimitives.paths) !== null && _edgePrimitives$paths !== undefined ? _edgePrimitives$paths : DEFAULT_EDGE_PRIMITIVES.paths;
  var extremitiesSpecs = (_edgePrimitives$extre = edgePrimitives === null || edgePrimitives === undefined ? undefined : edgePrimitives.extremities) !== null && _edgePrimitives$extre !== undefined ? _edgePrimitives$extre : DEFAULT_EDGE_PRIMITIVES.extremities;
  var layersSpecs = (_edgePrimitives$layer = edgePrimitives === null || edgePrimitives === undefined ? undefined : edgePrimitives.layers) !== null && _edgePrimitives$layer !== undefined ? _edgePrimitives$layer : DEFAULT_EDGE_PRIMITIVES.layers;
  var paths = pathsSpecs.map(parseEdgePath);
  var extremities = extremitiesSpecs.map(parseEdgeExtremity).filter(function(e) {
    return e !== null;
  });
  var layers = layersSpecs.map(parseEdgeLayer);
  if (paths.length === 0) {
    throw new Error("At least one edge path must be specified.");
  }
  if (layers.length === 0) {
    throw new Error("At least one edge layer must be specified.");
  }
  return {
    paths,
    extremities,
    layers
  };
}
function mergeDeclaredVariables(items, extra) {
  var variables = {};
  var _iterator = _createForOfIteratorHelper(items), _step;
  try {
    for (_iterator.s();!(_step = _iterator.n()).done; ) {
      var item = _step.value;
      if (item.variables)
        Object.assign(variables, item.variables);
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  Object.assign(variables, extra || {});
  return variables;
}
function generateNodeProgram(gl, pickingBuffer, renderer, nodePrimitives, antialias) {
  var _parseNodePrimitives = parseNodePrimitives(nodePrimitives), { shapes, layers } = _parseNodePrimitives;
  var variables = mergeDeclaredVariables(shapes, nodePrimitives === null || nodePrimitives === undefined ? undefined : nodePrimitives.variables);
  var bundle = createNodeProgram(gl, pickingBuffer, renderer, {
    shapes,
    layers,
    label: nodePrimitives === null || nodePrimitives === undefined ? undefined : nodePrimitives.label,
    backdrop: nodePrimitives === null || nodePrimitives === undefined ? undefined : nodePrimitives.backdrop,
    labelAttachments: nodePrimitives === null || nodePrimitives === undefined ? undefined : nodePrimitives.labelAttachments
  }, antialias);
  return _objectSpread2(_objectSpread2({}, bundle), {}, {
    variables
  });
}
function generateEdgeProgram(gl, pickingBuffer, renderer, edgePrimitives, antialias, nodePrimitives) {
  var _parseEdgePrimitives = parseEdgePrimitives(edgePrimitives), { paths, extremities, layers } = _parseEdgePrimitives;
  var _parseNodePrimitives2 = parseNodePrimitives(nodePrimitives), { shapes: nodeShapes, layers: nodeLayers } = _parseNodePrimitives2;
  var variables = mergeDeclaredVariables(paths, edgePrimitives === null || edgePrimitives === undefined ? undefined : edgePrimitives.variables);
  var bundle = createEdgeProgram(gl, pickingBuffer, renderer, {
    paths,
    extremities,
    layers,
    defaultHead: edgePrimitives === null || edgePrimitives === undefined ? undefined : edgePrimitives.defaultHead,
    defaultTail: edgePrimitives === null || edgePrimitives === undefined ? undefined : edgePrimitives.defaultTail,
    label: edgePrimitives === null || edgePrimitives === undefined ? undefined : edgePrimitives.label
  }, antialias, nodeShapes, nodeLayers);
  return _objectSpread2(_objectSpread2({}, bundle), {}, {
    variables,
    paths
  });
}

// node_modules/sigma/dist/shelf-atlas-9d18a043.esm.js
var MARGIN = 2;
function packItemsOnPage(items, ctx, cursor) {
  var margin = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : MARGIN;
  var _ctx$canvas = ctx.canvas, { width: canvasW, height: canvasH } = _ctx$canvas;
  var { x, y, rowHeight, maxRowWidth } = cursor;
  var atlas = {};
  var remaining = [];
  var _iterator = _createForOfIteratorHelper(items), _step;
  try {
    for (_iterator.s();!(_step = _iterator.n()).done; ) {
      var item = _step.value;
      var w = item.width + margin;
      var h = item.height + margin;
      if (w > canvasW || h > canvasH || x + w > canvasW && y + rowHeight + h > canvasH) {
        remaining.push(item);
        continue;
      }
      if (x + w > canvasW) {
        maxRowWidth = Math.max(maxRowWidth, x);
        x = 0;
        y += rowHeight;
        rowHeight = h;
      }
      item.draw(ctx, x, y);
      atlas[item.key] = {
        x,
        y,
        width: item.width,
        height: item.height
      };
      x += w;
      rowHeight = Math.max(rowHeight, h);
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  maxRowWidth = Math.max(maxRowWidth, x);
  return {
    atlas,
    cursor: {
      x,
      y,
      rowHeight,
      maxRowWidth
    },
    remaining
  };
}

// node_modules/sigma/dist/edge-data-texture-0ba3f15f.esm.js
function _regeneratorDefine(e, r, n, t) {
  var i = Object.defineProperty;
  try {
    i({}, "", {});
  } catch (e) {
    i = 0;
  }
  _regeneratorDefine = function(e, r, n, t) {
    function o(r, n) {
      _regeneratorDefine(e, r, function(e) {
        return this._invoke(r, n, e);
      });
    }
    r ? i ? i(e, r, {
      value: n,
      enumerable: !t,
      configurable: !t,
      writable: !t
    }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2));
  }, _regeneratorDefine(e, r, n, t);
}
function _regenerator() {
  /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */
  var e, t, r = typeof Symbol == "function" ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag";
  function i(r, n, o, i) {
    var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype);
    return _regeneratorDefine(u, "_invoke", function(r, n, o) {
      var i, c, u, f = 0, p = o || [], y = false, G = {
        p: 0,
        n: 0,
        v: e,
        a: d,
        f: d.bind(e, 4),
        d: function(t, r) {
          return i = t, c = 0, u = e, G.n = r, a;
        }
      };
      function d(r, n) {
        for (c = r, u = n, t = 0;!y && f && !o && t < p.length; t++) {
          var o, i = p[t], d = G.p, l = i[2];
          r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0));
        }
        if (o || r > 1)
          return a;
        throw y = true, n;
      }
      return function(o, p, l) {
        if (f > 1)
          throw TypeError("Generator is already running");
        for (y && p === 1 && d(p, l), c = p, u = l;(t = c < 2 ? e : u) || !y; ) {
          i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u);
          try {
            if (f = 2, i) {
              if (c || (o = "next"), t = i[o]) {
                if (!(t = t.call(i, u)))
                  throw TypeError("iterator result is not an object");
                if (!t.done)
                  return t;
                u = t.value, c < 2 && (c = 0);
              } else
                c === 1 && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1);
              i = e;
            } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a)
              break;
          } catch (t) {
            i = e, c = 1, u = t;
          } finally {
            f = 1;
          }
        }
        return {
          value: t,
          done: y
        };
      };
    }(r, o, i), true), u;
  }
  var a = {};
  function Generator() {}
  function GeneratorFunction() {}
  function GeneratorFunctionPrototype() {}
  t = Object.getPrototypeOf;
  var c = [][n] ? t(t([][n]())) : (_regeneratorDefine(t = {}, n, function() {
    return this;
  }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c);
  function f(e) {
    return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e;
  }
  return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine(u), _regeneratorDefine(u, o, "Generator"), _regeneratorDefine(u, n, function() {
    return this;
  }), _regeneratorDefine(u, "toString", function() {
    return "[object Generator]";
  }), (_regenerator = function() {
    return {
      w: i,
      m: f
    };
  })();
}
function asyncGeneratorStep(n, t, e, r, o, a, c) {
  try {
    var i = n[a](c), u = i.value;
  } catch (n) {
    return void e(n);
  }
  i.done ? t(u) : Promise.resolve(u).then(r, o);
}
function _asyncToGenerator(n) {
  return function() {
    var t = this, e = arguments;
    return new Promise(function(r, o) {
      var a = n.apply(t, e);
      function _next(n) {
        asyncGeneratorStep(a, r, o, _next, _throw, "next", n);
      }
      function _throw(n) {
        asyncGeneratorStep(a, r, o, _next, _throw, "throw", n);
      }
      _next(undefined);
    });
  };
}
var fetchCache = new Map;
var taintWarned = false;
function blobToDataUrl(blob) {
  return new Promise(function(resolve, reject) {
    var reader = new FileReader;
    reader.onload = function() {
      return resolve(reader.result);
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}
function fetchAsDataUrl(url) {
  if (!fetchCache.has(url)) {
    var promise = fetch(url).then(function(r) {
      return r.blob();
    }).then(blobToDataUrl)["catch"](function() {
      fetchCache["delete"](url);
      return null;
    });
    fetchCache.set(url, promise);
  }
  return fetchCache.get(url);
}
function inlineImages(_x) {
  return _inlineImages.apply(this, arguments);
}
function _inlineImages() {
  _inlineImages = _asyncToGenerator(/* @__PURE__ */ _regenerator().m(function _callee2(html) {
    var div, imgs, toInline;
    return _regenerator().w(function(_context2) {
      while (true)
        switch (_context2.n) {
          case 0:
            div = document.createElement("div");
            div.innerHTML = html;
            imgs = Array.from(div.querySelectorAll("img[src]"));
            toInline = imgs.filter(function(img) {
              return !img.getAttribute("src").startsWith("data:");
            });
            _context2.n = 1;
            return Promise.all(toInline.map(/* @__PURE__ */ function() {
              var _ref = _asyncToGenerator(/* @__PURE__ */ _regenerator().m(function _callee(img) {
                var dataUrl;
                return _regenerator().w(function(_context) {
                  while (true)
                    switch (_context.n) {
                      case 0:
                        _context.n = 1;
                        return fetchAsDataUrl(img.getAttribute("src"));
                      case 1:
                        dataUrl = _context.v;
                        if (dataUrl)
                          img.setAttribute("src", dataUrl);
                      case 2:
                        return _context.a(2);
                    }
                }, _callee);
              }));
              return function(_x8) {
                return _ref.apply(this, arguments);
              };
            }()));
          case 1:
            return _context2.a(2, div.innerHTML);
        }
    }, _callee2);
  }));
  return _inlineImages.apply(this, arguments);
}
function svgToCanvas(_x2) {
  return _svgToCanvas.apply(this, arguments);
}
function _svgToCanvas() {
  _svgToCanvas = _asyncToGenerator(/* @__PURE__ */ _regenerator().m(function _callee3(svg) {
    var pixelRatio, svgString, parser, doc, svgEl, width, height, viewBox, parts, physW, physH, blob, url, _args3 = arguments;
    return _regenerator().w(function(_context3) {
      while (true)
        switch (_context3.n) {
          case 0:
            pixelRatio = _args3.length > 1 && _args3[1] !== undefined ? _args3[1] : 1;
            svgString = svg instanceof SVGElement ? new XMLSerializer().serializeToString(svg) : svg;
            parser = new DOMParser;
            doc = parser.parseFromString(svgString, "image/svg+xml");
            svgEl = doc.querySelector("svg");
            if (svgEl) {
              _context3.n = 1;
              break;
            }
            return _context3.a(2, null);
          case 1:
            width = parseFloat(svgEl.getAttribute("width") || "");
            height = parseFloat(svgEl.getAttribute("height") || "");
            if (!(width > 0) || !(height > 0)) {
              viewBox = svgEl.getAttribute("viewBox");
              if (viewBox) {
                parts = viewBox.trim().split(/[\s,]+/);
                width = parseFloat(parts[2]);
                height = parseFloat(parts[3]);
              }
            }
            if (!(!(width > 0) || !(height > 0))) {
              _context3.n = 2;
              break;
            }
            console.warn("Sigma: SVG label attachment has no parseable dimensions — skipped.");
            return _context3.a(2, null);
          case 2:
            physW = Math.ceil(width * pixelRatio);
            physH = Math.ceil(height * pixelRatio);
            blob = new Blob([svgString], {
              type: "image/svg+xml"
            });
            url = URL.createObjectURL(blob);
            return _context3.a(2, new Promise(function(resolve) {
              var img = new Image;
              img.onload = function() {
                var canvas = document.createElement("canvas");
                canvas.width = physW;
                canvas.height = physH;
                canvas.getContext("2d").drawImage(img, 0, 0, physW, physH);
                URL.revokeObjectURL(url);
                try {
                  canvas.getContext("2d").getImageData(0, 0, 1, 1);
                } catch (e) {
                  if (e instanceof DOMException && e.name === "SecurityError") {
                    if (!taintWarned) {
                      taintWarned = true;
                      console.warn("Sigma: A label attachment was skipped because the rendered canvas is tainted. " + 'SVG with <foreignObject> (used by the "html" attachment type) is blocked in Chromium and Safari. ' + 'Use type: "canvas" with Canvas 2D rendering instead.');
                    }
                    resolve(null);
                    return;
                  }
                  throw e;
                }
                resolve(canvas);
              };
              img.onerror = function() {
                URL.revokeObjectURL(url);
                resolve(null);
              };
              img.src = url;
            }));
        }
    }, _callee3);
  }));
  return _svgToCanvas.apply(this, arguments);
}
function measureHtmlContent(html, css) {
  var el = document.createElement("div");
  el.style.cssText = "position:fixed;left:-99999px;top:0;visibility:hidden;width:max-content;height:max-content";
  el.innerHTML = (css ? "<style>".concat(css, "</style>") : "") + html;
  document.body.appendChild(el);
  var _el$getBoundingClient = el.getBoundingClientRect(), { width, height } = _el$getBoundingClient;
  document.body.removeChild(el);
  return {
    width: Math.ceil(width),
    height: Math.ceil(height)
  };
}
function htmlToCanvas(_x3, _x4, _x5, _x6) {
  return _htmlToCanvas.apply(this, arguments);
}
function _htmlToCanvas() {
  _htmlToCanvas = _asyncToGenerator(/* @__PURE__ */ _regenerator().m(function _callee4(html, css, width, height) {
    var pixelRatio, htmlString, inlined, measured, physW, physH, styleBlock, svgString, _args4 = arguments;
    return _regenerator().w(function(_context4) {
      while (true)
        switch (_context4.n) {
          case 0:
            pixelRatio = _args4.length > 4 && _args4[4] !== undefined ? _args4[4] : 1;
            htmlString = html instanceof HTMLElement ? html.outerHTML : html;
            _context4.n = 1;
            return inlineImages(htmlString);
          case 1:
            inlined = _context4.v;
            if (width == null || height == null) {
              measured = measureHtmlContent(inlined, css);
              width = width !== null && width !== undefined ? width : measured.width;
              height = height !== null && height !== undefined ? height : measured.height;
            }
            physW = Math.ceil(width * pixelRatio);
            physH = Math.ceil(height * pixelRatio);
            styleBlock = css ? "<style>".concat(css, "</style>") : "";
            svgString = '<svg xmlns="http://www.w3.org/2000/svg" ' + 'width="'.concat(physW, '" height="').concat(physH, '" viewBox="0 0 ').concat(width, " ").concat(height, '">') + '<foreignObject width="'.concat(width, '" height="').concat(height, '">') + '<body xmlns="http://www.w3.org/1999/xhtml" style="margin:0;padding:0">'.concat(styleBlock).concat(inlined, "</body>") + "</foreignObject></svg>";
            return _context4.a(2, svgToCanvas(svgString, 1));
        }
    }, _callee4);
  }));
  return _htmlToCanvas.apply(this, arguments);
}
function contentToCanvas(_x7) {
  return _contentToCanvas.apply(this, arguments);
}
function _contentToCanvas() {
  _contentToCanvas = _asyncToGenerator(/* @__PURE__ */ _regenerator().m(function _callee5(content) {
    var pixelRatio, _args5 = arguments, _t;
    return _regenerator().w(function(_context5) {
      while (true)
        switch (_context5.n) {
          case 0:
            pixelRatio = _args5.length > 1 && _args5[1] !== undefined ? _args5[1] : 1;
            _t = content.type;
            _context5.n = _t === "canvas" ? 1 : _t === "svg" ? 2 : _t === "html" ? 3 : 4;
            break;
          case 1:
            return _context5.a(2, content.canvas);
          case 2:
            return _context5.a(2, svgToCanvas(content.svg, pixelRatio));
          case 3:
            return _context5.a(2, htmlToCanvas(content.html, content.css, content.width, content.height, pixelRatio));
          case 4:
            return _context5.a(2);
        }
    }, _callee5);
  }));
  return _contentToCanvas.apply(this, arguments);
}
var ATLAS_SIZE = 2048;
var AttachmentManager = /* @__PURE__ */ function() {
  function AttachmentManager(gl, renderers, scheduleRender) {
    _classCallCheck(this, AttachmentManager);
    _defineProperty(this, "cache", new Map);
    _defineProperty(this, "pending", new Set);
    _defineProperty(this, "atlas", {});
    _defineProperty(this, "glTexture", null);
    _defineProperty(this, "dirty", true);
    this.gl = gl;
    this.renderers = renderers;
    this.scheduleRender = scheduleRender;
    this.packCanvas = document.createElement("canvas");
    this.packCanvas.width = ATLAS_SIZE;
    this.packCanvas.height = ATLAS_SIZE;
    this.packCtx = this.packCanvas.getContext("2d");
  }
  return _createClass(AttachmentManager, [{
    key: "renderAttachment",
    value: function renderAttachment(node, attachmentName, context) {
      var _this = this;
      var key = "".concat(node, ":").concat(attachmentName);
      if (this.cache.has(key) || this.pending.has(key))
        return;
      var renderer = this.renderers[attachmentName];
      if (!renderer)
        return;
      var result = renderer(context);
      if (!result)
        return;
      this.pending.add(key);
      var pixelRatio = context.pixelRatio;
      Promise.resolve(result).then(/* @__PURE__ */ function() {
        var _ref = _asyncToGenerator(/* @__PURE__ */ _regenerator().m(function _callee(content) {
          var canvas;
          return _regenerator().w(function(_context) {
            while (true)
              switch (_context.n) {
                case 0:
                  if (_this.pending.has(key)) {
                    _context.n = 1;
                    break;
                  }
                  return _context.a(2);
                case 1:
                  _this.pending["delete"](key);
                  if (content) {
                    _context.n = 2;
                    break;
                  }
                  return _context.a(2);
                case 2:
                  _context.n = 3;
                  return contentToCanvas(content, pixelRatio);
                case 3:
                  canvas = _context.v;
                  if (!(!canvas || canvas.width === 0 || canvas.height === 0)) {
                    _context.n = 4;
                    break;
                  }
                  return _context.a(2);
                case 4:
                  _this.cache.set(key, {
                    image: canvas,
                    width: canvas.width,
                    height: canvas.height
                  });
                  _this.dirty = true;
                  _this.scheduleRender();
                case 5:
                  return _context.a(2);
              }
          }, _callee);
        }));
        return function(_x) {
          return _ref.apply(this, arguments);
        };
      }());
    }
  }, {
    key: "regenerateAtlas",
    value: function regenerateAtlas() {
      if (!this.dirty)
        return;
      this.dirty = false;
      var items = [];
      this.cache.forEach(function(cached, key) {
        items.push({
          key,
          width: cached.width,
          height: cached.height,
          draw: function draw(ctx, destX, destY) {
            ctx.drawImage(cached.image, destX, destY);
          }
        });
      });
      if (items.length === 0) {
        this.atlas = {};
        this.deleteGLTexture();
        return;
      }
      var cursor = {
        x: 0,
        y: 0,
        rowHeight: 0,
        maxRowWidth: 0
      };
      this.packCtx.clearRect(0, 0, ATLAS_SIZE, ATLAS_SIZE);
      var _packItemsOnPage = packItemsOnPage(items, this.packCtx, cursor), { atlas, remaining } = _packItemsOnPage;
      this.atlas = atlas;
      if (remaining.length > 0) {
        console.warn("Sigma: ".concat(remaining.length, " label attachment(s) could not fit in the ").concat(ATLAS_SIZE, "x").concat(ATLAS_SIZE, " atlas and will not be rendered."));
      }
      this.deleteGLTexture();
      var gl = this.gl;
      var tex = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0 + ATTACHMENT_TEXTURE_UNIT);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, this.packCanvas);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      this.glTexture = tex;
    }
  }, {
    key: "bindTexture",
    value: function bindTexture(textureUnit) {
      if (!this.glTexture)
        return;
      var gl = this.gl;
      gl.activeTexture(gl.TEXTURE0 + textureUnit);
      gl.bindTexture(gl.TEXTURE_2D, this.glTexture);
    }
  }, {
    key: "getEntry",
    value: function getEntry(node, attachmentName) {
      var cacheKey = "".concat(node, ":").concat(attachmentName);
      return this.atlas[cacheKey] || null;
    }
  }, {
    key: "invalidateNode",
    value: function invalidateNode(node) {
      var prefix = "".concat(node, ":");
      var _iterator = _createForOfIteratorHelper(this.cache.keys()), _step;
      try {
        for (_iterator.s();!(_step = _iterator.n()).done; ) {
          var key = _step.value;
          if (key.startsWith(prefix)) {
            this.cache["delete"](key);
            this.dirty = true;
          }
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      var _iterator2 = _createForOfIteratorHelper(this.pending), _step2;
      try {
        for (_iterator2.s();!(_step2 = _iterator2.n()).done; ) {
          var _key = _step2.value;
          if (_key.startsWith(prefix))
            this.pending["delete"](_key);
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
    }
  }, {
    key: "restore",
    value: function restore() {
      this.glTexture = null;
      this.dirty = true;
    }
  }, {
    key: "clear",
    value: function clear() {
      this.cache.clear();
      this.pending.clear();
      this.atlas = {};
      this.dirty = true;
      this.deleteGLTexture();
    }
  }, {
    key: "kill",
    value: function kill() {
      this.clear();
      this.packCanvas = null;
      this.packCtx = null;
      this.gl = null;
    }
  }, {
    key: "deleteGLTexture",
    value: function deleteGLTexture() {
      if (this.glTexture) {
        this.gl.deleteTexture(this.glTexture);
        this.glTexture = null;
      }
    }
  }]);
}();
var DepthBucketCollection = /* @__PURE__ */ function() {
  function DepthBucketCollection(depthLayers) {
    _classCallCheck(this, DepthBucketCollection);
    _defineProperty(this, "buckets", new Map);
    _defineProperty(this, "keyDepth", new Map);
    var _iterator = _createForOfIteratorHelper(depthLayers), _step;
    try {
      for (_iterator.s();!(_step = _iterator.n()).done; ) {
        var layer = _step.value;
        this.buckets.set(layer, new Set);
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
  }
  return _createClass(DepthBucketCollection, [{
    key: "has",
    value: function has(key) {
      return this.keyDepth.has(key);
    }
  }, {
    key: "getBucket",
    value: function getBucket(depth) {
      return this.buckets.get(depth);
    }
  }, {
    key: "set",
    value: function set(key, depth) {
      var _this$buckets$get;
      var previous = this.keyDepth.get(key);
      if (previous === depth)
        return;
      var bucket = this.buckets.get(depth);
      if (!bucket)
        throw new Error('Sigma: "'.concat(depth, '" is not a declared depth layer'));
      if (previous !== undefined)
        (_this$buckets$get = this.buckets.get(previous)) === null || _this$buckets$get === undefined || _this$buckets$get["delete"](key);
      bucket.add(key);
      this.keyDepth.set(key, depth);
    }
  }, {
    key: "remove",
    value: function remove(key) {
      var depth = this.keyDepth.get(key);
      if (depth === undefined)
        return;
      this.buckets.get(depth)["delete"](key);
      this.keyDepth["delete"](key);
    }
  }, {
    key: "clearAll",
    value: function clearAll() {
      var _iterator2 = _createForOfIteratorHelper(this.buckets.values()), _step2;
      try {
        for (_iterator2.s();!(_step2 = _iterator2.n()).done; ) {
          var bucket = _step2.value;
          bucket.clear();
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
      this.keyDepth.clear();
    }
  }, {
    key: "getSorted",
    value: function getSorted(depth, zIndexOf) {
      var bucket = this.buckets.get(depth);
      if (!bucket || bucket.size === 0)
        return [];
      return _toConsumableArray(bucket).sort(function(a, b) {
        return zIndexOf(a) - zIndexOf(b);
      });
    }
  }]);
}();
var NodeDataTexture = /* @__PURE__ */ function(_DataTexture) {
  function NodeDataTexture(gl, initialCapacity) {
    _classCallCheck(this, NodeDataTexture);
    return _callSuper(this, NodeDataTexture, [gl, 2, initialCapacity]);
  }
  _inherits(NodeDataTexture, _DataTexture);
  return _createClass(NodeDataTexture, [{
    key: "updateNode",
    value: function updateNode(nodeKey, x, y, size, shapeId, nodeRotation, labelRotation, color) {
      var index = this.indexMap.get(nodeKey);
      if (index === undefined) {
        throw new Error('Node "'.concat(nodeKey, '" not allocated in NodeDataTexture'));
      }
      var _colorToArray = colorToArray(color), _colorToArray2 = _slicedToArray(_colorToArray, 4), r = _colorToArray2[0], g = _colorToArray2[1], b = _colorToArray2[2], a = _colorToArray2[3];
      var offset = index * 2 * 4;
      this.data[offset] = x;
      this.data[offset + 1] = y;
      this.data[offset + 2] = size;
      this.data[offset + 3] = shapeId;
      this.data[offset + 4] = nodeRotation;
      this.data[offset + 5] = labelRotation;
      this.data[offset + 6] = r * 65536 + g * 256 + b;
      this.data[offset + 7] = a / 255;
      this.markDirty(index);
    }
  }]);
}(DataTexture);
var INITIAL_CAPACITY2 = 1024;
var GROWTH_FACTOR2 = 1.5;
var FrameTexture = /* @__PURE__ */ function() {
  function FrameTexture(gl, options) {
    var _options$initialCapac;
    _classCallCheck(this, FrameTexture);
    _defineProperty(this, "texture", null);
    _defineProperty(this, "framebuffer", null);
    if (!gl.getExtension("EXT_color_buffer_float")) {
      throw new Error("sigma: EXT_color_buffer_float is required for label/edge placement but is unavailable in this WebGL2 context.");
    }
    this.gl = gl;
    this.maxTextureSize = gl.getParameter(gl.MAX_TEXTURE_SIZE);
    this.channels = options.channels;
    this.capacity = this.roundUpToPowerOfTwo((_options$initialCapac = options.initialCapacity) !== null && _options$initialCapac !== undefined ? _options$initialCapac : INITIAL_CAPACITY2);
    var dims = this.computeDimensions(this.capacity);
    this.textureWidth = dims.width;
    this.textureHeight = dims.height;
    this.create();
  }
  return _createClass(FrameTexture, [{
    key: "roundUpToPowerOfTwo",
    value: function roundUpToPowerOfTwo(n) {
      return Math.pow(2, Math.ceil(Math.log2(Math.max(1, n))));
    }
  }, {
    key: "computeDimensions",
    value: function computeDimensions(capacity) {
      var width = Math.min(capacity, this.maxTextureSize);
      var height = Math.ceil(capacity / width);
      return {
        width,
        height
      };
    }
  }, {
    key: "create",
    value: function create() {
      var gl = this.gl;
      var internalFormat = this.channels === 1 ? gl.R32F : gl.RGBA32F;
      var format = this.channels === 1 ? gl.RED : gl.RGBA;
      this.texture = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, this.texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, internalFormat, this.textureWidth, this.textureHeight, 0, format, gl.FLOAT, null);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      this.framebuffer = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.framebuffer);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.texture, 0);
      if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
        throw new Error("sigma: float framebuffer for frame-pass placement is incomplete.");
      }
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.bindTexture(gl.TEXTURE_2D, null);
    }
  }, {
    key: "ensureCapacity",
    value: function ensureCapacity(capacity) {
      if (capacity <= this.capacity)
        return;
      var gl = this.gl;
      this.capacity = this.roundUpToPowerOfTwo(Math.ceil(capacity * GROWTH_FACTOR2));
      var dims = this.computeDimensions(this.capacity);
      this.textureWidth = dims.width;
      this.textureHeight = dims.height;
      if (this.texture)
        gl.deleteTexture(this.texture);
      if (this.framebuffer)
        gl.deleteFramebuffer(this.framebuffer);
      this.create();
    }
  }, {
    key: "bindAsRenderTarget",
    value: function bindAsRenderTarget() {
      var gl = this.gl;
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.framebuffer);
      gl.viewport(0, 0, this.textureWidth, this.textureHeight);
    }
  }, {
    key: "bind",
    value: function bind(textureUnit) {
      var gl = this.gl;
      gl.activeTexture(gl.TEXTURE0 + textureUnit);
      gl.bindTexture(gl.TEXTURE_2D, this.texture);
    }
  }, {
    key: "getTexture",
    value: function getTexture() {
      return this.texture;
    }
  }, {
    key: "getTextureWidth",
    value: function getTextureWidth() {
      return this.textureWidth;
    }
  }, {
    key: "getTextureHeight",
    value: function getTextureHeight() {
      return this.textureHeight;
    }
  }, {
    key: "restore",
    value: function restore() {
      this.gl.getExtension("EXT_color_buffer_float");
      this.create();
    }
  }, {
    key: "kill",
    value: function kill() {
      var gl = this.gl;
      if (this.texture) {
        gl.deleteTexture(this.texture);
        this.texture = null;
      }
      if (this.framebuffer) {
        gl.deleteFramebuffer(this.framebuffer);
        this.framebuffer = null;
      }
    }
  }]);
}();
var EdgeDataTexture = /* @__PURE__ */ function(_DataTexture) {
  function EdgeDataTexture(gl, initialCapacity) {
    _classCallCheck(this, EdgeDataTexture);
    return _callSuper(this, EdgeDataTexture, [gl, 2, initialCapacity]);
  }
  _inherits(EdgeDataTexture, _DataTexture);
  return _createClass(EdgeDataTexture, [{
    key: "updateEdge",
    value: function updateEdge(edgeKey, sourceNodeIndex, targetNodeIndex, thickness, headLengthRatio, tailLengthRatio) {
      var pathId = arguments.length > 6 && arguments[6] !== undefined ? arguments[6] : 0;
      var headId = arguments.length > 7 && arguments[7] !== undefined ? arguments[7] : 0;
      var tailId = arguments.length > 8 && arguments[8] !== undefined ? arguments[8] : 0;
      var index = this.indexMap.get(edgeKey);
      if (index === undefined) {
        throw new Error('Edge "'.concat(edgeKey, '" not allocated in EdgeDataTexture'));
      }
      var texelBase = index * this.TEXELS_PER_ITEM * 4;
      this.data[texelBase + 0] = sourceNodeIndex;
      this.data[texelBase + 1] = targetNodeIndex;
      this.data[texelBase + 2] = thickness;
      this.data[texelBase + 3] = 0;
      this.data[texelBase + 4] = headLengthRatio;
      this.data[texelBase + 5] = tailLengthRatio;
      this.data[texelBase + 6] = pathId;
      this.data[texelBase + 7] = (headId & 15) << 4 | tailId & 15;
      this.markDirty(index);
    }
  }]);
}(DataTexture);

// node_modules/sigma/dist/sigma.esm.js
var import_is_graph2 = __toESM(require_is_graph());
function _objectWithoutPropertiesLoose(r, e) {
  if (r == null)
    return {};
  var t = {};
  for (var n in r)
    if ({}.hasOwnProperty.call(r, n)) {
      if (e.indexOf(n) !== -1)
        continue;
      t[n] = r[n];
    }
  return t;
}
function _objectWithoutProperties(e, t) {
  if (e == null)
    return {};
  var o, r, i = _objectWithoutPropertiesLoose(e, t);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    for (r = 0;r < n.length; r++)
      o = n[r], t.indexOf(o) === -1 && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]);
  }
  return i;
}
var _excluded = ["factor"];
var _excluded2 = ["factor"];
var DEFAULT_ZOOMING_RATIO = 1.5;
var DEFAULT_CAMERA_STATE = {
  x: 0.5,
  y: 0.5,
  angle: 0,
  ratio: 1
};
var Camera = /* @__PURE__ */ function(_TypedEventEmitter) {
  function Camera() {
    var _this;
    _classCallCheck(this, Camera);
    for (var _len = arguments.length, args = new Array(_len), _key = 0;_key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this = _callSuper(this, Camera, [].concat(args));
    _defineProperty(_this, "minRatio", null);
    _defineProperty(_this, "maxRatio", null);
    _defineProperty(_this, "enabled", true);
    _defineProperty(_this, "enabledZooming", true);
    _defineProperty(_this, "enabledPanning", true);
    _defineProperty(_this, "enabledRotation", true);
    _defineProperty(_this, "constrainState", null);
    _defineProperty(_this, "state", _objectSpread2({}, DEFAULT_CAMERA_STATE));
    _defineProperty(_this, "previousState", _objectSpread2({}, DEFAULT_CAMERA_STATE));
    _defineProperty(_this, "nextFrame", null);
    _defineProperty(_this, "currentAnimationFrom", null);
    _defineProperty(_this, "currentAnimationTo", null);
    _defineProperty(_this, "animationCallback", null);
    return _this;
  }
  _inherits(Camera, _TypedEventEmitter);
  return _createClass(Camera, [{
    key: "x",
    get: function get() {
      return this.state.x;
    }
  }, {
    key: "y",
    get: function get() {
      return this.state.y;
    }
  }, {
    key: "angle",
    get: function get() {
      return this.state.angle;
    }
  }, {
    key: "ratio",
    get: function get() {
      return this.state.ratio;
    }
  }, {
    key: "getState",
    value: function getState() {
      return _objectSpread2({}, this.state);
    }
  }, {
    key: "getPreviousState",
    value: function getPreviousState() {
      return _objectSpread2({}, this.previousState);
    }
  }, {
    key: "getBoundedRatio",
    value: function getBoundedRatio(ratio) {
      var r = ratio;
      if (typeof this.minRatio === "number")
        r = Math.max(r, this.minRatio);
      if (typeof this.maxRatio === "number")
        r = Math.min(r, this.maxRatio);
      return r;
    }
  }, {
    key: "validateState",
    value: function validateState(state) {
      var validatedState = this.getState();
      if (this.enabledPanning && typeof state.x === "number")
        validatedState.x = state.x;
      if (this.enabledPanning && typeof state.y === "number")
        validatedState.y = state.y;
      if (this.enabledZooming && typeof state.ratio === "number")
        validatedState.ratio = this.getBoundedRatio(state.ratio);
      if (this.enabledRotation && typeof state.angle === "number")
        validatedState.angle = state.angle;
      return this.constrainState ? this.constrainState(validatedState) : validatedState;
    }
  }, {
    key: "isAnimating",
    value: function isAnimating() {
      return this.nextFrame !== null;
    }
  }, {
    key: "setState",
    value: function setState(state) {
      if (!this.enabled)
        return this;
      var validState = this.validateState(state);
      if (shallowEqual(this.state, validState))
        return this;
      this.previousState = this.state;
      this.state = validState;
      this.emit("updated", this.getState());
      return this;
    }
  }, {
    key: "updateState",
    value: function updateState(updater) {
      this.setState(updater(this.getState()));
      return this;
    }
  }, {
    key: "animate",
    value: function animate(state, options) {
      var _this2 = this;
      if (!this.enabled)
        return Promise.resolve();
      return new Promise(function(resolve) {
        return _this2.runAnimation(state, _objectSpread2(_objectSpread2({}, ANIMATE_DEFAULTS), options), resolve);
      });
    }
  }, {
    key: "cancelAnimation",
    value: function cancelAnimation() {
      if (this.nextFrame !== null) {
        cancelAnimationFrame(this.nextFrame);
        this.nextFrame = null;
      }
      this.resolveAnimation();
      this.emitAnimationEnd(false);
      return this;
    }
  }, {
    key: "zoomIn",
    value: function zoomIn() {
      var _ref = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {}, _ref$factor = _ref.factor, factor = _ref$factor === undefined ? DEFAULT_ZOOMING_RATIO : _ref$factor, options = _objectWithoutProperties(_ref, _excluded);
      return this.animate({
        ratio: this.ratio / factor
      }, options);
    }
  }, {
    key: "zoomOut",
    value: function zoomOut() {
      var _ref2 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {}, _ref2$factor = _ref2.factor, factor = _ref2$factor === undefined ? DEFAULT_ZOOMING_RATIO : _ref2$factor, options = _objectWithoutProperties(_ref2, _excluded2);
      return this.animate({
        ratio: this.ratio * factor
      }, options);
    }
  }, {
    key: "reset",
    value: function reset(options) {
      return this.animate(DEFAULT_CAMERA_STATE, options);
    }
  }, {
    key: "runAnimation",
    value: function runAnimation(state, options, callback) {
      var _this3 = this;
      var easing = resolveEasing(options.easing);
      var start = Date.now(), initialState = this.getState(), targetState = this.validateState(state);
      var _fn = function fn() {
        if (!_this3.enabled) {
          _this3.cancelAnimation();
          return;
        }
        var t = options.duration > 0 ? (Date.now() - start) / options.duration : 1;
        if (t >= 1) {
          _this3.nextFrame = null;
          _this3.setState(targetState);
          _this3.resolveAnimation();
          _this3.emitAnimationEnd(true);
          return;
        }
        var coefficient = easing(t);
        _this3.setState({
          x: initialState.x + (targetState.x - initialState.x) * coefficient,
          y: initialState.y + (targetState.y - initialState.y) * coefficient,
          angle: initialState.angle + (targetState.angle - initialState.angle) * coefficient,
          ratio: initialState.ratio + (targetState.ratio - initialState.ratio) * coefficient
        });
        _this3.nextFrame = requestAnimationFrame(_fn);
      };
      this.cancelAnimation();
      this.currentAnimationFrom = initialState;
      this.currentAnimationTo = targetState;
      this.animationCallback = callback;
      this.emit("animationStart", {
        from: initialState,
        to: targetState
      });
      _fn();
    }
  }, {
    key: "resolveAnimation",
    value: function resolveAnimation() {
      var callback = this.animationCallback;
      this.animationCallback = null;
      if (callback)
        callback();
    }
  }, {
    key: "emitAnimationEnd",
    value: function emitAnimationEnd(completed) {
      var from = this.currentAnimationFrom;
      var to = this.currentAnimationTo;
      if (!from || !to)
        return;
      this.currentAnimationFrom = null;
      this.currentAnimationTo = null;
      this.emit("animationEnd", {
        from,
        to,
        completed
      });
    }
  }], [{
    key: "from",
    value: function from(state) {
      var camera = new Camera;
      return camera.setState(state);
    }
  }]);
}(TypedEventEmitter);
function getPosition(e, dom) {
  var bbox = dom.getBoundingClientRect();
  return {
    x: e.clientX - bbox.left,
    y: e.clientY - bbox.top
  };
}
function getMouseCoords(e, dom) {
  var res = _objectSpread2(_objectSpread2({}, getPosition(e, dom)), {}, {
    sigmaDefaultPrevented: false,
    preventSigmaDefault: function preventSigmaDefault() {
      res.sigmaDefaultPrevented = true;
    },
    original: e
  });
  return res;
}
function cleanMouseCoords(e) {
  var res = "x" in e ? e : _objectSpread2(_objectSpread2({}, e.touches[0] || e.previousTouches[0]), {}, {
    original: e.original,
    sigmaDefaultPrevented: e.sigmaDefaultPrevented,
    preventSigmaDefault: function preventSigmaDefault() {
      e.sigmaDefaultPrevented = true;
      res.sigmaDefaultPrevented = true;
    }
  });
  return res;
}
function getWheelCoords(e, dom) {
  var res = getMouseCoords(e, dom);
  res.delta = getWheelDelta(e);
  return res;
}
var MAX_TOUCHES = 2;
function getTouchesArray(touches) {
  var arr = [];
  for (var i = 0, l = Math.min(touches.length, MAX_TOUCHES);i < l; i++)
    arr.push(touches[i]);
  return arr;
}
function getTouchCoords(e, previousTouches, dom) {
  var res = {
    touches: getTouchesArray(e.touches).map(function(touch) {
      return getPosition(touch, dom);
    }),
    previousTouches: previousTouches.map(function(touch) {
      return getPosition(touch, dom);
    }),
    sigmaDefaultPrevented: false,
    preventSigmaDefault: function preventSigmaDefault() {
      res.sigmaDefaultPrevented = true;
    },
    original: e
  };
  return res;
}
function getWheelDelta(e) {
  if (typeof e.deltaY !== "undefined")
    return e.deltaY * -3 / 360;
  if (typeof e.detail !== "undefined")
    return e.detail / -9;
  throw new Error("Captor: could not extract delta from event.");
}
var Captor = /* @__PURE__ */ function(_TypedEventEmitter) {
  function Captor(container, renderer) {
    var _this;
    _classCallCheck(this, Captor);
    _this = _callSuper(this, Captor);
    _this.container = container;
    _this.renderer = renderer;
    return _this;
  }
  _inherits(Captor, _TypedEventEmitter);
  return _createClass(Captor);
}(TypedEventEmitter);
var MOUSE_SETTINGS_KEYS = ["doubleClickTimeout", "doubleClickZoomingDuration", "doubleClickZoomingRatio", "dragTimeout", "draggedEventsTolerance", "enableCameraMouseRotation", "gestureTarget", "inertiaDuration", "inertiaRatio", "zoomDuration", "zoomingRatio"];
var DEFAULT_MOUSE_SETTINGS = MOUSE_SETTINGS_KEYS.reduce(function(iter, key) {
  return _objectSpread2(_objectSpread2({}, iter), {}, _defineProperty({}, key, DEFAULT_SETTINGS[key]));
}, {});
function isTouchPointer(e) {
  return e instanceof PointerEvent && e.pointerType === "touch";
}
var MouseCaptor = /* @__PURE__ */ function(_Captor) {
  function MouseCaptor(container, renderer) {
    var _this;
    _classCallCheck(this, MouseCaptor);
    _this = _callSuper(this, MouseCaptor, [container, renderer]);
    _defineProperty(_this, "enabled", true);
    _defineProperty(_this, "draggedEvents", 0);
    _defineProperty(_this, "downStartTime", null);
    _defineProperty(_this, "lastMouseX", null);
    _defineProperty(_this, "lastMouseY", null);
    _defineProperty(_this, "isMouseDown", false);
    _defineProperty(_this, "isMoving", false);
    _defineProperty(_this, "isPanningStage", false);
    _defineProperty(_this, "movingTimeout", null);
    _defineProperty(_this, "startCameraState", null);
    _defineProperty(_this, "clicks", 0);
    _defineProperty(_this, "doubleClickTimeout", null);
    _defineProperty(_this, "isRightMouseDown", false);
    _defineProperty(_this, "startRotationAngle", null);
    _defineProperty(_this, "startCameraAngle", null);
    _defineProperty(_this, "currentWheelDirection", 0);
    _defineProperty(_this, "lastWheelAnimationId", 0);
    _defineProperty(_this, "settings", DEFAULT_MOUSE_SETTINGS);
    _this.handleRightClick = _this.handleRightClick.bind(_this);
    _this.handleDown = _this.handleDown.bind(_this);
    _this.handleUp = _this.handleUp.bind(_this);
    _this.handleMove = _this.handleMove.bind(_this);
    _this.handleWheel = _this.handleWheel.bind(_this);
    _this.handleLeave = _this.handleLeave.bind(_this);
    _this.handleEnter = _this.handleEnter.bind(_this);
    container.addEventListener("contextmenu", _this.handleRightClick, {
      capture: false
    });
    container.addEventListener("pointerdown", _this.handleDown, {
      capture: false
    });
    container.addEventListener("wheel", _this.handleWheel, {
      capture: false,
      passive: false
    });
    container.addEventListener("pointerleave", _this.handleLeave, {
      capture: false
    });
    container.addEventListener("pointerenter", _this.handleEnter, {
      capture: false
    });
    document.addEventListener("pointermove", _this.handleMove, {
      capture: false
    });
    document.addEventListener("pointerup", _this.handleUp, {
      capture: false
    });
    return _this;
  }
  _inherits(MouseCaptor, _Captor);
  return _createClass(MouseCaptor, [{
    key: "kill",
    value: function kill() {
      var container = this.container;
      container.removeEventListener("contextmenu", this.handleRightClick);
      container.removeEventListener("pointerdown", this.handleDown);
      container.removeEventListener("wheel", this.handleWheel);
      container.removeEventListener("pointerleave", this.handleLeave);
      container.removeEventListener("pointerenter", this.handleEnter);
      document.removeEventListener("pointermove", this.handleMove);
      document.removeEventListener("pointerup", this.handleUp);
    }
  }, {
    key: "handleClick",
    value: function handleClick(e) {
      var _this2 = this;
      if (!this.enabled)
        return;
      this.clicks++;
      if (this.clicks === 2) {
        this.clicks = 0;
        if (typeof this.doubleClickTimeout === "number") {
          clearTimeout(this.doubleClickTimeout);
          this.doubleClickTimeout = null;
        }
        return this.handleDoubleClick(e);
      }
      setTimeout(function() {
        _this2.clicks = 0;
        _this2.doubleClickTimeout = null;
      }, this.settings.doubleClickTimeout);
      if (this.draggedEvents < this.settings.draggedEventsTolerance)
        this.emit("click", getMouseCoords(e, this.container));
    }
  }, {
    key: "handleRightClick",
    value: function handleRightClick(e) {
      if (!this.enabled)
        return;
      if (this.settings.enableCameraMouseRotation) {
        e.preventDefault();
      }
      this.emit("rightClick", getMouseCoords(e, this.container));
    }
  }, {
    key: "handleDoubleClick",
    value: function handleDoubleClick(e) {
      if (!this.enabled)
        return;
      e.preventDefault();
      e.stopPropagation();
      var mouseCoords = getMouseCoords(e, this.container);
      this.emit("doubleClick", mouseCoords);
      if (mouseCoords.sigmaDefaultPrevented)
        return;
      var camera = this.renderer.getCamera();
      var newRatio = camera.getBoundedRatio(camera.getState().ratio / this.settings.doubleClickZoomingRatio);
      camera.animate(this.renderer.getViewportZoomedState(getPosition(e, this.container), newRatio), {
        easing: "quadraticInOut",
        duration: this.settings.doubleClickZoomingDuration
      });
    }
  }, {
    key: "handleDown",
    value: function handleDown(e) {
      if (!this.enabled || isTouchPointer(e))
        return;
      if (e.button === 0) {
        this.startCameraState = this.renderer.getCamera().getState();
        var _getPosition = getPosition(e, this.container), { x, y } = _getPosition;
        this.lastMouseX = x;
        this.lastMouseY = y;
        this.draggedEvents = 0;
        this.downStartTime = Date.now();
        this.isMouseDown = true;
      }
      if (e.button === 2 && this.settings.enableCameraMouseRotation) {
        var _getPosition2 = getPosition(e, this.container), { x: _x, y: _y } = _getPosition2;
        var centerX = this.container.offsetWidth / 2;
        var centerY = this.container.offsetHeight / 2;
        this.startRotationAngle = Math.atan2(_y - centerY, _x - centerX);
        this.startCameraAngle = this.renderer.getCamera().getState().angle;
        this.isRightMouseDown = true;
      }
      this.emit("mousedown", getMouseCoords(e, this.container));
    }
  }, {
    key: "handleUp",
    value: function handleUp(e) {
      var _this3 = this;
      if (!this.enabled || isTouchPointer(e) || !this.isMouseDown && !this.isRightMouseDown)
        return;
      if (this.isRightMouseDown) {
        this.isRightMouseDown = false;
        this.startRotationAngle = null;
        this.startCameraAngle = null;
        this.emit("mouseup", getMouseCoords(e, this.container));
        return;
      }
      var camera = this.renderer.getCamera();
      this.isMouseDown = false;
      if (this.isPanningStage) {
        this.isPanningStage = false;
        this.renderer._setPanning(false);
      }
      if (typeof this.movingTimeout === "number") {
        clearTimeout(this.movingTimeout);
        this.movingTimeout = null;
      }
      var _getPosition3 = getPosition(e, this.container), { x, y } = _getPosition3;
      var cameraState = camera.getState(), previousCameraState = camera.getPreviousState();
      if (this.isMoving) {
        camera.animate({
          x: cameraState.x + this.settings.inertiaRatio * (cameraState.x - previousCameraState.x),
          y: cameraState.y + this.settings.inertiaRatio * (cameraState.y - previousCameraState.y)
        }, {
          duration: this.settings.inertiaDuration,
          easing: "quadraticOut"
        });
      } else if (this.lastMouseX !== x || this.lastMouseY !== y) {
        camera.setState({
          x: cameraState.x,
          y: cameraState.y
        });
      }
      this.isMoving = false;
      setTimeout(function() {
        var shouldRefresh = _this3.draggedEvents > 0;
        _this3.draggedEvents = 0;
        var shouldRestoreDeferredRendering = _this3.renderer.getSetting("hideEdgesOnMove") || _this3.renderer.getSetting("hideLabelsOnMove");
        if (shouldRefresh && shouldRestoreDeferredRendering)
          _this3.renderer.refresh();
      }, 0);
      this.emit("mouseup", getMouseCoords(e, this.container));
      if (e.target === this.container || e.composedPath()[0] === this.container)
        this.handleClick(e);
    }
  }, {
    key: "handleMove",
    value: function handleMove(e) {
      var _this4 = this;
      if (!this.enabled || isTouchPointer(e))
        return;
      var mouseCoords = getMouseCoords(e, this.container);
      this.emit("mousemovebody", mouseCoords);
      if (e.target === this.container || e.composedPath()[0] === this.container) {
        this.emit("mousemove", mouseCoords);
      }
      if (this.isMouseDown) {
        this.draggedEvents++;
      }
      if (mouseCoords.sigmaDefaultPrevented)
        return;
      if (this.isMouseDown) {
        this.isMoving = true;
        if (typeof this.movingTimeout === "number") {
          clearTimeout(this.movingTimeout);
        }
        this.movingTimeout = window.setTimeout(function() {
          _this4.movingTimeout = null;
          _this4.isMoving = false;
        }, this.settings.dragTimeout);
        var camera = this.renderer.getCamera();
        var _getPosition4 = getPosition(e, this.container), { x: eX, y: eY } = _getPosition4;
        var lastMouse = this.renderer.viewportToFramedGraph({
          x: this.lastMouseX,
          y: this.lastMouseY
        });
        var mouse = this.renderer.viewportToFramedGraph({
          x: eX,
          y: eY
        });
        var offsetX = lastMouse.x - mouse.x, offsetY = lastMouse.y - mouse.y;
        var cameraState = camera.getState();
        var x = cameraState.x + offsetX, y = cameraState.y + offsetY;
        if (!this.isPanningStage) {
          this.isPanningStage = true;
          this.renderer._setPanning(true);
        }
        camera.setState({
          x,
          y
        });
        this.lastMouseX = eX;
        this.lastMouseY = eY;
        e.preventDefault();
        e.stopPropagation();
      }
      if (this.isRightMouseDown) {
        var _getPosition5 = getPosition(e, this.container), { x: _eX, y: _eY } = _getPosition5;
        var centerX = this.container.offsetWidth / 2;
        var centerY = this.container.offsetHeight / 2;
        var currentAngle = Math.atan2(_eY - centerY, _eX - centerX);
        var angleDiff = currentAngle - this.startRotationAngle;
        var _camera = this.renderer.getCamera();
        _camera.setState({
          angle: this.startCameraAngle + angleDiff
        });
        e.preventDefault();
        e.stopPropagation();
      }
    }
  }, {
    key: "handleLeave",
    value: function handleLeave(e) {
      if (isTouchPointer(e))
        return;
      this.emit("mouseleave", getMouseCoords(e, this.container));
    }
  }, {
    key: "handleEnter",
    value: function handleEnter(e) {
      if (isTouchPointer(e))
        return;
      this.emit("mouseenter", getMouseCoords(e, this.container));
    }
  }, {
    key: "handleWheel",
    value: function handleWheel(e) {
      var _this5 = this;
      var camera = this.renderer.getCamera();
      if (!this.enabled || !camera.enabledZooming)
        return;
      var wheelCoords = getWheelCoords(e, this.container);
      this.emit("wheel", wheelCoords);
      if (wheelCoords.sigmaDefaultPrevented)
        return;
      var gestureTarget = this.settings.gestureTarget;
      if (gestureTarget === "page")
        return;
      if (gestureTarget === "shared" && !e.ctrlKey && !e.metaKey) {
        this.renderer._showGestureHint("wheel");
        return;
      }
      var delta = getWheelDelta(e);
      if (!delta)
        return;
      e.preventDefault();
      e.stopPropagation();
      var currentRatio = camera.getState().ratio;
      var ratioDiff = delta > 0 ? 1 / this.settings.zoomingRatio : this.settings.zoomingRatio;
      var newRatio = camera.getBoundedRatio(currentRatio * ratioDiff);
      var wheelDirection = delta > 0 ? 1 : -1;
      var now = Date.now();
      if (currentRatio === newRatio)
        return;
      if (this.currentWheelDirection === wheelDirection && this.lastWheelTriggerTime && now - this.lastWheelTriggerTime < this.settings.zoomDuration / 5) {
        return;
      }
      var animationId = ++this.lastWheelAnimationId;
      camera.animate(this.renderer.getViewportZoomedState(getPosition(e, this.container), newRatio), {
        easing: "quadraticOut",
        duration: this.settings.zoomDuration
      }).then(function() {
        if (_this5.lastWheelAnimationId === animationId)
          _this5.currentWheelDirection = 0;
      });
      this.currentWheelDirection = wheelDirection;
      this.lastWheelTriggerTime = now;
    }
  }, {
    key: "setSettings",
    value: function setSettings(settings) {
      this.settings = settings;
    }
  }]);
}(Captor);
var TOUCH_SETTINGS_KEYS = ["dragTimeout", "gestureTarget", "inertiaDuration", "inertiaRatio", "doubleClickTimeout", "doubleClickZoomingRatio", "doubleClickZoomingDuration", "tapMoveTolerance"];
var DEFAULT_TOUCH_SETTINGS = TOUCH_SETTINGS_KEYS.reduce(function(iter, key) {
  return _objectSpread2(_objectSpread2({}, iter), {}, _defineProperty({}, key, DEFAULT_SETTINGS[key]));
}, {});
var TouchCaptor = /* @__PURE__ */ function(_Captor) {
  function TouchCaptor(container, renderer) {
    var _this;
    _classCallCheck(this, TouchCaptor);
    _this = _callSuper(this, TouchCaptor, [container, renderer]);
    _defineProperty(_this, "enabled", true);
    _defineProperty(_this, "isMoving", false);
    _defineProperty(_this, "hasMoved", false);
    _defineProperty(_this, "isPanningStage", false);
    _defineProperty(_this, "isZoomingStage", false);
    _defineProperty(_this, "touchMode", 0);
    _defineProperty(_this, "startTouchesPositions", []);
    _defineProperty(_this, "lastTouches", []);
    _defineProperty(_this, "lastTap", null);
    _defineProperty(_this, "settings", DEFAULT_TOUCH_SETTINGS);
    _this.handleStart = _this.handleStart.bind(_this);
    _this.handleLeave = _this.handleLeave.bind(_this);
    _this.handleMove = _this.handleMove.bind(_this);
    container.addEventListener("touchstart", _this.handleStart, {
      capture: false
    });
    container.addEventListener("touchcancel", _this.handleLeave, {
      capture: false
    });
    document.addEventListener("touchend", _this.handleLeave, {
      capture: false,
      passive: false
    });
    document.addEventListener("touchmove", _this.handleMove, {
      capture: false,
      passive: false
    });
    return _this;
  }
  _inherits(TouchCaptor, _Captor);
  return _createClass(TouchCaptor, [{
    key: "kill",
    value: function kill() {
      var container = this.container;
      container.removeEventListener("touchstart", this.handleStart);
      container.removeEventListener("touchcancel", this.handleLeave);
      document.removeEventListener("touchend", this.handleLeave);
      document.removeEventListener("touchmove", this.handleMove);
    }
  }, {
    key: "getDimensions",
    value: function getDimensions() {
      return {
        width: this.container.offsetWidth,
        height: this.container.offsetHeight
      };
    }
  }, {
    key: "doesCapture",
    value: function doesCapture(touchCount) {
      var gestureTarget = this.settings.gestureTarget;
      if (gestureTarget === "graph")
        return true;
      if (gestureTarget === "page")
        return false;
      return touchCount >= 2;
    }
  }, {
    key: "syncStageFlags",
    value: function syncStageFlags() {
      var shouldPan = this.touchMode === 1 && this.hasMoved;
      var shouldZoom = this.touchMode === 2;
      if (shouldPan !== this.isPanningStage) {
        this.isPanningStage = shouldPan;
        this.renderer._setPanning(shouldPan);
      }
      if (shouldZoom !== this.isZoomingStage) {
        this.isZoomingStage = shouldZoom;
        this.renderer._setZooming(shouldZoom);
      }
    }
  }, {
    key: "handleStart",
    value: function handleStart(e) {
      var _this2 = this;
      if (!this.enabled)
        return;
      var touches = getTouchesArray(e.touches);
      this.touchMode = touches.length;
      this.startCameraState = this.renderer.getCamera().getState();
      this.startTouchesPositions = touches.map(function(touch) {
        return getPosition(touch, _this2.container);
      });
      if (this.touchMode === 2) {
        var _this$startTouchesPos = _slicedToArray(this.startTouchesPositions, 2), _this$startTouchesPos2 = _this$startTouchesPos[0], { x: x0, y: y0 } = _this$startTouchesPos2, _this$startTouchesPos3 = _this$startTouchesPos[1], { x: x1, y: y1 } = _this$startTouchesPos3;
        this.startTouchesAngle = Math.atan2(y1 - y0, x1 - x0);
        this.startTouchesDistance = Math.sqrt(Math.pow(x1 - x0, 2) + Math.pow(y1 - y0, 2));
      }
      this.syncStageFlags();
      this.emit("touchdown", getTouchCoords(e, this.lastTouches, this.container));
      this.lastTouches = touches;
      this.lastTouchesPositions = this.startTouchesPositions;
      if (e.cancelable && (this.doesCapture(e.touches.length) || this.renderer._hasNodeDrag()))
        e.preventDefault();
    }
  }, {
    key: "handleLeave",
    value: function handleLeave(e) {
      if (!this.enabled || !this.startTouchesPositions.length)
        return;
      if (e.cancelable && this.doesCapture(this.touchMode))
        e.preventDefault();
      if (this.movingTimeout) {
        this.isMoving = false;
        clearTimeout(this.movingTimeout);
      }
      switch (this.touchMode) {
        case 2:
          if (e.touches.length === 1) {
            this.handleStart(e);
            break;
          }
        case 1:
          if (this.isMoving) {
            var camera = this.renderer.getCamera();
            var cameraState = camera.getState(), previousCameraState = camera.getPreviousState();
            camera.animate({
              x: cameraState.x + this.settings.inertiaRatio * (cameraState.x - previousCameraState.x),
              y: cameraState.y + this.settings.inertiaRatio * (cameraState.y - previousCameraState.y)
            }, {
              duration: this.settings.inertiaDuration,
              easing: "quadraticOut"
            });
          }
          this.hasMoved = false;
          this.isMoving = false;
          this.touchMode = 0;
          break;
      }
      this.syncStageFlags();
      this.emit("touchup", getTouchCoords(e, this.lastTouches, this.container));
      if (!e.touches.length) {
        var position = getPosition(this.lastTouches[0], this.container);
        var downPosition = this.startTouchesPositions[0];
        var dSquare = Math.pow(position.x - downPosition.x, 2) + Math.pow(position.y - downPosition.y, 2);
        if (!e.touches.length && dSquare < Math.pow(this.settings.tapMoveTolerance, 2)) {
          if (this.lastTap && Date.now() - this.lastTap.time < this.settings.doubleClickTimeout) {
            var touchCoords = getTouchCoords(e, this.lastTouches, this.container);
            this.emit("doubletap", touchCoords);
            this.lastTap = null;
            if (!touchCoords.sigmaDefaultPrevented && this.settings.gestureTarget !== "page") {
              var _camera = this.renderer.getCamera();
              var newRatio = _camera.getBoundedRatio(_camera.getState().ratio / this.settings.doubleClickZoomingRatio);
              _camera.animate(this.renderer.getViewportZoomedState(position, newRatio), {
                easing: "quadraticInOut",
                duration: this.settings.doubleClickZoomingDuration
              });
            }
          } else {
            var _touchCoords = getTouchCoords(e, this.lastTouches, this.container);
            this.emit("tap", _touchCoords);
            this.lastTap = {
              time: Date.now(),
              position: _touchCoords.touches[0] || _touchCoords.previousTouches[0]
            };
          }
        }
      }
      this.lastTouches = getTouchesArray(e.touches);
      this.startTouchesPositions = [];
    }
  }, {
    key: "handleMove",
    value: function handleMove(e) {
      var _this3 = this;
      if (!this.enabled || !this.startTouchesPositions.length)
        return;
      var captured = this.doesCapture(e.touches.length);
      if (captured)
        e.preventDefault();
      var touches = getTouchesArray(e.touches);
      var touchesPositions = touches.map(function(touch) {
        return getPosition(touch, _this3.container);
      });
      var lastTouches = this.lastTouches;
      this.lastTouches = touches;
      this.lastTouchesPositions = touchesPositions;
      var touchCoords = getTouchCoords(e, lastTouches, this.container);
      this.emit("touchmove", touchCoords);
      if (touchCoords.sigmaDefaultPrevented)
        return;
      this.hasMoved || (this.hasMoved = touchesPositions.some(function(position, idx) {
        var startPosition = _this3.startTouchesPositions[idx];
        return startPosition && (position.x !== startPosition.x || position.y !== startPosition.y);
      }));
      if (!this.hasMoved) {
        return;
      }
      if (!captured) {
        if (this.settings.gestureTarget === "shared")
          this.renderer._showGestureHint("touch");
        return;
      }
      this.isMoving = true;
      this.syncStageFlags();
      if (this.movingTimeout)
        clearTimeout(this.movingTimeout);
      this.movingTimeout = window.setTimeout(function() {
        _this3.isMoving = false;
      }, this.settings.dragTimeout);
      var camera = this.renderer.getCamera();
      var startCameraState = this.startCameraState;
      var padding = this.renderer.getSetting("stagePadding");
      switch (this.touchMode) {
        case 1: {
          var _this$renderer$viewpo = this.renderer.viewportToFramedGraph((this.startTouchesPositions || [])[0]), { x: xStart, y: yStart } = _this$renderer$viewpo;
          var _this$renderer$viewpo2 = this.renderer.viewportToFramedGraph(touchesPositions[0]), { x, y } = _this$renderer$viewpo2;
          camera.setState({
            x: startCameraState.x + xStart - x,
            y: startCameraState.y + yStart - y
          });
          break;
        }
        case 2: {
          var newCameraState = {
            x: 0.5,
            y: 0.5,
            angle: 0,
            ratio: 1
          };
          var _touchesPositions$ = touchesPositions[0], { x: x0, y: y0 } = _touchesPositions$;
          var _touchesPositions$2 = touchesPositions[1], { x: x1, y: y1 } = _touchesPositions$2;
          var angleDiff = Math.atan2(y1 - y0, x1 - x0) - this.startTouchesAngle;
          var ratioDiff = Math.hypot(y1 - y0, x1 - x0) / this.startTouchesDistance;
          var newRatio = camera.getBoundedRatio(startCameraState.ratio / ratioDiff);
          newCameraState.ratio = newRatio;
          newCameraState.angle = startCameraState.angle + angleDiff;
          var dimensions = this.getDimensions();
          var touchGraphPosition = this.renderer.viewportToFramedGraph((this.startTouchesPositions || [])[0], {
            cameraState: startCameraState
          });
          var smallestDimension = Math.min(dimensions.width, dimensions.height) - 2 * padding;
          var dx = smallestDimension / dimensions.width;
          var dy = smallestDimension / dimensions.height;
          var ratio = newRatio / smallestDimension;
          var _x = x0 - smallestDimension / 2 / dx;
          var _y = y0 - smallestDimension / 2 / dy;
          var _rotateVec = rotateVec2({
            x: _x,
            y: _y
          }, newCameraState.angle);
          _x = _rotateVec.x;
          _y = _rotateVec.y;
          newCameraState.x = touchGraphPosition.x - _x * ratio;
          newCameraState.y = touchGraphPosition.y + _y * ratio;
          camera.setState(newCameraState);
          break;
        }
      }
    }
  }, {
    key: "setSettings",
    value: function setSettings(settings) {
      this.settings = settings;
    }
  }]);
}(Captor);
var DragManager = /* @__PURE__ */ function() {
  function DragManager(graph, viewportToGraph, setNodesState, emit) {
    _classCallCheck(this, DragManager);
    _defineProperty(this, "pendingNode", null);
    _defineProperty(this, "session", null);
    this.graph = graph;
    this.viewportToGraph = viewportToGraph;
    this.setNodesState = setNodesState;
    this.emit = emit;
  }
  return _createClass(DragManager, [{
    key: "start",
    value: function start(node, event, getDraggedNodes, xAttr, yAttr) {
      var allNodes = getDraggedNodes(node);
      var cancelled = false;
      this.emit("nodeDragStart", {
        node,
        allDraggedNodes: allNodes,
        event,
        preventSigmaDefault: function preventSigmaDefault() {
          cancelled = true;
        }
      });
      if (cancelled)
        return false;
      var startNodePositions = new Map;
      var _iterator = _createForOfIteratorHelper(allNodes), _step;
      try {
        for (_iterator.s();!(_step = _iterator.n()).done; ) {
          var n = _step.value;
          startNodePositions.set(n, {
            x: this.graph.getNodeAttribute(n, xAttr),
            y: this.graph.getNodeAttribute(n, yAttr)
          });
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      this.session = {
        node,
        allNodes,
        startPosition: this.viewportToGraph(event),
        startNodePositions,
        xAttr,
        yAttr
      };
      this.setNodesState(allNodes, {
        isDragged: true
      });
      return true;
    }
  }, {
    key: "applyMove",
    value: function applyMove(event, dragPositionToAttributes) {
      var _ref = this.session, { allNodes, startNodePositions, startPosition, xAttr, yAttr } = _ref;
      var currentPosition = this.viewportToGraph(event);
      var totalDelta = {
        x: currentPosition.x - startPosition.x,
        y: currentPosition.y - startPosition.y
      };
      var _iterator2 = _createForOfIteratorHelper(allNodes), _step2;
      try {
        for (_iterator2.s();!(_step2 = _iterator2.n()).done; ) {
          var n = _step2.value;
          var startPos = startNodePositions.get(n);
          if (!startPos || !this.graph.hasNode(n))
            continue;
          var newPosition = {
            x: startPos.x + totalDelta.x,
            y: startPos.y + totalDelta.y
          };
          if (dragPositionToAttributes) {
            this.graph.mergeNodeAttributes(n, dragPositionToAttributes(newPosition, n));
          } else {
            this.graph.setNodeAttribute(n, xAttr, newPosition.x);
            this.graph.setNodeAttribute(n, yAttr, newPosition.y);
          }
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
    }
  }, {
    key: "end",
    value: function end() {
      this.pendingNode = null;
      if (!this.session)
        return null;
      var _this$session = this.session, { node, allNodes } = _this$session;
      this.setNodesState(allNodes, {
        isDragged: false
      });
      this.session = null;
      return {
        node,
        allNodes
      };
    }
  }, {
    key: "removeNode",
    value: function removeNode(key) {
      if (key === this.pendingNode)
        this.pendingNode = null;
      if (!this.session)
        return;
      if (this.session.node === key) {
        this.setNodesState(this.session.allNodes, {
          isDragged: false
        });
        this.session = null;
      } else if (this.session.allNodes.includes(key)) {
        this.session.allNodes = this.session.allNodes.filter(function(n) {
          return n !== key;
        });
        this.session.startNodePositions["delete"](key);
      }
    }
  }, {
    key: "clear",
    value: function clear() {
      this.pendingNode = null;
      this.session = null;
    }
  }]);
}();
function groupKey(source, target) {
  return source < target ? "".concat(source, "\x00").concat(target) : "".concat(target, "\x00").concat(source);
}
var EdgeGroupIndex = /* @__PURE__ */ function() {
  function EdgeGroupIndex(graph, onGroupChanged) {
    _classCallCheck(this, EdgeGroupIndex);
    _defineProperty(this, "groups", new Map);
    _defineProperty(this, "edgeToGroupKey", new Map);
    this.graph = graph;
    this.onGroupChanged = onGroupChanged;
  }
  return _createClass(EdgeGroupIndex, [{
    key: "getGroupKey",
    value: function getGroupKey(edge) {
      return groupKey(this.graph.source(edge), this.graph.target(edge));
    }
  }, {
    key: "sortGroup",
    value: function sortGroup(group, groupKey) {
      var _this = this;
      var canonicalSource = groupKey.split("\x00")[0];
      group.sort(function(a, b) {
        var aForward = _this.graph.source(a) === canonicalSource || !_this.graph.isDirected(a) ? 0 : 1;
        var bForward = _this.graph.source(b) === canonicalSource || !_this.graph.isDirected(b) ? 0 : 1;
        return aForward - bForward;
      });
    }
  }, {
    key: "register",
    value: function register(edge) {
      var groupKey = this.getGroupKey(edge);
      var group = this.groups.get(groupKey);
      if (!group) {
        group = [];
        this.groups.set(groupKey, group);
      }
      if (!group.includes(edge))
        group.push(edge);
      this.edgeToGroupKey.set(edge, groupKey);
      if (group.length > 1)
        this.sortGroup(group, groupKey);
      this.onGroupChanged(group, group.length);
    }
  }, {
    key: "unregister",
    value: function unregister(edge) {
      var groupKey = this.edgeToGroupKey.get(edge);
      if (!groupKey)
        return;
      this.edgeToGroupKey["delete"](edge);
      var group = this.groups.get(groupKey);
      if (!group)
        return;
      var idx = group.indexOf(edge);
      if (idx !== -1)
        group.splice(idx, 1);
      if (group.length === 0) {
        this.groups["delete"](groupKey);
      } else {
        this.onGroupChanged(group, group.length);
      }
    }
  }, {
    key: "getGroup",
    value: function getGroup(edge) {
      var _this$groups$get;
      var groupKey = this.edgeToGroupKey.get(edge);
      if (!groupKey)
        return [];
      return (_this$groups$get = this.groups.get(groupKey)) !== null && _this$groups$get !== undefined ? _this$groups$get : [];
    }
  }, {
    key: "getSiblings",
    value: function getSiblings(edge) {
      return this.getGroup(edge).filter(function(e) {
        return e !== edge;
      });
    }
  }, {
    key: "rebuild",
    value: function rebuild() {
      var _this2 = this;
      this.groups.clear();
      this.edgeToGroupKey.clear();
      this.graph.forEachEdge(function(edge, _attributes, source, target) {
        var key = groupKey(source, target);
        var group = _this2.groups.get(key);
        if (!group) {
          group = [];
          _this2.groups.set(key, group);
        }
        group.push(edge);
        _this2.edgeToGroupKey.set(edge, key);
      });
      var _iterator = _createForOfIteratorHelper(this.groups), _step;
      try {
        for (_iterator.s();!(_step = _iterator.n()).done; ) {
          var _step$value = _slicedToArray(_step.value, 2), key = _step$value[0], group = _step$value[1];
          if (group.length > 1)
            this.sortGroup(group, key);
          this.onGroupChanged(group, group.length);
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
    }
  }, {
    key: "clear",
    value: function clear() {
      this.groups.clear();
      this.edgeToGroupKey.clear();
    }
  }]);
}();
function resolveLabelMode(setting, interaction) {
  var _setting$default;
  if (setting === false || setting === "extend" || setting === "separate")
    return setting;
  var explicit = setting[interaction];
  if (explicit !== undefined)
    return explicit;
  return (_setting$default = setting["default"]) !== null && _setting$default !== undefined ? _setting$default : false;
}
function hasAnyEnabled(setting) {
  if (setting === false)
    return false;
  if (setting === "extend" || setting === "separate")
    return true;
  return Object.values(setting).some(function(s) {
    return s === "extend" || s === "separate";
  });
}
function hasAnySeparate(setting) {
  if (setting === "separate")
    return true;
  if (setting === false || setting === "extend")
    return false;
  if (setting["default"] === "separate")
    return true;
  return Object.values(setting).includes("separate");
}
var KIND_REGISTRY = {
  node: {
    parent: null,
    eventSuffix: "Node",
    payloadKey: "node",
    isEnabled: function isEnabled() {
      return true;
    },
    writesPickingThisFrame: function writesPickingThisFrame() {
      return true;
    },
    setHover: function setHover(i, k, on) {
      return i.setNodeState(k, {
        isHovered: on
      });
    },
    getCursor: function getCursor(i, k) {
      var _i$nodeDataCache$k;
      return (_i$nodeDataCache$k = i.nodeDataCache[k]) === null || _i$nodeDataCache$k === undefined ? undefined : _i$nodeDataCache$k.cursor;
    },
    isHitValid: function isHitValid(i, k) {
      var _i$nodeDataCache$k2;
      return ((_i$nodeDataCache$k2 = i.nodeDataCache[k]) === null || _i$nodeDataCache$k2 === undefined ? undefined : _i$nodeDataCache$k2.visibility) !== "hidden";
    }
  },
  edge: {
    parent: null,
    eventSuffix: "Edge",
    payloadKey: "edge",
    isEnabled: function isEnabled(internals) {
      return !!internals.settings.enableEdgeEvents;
    },
    writesPickingThisFrame: function writesPickingThisFrame(internals) {
      return !!internals.settings.enableEdgeEvents;
    },
    setHover: function setHover(internals, k, on) {
      return internals.setEdgeState(k, {
        isHovered: on
      });
    },
    getCursor: function getCursor(internals, k) {
      var _internals$edgeDataCa;
      return (_internals$edgeDataCa = internals.edgeDataCache[k]) === null || _internals$edgeDataCa === undefined ? undefined : _internals$edgeDataCa.cursor;
    }
  },
  nodeLabel: {
    parent: "node",
    eventSuffix: "NodeLabel",
    payloadKey: "node",
    isEnabled: function isEnabled(internals) {
      return hasAnySeparate(internals.settings.nodeLabelEvents);
    },
    writesPickingThisFrame: function writesPickingThisFrame(internals) {
      return hasAnyEnabled(internals.settings.nodeLabelEvents);
    },
    setHover: function setHover(internals, k, on) {
      return internals.setNodeState(k, {
        isLabelHovered: on
      });
    },
    getCursor: function getCursor(internals, k) {
      var _internals$nodeDataCa;
      return (_internals$nodeDataCa = internals.nodeDataCache[k]) === null || _internals$nodeDataCa === undefined ? undefined : _internals$nodeDataCa.labelCursor;
    },
    resolveForVerb: function resolveForVerb(hit, verb, internals) {
      var mode = resolveLabelMode(internals.settings.nodeLabelEvents, verb);
      if (mode === false)
        return null;
      if (mode === "extend")
        return {
          kind: "node",
          key: hit.key
        };
      return hit;
    }
  },
  edgeLabel: {
    parent: "edge",
    eventSuffix: "EdgeLabel",
    payloadKey: "edge",
    isEnabled: function isEnabled(internals) {
      return hasAnySeparate(internals.settings.edgeLabelEvents);
    },
    writesPickingThisFrame: function writesPickingThisFrame(internals) {
      return hasAnyEnabled(internals.settings.edgeLabelEvents);
    },
    setHover: function setHover(internals, k, on) {
      return internals.setEdgeState(k, {
        isLabelHovered: on
      });
    },
    getCursor: function getCursor(internals, k) {
      var _internals$edgeDataCa2;
      return (_internals$edgeDataCa2 = internals.edgeDataCache[k]) === null || _internals$edgeDataCa2 === undefined ? undefined : _internals$edgeDataCa2.labelCursor;
    },
    resolveForVerb: function resolveForVerb(hit, verb, internals) {
      var mode = resolveLabelMode(internals.settings.edgeLabelEvents, verb);
      if (mode === false)
        return null;
      if (mode === "extend")
        return {
          kind: "edge",
          key: hit.key
        };
      return hit;
    }
  }
};
var KIND_NAMES = ["node", "edge", "nodeLabel", "edgeLabel"];
function createPickingState() {
  return {
    lookup: [null],
    idsByKind: {
      node: new Map,
      edge: new Map,
      nodeLabel: new Map,
      edgeLabel: new Map
    },
    nextId: 1
  };
}
function pickingIdOf(state, kind, key) {
  var _state$idsByKind$kind;
  return (_state$idsByKind$kind = state.idsByKind[kind].get(key)) !== null && _state$idsByKind$kind !== undefined ? _state$idsByKind$kind : 0;
}
function resetKind(state, kind) {
  var _iterator = _createForOfIteratorHelper(KIND_NAMES), _step;
  try {
    for (_iterator.s();!(_step = _iterator.n()).done; ) {
      var k = _step.value;
      if (k === kind || KIND_REGISTRY[k].parent === kind) {
        var _iterator3 = _createForOfIteratorHelper(state.idsByKind[k].values()), _step3;
        try {
          for (_iterator3.s();!(_step3 = _iterator3.n()).done; ) {
            var id = _step3.value;
            state.lookup[id] = null;
          }
        } catch (err) {
          _iterator3.e(err);
        } finally {
          _iterator3.f();
        }
        state.idsByKind[k] = new Map;
      }
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  var start = 1;
  var _iterator2 = _createForOfIteratorHelper(KIND_NAMES), _step2;
  try {
    for (_iterator2.s();!(_step2 = _iterator2.n()).done; ) {
      var _k = _step2.value;
      if (_k === kind)
        break;
      start += state.idsByKind[_k].size;
    }
  } catch (err) {
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
  state.nextId = start;
}
function registerItem(state, kind, key) {
  var id = state.nextId++;
  state.idsByKind[kind].set(key, id);
  state.lookup[id] = {
    kind,
    key
  };
  return id;
}
function unregisterItem(state, kind, key) {
  for (var _i = 0, _kindsDependingOn = kindsDependingOn(kind);_i < _kindsDependingOn.length; _i++) {
    var k = _kindsDependingOn[_i];
    var id = state.idsByKind[k].get(key);
    if (id === undefined)
      continue;
    state.lookup[id] = null;
    state.idsByKind[k]["delete"](key);
  }
}
function allocateLabelIds(state, i) {
  var _iterator4 = _createForOfIteratorHelper(KIND_NAMES), _step4;
  try {
    for (_iterator4.s();!(_step4 = _iterator4.n()).done; ) {
      var name = _step4.value;
      if (KIND_REGISTRY[name].parent === null)
        continue;
      var _iterator7 = _createForOfIteratorHelper(state.idsByKind[name].values()), _step7;
      try {
        for (_iterator7.s();!(_step7 = _iterator7.n()).done; ) {
          var id = _step7.value;
          state.lookup[id] = null;
        }
      } catch (err) {
        _iterator7.e(err);
      } finally {
        _iterator7.f();
      }
      state.idsByKind[name] = new Map;
    }
  } catch (err) {
    _iterator4.e(err);
  } finally {
    _iterator4.f();
  }
  state.nextId = 1;
  var _iterator5 = _createForOfIteratorHelper(KIND_NAMES), _step5;
  try {
    for (_iterator5.s();!(_step5 = _iterator5.n()).done; ) {
      var _name = _step5.value;
      if (KIND_REGISTRY[_name].parent !== null)
        continue;
      var _iterator8 = _createForOfIteratorHelper(state.idsByKind[_name].values()), _step8;
      try {
        for (_iterator8.s();!(_step8 = _iterator8.n()).done; ) {
          var _id = _step8.value;
          if (_id >= state.nextId)
            state.nextId = _id + 1;
        }
      } catch (err) {
        _iterator8.e(err);
      } finally {
        _iterator8.f();
      }
    }
  } catch (err) {
    _iterator5.e(err);
  } finally {
    _iterator5.f();
  }
  var _iterator6 = _createForOfIteratorHelper(KIND_NAMES), _step6;
  try {
    for (_iterator6.s();!(_step6 = _iterator6.n()).done; ) {
      var _name2 = _step6.value;
      var entry = KIND_REGISTRY[_name2];
      if (entry.parent === null || !entry.isEnabled(i))
        continue;
      var _iterator9 = _createForOfIteratorHelper(state.idsByKind[entry.parent].keys()), _step9;
      try {
        for (_iterator9.s();!(_step9 = _iterator9.n()).done; ) {
          var parentKey = _step9.value;
          state.idsByKind[_name2].set(parentKey, state.nextId);
          state.lookup[state.nextId] = {
            kind: _name2,
            key: parentKey
          };
          state.nextId++;
        }
      } catch (err) {
        _iterator9.e(err);
      } finally {
        _iterator9.f();
      }
    }
  } catch (err) {
    _iterator6.e(err);
  } finally {
    _iterator6.f();
  }
}
function samePickingAllocation(a, b) {
  var _iterator0 = _createForOfIteratorHelper(KIND_NAMES), _step0;
  try {
    for (_iterator0.s();!(_step0 = _iterator0.n()).done; ) {
      var kind = _step0.value;
      var mapA = a[kind];
      var mapB = b[kind];
      if (mapA === mapB)
        continue;
      if (mapA.size !== mapB.size)
        return false;
      var _iterator1 = _createForOfIteratorHelper(mapA), _step1;
      try {
        for (_iterator1.s();!(_step1 = _iterator1.n()).done; ) {
          var _step1$value = _slicedToArray(_step1.value, 2), _key = _step1$value[0], id = _step1$value[1];
          if (mapB.get(_key) !== id)
            return false;
        }
      } catch (err) {
        _iterator1.e(err);
      } finally {
        _iterator1.f();
      }
    }
  } catch (err) {
    _iterator0.e(err);
  } finally {
    _iterator0.f();
  }
  return true;
}
function setHover(i, hit, on) {
  KIND_REGISTRY[hit.kind].setHover(i, hit.key, on);
}
function getCursor(i, hit) {
  return KIND_REGISTRY[hit.kind].getCursor(i, hit.key);
}
function eventName(kind, verb) {
  return "".concat(verb).concat(KIND_REGISTRY[kind].eventSuffix);
}
function eventPayload(hit, base) {
  return _objectSpread2(_objectSpread2({}, base), {}, _defineProperty({}, KIND_REGISTRY[hit.kind].payloadKey, hit.key));
}
function resolveForVerb(i, hit, verb) {
  var resolver = KIND_REGISTRY[hit.kind].resolveForVerb;
  return resolver ? resolver(hit, verb, i) : hit;
}
function isHitValid(i, hit) {
  var check = KIND_REGISTRY[hit.kind].isHitValid;
  return check ? check(i, hit.key) : true;
}
function kindsDependingOn(target) {
  return KIND_NAMES.filter(function(n) {
    return n === target || KIND_REGISTRY[n].parent === target;
  });
}
function routeHit(i, hit, verb) {
  if (hit)
    hit = resolveForVerb(i, hit, verb);
  if (hit && !isHitValid(i, hit))
    hit = null;
  return hit;
}
function resolveEventHit(i, event, verb) {
  var hit = verb === "wheel" ? i.stateManager.hovered : i.getHitAtPosition(event);
  return routeHit(i, hit, verb);
}
function sameHit(a, b) {
  if (!a || !b)
    return a === b;
  return a.kind === b.kind && a.key === b.key;
}
function updateHover(i, rawHit, event) {
  var baseEvent = {
    event,
    preventSigmaDefault: function preventSigmaDefault() {
      return event.preventSigmaDefault();
    }
  };
  var session = i.dragManager.session;
  var hit = session ? {
    kind: "node",
    key: session.node
  } : routeHit(i, rawHit, "enter");
  var stateManager = i.stateManager;
  var prev = stateManager.hovered;
  if (sameHit(prev, hit))
    return;
  if (prev) {
    setHover(i, prev, false);
    i.emit(eventName(prev.kind, "leave"), eventPayload(prev, baseEvent));
  }
  stateManager.setHovered(hit);
  if (hit) {
    setHover(i, hit, true);
    i.emit(eventName(hit.kind, "enter"), eventPayload(hit, baseEvent));
  }
  i.updateContainerCursor();
}
function bindInteractionHandlers(internals, mouseCaptor, touchCaptor, activeListeners) {
  activeListeners.handleResize = function() {
    return internals.scheduleRefresh();
  };
  window.addEventListener("resize", activeListeners.handleResize);
  activeListeners.handleMove = function(e) {
    internals.hoverResolver.pointerMoved(cleanMouseCoords(e));
  };
  activeListeners.handleMoveBody = function(e) {
    var event = cleanMouseCoords(e);
    var dragManager = internals.dragManager;
    if (dragManager.pendingNode && !dragManager.session) {
      var _internals$nodeStyleA = internals.nodeStyleAnalysis, { xAttribute, yAttribute } = _internals$nodeStyleA;
      var settings = internals.settings;
      dragManager.start(dragManager.pendingNode, event, settings.getDraggedNodes, xAttribute || "x", yAttribute || "y");
      dragManager.pendingNode = null;
    }
    if (dragManager.session) {
      dragManager.applyMove(event, internals.settings.dragPositionToAttributes);
      internals.emit("nodeDrag", {
        node: dragManager.session.node,
        allDraggedNodes: dragManager.session.allNodes,
        event
      });
      event.preventSigmaDefault();
    }
    internals.emit("moveBody", {
      event,
      preventSigmaDefault: function preventSigmaDefault() {
        return event.preventSigmaDefault();
      }
    });
  };
  activeListeners.handleLeave = function(e) {
    var event = cleanMouseCoords(e);
    var baseEvent = {
      event,
      preventSigmaDefault: function preventSigmaDefault() {
        return event.preventSigmaDefault();
      }
    };
    internals.hoverResolver.pointerLeft();
    updateHover(internals, null, event);
    internals.emit("leaveStage", baseEvent);
  };
  activeListeners.handleEnter = function(e) {
    var event = cleanMouseCoords(e);
    internals.emit("enterStage", {
      event,
      preventSigmaDefault: function preventSigmaDefault() {
        return event.preventSigmaDefault();
      }
    });
  };
  var createInteractionListener = function createInteractionListener(verb) {
    return function(e) {
      var event = cleanMouseCoords(e);
      var baseEvent = {
        event,
        preventSigmaDefault: function preventSigmaDefault() {
          return event.preventSigmaDefault();
        }
      };
      var hit = resolveEventHit(internals, event, verb);
      if (hit) {
        internals.emit(eventName(hit.kind, verb), eventPayload(hit, baseEvent));
        return;
      }
      internals.emit("".concat(verb, "Stage"), baseEvent);
    };
  };
  activeListeners.handleClick = createInteractionListener("click");
  activeListeners.handleRightClick = createInteractionListener("rightClick");
  activeListeners.handleDoubleClick = createInteractionListener("doubleClick");
  activeListeners.handleWheel = createInteractionListener("wheel");
  activeListeners.handleDown = function(e) {
    var event = cleanMouseCoords(e);
    var baseEvent = {
      event,
      preventSigmaDefault: function preventSigmaDefault() {
        return event.preventSigmaDefault();
      }
    };
    var hit = resolveEventHit(internals, event, "down");
    if (hit) {
      if (hit.kind === "node" && internals.settings.enableNodeDrag) {
        internals.dragManager.pendingNode = hit.key;
      }
      internals.emit(eventName(hit.kind, "down"), eventPayload(hit, baseEvent));
      return;
    }
    internals.emit("downStage", baseEvent);
  };
  activeListeners.handleUp = function(e) {
    var event = cleanMouseCoords(e);
    var baseEvent = {
      event,
      preventSigmaDefault: function preventSigmaDefault() {
        return event.preventSigmaDefault();
      }
    };
    var dragResult = internals.dragManager.end();
    if (dragResult) {
      internals.emit("nodeDragEnd", _objectSpread2({
        node: dragResult.node,
        allDraggedNodes: dragResult.allNodes
      }, baseEvent));
    }
    var hit = resolveEventHit(internals, event, "up");
    if (hit) {
      internals.emit(eventName(hit.kind, "up"), eventPayload(hit, baseEvent));
      return;
    }
    internals.emit("upStage", baseEvent);
  };
  mouseCaptor.on("mousemove", activeListeners.handleMove);
  mouseCaptor.on("mousemovebody", activeListeners.handleMoveBody);
  mouseCaptor.on("click", activeListeners.handleClick);
  mouseCaptor.on("rightClick", activeListeners.handleRightClick);
  mouseCaptor.on("doubleClick", activeListeners.handleDoubleClick);
  mouseCaptor.on("wheel", activeListeners.handleWheel);
  mouseCaptor.on("mousedown", activeListeners.handleDown);
  mouseCaptor.on("mouseup", activeListeners.handleUp);
  mouseCaptor.on("mouseleave", activeListeners.handleLeave);
  mouseCaptor.on("mouseenter", activeListeners.handleEnter);
  touchCaptor.on("touchdown", activeListeners.handleDown);
  touchCaptor.on("touchdown", activeListeners.handleMove);
  touchCaptor.on("touchup", activeListeners.handleUp);
  touchCaptor.on("touchmove", activeListeners.handleMove);
  touchCaptor.on("tap", activeListeners.handleClick);
  touchCaptor.on("doubletap", activeListeners.handleDoubleClick);
  touchCaptor.on("touchmove", activeListeners.handleMoveBody);
}
function bindGraphHandlers(ctx, activeListeners) {
  var graph = ctx.graph;
  var LAYOUT_IMPACTING_FIELDS = new Set(["x", "y", "zIndex", "type"]);
  activeListeners.eachNodeAttributesUpdatedGraphUpdate = function(e) {
    var _e$hints;
    var updatedFields = (_e$hints = e.hints) === null || _e$hints === undefined ? undefined : _e$hints.attributes;
    var layoutChanged = !updatedFields || updatedFields.some(function(f) {
      return LAYOUT_IMPACTING_FIELDS.has(f);
    });
    ctx.refresh({
      partialGraph: {
        nodes: graph.nodes()
      },
      skipIndexation: !layoutChanged,
      schedule: true
    });
  };
  activeListeners.eachEdgeAttributesUpdatedGraphUpdate = function(e) {
    var _e$hints2;
    var updatedFields = (_e$hints2 = e.hints) === null || _e$hints2 === undefined ? undefined : _e$hints2.attributes;
    var layoutChanged = updatedFields && ["zIndex", "type"].some(function(f) {
      return updatedFields === null || updatedFields === undefined ? undefined : updatedFields.includes(f);
    });
    ctx.refresh({
      partialGraph: {
        edges: graph.edges()
      },
      skipIndexation: !layoutChanged,
      schedule: true
    });
  };
  activeListeners.addNodeGraphUpdate = function(payload) {
    ctx.refresh({
      partialGraph: {
        nodes: [payload.key]
      },
      skipIndexation: false,
      schedule: true
    });
  };
  activeListeners.updateNodeGraphUpdate = function(payload) {
    ctx.refresh({
      partialGraph: {
        nodes: [payload.key]
      },
      skipIndexation: false,
      schedule: true
    });
  };
  activeListeners.dropNodeGraphUpdate = function(payload) {
    ctx.removeNode(payload.key);
    ctx.scheduleProcess();
  };
  activeListeners.addEdgeGraphUpdate = function(payload) {
    var edge = payload.key;
    ctx.markNodesDirty([payload.source, payload.target]);
    ctx.edgeGroups.register(edge);
    var siblings = ctx.edgeGroups.getSiblings(edge);
    ctx.refresh({
      partialGraph: {
        edges: [edge].concat(_toConsumableArray(siblings))
      },
      schedule: true
    });
  };
  activeListeners.updateEdgeGraphUpdate = function(payload) {
    ctx.refresh({
      partialGraph: {
        edges: [payload.key]
      },
      skipIndexation: false,
      schedule: true
    });
  };
  activeListeners.dropEdgeGraphUpdate = function(payload) {
    var edge = payload.key;
    ctx.markNodesDirty([payload.source, payload.target]);
    var siblings = ctx.edgeGroups.getSiblings(edge);
    ctx.edgeGroups.unregister(edge);
    ctx.removeEdge(edge);
    var _iterator = _createForOfIteratorHelper(siblings), _step;
    try {
      for (_iterator.s();!(_step = _iterator.n()).done; ) {
        var sib = _step.value;
        ctx.addEdge(sib);
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
    ctx.scheduleProcess();
  };
  activeListeners.clearEdgesGraphUpdate = function() {
    ctx.clearEdgeState();
    ctx.clearEdgeIndices();
    ctx.refresh({
      schedule: true
    });
  };
  activeListeners.clearGraphUpdate = function() {
    ctx.clearEdgeState();
    ctx.clearNodeState();
    ctx.clearEdgeIndices();
    ctx.clearNodeIndices();
    ctx.refresh({
      schedule: true
    });
  };
  graph.on("nodeAdded", activeListeners.addNodeGraphUpdate);
  graph.on("nodeDropped", activeListeners.dropNodeGraphUpdate);
  graph.on("nodeAttributesUpdated", activeListeners.updateNodeGraphUpdate);
  graph.on("eachNodeAttributesUpdated", activeListeners.eachNodeAttributesUpdatedGraphUpdate);
  graph.on("edgeAdded", activeListeners.addEdgeGraphUpdate);
  graph.on("edgeDropped", activeListeners.dropEdgeGraphUpdate);
  graph.on("edgeAttributesUpdated", activeListeners.updateEdgeGraphUpdate);
  graph.on("eachEdgeAttributesUpdated", activeListeners.eachEdgeAttributesUpdatedGraphUpdate);
  graph.on("edgesCleared", activeListeners.clearEdgesGraphUpdate);
  graph.on("cleared", activeListeners.clearGraphUpdate);
}
function unbindGraphHandlers(graph, activeListeners) {
  graph.removeListener("nodeAdded", activeListeners.addNodeGraphUpdate);
  graph.removeListener("nodeDropped", activeListeners.dropNodeGraphUpdate);
  graph.removeListener("nodeAttributesUpdated", activeListeners.updateNodeGraphUpdate);
  graph.removeListener("eachNodeAttributesUpdated", activeListeners.eachNodeAttributesUpdatedGraphUpdate);
  graph.removeListener("edgeAdded", activeListeners.addEdgeGraphUpdate);
  graph.removeListener("edgeDropped", activeListeners.dropEdgeGraphUpdate);
  graph.removeListener("edgeAttributesUpdated", activeListeners.updateEdgeGraphUpdate);
  graph.removeListener("eachEdgeAttributesUpdated", activeListeners.eachEdgeAttributesUpdatedGraphUpdate);
  graph.removeListener("edgesCleared", activeListeners.clearEdgesGraphUpdate);
  graph.removeListener("cleared", activeListeners.clearGraphUpdate);
}
var NULL_CAMERA_STATE = {
  x: 0.5,
  y: 0.5,
  angle: 0,
  ratio: 1
};
var MAX_ITERATIONS = 8;
var CONVERGENCE_RATIO = 0.001;
function computeFittedExtent(input) {
  var { coords, nodeData, dimensions, stagePadding, zoomToSizeRatioFunction, itemSizesReference, fitLabels, nodeLabelBox } = input;
  var keys = Object.keys(coords);
  if (!keys.length)
    return input.extent;
  var zoomAtDefault = zoomToSizeRatioFunction(1) || 1;
  var sizeInPositions = itemSizesReference === "positions";
  var { width, height } = dimensions;
  var extent = input.extent;
  for (var iter = 0;iter < MAX_ITERATIONS; iter++) {
    var normalize = createNormalizationFunction(extent);
    var graphDimensions = {
      width: extent.x[1] - extent.x[0] || 1,
      height: extent.y[1] - extent.y[0] || 1
    };
    var matrix = matrixFromCamera(NULL_CAMERA_STATE, dimensions, graphDimensions, stagePadding);
    var o = framedGraphToViewport(matrix, normalize({
      x: 0,
      y: 0
    }), width, height);
    var u = framedGraphToViewport(matrix, normalize({
      x: 1,
      y: 0
    }), width, height);
    var pixelsPerUnit = Math.hypot(u.x - o.x, u.y - o.y) || 1;
    var xMin = Infinity;
    var xMax = -Infinity;
    var yMin = Infinity;
    var yMax = -Infinity;
    for (var i = 0, l = keys.length;i < l; i++) {
      var node = keys[i];
      var data = nodeData[node];
      var radius = data.size / zoomAtDefault * (sizeInPositions ? pixelsPerUnit : 1);
      var minX = -radius;
      var maxX = radius;
      var minY = -radius;
      var maxY = radius;
      if (fitLabels) {
        var box = nodeLabelBox(data, radius);
        if (box) {
          if (box.minX < minX)
            minX = box.minX;
          if (box.maxX > maxX)
            maxX = box.maxX;
          if (box.minY < minY)
            minY = box.minY;
          if (box.maxY > maxY)
            maxY = box.maxY;
        }
      }
      var _coords$node = coords[node], { x, y } = _coords$node;
      xMin = Math.min(xMin, x + minX / pixelsPerUnit);
      xMax = Math.max(xMax, x + maxX / pixelsPerUnit);
      yMin = Math.min(yMin, y - maxY / pixelsPerUnit);
      yMax = Math.max(yMax, y - minY / pixelsPerUnit);
    }
    var next = {
      x: [xMin, xMax],
      y: [yMin, yMax]
    };
    var span = Math.max(next.x[1] - next.x[0], next.y[1] - next.y[0]) || 1;
    var delta = Math.max(Math.abs(next.x[0] - extent.x[0]), Math.abs(next.x[1] - extent.x[1]), Math.abs(next.y[0] - extent.y[0]), Math.abs(next.y[1] - extent.y[1]));
    extent = next;
    if (delta / span < CONVERGENCE_RATIO)
      break;
  }
  return extent;
}
function framedGraphToViewport(matrix, coords, width, height) {
  var v = multiplyVec2(matrix, coords);
  return {
    x: (1 + v.x) * width / 2,
    y: (1 - v.y) * height / 2
  };
}
var IS_APPLE_PLATFORM = typeof navigator !== "undefined" && /Mac|iP(hone|ad|od)/.test(navigator.platform);
var HIDE_DELAY = 1500;
var RULES = `.sigma-gesture-hint {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 1em;
  background: #00000066;
  color: #ffffff;
  font-size: 1em;
  pointer-events: none;
  transition: opacity 0.1s;
}`;
function cssRuleParses(rule) {
  var _style$sheet$cssRules, _style$sheet;
  var style = createElement("style");
  style.textContent = rule;
  document.head.appendChild(style);
  var parses = ((_style$sheet$cssRules = (_style$sheet = style.sheet) === null || _style$sheet === undefined ? undefined : _style$sheet.cssRules.length) !== null && _style$sheet$cssRules !== undefined ? _style$sheet$cssRules : 0) > 0;
  style.remove();
  return parses;
}
var stylesCache = null;
function getStyles() {
  if (stylesCache === null) {
    stylesCache = RULES;
    if (cssRuleParses("@scope {}"))
      stylesCache = `@scope {
`.concat(stylesCache, `
}`);
    if (cssRuleParses("@layer sigma-gesture-hint {}"))
      stylesCache = `@layer sigma-gesture-hint {
`.concat(stylesCache, `
}`);
  }
  return stylesCache;
}
var GestureHint = /* @__PURE__ */ function() {
  function GestureHint(container) {
    _classCallCheck(this, GestureHint);
    _defineProperty(this, "hideTimeout", null);
    this.styleElement = createElement("style");
    this.styleElement.textContent = getStyles();
    container.appendChild(this.styleElement);
    this.element = createElement("div", {
      opacity: "0"
    }, {
      class: "sigma-gesture-hint"
    });
    container.appendChild(this.element);
  }
  return _createClass(GestureHint, [{
    key: "show",
    value: function show(gesture, messages) {
      var _this = this;
      var message = gesture === "touch" ? messages.sharedGestureTouchMessage : IS_APPLE_PLATFORM ? messages.sharedGestureAppleWheelMessage : messages.sharedGestureWheelMessage;
      if (!message)
        return;
      this.element.textContent = message;
      this.element.style.opacity = "1";
      if (typeof this.hideTimeout === "number")
        clearTimeout(this.hideTimeout);
      this.hideTimeout = window.setTimeout(function() {
        _this.hideTimeout = null;
        _this.element.style.opacity = "0";
      }, HIDE_DELAY);
    }
  }, {
    key: "kill",
    value: function kill() {
      if (typeof this.hideTimeout === "number")
        clearTimeout(this.hideTimeout);
      this.styleElement.remove();
      this.element.remove();
    }
  }]);
}();
var HoverResolver = /* @__PURE__ */ function() {
  function HoverResolver(options) {
    _classCallCheck(this, HoverResolver);
    _defineProperty(this, "readBuffer", null);
    _defineProperty(this, "fence", null);
    _defineProperty(this, "result", new Uint8Array(4));
    _defineProperty(this, "generation", 0);
    _defineProperty(this, "readGeneration", 0);
    _defineProperty(this, "lastEvent", null);
    _defineProperty(this, "active", false);
    _defineProperty(this, "dirty", false);
    _defineProperty(this, "rafId", null);
    _defineProperty(this, "killed", false);
    this.options = options;
  }
  return _createClass(HoverResolver, [{
    key: "pointerMoved",
    value: function pointerMoved(event) {
      this.lastEvent = event;
      this.active = true;
      if (this.options.isRenderPending())
        return;
      this.request();
    }
  }, {
    key: "pointerLeft",
    value: function pointerLeft() {
      this.active = false;
      this.dirty = false;
    }
  }, {
    key: "frameRendered",
    value: function frameRendered() {
      this.request();
    }
  }, {
    key: "invalidate",
    value: function invalidate() {
      this.generation++;
    }
  }, {
    key: "request",
    value: function request() {
      if (this.killed || !this.active || !this.lastEvent)
        return;
      if (this.fence) {
        this.dirty = true;
        return;
      }
      this.startRead();
    }
  }, {
    key: "startRead",
    value: function startRead() {
      var _this$options = this.options, { gl, getFrameBuffer, getPixelRatio, getDownSizingRatio } = _this$options;
      this.readGeneration = this.generation;
      var event = this.lastEvent;
      var _pickingPixelCoords = pickingPixelCoords(gl, event.x, event.y, getPixelRatio(), getDownSizingRatio()), _pickingPixelCoords2 = _slicedToArray(_pickingPixelCoords, 2), bufferX = _pickingPixelCoords2[0], bufferY = _pickingPixelCoords2[1];
      if (!this.readBuffer)
        this.readBuffer = gl.createBuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, getFrameBuffer());
      gl.bindBuffer(gl.PIXEL_PACK_BUFFER, this.readBuffer);
      gl.bufferData(gl.PIXEL_PACK_BUFFER, 4, gl.STREAM_READ);
      gl.readPixels(bufferX, bufferY, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, 0);
      gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      this.fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      this.schedulePoll(event);
    }
  }, {
    key: "schedulePoll",
    value: function schedulePoll(event) {
      var _this = this;
      this.rafId = requestAnimationFrame(function() {
        _this.rafId = null;
        _this.poll(event);
      });
    }
  }, {
    key: "poll",
    value: function poll(event) {
      var _this$options2 = this.options, { gl, onIndex } = _this$options2;
      if (this.killed || !this.fence)
        return;
      var status = gl.clientWaitSync(this.fence, 0, 0);
      if (status === gl.TIMEOUT_EXPIRED) {
        this.schedulePoll(event);
        return;
      }
      gl.deleteSync(this.fence);
      this.fence = null;
      if (status !== gl.WAIT_FAILED && this.readGeneration === this.generation) {
        gl.bindBuffer(gl.PIXEL_PACK_BUFFER, this.readBuffer);
        gl.getBufferSubData(gl.PIXEL_PACK_BUFFER, 0, this.result);
        gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null);
        var _this$result = _slicedToArray(this.result, 4), r = _this$result[0], g = _this$result[1], b = _this$result[2], a = _this$result[3];
        if (this.active)
          onIndex(colorToIndex(r, g, b, a), event);
      }
      if (this.dirty) {
        this.dirty = false;
        if (this.active && this.lastEvent && !this.options.isRenderPending())
          this.startRead();
      }
    }
  }, {
    key: "reset",
    value: function reset() {
      if (this.rafId !== null)
        cancelAnimationFrame(this.rafId);
      this.rafId = null;
      this.fence = null;
      this.readBuffer = null;
      this.dirty = false;
    }
  }, {
    key: "kill",
    value: function kill() {
      this.killed = true;
      if (this.rafId !== null)
        cancelAnimationFrame(this.rafId);
      this.rafId = null;
      var gl = this.options.gl;
      if (this.fence)
        gl.deleteSync(this.fence);
      this.fence = null;
      if (this.readBuffer)
        gl.deleteBuffer(this.readBuffer);
      this.readBuffer = null;
    }
  }]);
}();
var LabelCandidate = /* @__PURE__ */ function() {
  function LabelCandidate(key, size) {
    _classCallCheck(this, LabelCandidate);
    this.key = key;
    this.size = size;
  }
  return _createClass(LabelCandidate, null, [{
    key: "compare",
    value: function compare(first, second) {
      if (first.size > second.size)
        return -1;
      if (first.size < second.size)
        return 1;
      if (first.key > second.key)
        return 1;
      return -1;
    }
  }]);
}();
var LabelGrid = /* @__PURE__ */ function() {
  function LabelGrid() {
    _classCallCheck(this, LabelGrid);
    _defineProperty(this, "width", 0);
    _defineProperty(this, "height", 0);
    _defineProperty(this, "cellSize", 0);
    _defineProperty(this, "columns", 0);
    _defineProperty(this, "rows", 0);
    _defineProperty(this, "cells", {});
  }
  return _createClass(LabelGrid, [{
    key: "resizeAndClear",
    value: function resizeAndClear(dimensions, cellSize) {
      this.width = dimensions.width;
      this.height = dimensions.height;
      this.cellSize = cellSize;
      this.columns = Math.ceil(dimensions.width / cellSize);
      this.rows = Math.ceil(dimensions.height / cellSize);
      this.cells = {};
    }
  }, {
    key: "getIndex",
    value: function getIndex(pos) {
      var xIndex = Math.floor(pos.x / this.cellSize);
      var yIndex = Math.floor(pos.y / this.cellSize);
      return yIndex * this.columns + xIndex;
    }
  }, {
    key: "add",
    value: function add(key, size, pos) {
      var candidate = new LabelCandidate(key, size);
      var index = this.getIndex(pos);
      var cell = this.cells[index];
      if (!cell) {
        cell = [];
        this.cells[index] = cell;
      }
      cell.push(candidate);
    }
  }, {
    key: "organize",
    value: function organize() {
      for (var k in this.cells) {
        var cell = this.cells[k];
        cell.sort(LabelCandidate.compare);
      }
    }
  }, {
    key: "getLabelsToDisplay",
    value: function getLabelsToDisplay(ratio, density, viewport) {
      var cellArea = this.cellSize * this.cellSize;
      var scaledCellArea = cellArea / ratio / ratio;
      var scaledDensity = scaledCellArea * density / cellArea;
      var labelsToDisplayPerCell = Math.ceil(scaledDensity);
      var labels = [];
      if (viewport) {
        var minCol = Math.max(0, Math.floor(viewport.x1 / this.cellSize));
        var maxCol = Math.min(this.columns - 1, Math.floor(viewport.x2 / this.cellSize));
        var minRow = Math.max(0, Math.floor(viewport.y1 / this.cellSize));
        var maxRow = Math.min(this.rows - 1, Math.floor(viewport.y2 / this.cellSize));
        for (var row = minRow;row <= maxRow; row++) {
          for (var col = minCol;col <= maxCol; col++) {
            var index = row * this.columns + col;
            var cell = this.cells[index];
            if (!cell)
              continue;
            for (var i = 0;i < Math.min(labelsToDisplayPerCell, cell.length); i++) {
              labels.push(cell[i].key);
            }
          }
        }
      } else {
        for (var k in this.cells) {
          var _cell = this.cells[k];
          for (var _i = 0;_i < Math.min(labelsToDisplayPerCell, _cell.length); _i++) {
            labels.push(_cell[_i].key);
          }
        }
      }
      return labels;
    }
  }]);
}();
function edgeLabelsToDisplayFromNodes(params) {
  var { graph, hoveredNode, highlightedNodes, displayedNodeLabels } = params;
  var relevantEdges = new Set;
  var fullyWorthyNodes = new Set(highlightedNodes);
  if (hoveredNode)
    fullyWorthyNodes.add(hoveredNode);
  var _iterator = _createForOfIteratorHelper(fullyWorthyNodes), _step;
  try {
    for (_iterator.s();!(_step = _iterator.n()).done; ) {
      var node = _step.value;
      if (!graph.hasNode(node))
        continue;
      graph.forEachEdge(node, function(edge) {
        relevantEdges.add(edge);
      });
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  var _iterator2 = _createForOfIteratorHelper(displayedNodeLabels), _step2;
  try {
    var _loop = function _loop() {
      var node = _step2.value;
      if (fullyWorthyNodes.has(node))
        return 1;
      graph.forEachEdge(node, function(edge, _, source, target) {
        var other = source === node ? target : source;
        if (displayedNodeLabels.has(other))
          relevantEdges.add(edge);
      });
    };
    for (_iterator2.s();!(_step2 = _iterator2.n()).done; ) {
      if (_loop())
        continue;
    }
  } catch (err) {
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
  return Array.from(relevantEdges);
}
var X_LABEL_MARGIN = 150;
var Y_LABEL_MARGIN = 50;
var BACKDROP_AREA_MAP = {
  both: 0,
  node: 1,
  label: 2
};
var EDGE_POSITION_MODE_MAP = {
  over: 0,
  above: 1,
  below: 2,
  auto: 3
};
var DEFAULT_EDGE_LABEL_SIZE = 12;
var DEFAULT_EDGE_LABEL_PADDING = 3;
var LabelRenderer = /* @__PURE__ */ function() {
  function LabelRenderer(internals) {
    _classCallCheck(this, LabelRenderer);
    _defineProperty(this, "labelGrid", new LabelGrid);
    _defineProperty(this, "edgeAnchorGrid", new LabelGrid);
    _defineProperty(this, "displayedNodeLabels", new Set);
    _defineProperty(this, "displayedEdgeLabels", new Set);
    _defineProperty(this, "edgeLabelCandidates", []);
    _defineProperty(this, "renderedNodeLabels", new Set);
    _defineProperty(this, "labelSizeCache", new Map);
    _defineProperty(this, "framePassPoints", new Float32Array(0));
    _defineProperty(this, "labelsDirty", true);
    this.internals = internals;
  }
  return _createClass(LabelRenderer, [{
    key: "resetFrame",
    value: function resetFrame() {
      this.displayedNodeLabels = new Set;
      this.renderedNodeLabels = new Set;
      this.labelSizeCache.clear();
    }
  }, {
    key: "clearEdgeLabels",
    value: function clearEdgeLabels() {
      this.displayedEdgeLabels = new Set;
    }
  }, {
    key: "resetLabelGrid",
    value: function resetLabelGrid() {
      this.labelGrid = new LabelGrid;
      this.edgeAnchorGrid = new LabelGrid;
    }
  }, {
    key: "processWebGLLabels",
    value: function processWebGLLabels(nodes) {
      var _primitives$nodes;
      var _this$internals = this.internals, { labelProgram, primitives, nodeDataCache } = _this$internals;
      var defaultLabelFont = (primitives === null || primitives === undefined || (_primitives$nodes = primitives.nodes) === null || _primitives$nodes === undefined || (_primitives$nodes = _primitives$nodes.label) === null || _primitives$nodes === undefined || (_primitives$nodes = _primitives$nodes.font) === null || _primitives$nodes === undefined ? undefined : _primitives$nodes.family) || "sans-serif";
      var textsByFont = new Map;
      for (var i = 0, l = nodes.length;i < l; i++) {
        var node = nodes[i];
        var data = nodeDataCache[node];
        if (data.visibility === "hidden" || !data.label)
          continue;
        var fontString = data.labelFont || defaultLabelFont;
        var existing = textsByFont.get(fontString);
        if (existing) {
          existing.push(data.label);
        } else {
          textsByFont.set(fontString, [data.label]);
        }
      }
      var _iterator = _createForOfIteratorHelper(textsByFont), _step;
      try {
        for (_iterator.s();!(_step = _iterator.n()).done; ) {
          var _step$value = _slicedToArray(_step.value, 2), _fontString = _step$value[0], texts = _step$value[1];
          var _parseFontString = parseFontString(_fontString), { family, weight, style } = _parseFontString;
          var fontKey = labelProgram.registerFont(family, weight, style);
          labelProgram.ensureGlyphsReady(texts, fontKey);
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
    }
  }, {
    key: "measureNodeLabel",
    value: function measureNodeLabel(data) {
      var _data$labelSize, _primitives$nodes2;
      if (!data.label)
        return {
          width: 0,
          height: 0,
          textHeight: 0
        };
      var _this$internals2 = this.internals, { labelProgram, primitives } = _this$internals2;
      var labelSize = (_data$labelSize = data.labelSize) !== null && _data$labelSize !== undefined ? _data$labelSize : 14;
      var fontString = data.labelFont || (primitives === null || primitives === undefined || (_primitives$nodes2 = primitives.nodes) === null || _primitives$nodes2 === undefined || (_primitives$nodes2 = _primitives$nodes2.label) === null || _primitives$nodes2 === undefined || (_primitives$nodes2 = _primitives$nodes2.font) === null || _primitives$nodes2 === undefined ? undefined : _primitives$nodes2.family) || "sans-serif";
      var cacheKey = "".concat(data.label, "|").concat(labelSize, "|").concat(fontString);
      if (this.labelSizeCache.has(cacheKey))
        return this.labelSizeCache.get(cacheKey);
      var _parseFontString2 = parseFontString(fontString), { family, weight, style } = _parseFontString2;
      var fontKey = labelProgram.registerFont(family, weight, style);
      var result = labelProgram.measureLabel(data.label, labelSize, fontKey);
      this.labelSizeCache.set(cacheKey, result);
      return result;
    }
  }, {
    key: "nodeLabelBox",
    value: function nodeLabelBox(data, nodeRadius) {
      var _this$internals$primi, _this$internals$primi2, _data$labelBackground, _data$labelPosition, _data$labelAngle;
      if (data.visibility === "hidden" || data.labelVisibility === "hidden")
        return null;
      var _this$measureNodeLabe = this.measureNodeLabel(data), { width, height, textHeight } = _this$measureNodeLabe;
      if (!width)
        return null;
      var margin = (_this$internals$primi = (_this$internals$primi2 = this.internals.primitives) === null || _this$internals$primi2 === undefined || (_this$internals$primi2 = _this$internals$primi2.nodes) === null || _this$internals$primi2 === undefined || (_this$internals$primi2 = _this$internals$primi2.label) === null || _this$internals$primi2 === undefined ? undefined : _this$internals$primi2.margin) !== null && _this$internals$primi !== undefined ? _this$internals$primi : DEFAULT_LABEL_MARGIN;
      var start = nodeRadius + margin;
      var pad = data.labelBackgroundColor ? (_data$labelBackground = data.labelBackgroundPadding) !== null && _data$labelBackground !== undefined ? _data$labelBackground : DEFAULT_LABEL_BACKGROUND_PADDING : 0;
      var thw = width / 2;
      var thh = height / 2;
      var hw = thw + pad;
      var hh = thh + pad;
      var thy = textHeight / 2;
      var cx = 0;
      var cy = 0;
      switch ((_data$labelPosition = data.labelPosition) !== null && _data$labelPosition !== undefined ? _data$labelPosition : "right") {
        case "left":
          cx = -(start + thw);
          break;
        case "above":
          cy = -(start + thy);
          break;
        case "below":
          cy = start + thy;
          break;
        case "over":
          break;
        default:
          cx = start + thw;
      }
      var angle = (_data$labelAngle = data.labelAngle) !== null && _data$labelAngle !== undefined ? _data$labelAngle : 0;
      var _rotateVec = rotateVec2({
        x: cx,
        y: cy
      }, angle), { x: rcx, y: rcy } = _rotateVec;
      var ax = Math.abs(Math.cos(angle));
      var ay = Math.abs(Math.sin(angle));
      var ex = ax * hw + ay * hh;
      var ey = ay * hw + ax * hh;
      return {
        minX: rcx - ex,
        maxX: rcx + ex,
        minY: rcy - ey,
        maxY: rcy + ey
      };
    }
  }, {
    key: "computeDisplayedNodeLabels",
    value: function computeDisplayedNodeLabels() {
      var cameraState = this.internals.getCameraState();
      var _this$internals$getDi = this.internals.getDimensions(), { width, height } = _this$internals$getDi;
      var topLeft = this.internals.viewportToFramedGraph({
        x: -X_LABEL_MARGIN,
        y: -Y_LABEL_MARGIN
      });
      var topRight = this.internals.viewportToFramedGraph({
        x: width + X_LABEL_MARGIN,
        y: -Y_LABEL_MARGIN
      });
      var bottomLeft = this.internals.viewportToFramedGraph({
        x: -X_LABEL_MARGIN,
        y: height + Y_LABEL_MARGIN
      });
      var bottomRight = this.internals.viewportToFramedGraph({
        x: width + X_LABEL_MARGIN,
        y: height + Y_LABEL_MARGIN
      });
      var graphMinX = Math.min(topLeft.x, topRight.x, bottomLeft.x, bottomRight.x);
      var graphMaxX = Math.max(topLeft.x, topRight.x, bottomLeft.x, bottomRight.x);
      var graphMinY = Math.min(topLeft.y, topRight.y, bottomLeft.y, bottomRight.y);
      var graphMaxY = Math.max(topLeft.y, topRight.y, bottomLeft.y, bottomRight.y);
      var nullCameraMatrix = matrixFromCamera({
        x: 0.5,
        y: 0.5,
        ratio: 1,
        angle: 0
      }, {
        width,
        height
      }, this.internals.getGraphDimensions(), this.internals.getStagePadding());
      var toNullCameraViewport = function toNullCameraViewport(framedGraphPos) {
        var viewportPos = multiplyVec2(nullCameraMatrix, framedGraphPos);
        return {
          x: (1 + viewportPos.x) * width / 2,
          y: (1 - viewportPos.y) * height / 2
        };
      };
      var nc1 = toNullCameraViewport({
        x: graphMinX,
        y: graphMinY
      });
      var nc2 = toNullCameraViewport({
        x: graphMaxX,
        y: graphMinY
      });
      var nc3 = toNullCameraViewport({
        x: graphMinX,
        y: graphMaxY
      });
      var nc4 = toNullCameraViewport({
        x: graphMaxX,
        y: graphMaxY
      });
      var gridViewport = {
        x1: Math.min(nc1.x, nc2.x, nc3.x, nc4.x),
        y1: Math.min(nc1.y, nc2.y, nc3.y, nc4.y),
        x2: Math.max(nc1.x, nc2.x, nc3.x, nc4.x),
        y2: Math.max(nc1.y, nc2.y, nc3.y, nc4.y)
      };
      var _this$internals3 = this.internals, { settings, nodeDataCache, nodesWithForcedLabels } = _this$internals3;
      var labelsToDisplay = this.labelGrid.getLabelsToDisplay(cameraState.ratio, settings.labelDensity, gridViewport);
      extend(labelsToDisplay, nodesWithForcedLabels);
      for (var i = 0, l = labelsToDisplay.length;i < l; i++) {
        var node = labelsToDisplay[i];
        var data = nodeDataCache[node];
        if (this.displayedNodeLabels.has(node))
          continue;
        if (data.visibility === "hidden" || data.labelVisibility === "hidden")
          continue;
        if (!data.label)
          continue;
        if (data.x < graphMinX || data.x > graphMaxX || data.y < graphMinY || data.y > graphMaxY)
          continue;
        var _this$internals$frame = this.internals.framedGraphToViewport(data), { x, y } = _this$internals$frame;
        var size = this.internals.scaleSize(data.size);
        if (!hasForcedLabel(data) && size < settings.labelRenderedSizeThreshold)
          continue;
        if (x < -X_LABEL_MARGIN - size || x > width + X_LABEL_MARGIN + size || y < -Y_LABEL_MARGIN - size || y > height + Y_LABEL_MARGIN + size)
          continue;
        this.displayedNodeLabels.add(node);
      }
    }
  }, {
    key: "buildFramePassPoints",
    value: function buildFramePassPoints() {
      var _this$internals4 = this.internals, { nodeDataCache, nodeDataTexture } = _this$internals4;
      if (!nodeDataTexture)
        return {
          data: this.framePassPoints,
          count: 0
        };
      var needed = this.displayedNodeLabels.size * 3;
      if (this.framePassPoints.length < needed)
        this.framePassPoints = new Float32Array(needed);
      var buf = this.framePassPoints;
      var count = 0;
      var _iterator2 = _createForOfIteratorHelper(this.displayedNodeLabels), _step2;
      try {
        for (_iterator2.s();!(_step2 = _iterator2.n()).done; ) {
          var _POSITION_MODE_MAP, _data$labelAngle2;
          var node = _step2.value;
          var data = nodeDataCache[node];
          if (!data)
            continue;
          var index = nodeDataTexture.getIndex(node);
          if (index < 0)
            continue;
          buf[count * 3] = index;
          buf[count * 3 + 1] = (_POSITION_MODE_MAP = POSITION_MODE_MAP[data.labelPosition || DEFAULT_NODE_DISPLAY_DATA.labelPosition]) !== null && _POSITION_MODE_MAP !== undefined ? _POSITION_MODE_MAP : 0;
          buf[count * 3 + 2] = (_data$labelAngle2 = data.labelAngle) !== null && _data$labelAngle2 !== undefined ? _data$labelAngle2 : 0;
          count++;
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
      return {
        data: buf,
        count
      };
    }
  }, {
    key: "renderWebGLLabels",
    value: function renderWebGLLabels(params, depth) {
      var _this$internals5 = this.internals, { nodeDataCache, labelProgram, primitives, nodeDataTexture } = _this$internals5;
      var visibleNodes = [];
      var _iterator3 = _createForOfIteratorHelper(this.displayedNodeLabels), _step3;
      try {
        for (_iterator3.s();!(_step3 = _iterator3.n()).done; ) {
          var _node = _step3.value;
          if (this.renderedNodeLabels.has(_node))
            continue;
          var _data2 = nodeDataCache[_node];
          if (depth && _data2.labelDepth !== depth)
            continue;
          this.renderedNodeLabels.add(_node);
          visibleNodes.push(_node);
        }
      } catch (err) {
        _iterator3.e(err);
      } finally {
        _iterator3.f();
      }
      if (visibleNodes.length === 0)
        return;
      if (this.labelsDirty) {
        var _primitives$nodes$lab, _primitives$nodes3, _primitives$nodes4;
        var totalCharacters = 0;
        for (var i = 0, l = visibleNodes.length;i < l; i++) {
          var data = nodeDataCache[visibleNodes[i]];
          totalCharacters += data.label.length;
        }
        labelProgram.reallocate(totalCharacters);
        var defaultLabelSize = 14;
        var defaultLabelMargin = (_primitives$nodes$lab = primitives === null || primitives === undefined || (_primitives$nodes3 = primitives.nodes) === null || _primitives$nodes3 === undefined || (_primitives$nodes3 = _primitives$nodes3.label) === null || _primitives$nodes3 === undefined ? undefined : _primitives$nodes3.margin) !== null && _primitives$nodes$lab !== undefined ? _primitives$nodes$lab : DEFAULT_LABEL_MARGIN;
        var defaultLabelPosition = DEFAULT_NODE_DISPLAY_DATA.labelPosition;
        var defaultLabelFont = (primitives === null || primitives === undefined || (_primitives$nodes4 = primitives.nodes) === null || _primitives$nodes4 === undefined || (_primitives$nodes4 = _primitives$nodes4.label) === null || _primitives$nodes4 === undefined || (_primitives$nodes4 = _primitives$nodes4.font) === null || _primitives$nodes4 === undefined ? undefined : _primitives$nodes4.family) || "sans-serif";
        var fontKeyMap = new Map;
        var characterOffset = 0;
        for (var _i = 0, _l = visibleNodes.length;_i < _l; _i++) {
          var _data$labelSize2, _data$labelPosition2, _data$zIndex, _data$labelAngle3;
          var node = visibleNodes[_i];
          var _data = nodeDataCache[node];
          var fontString = _data.labelFont || defaultLabelFont;
          var fontKey = fontKeyMap.get(fontString);
          if (fontKey === undefined) {
            var _parseFontString3 = parseFontString(fontString), { family, weight, style } = _parseFontString3;
            fontKey = labelProgram.registerFont(family, weight, style);
            fontKeyMap.set(fontString, fontKey);
          }
          var labelData = {
            text: _data.label,
            x: _data.x,
            y: _data.y,
            size: (_data$labelSize2 = _data.labelSize) !== null && _data$labelSize2 !== undefined ? _data$labelSize2 : defaultLabelSize,
            color: _data.labelColor,
            nodeSize: _data.size,
            margin: defaultLabelMargin,
            position: (_data$labelPosition2 = _data.labelPosition) !== null && _data$labelPosition2 !== undefined ? _data$labelPosition2 : defaultLabelPosition,
            hidden: false,
            forceLabel: hasForcedLabel(_data),
            type: "default",
            zIndex: (_data$zIndex = _data.zIndex) !== null && _data$zIndex !== undefined ? _data$zIndex : 0,
            parentType: "node",
            parentKey: node,
            fontKey,
            labelAngle: (_data$labelAngle3 = _data.labelAngle) !== null && _data$labelAngle3 !== undefined ? _data$labelAngle3 : 0,
            nodeIndex: nodeDataTexture.getIndex(node)
          };
          var charsProcessed = labelProgram.processLabel(node, characterOffset, labelData);
          characterOffset += charsProcessed;
        }
        labelProgram.invalidateBuffers();
      }
      labelProgram.render(params);
    }
  }, {
    key: "renderBackdrops",
    value: function renderBackdrops(params, depth) {
      var _this$internals6 = this.internals, { backdropProgram, nodeDataCache, nodesWithBackdrop, attachmentManager, pixelRatio, nodeDataTexture } = _this$internals6;
      var nodes = [];
      var _iterator4 = _createForOfIteratorHelper(nodesWithBackdrop), _step4;
      try {
        for (_iterator4.s();!(_step4 = _iterator4.n()).done; ) {
          var _nodeDataTexture$getI;
          var _key = _step4.value;
          var _data3 = nodeDataCache[_key];
          if (!_data3 || _data3.visibility === "hidden")
            continue;
          if (depth && _data3.depth !== depth)
            continue;
          var _nodeIndex = (_nodeDataTexture$getI = nodeDataTexture === null || nodeDataTexture === undefined ? undefined : nodeDataTexture.getIndex(_key)) !== null && _nodeDataTexture$getI !== undefined ? _nodeDataTexture$getI : -1;
          if (_nodeIndex < 0)
            continue;
          nodes.push({
            key: _key,
            nodeIndex: _nodeIndex
          });
        }
      } catch (err) {
        _iterator4.e(err);
      } finally {
        _iterator4.f();
      }
      if (nodes.length === 0)
        return;
      backdropProgram.reallocate(nodes.length);
      for (var i = 0;i < nodes.length; i++) {
        var _data$backdropShadowB, _data$backdropPadding, _data$backdropBorderW, _data$backdropCornerR, _data$backdropLabelPa, _BACKDROP_AREA_MAP, _data$backdropArea, _data$labelAngle4;
        var _nodes$i = nodes[i], { key, nodeIndex } = _nodes$i;
        var data = nodeDataCache[key];
        var labelVisible = this.displayedNodeLabels.has(key);
        var nodeLabelMeasurement = labelVisible ? this.measureNodeLabel(data) : {
          width: 0,
          height: 0,
          textHeight: 0
        };
        var textHeight = nodeLabelMeasurement.textHeight;
        var labelWidth = nodeLabelMeasurement.width;
        var labelHeight = nodeLabelMeasurement.height;
        var labelBoxOffsetX = 0;
        var labelBoxOffsetY = 0;
        if (labelVisible && data.labelAttachment && attachmentManager) {
          var entry = attachmentManager.getEntry(key, data.labelAttachment);
          if (entry) {
            var placement = data.labelAttachmentPlacement || "below";
            if (placement === "below" || placement === "above") {
              var attachH = entry.height / pixelRatio;
              labelHeight += attachH + ATTACHMENT_GAP;
              labelWidth = Math.max(labelWidth, entry.width / pixelRatio);
              labelBoxOffsetY = placement === "below" ? (attachH + ATTACHMENT_GAP) / 2 : -(attachH + ATTACHMENT_GAP) / 2;
            } else {
              var attachW = entry.width / pixelRatio;
              labelWidth += attachW + ATTACHMENT_GAP;
              labelHeight = Math.max(labelHeight, entry.height / pixelRatio);
              labelBoxOffsetX = placement === "right" ? (attachW + ATTACHMENT_GAP) / 2 : -(attachW + ATTACHMENT_GAP) / 2;
            }
          }
        }
        var rawBgColor = data.backdropColor ? colorToArray(data.backdropColor) : [255, 255, 255, 255];
        var rawShadowColor = data.backdropShadowColor ? colorToArray(data.backdropShadowColor) : [0, 0, 0, 128];
        var backdropColor = rawBgColor.map(function(c) {
          return c / 255;
        });
        var backdropShadowColor = rawShadowColor.map(function(c) {
          return c / 255;
        });
        var backdropShadowBlur = (_data$backdropShadowB = data.backdropShadowBlur) !== null && _data$backdropShadowB !== undefined ? _data$backdropShadowB : 12;
        var backdropPadding = (_data$backdropPadding = data.backdropPadding) !== null && _data$backdropPadding !== undefined ? _data$backdropPadding : 6;
        var rawBorderColor = data.backdropBorderColor ? colorToArray(data.backdropBorderColor) : [0, 0, 0, 0];
        var backdropBorderColor = rawBorderColor.map(function(c) {
          return c / 255;
        });
        var backdropBorderWidth = (_data$backdropBorderW = data.backdropBorderWidth) !== null && _data$backdropBorderW !== undefined ? _data$backdropBorderW : 0;
        var backdropCornerRadius = (_data$backdropCornerR = data.backdropCornerRadius) !== null && _data$backdropCornerR !== undefined ? _data$backdropCornerR : 0;
        var rawLabelPadding = (_data$backdropLabelPa = data.backdropLabelPadding) !== null && _data$backdropLabelPa !== undefined ? _data$backdropLabelPa : -1;
        var backdropLabelPadding = rawLabelPadding < 0 ? backdropPadding : rawLabelPadding;
        var backdropArea = (_BACKDROP_AREA_MAP = BACKDROP_AREA_MAP[(_data$backdropArea = data.backdropArea) !== null && _data$backdropArea !== undefined ? _data$backdropArea : "both"]) !== null && _BACKDROP_AREA_MAP !== undefined ? _BACKDROP_AREA_MAP : 0;
        var backdropData = {
          key,
          nodeIndex,
          label: data.label,
          labelWidth,
          labelHeight,
          textHeight,
          type: "default",
          position: data.labelPosition || DEFAULT_NODE_DISPLAY_DATA.labelPosition,
          labelAngle: (_data$labelAngle4 = data.labelAngle) !== null && _data$labelAngle4 !== undefined ? _data$labelAngle4 : 0,
          backdropColor,
          backdropShadowColor,
          backdropShadowBlur,
          backdropPadding,
          backdropBorderColor,
          backdropBorderWidth,
          backdropCornerRadius,
          backdropLabelPadding,
          backdropArea,
          labelBoxOffset: [labelBoxOffsetX, labelBoxOffsetY]
        };
        backdropProgram.processBackdrop(i, backdropData);
      }
      backdropProgram.invalidateBuffers();
      backdropProgram.render(params);
    }
  }, {
    key: "renderLabelBackgrounds",
    value: function renderLabelBackgrounds(params, depth) {
      var _this$internals7 = this.internals, { labelBackgroundProgram, nodeDataCache, nodeDataTexture } = _this$internals7;
      var eventsEnabled = KIND_REGISTRY.nodeLabel.writesPickingThisFrame(this.internals);
      var nodes = [];
      var _iterator5 = _createForOfIteratorHelper(this.displayedNodeLabels), _step5;
      try {
        for (_iterator5.s();!(_step5 = _iterator5.n()).done; ) {
          var _key2 = _step5.value;
          var _data4 = nodeDataCache[_key2];
          if (!_data4 || _data4.visibility === "hidden")
            continue;
          if (depth && _data4.labelDepth !== depth)
            continue;
          if (!eventsEnabled && !_data4.labelBackgroundColor)
            continue;
          nodes.push(_key2);
        }
      } catch (err) {
        _iterator5.e(err);
      } finally {
        _iterator5.f();
      }
      if (nodes.length === 0)
        return;
      labelBackgroundProgram.reallocate(nodes.length);
      for (var i = 0;i < nodes.length; i++) {
        var _nodeDataTexture$getI2, _POSITION_MODE_MAP2, _data$labelAngle5, _data$labelBackground2;
        var key = nodes[i];
        var data = nodeDataCache[key];
        var nodeIndex = (_nodeDataTexture$getI2 = nodeDataTexture === null || nodeDataTexture === undefined ? undefined : nodeDataTexture.getIndex(key)) !== null && _nodeDataTexture$getI2 !== undefined ? _nodeDataTexture$getI2 : -1;
        if (nodeIndex < 0)
          continue;
        var _this$measureNodeLabe2 = this.measureNodeLabel(data), { width: labelWidth, height: labelHeight, textHeight } = _this$measureNodeLabe2;
        var pickingIndex = pickingIdOf(this.internals.pickingState, "nodeLabel", key) || pickingIdOf(this.internals.pickingState, "node", key);
        var bgColor = data.labelBackgroundColor ? floatColor(data.labelBackgroundColor) : floatColor("transparent");
        var bgData = {
          nodeIndex,
          id: indexToColor(pickingIndex),
          color: bgColor,
          labelWidth,
          labelHeight,
          textHeight,
          positionMode: (_POSITION_MODE_MAP2 = POSITION_MODE_MAP[data.labelPosition || DEFAULT_NODE_DISPLAY_DATA.labelPosition]) !== null && _POSITION_MODE_MAP2 !== undefined ? _POSITION_MODE_MAP2 : 0,
          labelAngle: (_data$labelAngle5 = data.labelAngle) !== null && _data$labelAngle5 !== undefined ? _data$labelAngle5 : 0,
          padding: (_data$labelBackground2 = data.labelBackgroundPadding) !== null && _data$labelBackground2 !== undefined ? _data$labelBackground2 : DEFAULT_LABEL_BACKGROUND_PADDING
        };
        labelBackgroundProgram.processLabelBackground(i, bgData);
      }
      labelBackgroundProgram.invalidateBuffers();
      labelBackgroundProgram.render(params);
    }
  }, {
    key: "cacheAttachments",
    value: function cacheAttachments(depth) {
      var _this$internals8 = this.internals, { attachmentManager, pixelRatio, nodeDataCache, nodesWithBackdrop, graph } = _this$internals8;
      if (!attachmentManager)
        return;
      var _iterator6 = _createForOfIteratorHelper(nodesWithBackdrop), _step6;
      try {
        for (_iterator6.s();!(_step6 = _iterator6.n()).done; ) {
          var key = _step6.value;
          if (!this.displayedNodeLabels.has(key))
            continue;
          var data = nodeDataCache[key];
          if (!data || data.visibility === "hidden")
            continue;
          if (depth && data.depth !== depth)
            continue;
          if (!data.labelAttachment)
            continue;
          var attrs = graph.getNodeAttributes(key);
          var _this$measureNodeLabe3 = this.measureNodeLabel(data), { width: labelWidth, height: labelHeight } = _this$measureNodeLabe3;
          var context = {
            node: key,
            attributes: attrs,
            pixelRatio,
            labelWidth,
            labelHeight
          };
          attachmentManager.renderAttachment(key, data.labelAttachment, context);
        }
      } catch (err) {
        _iterator6.e(err);
      } finally {
        _iterator6.f();
      }
      attachmentManager.regenerateAtlas();
    }
  }, {
    key: "renderAttachments",
    value: function renderAttachments(params, depth) {
      var _this$internals9 = this.internals, { attachmentManager, attachmentProgram, nodeDataCache, nodesWithBackdrop, pixelRatio, nodeDataTexture } = _this$internals9;
      if (!attachmentManager || !attachmentProgram)
        return;
      var validCount = 0;
      attachmentProgram.reallocateAttachments(nodesWithBackdrop.size);
      var _iterator7 = _createForOfIteratorHelper(nodesWithBackdrop), _step7;
      try {
        for (_iterator7.s();!(_step7 = _iterator7.n()).done; ) {
          var _nodeDataTexture$getI3, _ATTACHMENT_PLACEMENT, _POSITION_MODE_MAP3, _data$labelAngle6;
          var key = _step7.value;
          if (!this.displayedNodeLabels.has(key))
            continue;
          var data = nodeDataCache[key];
          if (!data || data.visibility === "hidden")
            continue;
          if (depth && data.labelDepth !== depth)
            continue;
          if (!data.labelAttachment)
            continue;
          var entry = attachmentManager.getEntry(key, data.labelAttachment);
          if (!entry)
            continue;
          var nodeIndex = (_nodeDataTexture$getI3 = nodeDataTexture === null || nodeDataTexture === undefined ? undefined : nodeDataTexture.getIndex(key)) !== null && _nodeDataTexture$getI3 !== undefined ? _nodeDataTexture$getI3 : -1;
          if (nodeIndex < 0)
            continue;
          var _this$measureNodeLabe4 = this.measureNodeLabel(data), { width: labelWidth, height: labelHeight, textHeight } = _this$measureNodeLabe4;
          var attachmentPlacement = (_ATTACHMENT_PLACEMENT = ATTACHMENT_PLACEMENT_MAP[data.labelAttachmentPlacement || "below"]) !== null && _ATTACHMENT_PLACEMENT !== undefined ? _ATTACHMENT_PLACEMENT : 0;
          attachmentProgram.processAttachment(validCount, {
            nodeIndex,
            atlasX: entry.x,
            atlasY: entry.y,
            atlasW: entry.width,
            atlasH: entry.height,
            attachWidth: entry.width / pixelRatio,
            attachHeight: entry.height / pixelRatio,
            positionMode: (_POSITION_MODE_MAP3 = POSITION_MODE_MAP[data.labelPosition || DEFAULT_NODE_DISPLAY_DATA.labelPosition]) !== null && _POSITION_MODE_MAP3 !== undefined ? _POSITION_MODE_MAP3 : 0,
            attachmentPlacement,
            labelWidth,
            labelHeight,
            textHeight,
            labelAngle: (_data$labelAngle6 = data.labelAngle) !== null && _data$labelAngle6 !== undefined ? _data$labelAngle6 : 0
          });
          validCount++;
        }
      } catch (err) {
        _iterator7.e(err);
      } finally {
        _iterator7.f();
      }
      if (validCount === 0)
        return;
      attachmentProgram.reallocateAttachments(validCount);
      attachmentManager.bindTexture(ATTACHMENT_TEXTURE_UNIT);
      attachmentProgram.invalidateBuffers();
      attachmentProgram.render(params);
    }
  }, {
    key: "computeDisplayedEdgeLabels",
    value: function computeDisplayedEdgeLabels() {
      var _this$internals0 = this.internals, { graph, stateManager, settings, edgesWithForcedLabels } = _this$internals0;
      var highlightedNodes = stateManager.getHighlightedNodes();
      var anchors = settings.edgeLabelAnchors === "allNodes" ? new Set(this.edgeAnchorGrid.getLabelsToDisplay(this.internals.getCameraState().ratio, settings.labelDensity)) : this.displayedNodeLabels;
      var hovered = stateManager.hovered;
      var list = edgeLabelsToDisplayFromNodes({
        graph,
        hoveredNode: (hovered === null || hovered === undefined ? undefined : hovered.kind) === "node" ? hovered.key : null,
        displayedNodeLabels: anchors,
        highlightedNodes
      });
      extend(list, edgesWithForcedLabels);
      this.edgeLabelCandidates = list;
      this.displayedEdgeLabels = new Set;
    }
  }, {
    key: "filterEdgeLabelsForDepth",
    value: function filterEdgeLabelsForDepth(depth) {
      var _this$internals1 = this.internals, { graph, nodeDataCache, edgeDataCache } = _this$internals1;
      var result = [];
      var seen = new Set;
      for (var i = 0, l = this.edgeLabelCandidates.length;i < l; i++) {
        var edge = this.edgeLabelCandidates[i];
        if (seen.has(edge))
          continue;
        seen.add(edge);
        var extremities = graph.extremities(edge);
        var sourceData = nodeDataCache[extremities[0]];
        var targetData = nodeDataCache[extremities[1]];
        var edgeData = edgeDataCache[edge];
        if (!edgeData || !sourceData || !targetData)
          continue;
        if (edgeData.visibility === "hidden" || edgeData.labelVisibility === "hidden" || sourceData.visibility === "hidden" || targetData.visibility === "hidden")
          continue;
        if (depth && edgeData.labelDepth !== depth)
          continue;
        if (!edgeData.label)
          continue;
        result.push(edge);
      }
      return result;
    }
  }, {
    key: "renderEdgeLabels",
    value: function renderEdgeLabels(params, depth) {
      var _this$internals10 = this.internals, { graph, nodeDataCache, edgeDataCache, primitives, edgeLabelProgram, nodeDataTexture, edgeDataTexture } = _this$internals10;
      if (!edgeLabelProgram)
        return;
      var edgesToRender = this.filterEdgeLabelsForDepth(depth);
      var _iterator8 = _createForOfIteratorHelper(edgesToRender), _step8;
      try {
        for (_iterator8.s();!(_step8 = _iterator8.n()).done; ) {
          var _edge2 = _step8.value;
          this.displayedEdgeLabels.add(_edge2);
        }
      } catch (err) {
        _iterator8.e(err);
      } finally {
        _iterator8.f();
      }
      if (edgesToRender.length === 0)
        return;
      if (this.labelsDirty) {
        var _primitives$edges$lab, _primitives$edges;
        var totalCharacters = 0;
        var _iterator9 = _createForOfIteratorHelper(edgesToRender), _step9;
        try {
          for (_iterator9.s();!(_step9 = _iterator9.n()).done; ) {
            var edge = _step9.value;
            totalCharacters += edgeDataCache[edge].label.length;
          }
        } catch (err) {
          _iterator9.e(err);
        } finally {
          _iterator9.f();
        }
        edgeLabelProgram.reallocate(totalCharacters);
        var defaultEdgeLabelMargin = (_primitives$edges$lab = primitives === null || primitives === undefined || (_primitives$edges = primitives.edges) === null || _primitives$edges === undefined || (_primitives$edges = _primitives$edges.label) === null || _primitives$edges === undefined ? undefined : _primitives$edges.margin) !== null && _primitives$edges$lab !== undefined ? _primitives$edges$lab : 5;
        var defaultEdgeLabelPosition = "over";
        var characterOffset = 0;
        var _iterator0 = _createForOfIteratorHelper(edgesToRender), _step0;
        try {
          for (_iterator0.s();!(_step0 = _iterator0.n()).done; ) {
            var _edgeData$labelPositi, _edgeData$zIndex;
            var _edge = _step0.value;
            var extremities = graph.extremities(_edge);
            var sourceKey = extremities[0];
            var targetKey = extremities[1];
            var sourceData = nodeDataCache[sourceKey];
            var targetData = nodeDataCache[targetKey];
            var edgeData = edgeDataCache[_edge];
            var sourceNodeIndex = nodeDataTexture.getIndex(sourceKey);
            var targetNodeIndex = nodeDataTexture.getIndex(targetKey);
            var edgeIndex = edgeDataTexture.getIndex(_edge);
            var labelData = {
              text: edgeData.label,
              x: (sourceData.x + targetData.x) / 2,
              y: (sourceData.y + targetData.y) / 2,
              size: DEFAULT_EDGE_LABEL_SIZE,
              color: edgeData.labelColor,
              nodeSize: 0,
              nodeIndex: -1,
              margin: defaultEdgeLabelMargin,
              position: (_edgeData$labelPositi = edgeData.labelPosition) !== null && _edgeData$labelPositi !== undefined ? _edgeData$labelPositi : defaultEdgeLabelPosition,
              hidden: false,
              forceLabel: hasForcedLabel(edgeData),
              type: "default",
              zIndex: (_edgeData$zIndex = edgeData.zIndex) !== null && _edgeData$zIndex !== undefined ? _edgeData$zIndex : 0,
              parentType: "edge",
              parentKey: _edge,
              fontKey: "",
              labelAngle: 0,
              sourceX: sourceData.x,
              sourceY: sourceData.y,
              targetX: targetData.x,
              targetY: targetData.y,
              sourceSize: sourceData.size,
              targetSize: targetData.size,
              sourceShape: sourceData.shape || "circle",
              targetShape: targetData.shape || "circle",
              edgeSize: edgeData.size,
              offset: 0,
              edgeAttributes: edgeData,
              sourceNodeIndex,
              targetNodeIndex,
              edgeIndex
            };
            var charsProcessed = edgeLabelProgram.processEdgeLabel(_edge, characterOffset, labelData);
            characterOffset += charsProcessed;
          }
        } catch (err) {
          _iterator0.e(err);
        } finally {
          _iterator0.f();
        }
        edgeLabelProgram.invalidateBuffers();
      }
      edgeLabelProgram.render(params);
    }
  }, {
    key: "renderEdgeLabelBackgrounds",
    value: function renderEdgeLabelBackgrounds(params, depth) {
      var _primitives$edges$lab2, _primitives$edges2;
      var _this$internals11 = this.internals, { edgeLabelBackgroundProgram, edgeLabelProgram, edgeDataCache, primitives, edgeDataTexture } = _this$internals11;
      if (!edgeDataTexture || !edgeLabelProgram || !edgeLabelBackgroundProgram)
        return;
      var eventsEnabled = KIND_REGISTRY.edgeLabel.writesPickingThisFrame(this.internals);
      var defaultEdgeLabelMargin = (_primitives$edges$lab2 = primitives === null || primitives === undefined || (_primitives$edges2 = primitives.edges) === null || _primitives$edges2 === undefined || (_primitives$edges2 = _primitives$edges2.label) === null || _primitives$edges2 === undefined ? undefined : _primitives$edges2.margin) !== null && _primitives$edges$lab2 !== undefined ? _primitives$edges$lab2 : 5;
      var defaultEdgeLabelPosition = "over";
      var candidates = this.filterEdgeLabelsForDepth(depth);
      var toRender = [];
      var _iterator1 = _createForOfIteratorHelper(candidates), _step1;
      try {
        for (_iterator1.s();!(_step1 = _iterator1.n()).done; ) {
          var _edge3 = _step1.value;
          if (!eventsEnabled && !edgeDataCache[_edge3].labelBackgroundColor)
            continue;
          toRender.push(_edge3);
        }
      } catch (err) {
        _iterator1.e(err);
      } finally {
        _iterator1.f();
      }
      if (toRender.length === 0)
        return;
      edgeLabelBackgroundProgram.reallocate(toRender.length);
      for (var i = 0;i < toRender.length; i++) {
        var _edgeData$labelPositi2, _EDGE_POSITION_MODE_M, _edgeData$labelBackgr;
        var edge = toRender[i];
        var edgeData = edgeDataCache[edge];
        var text = edgeData.label;
        var totalTextWidth = edgeLabelProgram.measureLabelAtlasWidth(text);
        var position = (_edgeData$labelPositi2 = edgeData.labelPosition) !== null && _edgeData$labelPositi2 !== undefined ? _edgeData$labelPositi2 : defaultEdgeLabelPosition;
        var positionMode = typeof position === "string" ? (_EDGE_POSITION_MODE_M = EDGE_POSITION_MODE_MAP[position]) !== null && _EDGE_POSITION_MODE_M !== undefined ? _EDGE_POSITION_MODE_M : 0 : 0;
        var pickingIndex = pickingIdOf(this.internals.pickingState, "edgeLabel", edge) || pickingIdOf(this.internals.pickingState, "edge", edge);
        var bgColor = edgeData.labelBackgroundColor ? floatColor(edgeData.labelBackgroundColor) : floatColor("transparent");
        var data = {
          edgeIndex: edgeDataTexture.getIndex(edge),
          baseFontSize: DEFAULT_EDGE_LABEL_SIZE,
          totalTextWidth,
          positionMode,
          margin: defaultEdgeLabelMargin,
          padding: (_edgeData$labelBackgr = edgeData.labelBackgroundPadding) !== null && _edgeData$labelBackgr !== undefined ? _edgeData$labelBackgr : DEFAULT_EDGE_LABEL_PADDING,
          color: bgColor,
          id: indexToColor(pickingIndex),
          edgeAttributes: edgeData
        };
        edgeLabelBackgroundProgram.processEdgeLabelBackground(i, edge, data);
      }
      edgeLabelBackgroundProgram.invalidateBuffers();
      edgeLabelBackgroundProgram.render(params);
    }
  }]);
}();
var StateManager = /* @__PURE__ */ function() {
  function StateManager(scheduleRefresh, customNodeStateDefaults, customEdgeStateDefaults, customGraphStateDefaults) {
    _classCallCheck(this, StateManager);
    _defineProperty(this, "nodeStates", new Map);
    _defineProperty(this, "edgeStates", new Map);
    _defineProperty(this, "hovered", null);
    _defineProperty(this, "dirtyNodes", new Set);
    _defineProperty(this, "dirtyEdges", new Set);
    _defineProperty(this, "graphStateChanged", false);
    _defineProperty(this, "graphStateFlagsDirty", false);
    this.scheduleRefresh = scheduleRefresh;
    this.customNodeStateDefaults = customNodeStateDefaults;
    this.customEdgeStateDefaults = customEdgeStateDefaults;
    this.customGraphStateDefaults = customGraphStateDefaults;
    this.graphState = createGraphState(customGraphStateDefaults);
  }
  return _createClass(StateManager, [{
    key: "getNodeState",
    value: function getNodeState(key) {
      key = "" + key;
      var state = this.nodeStates.get(key);
      if (!state) {
        state = createNodeState(this.customNodeStateDefaults);
        this.nodeStates.set(key, state);
      }
      return state;
    }
  }, {
    key: "getEdgeState",
    value: function getEdgeState(key) {
      key = "" + key;
      var state = this.edgeStates.get(key);
      if (!state) {
        state = createEdgeState(this.customEdgeStateDefaults);
        this.edgeStates.set(key, state);
      }
      return state;
    }
  }, {
    key: "getGraphState",
    value: function getGraphState() {
      this.flushGraphStateFlags();
      return this.graphState;
    }
  }, {
    key: "getHighlightedNodes",
    value: function getHighlightedNodes() {
      var highlighted = new Set;
      var _iterator = _createForOfIteratorHelper(this.nodeStates), _step;
      try {
        for (_iterator.s();!(_step = _iterator.n()).done; ) {
          var _step$value = _slicedToArray(_step.value, 2), key = _step$value[0], state = _step$value[1];
          if (state.isHighlighted)
            highlighted.add(key);
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      return highlighted;
    }
  }, {
    key: "setNodeState",
    value: function setNodeState(key, state) {
      key = "" + key;
      var currentState = this.getNodeState(key);
      if (!hasNewPartialProps(currentState, state))
        return;
      var newState = _objectSpread2(_objectSpread2({}, currentState), state);
      this.nodeStates.set(key, newState);
      this.dirtyNodes.add(key);
      this.updateHoveredNodeTracking(key, currentState, newState);
      this.graphStateFlagsDirty = true;
      this.scheduleRefresh();
    }
  }, {
    key: "setEdgeState",
    value: function setEdgeState(key, state) {
      key = "" + key;
      var currentState = this.getEdgeState(key);
      if (!hasNewPartialProps(currentState, state))
        return;
      var newState = _objectSpread2(_objectSpread2({}, currentState), state);
      this.edgeStates.set(key, newState);
      this.dirtyEdges.add(key);
      this.updateHoveredEdgeTracking(key, currentState, newState);
      this.graphStateFlagsDirty = true;
      this.scheduleRefresh();
    }
  }, {
    key: "setGraphState",
    value: function setGraphState(state) {
      if (!hasNewPartialProps(this.graphState, state))
        return;
      var merged = _objectSpread2(_objectSpread2({}, this.graphState), state);
      merged.isIdle = !merged.isPanning && !merged.isZooming && !merged.isDragging;
      this.graphState = merged;
      this.graphStateChanged = true;
      this.scheduleRefresh();
    }
  }, {
    key: "setNodesState",
    value: function setNodesState(keys, state) {
      var changed = false;
      var _iterator2 = _createForOfIteratorHelper(keys), _step2;
      try {
        for (_iterator2.s();!(_step2 = _iterator2.n()).done; ) {
          var key = _step2.value;
          key = "" + key;
          var currentState = this.getNodeState(key);
          if (!hasNewPartialProps(currentState, state))
            continue;
          var newState = _objectSpread2(_objectSpread2({}, currentState), state);
          this.nodeStates.set(key, newState);
          this.dirtyNodes.add(key);
          this.updateHoveredNodeTracking(key, currentState, newState);
          changed = true;
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
      if (changed) {
        this.graphStateFlagsDirty = true;
        this.scheduleRefresh();
      }
    }
  }, {
    key: "setEdgesState",
    value: function setEdgesState(keys, state) {
      var changed = false;
      var _iterator3 = _createForOfIteratorHelper(keys), _step3;
      try {
        for (_iterator3.s();!(_step3 = _iterator3.n()).done; ) {
          var key = _step3.value;
          key = "" + key;
          var currentState = this.getEdgeState(key);
          if (!hasNewPartialProps(currentState, state))
            continue;
          var newState = _objectSpread2(_objectSpread2({}, currentState), state);
          this.edgeStates.set(key, newState);
          this.dirtyEdges.add(key);
          this.updateHoveredEdgeTracking(key, currentState, newState);
          changed = true;
        }
      } catch (err) {
        _iterator3.e(err);
      } finally {
        _iterator3.f();
      }
      if (changed) {
        this.graphStateFlagsDirty = true;
        this.scheduleRefresh();
      }
    }
  }, {
    key: "markNodesDirty",
    value: function markNodesDirty(keys) {
      var _iterator4 = _createForOfIteratorHelper(keys), _step4;
      try {
        for (_iterator4.s();!(_step4 = _iterator4.n()).done; ) {
          var key = _step4.value;
          this.dirtyNodes.add(key);
        }
      } catch (err) {
        _iterator4.e(err);
      } finally {
        _iterator4.f();
      }
      this.scheduleRefresh();
    }
  }, {
    key: "removeNode",
    value: function removeNode(key) {
      this.nodeStates["delete"](key);
      this.dirtyNodes["delete"](key);
      this.clearHoveredFor("node", key);
      this.graphStateFlagsDirty = true;
      this.scheduleRefresh();
    }
  }, {
    key: "removeEdge",
    value: function removeEdge(key) {
      this.edgeStates["delete"](key);
      this.dirtyEdges["delete"](key);
      this.clearHoveredFor("edge", key);
      this.graphStateFlagsDirty = true;
      this.scheduleRefresh();
    }
  }, {
    key: "pruneNodes",
    value: function pruneNodes(keep) {
      var _iterator5 = _createForOfIteratorHelper(this.nodeStates.keys()), _step5;
      try {
        for (_iterator5.s();!(_step5 = _iterator5.n()).done; ) {
          var key = _step5.value;
          if (!keep(key))
            this.removeNode(key);
        }
      } catch (err) {
        _iterator5.e(err);
      } finally {
        _iterator5.f();
      }
    }
  }, {
    key: "pruneEdges",
    value: function pruneEdges(keep) {
      var _iterator6 = _createForOfIteratorHelper(this.edgeStates.keys()), _step6;
      try {
        for (_iterator6.s();!(_step6 = _iterator6.n()).done; ) {
          var key = _step6.value;
          if (!keep(key))
            this.removeEdge(key);
        }
      } catch (err) {
        _iterator6.e(err);
      } finally {
        _iterator6.f();
      }
    }
  }, {
    key: "clearNodes",
    value: function clearNodes() {
      this.nodeStates.clear();
      this.dirtyNodes.clear();
      this.clearHoveredForKinds(kindsDependingOn("node"));
      this.graphStateFlagsDirty = true;
      this.scheduleRefresh();
    }
  }, {
    key: "clearEdges",
    value: function clearEdges() {
      this.edgeStates.clear();
      this.dirtyEdges.clear();
      this.clearHoveredForKinds(kindsDependingOn("edge"));
      this.graphStateFlagsDirty = true;
      this.scheduleRefresh();
    }
  }, {
    key: "resetGraphState",
    value: function resetGraphState() {
      this.graphState = createGraphState(this.customGraphStateDefaults);
      this.graphStateChanged = false;
      this.graphStateFlagsDirty = false;
    }
  }, {
    key: "clearDirtyTracking",
    value: function clearDirtyTracking() {
      this.dirtyNodes.clear();
      this.dirtyEdges.clear();
      this.graphStateChanged = false;
    }
  }, {
    key: "setHovered",
    value: function setHovered(hit) {
      this.hovered = hit;
    }
  }, {
    key: "clearHoveredFor",
    value: function clearHoveredFor(target, key) {
      if (this.hovered && this.hovered.key === key && kindsDependingOn(target).includes(this.hovered.kind)) {
        this.hovered = null;
      }
    }
  }, {
    key: "clearHoveredForKinds",
    value: function clearHoveredForKinds(kinds) {
      if (this.hovered && kinds.includes(this.hovered.kind))
        this.hovered = null;
    }
  }, {
    key: "updateGraphStateFromNodes",
    value: function updateGraphStateFromNodes() {
      var _this$hovered;
      var hasHovered = false;
      var hasHighlighted = false;
      var isDragging = false;
      var _iterator7 = _createForOfIteratorHelper(this.nodeStates), _step7;
      try {
        for (_iterator7.s();!(_step7 = _iterator7.n()).done; ) {
          var _step7$value = _slicedToArray(_step7.value, 2), state = _step7$value[1];
          if (state.isHovered)
            hasHovered = true;
          if (state.isHighlighted)
            hasHighlighted = true;
          if (state.isDragged)
            isDragging = true;
          if (hasHovered && hasHighlighted && isDragging)
            break;
        }
      } catch (err) {
        _iterator7.e(err);
      } finally {
        _iterator7.f();
      }
      if (!hasHovered && ((_this$hovered = this.hovered) === null || _this$hovered === undefined ? undefined : _this$hovered.kind) === "edge")
        hasHovered = true;
      var isIdle = !this.graphState.isPanning && !this.graphState.isZooming && !isDragging;
      if (this.graphState.hasHovered !== hasHovered || this.graphState.hasHighlighted !== hasHighlighted || this.graphState.isDragging !== isDragging || this.graphState.isIdle !== isIdle) {
        this.graphStateChanged = true;
      }
      this.graphState = _objectSpread2(_objectSpread2({}, this.graphState), {}, {
        hasHovered,
        hasHighlighted,
        isDragging,
        isIdle
      });
    }
  }, {
    key: "updateGraphStateFromEdges",
    value: function updateGraphStateFromEdges() {
      var _this$hovered2;
      var hasHovered = ((_this$hovered2 = this.hovered) === null || _this$hovered2 === undefined ? undefined : _this$hovered2.kind) === "node";
      if (!hasHovered) {
        var _iterator8 = _createForOfIteratorHelper(this.edgeStates), _step8;
        try {
          for (_iterator8.s();!(_step8 = _iterator8.n()).done; ) {
            var _step8$value = _slicedToArray(_step8.value, 2), state = _step8$value[1];
            if (state.isHovered) {
              hasHovered = true;
              break;
            }
          }
        } catch (err) {
          _iterator8.e(err);
        } finally {
          _iterator8.f();
        }
      }
      if (this.graphState.hasHovered !== hasHovered) {
        this.graphStateChanged = true;
      }
      this.graphState = _objectSpread2(_objectSpread2({}, this.graphState), {}, {
        hasHovered
      });
    }
  }, {
    key: "flushGraphStateFlags",
    value: function flushGraphStateFlags() {
      if (!this.graphStateFlagsDirty)
        return;
      this.updateGraphStateFromNodes();
      this.updateGraphStateFromEdges();
      this.graphStateFlagsDirty = false;
    }
  }, {
    key: "updateHoveredNodeTracking",
    value: function updateHoveredNodeTracking(key, oldState, newState) {
      var _this$hovered4;
      if (oldState.isHovered === newState.isHovered)
        return;
      if (newState.isHovered) {
        var _this$hovered3;
        if (((_this$hovered3 = this.hovered) === null || _this$hovered3 === undefined ? undefined : _this$hovered3.kind) === "node" && this.hovered.key !== key) {
          var prevKey = this.hovered.key;
          var prevState = this.getNodeState(prevKey);
          this.nodeStates.set(prevKey, _objectSpread2(_objectSpread2({}, prevState), {}, {
            isHovered: false
          }));
          this.dirtyNodes.add(prevKey);
        }
        this.hovered = {
          kind: "node",
          key
        };
      } else if (((_this$hovered4 = this.hovered) === null || _this$hovered4 === undefined ? undefined : _this$hovered4.kind) === "node" && this.hovered.key === key) {
        this.hovered = null;
      }
    }
  }, {
    key: "updateHoveredEdgeTracking",
    value: function updateHoveredEdgeTracking(key, oldState, newState) {
      var _this$hovered6;
      if (oldState.isHovered === newState.isHovered)
        return;
      if (newState.isHovered) {
        var _this$hovered5;
        if (((_this$hovered5 = this.hovered) === null || _this$hovered5 === undefined ? undefined : _this$hovered5.kind) === "edge" && this.hovered.key !== key) {
          var prevKey = this.hovered.key;
          var prevState = this.getEdgeState(prevKey);
          this.edgeStates.set(prevKey, _objectSpread2(_objectSpread2({}, prevState), {}, {
            isHovered: false
          }));
          this.dirtyEdges.add(prevKey);
        }
        this.hovered = {
          kind: "edge",
          key
        };
      } else if (((_this$hovered6 = this.hovered) === null || _this$hovered6 === undefined ? undefined : _this$hovered6.kind) === "edge" && this.hovered.key === key) {
        this.hovered = null;
      }
    }
  }]);
}();
var EDGE_FRAME_TEXTURE_UNIT = 1;
var NODE_FRAME_TEXTURE_UNIT = 2;
var NODE_DATA_TEXTURE_UNIT = 3;
var EDGE_DATA_TEXTURE_UNIT = 4;
var Sigma$1 = /* @__PURE__ */ function(_TypedEventEmitter) {
  function Sigma(graph, container) {
    var _styles$nodes, _styles$edges, _resolvedPrimitives$d, _resolvedPrimitives$n;
    var _this;
    var options = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
    _classCallCheck(this, Sigma);
    _this = _callSuper(this, Sigma);
    _defineProperty(_this, "nodeReducer", null);
    _defineProperty(_this, "edgeReducer", null);
    _defineProperty(_this, "stageCanvas", null);
    _defineProperty(_this, "mouseLayer", null);
    _defineProperty(_this, "gestureHint", null);
    _defineProperty(_this, "extraElements", {});
    _defineProperty(_this, "webGLContext", null);
    _defineProperty(_this, "pickingFrameBuffer", null);
    _defineProperty(_this, "pickingTexture", null);
    _defineProperty(_this, "pickingDepthBuffer", null);
    _defineProperty(_this, "activeListeners", {});
    _defineProperty(_this, "nodeVariableEntries", []);
    _defineProperty(_this, "edgeVariableEntries", []);
    _defineProperty(_this, "edgePathsByName", new Map);
    _defineProperty(_this, "nodeProgramIndex", {});
    _defineProperty(_this, "edgeProgramIndex", {});
    _defineProperty(_this, "edgeTextureIndexCache", {});
    _defineProperty(_this, "nodeGraphCoords", {});
    _defineProperty(_this, "nodeExtent", {
      x: [0, 1],
      y: [0, 1]
    });
    _defineProperty(_this, "matrix", identity());
    _defineProperty(_this, "invMatrix", identity());
    _defineProperty(_this, "correctionRatio", 1);
    _defineProperty(_this, "frameId", 0);
    _defineProperty(_this, "customBBox", null);
    _defineProperty(_this, "gpuTimerExt", undefined);
    _defineProperty(_this, "activeGpuTimerQuery", null);
    _defineProperty(_this, "pendingGpuTimerQueries", []);
    _defineProperty(_this, "normalizationFunction", createNormalizationFunction({
      x: [0, 1],
      y: [0, 1]
    }));
    _defineProperty(_this, "graphToViewportRatio", 1);
    _defineProperty(_this, "pickingState", createPickingState());
    _defineProperty(_this, "prevNodeVisibilities", {});
    _defineProperty(_this, "width", 0);
    _defineProperty(_this, "height", 0);
    _defineProperty(_this, "autoRescaleFrozen", false);
    _defineProperty(_this, "stylesDeclaration", null);
    _defineProperty(_this, "resolvedStageStyle", {});
    _defineProperty(_this, "renderFrame", null);
    _defineProperty(_this, "contextLost", false);
    _defineProperty(_this, "pendingProcess", "full");
    _defineProperty(_this, "needToRefreshState", false);
    _defineProperty(_this, "checkEdgesEventsFrame", null);
    _defineProperty(_this, "edgeStyleAnalysis", {
      dependency: "static",
      xAttribute: null,
      yAttribute: null
    });
    _defineProperty(_this, "depthLayers", _toConsumableArray(DEFAULT_DEPTH_LAYERS));
    _defineProperty(_this, "customLayerPrograms", new Map);
    _defineProperty(_this, "nodeShapeSlug", null);
    _defineProperty(_this, "sdfAtlas", null);
    _defineProperty(_this, "depthRanges", {
      nodes: {},
      edges: {}
    });
    _defineProperty(_this, "nodeBaseDepth", {});
    _defineProperty(_this, "edgeBaseDepth", {});
    var { primitives, styles, settings: _options$settings } = options, settings = _options$settings === undefined ? {} : _options$settings, { nodeReducer, edgeReducer, customNodeState, customEdgeState, customGraphState } = options;
    _this.stateManager = new StateManager(function() {
      return _this.scheduleStateRefresh();
    }, customNodeState, customEdgeState, customGraphState);
    var resolvedPrimitives = primitives !== null && primitives !== undefined ? primitives : DEFAULT_PRIMITIVES2;
    _this.stylesDeclaration = styles ? {
      nodes: (_styles$nodes = styles.nodes) !== null && _styles$nodes !== undefined ? _styles$nodes : DEFAULT_STYLES$1.nodes,
      edges: (_styles$edges = styles.edges) !== null && _styles$edges !== undefined ? _styles$edges : DEFAULT_STYLES$1.edges,
      stage: styles.stage
    } : DEFAULT_STYLES$1;
    _this.nodeReducer = nodeReducer !== null && nodeReducer !== undefined ? nodeReducer : null;
    _this.edgeReducer = edgeReducer !== null && edgeReducer !== undefined ? edgeReducer : null;
    var nodeStyleAnalysis = analyzeStyleDeclaration(_this.stylesDeclaration.nodes);
    if (_this.nodeReducer)
      nodeStyleAnalysis.dependency = "graph-state";
    _this.edgeStyleAnalysis = analyzeStyleDeclaration(_this.stylesDeclaration.edges);
    if (_this.edgeReducer)
      _this.edgeStyleAnalysis.dependency = "graph-state";
    if (_this.stylesDeclaration.stage) {
      _this.resolvedStageStyle = evaluateStageStyle(_this.stylesDeclaration.stage, _this.stateManager.graphState);
    }
    var resolvedSettings = resolveSettings(settings);
    validateSettings(resolvedSettings);
    if (resolvedSettings.enableNodeDrag) {
      var { xAttribute, yAttribute } = nodeStyleAnalysis;
      if ((!xAttribute || !yAttribute) && !resolvedSettings.dragPositionToAttributes) {
        throw new Error("Sigma: `enableNodeDrag` is true but position attribute names could not be inferred from styles. " + 'Either use attribute bindings for x/y in your node styles (e.g. `x: { attribute: "x" }`), ' + "or provide a `dragPositionToAttributes` setting.");
      }
    }
    validateGraph(graph);
    if (!(container instanceof HTMLElement))
      throw new Error("Sigma: container should be an html element.");
    _this.container = container;
    _this.edgeGroups = new EdgeGroupIndex(graph, function(edges, count) {
      for (var i = 0;i < edges.length; i++) {
        var state = _this.stateManager.getEdgeState(edges[i]);
        state.parallelIndex = i;
        state.parallelCount = count;
      }
    });
    var dragManager = new DragManager(graph, _this.viewportToGraph.bind(_this), _this.setNodesState.bind(_this), function(event, payload) {
      return _this.emit(event, payload);
    });
    _this.depthLayers = (_resolvedPrimitives$d = resolvedPrimitives.depthLayers) !== null && _resolvedPrimitives$d !== undefined ? _resolvedPrimitives$d : _toConsumableArray(DEFAULT_DEPTH_LAYERS);
    if (!(styles !== null && styles !== undefined && styles.nodes) && !DEFAULT_NODE_DEPTH_LAYERS.every(function(layer) {
      return _this.depthLayers.includes(layer);
    }))
      throw new Error("Sigma: depthLayers must include ".concat(DEFAULT_NODE_DEPTH_LAYERS.join(", "), " for the built-in node styles."));
    if (!(styles !== null && styles !== undefined && styles.edges) && !DEFAULT_EDGE_DEPTH_LAYERS.every(function(layer) {
      return _this.depthLayers.includes(layer);
    }))
      throw new Error("Sigma: depthLayers must include ".concat(DEFAULT_EDGE_DEPTH_LAYERS.join(", "), " for the built-in edge styles."));
    _this.itemBuckets = {
      nodes: new DepthBucketCollection(_this.depthLayers),
      edges: new DepthBucketCollection(_this.depthLayers)
    };
    _this.initWebGLContext();
    _this.mouseLayer = createElement("div", {
      position: "absolute",
      touchAction: "none",
      userSelect: "none"
    }, {
      class: "sigma-mouse"
    });
    _this.container.appendChild(_this.mouseLayer);
    if (_this.resolvedStageStyle.background) {
      _this.container.style.backgroundColor = _this.resolvedStageStyle.background;
    }
    if (_this.resolvedStageStyle.cursor) {
      _this.container.style.cursor = _this.resolvedStageStyle.cursor;
    }
    var nodeDataTexture = new NodeDataTexture(_this.webGLContext);
    var nodeFrameTexture = new FrameTexture(_this.webGLContext, {
      channels: 1
    });
    var edgeDataTexture = new EdgeDataTexture(_this.webGLContext);
    var edgeFrameTexture = new FrameTexture(_this.webGLContext, {
      channels: 4
    });
    var gl = _this.webGLContext;
    var hoverResolver = new HoverResolver({
      gl,
      getFrameBuffer: function getFrameBuffer() {
        return _this.pickingFrameBuffer;
      },
      getPixelRatio: function getPixelRatio() {
        return _this.internals.pixelRatio;
      },
      getDownSizingRatio: function getDownSizingRatio() {
        return _this.internals.settings.pickingDownSizingRatio;
      },
      isRenderPending: function isRenderPending() {
        return _this.renderFrame !== null;
      },
      onIndex: function onIndex(index, event) {
        var _this$pickingState$lo;
        return updateHover(_this.internals, (_this$pickingState$lo = _this.pickingState.lookup[index]) !== null && _this$pickingState$lo !== undefined ? _this$pickingState$lo : null, event);
      }
    });
    var programs = _this.initPrograms(resolvedPrimitives, resolvedSettings);
    var labelAttachments = resolvedPrimitives === null || resolvedPrimitives === undefined || (_resolvedPrimitives$n = resolvedPrimitives.nodes) === null || _resolvedPrimitives$n === undefined ? undefined : _resolvedPrimitives$n.labelAttachments;
    var attachmentManager = null;
    if (labelAttachments && Object.keys(labelAttachments).length > 0) {
      attachmentManager = new AttachmentManager(gl, labelAttachments, function() {
        return _this.scheduleRender();
      });
    }
    _this.internals = _objectSpread2(_objectSpread2({
      nodeDataCache: {},
      edgeDataCache: {},
      nodesWithForcedLabels: new Set,
      nodesWithBackdrop: new Set,
      edgesWithForcedLabels: new Set,
      settings: resolvedSettings,
      primitives: resolvedPrimitives,
      pixelRatio: getPixelRatio(),
      graph,
      stateManager: _this.stateManager,
      dragManager,
      hoverResolver,
      nodeStyleAnalysis,
      pickingState: _this.pickingState
    }, programs), {}, {
      attachmentManager,
      nodeDataTexture,
      nodeFrameTexture,
      edgeDataTexture,
      edgeFrameTexture,
      getDimensions: function getDimensions() {
        return _this.getDimensions();
      },
      getGraphDimensions: function getGraphDimensions() {
        return _this.getGraphDimensions();
      },
      getStagePadding: function getStagePadding() {
        return _this.getStagePadding();
      },
      getCameraState: function getCameraState() {
        return _this.camera.getState();
      },
      getHitAtPosition: function getHitAtPosition(pos) {
        return _this.getHitAtPosition(pos);
      },
      setNodeState: function setNodeState(key, state) {
        return _this.setNodeState(key, state);
      },
      setEdgeState: function setEdgeState(key, state) {
        return _this.setEdgeState(key, state);
      },
      updateContainerCursor: function updateContainerCursor() {
        return _this.updateContainerCursor();
      },
      scheduleRefresh: function scheduleRefresh() {
        return _this.scheduleRefresh();
      },
      viewportToFramedGraph: function viewportToFramedGraph(coords) {
        return _this.viewportToFramedGraph(coords);
      },
      viewportToGraph: function viewportToGraph(coords) {
        return _this.viewportToGraph(coords);
      },
      framedGraphToViewport: function framedGraphToViewport(coords) {
        return _this.framedGraphToViewport(coords);
      },
      scaleSize: function scaleSize(size) {
        return _this.scaleSize(size);
      },
      emit: function emit(event, payload) {
        return _this.emit(event, payload);
      }
    });
    _this.labelRenderer = new LabelRenderer(_this.internals);
    _this.resize();
    _this.initializeWebGLLabels();
    _this.camera = new Camera;
    _this.bindCameraHandlers();
    _this.mouseCaptor = new MouseCaptor(_this.mouseLayer, _this);
    _this.mouseCaptor.setSettings(_this.internals.settings);
    _this.touchCaptor = new TouchCaptor(_this.mouseLayer, _this);
    _this.touchCaptor.setSettings(_this.internals.settings);
    _this.bindEventHandlers();
    _this.bindGraphHandlers();
    _this.handleSettingsUpdate();
    _this.refresh();
    return _this;
  }
  _inherits(Sigma, _TypedEventEmitter);
  return _createClass(Sigma, [{
    key: "initializeWebGLLabels",
    value: function initializeWebGLLabels() {
      this.sdfAtlas = new SDFAtlasManager;
      this.sdfAtlas.registerFont({
        family: "sans-serif",
        weight: "normal",
        style: "normal"
      });
    }
  }, {
    key: "resetWebGLTexture",
    value: function resetWebGLTexture() {
      var gl = this.webGLContext;
      if (!this.pickingFrameBuffer)
        return this;
      var pickingWidth = Math.ceil(this.width * this.internals.pixelRatio / this.internals.settings.pickingDownSizingRatio);
      var pickingHeight = Math.ceil(this.height * this.internals.pixelRatio / this.internals.settings.pickingDownSizingRatio);
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.pickingFrameBuffer);
      if (this.pickingTexture)
        gl.deleteTexture(this.pickingTexture);
      var pickingTexture = gl.createTexture();
      if (pickingTexture) {
        gl.bindTexture(gl.TEXTURE_2D, pickingTexture);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, pickingWidth, pickingHeight, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, pickingTexture, 0);
        this.pickingTexture = pickingTexture;
      }
      if (this.pickingDepthBuffer)
        gl.deleteRenderbuffer(this.pickingDepthBuffer);
      var depthBuffer = gl.createRenderbuffer();
      if (depthBuffer) {
        gl.bindRenderbuffer(gl.RENDERBUFFER, depthBuffer);
        gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, pickingWidth, pickingHeight);
        gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, depthBuffer);
        this.pickingDepthBuffer = depthBuffer;
      }
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      return this;
    }
  }, {
    key: "bindCameraHandlers",
    value: function bindCameraHandlers() {
      var _this2 = this;
      this.activeListeners.camera = function() {
        _this2.refreshMatrices();
        _this2.labelRenderer.labelsDirty = true;
        _this2.scheduleRender();
      };
      this.activeListeners.cameraAnimationStart = function(_ref) {
        var { from, to } = _ref;
        if (from.ratio !== to.ratio)
          _this2.stateManager.setGraphState({
            isZooming: true
          });
      };
      this.activeListeners.cameraAnimationEnd = function() {
        _this2.stateManager.setGraphState({
          isZooming: false
        });
      };
      this.camera.on("updated", this.activeListeners.camera);
      this.camera.on("animationStart", this.activeListeners.cameraAnimationStart);
      this.camera.on("animationEnd", this.activeListeners.cameraAnimationEnd);
      return this;
    }
  }, {
    key: "unbindCameraHandlers",
    value: function unbindCameraHandlers() {
      this.camera.removeListener("updated", this.activeListeners.camera);
      this.camera.removeListener("animationStart", this.activeListeners.cameraAnimationStart);
      this.camera.removeListener("animationEnd", this.activeListeners.cameraAnimationEnd);
      return this;
    }
  }, {
    key: "getHitAtPosition",
    value: function getHitAtPosition(position) {
      var _this$pickingState$lo2;
      if (this.contextLost)
        return null;
      var gl = this.webGLContext;
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.pickingFrameBuffer);
      var color = getPixelColor(gl, this.pickingFrameBuffer, position.x, position.y, this.internals.pixelRatio, this.internals.settings.pickingDownSizingRatio);
      var index = colorToIndex.apply(undefined, _toConsumableArray(color));
      return (_this$pickingState$lo2 = this.pickingState.lookup[index]) !== null && _this$pickingState$lo2 !== undefined ? _this$pickingState$lo2 : null;
    }
  }, {
    key: "bindEventHandlers",
    value: function bindEventHandlers() {
      bindInteractionHandlers(this.internals, this.mouseCaptor, this.touchCaptor, this.activeListeners);
      return this;
    }
  }, {
    key: "bindGraphHandlers",
    value: function bindGraphHandlers$1() {
      var _this3 = this;
      bindGraphHandlers({
        graph: this.internals.graph,
        edgeGroups: this.edgeGroups,
        updateNode: this.updateNode.bind(this),
        removeNode: this.removeNode.bind(this),
        addEdge: this.addEdge.bind(this),
        updateEdge: this.updateEdge.bind(this),
        removeEdge: this.removeEdge.bind(this),
        clearEdgeState: this.clearEdgeState.bind(this),
        clearNodeState: this.clearNodeState.bind(this),
        clearEdgeIndices: this.clearEdgeIndices.bind(this),
        clearNodeIndices: this.clearNodeIndices.bind(this),
        refresh: this.refresh.bind(this),
        scheduleProcess: function scheduleProcess() {
          _this3.pendingProcess = "full";
          _this3.scheduleRender();
        },
        markNodesDirty: function markNodesDirty(nodes) {
          if (_this3.internals.nodeStyleAnalysis.dependency !== "graph-state")
            return;
          _this3.stateManager.markNodesDirty(nodes);
        }
      }, this.activeListeners);
      return this;
    }
  }, {
    key: "unbindGraphHandlers",
    value: function unbindGraphHandlers$1() {
      unbindGraphHandlers(this.internals.graph, this.activeListeners);
    }
  }, {
    key: "getNodeShapeId",
    value: function getNodeShapeId(data) {
      if (this.internals.nodeShapeMap && this.internals.nodeGlobalShapeIds && data.shape && data.shape in this.internals.nodeShapeMap) {
        return this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[data.shape]];
      }
      return getShapeId(data.shape || "circle");
    }
  }, {
    key: "processNodes",
    value: function processNodes() {
      var _this4 = this;
      var graph = this.internals.graph;
      var settings = this.internals.settings;
      var dimensions = this.getDimensions();
      var { autoRescale, autoRescaleContent } = settings;
      var nodeExtent = this.nodeExtent;
      if (autoRescale === false) {
        var { width, height } = dimensions;
        nodeExtent = {
          x: [-width / 2, width / 2],
          y: [-height / 2, height / 2]
        };
      } else if (autoRescale !== "once" || !this.autoRescaleFrozen) {
        nodeExtent = this.computeNodeExtent();
        if (autoRescaleContent !== "positions" && !this.customBBox)
          nodeExtent = computeFittedExtent({
            extent: nodeExtent,
            coords: this.nodeGraphCoords,
            nodeData: this.internals.nodeDataCache,
            dimensions,
            stagePadding: this.getStagePadding(),
            zoomToSizeRatioFunction: settings.zoomToSizeRatioFunction,
            itemSizesReference: settings.itemSizesReference,
            fitLabels: autoRescaleContent === "labels",
            nodeLabelBox: function nodeLabelBox(data, radius) {
              return _this4.labelRenderer.nodeLabelBox(data, radius);
            }
          });
        if (autoRescale === "once")
          this.autoRescaleFrozen = true;
      }
      this.nodeExtent = nodeExtent;
      this.normalizationFunction = createNormalizationFunction(this.customBBox || this.nodeExtent);
      var nullCamera = new Camera;
      var nullCameraMatrix = matrixFromCamera(nullCamera.getState(), dimensions, this.getGraphDimensions(), this.getStagePadding());
      this.labelRenderer.labelGrid.resizeAndClear(dimensions, settings.labelGridCellSize);
      this.labelRenderer.edgeAnchorGrid.resizeAndClear(dimensions, settings.labelGridCellSize);
      var fillEdgeAnchorGrid = settings.renderEdgeLabels && settings.edgeLabelAnchors === "allNodes";
      var visibilityChanged = false;
      resetKind(this.pickingState, "node");
      var nodes = graph.nodes();
      for (var i = 0, l = nodes.length;i < l; i++) {
        var node = nodes[i];
        var data = this.internals.nodeDataCache[node];
        var graphCoords = this.nodeGraphCoords[node];
        data.x = graphCoords.x;
        data.y = graphCoords.y;
        this.normalizationFunction.applyTo(data);
        if (data.visibility !== this.prevNodeVisibilities[node])
          visibilityChanged = true;
        if (typeof data.label === "string" && data.visibility !== "hidden" && data.labelVisibility !== "hidden")
          this.labelRenderer.labelGrid.add(node, data.size, this.framedGraphToViewport(data, {
            matrix: nullCameraMatrix
          }));
        if (fillEdgeAnchorGrid && data.visibility !== "hidden")
          this.labelRenderer.edgeAnchorGrid.add(node, data.size, this.framedGraphToViewport(data, {
            matrix: nullCameraMatrix
          }));
      }
      this.labelRenderer.labelGrid.organize();
      this.labelRenderer.edgeAnchorGrid.organize();
      this.nodeProgram.reallocate(nodes.length);
      var nodeProcessCount = 0;
      this.depthRanges.nodes = {};
      this.nodeBaseDepth = {};
      var nodeDataCache = this.internals.nodeDataCache;
      var _iterator = _createForOfIteratorHelper(this.depthLayers), _step;
      try {
        for (_iterator.s();!(_step = _iterator.n()).done; ) {
          var depth = _step.value;
          var items = this.itemBuckets.nodes.getSorted(depth, function(k) {
            return nodeDataCache[k].zIndex;
          });
          if (items.length === 0)
            continue;
          this.depthRanges.nodes[depth] = [{
            offset: nodeProcessCount,
            count: items.length
          }];
          var _iterator3 = _createForOfIteratorHelper(items), _step3;
          try {
            for (_iterator3.s();!(_step3 = _iterator3.n()).done; ) {
              var _node = _step3.value;
              this.nodeBaseDepth[_node] = depth;
              registerItem(this.pickingState, "node", _node);
              this.addNodeToProgram(_node, nodeProcessCount++);
            }
          } catch (err) {
            _iterator3.e(err);
          } finally {
            _iterator3.f();
          }
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      this.nodeProgram.invalidateBuffers();
      for (var _i = 0, _l = nodes.length;_i < _l; _i++) {
        this.prevNodeVisibilities[nodes[_i]] = this.internals.nodeDataCache[nodes[_i]].visibility;
      }
      this.labelRenderer.processWebGLLabels(nodes);
      var _iterator2 = _createForOfIteratorHelper(this.customLayerPrograms.values()), _step2;
      try {
        for (_iterator2.s();!(_step2 = _iterator2.n()).done; ) {
          var program = _step2.value.program;
          if (program.cacheData)
            program.cacheData();
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
      return visibilityChanged;
    }
  }, {
    key: "processEdges",
    value: function processEdges() {
      var graph = this.internals.graph;
      var edges = graph.edges();
      this.edgeProgram.reallocate(edges.length);
      var edgeProcessCount = 0;
      resetKind(this.pickingState, "edge");
      this.depthRanges.edges = {};
      this.edgeBaseDepth = {};
      var edgeDataCache = this.internals.edgeDataCache;
      var _iterator4 = _createForOfIteratorHelper(this.depthLayers), _step4;
      try {
        for (_iterator4.s();!(_step4 = _iterator4.n()).done; ) {
          var depth = _step4.value;
          var items = this.itemBuckets.edges.getSorted(depth, function(k) {
            return edgeDataCache[k].zIndex;
          });
          if (items.length === 0)
            continue;
          this.depthRanges.edges[depth] = [{
            offset: edgeProcessCount,
            count: items.length
          }];
          var _iterator5 = _createForOfIteratorHelper(items), _step5;
          try {
            for (_iterator5.s();!(_step5 = _iterator5.n()).done; ) {
              var edge = _step5.value;
              this.edgeBaseDepth[edge] = depth;
              registerItem(this.pickingState, "edge", edge);
              this.addEdgeToProgram(edge, edgeProcessCount++);
            }
          } catch (err) {
            _iterator5.e(err);
          } finally {
            _iterator5.f();
          }
        }
      } catch (err) {
        _iterator4.e(err);
      } finally {
        _iterator4.f();
      }
      this.edgeProgram.invalidateBuffers();
    }
  }, {
    key: "updateNodeDepthRanges",
    value: function updateNodeDepthRanges(key, oldDepth, newDepth) {
      var position = this.nodeProgramIndex[key];
      if (position === undefined)
        return;
      removePositionFromDepthRanges(this.depthRanges.nodes, oldDepth, position);
      addPositionToDepthRanges(this.depthRanges.nodes, newDepth, position);
    }
  }, {
    key: "updateEdgeDepthRanges",
    value: function updateEdgeDepthRanges(key, oldDepth, newDepth) {
      var position = this.edgeProgramIndex[key];
      if (position === undefined)
        return;
      removePositionFromDepthRanges(this.depthRanges.edges, oldDepth, position);
      addPositionToDepthRanges(this.depthRanges.edges, newDepth, position);
    }
  }, {
    key: "handleSettingsUpdate",
    value: function handleSettingsUpdate() {
      var _this5 = this;
      var settings = this.internals.settings;
      this.camera.minRatio = settings.minCameraRatio;
      this.camera.maxRatio = settings.maxCameraRatio;
      this.camera.enabledZooming = settings.enableCameraZooming;
      this.camera.enabledPanning = settings.enableCameraPanning;
      this.camera.enabledRotation = settings.enableCameraRotation;
      if (settings.cameraPanBoundaries) {
        this.camera.constrainState = function(state) {
          return _this5.cleanCameraState(state, settings.cameraPanBoundaries && _typeof(settings.cameraPanBoundaries) === "object" ? settings.cameraPanBoundaries : {});
        };
      } else {
        this.camera.constrainState = null;
      }
      this.camera.setState(this.camera.getState());
      this.mouseLayer.style.touchAction = settings.gestureTarget === "graph" ? "none" : settings.gestureTarget === "shared" ? "pan-x pan-y" : "auto";
      if (settings.gestureTarget !== "shared" && this.gestureHint) {
        this.gestureHint.kill();
        this.gestureHint = null;
      }
      this.mouseCaptor.setSettings(this.internals.settings);
      this.touchCaptor.setSettings(this.internals.settings);
      return this;
    }
  }, {
    key: "cleanCameraState",
    value: function cleanCameraState(state) {
      var _ref2 = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {}, _ref2$tolerance = _ref2.tolerance, tolerance = _ref2$tolerance === undefined ? 0 : _ref2$tolerance, boundaries = _ref2.boundaries;
      var newState = _objectSpread2({}, state);
      var _ref3 = boundaries || this.nodeExtent, _ref3$x = _slicedToArray(_ref3.x, 2), xMinGraph = _ref3$x[0], xMaxGraph = _ref3$x[1], _ref3$y = _slicedToArray(_ref3.y, 2), yMinGraph = _ref3$y[0], yMaxGraph = _ref3$y[1];
      var corners = [this.graphToViewport({
        x: xMinGraph,
        y: yMinGraph
      }, {
        cameraState: state
      }), this.graphToViewport({
        x: xMaxGraph,
        y: yMinGraph
      }, {
        cameraState: state
      }), this.graphToViewport({
        x: xMinGraph,
        y: yMaxGraph
      }, {
        cameraState: state
      }), this.graphToViewport({
        x: xMaxGraph,
        y: yMaxGraph
      }, {
        cameraState: state
      })];
      var xMin = Infinity, xMax = -Infinity, yMin = Infinity, yMax = -Infinity;
      corners.forEach(function(_ref4) {
        var { x, y } = _ref4;
        xMin = Math.min(xMin, x);
        xMax = Math.max(xMax, x);
        yMin = Math.min(yMin, y);
        yMax = Math.max(yMax, y);
      });
      var graphWidth = xMax - xMin;
      var graphHeight = yMax - yMin;
      var _this$getDimensions = this.getDimensions(), { width, height } = _this$getDimensions;
      var dx = 0;
      var dy = 0;
      if (graphWidth >= width) {
        if (xMax < width - tolerance)
          dx = xMax - (width - tolerance);
        else if (xMin > tolerance)
          dx = xMin - tolerance;
      } else {
        if (xMax > width + tolerance)
          dx = xMax - (width + tolerance);
        else if (xMin < -tolerance)
          dx = xMin + tolerance;
      }
      if (graphHeight >= height) {
        if (yMax < height - tolerance)
          dy = yMax - (height - tolerance);
        else if (yMin > tolerance)
          dy = yMin - tolerance;
      } else {
        if (yMax > height + tolerance)
          dy = yMax - (height + tolerance);
        else if (yMin < -tolerance)
          dy = yMin + tolerance;
      }
      if (dx || dy) {
        var origin = this.viewportToFramedGraph({
          x: 0,
          y: 0
        }, {
          cameraState: state
        });
        var delta = this.viewportToFramedGraph({
          x: dx,
          y: dy
        }, {
          cameraState: state
        });
        dx = delta.x - origin.x;
        dy = delta.y - origin.y;
        newState.x += dx;
        newState.y += dy;
      }
      return newState;
    }
  }, {
    key: "refreshMatrices",
    value: function refreshMatrices() {
      var cameraState = this.camera.getState();
      var viewportDimensions = this.getDimensions();
      var graphDimensions = this.getGraphDimensions();
      var padding = this.getStagePadding();
      this.matrix = matrixFromCamera(cameraState, viewportDimensions, graphDimensions, padding);
      this.invMatrix = matrixFromCamera(cameraState, viewportDimensions, graphDimensions, padding, true);
      this.correctionRatio = getMatrixImpact(this.matrix, cameraState, viewportDimensions);
      this.graphToViewportRatio = this.getGraphToViewportRatio();
    }
  }, {
    key: "processData",
    value: function processData() {
      var _this$internals$attac;
      this.emit("beforeProcess");
      (_this$internals$attac = this.internals.attachmentManager) === null || _this$internals$attac === undefined || _this$internals$attac.clear();
      var previousIds = _objectSpread2({}, this.pickingState.idsByKind);
      var visibilityChanged = this.processNodes();
      if (this.pendingProcess === "full" || visibilityChanged)
        this.processEdges();
      allocateLabelIds(this.pickingState, this.internals);
      if (!samePickingAllocation(previousIds, this.pickingState.idsByKind))
        this.internals.hoverResolver.invalidate();
      this.pendingProcess = "none";
      this.emit("afterProcess");
    }
  }, {
    key: "render",
    value: function render() {
      var _this6 = this;
      if (this.contextLost)
        return this;
      this.emit("beforeRender");
      var exitRender = function exitRender() {
        _this6.internals.hoverResolver.frameRendered();
        _this6.emit("afterRender");
        return _this6;
      };
      if (this.renderFrame) {
        cancelAnimationFrame(this.renderFrame);
        this.renderFrame = null;
      }
      this.resize();
      if (this.pendingProcess !== "none" || this.needToRefreshState)
        this.labelRenderer.labelsDirty = true;
      if (this.pendingProcess !== "none")
        this.processData();
      if (this.needToRefreshState)
        this.refreshState();
      this.needToRefreshState = false;
      this.stateManager.clearDirtyTracking();
      if (this.pendingProcess !== "none")
        this.processData();
      this.clear();
      this.resetWebGLTexture();
      if (!this.internals.graph.order)
        return exitRender();
      var mouseCaptor = this.mouseCaptor;
      var moving = this.camera.isAnimating() || mouseCaptor.isMoving || mouseCaptor.draggedEvents || mouseCaptor.currentWheelDirection;
      this.refreshMatrices();
      this.frameId++;
      if (this.internals.settings.renderEdgeLabels && !this.internals.edgeLabelProgram) {
        var _this$createEdgeLabel = this.createEdgeLabelPrograms(), { labelProgram, labelBackgroundProgram } = _this$createEdgeLabel;
        this.internals.edgeLabelProgram = labelProgram;
        this.internals.edgeLabelBackgroundProgram = labelBackgroundProgram;
      }
      var debugPrograms = this.internals.settings.DEBUG_logRenderStats ? this.getDebugPrograms() : null;
      if (debugPrograms)
        debugPrograms.forEach(function(program) {
          return program.resetDebugStats();
        });
      if (this.internals.settings.DEBUG_gpuTimerQueries)
        this.beginGpuTimerQuery();
      this.internals.nodeFrameTexture.ensureCapacity(this.internals.nodeDataTexture.getCapacity());
      this.internals.edgeFrameTexture.ensureCapacity(this.internals.edgeDataTexture.getCapacity());
      var params = this.getRenderParams();
      var edgeParams = KIND_REGISTRY.edge.writesPickingThisFrame(this.internals) ? params : _objectSpread2(_objectSpread2({}, params), {}, {
        pickingFrameBuffer: null
      });
      this.labelRenderer.resetFrame();
      var gl = this.webGLContext;
      var pickingWidth = Math.ceil(this.width * this.internals.pixelRatio / this.internals.settings.pickingDownSizingRatio);
      var pickingHeight = Math.ceil(this.height * this.internals.pixelRatio / this.internals.settings.pickingDownSizingRatio);
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.pickingFrameBuffer);
      gl.viewport(0, 0, pickingWidth, pickingHeight);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, this.width * this.internals.pixelRatio, this.height * this.internals.pixelRatio);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      this.internals.nodeDataTexture.upload();
      this.internals.edgeDataTexture.upload();
      this.nodeProgram.uploadLayerTexture();
      this.edgeProgram.uploadAttributeTexture();
      this.emit("afterTexturesUpload");
      this.internals.nodeDataTexture.bind(NODE_DATA_TEXTURE_UNIT);
      this.internals.edgeDataTexture.bind(EDGE_DATA_TEXTURE_UNIT);
      this.edgeFramePass.run(params, this.internals.edgeFrameTexture, this.internals.edgeDataTexture.getHighWaterMark(), this.edgeProgram.getAttributeTexture(), this.nodeProgram.getAttributeTexture());
      this.internals.edgeFrameTexture.bind(EDGE_FRAME_TEXTURE_UNIT);
      if (this.internals.settings.renderLabels) {
        this.labelRenderer.computeDisplayedNodeLabels();
        var _this$labelRenderer$b = this.labelRenderer.buildFramePassPoints(), { data, count } = _this$labelRenderer$b;
        this.nodeFramePass.run(data, count, this.internals.nodeFrameTexture, params, this.nodeProgram.getAttributeTexture());
        this.internals.nodeFrameTexture.bind(NODE_FRAME_TEXTURE_UNIT);
      }
      if (this.internals.settings.renderEdgeLabels) {
        this.labelRenderer.computeDisplayedEdgeLabels();
      }
      var _iterator6 = _createForOfIteratorHelper(this.customLayerPrograms.values()), _step6;
      try {
        for (_iterator6.s();!(_step6 = _iterator6.n()).done; ) {
          var program = _step6.value.program;
          if (program.preRender)
            program.preRender(params);
        }
      } catch (err) {
        _iterator6.e(err);
      } finally {
        _iterator6.f();
      }
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, this.width * this.internals.pixelRatio, this.height * this.internals.pixelRatio);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      var showLabels = !this.internals.settings.hideLabelsOnMove || !moving;
      var _iterator7 = _createForOfIteratorHelper(this.depthLayers), _step7;
      try {
        for (_iterator7.s();!(_step7 = _iterator7.n()).done; ) {
          var depth = _step7.value;
          var _iterator8 = _createForOfIteratorHelper(this.customLayerPrograms.values()), _step8;
          try {
            for (_iterator8.s();!(_step8 = _iterator8.n()).done; ) {
              var customLayer = _step8.value;
              if (customLayer.depth === depth)
                customLayer.program.render(params);
            }
          } catch (err) {
            _iterator8.e(err);
          } finally {
            _iterator8.f();
          }
          var edgeRanges = this.depthRanges.edges[depth];
          if (edgeRanges && (!this.internals.settings.hideEdgesOnMove || !moving)) {
            var _iterator9 = _createForOfIteratorHelper(edgeRanges), _step9;
            try {
              for (_iterator9.s();!(_step9 = _iterator9.n()).done; ) {
                var _step9$value = _step9.value, { offset, count: _count } = _step9$value;
                if (_count > 0)
                  this.edgeProgram.render(edgeParams, offset, _count);
              }
            } catch (err) {
              _iterator9.e(err);
            } finally {
              _iterator9.f();
            }
          }
          if (this.internals.settings.renderEdgeLabels && showLabels) {
            this.labelRenderer.renderEdgeLabelBackgrounds(KIND_REGISTRY.edgeLabel.writesPickingThisFrame(this.internals) ? params : _objectSpread2(_objectSpread2({}, params), {}, {
              pickingFrameBuffer: null
            }), depth);
            this.labelRenderer.renderEdgeLabels(params, depth);
          }
          this.labelRenderer.cacheAttachments(depth);
          this.labelRenderer.renderBackdrops(_objectSpread2(_objectSpread2({}, params), {}, {
            pickingFrameBuffer: null
          }), depth);
          var nodeRanges = this.depthRanges.nodes[depth];
          if (nodeRanges) {
            var _iterator0 = _createForOfIteratorHelper(nodeRanges), _step0;
            try {
              for (_iterator0.s();!(_step0 = _iterator0.n()).done; ) {
                var _step0$value = _step0.value, { offset: _offset, count: _count2 } = _step0$value;
                if (_count2 > 0)
                  this.nodeProgram.render(params, _offset, _count2);
              }
            } catch (err) {
              _iterator0.e(err);
            } finally {
              _iterator0.f();
            }
          }
          if (!showLabels)
            continue;
          this.labelRenderer.renderAttachments(_objectSpread2(_objectSpread2({}, params), {}, {
            pickingFrameBuffer: null
          }), depth);
          this.labelRenderer.renderLabelBackgrounds(KIND_REGISTRY.nodeLabel.writesPickingThisFrame(this.internals) ? params : _objectSpread2(_objectSpread2({}, params), {}, {
            pickingFrameBuffer: null
          }), depth);
          if (this.internals.settings.renderLabels) {
            this.labelRenderer.renderWebGLLabels(params, depth);
          }
        }
      } catch (err) {
        _iterator7.e(err);
      } finally {
        _iterator7.f();
      }
      this.labelRenderer.labelsDirty = false;
      if (this.internals.settings.DEBUG_displayPickingLayer) {
        gl.bindFramebuffer(gl.READ_FRAMEBUFFER, this.pickingFrameBuffer);
        gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, null);
        gl.blitFramebuffer(0, 0, pickingWidth, pickingHeight, 0, 0, this.width * this.internals.pixelRatio, this.height * this.internals.pixelRatio, gl.COLOR_BUFFER_BIT, gl.NEAREST);
      }
      if (this.internals.settings.DEBUG_gpuTimerQueries)
        this.endGpuTimerQuery();
      this.pollGpuTimerQueries();
      if (debugPrograms)
        this.logRenderStats(debugPrograms);
      return exitRender();
    }
  }, {
    key: "getDebugPrograms",
    value: function getDebugPrograms() {
      return [this.nodeProgram, this.edgeProgram, this.internals.labelProgram, this.internals.edgeLabelProgram, this.internals.edgeLabelBackgroundProgram, this.internals.backdropProgram, this.internals.labelBackgroundProgram, this.internals.attachmentProgram].filter(function(program) {
        return program !== null;
      });
    }
  }, {
    key: "logRenderStats",
    value: function logRenderStats(programs) {
      var rows = {};
      var _iterator1 = _createForOfIteratorHelper(programs), _step1;
      try {
        for (_iterator1.s();!(_step1 = _iterator1.n()).done; ) {
          var program = _step1.value;
          rows[program.constructor.name] = _objectSpread2({}, program.debugStats);
        }
      } catch (err) {
        _iterator1.e(err);
      } finally {
        _iterator1.f();
      }
      console.log("[sigma] DEBUG_logRenderStats: frame #".concat(this.frameId));
      console.table(rows);
    }
  }, {
    key: "getGpuTimerExtension",
    value: function getGpuTimerExtension() {
      if (this.gpuTimerExt === undefined) {
        this.gpuTimerExt = this.webGLContext.getExtension("EXT_disjoint_timer_query_webgl2");
        if (!this.gpuTimerExt) {
          console.warn("Sigma: DEBUG_gpuTimerQueries is enabled, but this browser/driver doesn't support EXT_disjoint_timer_query_webgl2.");
        }
      }
      return this.gpuTimerExt;
    }
  }, {
    key: "beginGpuTimerQuery",
    value: function beginGpuTimerQuery() {
      var ext = this.getGpuTimerExtension();
      if (!ext)
        return;
      var gl = this.webGLContext;
      var query = gl.createQuery();
      if (!query)
        return;
      gl.beginQuery(ext.TIME_ELAPSED_EXT, query);
      this.activeGpuTimerQuery = query;
    }
  }, {
    key: "endGpuTimerQuery",
    value: function endGpuTimerQuery() {
      if (!this.gpuTimerExt || !this.activeGpuTimerQuery)
        return;
      this.webGLContext.endQuery(this.gpuTimerExt.TIME_ELAPSED_EXT);
      this.pendingGpuTimerQueries.push({
        query: this.activeGpuTimerQuery,
        frameId: this.frameId
      });
      this.activeGpuTimerQuery = null;
    }
  }, {
    key: "pollGpuTimerQueries",
    value: function pollGpuTimerQueries() {
      if (this.pendingGpuTimerQueries.length === 0)
        return;
      var gl = this.webGLContext;
      var ext = this.gpuTimerExt;
      if (!ext) {
        this.pendingGpuTimerQueries.forEach(function(_ref5) {
          var query = _ref5.query;
          return gl.deleteQuery(query);
        });
        this.pendingGpuTimerQueries = [];
        return;
      }
      var disjoint = gl.getParameter(ext.GPU_DISJOINT_EXT);
      var stillPending = [];
      var _iterator10 = _createForOfIteratorHelper(this.pendingGpuTimerQueries), _step10;
      try {
        for (_iterator10.s();!(_step10 = _iterator10.n()).done; ) {
          var pending = _step10.value;
          if (!gl.getQueryParameter(pending.query, gl.QUERY_RESULT_AVAILABLE)) {
            stillPending.push(pending);
            continue;
          }
          if (!disjoint) {
            var elapsedNs = gl.getQueryParameter(pending.query, gl.QUERY_RESULT);
            console.log("[sigma] DEBUG_gpuTimerQueries: frame #".concat(pending.frameId, " GPU time = ").concat((elapsedNs / 1e6).toFixed(2), "ms"));
          }
          gl.deleteQuery(pending.query);
        }
      } catch (err) {
        _iterator10.e(err);
      } finally {
        _iterator10.f();
      }
      this.pendingGpuTimerQueries = stillPending;
    }
  }, {
    key: "postEvaluateNode",
    value: function postEvaluateNode(data, attrs, nodeState) {
      var d = data;
      if (d.x === undefined)
        d.x = attrs.x;
      if (d.y === undefined)
        d.y = attrs.y;
      data.highlighted = nodeState.isHighlighted;
      for (var i = 0, l = this.nodeVariableEntries.length;i < l; i++) {
        var _ref6, _d$varName;
        var _this$nodeVariableEnt = _slicedToArray(this.nodeVariableEntries[i], 2), varName = _this$nodeVariableEnt[0], varDef = _this$nodeVariableEnt[1];
        d[varName] = (_ref6 = (_d$varName = d[varName]) !== null && _d$varName !== undefined ? _d$varName : attrs[varName]) !== null && _ref6 !== undefined ? _ref6 : varDef["default"];
      }
    }
  }, {
    key: "addNode",
    value: function addNode(key) {
      var attrs = this.internals.graph.getNodeAttributes(key);
      var nodeState = this.stateManager.getNodeState(key);
      var data = this.internals.nodeDataCache[key] || {};
      evaluateNodeStyle(this.stylesDeclaration.nodes, attrs, nodeState, this.stateManager.graphState, this.internals.graph, data);
      this.postEvaluateNode(data, attrs, nodeState);
      if (this.nodeReducer) {
        var reduced = this.nodeReducer(key, data, attrs, nodeState, this.stateManager.graphState, this.internals.graph);
        data = _objectSpread2(_objectSpread2({}, data), reduced);
      }
      if (typeof data.x !== "number" || typeof data.y !== "number") {
        throw new Error('Sigma: could not find a valid position (x, y) for node "'.concat(key, '". ') + "Provide coordinates via node attributes, styles, or a nodeReducer.");
      }
      if (this.internals.nodeShapeMap) {
        if (!data.shape || !(data.shape in this.internals.nodeShapeMap)) {
          data.shape = Object.keys(this.internals.nodeShapeMap)[0];
        }
      } else if (this.nodeShapeSlug) {
        data.shape = this.nodeShapeSlug;
      }
      this.internals.nodeDataCache[key] = data;
      this.nodeGraphCoords[key] = {
        x: data.x,
        y: data.y
      };
      setMembership(this.internals.nodesWithForcedLabels, key, hasForcedLabel(data));
      setMembership(this.internals.nodesWithBackdrop, key, hasBackdrop(data));
      this.itemBuckets.nodes.set(key, data.depth);
    }
  }, {
    key: "updateNode",
    value: function updateNode(key) {
      this.addNode(key);
      var data = this.internals.nodeDataCache[key];
      this.normalizationFunction.applyTo(data);
    }
  }, {
    key: "removeNode",
    value: function removeNode(key) {
      unregisterItem(this.pickingState, "node", key);
      this.itemBuckets.nodes.remove(key);
      delete this.internals.nodeDataCache[key];
      delete this.nodeGraphCoords[key];
      delete this.nodeProgramIndex[key];
      this.internals.nodeDataTexture.free(key);
      this.internals.dragManager.removeNode(key);
      this.stateManager.removeNode(key);
      this.internals.nodesWithForcedLabels["delete"](key);
      this.internals.nodesWithBackdrop["delete"](key);
    }
  }, {
    key: "postEvaluateEdge",
    value: function postEvaluateEdge(data, attrs) {
      var d = data;
      for (var i = 0, l = this.edgeVariableEntries.length;i < l; i++) {
        var _ref7, _d$varName2;
        var _this$edgeVariableEnt = _slicedToArray(this.edgeVariableEntries[i], 2), varName = _this$edgeVariableEnt[0], varDef = _this$edgeVariableEnt[1];
        d[varName] = (_ref7 = (_d$varName2 = d[varName]) !== null && _d$varName2 !== undefined ? _d$varName2 : attrs[varName]) !== null && _ref7 !== undefined ? _ref7 : varDef["default"];
      }
    }
  }, {
    key: "applyEdgeSpread",
    value: function applyEdgeSpread(edge, data, edgeState) {
      var _data$parallelSpread;
      if (edgeState.parallelCount <= 1)
        return;
      var source = this.internals.graph.source(edge);
      var target = this.internals.graph.target(edge);
      var isSelfLoop = source === target;
      var pathName = isSelfLoop ? data.selfLoopPath || data.path : data.parallelPath || data.path;
      var path = pathName ? this.edgePathsByName.get(pathName) : undefined;
      if (!(path !== null && path !== undefined && path.spread))
        return;
      var spreadFactor = (_data$parallelSpread = data.parallelSpread) !== null && _data$parallelSpread !== undefined ? _data$parallelSpread : 0.25;
      var spreadValue = path.spread.compute(edgeState.parallelIndex, edgeState.parallelCount, spreadFactor);
      if (!isSelfLoop && this.internals.graph.isDirected(edge) && source > target) {
        spreadValue = -spreadValue;
      }
      data[path.spread.variable] = spreadValue;
    }
  }, {
    key: "addEdge",
    value: function addEdge(key) {
      var attrs = this.internals.graph.getEdgeAttributes(key);
      var edgeState = this.stateManager.getEdgeState(key);
      var data = {};
      evaluateEdgeStyle(this.stylesDeclaration.edges, attrs, edgeState, this.stateManager.graphState, this.internals.graph, data);
      this.postEvaluateEdge(data, attrs);
      if (this.edgeReducer) {
        var reduced = this.edgeReducer(key, data, attrs, edgeState, this.stateManager.graphState, this.internals.graph);
        data = _objectSpread2(_objectSpread2({}, data), reduced);
      }
      this.applyEdgeSpread(key, data, edgeState);
      this.internals.edgeDataCache[key] = data;
      setMembership(this.internals.edgesWithForcedLabels, key, hasForcedLabel(data));
      this.itemBuckets.edges.set(key, data.depth);
    }
  }, {
    key: "updateEdge",
    value: function updateEdge(key) {
      this.addEdge(key);
    }
  }, {
    key: "removeEdge",
    value: function removeEdge(key) {
      this.itemBuckets.edges.remove(key);
      delete this.internals.edgeDataCache[key];
      delete this.edgeProgramIndex[key];
      delete this.edgeTextureIndexCache[key];
      this.internals.edgeDataTexture.free(key);
      unregisterItem(this.pickingState, "edge", key);
      this.stateManager.removeEdge(key);
      this.internals.edgesWithForcedLabels["delete"](key);
    }
  }, {
    key: "clearNodeIndices",
    value: function clearNodeIndices() {
      var _this$internals$nodeD;
      this.labelRenderer.resetLabelGrid();
      if (!this.autoRescaleFrozen)
        this.nodeExtent = {
          x: [0, 1],
          y: [0, 1]
        };
      this.internals.nodeDataCache = {};
      this.nodeGraphCoords = {};
      this.nodeProgramIndex = {};
      (_this$internals$nodeD = this.internals.nodeDataTexture) === null || _this$internals$nodeD === undefined || _this$internals$nodeD.clear();
      this.internals.nodesWithForcedLabels.clear();
      this.internals.nodesWithBackdrop.clear();
      this.prevNodeVisibilities = {};
      this.itemBuckets.nodes.clearAll();
      this.depthRanges.nodes = {};
      this.nodeBaseDepth = {};
    }
  }, {
    key: "clearEdgeIndices",
    value: function clearEdgeIndices() {
      var _this$internals$edgeD;
      this.internals.edgeDataCache = {};
      this.edgeProgramIndex = {};
      this.edgeTextureIndexCache = {};
      (_this$internals$edgeD = this.internals.edgeDataTexture) === null || _this$internals$edgeD === undefined || _this$internals$edgeD.clear();
      this.internals.edgesWithForcedLabels.clear();
      this.itemBuckets.edges.clearAll();
      this.depthRanges.edges = {};
      this.edgeBaseDepth = {};
      this.edgeGroups.clear();
    }
  }, {
    key: "clearIndices",
    value: function clearIndices() {
      this.clearEdgeIndices();
      this.clearNodeIndices();
    }
  }, {
    key: "clearNodeState",
    value: function clearNodeState() {
      this.labelRenderer.resetFrame();
      this.internals.nodesWithBackdrop.clear();
      this.internals.dragManager.clear();
      this.autoRescaleFrozen = false;
      this.stateManager.clearNodes();
      resetKind(this.pickingState, "node");
    }
  }, {
    key: "clearEdgeState",
    value: function clearEdgeState() {
      this.labelRenderer.clearEdgeLabels();
      this.stateManager.clearEdges();
      resetKind(this.pickingState, "edge");
    }
  }, {
    key: "clearState",
    value: function clearState() {
      this.clearEdgeState();
      this.clearNodeState();
      this.stateManager.resetGraphState();
    }
  }, {
    key: "addNodeToProgram",
    value: function addNodeToProgram(node, position) {
      var _ref8;
      var data = this.internals.nodeDataCache[node];
      this.internals.nodeDataTexture.allocate(node);
      (_ref8 = this.internals.nodeDataTexture).updateNode.apply(_ref8, [node, data.x, data.y, data.size, this.getNodeShapeId(data)].concat(_toConsumableArray(nodeRotationFlags(data)), [data.color]));
      var textureIndex = this.internals.nodeDataTexture.getIndex(node);
      this.nodeProgram.process(pickingIdOf(this.pickingState, "node", node), position, data, textureIndex);
      this.nodeProgramIndex[node] = position;
    }
  }, {
    key: "addEdgeToProgram",
    value: function addEdgeToProgram(edge, position) {
      var _this$stateManager$ge, _this$stateManager$ge2;
      var data = this.internals.edgeDataCache[edge];
      var source = this.internals.graph.source(edge);
      var target = this.internals.graph.target(edge);
      var edgeTextureIndex = this.internals.edgeDataTexture.allocate(edge);
      this.edgeTextureIndexCache[edge] = edgeTextureIndex;
      var isSelfLoop = source === target;
      var isParallel = !isSelfLoop && ((_this$stateManager$ge = (_this$stateManager$ge2 = this.stateManager.getEdgeState(edge)) === null || _this$stateManager$ge2 === undefined ? undefined : _this$stateManager$ge2.parallelCount) !== null && _this$stateManager$ge !== undefined ? _this$stateManager$ge : 1) > 1;
      var _this$edgeProgram$res = this.edgeProgram.resolveEdgeIds(data, isSelfLoop, isParallel), { pathId, headId, tailId, headLengthRatio, tailLengthRatio } = _this$edgeProgram$res;
      this.internals.edgeDataTexture.updateEdge(edge, this.internals.nodeDataTexture.getIndex(source), this.internals.nodeDataTexture.getIndex(target), data.size, headLengthRatio, tailLengthRatio, pathId, headId, tailId);
      this.edgeProgram.process(pickingIdOf(this.pickingState, "edge", edge), position, this.internals.nodeDataCache[source], this.internals.nodeDataCache[target], data, edgeTextureIndex);
      this.edgeProgramIndex[edge] = position;
    }
  }, {
    key: "getRenderParams",
    value: function getRenderParams() {
      return {
        frameId: this.frameId,
        matrix: this.matrix,
        invMatrix: this.invMatrix,
        width: this.width,
        height: this.height,
        pixelRatio: this.internals.pixelRatio,
        zoomRatio: this.camera.ratio,
        cameraAngle: this.camera.angle,
        sizeRatio: 1 / this.scaleSize(),
        correctionRatio: this.correctionRatio,
        downSizingRatio: this.internals.settings.pickingDownSizingRatio,
        minEdgeThickness: this.internals.settings.minEdgeThickness,
        antiAliasingFeather: this.internals.settings.antiAliasingFeather,
        nodePickingPadding: this.internals.settings.nodePickingPadding,
        edgePickingPadding: this.internals.settings.edgePickingPadding,
        labelPickingPadding: this.internals.settings.labelPickingPadding,
        nodeDataTextureUnit: NODE_DATA_TEXTURE_UNIT,
        nodeDataTextureWidth: this.internals.nodeDataTexture.getTextureWidth(),
        nodeFrameTextureUnit: NODE_FRAME_TEXTURE_UNIT,
        nodeFrameTextureWidth: this.internals.nodeFrameTexture.getTextureWidth(),
        edgeDataTextureUnit: EDGE_DATA_TEXTURE_UNIT,
        edgeDataTextureWidth: this.internals.edgeDataTexture.getTextureWidth(),
        edgeFrameTextureUnit: EDGE_FRAME_TEXTURE_UNIT,
        edgeFrameTextureWidth: this.internals.edgeFrameTexture.getTextureWidth(),
        pickingFrameBuffer: this.pickingFrameBuffer,
        labelPixelSnapping: this.internals.settings.labelPixelSnapping ? 1 : 0
      };
    }
  }, {
    key: "getStagePadding",
    value: function getStagePadding() {
      var _this$internals$setti = this.internals.settings, { stagePadding, autoRescale } = _this$internals$setti;
      return autoRescale ? stagePadding || 0 : 0;
    }
  }, {
    key: "getLayerElement",
    value: function getLayerElement(id) {
      if (id === "mouse")
        return this.mouseLayer;
      var element = this.extraElements[id];
      if (!element)
        throw new Error('Sigma: layer "'.concat(id, '" does not exist'));
      return element;
    }
  }, {
    key: "initWebGLContext",
    value: function initWebGLContext() {
      var _this7 = this;
      var gl = this.createWebGLContext("stage");
      this.stageCanvas = this.extraElements.stage;
      this.webGLContext = gl;
      this.stageCanvas.addEventListener("webglcontextlost", function(event) {
        if (!_this7.webGLContext)
          return;
        event.preventDefault();
        _this7.contextLost = true;
        if (_this7.renderFrame) {
          cancelAnimationFrame(_this7.renderFrame);
          _this7.renderFrame = null;
        }
        _this7.gpuTimerExt = undefined;
        _this7.activeGpuTimerQuery = null;
        _this7.pendingGpuTimerQueries = [];
        _this7.emit("webglContextLost");
      });
      this.stageCanvas.addEventListener("webglcontextrestored", function() {
        requestAnimationFrame(function() {
          if (_this7.webGLContext && !_this7.webGLContext.isContextLost())
            _this7.restoreWebGLContext();
        });
      });
      this.initPickingFramebuffer();
    }
  }, {
    key: "initPickingFramebuffer",
    value: function initPickingFramebuffer() {
      var gl = this.webGLContext;
      var frameBuffer = gl.createFramebuffer();
      if (!frameBuffer)
        throw new Error("Sigma: cannot create picking frame buffer");
      gl.bindFramebuffer(gl.FRAMEBUFFER, frameBuffer);
      var pickingTexture = gl.createTexture();
      if (!pickingTexture)
        throw new Error("Sigma: cannot create picking texture");
      gl.bindTexture(gl.TEXTURE_2D, pickingTexture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, pickingTexture, 0);
      var depthBuffer = gl.createRenderbuffer();
      if (!depthBuffer)
        throw new Error("Sigma: cannot create picking depth buffer");
      gl.bindRenderbuffer(gl.RENDERBUFFER, depthBuffer);
      gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, 1, 1);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, depthBuffer);
      if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
        throw new Error("Sigma: picking framebuffer is not complete");
      }
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      this.pickingFrameBuffer = frameBuffer;
      this.pickingTexture = pickingTexture;
      this.pickingDepthBuffer = depthBuffer;
    }
  }, {
    key: "initPrograms",
    value: function initPrograms(primitives, settings) {
      var sigma = this;
      var gl = this.webGLContext;
      var _generateNodeProgram = generateNodeProgram(gl, this.pickingFrameBuffer, sigma, primitives === null || primitives === undefined ? undefined : primitives.nodes, settings.antialiasNodes), { nodeProgram, labelProgram, backdropProgram, labelBackgroundProgram, attachmentProgram, framePass, shapeSlug: nodeShapeSlug, shapeNameToIndex: nodeShapeMap, shapeGlobalIds: nodeGlobalShapeIds, variables: nodeVariables } = _generateNodeProgram;
      this.nodeProgram = nodeProgram;
      this.nodeFramePass = framePass;
      this.nodeVariableEntries = Object.entries(nodeVariables);
      if (nodeShapeSlug)
        this.nodeShapeSlug = nodeShapeSlug;
      var _generateEdgeProgram = generateEdgeProgram(gl, this.pickingFrameBuffer, sigma, primitives === null || primitives === undefined ? undefined : primitives.edges, settings.antialiasEdges, primitives === null || primitives === undefined ? undefined : primitives.nodes), { edgeProgram, createLabelPrograms: createEdgeLabelPrograms, framePass: edgeFramePass, variables: edgeVariables, paths: edgePaths } = _generateEdgeProgram;
      this.createEdgeLabelPrograms = createEdgeLabelPrograms;
      this.edgeProgram = edgeProgram;
      this.edgeFramePass = edgeFramePass;
      this.edgeVariableEntries = Object.entries(edgeVariables);
      this.edgePathsByName = new Map(edgePaths.map(function(p) {
        return [p.name, p];
      }));
      return {
        labelProgram,
        edgeLabelProgram: null,
        edgeLabelBackgroundProgram: null,
        backdropProgram,
        labelBackgroundProgram,
        attachmentProgram,
        nodeShapeMap: nodeShapeMap !== null && nodeShapeMap !== undefined ? nodeShapeMap : null,
        nodeGlobalShapeIds: nodeGlobalShapeIds !== null && nodeGlobalShapeIds !== undefined ? nodeGlobalShapeIds : null
      };
    }
  }, {
    key: "restoreWebGLContext",
    value: function restoreWebGLContext() {
      var _internals$nodeDataTe, _internals$nodeFrameT, _internals$edgeDataTe, _internals$edgeFrameT, _internals$attachment;
      var internals = this.internals;
      this.initPickingFramebuffer();
      (_internals$nodeDataTe = internals.nodeDataTexture) === null || _internals$nodeDataTe === undefined || _internals$nodeDataTe.restore();
      (_internals$nodeFrameT = internals.nodeFrameTexture) === null || _internals$nodeFrameT === undefined || _internals$nodeFrameT.restore();
      (_internals$edgeDataTe = internals.edgeDataTexture) === null || _internals$edgeDataTe === undefined || _internals$edgeDataTe.restore();
      (_internals$edgeFrameT = internals.edgeFrameTexture) === null || _internals$edgeFrameT === undefined || _internals$edgeFrameT.restore();
      (_internals$attachment = internals.attachmentManager) === null || _internals$attachment === undefined || _internals$attachment.restore();
      internals.hoverResolver.reset();
      Object.assign(internals, this.initPrograms(internals.primitives, internals.settings));
      var _iterator11 = _createForOfIteratorHelper(this.customLayerPrograms.values()), _step11;
      try {
        for (_iterator11.s();!(_step11 = _iterator11.n()).done; ) {
          var entry = _step11.value;
          entry.program.kill();
          entry.program = entry.factory(this.webGLContext);
        }
      } catch (err) {
        _iterator11.e(err);
      } finally {
        _iterator11.f();
      }
      this.contextLost = false;
      this.emit("webglContextRestored");
      this.refresh();
    }
  }, {
    key: "createLayer",
    value: function createLayer(id, tag) {
      var options = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
      if (this.extraElements[id])
        throw new Error('Sigma: a layer named "'.concat(id, '" already exists'));
      var element = createElement(tag, {
        position: "absolute"
      }, {
        class: "sigma-".concat(id)
      });
      if (options.style)
        Object.assign(element.style, options.style);
      this.extraElements[id] = element;
      if ("beforeLayer" in options && options.beforeLayer) {
        this.getLayerElement(options.beforeLayer).before(element);
      } else if ("afterLayer" in options && options.afterLayer) {
        this.getLayerElement(options.afterLayer).after(element);
      } else {
        this.container.appendChild(element);
      }
      return element;
    }
  }, {
    key: "createCanvas",
    value: function createCanvas(id) {
      var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
      return this.createLayer(id, "canvas", options);
    }
  }, {
    key: "createWebGLContext",
    value: function createWebGLContext(id) {
      var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
      var canvas = this.createCanvas(id, options);
      if (options.hidden)
        canvas.remove();
      var gl = canvas.getContext("webgl2", _objectSpread2({
        preserveDrawingBuffer: false,
        antialias: false,
        depth: true
      }, options));
      if (!gl) {
        throw new Error("Sigma: WebGL 2 is not supported by your browser. " + "Please use a modern browser (Chrome 56+, Firefox 51+, Safari 15+, Edge 79+).");
      }
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      return gl;
    }
  }, {
    key: "killLayer",
    value: function killLayer(id) {
      if (id === "stage" || id === "mouse")
        throw new Error('Sigma: cannot kill built-in layer "'.concat(id, '"'));
      var element = this.extraElements[id];
      if (!element)
        throw new Error("Sigma: cannot kill layer ".concat(id, ", which does not exist"));
      element.remove();
      delete this.extraElements[id];
      return this;
    }
  }, {
    key: "getWebGLContext",
    value: function getWebGLContext() {
      if (!this.webGLContext)
        throw new Error("Sigma: WebGL context is not available");
      return this.webGLContext;
    }
  }, {
    key: "getNodeDataTexture",
    value: function getNodeDataTexture() {
      if (!this.internals.nodeDataTexture)
        throw new Error("Sigma: node data texture is not available");
      return this.internals.nodeDataTexture;
    }
  }, {
    key: "getNormalizationFunction",
    value: function getNormalizationFunction() {
      return this.normalizationFunction;
    }
  }, {
    key: "addCustomLayerProgram",
    value: function addCustomLayerProgram(id, depth, factory) {
      var _this$customLayerProg;
      if (!this.depthLayers.includes(depth))
        throw new Error('Sigma: cannot add custom layer program at depth "'.concat(depth, '", ') + "it must be declared in primitives.depthLayers. Current layers: ".concat(this.depthLayers.join(", ")));
      (_this$customLayerProg = this.customLayerPrograms.get(id)) === null || _this$customLayerProg === undefined || _this$customLayerProg.program.kill();
      var program = factory(this.webGLContext);
      this.customLayerPrograms.set(id, {
        depth,
        factory,
        program
      });
      if (program.cacheData)
        program.cacheData();
      this.scheduleRender();
      return this;
    }
  }, {
    key: "removeCustomLayerProgram",
    value: function removeCustomLayerProgram(id) {
      var entry = this.customLayerPrograms.get(id);
      if (entry) {
        entry.program.kill();
        this.customLayerPrograms["delete"](id);
        this.scheduleRender();
      }
      return this;
    }
  }, {
    key: "getCamera",
    value: function getCamera() {
      return this.camera;
    }
  }, {
    key: "setCamera",
    value: function setCamera(camera) {
      this.camera.cancelAnimation();
      this.unbindCameraHandlers();
      this.camera = camera;
      this.bindCameraHandlers();
      this.scheduleRender();
      return this;
    }
  }, {
    key: "getContainer",
    value: function getContainer() {
      return this.container;
    }
  }, {
    key: "getGraph",
    value: function getGraph() {
      return this.internals.graph;
    }
  }, {
    key: "setGraph",
    value: function setGraph(graph) {
      if (graph === this.internals.graph)
        return this;
      this.stateManager.pruneNodes(function(node) {
        return graph.hasNode(node);
      });
      this.stateManager.pruneEdges(function(edge) {
        return graph.hasEdge(edge);
      });
      this.unbindGraphHandlers();
      if (this.checkEdgesEventsFrame !== null) {
        cancelAnimationFrame(this.checkEdgesEventsFrame);
        this.checkEdgesEventsFrame = null;
      }
      this.internals.graph = graph;
      this.autoRescaleFrozen = false;
      this.bindGraphHandlers();
      this.refresh();
      return this;
    }
  }, {
    key: "getMouseCaptor",
    value: function getMouseCaptor() {
      return this.mouseCaptor;
    }
  }, {
    key: "getTouchCaptor",
    value: function getTouchCaptor() {
      return this.touchCaptor;
    }
  }, {
    key: "getDimensions",
    value: function getDimensions() {
      return {
        width: this.width,
        height: this.height
      };
    }
  }, {
    key: "getGraphDimensions",
    value: function getGraphDimensions() {
      var extent = this.customBBox || this.nodeExtent;
      return {
        width: extent.x[1] - extent.x[0] || 1,
        height: extent.y[1] - extent.y[0] || 1
      };
    }
  }, {
    key: "getNodeDisplayData",
    value: function getNodeDisplayData(key) {
      var node = this.internals.nodeDataCache[key];
      return node ? Object.assign({}, node) : undefined;
    }
  }, {
    key: "getEdgeDisplayData",
    value: function getEdgeDisplayData(key) {
      var edge = this.internals.edgeDataCache[key];
      return edge ? Object.assign({}, edge) : undefined;
    }
  }, {
    key: "getNodeState",
    value: function getNodeState(key) {
      return this.stateManager.getNodeState(key);
    }
  }, {
    key: "getEdgeState",
    value: function getEdgeState(key) {
      return this.stateManager.getEdgeState(key);
    }
  }, {
    key: "getGraphState",
    value: function getGraphState() {
      return this.stateManager.getGraphState();
    }
  }, {
    key: "setNodeState",
    value: function setNodeState(key, state) {
      this.stateManager.setNodeState(key, state);
      return this;
    }
  }, {
    key: "setEdgeState",
    value: function setEdgeState(key, state) {
      this.stateManager.setEdgeState(key, state);
      return this;
    }
  }, {
    key: "setGraphState",
    value: function setGraphState(state) {
      this.stateManager.setGraphState(state);
      return this;
    }
  }, {
    key: "_setPanning",
    value: function _setPanning(isPanning) {
      this.stateManager.setGraphState({
        isPanning
      });
    }
  }, {
    key: "_setZooming",
    value: function _setZooming(isZooming) {
      this.stateManager.setGraphState({
        isZooming
      });
    }
  }, {
    key: "_hasNodeDrag",
    value: function _hasNodeDrag() {
      var dragManager = this.internals.dragManager;
      return !!(dragManager.pendingNode || dragManager.session);
    }
  }, {
    key: "_showGestureHint",
    value: function _showGestureHint(gesture) {
      var settings = this.internals.settings;
      if (settings.gestureTarget !== "shared")
        return;
      this.gestureHint = this.gestureHint || new GestureHint(this.container);
      this.gestureHint.show(gesture, settings);
    }
  }, {
    key: "setNodesState",
    value: function setNodesState(keys, state) {
      this.stateManager.setNodesState(keys, state);
      return this;
    }
  }, {
    key: "setEdgesState",
    value: function setEdgesState(keys, state) {
      this.stateManager.setEdgesState(keys, state);
      return this;
    }
  }, {
    key: "updateContainerCursor",
    value: function updateContainerCursor() {
      var hit = this.stateManager.hovered;
      var stage = this.resolvedStageStyle.cursor || "";
      this.container.style.cursor = hit ? getCursor(this.internals, hit) || stage : stage;
    }
  }, {
    key: "refreshStageStyle",
    value: function refreshStageStyle() {
      this.resolvedStageStyle = evaluateStageStyle(this.stylesDeclaration.stage, this.stateManager.graphState);
      if (this.resolvedStageStyle.background !== undefined) {
        this.container.style.backgroundColor = this.resolvedStageStyle.background;
      }
      this.updateContainerCursor();
    }
  }, {
    key: "getNodeDisplayedLabels",
    value: function getNodeDisplayedLabels() {
      return new Set(this.labelRenderer.displayedNodeLabels);
    }
  }, {
    key: "getEdgeDisplayedLabels",
    value: function getEdgeDisplayedLabels() {
      return new Set(this.labelRenderer.displayedEdgeLabels);
    }
  }, {
    key: "getSettings",
    value: function getSettings() {
      return _objectSpread2({}, this.internals.settings);
    }
  }, {
    key: "getSetting",
    value: function getSetting(key) {
      return this.internals.settings[key];
    }
  }, {
    key: "getStyles",
    value: function getStyles() {
      return _objectSpread2({}, this.stylesDeclaration);
    }
  }, {
    key: "getPrimitives",
    value: function getPrimitives() {
      return _objectSpread2({}, this.internals.primitives);
    }
  }, {
    key: "setSetting",
    value: function setSetting(key, value) {
      this.internals.settings[key] = value;
      validateSettings(this.internals.settings);
      this.handleSettingsUpdate();
      this.scheduleRefresh();
      return this;
    }
  }, {
    key: "updateSetting",
    value: function updateSetting(key, updater) {
      this.setSetting(key, updater(this.internals.settings[key]));
      return this;
    }
  }, {
    key: "setSettings",
    value: function setSettings(settings) {
      this.internals.settings = _objectSpread2(_objectSpread2({}, this.internals.settings), settings);
      validateSettings(this.internals.settings);
      this.handleSettingsUpdate();
      this.scheduleRefresh();
      return this;
    }
  }, {
    key: "resize",
    value: function resize(force) {
      var previousWidth = this.width, previousHeight = this.height;
      this.width = this.container.offsetWidth;
      this.height = this.container.offsetHeight;
      this.internals.pixelRatio = getPixelRatio();
      if (this.width === 0) {
        if (this.internals.settings.allowInvalidContainer)
          this.width = 1;
        else
          throw new Error("Sigma: Container has no width. You can set the allowInvalidContainer setting to true to stop seeing this error.");
      }
      if (this.height === 0) {
        if (this.internals.settings.allowInvalidContainer)
          this.height = 1;
        else
          throw new Error("Sigma: Container has no height. You can set the allowInvalidContainer setting to true to stop seeing this error.");
      }
      if (!force && previousWidth === this.width && previousHeight === this.height)
        return this;
      this.labelRenderer.labelsDirty = true;
      for (var _i2 = 0, _arr = [this.mouseLayer].concat(_toConsumableArray(Object.values(this.extraElements)));_i2 < _arr.length; _i2++) {
        var element = _arr[_i2];
        element.style.width = this.width + "px";
        element.style.height = this.height + "px";
      }
      if (this.webGLContext) {
        this.stageCanvas.setAttribute("width", this.width * this.internals.pixelRatio + "px");
        this.stageCanvas.setAttribute("height", this.height * this.internals.pixelRatio + "px");
        this.webGLContext.viewport(0, 0, this.width * this.internals.pixelRatio, this.height * this.internals.pixelRatio);
      }
      this.emit("resize");
      return this;
    }
  }, {
    key: "clear",
    value: function clear() {
      this.emit("beforeClear");
      this.webGLContext.bindFramebuffer(WebGLRenderingContext.FRAMEBUFFER, null);
      this.webGLContext.clear(WebGLRenderingContext.COLOR_BUFFER_BIT);
      this.emit("afterClear");
      return this;
    }
  }, {
    key: "scheduleStateRefresh",
    value: function scheduleStateRefresh() {
      this.needToRefreshState = true;
      this.scheduleRender();
    }
  }, {
    key: "refreshState",
    value: function refreshState() {
      var _this8 = this, _this$stylesDeclarati;
      this.stateManager.flushGraphStateFlags();
      var needFullNodeRefresh = this.stateManager.graphStateChanged && this.internals.nodeStyleAnalysis.dependency === "graph-state";
      var needFullEdgeRefresh = this.stateManager.graphStateChanged && this.edgeStyleAnalysis.dependency === "graph-state";
      var orderChanged = false;
      if (needFullNodeRefresh) {
        this.internals.graph.forEachNode(function(node) {
          if (_this8.refreshNodeState(node))
            orderChanged = true;
        });
      } else if (this.internals.nodeStyleAnalysis.dependency !== "static") {
        var _iterator12 = _createForOfIteratorHelper(this.stateManager.dirtyNodes), _step12;
        try {
          for (_iterator12.s();!(_step12 = _iterator12.n()).done; ) {
            var node = _step12.value;
            if (this.refreshNodeState(node))
              orderChanged = true;
          }
        } catch (err) {
          _iterator12.e(err);
        } finally {
          _iterator12.f();
        }
      }
      if (needFullEdgeRefresh) {
        this.internals.graph.forEachEdge(function(edge) {
          if (_this8.refreshEdgeState(edge))
            orderChanged = true;
        });
      } else if (this.edgeStyleAnalysis.dependency !== "static") {
        var _iterator13 = _createForOfIteratorHelper(this.stateManager.dirtyEdges), _step13;
        try {
          for (_iterator13.s();!(_step13 = _iterator13.n()).done; ) {
            var edge = _step13.value;
            if (this.refreshEdgeState(edge))
              orderChanged = true;
          }
        } catch (err) {
          _iterator13.e(err);
        } finally {
          _iterator13.f();
        }
      }
      if (this.stateManager.graphStateChanged && (_this$stylesDeclarati = this.stylesDeclaration) !== null && _this$stylesDeclarati !== undefined && _this$stylesDeclarati.stage) {
        this.refreshStageStyle();
      }
      this.stateManager.clearDirtyTracking();
      if (orderChanged)
        this.pendingProcess = "full";
    }
  }, {
    key: "refreshNodeState",
    value: function refreshNodeState(node) {
      var data = this.internals.nodeDataCache[node];
      if (!data || this.nodeReducer) {
        var _this$internals$nodeD2, _this$internals$nodeD3, _this$internals$nodeD4, _ref9;
        var _oldDepth = (_this$internals$nodeD2 = this.internals.nodeDataCache[node]) === null || _this$internals$nodeD2 === undefined ? undefined : _this$internals$nodeD2.depth;
        var _oldZIndex = (_this$internals$nodeD3 = this.internals.nodeDataCache[node]) === null || _this$internals$nodeD3 === undefined ? undefined : _this$internals$nodeD3.zIndex;
        var _oldAttachment = (_this$internals$nodeD4 = this.internals.nodeDataCache[node]) === null || _this$internals$nodeD4 === undefined ? undefined : _this$internals$nodeD4.labelAttachment;
        this.updateNode(node);
        var newData = this.internals.nodeDataCache[node];
        if (this.internals.attachmentManager && newData.labelAttachment !== _oldAttachment) {
          this.internals.attachmentManager.invalidateNode(node);
        }
        var shapeId;
        if (this.internals.nodeShapeMap && this.internals.nodeGlobalShapeIds && newData.shape && newData.shape in this.internals.nodeShapeMap) {
          shapeId = this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[newData.shape]];
        } else {
          shapeId = getShapeId(newData.shape || "circle");
        }
        (_ref9 = this.internals.nodeDataTexture).updateNode.apply(_ref9, [node, newData.x, newData.y, newData.size, shapeId].concat(_toConsumableArray(nodeRotationFlags(newData)), [newData.color]));
        if (_oldDepth && newData.depth !== _oldDepth) {
          this.updateNodeDepthRanges(node, _oldDepth, newData.depth);
        }
        var _programIndex = this.nodeProgramIndex[node];
        if (_programIndex !== undefined) {
          this.addNodeToProgram(node, _programIndex);
          this.nodeProgram.invalidateBuffers();
        }
        return _oldZIndex !== undefined && newData.zIndex !== _oldZIndex;
      }
      var attrs = this.internals.graph.getNodeAttributes(node);
      var nodeState = this.stateManager.getNodeState(node);
      var oldSize = data.size;
      var oldShape = data.shape;
      var oldDepth = data.depth;
      var oldZIndex = data.zIndex;
      var oldAttachment = data.labelAttachment;
      var oldRotationAlignment = data.rotationAlignment;
      var oldLabelRotationAlignment = data.labelRotationAlignment;
      var oldColor = data.color;
      evaluateNodeStyle(this.stylesDeclaration.nodes, attrs, nodeState, this.stateManager.graphState, this.internals.graph, data);
      this.postEvaluateNode(data, attrs, nodeState);
      var graphCoords = this.nodeGraphCoords[node];
      var rawPositionChanged = data.x !== graphCoords.x || data.y !== graphCoords.y;
      if (rawPositionChanged) {
        graphCoords.x = data.x;
        graphCoords.y = data.y;
      }
      this.normalizationFunction.applyTo(data);
      if (this.internals.nodeShapeMap) {
        if (!data.shape || !(data.shape in this.internals.nodeShapeMap)) {
          data.shape = Object.keys(this.internals.nodeShapeMap)[0];
        }
      } else if (this.nodeShapeSlug) {
        data.shape = this.nodeShapeSlug;
      }
      if (this.internals.attachmentManager && data.labelAttachment !== oldAttachment) {
        this.internals.attachmentManager.invalidateNode(node);
      }
      setMembership(this.internals.nodesWithForcedLabels, node, hasForcedLabel(data));
      setMembership(this.internals.nodesWithBackdrop, node, hasBackdrop(data));
      if (rawPositionChanged || data.size !== oldSize || data.shape !== oldShape || data.rotationAlignment !== oldRotationAlignment || data.labelRotationAlignment !== oldLabelRotationAlignment || data.color !== oldColor) {
        var _ref0;
        var _shapeId;
        if (this.internals.nodeShapeMap && this.internals.nodeGlobalShapeIds && data.shape && data.shape in this.internals.nodeShapeMap) {
          _shapeId = this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[data.shape]];
        } else {
          _shapeId = getShapeId(data.shape || "circle");
        }
        (_ref0 = this.internals.nodeDataTexture).updateNode.apply(_ref0, [node, data.x, data.y, data.size, _shapeId].concat(_toConsumableArray(nodeRotationFlags(data)), [data.color]));
      }
      this.itemBuckets.nodes.set(node, data.depth);
      if (data.depth !== oldDepth)
        this.updateNodeDepthRanges(node, oldDepth, data.depth);
      var programIndex = this.nodeProgramIndex[node];
      if (programIndex !== undefined) {
        this.addNodeToProgram(node, programIndex);
        this.nodeProgram.invalidateBuffers();
      }
      return data.zIndex !== oldZIndex;
    }
  }, {
    key: "refreshEdgeState",
    value: function refreshEdgeState(edge) {
      var data = this.internals.edgeDataCache[edge];
      if (!data || this.edgeReducer) {
        var _oldDepth2 = data === null || data === undefined ? undefined : data.depth;
        var _oldZIndex2 = data === null || data === undefined ? undefined : data.zIndex;
        this.updateEdge(edge);
        var newData = this.internals.edgeDataCache[edge];
        if (_oldDepth2 && newData.depth !== _oldDepth2) {
          this.updateEdgeDepthRanges(edge, _oldDepth2, newData.depth);
        }
        var _programIndex2 = this.edgeProgramIndex[edge];
        if (_programIndex2 !== undefined) {
          this.addEdgeToProgram(edge, _programIndex2);
          this.edgeProgram.invalidateBuffers();
        }
        return _oldZIndex2 !== undefined && newData.zIndex !== _oldZIndex2;
      }
      var attrs = this.internals.graph.getEdgeAttributes(edge);
      var edgeState = this.stateManager.getEdgeState(edge);
      var oldDepth = data.depth;
      var oldZIndex = data.zIndex;
      var oldSize = data.size;
      var oldPath = data.path;
      var oldSelfLoopPath = data.selfLoopPath;
      var oldParallelPath = data.parallelPath;
      var oldHead = data.head;
      var oldTail = data.tail;
      evaluateEdgeStyle(this.stylesDeclaration.edges, attrs, edgeState, this.stateManager.graphState, this.internals.graph, data);
      this.postEvaluateEdge(data, attrs);
      this.applyEdgeSpread(edge, data, edgeState);
      setMembership(this.internals.edgesWithForcedLabels, edge, hasForcedLabel(data));
      this.itemBuckets.edges.set(edge, data.depth);
      if (data.depth !== oldDepth)
        this.updateEdgeDepthRanges(edge, oldDepth, data.depth);
      var programIndex = this.edgeProgramIndex[edge];
      if (programIndex !== undefined) {
        var structuralDataChanged = data.size !== oldSize || data.path !== oldPath || data.selfLoopPath !== oldSelfLoopPath || data.parallelPath !== oldParallelPath || data.head !== oldHead || data.tail !== oldTail;
        if (structuralDataChanged) {
          this.addEdgeToProgram(edge, programIndex);
          this.edgeProgram.invalidateBuffers();
        } else {
          var source = this.internals.graph.source(edge);
          var target = this.internals.graph.target(edge);
          var sourceData = this.internals.nodeDataCache[source];
          var targetData = this.internals.nodeDataCache[target];
          var edgeTextureIndex = this.edgeTextureIndexCache[edge];
          this.edgeProgram.process(pickingIdOf(this.pickingState, "edge", edge), programIndex, sourceData, targetData, data, edgeTextureIndex);
          this.edgeProgram.invalidateBuffers();
        }
      }
      return data.zIndex !== oldZIndex;
    }
  }, {
    key: "refresh",
    value: function refresh(opts) {
      var _this9 = this;
      var skipIndexation = (opts === null || opts === undefined ? undefined : opts.skipIndexation) !== undefined ? opts === null || opts === undefined ? undefined : opts.skipIndexation : false;
      var schedule = (opts === null || opts === undefined ? undefined : opts.schedule) !== undefined ? opts.schedule : false;
      var fullRefresh = !opts || !opts.partialGraph;
      if (fullRefresh) {
        this.clearEdgeIndices();
        this.clearNodeIndices();
        this.internals.graph.forEachNode(function(node) {
          return _this9.addNode(node);
        });
        this.edgeGroups.rebuild();
        this.internals.graph.forEachEdge(function(edge) {
          return _this9.addEdge(edge);
        });
        this.pendingProcess = "full";
      } else {
        var _opts$partialGraph, _opts$partialGraph2;
        var nodes = ((_opts$partialGraph = opts.partialGraph) === null || _opts$partialGraph === undefined ? undefined : _opts$partialGraph.nodes) || [];
        for (var i = 0, l = (nodes === null || nodes === undefined ? undefined : nodes.length) || 0;i < l; i++) {
          var _this$internals$nodeD5, _this$internals$nodeD6;
          var node = "" + nodes[i];
          var oldAttachment = (_this$internals$nodeD5 = this.internals.nodeDataCache[node]) === null || _this$internals$nodeD5 === undefined ? undefined : _this$internals$nodeD5.labelAttachment;
          this.updateNode(node);
          if (this.internals.attachmentManager && ((_this$internals$nodeD6 = this.internals.nodeDataCache[node]) !== null && _this$internals$nodeD6 !== undefined && _this$internals$nodeD6.labelAttachment || oldAttachment)) {
            this.internals.attachmentManager.invalidateNode(node);
          }
          if (skipIndexation) {
            var programIndex = this.nodeProgramIndex[node];
            if (programIndex === undefined)
              throw new Error('Sigma: node "'.concat(node, `" can't be repaint`));
            this.addNodeToProgram(node, programIndex);
          }
        }
        if (skipIndexation && nodes.length > 0) {
          this.nodeProgram.invalidateBuffers();
          this.labelRenderer.labelsDirty = true;
        }
        var edges = (opts === null || opts === undefined || (_opts$partialGraph2 = opts.partialGraph) === null || _opts$partialGraph2 === undefined ? undefined : _opts$partialGraph2.edges) || [];
        for (var _i3 = 0, _l2 = edges.length;_i3 < _l2; _i3++) {
          var edge = "" + edges[_i3];
          this.updateEdge(edge);
          if (skipIndexation) {
            var _programIndex3 = this.edgeProgramIndex[edge];
            if (_programIndex3 === undefined)
              throw new Error('Sigma: edge "'.concat(edge, `" can't be repaint`));
            this.addEdgeToProgram(edge, _programIndex3);
          }
        }
        if (skipIndexation && edges.length > 0) {
          this.edgeProgram.invalidateBuffers();
          this.labelRenderer.labelsDirty = true;
        }
        if (!skipIndexation && this.pendingProcess !== "full") {
          this.pendingProcess = edges.length > 0 ? "full" : "nodes";
        }
      }
      if (schedule)
        this.scheduleRender();
      else
        this.render();
      return this;
    }
  }, {
    key: "scheduleRender",
    value: function scheduleRender() {
      var _this0 = this;
      if (!this.renderFrame) {
        this.renderFrame = requestAnimationFrame(function() {
          _this0.render();
        });
      }
      return this;
    }
  }, {
    key: "scheduleRefresh",
    value: function scheduleRefresh(opts) {
      return this.refresh(_objectSpread2(_objectSpread2({}, opts), {}, {
        schedule: true
      }));
    }
  }, {
    key: "getViewportZoomedState",
    value: function getViewportZoomedState(viewportTarget, newRatio) {
      var _this$camera$getState = this.camera.getState(), { ratio, angle, x, y } = _this$camera$getState;
      var _this$internals$setti2 = this.internals.settings, { minCameraRatio, maxCameraRatio } = _this$internals$setti2;
      if (typeof maxCameraRatio === "number")
        newRatio = Math.min(newRatio, maxCameraRatio);
      if (typeof minCameraRatio === "number")
        newRatio = Math.max(newRatio, minCameraRatio);
      var ratioDiff = newRatio / ratio;
      var center = {
        x: this.width / 2,
        y: this.height / 2
      };
      var graphMousePosition = this.viewportToFramedGraph(viewportTarget);
      var graphCenterPosition = this.viewportToFramedGraph(center);
      return {
        angle,
        x: (graphMousePosition.x - graphCenterPosition.x) * (1 - ratioDiff) + x,
        y: (graphMousePosition.y - graphCenterPosition.y) * (1 - ratioDiff) + y,
        ratio: newRatio
      };
    }
  }, {
    key: "viewRectangle",
    value: function viewRectangle() {
      var p1 = this.viewportToFramedGraph({
        x: 0,
        y: 0
      }), p2 = this.viewportToFramedGraph({
        x: this.width,
        y: 0
      }), h = this.viewportToFramedGraph({
        x: 0,
        y: this.height
      });
      return {
        x1: p1.x,
        y1: p1.y,
        x2: p2.x,
        y2: p2.y,
        height: p2.y - h.y
      };
    }
  }, {
    key: "framedGraphToViewport",
    value: function framedGraphToViewport(coordinates) {
      var override = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
      var recomputeMatrix = !!override.cameraState || !!override.viewportDimensions || !!override.graphDimensions || !!override.padding;
      var matrix = override.matrix || (recomputeMatrix ? matrixFromCamera(override.cameraState || this.camera.getState(), override.viewportDimensions || this.getDimensions(), override.graphDimensions || this.getGraphDimensions(), override.padding || this.getStagePadding()) : this.matrix);
      var viewportPos = multiplyVec2(matrix, coordinates);
      return {
        x: (1 + viewportPos.x) * this.width / 2,
        y: (1 - viewportPos.y) * this.height / 2
      };
    }
  }, {
    key: "viewportToFramedGraph",
    value: function viewportToFramedGraph(coordinates) {
      var override = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
      var recomputeMatrix = !!override.cameraState || !!override.viewportDimensions || !!override.graphDimensions || !!override.padding;
      var invMatrix = override.matrix || (recomputeMatrix ? matrixFromCamera(override.cameraState || this.camera.getState(), override.viewportDimensions || this.getDimensions(), override.graphDimensions || this.getGraphDimensions(), override.padding || this.getStagePadding(), true) : this.invMatrix);
      var res = multiplyVec2(invMatrix, {
        x: coordinates.x / this.width * 2 - 1,
        y: 1 - coordinates.y / this.height * 2
      });
      if (isNaN(res.x))
        res.x = 0;
      if (isNaN(res.y))
        res.y = 0;
      return res;
    }
  }, {
    key: "viewportToGraph",
    value: function viewportToGraph(coordinates) {
      var override = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
      return this.normalizationFunction.inverse(this.viewportToFramedGraph(coordinates, override));
    }
  }, {
    key: "graphToViewport",
    value: function graphToViewport(coordinates) {
      var override = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
      return this.framedGraphToViewport(this.normalizationFunction(coordinates), override);
    }
  }, {
    key: "graphToFramedGraph",
    value: function graphToFramedGraph(coordinates) {
      return this.normalizationFunction(coordinates);
    }
  }, {
    key: "framedGraphToGraph",
    value: function framedGraphToGraph(coordinates) {
      return this.normalizationFunction.inverse(coordinates);
    }
  }, {
    key: "getGraphToViewportRatio",
    value: function getGraphToViewportRatio() {
      var graphP1 = {
        x: 0,
        y: 0
      };
      var graphP2 = {
        x: 1,
        y: 1
      };
      var graphD = Math.sqrt(Math.pow(graphP1.x - graphP2.x, 2) + Math.pow(graphP1.y - graphP2.y, 2));
      var viewportP1 = this.graphToViewport(graphP1);
      var viewportP2 = this.graphToViewport(graphP2);
      var viewportD = Math.sqrt(Math.pow(viewportP1.x - viewportP2.x, 2) + Math.pow(viewportP1.y - viewportP2.y, 2));
      return viewportD / graphD;
    }
  }, {
    key: "computeNodeExtent",
    value: function computeNodeExtent() {
      var coords = this.nodeGraphCoords;
      var keys = Object.keys(coords);
      if (!keys.length)
        return {
          x: [0, 1],
          y: [0, 1]
        };
      var xMin = Infinity;
      var xMax = -Infinity;
      var yMin = Infinity;
      var yMax = -Infinity;
      for (var i = 0, l = keys.length;i < l; i++) {
        var _coords$keys$i = coords[keys[i]], { x, y } = _coords$keys$i;
        if (x < xMin)
          xMin = x;
        if (x > xMax)
          xMax = x;
        if (y < yMin)
          yMin = y;
        if (y > yMax)
          yMax = y;
      }
      return {
        x: [xMin, xMax],
        y: [yMin, yMax]
      };
    }
  }, {
    key: "getBBox",
    value: function getBBox() {
      return this.nodeExtent;
    }
  }, {
    key: "getCustomBBox",
    value: function getCustomBBox() {
      return this.customBBox;
    }
  }, {
    key: "setCustomBBox",
    value: function setCustomBBox(customBBox) {
      this.customBBox = customBBox;
      this.scheduleRender();
      return this;
    }
  }, {
    key: "kill",
    value: function kill() {
      var _this$internals$edgeL, _this$internals$edgeL2, _this$internals$attac2, _this$internals$attac3, _this$gestureHint;
      this.emit("kill");
      this.removeAllListeners();
      this.camera.cancelAnimation();
      this.unbindCameraHandlers();
      window.removeEventListener("resize", this.activeListeners.handleResize);
      this.mouseCaptor.kill();
      this.touchCaptor.kill();
      this.internals.hoverResolver.kill();
      this.unbindGraphHandlers();
      this.clearIndices();
      this.clearState();
      this.internals.nodeDataCache = {};
      this.internals.edgeDataCache = {};
      if (this.renderFrame) {
        cancelAnimationFrame(this.renderFrame);
        this.renderFrame = null;
      }
      var container = this.container;
      while (container.firstChild)
        container.removeChild(container.firstChild);
      this.nodeProgram.kill();
      this.nodeFramePass.kill();
      this.edgeProgram.kill();
      this.edgeFramePass.kill();
      this.internals.labelProgram.kill();
      (_this$internals$edgeL = this.internals.edgeLabelProgram) === null || _this$internals$edgeL === undefined || _this$internals$edgeL.kill();
      (_this$internals$edgeL2 = this.internals.edgeLabelBackgroundProgram) === null || _this$internals$edgeL2 === undefined || _this$internals$edgeL2.kill();
      this.internals.backdropProgram.kill();
      this.internals.labelBackgroundProgram.kill();
      (_this$internals$attac2 = this.internals.attachmentProgram) === null || _this$internals$attac2 === undefined || _this$internals$attac2.kill();
      (_this$internals$attac3 = this.internals.attachmentManager) === null || _this$internals$attac3 === undefined || _this$internals$attac3.kill();
      this.internals.attachmentProgram = null;
      this.internals.attachmentManager = null;
      var _iterator14 = _createForOfIteratorHelper(this.customLayerPrograms.values()), _step14;
      try {
        for (_iterator14.s();!(_step14 = _iterator14.n()).done; ) {
          var program = _step14.value.program;
          program.kill();
        }
      } catch (err) {
        _iterator14.e(err);
      } finally {
        _iterator14.f();
      }
      this.customLayerPrograms.clear();
      if (this.sdfAtlas) {
        this.sdfAtlas = null;
      }
      if (this.internals.nodeDataTexture) {
        this.internals.nodeDataTexture.kill();
        this.internals.nodeDataTexture = null;
      }
      if (this.internals.nodeFrameTexture) {
        this.internals.nodeFrameTexture.kill();
        this.internals.nodeFrameTexture = null;
      }
      if (this.internals.edgeDataTexture) {
        this.internals.edgeDataTexture.kill();
        this.internals.edgeDataTexture = null;
      }
      if (this.internals.edgeFrameTexture) {
        this.internals.edgeFrameTexture.kill();
        this.internals.edgeFrameTexture = null;
      }
      if (this.webGLContext) {
        var _this$webGLContext$ge;
        (_this$webGLContext$ge = this.webGLContext.getExtension("WEBGL_lose_context")) === null || _this$webGLContext$ge === undefined || _this$webGLContext$ge.loseContext();
        this.webGLContext = null;
      }
      (_this$gestureHint = this.gestureHint) === null || _this$gestureHint === undefined || _this$gestureHint.kill();
      this.gestureHint = null;
      this.mouseLayer.remove();
      for (var id in this.extraElements) {
        this.extraElements[id].remove();
      }
      this.extraElements = {};
    }
  }, {
    key: "scaleSize",
    value: function scaleSize() {
      var size = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 1;
      var cameraRatio = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : this.camera.ratio;
      return size / this.internals.settings.zoomToSizeRatioFunction(cameraRatio) * (this.getSetting("itemSizesReference") === "positions" ? cameraRatio * this.graphToViewportRatio : 1);
    }
  }, {
    key: "getStageCanvas",
    value: function getStageCanvas() {
      return this.stageCanvas;
    }
  }, {
    key: "getMouseLayer",
    value: function getMouseLayer() {
      return this.mouseLayer;
    }
  }]);
}(TypedEventEmitter);
var Sigma = Sigma$1;
// node_modules/sigma/rendering/dist/sigma-rendering.esm.js
function pathCurved(options) {
  var _ref = options !== null && options !== undefined ? options : {}, _ref$segments = _ref.segments, segments = _ref$segments === undefined ? 16 : _ref$segments;
  var glsl = `
// Compute control point from curvature
// Control point is placed perpendicular to the midpoint of source-target line
vec2 computeControlPoint(vec2 source, vec2 target, float curvature) {
  vec2 midpoint = 0.5 * (source + target);
  vec2 delta = target - source;
  // Perpendicular direction (rotated 90 degrees)
  vec2 perp = vec2(-delta.y, delta.x);
  float len = length(perp);
  if (len < 0.0001) return midpoint;
  perp = perp / len;
  // Offset by curvature * edge length
  return midpoint + perp * curvature * len;
}

// Position at parameter t ∈ [0, 1]
vec2 path_curved_position(float t, vec2 source, vec2 target) {
  float curvature = v_curvature;
  vec2 control = computeControlPoint(source, target, curvature);
  float u = 1.0 - t;
  return u * u * source + 2.0 * u * t * control + t * t * target;
}

// Derivative of quadratic Bezier (for efficient arc length computation)
vec2 path_curved_derivative(float t, vec2 source, vec2 target) {
  float curvature = v_curvature;
  vec2 control = computeControlPoint(source, target, curvature);
  // B'(t) = 2(1-t)(P1-P0) + 2t(P2-P1)
  return 2.0 * (1.0 - t) * (control - source) + 2.0 * t * (target - control);
}

// Approximate arc length using 5-point Gauss-Legendre quadrature
float path_curved_length(vec2 source, vec2 target) {
  // Gauss-Legendre 5-point weights and abscissae
  const float x1 = 0.9061798459, x2 = 0.5384693101;
  const float w1 = 0.2369268850, w2 = 0.4786286705, w3 = 0.5688888889;

  // Transform from [-1,1] to [0,1]: t = 0.5 * (x + 1)
  float t1a = 0.5 * (-x1 + 1.0), t1b = 0.5 * (x1 + 1.0);
  float t2a = 0.5 * (-x2 + 1.0), t2b = 0.5 * (x2 + 1.0);

  // Evaluate derivative magnitudes at sample points
  float d1a = length(path_curved_derivative(t1a, source, target));
  float d1b = length(path_curved_derivative(t1b, source, target));
  float d2a = length(path_curved_derivative(t2a, source, target));
  float d2b = length(path_curved_derivative(t2b, source, target));
  float d3 = length(path_curved_derivative(0.5, source, target));

  // Sum weighted samples (factor of 0.5 for interval transformation)
  return 0.5 * (w1 * (d1a + d1b) + w2 * (d2a + d2b) + w3 * d3);
}
`;
  return {
    name: "curved",
    segments,
    glsl,
    uniforms: [],
    attributes: [{
      name: "curvature",
      size: 1,
      type: WebGL2RenderingContext.FLOAT
    }],
    variables: {
      curvature: {
        type: "number",
        default: 0
      }
    },
    spread: {
      variable: "curvature",
      compute: function compute(index, count, factor) {
        return (index - (count - 1) / 2) * factor;
      }
    }
  };
}

// src/graph-client.ts
var import_graphology_layout_forceatlas2 = __toESM(require_graphology_layout_forceatlas2(), 1);

// src/lookup-sort.ts
var DATE_COL = /data|date|(^|_)dt(_|$)|(^|_)dat(_|$)/i;
function parseDateValue(v) {
  if (v == null || v === "")
    return null;
  if (typeof v === "number") {
    if (v > 100000000000) {
      const d = new Date(v);
      return d.getUTCFullYear() * 1e4 + (d.getUTCMonth() + 1) * 100 + d.getUTCDate();
    }
    return null;
  }
  const s = String(v).trim();
  let m = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (m)
    return +m[1] * 1e4 + +m[2] * 100 + +m[3];
  m = s.match(/^(\d{2})\/(\d{2})\/(\d{4})/);
  if (m)
    return +m[3] * 1e4 + +m[2] * 100 + +m[1];
  if (/^\d{12,}$/.test(s))
    return parseDateValue(Number(s));
  return null;
}
function yearMonthKey(row, anoCol, mesCol) {
  const ano = Number(row[anoCol]);
  if (Number.isInteger(ano) && ano >= 180001 && ano <= 220012) {
    const mes = ano % 100;
    return mes >= 1 && mes <= 12 ? Math.floor(ano / 100) * 1e4 + mes * 100 : null;
  }
  if (!Number.isInteger(ano) || ano < 1800 || ano > 2200)
    return null;
  const mes = mesCol ? Number(row[mesCol]) : NaN;
  return ano * 1e4 + (Number.isInteger(mes) && mes >= 1 && mes <= 12 ? mes * 100 : 0);
}
function rowDateKey(rows) {
  if (rows.length === 0)
    return null;
  const cols = Object.keys(rows[0]);
  const anoCol = cols.find((c) => /^ano/i.test(c));
  const mesCol = cols.find((c) => /^mes(_|$)/i.test(c));
  const byYear = anoCol ? (r) => yearMonthKey(r, anoCol, mesCol) : null;
  for (const col of cols) {
    if (!DATE_COL.test(col))
      continue;
    let filled = 0;
    let parsed = 0;
    for (const r of rows) {
      const v = r[col];
      if (v == null || v === "")
        continue;
      filled++;
      if (parseDateValue(v) != null)
        parsed++;
    }
    if (filled > 0 && parsed / filled >= 0.8) {
      return (r) => parseDateValue(r[col]) ?? byYear?.(r) ?? null;
    }
  }
  return byYear;
}
function sortRowsNewestFirst(rows) {
  const key = rowDateKey(rows);
  if (!key)
    return rows;
  return rows.map((row, i) => ({ row, i, k: key(row) })).sort((a, b) => {
    if (a.k == null && b.k == null)
      return a.i - b.i;
    if (a.k == null)
      return 1;
    if (b.k == null)
      return -1;
    return b.k - a.k || a.i - b.i;
  }).map((x) => x.row);
}

// src/graph-client.ts
var EMPRESA_COLORS = [
  "#4a72a0",
  "#c07830",
  "#b04a4c",
  "#5a9490",
  "#4a8040",
  "#b09030",
  "#8060a0",
  "#c07880",
  "#806050",
  "#909090"
];
var NODE_COLORS = {
  empresa: "#4a72a0",
  socio: "#7a9ec0",
  contrato: "#b07838",
  doacao: "#8060a0",
  estabelecimento: "#4a7a9a",
  pagamento: "#a04848",
  registro: "#3a8878"
};
var COLOR_SELECTED = "#f0c060";
var COLOR_FADE_NODE = "#2a2a3a";
var COLOR_FADE_EDGE = "#1e2436";
var COLOR_EDGE_BASE = "#3a4a6a";
var COLOR_EDGE_HOVER = "#6a8ab0";
var colorIndex = 0;
var empresaColorMap = new Map;
var knownNodeIds = new Set;
var knownLinkKeys = new Set;
var nodeTypeMap = new Map;
var nodeDetailsMap = new Map;
var knownNodeDetailKeys = new Set;
var rowSignatureToNodeIds = new Map;
var renderer = null;
var hoveredNode = null;
var selectedNode = null;
var layoutRootId = "";
var currentLayout = "radial";
var currentLookupLimit = 10;
var currentGraph = null;
var LOOKUP_LIMIT_OPTIONS = new Set([10, 20, 30, 40]);
var MOBILE_BREAKPOINT_PX = 768;
function isMobileViewport() {
  return window.innerWidth <= MOBILE_BREAKPOINT_PX;
}
var COMPACT_MAX_LEAVES = 7;
var PACK_FROM_NODES = 60;
function initialLayout(nodeCount) {
  return nodeCount < PACK_FROM_NODES ? "radial" : "pack";
}
var compactHiddenNodeIds = new Set;
var compactOverflowLabels = new Map;
var DATASET_COLORS = window.__DATASET_COLORS ?? {};
var DATASET_META = window.__DATASET_META ?? {};
var autoAddedDatasets = new Set;
var lookupHistory = [];
var currentLookupCnpj = "";
var currentLookupLabel = "";
var DEBUG_LOOKUP = true;
function interpolateColor(c1, c2, t) {
  const h = (c) => parseInt(c.slice(1), 16);
  const r1 = h(c1) >> 16 & 255, g1 = h(c1) >> 8 & 255, b1 = h(c1) & 255;
  const r2 = h(c2) >> 16 & 255, g2 = h(c2) >> 8 & 255, b2 = h(c2) & 255;
  const r = Math.round(r1 + (r2 - r1) * t).toString(16).padStart(2, "0");
  const g = Math.round(g1 + (g2 - g1) * t).toString(16).padStart(2, "0");
  const b = Math.round(b1 + (b2 - b1) * t).toString(16).padStart(2, "0");
  return `#${r}${g}${b}`;
}
function isCnpj(val) {
  return val.replace(/\D/g, "").length === 14;
}
function extractBasico(val) {
  return val.replace(/\D/g, "").slice(0, 8);
}
function setStatus(msg) {
  const el = document.getElementById("status");
  if (el)
    el.textContent = msg;
}
function debugLog(...args) {
  if (!DEBUG_LOOKUP)
    return;
  console.log("[lookup-debug]", ...args);
}
function rowSignature(datasetId, row) {
  return `${datasetId}|${JSON.stringify(row)}`;
}
function lookupLimitParam() {
  return String(currentLookupLimit);
}
function sanitizeLookupLimit(raw) {
  const parsed = Number(raw ?? "");
  if (!Number.isFinite(parsed))
    return 10;
  return LOOKUP_LIMIT_OPTIONS.has(parsed) ? parsed : 10;
}
var sourceGroupChildren = new Map;
function groupLeafNodes(graph, groupId) {
  const hubs = sourceGroupChildren.get(groupId) ?? [groupId];
  const leaves = [];
  for (const hub of hubs) {
    if (!graph.hasNode(hub))
      continue;
    for (const neighbor of graph.neighbors(hub)) {
      const t = nodeTypeMap.get(neighbor);
      if (t === "group" || t === "empresa")
        continue;
      if (neighbor === layoutRootId)
        continue;
      leaves.push(neighbor);
    }
  }
  return leaves;
}
function selectedRowSignatures() {
  const signatures = new Set;
  if (!selectedNode)
    return signatures;
  const graph = currentGraph;
  const nodeType = nodeTypeMap.get(selectedNode);
  const details = [];
  if (nodeType === "group" && graph?.hasNode(selectedNode)) {
    for (const leaf of groupLeafNodes(graph, selectedNode)) {
      details.push(...nodeDetailsMap.get(leaf) ?? []);
    }
  } else {
    details.push(...nodeDetailsMap.get(selectedNode) ?? []);
  }
  for (const detail of details) {
    signatures.add(rowSignature(detail.datasetId, detail.attributes));
  }
  return signatures;
}
function syncLookupRowHighlight() {
  const selectedSignatures = selectedRowSignatures();
  const rows = document.querySelectorAll(".lookup-table tbody tr[data-row-signature]");
  for (const row of rows) {
    const signature = row.dataset.rowSignature;
    const isLinked = !!signature && selectedSignatures.has(signature);
    row.classList.toggle("linked", isLinked);
  }
}
function focusLookupSection(datasetId) {
  const panel = document.getElementById("lookup-panel");
  const body = document.getElementById("lookup-body");
  if (!panel || !body)
    return;
  const section = body.querySelector(`.lookup-section[data-dataset-id="${datasetId}"]`);
  if (!section)
    return;
  const header = section.querySelector(".lookup-section-header");
  const bodyDiv = section.querySelector(".lookup-section-body");
  for (const openBody of body.querySelectorAll(".lookup-section-body.expanded")) {
    if (openBody !== bodyDiv)
      openBody.classList.remove("expanded");
  }
  for (const openHeader of body.querySelectorAll(".lookup-section-header.expanded")) {
    if (openHeader !== header)
      openHeader.classList.remove("expanded");
  }
  if (bodyDiv)
    ensureLookupTable(bodyDiv);
  bodyDiv?.classList.add("expanded");
  header?.classList.add("expanded");
  panel.classList.add("open");
  section.scrollIntoView({ behavior: "smooth", block: "start" });
}
function showLoadFailure(message, retry = false) {
  setStatus(message);
  const overlay = document.getElementById("loading-overlay");
  if (!overlay)
    return;
  overlay.style.display = "";
  overlay.classList.add("failed");
  const text = overlay.querySelector(".loading-text");
  if (text)
    text.textContent = message;
  overlay.querySelector(".loading-retry")?.remove();
  if (!retry)
    return;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "loading-retry";
  button.textContent = "Tentar de novo";
  button.addEventListener("click", () => location.reload());
  overlay.appendChild(button);
}
var FETCH_TIMEOUT_MS = 20000;
async function fetchGraph(cnpj) {
  const url = `entities/${cnpj}.json`;
  debugLog("GET", { url });
  const abort = new AbortController;
  const timer = setTimeout(() => abort.abort(), FETCH_TIMEOUT_MS);
  try {
    const res = await fetch(url, { signal: abort.signal });
    if (!res.ok) {
      const body = await res.text().catch(() => "(unreadable)");
      console.error(`[fetch] ${res.status} ${url}`, body);
      throw new Error(`API error ${res.status}`);
    }
    debugLog("GET done", { url, status: res.status });
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}
function assignEmpresaColor(id) {
  if (!empresaColorMap.has(id)) {
    empresaColorMap.set(id, EMPRESA_COLORS[colorIndex % EMPRESA_COLORS.length]);
    colorIndex++;
  }
  return empresaColorMap.get(id);
}
function lighten(hex) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, (n >> 16 & 255) + 80);
  const g = Math.min(255, (n >> 8 & 255) + 80);
  const b = Math.min(255, (n & 255) + 80);
  return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
}
function nodeAttrs(type, label, opts) {
  const o = typeof opts === "string" ? { empresaId: opts } : opts ?? {};
  if (o.datasetId) {
    const color = DATASET_COLORS[o.datasetId] ?? NODE_COLORS[type] ?? "#888888";
    return {
      label: "",
      fullLabel: label,
      size: 9,
      color,
      type: "circle",
      x: Math.random() * 10,
      y: Math.random() * 10
    };
  }
  const baseColor = o.empresaId ? assignEmpresaColor(o.empresaId) : "#aaaaaa";
  let size;
  if (type === "empresa") {
    size = o.isRoot ? 22 : 18;
  } else if (type === "socio") {
    size = 11;
  } else {
    size = 9;
  }
  return {
    label,
    fullLabel: label,
    size,
    isRoot: o.isRoot ?? false,
    color: type === "empresa" ? baseColor : lighten(baseColor),
    type: "circle",
    x: Math.random() * 10,
    y: Math.random() * 10
  };
}
function edgeAttrs() {
  return { color: COLOR_EDGE_BASE, size: 1.2, zIndex: 1 };
}
function isBlankValue(v) {
  if (v == null)
    return true;
  const t = (typeof v === "object" ? JSON.stringify(v) : String(v)).trim();
  return t === "" || t === "-" || t === "—" || t === "null";
}
function valueText(v) {
  if (v == null)
    return "—";
  if (typeof v === "object")
    return JSON.stringify(v);
  return String(v);
}
function trackNodeDetail(nodeId, datasetId, datasetLabel, relatedCompanyCnpj, attributes) {
  const detailKey = `${nodeId}|${datasetId}|${JSON.stringify(attributes)}`;
  if (knownNodeDetailKeys.has(detailKey))
    return;
  knownNodeDetailKeys.add(detailKey);
  const current = nodeDetailsMap.get(nodeId) ?? [];
  current.push({
    datasetId,
    datasetLabel,
    relatedCompanyCnpj,
    attributes
  });
  nodeDetailsMap.set(nodeId, current);
}
var DATASET_ICONS = {
  br_cgu_licitacao_contrato: "\uD83D\uDCCB",
  br_cgu_cartao_pagamento: "\uD83D\uDCB3",
  br_cgu_compras_governamentais: "\uD83D\uDED2",
  br_tse_eleicoes: "\uD83D\uDDF3",
  br_ms_cnes: "\uD83C\uDFE5",
  br_me_exportadoras_importadoras: "\uD83C\uDF10"
};
function datasetIcon(datasetId) {
  return DATASET_ICONS[datasetId] ?? "◈";
}
function ensureGroupNode(graph, groupId, label, color, parentId) {
  if (!knownNodeIds.has(groupId)) {
    knownNodeIds.add(groupId);
    nodeTypeMap.set(groupId, "group");
    const datasetId = groupId.startsWith("group:") ? groupId.split(":").slice(2).join(":") : "";
    const icon = datasetId ? datasetIcon(datasetId) : "";
    const displayLabel = icon ? `${icon} ${label}` : label;
    graph.addNode(groupId, {
      label: displayLabel,
      fullLabel: displayLabel,
      size: 15,
      color,
      type: "circle",
      x: Math.random() * 10,
      y: Math.random() * 10
    });
  }
  const edgeKey = `${parentId}→${groupId}`;
  if (!knownLinkKeys.has(edgeKey) && graph.hasNode(parentId) && graph.hasNode(groupId)) {
    knownLinkKeys.add(edgeKey);
    if (!graph.hasEdge(parentId, groupId)) {
      graph.addEdge(parentId, groupId, edgeAttrs());
    }
  }
}
function radialTreeLayout(graph, compact) {
  compactHiddenNodeIds.clear();
  compactOverflowLabels.clear();
  const root = layoutRootId;
  if (!root || !graph.hasNode(root))
    return;
  const { children } = buildRootedTree(graph, root);
  graph.setNodeAttribute(root, "x", 0);
  graph.setNodeAttribute(root, "y", 0);
  const layer1 = children.get(root) ?? [];
  if (layer1.length === 0)
    return;
  const visibleChildren = new Map;
  const overflowOf = new Map;
  for (const [node, kids] of children) {
    if (!compact || node === root) {
      visibleChildren.set(node, kids);
      continue;
    }
    const inner = kids.filter((k) => (children.get(k)?.length ?? 0) > 0);
    const leaves = kids.filter((k) => (children.get(k)?.length ?? 0) === 0);
    if (leaves.length <= COMPACT_MAX_LEAVES) {
      visibleChildren.set(node, kids);
      continue;
    }
    const shown = leaves.slice(0, COMPACT_MAX_LEAVES);
    visibleChildren.set(node, [...inner, ...shown]);
    overflowOf.set(node, leaves.slice(COMPACT_MAX_LEAVES - 1));
  }
  const weight = new Map;
  const calcWeight = (node) => {
    const w = 1 + (visibleChildren.get(node) ?? []).reduce((s, c) => s + calcWeight(c), 0);
    weight.set(node, w);
    return w;
  };
  calcWeight(root);
  const maxFanOut = new Map;
  const walkDepth = (node, d) => {
    const kids = visibleChildren.get(node) ?? [];
    maxFanOut.set(d, Math.max(maxFanOut.get(d) ?? 0, kids.length));
    for (const k of kids)
      walkDepth(k, d + 1);
  };
  walkDepth(root, 0);
  const radius = [0, Math.max(180, layer1.length * 50)];
  const ringRadius = (d) => {
    while (radius.length <= d) {
      const prev = radius.length - 1;
      radius.push(radius[prev] + Math.max(160, Math.max(1, maxFanOut.get(prev) ?? 1) * 38));
    }
    return radius[d];
  };
  const place = (node, d, start, sector) => {
    const kids = visibleChildren.get(node) ?? [];
    if (kids.length === 0)
      return;
    const total = kids.reduce((s, k) => s + (weight.get(k) ?? 1), 0);
    const spread = d === 0 ? sector : sector * 0.82;
    let cursor = start + (sector - spread) / 2;
    const R = ringRadius(d + 1);
    for (const k of kids) {
      const kSector = spread * (weight.get(k) ?? 1) / total;
      const angle = cursor + kSector / 2;
      graph.setNodeAttribute(k, "x", Math.cos(angle) * R);
      graph.setNodeAttribute(k, "y", Math.sin(angle) * R);
      place(k, d + 1, cursor, kSector);
      cursor += kSector;
    }
  };
  place(root, 0, -Math.PI / 2, 2 * Math.PI);
  for (const [, hidden] of overflowOf) {
    const [markerId, ...rest] = hidden;
    const mx = graph.getNodeAttribute(markerId, "x");
    const my = graph.getNodeAttribute(markerId, "y");
    compactOverflowLabels.set(markerId, `+${hidden.length} mais`);
    for (const id of rest) {
      compactHiddenNodeIds.add(id);
      graph.setNodeAttribute(id, "x", mx);
      graph.setNodeAttribute(id, "y", my);
    }
  }
}
function buildRootedTree(graph, root) {
  const children = new Map;
  const depth = new Map([[root, 0]]);
  const visited = new Set([root]);
  const queue = [root];
  const sortNodes = (a, b) => {
    const aType = String(nodeTypeMap.get(a) ?? "");
    const bType = String(nodeTypeMap.get(b) ?? "");
    if (aType !== bType)
      return aType.localeCompare(bType);
    const aLabel = String(graph.getNodeAttribute(a, "fullLabel") ?? graph.getNodeAttribute(a, "label") ?? a);
    const bLabel = String(graph.getNodeAttribute(b, "fullLabel") ?? graph.getNodeAttribute(b, "label") ?? b);
    return aLabel.localeCompare(bLabel);
  };
  while (queue.length > 0) {
    const node = queue.shift();
    const nodeDepth = depth.get(node) ?? 0;
    const nodeChildren = [];
    const neighbors = graph.neighbors(node).filter((n) => graph.hasNode(n)).sort(sortNodes);
    for (const neighbor of neighbors) {
      if (visited.has(neighbor))
        continue;
      visited.add(neighbor);
      depth.set(neighbor, nodeDepth + 1);
      nodeChildren.push(neighbor);
      queue.push(neighbor);
    }
    children.set(node, nodeChildren);
  }
  return { children, depth, visited };
}
function collapsibleTreeLayout(graph) {
  const root = layoutRootId;
  if (!root || !graph.hasNode(root))
    return;
  const { children, depth, visited } = buildRootedTree(graph, root);
  const rowOrder = new Map;
  let nextRow = 0;
  const assignRows = (node) => {
    const nodeChildren = children.get(node) ?? [];
    if (nodeChildren.length === 0) {
      const row = nextRow++;
      rowOrder.set(node, row);
      return row;
    }
    const childRows = nodeChildren.map(assignRows);
    const row = (childRows[0] + childRows[childRows.length - 1]) / 2;
    rowOrder.set(node, row);
    return row;
  };
  assignRows(root);
  const maxDepth = Math.max(...depth.values(), 0);
  const leaves = Math.max(nextRow, 1);
  const maxLabelChars = Math.max(...[...visited].map((node) => String(graph.getNodeAttribute(node, "fullLabel") ?? graph.getNodeAttribute(node, "label") ?? "").length), 0);
  const labelFactor = Math.max(1, Math.min(1.8, maxLabelChars / 24));
  const rowSpacing = Math.max(84, Math.min(220, 2600 / leaves * labelFactor));
  const depthSpacing = Math.max(360, Math.min(760, 5200 / (maxDepth + 1) * Math.min(1.7, labelFactor)));
  const rootRow = rowOrder.get(root) ?? 0;
  const depthCenterOffset = (maxDepth + 1) * depthSpacing / 2;
  for (const node of visited) {
    const d = depth.get(node) ?? 0;
    const row = rowOrder.get(node) ?? 0;
    const nodeType = String(nodeTypeMap.get(node) ?? "");
    const typeOffset = nodeType === "group" ? 18 : nodeType === "empresa" ? -12 : nodeType === "socio" ? 12 : 0;
    graph.setNodeAttribute(node, "x", d * depthSpacing - depthCenterOffset + typeOffset);
    graph.setNodeAttribute(node, "y", (row - rootRow) * rowSpacing);
  }
  const detached = graph.nodes().filter((n) => !visited.has(n));
  if (detached.length === 0)
    return;
  const ringRadius = Math.max(220, detached.length * 24);
  detached.forEach((node, index) => {
    const angle = index / detached.length * 2 * Math.PI;
    graph.setNodeAttribute(node, "x", -depthSpacing);
    graph.setNodeAttribute(node, "y", ringRadius * Math.sin(angle));
  });
}
function packLayout(graph) {
  const root = layoutRootId;
  if (!root || !graph.hasNode(root))
    return;
  const { children, visited } = buildRootedTree(graph, root);
  const subtreeWeight = new Map;
  const calcWeight = (node) => {
    const nodeChildren = children.get(node) ?? [];
    const weight = 1 + nodeChildren.reduce((sum, child) => sum + calcWeight(child), 0);
    subtreeWeight.set(node, weight);
    return weight;
  };
  const totalWeight = calcWeight(root);
  const rootRadius = Math.max(180, Math.sqrt(totalWeight) * 30);
  const collides = (x, y, radius, circles, padding) => {
    for (const circle of circles) {
      const minDistance = radius + circle.radius + padding;
      if (Math.hypot(x - circle.x, y - circle.y) < minDistance)
        return true;
    }
    return false;
  };
  const packSiblings = (ids) => {
    const sorted = [...ids].sort((a, b) => (subtreeWeight.get(b) ?? 1) - (subtreeWeight.get(a) ?? 1));
    const circles = [];
    const baseRadius = (id) => Math.max(1, Math.sqrt(subtreeWeight.get(id) ?? 1));
    const spiralStep = 0.35;
    const radialFactor = 0.95;
    const padding = 0.18;
    for (const id of sorted) {
      const radius = baseRadius(id);
      let best = null;
      for (let t = 0;t <= 2200; t += spiralStep) {
        const radial = Math.max(radius + 0.25, radialFactor * Math.sqrt(t) + radius + 0.12);
        const x = Math.cos(t) * radial;
        const y = Math.sin(t) * radial;
        if (collides(x, y, radius, circles, padding))
          continue;
        best = { id, x, y, radius };
        break;
      }
      if (!best) {
        const fallbackX = (circles.length + 1) * (radius * 2.2 + padding);
        best = { id, x: fallbackX, y: 0, radius };
      }
      circles.push(best);
    }
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    let farthest = 1;
    for (const circle of circles) {
      minX = Math.min(minX, circle.x - circle.radius);
      maxX = Math.max(maxX, circle.x + circle.radius);
      minY = Math.min(minY, circle.y - circle.radius);
      maxY = Math.max(maxY, circle.y + circle.radius);
    }
    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;
    for (const circle of circles) {
      circle.x -= cx;
      circle.y -= cy;
      farthest = Math.max(farthest, Math.hypot(circle.x, circle.y) + circle.radius);
    }
    return { circles, extentRadius: farthest };
  };
  const place = (node, x, y, radius) => {
    graph.setNodeAttribute(node, "x", x);
    graph.setNodeAttribute(node, "y", y);
    const nodeChildren = children.get(node) ?? [];
    if (nodeChildren.length === 0)
      return;
    const { circles, extentRadius } = packSiblings(nodeChildren);
    const usableRadius = Math.max(radius * 0.86, 28);
    const scale = usableRadius / extentRadius;
    for (const child of circles) {
      const childRadius = child.radius * scale;
      place(child.id, x + child.x * scale, y + child.y * scale, childRadius);
    }
  };
  place(root, 0, 0, rootRadius);
  const detached = graph.nodes().filter((n) => !visited.has(n));
  if (detached.length === 0)
    return;
  const detachedRadius = Math.max(220, detached.length * 24);
  detached.forEach((node, index) => {
    const angle = index / detached.length * 2 * Math.PI;
    graph.setNodeAttribute(node, "x", -rootRadius * 1.7);
    graph.setNodeAttribute(node, "y", detachedRadius * Math.sin(angle));
  });
}
function runLayout(graph, _iterations, onDone) {
  requestAnimationFrame(() => {
    if (currentLayout !== "radial-compact") {
      compactHiddenNodeIds.clear();
      compactOverflowLabels.clear();
    }
    if (currentLayout === "forceatlas2") {
      const settings = import_graphology_layout_forceatlas2.default.inferSettings(graph);
      import_graphology_layout_forceatlas2.default.assign(graph, { iterations: 150, settings });
    } else if (currentLayout === "pack") {
      packLayout(graph);
    } else if (currentLayout === "collapsible-tree") {
      collapsibleTreeLayout(graph);
    } else if (currentLayout === "radial-compact") {
      radialTreeLayout(graph, true);
    } else {
      radialTreeLayout(graph, false);
    }
    renderer?.refresh();
    onDone?.();
  });
}
function injectPanelStyles() {
  const style = document.createElement("style");
  style.textContent = `
    #lookup-panel, #node-details-panel {
      scrollbar-width: thin;
      scrollbar-color: #42427a #0a0f22;
    }
    #lookup-panel *::-webkit-scrollbar,
    #node-details-panel *::-webkit-scrollbar {
      width: 10px;
      height: 10px;
    }
    #lookup-panel *::-webkit-scrollbar-track,
    #node-details-panel *::-webkit-scrollbar-track {
      background: #0a0f22;
    }
    #lookup-panel *::-webkit-scrollbar-thumb,
    #node-details-panel *::-webkit-scrollbar-thumb {
      background: #42427a;
      border-radius: 6px;
      border: 2px solid #0a0f22;
    }
    #lookup-panel *::-webkit-scrollbar-thumb:hover,
    #node-details-panel *::-webkit-scrollbar-thumb:hover {
      background: #4f46e5;
    }
    #lookup-panel {
      position: fixed;
      top: 46px;
      left: 0;
      width: 33vw;
      min-width: 320px;
      max-width: 90vw;
      /* As tall as its sections, up to the space between the bars. */
      height: auto;
      min-height: 0;
      max-height: calc(100vh - 46px - 30px);
      border-radius: 0 0 10px 0;
      background: #0f0f22;
      color: #e0e0e0;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      z-index: 1000;
      transform: translateX(-100%);
      transition: transform 0.25s ease;
      box-shadow: 4px 0 20px rgba(0,0,0,0.5);
      font-family: system-ui, sans-serif;
      font-size: 0.85rem;
    }
    #lookup-panel.open {
      transform: translateX(0);
    }
    #lookup-panel[data-dock="right"] {
      left: auto;
      right: 0;
      transform: translateX(100%);
      box-shadow: -4px 0 20px rgba(0,0,0,0.5);
      border-radius: 0 0 0 10px;
    }
    #lookup-panel[data-dock="bottom"] {
      border-radius: 0;
      top: auto;
      bottom: 30px;
      width: 100% !important;
      max-width: 100%;
      height: 40vh;
      min-height: 0;
      max-height: calc(100vh - 46px - 30px - 80px);
      border-top: 1px solid #23234a;
      transform: translateY(calc(100% + 30px));
      box-shadow: 0 -4px 20px rgba(0,0,0,0.5);
    }
    #lookup-panel[data-dock="right"].open,
    #lookup-panel[data-dock="bottom"].open {
      transform: none;
    }
    /* With the lookup panel on the right, the node-details card swaps to
       the left so the two don't stack on the same edge. */
    body[data-lookup-dock="right"] #node-details-panel {
      right: auto;
      left: 0;
      border-left: none;
      border-right: 1px solid #23234a;
      border-radius: 0 0 10px 0;
      transform: translateX(-100%);
      box-shadow: 4px 4px 20px rgba(0,0,0,0.45);
    }
    body[data-lookup-dock="right"] #node-details-panel.open {
      transform: translateX(0);
    }
    /* With the lookup panel at the bottom, the node-details card shares
       that strip: same height (--bottom-h, synced from the lookup panel in
       updateGraphLayout), docked bottom-right, and the lookup panel gives
       up its width (--details-w) while the card is open. */
    body[data-lookup-dock="bottom"] #node-details-panel {
      top: auto;
      bottom: 30px;
      left: auto;
      right: 0;
      width: 34vw;
      min-width: 260px;
      max-width: 60vw;
      height: var(--bottom-h, 40vh);
      max-height: none;
      /* Same surface and top edge as the lookup panel beside it, so the two
         headers line up as one bar — the left border divides them. */
      background: #0f0f22;
      border-top: 1px solid #23234a;
      border-bottom: none;
      border-radius: 0;
      transform: translateY(calc(100% + 30px));
      box-shadow: 0 -4px 20px rgba(0,0,0,0.5);
    }
    body[data-lookup-dock="bottom"] #node-details-panel.open {
      transform: none;
    }
    @media (min-width: ${MOBILE_BREAKPOINT_PX + 1}px) {
      body[data-lookup-dock="bottom"][data-details-open] #lookup-panel {
        width: calc(100% - var(--details-w, 34vw)) !important;
      }
    }
    #lookup-actions {
      display: flex;
      align-items: center;
      flex-shrink: 0;
    }
    #lookup-header,
    #node-details-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0.75rem 1rem;
      background: #080814;
      border-bottom: 1px solid #23234a;
      flex-shrink: 0;
      user-select: none;
      /* Equal heights whatever buttons each header holds (the dock glyph is
         taller than ✕), so side-by-side headers share one bottom line. */
      box-sizing: border-box;
      min-height: 53px;
    }
    #lookup-title,
    #node-details-title {
      font-weight: 700;
      font-size: 0.88rem;
      color: #93c5fd;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      padding-right: 0.5rem;
    }
    #lookup-close,
    #lookup-dock,
    #node-details-close {
      background: none;
      border: none;
      color: #888;
      cursor: pointer;
      font-size: 1rem;
      padding: 0.25rem 0.5rem;
      border-radius: 4px;
    }
    #lookup-dock {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      vertical-align: middle;
    }
    #lookup-dock svg {
      display: block;
    }
    #lookup-close:hover,
    #lookup-dock:hover,
    #node-details-close:hover {
      background: #2e2e4e;
      color: #fff;
    }
    #lookup-body {
      flex: 1 1 auto;
      min-height: 0;
      overflow-y: auto;
      padding: 0.5rem 0;
    }
    .lookup-section {
      margin: 0.28rem 0.55rem;
      border: 1px solid #23234a;
      border-radius: 10px;
      overflow: hidden;
      background: #12122b;
      transition: border-color 0.14s ease, box-shadow 0.14s ease, transform 0.14s ease;
      max-height: 450px;
      display: flex;
      flex-direction: column;
    }
    .lookup-section-header {
      flex-shrink: 0;
    }
    .lookup-section:hover {
      border-color: #3a3a68;
      box-shadow: 0 6px 14px rgba(0,0,0,0.24);
      transform: translateY(-1px);
    }
    .lookup-section.added {
      border-color: #2f8f5b;
      box-shadow: 0 0 0 1px rgba(47,143,91,0.35);
    }
    .lookup-section.empty {
      opacity: 0.5;
    }
    .lookup-section-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0.55rem 1rem;
      cursor: pointer;
      user-select: none;
      transition: background 0.1s;
    }
    .lookup-section-header:hover {
      background: linear-gradient(90deg, #1d1d3d 0%, #25254d 100%);
    }
    .lookup-section-header.empty {
      cursor: default;
    }
    .lookup-section-title {
      font-size: 0.78rem;
      color: white;
      letter-spacing: 0.01em;
    }
    .lookup-section-title:hover {
      color: white;
      opacity: 1;
    }
    .lookup-section-header.expanded .lookup-section-title {
      color: #a5b4fc;
    }
    .lookup-section-header.expanded {
      background: linear-gradient(90deg, #23234f 0%, #2c2c69 100%);
    }
    .lookup-badge {
      background: #312e81;
      color: #a5b4fc;
      border-radius: 10px;
      padding: 0.1rem 0.5rem;
      font-size: 0.68rem;
      font-weight: 700;
    }
    .lookup-section-actions {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .lookup-add-btn {
      background: none;
      border: 1px solid #4f46e5;
      color: #818cf8;
      border-radius: 4px;
      padding: 0.15rem 0.55rem;
      font-size: 0.68rem;
      cursor: pointer;
      white-space: nowrap;
      transition: background 0.15s;
    }
    .lookup-add-btn:hover { background: #4f46e5; color: #fff; }
    .lookup-add-btn:disabled { opacity: 0.3; cursor: default; }
    .lookup-section-body {
      display: none;
      overflow-x: auto;
      background: #0a0f22;
      border-top: 1px solid #1f2a44;
    }
    .lookup-section-body.expanded {
      display: block;
      overflow: auto;
      min-height: 0;
    }
    .lookup-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.72rem;
    }
    .lookup-table thead th {
      position: sticky;
      top: 0;
      background: #121a34;
      color: #93c5fd;
      text-align: left;
      padding: 0.4rem 0.75rem;
      font-size: 0.62rem;
      text-transform: uppercase;
      letter-spacing: 0.07em;
      white-space: nowrap;
      border-bottom: 1px solid #1f2a44;
    }
    .lookup-table td {
      padding: 0.38rem 0.75rem;
      border-bottom: 1px solid #18213f;
      color: #dbeafe;
      white-space: nowrap;
      max-width: 220px;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .lookup-table tbody tr:nth-child(odd) td { background: #0a0f22; }
    .lookup-table tbody tr:nth-child(even) td { background: #0b132b; }
    .lookup-table tbody tr:hover td { background: #121a34; color: #dbeafe; }
    .lookup-table tbody tr.linked td {
      background: #1d2b52 !important;
      color: #e6f0ff;
      box-shadow: inset 0 0 0 1px rgba(129, 140, 248, 0.45);
    }
    /* Row has no corresponding graph node (beyond the per-dataset graph cap) —
       clicking it can't highlight anything, so dim it to signal that upfront. */
    .lookup-table tbody tr.row-no-node td {
      color: #5c6584;
      cursor: default;
    }
    .lookup-table tbody tr.row-no-node:hover td {
      color: #5c6584;
    }
    .lookup-skeleton {
      padding: 1rem;
      color: #44446a;
      font-size: 0.78rem;
      font-style: italic;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .lookup-skeleton::before {
      content: "";
      width: 14px; height: 14px;
      border: 2px solid #4f46e5;
      border-top-color: transparent;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
      flex-shrink: 0;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
    .lookup-error {
      padding: 0.6rem 1rem;
      color: #f87171;
      font-size: 0.75rem;
      background: #200a0a;
    }
    .chevron {
      font-size: 0.6rem;
      color: #44446a;
      transition: transform 0.2s;
    }
    .lookup-section-header.expanded .chevron {
      transform: rotate(90deg);
      color: #818cf8;
    }
    .cnpj-link {
      color: #a5b4fc;
      cursor: pointer;
      text-decoration: underline dotted;
    }
    .cnpj-link:hover { color: #fff; }
    .node-entity-link { display: inline-block; margin: 0 0 0.6rem; font-size: 0.8rem; }
    .lookup-more {
      display: block;
      width: 100%;
      min-height: 40px;
      padding: 0.55rem;
      font: 700 0.62rem 'Space Mono', monospace;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #a5b4fc;
      background: #0d1430;
      border: none;
      border-top: 1px solid #1f2a44;
      cursor: pointer;
    }
    .lookup-more:hover { color: #fff; background: #121a3a; }
    .lookup-more[hidden] { display: none; }
    #lookup-fab {
      position: fixed;
      left: 14px;
      bottom: 52px;
      z-index: 20;
      min-height: 44px;
      padding: 0 1.1rem;
      font: 700 0.66rem 'Space Mono', monospace;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: #0a0a18;
      background: #e8b84b;
      border: none;
      border-radius: 22px;
      box-shadow: 0 6px 18px rgba(0,0,0,0.45);
      cursor: pointer;
    }
    #lookup-fab[hidden] { display: none; }
    #lookup-back {
      background: none;
      border: none;
      color: #818cf8;
      cursor: pointer;
      font-size: 0.85rem;
      padding: 0.25rem 0.5rem;
      border-radius: 4px;
      margin-right: 0.25rem;
    }
    #lookup-back:hover {
      background: #2e2e4e;
      color: #fff;
    }
    #node-details-panel {
      position: fixed;
      top: 46px;
      right: 0;
      width: max-content;
      min-width: 200px;
      max-width: min(520px, 92vw);
      /* Starts as compact as its content allows (just enough for the header
         title + close button at minimum) and only grows — width up to the
         cap above (a two-column key/value row rarely needs the full 520px,
         so most cards end up narrower than that), and height capped at the
         full space below the toolbar/above the footer — #node-details-body's
         overflow-y:auto only kicks in past that cap, so scrolling is a
         fallback, not the default for typical short node-detail cards. */
      max-height: calc(100vh - 46px - 30px);
      background: #0c1024;
      color: #e0e0e0;
      display: flex;
      flex-direction: column;
      z-index: 1200;
      border-left: 1px solid #23234a;
      border-bottom: 1px solid #23234a;
      border-radius: 0 0 0 10px;
      transform: translateX(100%);
      transition: transform 0.2s ease;
      box-shadow: -4px 4px 20px rgba(0,0,0,0.45);
      font-family: system-ui, sans-serif;
      font-size: 0.82rem;
    }
    #node-details-panel.open {
      transform: translateX(0);
    }
    #node-details-body {
      overflow-y: auto;
      padding: 0.55rem 0.7rem 0.8rem;
      flex: 1;
      min-height: 0;
    }
    .node-detail-entry {
      border: 1px solid #1f2a44;
      border-radius: 6px;
      margin-bottom: 0.6rem;
      overflow: hidden;
      background: #0a0f22;
    }
    .node-detail-entry h4 {
      margin: 0;
      padding: 0.42rem 0.55rem;
      font-size: 0.72rem;
      color: #bfdbfe;
      background: #121a34;
      border-bottom: 1px solid #1f2a44;
      letter-spacing: 0.02em;
    }
    .node-detail-meta {
      border: 1px solid #1f2a44;
      border-radius: 6px;
      background: #0b132b;
      color: #cbd5e1;
      margin-bottom: 0.6rem;
      overflow: hidden;
    }
    .node-detail-table {
      width: 100%;
      border-collapse: collapse;
      table-layout: fixed;
    }
    .node-detail-table th,
    .node-detail-table td {
      border-bottom: 1px solid #18213f;
      text-align: left;
      vertical-align: top;
      padding: 0.36rem 0.5rem;
      word-break: break-word;
    }
    .node-detail-table th {
      width: 42%;
      color: #93c5fd;
      font-size: 0.68rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }
    .node-detail-table td {
      color: #dbeafe;
      font-size: 0.75rem;
    }
    .node-detail-empty {
      color: #9ca3af;
      font-style: italic;
      padding: 0.4rem 0.2rem;
    }
    /* Phones: the lookup panel's dock still applies — left/right become
       drawers over the graph (no reflow, too narrow to share), bottom the
       usual bottom sheet. The node-details card takes the opposite side,
       or is a bottom sheet too while the lookup panel docks at the bottom.
       Only one of the two is open at a time on a phone. */
    @media (max-width: ${MOBILE_BREAKPOINT_PX}px) {
      #lookup-panel[data-dock="left"],
      #lookup-panel[data-dock="right"] {
        top: 46px;
        bottom: 0;
        width: 88vw;
        min-width: 0;
        max-width: 92vw;
        height: auto;
        min-height: 0;
        max-height: none;
      }
      body:not([data-lookup-dock="bottom"]) #node-details-panel {
        width: 88vw;
        min-width: 0;
        max-width: 92vw;
        max-height: calc(100vh - 46px);
      }
      #lookup-panel[data-dock="bottom"],
      body[data-lookup-dock="bottom"] #node-details-panel {
        left: 0;
        right: 0;
        top: auto;
        bottom: 0;
        width: 100% !important;
        max-width: 100%;
        min-width: 0;
        height: auto;
        min-height: 0;
        max-height: 78vh;
        border-radius: 14px 14px 0 0;
        border: none;
        border-top: 1px solid #23234a;
        transform: translateY(100%);
        box-shadow: 0 -8px 24px rgba(0,0,0,0.5);
      }
      #lookup-panel[data-dock="bottom"].open,
      body[data-lookup-dock="bottom"] #node-details-panel.open {
        transform: none;
      }
      #lookup-header,
      #node-details-header {
        cursor: default;
      }
      #lookup-close,
      #lookup-dock,
      #node-details-close,
      #lookup-back {
        min-width: 44px;
        min-height: 44px;
      }
      .lookup-section-header {
        min-height: 44px;
      }
      /* Wider side handle for a finger. */
      .panel-resizer {
        width: 16px !important;
      }
    }
  `;
  document.head.appendChild(style);
}
function makeResizable(panel, edgeOf, onResize) {
  const currentEdge = () => typeof edgeOf === "function" ? edgeOf() : edgeOf;
  const resizer = document.createElement("div");
  resizer.className = "panel-resizer";
  const placeResizer = () => {
    const edge = currentEdge();
    resizer.style.left = edge === "right" ? "auto" : "0";
    resizer.style.right = edge === "right" ? "0" : "auto";
    resizer.style.display = edge === "bottom" ? "none" : "block";
  };
  resizer.style.cssText = `
    position: absolute;
    top: 0;
    width: 6px;
    height: 100%;
    cursor: ew-resize;
    z-index: 10;
    background: transparent;
    touch-action: none;
  `;
  placeResizer();
  panel.appendChild(resizer);
  let resizing = false;
  let startX = 0, startW = 0;
  resizer.addEventListener("pointerdown", (e) => {
    if (currentEdge() === "bottom")
      return;
    resizing = true;
    startX = e.clientX;
    startW = panel.offsetWidth;
    panel.style.transition = "none";
    e.preventDefault();
    e.stopPropagation();
  });
  document.addEventListener("pointermove", (e) => {
    if (!resizing)
      return;
    const dx = e.clientX - startX;
    const newW = currentEdge() === "right" ? startW + dx : startW - dx;
    if (newW >= 240 && newW <= window.innerWidth * 0.9) {
      panel.style.width = newW + "px";
      onResize?.();
    }
  });
  document.addEventListener("pointerup", () => {
    resizing = false;
  });
  const vResizer = document.createElement("div");
  vResizer.className = "panel-resizer-v";
  vResizer.style.cssText = `
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 10px;
    cursor: ns-resize;
    z-index: 10;
    background: transparent;
    touch-action: none;
  `;
  panel.appendChild(vResizer);
  let vResizing = false;
  let startY = 0, startH = 0;
  vResizer.addEventListener("pointerdown", (e) => {
    if (currentEdge() !== "bottom")
      return;
    vResizing = true;
    startY = e.clientY;
    startH = panel.getBoundingClientRect().height;
    panel.style.transition = "none";
    e.preventDefault();
    e.stopPropagation();
  });
  document.addEventListener("pointermove", (e) => {
    if (!vResizing)
      return;
    const dy = startY - e.clientY;
    const newH = startH + dy;
    const minH = window.innerHeight * 0.2;
    const maxH = window.innerHeight * 0.92;
    if (newH >= minH && newH <= maxH) {
      panel.style.maxHeight = newH + "px";
      if (currentEdge() === "bottom")
        panel.style.height = newH + "px";
      onResize?.();
    }
  });
  document.addEventListener("pointerup", () => {
    vResizing = false;
  });
  const placeVResizer = () => {
    vResizer.style.display = currentEdge() === "bottom" ? "block" : "none";
  };
  placeVResizer();
  const place = () => {
    placeResizer();
    placeVResizer();
  };
  window.addEventListener("resize", place);
  return place;
}
function closePanel(panel) {
  panel.classList.remove("open");
}
function keepInertWhileClosed(panel) {
  const sync = () => {
    panel.inert = !panel.classList.contains("open");
  };
  sync();
  new MutationObserver(sync).observe(panel, {
    attributes: true,
    attributeFilter: ["class"]
  });
}
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape" || e.defaultPrevented)
    return;
  for (const id of ["node-details-close", "lookup-close"]) {
    const button = document.getElementById(id);
    const panel = button?.closest("aside");
    if (button && panel?.classList.contains("open")) {
      button.click();
      e.preventDefault();
      return;
    }
  }
});
function updateGraphLayout() {
  const container = document.getElementById("graph-container");
  const panel = document.getElementById("lookup-panel");
  if (!container || !panel)
    return;
  const dock = lookupDock();
  const details = document.getElementById("node-details-panel");
  const detailsOpen = !!details?.classList.contains("open");
  document.body.toggleAttribute("data-details-open", detailsOpen);
  document.body.style.setProperty("--bottom-h", `${panel.offsetHeight}px`);
  if (details) {
    document.body.style.setProperty("--details-w", `${details.offsetWidth}px`);
  }
  const open = !isMobileViewport() && (panel.classList.contains("open") || dock === "bottom" && detailsOpen);
  const offset = open ? dock === "bottom" ? panel.offsetHeight : panel.offsetWidth : 0;
  const fab = document.getElementById("lookup-fab");
  if (fab)
    fab.hidden = panel.classList.contains("open");
  container.style.marginLeft = offset && dock === "left" ? `${offset}px` : "";
  container.style.width = offset && dock !== "bottom" ? `calc(100% - ${offset}px)` : "";
  container.style.marginBottom = offset && dock === "bottom" ? `${offset}px` : "";
  renderer?.resize();
  renderer?.refresh({ skipIndexation: true });
}
window.addEventListener("resize", updateGraphLayout);
var LOOKUP_DOCKS = ["left", "right", "bottom"];
var lookupDockKey = () => isMobileViewport() ? "datative.lookupDock.mobile" : "datative.lookupDock";
var dockIcon = (strip) => `<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">` + `<rect x="1.75" y="2.25" width="12.5" height="11.5" rx="1.75"/>${strip}</svg>`;
var LOOKUP_DOCK_ICONS = {
  left: dockIcon(`<path d="M6 2.25v11.5"/>`),
  right: dockIcon(`<path d="M10 2.25v11.5"/>`),
  bottom: dockIcon(`<path d="M1.75 9.5h12.5"/>`)
};
var LOOKUP_DOCK_LABELS = {
  left: "esquerda",
  right: "direita",
  bottom: "embaixo"
};
function lookupDock() {
  const dock = document.getElementById("lookup-panel")?.dataset.dock;
  return LOOKUP_DOCKS.includes(dock ?? "") ? dock : "left";
}
function savedLookupDock() {
  try {
    const saved = localStorage.getItem(lookupDockKey()) ?? "";
    if (LOOKUP_DOCKS.includes(saved)) {
      return saved;
    }
  } catch {}
  return isMobileViewport() ? "bottom" : "left";
}
function createPanel() {
  const panel = document.createElement("aside");
  panel.id = "lookup-panel";
  panel.tabIndex = -1;
  panel.setAttribute("aria-label", "Bases de dados");
  panel.innerHTML = `
    <div id="lookup-header">
      <button id="lookup-back" style="display:none">← Voltar</button>
      <span id="lookup-title">CNPJ</span>
      <div id="lookup-actions">
        <button id="lookup-dock" type="button"></button>
        <button id="lookup-close">✕</button>
      </div>
    </div>
    <div id="lookup-body"></div>
  `;
  document.body.appendChild(panel);
  const fab = document.createElement("button");
  fab.id = "lookup-fab";
  fab.type = "button";
  fab.textContent = "Bases";
  fab.addEventListener("click", (e) => {
    if (isMobileViewport())
      closePanel(document.getElementById("node-details-panel"));
    panel.classList.add("open");
    updateGraphLayout();
    if (e.detail === 0) {
      panel.inert = false;
      panel.focus({ preventScroll: true });
    }
  });
  document.body.appendChild(fab);
  document.getElementById("lookup-close").addEventListener("click", () => {
    const hadFocus = panel.contains(document.activeElement);
    closePanel(panel);
    lookupHistory.length = 0;
    updateGraphLayout();
    if (hadFocus || document.activeElement === document.body) {
      fab.focus({ preventScroll: true });
    }
  });
  keepInertWhileClosed(panel);
  const placeResizers = makeResizable(panel, () => {
    const dock = lookupDock();
    return dock === "left" ? "right" : dock === "right" ? "left" : "bottom";
  }, updateGraphLayout);
  const dockBtn = document.getElementById("lookup-dock");
  const applyDock = (dock) => {
    panel.dataset.dock = dock;
    document.body.dataset.lookupDock = dock;
    panel.style.width = "";
    panel.style.height = "";
    panel.style.maxHeight = "";
    panel.style.transition = "none";
    placeResizers();
    const next = LOOKUP_DOCKS[(LOOKUP_DOCKS.indexOf(dock) + 1) % LOOKUP_DOCKS.length];
    dockBtn.innerHTML = LOOKUP_DOCK_ICONS[next];
    dockBtn.title = `Mover painel para ${LOOKUP_DOCK_LABELS[next]}`;
    dockBtn.setAttribute("aria-label", dockBtn.title);
    updateGraphLayout();
    requestAnimationFrame(() => {
      panel.style.transition = "";
    });
  };
  dockBtn.addEventListener("click", () => {
    const dock = lookupDock();
    const next = LOOKUP_DOCKS[(LOOKUP_DOCKS.indexOf(dock) + 1) % LOOKUP_DOCKS.length];
    try {
      localStorage.setItem(lookupDockKey(), next);
    } catch {}
    applyDock(next);
  });
  applyDock(savedLookupDock());
  let wasMobile = isMobileViewport();
  window.addEventListener("resize", () => {
    if (isMobileViewport() === wasMobile)
      return;
    wasMobile = isMobileViewport();
    applyDock(savedLookupDock());
  });
  return panel;
}
function createNodeDetailsPanel() {
  const panel = document.createElement("aside");
  panel.id = "node-details-panel";
  panel.setAttribute("aria-label", "Detalhes do nó");
  panel.innerHTML = `
    <div id="node-details-header">
      <span id="node-details-title">Detalhes do nó</span>
      <button id="node-details-close">✕</button>
    </div>
    <div id="node-details-body"><div class="node-detail-empty">Clique em um nó para ver os atributos.</div></div>
  `;
  document.body.appendChild(panel);
  document.getElementById("node-details-close").addEventListener("click", () => {
    closePanel(panel);
  });
  const placeResizers = makeResizable(panel, () => {
    const dock = lookupDock();
    if (dock === "bottom" && isMobileViewport())
      return "bottom";
    return dock === "right" ? "right" : "left";
  }, updateGraphLayout);
  document.getElementById("lookup-dock")?.addEventListener("click", placeResizers);
  new MutationObserver(updateGraphLayout).observe(panel, {
    attributes: true,
    attributeFilter: ["class"]
  });
  keepInertWhileClosed(panel);
  return panel;
}
function showNodeDetails(nodeId, graph) {
  const panel = document.getElementById("node-details-panel");
  const title = document.getElementById("node-details-title");
  const body = document.getElementById("node-details-body");
  const nodeLabel = valueText(graph.getNodeAttribute(nodeId, "label")) || nodeId;
  const nodeType = nodeTypeMap.get(nodeId) ?? "desconhecido";
  let details = nodeDetailsMap.get(nodeId) ?? [];
  if (nodeType === "group" && details.length === 0) {
    for (const leaf of groupLeafNodes(graph, nodeId)) {
      details = details.concat(nodeDetailsMap.get(leaf) ?? []);
    }
  }
  title.textContent = nodeLabel;
  body.innerHTML = "";
  const SKIP_ATTRS = new Set([
    "x",
    "y",
    "size",
    "color",
    "type",
    "zIndex",
    "highlighted",
    "hidden",
    "forceLabel",
    "label",
    "fullLabel"
  ]);
  const attrs = graph.getNodeAttributes(nodeId);
  const meta = document.createElement("table");
  meta.className = "node-detail-meta node-detail-table";
  const metaRows = [
    `<tr><th>Tipo</th><td>${nodeType}</td></tr>`,
    ...Object.entries(attrs).filter(([k, v]) => !SKIP_ATTRS.has(k) && !isBlankValue(v)).map(([k, v]) => `<tr><th>${k}</th><td>${valueText(v)}</td></tr>`)
  ];
  meta.innerHTML = `<tbody>${metaRows.join("")}</tbody>`;
  if (nodeId !== currentLookupCnpj && PUBLISHED_IDS.has(nodeId)) {
    const open = document.createElement("a");
    open.className = "cnpj-link node-entity-link";
    open.textContent = "abrir a rede desta entidade →";
    open.href = ENTITY_HREF_TEMPLATE.replace("__ID__", encodeURIComponent(nodeId));
    open.target = "_blank";
    open.rel = "noopener";
    body.appendChild(open);
  }
  body.appendChild(meta);
  const openPanel = () => {
    if (isMobileViewport()) {
      closePanel(document.getElementById("lookup-panel"));
      updateGraphLayout();
    }
    panel.classList.add("open");
  };
  if (details.length === 0) {
    openPanel();
    return;
  }
  for (const detail of details) {
    const card = document.createElement("section");
    card.className = "node-detail-entry";
    const header = document.createElement("h4");
    header.textContent = `${detail.datasetLabel} · CNPJ raiz ${detail.relatedCompanyCnpj}`;
    card.appendChild(header);
    const table = document.createElement("table");
    table.className = "node-detail-table";
    const tbody = document.createElement("tbody");
    for (const [k, v] of Object.entries(detail.attributes)) {
      if (isBlankValue(v))
        continue;
      const tr = document.createElement("tr");
      const th = document.createElement("th");
      th.textContent = k;
      const td = document.createElement("td");
      td.textContent = valueText(v);
      tr.appendChild(th);
      tr.appendChild(td);
      tbody.appendChild(tr);
    }
    table.appendChild(tbody);
    card.appendChild(table);
    body.appendChild(card);
  }
  openPanel();
}
var lazyTables = new WeakMap;
function ensureLookupTable(bodyDiv) {
  const build = lazyTables.get(bodyDiv);
  if (!build)
    return;
  lazyTables.delete(bodyDiv);
  build();
}
var LOOKUP_PAGE_SIZE = 100;
var PUBLISHED_IDS = new Set(window.__PUBLISHED_IDS__ ?? []);
var ENTITY_HREF_TEMPLATE = window.__ENTITY_HREF__ ?? "?cnpj=__ID__";
function buildLookupTable(result, bodyDiv) {
  const cols = Object.keys(result.rows[0]);
  const cnpjCols = new Set(result.cnpjColumnNames ?? []);
  const table = document.createElement("table");
  table.className = "lookup-table";
  const headRow = document.createElement("tr");
  for (const c of cols) {
    const th = document.createElement("th");
    th.textContent = c;
    headRow.appendChild(th);
  }
  const thead = document.createElement("thead");
  thead.appendChild(headRow);
  const tbody = document.createElement("tbody");
  table.append(thead, tbody);
  bodyDiv.appendChild(table);
  tbody.addEventListener("click", (e) => {
    const tr = e.target.closest("tr[data-row-signature]");
    if (!tr)
      return;
    const nodeIds = rowSignatureToNodeIds.get(tr.dataset.rowSignature);
    if (!nodeIds || nodeIds.size === 0 || !currentGraph)
      return;
    const nodeId = [...nodeIds][0];
    selectedNode = nodeId;
    hoveredNode = null;
    renderer?.refresh({ skipIndexation: true });
    showNodeDetails(nodeId, currentGraph);
    syncLookupRowHighlight();
  });
  let rendered = 0;
  const more = document.createElement("button");
  more.type = "button";
  more.className = "lookup-more";
  const renderPage = () => {
    const frag = document.createDocumentFragment();
    const end = Math.min(rendered + LOOKUP_PAGE_SIZE, result.rows.length);
    for (let i = rendered;i < end; i++) {
      const row = result.rows[i];
      const tr = document.createElement("tr");
      const signature = rowSignature(result.id, row);
      tr.dataset.rowSignature = signature;
      tr.dataset.datasetId = result.id;
      if ((rowSignatureToNodeIds.get(signature)?.size ?? 0) === 0)
        tr.classList.add("row-no-node");
      for (const col of cols) {
        const val = row[col];
        const text = val == null ? "—" : String(val);
        const td = document.createElement("td");
        td.title = text;
        const basico = cnpjCols.has(col) && isCnpj(text) ? extractBasico(text) : "";
        if (basico && basico !== currentLookupCnpj && PUBLISHED_IDS.has(basico)) {
          const a = document.createElement("a");
          a.className = "cnpj-link";
          a.textContent = text;
          a.href = ENTITY_HREF_TEMPLATE.replace("__ID__", encodeURIComponent(basico));
          a.addEventListener("click", (e) => e.stopPropagation());
          td.appendChild(a);
        } else {
          td.textContent = text;
        }
        tr.appendChild(td);
      }
      frag.appendChild(tr);
    }
    tbody.appendChild(frag);
    rendered = end;
    const left = result.rows.length - rendered;
    more.textContent = `mostrar mais ${Math.min(left, LOOKUP_PAGE_SIZE)} de ${left}`;
    more.hidden = left <= 0;
    syncLookupRowHighlight();
  };
  more.addEventListener("click", renderPage);
  bodyDiv.appendChild(more);
  renderPage();
}
function renderResultSections(results, cnpj, graph) {
  const body = document.getElementById("lookup-body");
  body.innerHTML = "";
  let firstExpanded = false;
  const sorted = results.filter((r) => r.count > 0);
  for (const result of sorted) {
    const section = document.createElement("div");
    section.dataset.datasetId = result.id;
    const hasHits = result.count > 0;
    section.className = "lookup-section" + (hasHits ? "" : " empty");
    if (hasHits)
      section.classList.add("added");
    const header = document.createElement("div");
    header.className = "lookup-section-header";
    const datasetColor = DATASET_COLORS[result.id] ?? "#888888";
    header.innerHTML = `
      <span class="lookup-section-title">
        <span style="color:${datasetColor};margin-right:0.3em;font-size:0.85em">⦿</span>${result.label}
      </span>
      <div class="lookup-section-actions">
        ${hasHits ? `<span class="lookup-badge">${result.count}</span>` : ""}
        <span class="chevron">▶</span>
      </div>
    `;
    const bodyDiv = document.createElement("div");
    bodyDiv.className = "lookup-section-body";
    if (hasHits && result.rows.length > 0) {
      lazyTables.set(bodyDiv, () => buildLookupTable(result, bodyDiv));
    }
    header.addEventListener("click", () => {
      debugLog("lookup section click", {
        datasetId: result.id,
        datasetLabel: result.label,
        cnpj
      });
      for (const openBody of body.querySelectorAll(".lookup-section-body.expanded")) {
        if (openBody !== bodyDiv)
          openBody.classList.remove("expanded");
      }
      for (const openHeader of body.querySelectorAll(".lookup-section-header.expanded")) {
        if (openHeader !== header)
          openHeader.classList.remove("expanded");
      }
      ensureLookupTable(bodyDiv);
      bodyDiv.classList.toggle("expanded");
      header.classList.toggle("expanded");
    });
    if (!firstExpanded && hasHits) {
      firstExpanded = true;
      ensureLookupTable(bodyDiv);
      bodyDiv.classList.add("expanded");
      header.classList.add("expanded");
    }
    section.appendChild(header);
    section.appendChild(bodyDiv);
    body.appendChild(section);
  }
  syncLookupRowHighlight();
}
function openLookupPanel(cnpj, graph, results) {
  const panel = document.getElementById("lookup-panel");
  const title = document.getElementById("lookup-title");
  const backBtn = document.getElementById("lookup-back");
  currentLookupCnpj = cnpj;
  currentLookupLabel = cnpj;
  const rootLabel = graph.hasNode(cnpj) ? valueText(graph.getNodeAttribute(cnpj, "fullLabel") ?? graph.getNodeAttribute(cnpj, "label")) : "";
  title.textContent = rootLabel && rootLabel !== "—" ? rootLabel : `CNPJ: ${cnpj}`;
  title.title = cnpj;
  backBtn.style.display = lookupHistory.length > 0 ? "inline-block" : "none";
  const hits = results.filter((result) => result.count > 0).length;
  const fab = document.getElementById("lookup-fab");
  if (fab)
    fab.textContent = `Bases · ${hits}`;
  if (isMobileViewport()) {
    closePanel(document.getElementById("node-details-panel"));
  } else {
    panel.classList.add("open");
  }
  updateGraphLayout();
  setStatus(`${hits} base(s) com referência`);
  renderResultSections(results, cnpj, graph);
}
function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}
function nodeAtViewport(r, x, y) {
  let best = null;
  let bestDistance = Infinity;
  for (const node of r.getGraph().nodes()) {
    const data = r.getNodeDisplayData(node);
    if (!data || data.visibility === "hidden")
      continue;
    const p = r.framedGraphToViewport(data);
    const radius = r.scaleSize(data.size);
    const distance = Math.hypot(p.x - x, p.y - y);
    if (distance <= radius && distance < bestDistance) {
      best = node;
      bestDistance = distance;
    }
  }
  return best;
}
async function init() {
  const params = new URLSearchParams(location.search);
  const cnpj = params.get("cnpj") ?? window.__ENTITY_ID__ ?? null;
  currentLookupLimit = sanitizeLookupLimit(params.get("qlimit"));
  const container = document.getElementById("graph-container");
  if (!cnpj) {
    setStatus("CNPJ não informado na URL.");
    return;
  }
  injectPanelStyles();
  createPanel();
  createNodeDetailsPanel();
  setStatus("Carregando dados…");
  let data;
  try {
    data = await fetchGraph(cnpj);
  } catch (e) {
    console.error("[fetch]", e);
    document.getElementById("lookup-fab")?.remove();
    showLoadFailure("Não foi possível baixar os dados desta rede. Verifique a conexão e tente de novo.", true);
    return;
  }
  const graph = new Graph;
  currentGraph = graph;
  const rootNode = data.nodes.find((n) => n.id === cnpj) ?? data.nodes.find((n) => n.type === "empresa");
  const rootId = rootNode?.id ?? cnpj;
  layoutRootId = rootId;
  const bcLabel = document.getElementById("bc-label");
  if (bcLabel && rootNode?.label)
    bcLabel.textContent = rootNode.label;
  for (const n of data.nodes) {
    if (n.inGraph === false)
      continue;
    knownNodeIds.add(n.id);
    nodeTypeMap.set(n.id, n.type);
    graph.addNode(n.id, n.datasetId ? nodeAttrs(n.type, n.label, { datasetId: n.datasetId }) : nodeAttrs(n.type, n.label, {
      empresaId: rootId,
      isRoot: n.id === rootId
    }));
    if (n.datasetId && n.row) {
      trackNodeDetail(n.id, n.datasetId, n.datasetLabel ?? n.datasetId, rootId, n.row);
      const signature = rowSignature(n.datasetId, n.row);
      if (!rowSignatureToNodeIds.has(signature)) {
        rowSignatureToNodeIds.set(signature, new Set);
      }
      rowSignatureToNodeIds.get(signature).add(n.id);
    }
  }
  const socioNodes = data.nodes.filter((n) => n.type === "socio" && n.id !== rootId && n.inGraph !== false);
  const socioIds = new Set(socioNodes.map((n) => n.id));
  if (socioNodes.length > 0) {
    const socioGroupId = `group:${rootId}:socios`;
    ensureGroupNode(graph, socioGroupId, "Sócios", NODE_COLORS.socio, rootId);
    for (const n of socioNodes) {
      const edgeKey = `${socioGroupId}→${n.id}`;
      knownLinkKeys.add(edgeKey);
      if (!graph.hasEdge(socioGroupId, n.id)) {
        graph.addEdge(socioGroupId, n.id, edgeAttrs());
      }
    }
  }
  const empresaIds = new Set;
  if (rootNode && rootNode.type !== "empresa") {
    const empresaNodes = data.nodes.filter((n) => n.type === "empresa" && !n.datasetId && n.id !== rootId && n.inGraph !== false);
    if (empresaNodes.length > 0) {
      const empresaGroupId = `group:${rootId}:empresas`;
      ensureGroupNode(graph, empresaGroupId, "Empresas", NODE_COLORS.empresa, rootId);
      for (const n of empresaNodes) {
        empresaIds.add(n.id);
        knownLinkKeys.add(`${empresaGroupId}→${n.id}`);
        if (!graph.hasEdge(empresaGroupId, n.id))
          graph.addEdge(empresaGroupId, n.id, edgeAttrs());
      }
    }
  }
  const sourceOf = (label) => {
    const i = label.indexOf(" · ");
    return i > 0 ? { source: label.slice(0, i), rest: label.slice(i + 3) } : null;
  };
  const datasetsBySource = new Map;
  for (const n of data.nodes) {
    if (!n.datasetId)
      continue;
    const parts = sourceOf(n.datasetLabel ?? n.datasetId);
    if (!parts)
      continue;
    if (!datasetsBySource.has(parts.source))
      datasetsBySource.set(parts.source, new Set);
    datasetsBySource.get(parts.source).add(n.datasetId);
  }
  const datasetGroupIds = new Set;
  for (const n of data.nodes) {
    if (!n.datasetId)
      continue;
    const groupId = `group:${rootId}:${n.datasetId}`;
    if (!datasetGroupIds.has(groupId)) {
      datasetGroupIds.add(groupId);
      const groupColor = DATASET_COLORS[n.datasetId] ?? "#888888";
      const label = n.datasetLabel ?? n.datasetId;
      const parts = sourceOf(label);
      if (parts && (datasetsBySource.get(parts.source)?.size ?? 0) > 1) {
        const sourceId = `source:${rootId}:${parts.source}`;
        ensureGroupNode(graph, sourceId, parts.source, groupColor, rootId);
        graph.setNodeAttribute(sourceId, "size", 18);
        if (!sourceGroupChildren.has(sourceId))
          sourceGroupChildren.set(sourceId, []);
        sourceGroupChildren.get(sourceId).push(groupId);
        ensureGroupNode(graph, groupId, parts.rest, groupColor, sourceId);
      } else {
        ensureGroupNode(graph, groupId, label, groupColor, rootId);
      }
    }
    const edgeKey = `${groupId}→${n.id}`;
    knownLinkKeys.add(edgeKey);
    if (graph.hasNode(groupId) && graph.hasNode(n.id) && !graph.hasEdge(groupId, n.id)) {
      graph.addEdge(groupId, n.id, edgeAttrs());
    }
  }
  const groupedIds = new Set([...socioIds, ...empresaIds, ...data.nodes.filter((n) => n.datasetId).map((n) => n.id)]);
  for (const l of data.links) {
    if (groupedIds.has(l.source) || groupedIds.has(l.target))
      continue;
    knownLinkKeys.add(`${l.source}→${l.target}`);
    if (graph.hasNode(l.source) && graph.hasNode(l.target) && !graph.hasEdge(l.source, l.target)) {
      graph.addEdge(l.source, l.target, edgeAttrs());
    }
  }
  const sigmaSettings = defineSigmaOptions({
    settings: { labelRenderedSizeThreshold: 8, itemSizesReference: "screen" },
    primitives: {
      nodes: {
        label: {
          font: {
            family: "'Inter', system-ui, sans-serif",
            weight: "500",
            size: 12
          },
          color: "#c8d0e0",
          margin: 3
        }
      },
      edges: {
        paths: [pathLine(), pathCurved(), pathLoop()],
        variables: { curvature: { type: "number", default: 0.25 } }
      }
    },
    styles: {
      nodes: {
        ...DEFAULT_STYLES$1.nodes,
        size: { attribute: "size", defaultValue: 10 },
        backdropVisibility: "hidden",
        labelPosition: "right",
        labelColor: "#c8d0e0"
      },
      edges: { ...DEFAULT_STYLES$1.edges, path: "curved" }
    },
    nodeReducer: (node, data, attrs) => {
      const res = { ...data };
      let fullLabel = attrs.fullLabel;
      if (currentLayout === "radial-compact" && compactHiddenNodeIds.has(node)) {
        return { ...res, visibility: "hidden" };
      }
      const overflowLabel = currentLayout === "radial-compact" ? compactOverflowLabels.get(node) : undefined;
      if (overflowLabel) {
        res.label = overflowLabel;
        fullLabel = overflowLabel;
        res.color = "#5a5a6a";
      }
      const alwaysShowLabels = currentLayout === "collapsible-tree" || !!overflowLabel;
      if (currentLayout === "collapsible-tree") {
        res.labelBackgroundColor = "rgba(6, 8, 18, 0.86)";
        res.labelBackgroundPadding = 4;
      }
      if (alwaysShowLabels && fullLabel) {
        res.label = fullLabel;
      }
      if (!res.label && fullLabel) {
        if (hoveredNode === node || selectedNode === node) {
          res.label = fullLabel;
        }
      }
      if (selectedNode !== null) {
        const isSelected = node === selectedNode;
        const isNeighbor = renderer?.getGraph().hasEdge(selectedNode, node) || renderer?.getGraph().hasEdge(node, selectedNode);
        if (isSelected) {
          res.highlighted = true;
          res.color = COLOR_SELECTED;
          res.size = (data.size ?? 12) * 1.25;
          res.zIndex = 10;
        } else if (isNeighbor) {
          res.zIndex = 5;
        } else {
          res.color = COLOR_FADE_NODE;
          if (!alwaysShowLabels)
            res.label = "";
          res.zIndex = 0;
        }
      } else if (hoveredNode !== null) {
        if (node === hoveredNode) {
          res.size = (data.size ?? 12) * 1.15;
          res.zIndex = 10;
        }
      }
      return res;
    },
    edgeReducer: (edge, data) => {
      const res = { ...data };
      const g = renderer?.getGraph();
      if (currentLayout === "radial-compact" && g) {
        const src = g.source(edge);
        const tgt = g.target(edge);
        if (compactHiddenNodeIds.has(src) || compactHiddenNodeIds.has(tgt)) {
          return { ...res, visibility: "hidden" };
        }
      }
      if (currentLayout === "collapsible-tree") {
        res.path = "line";
        res.size = 1;
        res.color = "rgba(96,122,176,0.45)";
      }
      if (selectedNode !== null) {
        const src = g?.source(edge);
        const tgt = g?.target(edge);
        const touchesSelected = src === selectedNode || tgt === selectedNode;
        if (touchesSelected) {
          res.color = COLOR_EDGE_HOVER;
          res.size = currentLayout === "collapsible-tree" ? 1.5 : 2;
          res.zIndex = 5;
        } else {
          res.color = COLOR_FADE_EDGE;
          res.size = currentLayout === "collapsible-tree" ? 0.25 : 0.5;
          res.zIndex = 0;
        }
      } else if (hoveredNode !== null) {
        const src = g?.source(edge);
        const tgt = g?.target(edge);
        if (src === hoveredNode || tgt === hoveredNode) {
          res.color = COLOR_EDGE_HOVER;
          res.size = currentLayout === "collapsible-tree" ? 1.5 : 2;
        } else {
          res.color = interpolateColor(COLOR_EDGE_BASE, COLOR_FADE_EDGE, 0.6);
          res.size = currentLayout === "collapsible-tree" ? 0.5 : 0.8;
        }
      }
      return res;
    }
  });
  let canDraw = hasWebGL();
  const mountRenderer = () => {
    renderer = new Sigma(graph, container, sigmaSettings);
    window.__sigma = renderer;
    bindRenderer(renderer);
    let remounting = false;
    for (const canvas of container.querySelectorAll("canvas")) {
      canvas.addEventListener("webglcontextlost", (e) => e.preventDefault());
      canvas.addEventListener("webglcontextrestored", () => {
        if (remounting)
          return;
        remounting = true;
        requestAnimationFrame(() => {
          renderer?.kill();
          mountRenderer();
        });
      });
    }
  };
  if (canDraw) {
    try {
      mountRenderer();
    } catch (e) {
      console.error("[sigma]", e);
      canDraw = false;
    }
  }
  currentLayout = initialLayout(graph.order);
  runLayout(graph, 200);
  const layoutSelect = document.getElementById("layout-select");
  if (layoutSelect) {
    layoutSelect.value = currentLayout;
    layoutSelect.addEventListener("change", () => {
      currentLayout = layoutSelect.value;
      runLayout(graph, 200);
    });
  }
  const queryLimitSelect = document.getElementById("query-limit-select");
  if (queryLimitSelect) {
    queryLimitSelect.value = lookupLimitParam();
    queryLimitSelect.addEventListener("change", () => {
      currentLookupLimit = sanitizeLookupLimit(queryLimitSelect.value);
      queryLimitSelect.value = lookupLimitParam();
      const next = new URL(location.href);
      next.searchParams.set("qlimit", lookupLimitParam());
      location.href = next.toString();
    });
  }
  const overlay = document.getElementById("loading-overlay");
  const nodesByDataset = new Map;
  for (const n of data.nodes) {
    if (!n.datasetId)
      continue;
    if (!nodesByDataset.has(n.datasetId))
      nodesByDataset.set(n.datasetId, []);
    nodesByDataset.get(n.datasetId).push(n);
  }
  const lookupResults = Object.entries(DATASET_META).map(([id, meta]) => {
    const nodes = nodesByDataset.get(id) ?? [];
    if (nodes.length > 0)
      autoAddedDatasets.add(id);
    return {
      id,
      label: meta.label,
      count: nodes.length,
      rows: sortRowsNewestFirst(nodes.map((n) => n.row ?? { [meta.nodeLabelField ?? "label"]: n.label })),
      cnpjColumnNames: meta.cnpjColumnNames,
      nodeType: meta.nodeType,
      nodeIdField: meta.nodeIdField,
      nodeLabelField: meta.nodeLabelField
    };
  });
  if (canDraw) {
    if (overlay)
      overlay.style.display = "none";
  } else {
    showLoadFailure("Este navegador não oferece WebGL, então o grafo não pode ser desenhado. As tabelas das bases continuam no painel.");
  }
  openLookupPanel(rootId, graph, lookupResults);
  if (!isMobileViewport())
    showNodeDetails(rootId, graph);
  function bindRenderer(r) {
    let draggedNode = null;
    let isDragging = false;
    let dragOffset = { dx: 0, dy: 0 };
    r.on("downNode", ({ node, event }) => {
      draggedNode = node;
      isDragging = false;
      r.getCamera().enabled = false;
      const mousePos = r.viewportToGraph({
        x: event.x,
        y: event.y
      });
      const nodeX = graph.getNodeAttribute(node, "x");
      const nodeY = graph.getNodeAttribute(node, "y");
      dragOffset = { dx: nodeX - mousePos.x, dy: nodeY - mousePos.y };
    });
    r.getMouseCaptor().on("mousemovebody", (e) => {
      if (!draggedNode)
        return;
      isDragging = true;
      const pos = r.viewportToGraph({ x: e.x, y: e.y });
      graph.setNodeAttribute(draggedNode, "x", pos.x + dragOffset.dx);
      graph.setNodeAttribute(draggedNode, "y", pos.y + dragOffset.dy);
    });
    r.getMouseCaptor().on("mouseup", () => {
      if (draggedNode && !isDragging) {}
      draggedNode = null;
      isDragging = false;
      r.getCamera().enabled = true;
    });
    r.on("enterNode", ({ node }) => {
      hoveredNode = node;
      r.refresh({ skipIndexation: true });
    });
    r.on("leaveNode", () => {
      hoveredNode = null;
      r.refresh({ skipIndexation: true });
    });
    r.on("clickStage", ({ event }) => {
      const hit = nodeAtViewport(r, event.x, event.y);
      if (hit) {
        selectNode(hit);
        return;
      }
      selectedNode = null;
      r.refresh({ skipIndexation: true });
      syncLookupRowHighlight();
    });
    r.on("clickNode", ({ node }) => selectNode(node));
    function selectNode(node) {
      selectedNode = selectedNode === node ? null : node;
      hoveredNode = null;
      r.refresh({ skipIndexation: true });
      syncLookupRowHighlight();
      const nodeType = nodeTypeMap.get(node);
      if (nodeType === "group") {
        const datasetId = node.startsWith("group:") ? node.split(":").slice(2).join(":") : "";
        if (datasetId && datasetId !== "socios")
          focusLookupSection(datasetId);
      }
      showNodeDetails(node, graph);
    }
  }
}
init().catch((e) => {
  console.error(e);
  showLoadFailure(`Erro ao montar a rede: ${e.message}`, true);
});
