import { createLintRule } from '../utils/create-rule';
import { getConfig } from './config';
import { EmphasisElements, ParagraphElements, SpanElements, StrongElements } from './transformers';
const textDocsUrl = 'https://atlassian.design/components/primitives/text';
const rule = createLintRule({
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
      preferPrimitivesText: `This element can be replaced with a "Text" primitive. See ${textDocsUrl} for additional guidance.`,
      preferPrimitivesStackedText: `These paragraphs can be replaced with a "Text" and "Stack" primitives. See ${textDocsUrl} for additional guidance.`
    }
  },
  create(context) {
    const config = getConfig(context.options[0]);
    return {
      'JSXElement[openingElement.name.name=span]': node => {
        return SpanElements.lint(node, {
          context,
          config
        });
      },
      'JSXElement[openingElement.name.name=p]': node => {
        return ParagraphElements.lint(node, {
          context,
          config
        });
      },
      'JSXElement[openingElement.name.name=strong]': node => {
        return StrongElements.lint(node, {
          context,
          config
        });
      },
      'JSXElement[openingElement.name.name=em]': node => {
        return EmphasisElements.lint(node, {
          context,
          config
        });
      }
    };
  }
});
export default rule;