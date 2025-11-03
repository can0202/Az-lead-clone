import type { Scope } from 'eslint';
import type { CallExpression } from 'estree';
import { ImportSource } from '../utils/is-supported-import';
type Callee = CallExpression['callee'];
type Reference = Scope.Reference;
export declare const isStyled: (nodeToCheck: Callee, referencesInScope: Reference[], importSources: ImportSource[]) => boolean;
export {};
