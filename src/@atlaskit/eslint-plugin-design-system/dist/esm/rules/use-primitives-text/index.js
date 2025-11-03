import { createLintRule } from '../utils/create-rule';
import { getConfig } from './config';
import { EmphasisElements, ParagraphElements, SpanElements, StrongElements } from './transformers';
var textDocsUrl = 'https://atlassian.design/components/primitives/text';
var rule = createLintRule({
  meta: {
    name: 'use-primitives-text',
    type: 'suggestion',
    fixable: 'code',
    hasSuggestions: true,
    docs: {
      description: 'Encourage the usage of text components.',
      recommended: false,
      severity: 'warn'
    },
    messages: {
      preferPrimitivesText: "This element can be replaced with a \"Text\" primitive. See ".concat(textDocsUrl, " for additional guidance."),
      preferPrimitivesStackedText: "These paragraphs can be replaced with a \"Text\" and \"Stack\" primitives. See ".concat(textDocsUrl, " for additional guidance.")
    }
  },
  create: function create(context) {
    var config = getConfig(context.options[0]);
    return {
      'JSXElement[openingElement.name.name=span]': function JSXElementOpeningElementNameNameSpan(node) {
        return SpanElements.lint(node, {
          context: context,
          config: config
        });
      },
      'JSXElement[openingElement.name.name=p]': function JSXElementOpeningElementNameNameP(node) {
        return ParagraphElements.lint(node, {
          context: context,
          config: config
        });
      },
      'JSXElement[openingElement.name.name=strong]': function JSXElementOpeningElementNameNameStrong(node) {
        return StrongElements.lint(node, {
          context: context,
          config: config
        });
      },
      'JSXElement[openingElement.name.name=em]': function JSXElementOpeningElementNameNameEm(node) {
        return EmphasisElements.lint(node, {
          context: context,
          config: config
        });
      }
    };
  }
});
export default rule;