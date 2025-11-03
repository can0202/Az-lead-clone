/* eslint-disable @repo/internal/react/require-jsdoc */

import { hasImportDeclaration, insertImportDeclaration, isNodeOfType } from 'eslint-codemod-utils';
// Little bit unreadable, but better than duplicating the type

export const Root = {
  /**
   * Note: This can return multiple ImportDeclarations for cases like:
   * ```
   * import { Stack } from '@atlaskit/primitives'
   * import type { StackProps } from '@atlaskit/primitives'
   * ```
   */
  findImportsByModule(root, name) {
    return root.filter(node => {
      if (!isNodeOfType(node, 'ImportDeclaration')) {
        return false;
      }
      if (!hasImportDeclaration(node, name)) {
        return false;
      }
      return true;
    });
  },
  insertImport(root, data, fixer) {
    return fixer.insertTextBefore(root[0], `${insertImportDeclaration(data.module, data.specifiers)};\n`);
  }
};