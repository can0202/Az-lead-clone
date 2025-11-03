import type { Rule, Scope } from 'eslint';
import { JSXOpeningElement } from 'eslint-codemod-utils';
/**
 * Given a component name finds its JSX usages and performs some
 * additional validations to ensure transformation can be done correctly
 */
export declare const findValidJsxUsageToTransform: (componentName: string, scope: Scope.Scope) => (JSXOpeningElement & Rule.NodeParentExtension) | undefined;
