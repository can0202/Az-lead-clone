"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _eslintCodemodUtils = require("eslint-codemod-utils");
var _getImportNodeBySource = require("../utils/get-import-node-by-source");
var _constants = require("./constants");
var _utils = require("./utils");
// eslint-disable-next-line import/no-extraneous-dependencies
var _default = exports.default = function _default(source, node) {
  return function (fixer) {
    var fixes = [];
    var importedNode = (0, _utils.getFirstImport)(source);
    var visuallyHiddenNode = (0, _getImportNodeBySource.getImportedNodeBySource)(source, _constants.VISUALLY_HIDDEN_SOURCE);
    if (!importedNode) {
      return [];
    }
    var jsxOpeningElement = (0, _eslintCodemodUtils.closestOfType)(node, 'JSXOpeningElement');
    if (visuallyHiddenNode) {
      fixes.push(fixer.replaceText(jsxOpeningElement, visuallyHiddenNode.specifiers[0].local.name));
    } else {
      fixes.push(fixer.insertTextBefore(importedNode, _constants.VISUALLY_HIDDEN_IMPORT));
      fixes.push(fixer.replaceText(jsxOpeningElement, "<".concat(_constants.IMPORT_NAME, " />")));
    }
    return fixes;
  };
};