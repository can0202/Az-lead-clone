/// <reference types="node" />
import type { Rule } from 'eslint';
import { Directive, ImportDeclaration, insertImportDeclaration, ModuleDeclaration, Statement } from 'eslint-codemod-utils';
type ImportData = Parameters<typeof insertImportDeclaration>[1];
export declare const Root: {
    /**
     * Note: This can return multiple ImportDeclarations for cases like:
     * ```
     * import { Stack } from '@atlaskit/primitives'
     * import type { StackProps } from '@atlaskit/primitives'
     * ```
     */
    findImportsByModule(root: (Directive | Statement | ModuleDeclaration)[], name: string): ImportDeclaration[];
    insertImport(root: (Directive | Statement | ModuleDeclaration)[], data: {
        module: string;
        specifiers: ImportData;
    }, fixer: Rule.RuleFixer): Rule.Fix;
};
export {};
