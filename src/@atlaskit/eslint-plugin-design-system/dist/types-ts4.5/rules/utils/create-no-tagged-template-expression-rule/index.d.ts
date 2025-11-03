import type { JSONSchema4 } from '@typescript-eslint/utils/dist/json-schema';
import type { Rule } from 'eslint';
import { SupportedNameChecker } from '../is-supported-import';
type RuleModule = Rule.RuleModule;
export declare const noTaggedTemplateExpressionRuleSchema: JSONSchema4;
export declare const createNoTaggedTemplateExpressionRule: (isUsage: SupportedNameChecker, messageId: string) => RuleModule['create'];
export {};
