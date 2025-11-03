/* eslint-disable @repo/internal/react/require-jsdoc */

import { isNodeOfType } from 'eslint-codemod-utils';
import * as ast from '../../../ast-nodes';
import { upsertImportDeclaration } from '../../use-primitives/transformers/emotion-css/upsert-import-declaration';
import { allowedAttrs, hasTextChildrenOnly, updateTestIdAttributeFix } from './common';
export const SpanElements = {
  lint(node, {
    context,
    config
  }) {
    if (!isNodeOfType(node, 'JSXElement')) {
      return;
    }

    // Check whether all criteria needed to make a transformation are met
    if (!SpanElements._check(node, {
      context,
      config
    })) {
      return;
    }
    context.report({
      node: node.openingElement,
      messageId: 'preferPrimitivesText',
      suggest: [{
        desc: `Convert to Text`,
        fix: SpanElements._fix(node, {
          context
        })
      }]
    });
  },
  _check(node, {
    context,
    config
  }) {
    if (!config.patterns.includes('span-elements')) {
      return false;
    }
    const elementName = ast.JSXElement.getName(node);
    if (elementName !== 'span') {
      return false;
    }

    // Element has no unallowed props
    if (!ast.JSXElement.hasAllowedAttrsOnly(node, allowedAttrs)) {
      return false;
    }

    // Only allow elements with strings as children
    if (!hasTextChildrenOnly(node)) {
      return false;
    }
    const importDeclaration = ast.Root.findImportsByModule(context.getSourceCode().ast.body, '@atlaskit/primitives');

    // If there is more than one `@atlaskit/primitives` import, then it becomes difficult to determine which import to transform
    if (importDeclaration.length > 1) {
      return false;
    }
    return true;
  },
  _fix(node, {
    context
  }) {
    return fixer => {
      const importFix = upsertImportDeclaration({
        module: '@atlaskit/primitives',
        specifiers: ['Text']
      }, context, fixer);
      const elementNameFixes = ast.JSXElement.updateName(node, 'Text', fixer);
      const variantAttributeFix = ast.JSXElement.addAttribute(node, 'variant', 'ui', fixer);
      const testAttributeFix = updateTestIdAttributeFix(node, fixer);
      return [importFix, ...elementNameFixes, variantAttributeFix, testAttributeFix].filter(fix => Boolean(fix)); // Some of the transformers can return arrays with undefined, so filter them out
    };
  }
};