"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.typographyValueToToken = exports.isTypographyProperty = exports.isFontSizeSmall = exports.isFontSize = exports.isFontFamily = exports.isCodeFontFamily = void 0;
var _eslintCodemodUtils = require("eslint-codemod-utils");
var _tokensRaw = require("@atlaskit/tokens/tokens-raw");
var typographyProperties = ['fontSize', 'fontWeight', 'fontFamily', 'lineHeight'];
var isTypographyProperty = exports.isTypographyProperty = function isTypographyProperty(propertyName) {
  return typographyProperties.includes(propertyName);
};
var isFontSize = exports.isFontSize = function isFontSize(node) {
  return (0, _eslintCodemodUtils.isNodeOfType)(node, 'CallExpression') && (0, _eslintCodemodUtils.isNodeOfType)(node.callee, 'Identifier') && (node.callee.name === 'fontSize' || node.callee.name === 'getFontSize');
};
var isFontSizeSmall = exports.isFontSizeSmall = function isFontSizeSmall(node) {
  return (0, _eslintCodemodUtils.isNodeOfType)(node, 'CallExpression') && (0, _eslintCodemodUtils.isNodeOfType)(node.callee, 'Identifier') && node.callee.name === 'fontSizeSmall';
};
var isFontFamily = exports.isFontFamily = function isFontFamily(node) {
  return (0, _eslintCodemodUtils.isNodeOfType)(node, 'CallExpression') && (0, _eslintCodemodUtils.isNodeOfType)(node.callee, 'Identifier') && (node.callee.name === 'fontFamily' || node.callee.name === 'getFontFamily');
};
var isCodeFontFamily = exports.isCodeFontFamily = function isCodeFontFamily(node) {
  return (0, _eslintCodemodUtils.isNodeOfType)(node, 'CallExpression') && (0, _eslintCodemodUtils.isNodeOfType)(node.callee, 'Identifier') && (node.callee.name === 'codeFontFamily' || node.callee.name === 'getCodeFontFamily');
};
var typographyValueToToken = exports.typographyValueToToken = Object.fromEntries(_tokensRaw.typographyAdg3
// we're filtering here to remove the `font` tokens.
.filter(function (t) {
  return t.attributes.group !== 'typography';
}).map(function (currentToken) {
  // Group tokens by property name (e.g. fontSize, fontFamily, lineHeight)
  // This allows us to look up values specific to a property
  // (so as not to mix tokens with overlapping values e.g. font size and line height both have tokens for 16px)
  var tokenGroup = currentToken.attributes.group;
  return [tokenGroup, Object.fromEntries(_tokensRaw.typographyAdg3.map(function (token) {
    return token.attributes.group === tokenGroup ? [token.value.replaceAll("\"", "'"), token.name] : [];
  }).filter(function (token) {
    return token.length;
  }))];
}));