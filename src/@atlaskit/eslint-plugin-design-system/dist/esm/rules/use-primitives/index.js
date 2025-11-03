import { createLintRule } from '../utils/create-rule';
import { getConfig } from './config';
import { CompiledStyled, EmotionCSS } from './transformers';
var boxDocsUrl = 'https://atlassian.design/components/primitives/box';
var rule = createLintRule({
  meta: {
    name: 'use-primitives',
    type: 'suggestion',
    fixable: 'code',
    hasSuggestions: true,
    docs: {
      description: 'Encourage the usage of primitives components.',
      recommended: false,
      severity: 'warn'
    },
    messages: {
      preferPrimitivesBox: "This element can be replaced with a \"Box\" primitive. See ".concat(boxDocsUrl, " for additional guidance.")
    }
  },
  create: function create(context) {
    var config = getConfig(context.options[0]);
    return {
      // transforms styled.<html>(...) usages
      CallExpression: function CallExpression(node) {
        CompiledStyled.lint(node, {
          context: context,
          config: config
        });
      },
      // transforms <div css={...}> usages
      JSXElement: function JSXElement(node) {
        EmotionCSS.lint(node, {
          context: context,
          config: config
        });
      }
    };
  }
});
export default rule;