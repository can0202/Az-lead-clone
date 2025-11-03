import * as ast from '../../../../ast-nodes';

/**
 * Currently this is defined here because it's not very general purpose.
 * If we were to move this to `ast-nodes`, half the implementation would be in `Root`,
 * and the other half would be in `Import`.
 *
 * TODO: Refactor and move to `ast-nodes`
 *
 * Note: It does not handle default imports, namespace imports, or aliased imports.
 */
export var upsertImportDeclaration = function upsertImportDeclaration(_ref, context, fixer) {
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