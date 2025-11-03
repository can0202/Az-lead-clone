"use strict";

var _typeof = require("@babel/runtime/helpers/typeof");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.upsertImportDeclaration = void 0;
var ast = _interopRequireWildcard(require("../../../../ast-nodes"));
function _getRequireWildcardCache(nodeInterop) { if (typeof WeakMap !== "function") return null; var cacheBabelInterop = new WeakMap(); var cacheNodeInterop = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(nodeInterop) { return nodeInterop ? cacheNodeInterop : cacheBabelInterop; })(nodeInterop); }
function _interopRequireWildcard(obj, nodeInterop) { if (!nodeInterop && obj && obj.__esModule) { return obj; } if (obj === null || _typeof(obj) !== "object" && typeof obj !== "function") { return { default: obj }; } var cache = _getRequireWildcardCache(nodeInterop); if (cache && cache.has(obj)) { return cache.get(obj); } var newObj = {}; var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var key in obj) { if (key !== "default" && Object.prototype.hasOwnProperty.call(obj, key)) { var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null; if (desc && (desc.get || desc.set)) { Object.defineProperty(newObj, key, desc); } else { newObj[key] = obj[key]; } } } newObj.default = obj; if (cache) { cache.set(obj, newObj); } return newObj; }
/**
 * Currently this is defined here because it's not very general purpose.
 * If we were to move this to `ast-nodes`, half the implementation would be in `Root`,
 * and the other half would be in `Import`.
 *
 * TODO: Refactor and move to `ast-nodes`
 *
 * Note: It does not handle default imports, namespace imports, or aliased imports.
 */
var upsertImportDeclaration = exports.upsertImportDeclaration = function upsertImportDeclaration(_ref, context, fixer) {
  var module = _ref.module,
    specifiers = _ref.specifiers;
  // Find any imports that match the packageName
  var root = context.getSourceCode().ast.body;
  var importDeclarations = ast.Root.findImportsByModule(root, module);

  // The import doesn't exist yet, we can just insert a whole new one
  if (importDeclarations.length === 0) {
    return ast.Root.insertImport(root, {
      module: module,
      specifiers: specifiers
    }, fixer);
  }

  // The import exists so, modify the existing one
  return ast.Import.insertNamedSpecifiers(importDeclarations[0], specifiers, fixer);
};