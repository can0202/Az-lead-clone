type Pattern = 'paragraph-elements' | 'span-elements' | 'strong-elements' | 'emphasis-elements';
export interface RuleConfig {
    patterns: Pattern[];
}
export declare const getConfig: (overrides: Partial<RuleConfig>) => Required<RuleConfig>;
export {};
