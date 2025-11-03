import type { Rule } from 'eslint';
import { JSXElement } from 'eslint-codemod-utils';
export declare function updateTestIdAttributeFix(node: JSXElement, fixer: Rule.RuleFixer): Rule.Fix | undefined;
export declare const allowedAttrs: string[];
export declare function hasTextChildrenOnly(node: JSXElement): boolean;
