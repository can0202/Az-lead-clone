"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Root = void 0;
var _eslintCodemodUtils = require("eslint-codemod-utils");
/* eslint-disable @repo/internal/react/require-jsdoc */

// Little bit unreadable, but better than duplicating the type

var Root = exports.Root = {
  /**
   * Note: This can return multiple ImportDeclarations for cases like:
   * ```
   * import { Stack } from '@atlaskit/primitives'
   * import type { StackProps } from '@atlaskit/primitives'
   * ```
   */
  findImportsByModule: function findImportsByModule(root, name) {
    return root.filter(function (node) {
      if (!(0, _eslintCodemodUtils.isNodeOfType)(node, 'ImportDeclaration')) {
        return false;
      }
      if (!(0, _eslintCodemodUtils.hasImportDeclaration)(node, name)) {
        return false;
      }
      return true;
    });
  },
  insertImport: function insertImport(root, data, fixer) {
    return fixer.insertTextBefore(root[0], "".concat((0, _eslintCodemodUtils.insertImportDeclaration)(data.module, data.specifiers), ";\n"));
  }
};