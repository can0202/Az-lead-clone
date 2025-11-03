"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.noDeprecatedJSXAttributeMessageId = exports.name = exports.default = void 0;
var _slicedToArray2 = _interopRequireDefault(require("@babel/runtime/helpers/slicedToArray"));
var _utils = require("@typescript-eslint/utils");
var _createRule = require("../utils/create-rule");
var _getDeprecatedConfig = require("../utils/get-deprecated-config");
var _types = require("../utils/types");
var noDeprecatedJSXAttributeMessageId = exports.noDeprecatedJSXAttributeMessageId = 'noDeprecatedJSXAttributes';
var isNodeOfType = function isNodeOfType(node, nodeType) {
  return _utils.ASTUtils.isNodeOfType(nodeType)(node);
};
var isImportDeclaration = function isImportDeclaration(programStatement) {
  return (programStatement === null || programStatement === void 0 ? void 0 : programStatement.type) === 'ImportDeclaration';
};
var findJSXElementName = function findJSXElementName(jsxAttributeNode) {
  if (!jsxAttributeNode.parent || !isNodeOfType(jsxAttributeNode.parent, _utils.AST_NODE_TYPES.JSXOpeningElement)) {
    return;
  }
  var openingElement = jsxAttributeNode.parent;
  if (!isNodeOfType(openingElement.name, _utils.AST_NODE_TYPES.JSXIdentifier)) {
    return;
  }
  return openingElement.name.name;
};
var name = exports.name = 'no-deprecated-apis';
var rule = (0, _createRule.createRule)({
  name: name,
  defaultOptions: [{
    deprecatedConfig: (0, _getDeprecatedConfig.getConfig)('jsxAttributes')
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
  create: function create(context, _ref) {
    var _context$options$;
    var _ref2 = (0, _slicedToArray2.default)(_ref, 1),
      options = _ref2[0];
    // Get rule configuration
    var defaultDeprecatedConfig = options.deprecatedConfig;

    // Get the rule configuration specified otherwise use default config.
    // A bit confusing as it seems that the default options have precedence over the user specified options.
    var deprecatedConfig = ((_context$options$ = context.options[0]) === null || _context$options$ === void 0 ? void 0 : _context$options$.deprecatedConfig) || defaultDeprecatedConfig;
    return {
      // find JSX atribute - find name of attribute - get source and find relevant identifiers.
      JSXAttribute: function JSXAttribute(node) {
        var jsxAttributeIdentifier = node.name;
        if (!isNodeOfType(jsxAttributeIdentifier, _utils.AST_NODE_TYPES.JSXIdentifier)) {
          return;
        }
        var jsxAttributeName = jsxAttributeIdentifier.name;
        if (!(0, _types.isDeprecatedJSXAttributeConfig)(deprecatedConfig) || !deprecatedConfig[jsxAttributeName]) {
          return;
        }
        var jsxElementName = findJSXElementName(node);
        if (!jsxElementName) {
          return;
        }
        var source = context.getSourceCode();

        // find an import for the path of the banned api
        deprecatedConfig[jsxAttributeName].forEach(function (importItem) {
          var _importItem$namedSpec;
          var importNode = source.ast.body.filter(isImportDeclaration).find(function (node) {
            return node.source.value.includes(importItem.moduleSpecifier);
          });
          if (!importNode) {
            return;
          }

          // find an import that matches our JSX element
          var targetNode = importNode.specifiers.find(function (node) {
            return node.local.name === jsxElementName;
          });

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
            node: node,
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
var _default = exports.default = rule;