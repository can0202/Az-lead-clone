"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.findValidJsxUsageToTransform = void 0;
var _eslintCodemodUtils = require("eslint-codemod-utils");
/**
 * Given a component name finds its JSX usages and performs some
 * additional validations to ensure transformation can be done correctly
 */
var findValidJsxUsageToTransform = exports.findValidJsxUsageToTransform = function findValidJsxUsageToTransform(componentName, scope) {
  var variableDeclaration = scope.variables.find(function (v) {
    return v.name === componentName;
  });
  if (!variableDeclaration) {
    return;
  }

  // length here should be exactly 2 to indicate only two references:
  // one being the variable declaration itself
  // second being the JSX call site
  // we might consider handling multiple local JSX call sites in the future
  // but "this is good enough for now"™️
  if (variableDeclaration.references.length !== 2) {
    return;
  }
  var jsxUsage = variableDeclaration.references[1].identifier;
  if (!(0, _eslintCodemodUtils.isNodeOfType)(jsxUsage, 'JSXIdentifier')) {
    return;
  }
  var jsxOpeningElement = jsxUsage.parent;
  // we could relatively easily support some safe attributes like
  // "id" or "testId" but support will be expanded as we go
  if (!(0, _eslintCodemodUtils.isNodeOfType)(jsxOpeningElement, 'JSXOpeningElement') || jsxOpeningElement.attributes.length > 0) {
    return;
  }
  return jsxOpeningElement;
};