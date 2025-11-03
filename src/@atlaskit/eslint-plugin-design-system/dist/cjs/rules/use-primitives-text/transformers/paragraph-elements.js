"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
var _typeof = require("@babel/runtime/helpers/typeof");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ParagraphElements = void 0;
var _toConsumableArray2 = _interopRequireDefault(require("@babel/runtime/helpers/toConsumableArray"));
var _eslintCodemodUtils = require("eslint-codemod-utils");
var ast = _interopRequireWildcard(require("../../../ast-nodes"));
var _upsertImportDeclaration = require("../../use-primitives/transformers/emotion-css/upsert-import-declaration");
var _common = require("./common");
function _getRequireWildcardCache(nodeInterop) { if (typeof WeakMap !== "function") return null; var cacheBabelInterop = new WeakMap(); var cacheNodeInterop = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(nodeInterop) { return nodeInterop ? cacheNodeInterop : cacheBabelInterop; })(nodeInterop); }
function _interopRequireWildcard(obj, nodeInterop) { if (!nodeInterop && obj && obj.__esModule) { return obj; } if (obj === null || _typeof(obj) !== "object" && typeof obj !== "function") { return { default: obj }; } var cache = _getRequireWildcardCache(nodeInterop); if (cache && cache.has(obj)) { return cache.get(obj); } var newObj = {}; var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var key in obj) { if (key !== "default" && Object.prototype.hasOwnProperty.call(obj, key)) { var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null; if (desc && (desc.get || desc.set)) { Object.defineProperty(newObj, key, desc); } else { newObj[key] = obj[key]; } } } newObj.default = obj; if (cache) { cache.set(obj, newObj); } return newObj; }
/* eslint-disable @repo/internal/react/require-jsdoc */

