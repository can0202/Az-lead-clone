"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.createRule = exports.createLintRule = void 0;
var _utils = require("@typescript-eslint/utils");
// eslint-disable-next-line import/no-extraneous-dependencies

/**
 * We are moving to our own small abstraction to create a lint rule that we have the power
 * to change and mold to our own needs.
 *
 * @see createLintRule
 *
 * @private
 * @deprecated
 */
var createRule = exports.createRule = _utils.ESLintUtils.RuleCreator(function (name) {
  return getRuleUrl(name);
});
/**
 * Tiny wrapped over the ESLint rule module type that ensures
 * there is a docs link to our ESLint plugin documentation page,
 * as well as improving type support.
 */
var createLintRule = exports.createLintRule = function createLintRule(rule) {
  rule.meta.docs.url = getRuleUrl(rule.meta.name);
  return rule;
};
function getRuleUrl(ruleName) {
  var name = ruleName.replace('/', '-'); // If it's a nested rule, ensure the url is clean and matches codegen/gatsby
  return "https://atlassian.design/components/eslint-plugin-design-system/".concat(name, "/usage");
}