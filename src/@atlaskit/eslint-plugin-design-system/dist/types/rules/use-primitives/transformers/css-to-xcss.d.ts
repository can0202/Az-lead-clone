import type { Rule } from 'eslint';
import { JSXElement, ObjectExpression } from 'eslint-codemod-utils';
export declare const cssToXcssTransformer: (node: JSXElement, context: Rule.RuleContext, fixer: Rule.RuleFixer) => (Rule.Fix | undefined)[];
export declare const styledObjectToXcssTokens: (styles: ObjectExpression & Partial<Rule.NodeParentExtension>, fixer: Rule.RuleFixer) => (Rule.Fix | undefined)[];
export declare const spaceTokenMap: {
    [key: string]: string;
};
export declare const dimensionsMap: {
    [key: string]: string;
};
export declare const supportedDimensionAttributesMap: {
    [key: string]: typeof spaceTokenMap;
};
export declare const supportedStylesMap: {
    [key: string]: typeof spaceTokenMap;
};
