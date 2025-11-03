import { AST_NODE_TYPES, ASTUtils } from '@typescript-eslint/utils';
import { createRule } from '../utils/create-rule';
import { getConfig } from '../utils/get-deprecated-config';
import { isDeprecatedJSXAttributeConfig } from '../utils/types';
export const noDeprecatedJSXAttributeMessageId = 'noDeprecatedJSXAttributes';
const isNodeOfType = (node, nodeType) => ASTUtils.isNodeOfType(nodeType)(node);
const isImportDeclaration = programStatement => {
  return (programStatement === null || programStatement === void 0 ? void 0 : programStatement.type) === 'ImportDeclaration';
};
const findJSXElementName = jsxAttributeNode => {
  if (!jsxAttributeNode.parent || !isNodeOfType(jsxAttributeNode.parent, AST_NODE_TYPES.JSXOpeningElement)) {
    return;
  }
  const openingElement = jsxAttributeNode.parent;
  if (!isNodeOfType(openingElement.name, AST_NODE_TYPES.JSXIdentifier)) {
    return;
  }
  return openingElement.name.name;
};
export const name = 'no-deprecated-apis';
const rule = createRule({
  name,
  defaultOptions: [{
    deprecatedConfig: getConfig('jsxAttributes')
  }],
  meta: {
    type: 'suggestion',
    docs: {
      description: 'Disallow using deprecated APIs.',
      recommended: 'error'
    },
    messages: {
      noDeprecatedJSXAttributes: 'The JSX attribute {{propName}} has been deprecated.'
    },
    schema: [{
      type: 'object',
      properties: {
        deprecatedConfig: {
          type: 'object',
          properties: {
            '.+': {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  moduleSpecifier: {
                    type: 'string'
                  },
                  namedSpecifiers: {
                    type: 'array',
                    items: {
                      type: 'string'
                    }
                  },
                  actionableVersion: {
                    type: 'string'
                  }
                },
                required: ['moduleSpecifier'],
                additionalProperites: false
              }
            }
          }
        }
      }
    }]
  },
  create(context, [options]) {
    var _context$options$;
    // Get rule configuration
    const {
      deprecatedConfig: defaultDeprecatedConfig
    } = options;

    // Get the rule configuration specified otherwise use default config.
    // A bit confusing as it seems that the default options have precedence over the user specified options.
    const deprecatedConfig = ((_context$options$ = context.options[0]) === null || _context$options$ === void 0 ? void 0 : _context$options$.deprecatedConfig) || defaultDeprecatedConfig;
    return {
      // find JSX atribute - find name of attribute - get source and find relevant identifiers.
      JSXAttribute(node) {
        const jsxAttributeIdentifier = node.name;
        if (!isNodeOfType(jsxAttributeIdentifier, AST_NODE_TYPES.JSXIdentifier)) {
          return;
        }
        const jsxAttributeName = jsxAttributeIdentifier.name;
        if (!isDeprecatedJSXAttributeConfig(deprecatedConfig) || !deprecatedConfig[jsxAttributeName]) {
          return;
        }
        const jsxElementName = findJSXElementName(node);
        if (!jsxElementName) {
          return;
        }
        const source = context.getSourceCode();

        // find an import for the path of the banned api
        deprecatedConfig[jsxAttributeName].forEach(importItem => {
          var _importItem$namedSpec;
          const importNode = source.ast.body.filter(isImportDeclaration).find(node => node.source.value.includes(importItem.moduleSpecifier));
          if (!importNode) {
            return;
          }

          // find an import that matches our JSX element
          const targetNode = importNode.specifiers.find(node => node.local.name === jsxElementName);

          // check if the import exists
          if (!targetNode) {
            return;
          }

          // if the import has named specifiers, check if the JSX element is one of them
          if (importItem !== null && importItem !== void 0 && (_importItem$namedSpec = importItem.namedSpecifiers) !== null && _importItem$namedSpec !== void 0 && _importItem$namedSpec.length && !importItem.namedSpecifiers.includes(targetNode.local.name)) {
            return;
          }

          // if we're here, there is a valid lint error.
          context.report({
            node,
            messageId: 'noDeprecatedJSXAttributes',
            data: {
              propName: jsxAttributeName
            }
          });
        });
      }
    };
  }
});
export default rule;