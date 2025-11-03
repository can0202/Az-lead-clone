"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.isStyled = void 0;
var _isSupportedImport = require("../utils/is-supported-import");
// eslint-disable-next-line import/no-extraneous-dependencies

var functionName = 'styled';
var checkDefinitionHasImport = function checkDefinitionHasImport(def, importSources) {
  if (def.type !== 'ImportBinding') {
    return false;
  }
  if (!def.parent || !importSources.includes(def.parent.source.value)) {
    return false;
  }

  // `@compiled/react` only exposes styled as a named export
  if (importSources.includes(_isSupportedImport.CSS_IN_JS_IMPORTS.compiled) && def.parent.source.value === _isSupportedImport.CSS_IN_JS_IMPORTS.compiled) {
    return def.node.type === 'ImportSpecifier' && def.node.imported.name === functionName;
  }

  // `@emotion/styled` only exposes styled as a default export
  if (importSources.includes(_isSupportedImport.CSS_IN_JS_IMPORTS.emotionStyled) && def.parent.source.value === _isSupportedImport.CSS_IN_JS_IMPORTS.emotionStyled) {
    return def.node.type === 'ImportDefaultSpecifier';
  }

  // `styled-components` only exposes styled as a default export
  if (importSources.includes(_isSupportedImport.CSS_IN_JS_IMPORTS.styledComponents) && def.parent.source.value === _isSupportedImport.CSS_IN_JS_IMPORTS.styledComponents) {
    return def.node.type === 'ImportDefaultSpecifier';
  }
  return false;
};
var isStyled = exports.isStyled = function isStyled(nodeToCheck, referencesInScope, importSources) {
  var nodeIdentifier = null;

  // Handles styled.div`` case
  if (nodeToCheck.type === 'MemberExpression' && nodeToCheck.object.type === 'Identifier') {
    nodeIdentifier = nodeToCheck.object;
  }

  // Handles styled(Base)`` case
  if (nodeToCheck.type === 'CallExpression' && nodeToCheck.callee.type === 'Identifier') {
    nodeIdentifier = nodeToCheck.callee;
  }
  return referencesInScope.some(function (reference) {
    var _reference$resolved;
    return reference.identifier === nodeIdentifier && ((_reference$resolved = reference.resolved) === null || _reference$resolved === void 0 ? void 0 : _reference$resolved.defs.some(function (def) {
      return checkDefinitionHasImport(def, importSources);
    }));
  });
};