"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.isStyled = exports.isKeyframes = exports.isCxFunction = exports.isCssMap = exports.isCss = exports.getImportSources = exports.DEFAULT_IMPORT_SOURCES = exports.CSS_IN_JS_IMPORTS = void 0;
// eslint-disable-next-line import/no-extraneous-dependencies

var CSS_IN_JS_IMPORTS = exports.CSS_IN_JS_IMPORTS = {
  compiled: '@compiled/react',
  emotionReact: '@emotion/react',
  emotionCore: '@emotion/core',
  emotionStyled: '@emotion/styled',
  styledComponents: 'styled-components',
  atlaskitCss: '@atlaskit/css',
  atlaskitPrimitives: '@atlaskit/primitives'
};

// A CSS-in-JS library an import of a valid css, cx, cssMap, etc.
// function might originate from, e.g. @compiled/react, @emotion/core.

/**
 * By default all known import sources are checked against.
 */
var DEFAULT_IMPORT_SOURCES = exports.DEFAULT_IMPORT_SOURCES = Object.values(CSS_IN_JS_IMPORTS);

/**
 * Given the ESLint rule context, extract and parse the value of the importSources rule option.
 * The importSources option is used to override which libraries an ESLint rule applies to.
 *
 * @param context The rule context.
 * @returns An array of strings representing what CSS-in-JS packages that should be checked, based
 *          on the rule options configuration.
 */
var getImportSources = exports.getImportSources = function getImportSources(context) {
  var options = context.options;
  if (!options.length) {
    return DEFAULT_IMPORT_SOURCES;
  }
  if (options[0].importSources && Array.isArray(options[0].importSources)) {
    return options[0].importSources;
  }
  return DEFAULT_IMPORT_SOURCES;
};
var isSupportedImportWrapper = function isSupportedImportWrapper(functionName) {
  var checkDefinitionHasImport = function checkDefinitionHasImport(def, importSources) {
    if (def.type !== 'ImportBinding') {
      return false;
    }
    if (!def.parent || !importSources.includes(def.parent.source.value)) {
      return false;
    }
    return (
      // import { functionName } from 'import-source';
      def.node.type === 'ImportSpecifier' && def.node.imported.name === functionName ||
      // import functionName from 'import-source';
      def.node.type === 'ImportDefaultSpecifier' && def.node.local.name === functionName
    );
  };

  /**
   * Checks whether:
   *
   * 1. A function name `nodeToCheck` matches the name of the function we
   *    want to check for (e.g. `cx`, `css`, `cssMap`, or `keyframes`), and
   * 2. Whether `nodeToCheck` originates from one of the libraries listed
   *     in `importSources`.
   *
   * @param nodeToCheck The function callee we are checking (e.g. The `css` in `css()`).
   * @param referencesInScope List of references that are in scope. We'll use this
   *                          to check where the function callee is imported from.
   * @param importSources List of libraries that we want to ensure `nodeToCheck`
   *                      comes from.
   *
   * @returns Whether the above conditions are true.
   */
  var isSupportedImport = function isSupportedImport(nodeToCheck, referencesInScope, importSources) {
    return nodeToCheck.type === 'Identifier' && referencesInScope.some(function (reference) {
      var _reference$resolved;
      return reference.identifier === nodeToCheck && ((_reference$resolved = reference.resolved) === null || _reference$resolved === void 0 ? void 0 : _reference$resolved.defs.some(function (def) {
        return checkDefinitionHasImport(def, importSources);
      }));
    });
  };
  return isSupportedImport;
};

// Unused functions have been commented out until we implement corresponding
// eslint rules which use them
//
var isCss = exports.isCss = isSupportedImportWrapper('css');
var isCxFunction = exports.isCxFunction = isSupportedImportWrapper('cx');
var isCssMap = exports.isCssMap = isSupportedImportWrapper('cssMap');
var isKeyframes = exports.isKeyframes = isSupportedImportWrapper('keyframes');
var isStyled = exports.isStyled = isSupportedImportWrapper('styled');