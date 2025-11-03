"use strict";

var _typeof = require("@babel/runtime/helpers/typeof");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.findValidStyledComponentCall = void 0;
var _eslintCodemodUtils = require("eslint-codemod-utils");
var supported = _interopRequireWildcard(require("./supported"));
function _getRequireWildcardCache(nodeInterop) { if (typeof WeakMap !== "function") return null; var cacheBabelInterop = new WeakMap(); var cacheNodeInterop = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(nodeInterop) { return nodeInterop ? cacheNodeInterop : cacheBabelInterop; })(nodeInterop); }
function _interopRequireWildcard(obj, nodeInterop) { if (!nodeInterop && obj && obj.__esModule) { return obj; } if (obj === null || _typeof(obj) !== "object" && typeof obj !== "function") { return { default: obj }; } var cache = _getRequireWildcardCache(nodeInterop); if (cache && cache.has(obj)) { return cache.get(obj); } var newObj = {}; var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var key in obj) { if (key !== "default" && Object.prototype.hasOwnProperty.call(obj, key)) { var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null; if (desc && (desc.get || desc.set)) { Object.defineProperty(newObj, key, desc); } else { newObj[key] = obj[key]; } } } newObj.default = obj; if (cache) { cache.set(obj, newObj); } return newObj; }
/**
 * returns a variable reference if preconditions are favourable for
 * the transformation to proceed, undefined otherwise.
 */

var findValidStyledComponentCall = exports.findValidStyledComponentCall = function findValidStyledComponentCall(node) {
  // halts unless we are dealing with a styled component
  if (!isStyledCallExpression(node)) {
    return;
  }
  // halts if the component is being exported directly
  if ((0, _eslintCodemodUtils.closestOfType)(node, 'ExportNamedDeclaration')) {
    return;
  }
  var styledComponentVariableRef = node.parent;
  // halts if the styled component is not assigned to a variable immediately
  if (!(0, _eslintCodemodUtils.isNodeOfType)(styledComponentVariableRef, 'VariableDeclarator')) {
    return;
  }
  return styledComponentVariableRef;
};

/**
 * Some verbose precondition checks but all it does is check
 * a call expression is of form `styled.div` or `styled2.div`
 *
 * In the future it could be enhanced to double check `styled` and `styled2`
 * are Compiled imports but as is should work for the majority of use cases
 * https://product-fabric.atlassian.net/browse/DSP-16058
 */
var isStyledCallExpression = function isStyledCallExpression(call) {
  if (!(0, _eslintCodemodUtils.isNodeOfType)(call, 'CallExpression')) {
    return false;
  }
  if (!(0, _eslintCodemodUtils.isNodeOfType)(call.callee, 'MemberExpression')) {
    return false;
  }
  if (!(0, _eslintCodemodUtils.isNodeOfType)(call.callee.object, 'Identifier') || !(0, _eslintCodemodUtils.isNodeOfType)(call.callee.property, 'Identifier')) {
    return false;
  }
  if (/^styled2?$/.test(call.callee.object.name) && supported.elements.includes(call.callee.property.name)) {
    return true;
  }
  return false;
};