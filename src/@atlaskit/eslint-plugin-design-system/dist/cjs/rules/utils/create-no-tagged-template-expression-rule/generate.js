"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.generate = void 0;
var _slicedToArray2 = _interopRequireDefault(require("@babel/runtime/helpers/slicedToArray"));
function _createForOfIteratorHelper(o, allowArrayLike) { var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"]; if (!it) { if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") { if (it) o = it; var i = 0; var F = function F() {}; return { s: F, n: function n() { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }, e: function e(_e) { throw _e; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var normalCompletion = true, didErr = false, err; return { s: function s() { it = it.call(o); }, n: function n() { var step = it.next(); normalCompletion = step.done; return step; }, e: function e(_e2) { didErr = true; err = _e2; }, f: function f() { try { if (!normalCompletion && it.return != null) it.return(); } finally { if (didErr) throw err; } } }; }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
// Original source from Compiled https://github.com/atlassian-labs/compiled/blob/master/packages/eslint-plugin/src/utils/create-no-tagged-template-expression-rule/generate.ts

var createKey = function createKey(key) {
  if (/^\w+$/g.test(key)) {
    return key;
  }

  // Wrap the key in square brackets if the key includes a binding. i.e.`.foo ${BINDING_NAME} .bar`
  if (key.charAt(0) === '`' && key.charAt(key.length - 1) === '`') {
    return "[".concat(key, "]");
  }

  // Wrap the key in quotes if it uses unsafe characters
  if (!key.includes('"')) {
    return "\"".concat(key, "\"");
  }
  return "[`".concat(key, "`]");
};
var addQuotes = function addQuotes(literal) {
  return literal[0] === "\"" ? "'".concat(literal, "'") : "\"".concat(literal, "\"");
};
var createValue = function createValue(value) {
  var type = value.type;
  if (type === 'expression') {
    return value.expression.trim();
  }
  var literal = value.value;
  return typeof literal === 'string' && literal[0] !== '`' ? addQuotes(literal) : literal;
};
var indent = function indent(offset, level) {
  return ' '.repeat(offset + level * 2);
};
var generateBlock = function generateBlock(blocks, offset, level) {
  var chars = '{' + '\n';
  var _iterator = _createForOfIteratorHelper(blocks.entries()),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var _step$value = (0, _slicedToArray2.default)(_step.value, 2),
        i = _step$value[0],
        block = _step$value[1];
      chars += indent(offset, level + 1);
      switch (block.type) {
        case 'declaration':
          {
            chars += createKey(block.property) + ': ' + createValue(block.value);
            break;
          }
        case 'rule':
          {
            chars += createKey(block.selector) + ': ' + generateArguments(block.declarations, offset, level + 1).trim();
            break;
          }
        default:
          break;
      }
      if (blocks.length > 1 && i < blocks.length - 1) {
        chars += ',';
        chars += '\n';
      }
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  chars += '\n' + indent(offset, level) + '}';
  return chars;
};
var generateArguments = function generateArguments(args, offset, level) {
  var chars = '';
  if (level > 1 && args.length > 1) {
    chars += '[';
  }
  var _iterator2 = _createForOfIteratorHelper(args.entries()),
    _step2;
  try {
    for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
      var _step2$value = (0, _slicedToArray2.default)(_step2.value, 2),
        i = _step2$value[0],
        arg = _step2$value[1];
      switch (arg.type) {
        case 'block':
          {
            if (args.length === 1) {
              chars += generateBlock(arg.blocks, offset, level).trim();
            } else {
              chars += '\n';
              chars += indent(offset, level + 1);
              chars += generateBlock(arg.blocks, offset, level + 1).trim();
            }
            break;
          }
        case 'expression':
          {
            chars += '\n';
            chars += indent(offset, level + 1);
            chars += arg.expression;
            break;
          }
        default:
          break;
      }
      if (args.length > 1 && i < args.length - 1) {
        chars += ',';
      }
    }
  } catch (err) {
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
  if (level > 1 && args.length > 1) {
    chars += '\n';
    chars += indent(offset, level);
    chars += ']';
  }
  return chars;
};
var generate = exports.generate = function generate(args, offset) {
  var level = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 0;
  var chars = '';
  chars += '(';
  chars += generateArguments(args, offset, level);
  if (args.length > 1) {
    chars += '\n';
    chars += indent(offset, level);
  }
  chars += ')';
  return chars;
};