import type { Rule, Scope } from 'eslint';
import type { CallExpression } from 'estree';
type Callee = CallExpression['callee'];
type Reference = Scope.Reference;
export declare const CSS_IN_JS_IMPORTS: {
    readonly compiled: "@compiled/react";
    readonly emotionReact: "@emotion/react";
    readonly emotionCore: "@emotion/core";
    readonly emotionStyled: "@emotion/styled";
    readonly styledComponents: "styled-components";
    readonly atlaskitCss: "@atlaskit/css";
    readonly atlaskitPrimitives: "@atlaskit/primitives";
};
export type ImportSource = string;
export type SupportedNameChecker = (nodeToCheck: Callee, referencesInScope: Reference[], importSources: ImportSource[]) => boolean;
/**
 * By default all known import sources are checked against.
 */
export declare const DEFAULT_IMPORT_SOURCES: ImportSource[];
/**
 * Given the ESLint rule context, extract and parse the value of the importSources rule option.
 * The importSources option is used to override which libraries an ESLint rule applies to.
 *
 * @param context The rule context.
 * @returns An array of strings representing what CSS-in-JS packages that should be checked, based
 *          on the rule options configuration.
 */
export declare const getImportSources: (context: Rule.RuleContext) => ImportSource[];
export declare const isCss: SupportedNameChecker;
export declare const isCxFunction: SupportedNameChecker;
export declare const isCssMap: SupportedNameChecker;
export declare const isKeyframes: SupportedNameChecker;
export declare const isStyled: SupportedNameChecker;
export {};
