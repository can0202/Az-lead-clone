"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.getModuleOfIdentifier = exports.getImportedNodeBySource = void 0;
function _createForOfIteratorHelper(o, allowArrayLike) { var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"]; if (!it) { if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") { if (it) o = it; var i = 0; var F = function F() {}; return { s: F, n: function n() { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }, e: function e(_e) { throw _e; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var normalCompletion = true, didErr = false, err; return { s: function s() { it = it.call(o); }, n: function n() { var step = it.next(); normalCompletion = step.done; return step; }, e: function e(_e2) { didErr = true; err = _e2; }, f: function f() { try { if (!normalCompletion && it.return != null) it.return(); } finally { if (didErr) throw err; } } }; }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
// eslint-disable-next-line import/no-extraneous-dependencies

/**
 * @param {SourceCode} source The eslint source
 * @param {string} path The path specified to find
 * @returns {ImportDeclaration}
 */
var getImportedNodeBySource = exports.getImportedNodeBySource = function getImportedNodeBySource(source, path) {
  return source.ast.body.filter(function (node) {
    return node.type === 'ImportDeclaration';
  }).find(function (node) {
    return node.source.value === path;
  });
};

/**
 * Returns the module name of an identifier, if one exists.
 *
 * getModuleOfIdentifier(source, 'Button'); // "@atlaskit/button"
 */
var getModuleOfIdentifier = exports.getModuleOfIdentifier = function getModuleOfIdentifier(source, identifierName) {
  var _iterator = _createForOfIteratorHelper(source.ast.body),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var node = _step.value;
      if (node.type === 'ImportDeclaration') {
        var _iterator2 = _createForOfIteratorHelper(node.specifiers),
          _step2;
        try {
          for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
            var spec = _step2.value;
            if (spec.type === 'ImportDefaultSpecifier' && spec.local.name === identifierName) {
              return {
                moduleName: node.source.value + '',
                importName: identifierName
              };
            }
            if (spec.type === 'ImportSpecifier' && spec.local.name === identifierName) {
              return {
                moduleName: node.source.value + '',
                importName: spec.imported.name
              };
            }
          }
        } catch (err) {
          _iterator2.e(err);
        } finally {
          _iterator2.f();
        }
      }
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return undefined;
};