var ParagraphElements = exports.ParagraphElements = {
  lint: function lint(node, _ref) {
    var context = _ref.context,
      config = _ref.config;
    if (!(0, _eslintCodemodUtils.isNodeOfType)(node, 'JSXElement')) {
      return;
    }

    // Check whether all criteria needed to make a transformation are met
    var _ParagraphElements$_c = ParagraphElements._check(node, {
        context: context,
        config: config
      }),
      success = _ParagraphElements$_c.success,
      refs = _ParagraphElements$_c.refs;
    if (!success) {
      return;
    }
    if (refs.siblings.length > 1) {
      var _refs$siblings$0$loc, _refs$siblings$loc;
      /**
       * Highlighting from first opening element to last closing element
       * to indicate fix will change all p elements and wrap them in a Stack,
       * falls back to first opening element.
       */
      var startLoc = (_refs$siblings$0$loc = refs.siblings[0].loc) === null || _refs$siblings$0$loc === void 0 ? void 0 : _refs$siblings$0$loc.start;
      var endLoc = (_refs$siblings$loc = refs.siblings[refs.siblings.length - 1].loc) === null || _refs$siblings$loc === void 0 ? void 0 : _refs$siblings$loc.end;
      context.report({
        loc: startLoc && endLoc && {
          start: startLoc,
          end: endLoc
        },
        node: node.openingElement,
        messageId: 'preferPrimitivesStackedText',
        suggest: [{
          desc: 'Convert to Text and Stack',
          fix: ParagraphElements._fixMultiple(node, {
            context: context,
            refs: refs
          })
        }]
      });
    } else {
      context.report({
        node: node,
        messageId: 'preferPrimitivesText',
        suggest: [{
          desc: 'Convert to Text',
          fix: ParagraphElements._fixSingle(node, {
            context: context
          })
        }]
      });
    }
  },
  _check: function _check(node, _ref2) {
    var context = _ref2.context,
      config = _ref2.config;
    if (!config.patterns.includes('paragraph-elements')) {
      return {
        success: false,
        refs: {
          siblings: []
        }
      };
    }
    var elementName = ast.JSXElement.getName(node);
    if (elementName !== 'p') {
      return {
        success: false,
        refs: {
          siblings: []
        }
      };
    }

    // All siblings have to be paragraph elements with no unallowed props
    if (!(0, _eslintCodemodUtils.isNodeOfType)(node.parent, 'JSXElement')) {
      return {
        success: false,
        refs: {
          siblings: []
        }
      };
    }
    var siblings = ast.JSXElement.getChildren(node.parent);
    if (siblings.length > 1) {
      var _siblings$0$range, _node$range, _siblings$0$range2, _node$range2;
      // Only report for the first p element by comparing node location
      if (((_siblings$0$range = siblings[0].range) === null || _siblings$0$range === void 0 ? void 0 : _siblings$0$range[0]) !== ((_node$range = node.range) === null || _node$range === void 0 ? void 0 : _node$range[0]) || ((_siblings$0$range2 = siblings[0].range) === null || _siblings$0$range2 === void 0 ? void 0 : _siblings$0$range2[1]) !== ((_node$range2 = node.range) === null || _node$range2 === void 0 ? void 0 : _node$range2[1])) {
        return {
          success: false,
          refs: {
            siblings: siblings
          }
        };
      }
      // Only report when every sibling is a p element
      var siblingsMatch = siblings.every(function (child) {
        if (!(0, _eslintCodemodUtils.isNodeOfType)(child, 'JSXElement')) {
          return false;
        }
        if (ast.JSXElement.getName(child) !== 'p') {
          return false;
        }
        return ast.JSXElement.hasAllowedAttrsOnly(child, _common.allowedAttrs);
      });
      if (!siblingsMatch) {
        return {
          success: false,
          refs: {
            siblings: siblings
          }
        };
      }
    }
    var importDeclaration = ast.Root.findImportsByModule(context.getSourceCode().ast.body, '@atlaskit/primitives');

    // If there is more than one `@atlaskit/primitives` import, then it becomes difficult to determine which import to transform
    if (importDeclaration.length > 1) {
      return {
        success: false,
        refs: {
          siblings: siblings
        }
      };
    }
    return {
      success: true,
      refs: {
        siblings: siblings
      }
    };
  },
  _fixSingle: function _fixSingle(node, _ref3) {
    var context = _ref3.context;
    return function (fixer) {
      var importFix = (0, _upsertImportDeclaration.upsertImportDeclaration)({
        module: '@atlaskit/primitives',
        specifiers: ['Text']
      }, context, fixer);
      var elementNameFixes = ast.JSXElement.updateName(node, 'Text', fixer);
      var testAttributeFix = (0, _common.updateTestIdAttributeFix)(node, fixer);
      return [importFix].concat((0, _toConsumableArray2.default)(elementNameFixes), [testAttributeFix]).filter(function (fix) {
        return Boolean(fix);
      }); // Some of the transformers can return arrays with undefined, so filter them out
    };
  },
  _fixMultiple: function _fixMultiple(node, _ref4) {
    var context = _ref4.context,
      refs = _ref4.refs;
    return function (fixer) {
      if (!(0, _eslintCodemodUtils.isNodeOfType)(node.parent, 'JSXElement') || !node.parent.closingElement) {
        return [];
      }
      var importFix = (0, _upsertImportDeclaration.upsertImportDeclaration)({
        module: '@atlaskit/primitives',
        specifiers: ['Text', 'Stack']
      }, context, fixer);

      // Update all siblings elements and their attributes
      var siblingFixes = refs.siblings.map(function (sibling) {
        if ((0, _eslintCodemodUtils.isNodeOfType)(sibling, 'JSXElement')) {
          var elementNameFixes = ast.JSXElement.updateName(sibling, 'Text', fixer);
          var testAttributeFix = (0, _common.updateTestIdAttributeFix)(sibling, fixer);
          return [].concat((0, _toConsumableArray2.default)(elementNameFixes), [testAttributeFix]);
        }
        return undefined;
      }).flat();

      // Wrap in <Stack /> when more than 1 sibling
      var wrapperOpenElementFix = fixer.insertTextAfter(node.parent.openingElement, "<Stack space='space.150'>");
      var wrapperCloseElementFix = fixer.insertTextBefore(node.parent.closingElement, '</Stack>');
      return [importFix].concat((0, _toConsumableArray2.default)(siblingFixes), [wrapperOpenElementFix, wrapperCloseElementFix]).filter(function (fix) {
        return Boolean(fix);
      }); // Some of the transformers can return arrays with undefined, so filter them out
    };
  }
};