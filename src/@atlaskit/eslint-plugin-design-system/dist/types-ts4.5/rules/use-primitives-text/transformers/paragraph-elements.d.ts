import type { Rule } from 'eslint';
import { JSXElement } from 'eslint-codemod-utils';
import { RuleConfig } from '../config';
type MetaData = {
    context: Rule.RuleContext;
    config: RuleConfig;
};
type CheckResult = {
    success: boolean;
    refs: {
        siblings: JSXElement['children'];
    };
};
type FixFunction = (fixer: Rule.RuleFixer) => Rule.Fix[];
export declare const ParagraphElements: {
    lint(node: Rule.Node, { context, config }: MetaData): void;
    _check(node: JSXElement & {
        parent: Rule.Node;
    }, { context, config }: MetaData): CheckResult;
    _fixSingle(node: JSXElement & {
        parent: Rule.Node;
    }, { context }: {
        context: Rule.RuleContext;
    }): FixFunction;
    _fixMultiple(node: JSXElement & {
        parent: Rule.Node;
    }, { context, refs }: {
        context: Rule.RuleContext;
        refs: CheckResult['refs'];
    }): FixFunction;
};
export {};
