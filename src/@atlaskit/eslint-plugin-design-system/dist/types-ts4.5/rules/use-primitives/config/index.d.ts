type Pattern = 'compiled-css-function' | 'compiled-styled-object' | 'css-template-literal' | 'css-property-with-tokens' | 'css-property-multiple-values' | 'multiple-properties' | 'dimension-properties';
export interface RuleConfig {
    patterns: Pattern[];
}
export declare const getConfig: (overrides: Partial<RuleConfig>) => Required<RuleConfig>;
export {};
