"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _eslintCodemodUtils = require("eslint-codemod-utils");
var _createRule = require("../utils/create-rule");
var _utils = require("./utils");
// eslint-disable-next-line import/no-extraneous-dependencies

var primitiveDocsUrl = 'https://go.atlassian.com/dst-prefer-primitives';
var rule = (0, _createRule.createLintRule)({
  meta: {
    name: 'prefer-primitives',
    type: 'suggestion',
    hasSuggestions: false,
    docs: {
      description: 'Increase awareness of primitive components via code hints. Strictly used for education purposes and discoverability. To enforce usage please refer to the `use-primitives` rule.',
      recommended: false,
      severity: 'warn'
    },
    messages: {
      preferPrimitives: "This \"{{element}}\" may be able to be replaced with a primitive component. See ".concat(primitiveDocsUrl, " for guidance.")
    }
  },
  create: function create(context) {
    return {
      // Look for HTML elements - <div>, <span>
      // Look for styled calls/templates - styled.div(...), styled.span`...`
      JSXOpeningElement: function JSXOpeningElement(node) {
        if (!(0, _eslintCodemodUtils.isNodeOfType)(node, 'JSXOpeningElement')) {
          return;
        }
        if (!(0, _eslintCodemodUtils.isNodeOfType)(node.name, 'JSXIdentifier')) {
          return;
        }
        var suggest = (0, _utils.shouldSuggest)(node === null || node === void 0 ? void 0 : node.parent);
        if (suggest) {
          context.report({
            node: node,
            messageId: 'preferPrimitives',
            data: {
              element: node.name.name
            }
          });
        }
      },
      // styled.x`` | styled2.x`` | styled.div()
      'MemberExpression[object.name="styled"],MemberExpression[object.name="styled2"]': function MemberExpressionObjectNameStyledMemberExpressionObjectNameStyled2(node) {
        if (!(0, _eslintCodemodUtils.isNodeOfType)(node, 'MemberExpression')) {
          return;
        }

        // styled.div``
        if ((0, _eslintCodemodUtils.isNodeOfType)(node.property, 'Identifier')) {
          if (_utils.validPrimitiveElements.has(node.property.name)) {
            var styledIdentifier = node.object.name;
            var elementName = node.property.name;

            // Including the `styled.` portion in the message to help makers understand it's not just the `div` element that should be replaced
            var reportName = "".concat(styledIdentifier, ".").concat(elementName); // styled.div

            context.report({
              node: node,
              messageId: 'preferPrimitives',
              data: {
                element: reportName
              }
            });
          }
        }
      },
      // styled(X)``
      'CallExpression[callee.name="styled"]': function CallExpressionCalleeNameStyled(node) {
        if (!(0, _eslintCodemodUtils.isNodeOfType)(node, 'CallExpression')) {
          return;
        }

        // styled('div')`` - We only care about 'div'/'span', ignore extending other components
        if ((0, _eslintCodemodUtils.isNodeOfType)(node.arguments[0], 'Literal')) {
          var argValue = node.arguments[0].raw;
          if (typeof argValue === 'string') {
            var suggest = _utils.validPrimitiveElements.has(argValue.replaceAll("'", '') // argValue will have '' around the element name, strip it out for this test
            );

            if (suggest) {
              var styledIdentifier = node.callee.name;
              var elementName = argValue;

              // Including the `styled()` portion in the message to help makers understand it's not just the `div` element that should be replaced
              var reportName = "".concat(styledIdentifier, "(").concat(elementName, ")"); // styled('div')

              context.report({
                node: node,
                messageId: 'preferPrimitives',
                data: {
                  element: reportName
                }
              });
            }
          }
        }
      }
    };
  }
});
var _default = exports.default = rule;