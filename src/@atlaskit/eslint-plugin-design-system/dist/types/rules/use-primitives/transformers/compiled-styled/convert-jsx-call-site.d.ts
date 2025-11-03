import type { Rule } from 'eslint';
import { JSXElement } from 'eslint-codemod-utils';
/**
 * Transforms a JSXElement from:
 * ```
 *   <div>
 *     // ...
 *   </div>
 * ```
 * to
 * ```
 *   <Box xcss={myStyles}>
 *     // ...
 *   </Box>
 * ```
 */
export declare const convertJsxCallSite: (jsxElement: JSXElement, newStylesVariableName: string, fixer: Rule.RuleFixer) => Rule.Fix[];
