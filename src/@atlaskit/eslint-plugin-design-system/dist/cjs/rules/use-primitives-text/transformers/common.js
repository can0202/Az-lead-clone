"use strict";

var _typeof = require("@babel/runtime/helpers/typeof");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.allowedAttrs = void 0;
exports.hasTextChildrenOnly = hasTextChildrenOnly;
exports.updateTestIdAttributeFix = updateTestIdAttributeFix;
var _eslintCodemodUtils = require("eslint-codemod-utils");
var ast = _interopRequireWildcard(require("../../../ast-nodes"));
function _getRequireWildcardCache(nodeInterop) { if (typeof WeakMap !== "function") return null; var cacheBabelInterop = new WeakMap(); var cacheNodeInterop = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(nodeInterop) { return nodeInterop ? cacheNodeInterop : cacheBabelInterop; })(nodeInterop); }
function _interopRequireWildcard(obj, nodeInterop) { if (!nodeInterop && obj && obj.__esModule) { return obj; } if (obj === null || _typeof(obj) !== "object" && typeof obj !== "function") { return { default: obj }; } var cache = _getRequireWildcardCache(nodeInterop); if (cache && cache.has(obj)) { return cache.get(obj); } var newObj = {}; var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var key in obj) { if (key !== "default" && Object.prototype.hasOwnProperty.call(obj, key)) { var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null; if (desc && (desc.get || desc.set)) { Object.defineProperty(newObj, key, desc); } else { newObj[key] = obj[key]; } } } newObj.default = obj; if (cache) { cache.set(obj, newObj); } return newObj; }
// Rename data-testid prop to testId if present
function updateTestIdAttributeFix(node, fixer) {
  var testIdAttr = ast.JSXElement.getAttributeByName(node, 'data-testid');
  if (testIdAttr) {
    return ast.JSXAttribute.updateName(testIdAttr, 'testId', fixer);
  }
}
var allowedAttrs = exports.allowedAttrs = ['id', 'data-testid', 'key'];

// Only allow elements with strings as children
// The use of `FormattedMessage` component and `formatMessage` are allowed as these are used for i18n
function hasTextChildrenOnly(node) {
  var _node$children;
  return (_node$children = node.children) === null || _node$children === void 0 ? void 0 : _node$children.every(function (child) {
    if ((0, _eslintCodemodUtils.isNodeOfType)(child, 'JSXText')) {
      return true;
    }

    // JSX child element <span><FormattedMessage /></span>
    if ((0, _eslintCodemodUtils.isNodeOfType)(child, 'JSXElement') && ast.JSXElement.getName(child) === 'FormattedMessage') {
      return true;
    }

    // JSX expression <span>{formatMessage(...)}</span>
    if ((0, _eslintCodemodUtils.isNodeOfType)(child, 'JSXExpressionContainer') && (0, _eslintCodemodUtils.isNodeOfType)(child.expression, 'CallExpression')) {
      return ast.FunctionCall.getName(child.expression) === 'formatMessage';
    }
    return false;
  });
}