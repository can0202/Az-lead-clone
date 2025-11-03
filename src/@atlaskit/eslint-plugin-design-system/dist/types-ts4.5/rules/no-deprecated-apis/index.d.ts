import { TSESLint } from '@typescript-eslint/utils';
import { DeprecatedConfig } from '../utils/types';
export declare const noDeprecatedJSXAttributeMessageId = "noDeprecatedJSXAttributes";
export declare const name = "no-deprecated-apis";
declare const rule: TSESLint.RuleModule<string, [
    {
        deprecatedConfig: DeprecatedConfig;
    }
], TSESLint.RuleListener>;
export default rule;
