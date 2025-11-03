import type { Rule } from 'eslint';
import { SimpleCallExpression } from 'eslint-codemod-utils';
import { RuleConfig } from '../config';
export declare const isValidCssPropertiesToTransform: (node: SimpleCallExpression & Rule.NodeParentExtension, config: RuleConfig) => boolean;
