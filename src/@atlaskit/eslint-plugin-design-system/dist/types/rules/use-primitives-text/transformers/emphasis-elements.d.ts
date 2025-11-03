import type { Rule } from 'eslint';
import { JSXElement } from 'eslint-codemod-utils';
import { RuleConfig } from '../config';
interface MetaData {
    context: Rule.RuleContext;
    config: RuleConfig;
}
type FixFunction = (fixer: Rule.RuleFixer) => Rule.Fix[];
export declare const EmphasisElements: {
    lint(node: Rule.Node, { context, config }: MetaData): void;
    _check(node: JSXElement, { context, config }: MetaData): boolean;
    _fix(node: JSXElement, { context }: {
        context: Rule.RuleContext;
    }): FixFunction;
};
export {};
