// eslint-disable-next-line import/no-extraneous-dependencies

import { isNodeOfType } from 'eslint-codemod-utils';
import { createLintRule } from '../utils/create-rule';
import { shouldSuggest, validPrimitiveElements } from './utils';
var primitiveDocsUrl = 'https://go.atlassian.com/dst-prefer-primitives';
var rule = createLintRule({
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
        if (!isNodeOfType(node, 'JSXOpeningElement')) {
          return;
        }
        if (!isNodeOfType(node.name, 'JSXIdentifier')) {
          return;
        }
        var suggest = shouldSuggest(node === null || node === void 0 ? void 0 : node.parent);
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
        if (!isNodeOfType(node, 'MemberExpression')) {
          return;
        }

        // styled.div``
        if (isNodeOfType(node.property, 'Identifier')) {
          if (validPrimitiveElements.has(node.property.name)) {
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
        if (!isNodeOfType(node, 'CallExpression')) {
          return;
        }

        // styled('div')`` - We only care about 'div'/'span', ignore extending other components
        if (isNodeOfType(node.arguments[0], 'Literal')) {
          var argValue = node.arguments[0].raw;
          if (typeof argValue === 'string') {
            var suggest = validPrimitiveElements.has(argValue.replaceAll("'", '') // argValue will have '' around the element name, strip it out for this test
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
export default rule;