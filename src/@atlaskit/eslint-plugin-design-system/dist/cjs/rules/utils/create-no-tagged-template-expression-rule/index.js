"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.noTaggedTemplateExpressionRuleSchema = exports.createNoTaggedTemplateExpressionRule = void 0;
var _regenerator = _interopRequireDefault(require("@babel/runtime/regenerator"));
var _isSupportedImport = require("../is-supported-import");
var _generate = require("./generate");
var _getTaggedTemplateExpressionOffset = require("./get-tagged-template-expression-offset");
var _toArguments = require("./to-arguments");
// Original source from Compiled https://github.com/atlassian-labs/compiled/blob/master/packages/eslint-plugin/src/utils/create-no-tagged-template-expression-rule/index.ts
// eslint-disable-next-line import/no-extraneous-dependencies

var noTaggedTemplateExpressionRuleSchema = exports.noTaggedTemplateExpressionRuleSchema = [{
  type: 'object',
  properties: {
    importSources: {
      type: 'array',
      items: {
        type: 'string'
      },
      uniqueItems: true
    }
  }
}];

/**
 * When true, template strings containing multiline comments are completely skipped over.
 *
 * When false, multiline comments are stripped out. Ideally we would preserve them,
 * but it would add a lot of complexity.
 */
var shouldSkipMultilineComments = false;
var createNoTaggedTemplateExpressionRule = exports.createNoTaggedTemplateExpressionRule = function createNoTaggedTemplateExpressionRule(isUsage, messageId) {
  return function (context) {
    var importSources = (0, _isSupportedImport.getImportSources)(context);
    return {
      TaggedTemplateExpression: function TaggedTemplateExpression(node) {
        var _context$getScope = context.getScope(),
          references = _context$getScope.references;
        if (!isUsage(node.tag, references, importSources)) {
          return;
        }
        context.report({
          messageId: messageId,
          node: node,
          fix: /*#__PURE__*/_regenerator.default.mark(function fix(fixer) {
            var quasi, source, args, oldCode, withoutQuasi, newCode;
            return _regenerator.default.wrap(function fix$(_context) {
              while (1) switch (_context.prev = _context.next) {
                case 0:
                  quasi = node.quasi;
                  source = context.getSourceCode(); // TODO Eventually handle comments instead of skipping them
                  // Skip auto-fixing comments
                  if (!(shouldSkipMultilineComments && quasi.quasis.map(function (q) {
                    return q.value.raw;
                  }).join('').match(/\/\*[\s\S]*\*\//g))) {
                    _context.next = 4;
                    break;
                  }
                  return _context.abrupt("return");
                case 4:
                  if (!(!quasi.expressions.length && quasi.quasis.length === 1 && !quasi.quasis[0].value.raw.trim())) {
                    _context.next = 8;
                    break;
                  }
                  _context.next = 7;
                  return fixer.replaceText(quasi, '({})');
                case 7:
                  return _context.abrupt("return");
                case 8:
                  args = (0, _toArguments.toArguments)(source, quasi); // Skip invalid CSS
                  if (!(args.length < 1)) {
                    _context.next = 11;
                    break;
                  }
                  return _context.abrupt("return");
                case 11:
                  oldCode = source.getText(node); // Remove quasi:
                  // styled.div<Props>`
                  //    color: red;
                  // `
                  // becomes
                  // styled.div<Props>
                  withoutQuasi = oldCode.replace(source.getText(quasi), '');
                  newCode = withoutQuasi +
                  // Indent the arguments after the tagged template expression range
                  (0, _generate.generate)(args, (0, _getTaggedTemplateExpressionOffset.getTaggedTemplateExpressionOffset)(node));
                  if (!(oldCode === newCode)) {
                    _context.next = 16;
                    break;
                  }
                  return _context.abrupt("return");
                case 16:
                  _context.next = 18;
                  return fixer.insertTextBefore(node, newCode);
                case 18:
                  _context.next = 20;
                  return fixer.remove(node);
                case 20:
                case "end":
                  return _context.stop();
              }
            }, fix);
          })
        });
      }
    };
  };
};