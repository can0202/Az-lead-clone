import type { Rule } from 'eslint';
/**
 * Currently this is defined here because it's not very general purpose.
 * If we were to move this to `ast-nodes`, half the implementation would be in `Root`,
 * and the other half would be in `Import`.
 *
 * TODO: Refactor and move to `ast-nodes`
 *
 * Note: It does not handle default imports, namespace imports, or aliased imports.
 */
export declare const upsertImportDeclaration: ({ module, specifiers, }: {
    module: string;
    specifiers: string[];
}, context: Rule.RuleContext, fixer: Rule.RuleFixer) => Rule.Fix | undefined;
