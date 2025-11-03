import type { Rule } from 'eslint';
import type { CallExpression, ObjectExpression } from 'estree';
export declare const getCssMapObject: (node: CallExpression) => ObjectExpression | undefined;
export declare class CssMapObjectChecker {
    private readonly allowedFunctionCalls;
    private readonly cssMapObject;
    private readonly report;
    private readonly references;
    constructor(cssMapObject: ObjectExpression, context: Rule.RuleContext);
    private isNotWhitelistedFunction;
    private checkCssMapObjectValue;
    private checkCssMapObject;
    run(): void;
}
