import { CallExpression, EslintNode } from 'eslint-codemod-utils';
export declare const isTypographyProperty: (propertyName: string) => boolean;
export declare const isFontSize: (node: EslintNode) => node is CallExpression;
export declare const isFontSizeSmall: (node: EslintNode) => node is CallExpression;
export declare const isFontFamily: (node: EslintNode) => node is CallExpression;
export declare const isCodeFontFamily: (node: EslintNode) => node is CallExpression;
export declare const typographyValueToToken: {
    [k: string]: any;
};
