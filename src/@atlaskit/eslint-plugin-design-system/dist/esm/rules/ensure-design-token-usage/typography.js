import { isNodeOfType } from 'eslint-codemod-utils';
import { typographyAdg3 as typographyTokens } from '@atlaskit/tokens/tokens-raw';
var typographyProperties = ['fontSize', 'fontWeight', 'fontFamily', 'lineHeight'];
export var isTypographyProperty = function isTypographyProperty(propertyName) {
  return typographyProperties.includes(propertyName);
};
export var isFontSize = function isFontSize(node) {
  return isNodeOfType(node, 'CallExpression') && isNodeOfType(node.callee, 'Identifier') && (node.callee.name === 'fontSize' || node.callee.name === 'getFontSize');
};
export var isFontSizeSmall = function isFontSizeSmall(node) {
  return isNodeOfType(node, 'CallExpression') && isNodeOfType(node.callee, 'Identifier') && node.callee.name === 'fontSizeSmall';
};
export var isFontFamily = function isFontFamily(node) {
  return isNodeOfType(node, 'CallExpression') && isNodeOfType(node.callee, 'Identifier') && (node.callee.name === 'fontFamily' || node.callee.name === 'getFontFamily');
};
export var isCodeFontFamily = function isCodeFontFamily(node) {
  return isNodeOfType(node, 'CallExpression') && isNodeOfType(node.callee, 'Identifier') && (node.callee.name === 'codeFontFamily' || node.callee.name === 'getCodeFontFamily');
};
export var typographyValueToToken = Object.fromEntries(typographyTokens
// we're filtering here to remove the `font` tokens.
.filter(function (t) {
  return t.attributes.group !== 'typography';
}).map(function (currentToken) {
  // Group tokens by property name (e.g. fontSize, fontFamily, lineHeight)
  // This allows us to look up values specific to a property
  // (so as not to mix tokens with overlapping values e.g. font size and line height both have tokens for 16px)
  var tokenGroup = currentToken.attributes.group;
  return [tokenGroup, Object.fromEntries(typographyTokens.map(function (token) {
    return token.attributes.group === tokenGroup ? [token.value.replaceAll("\"", "'"), token.name] : [];
  }).filter(function (token) {
    return token.length;
  }))];
}));