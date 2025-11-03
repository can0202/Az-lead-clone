"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.getCssMapObject = exports.CssMapObjectChecker = void 0;
var _slicedToArray2 = _interopRequireDefault(require("@babel/runtime/helpers/slicedToArray"));
var _classCallCheck2 = _interopRequireDefault(require("@babel/runtime/helpers/classCallCheck"));
var _createClass2 = _interopRequireDefault(require("@babel/runtime/helpers/createClass"));
function _createForOfIteratorHelper(o, allowArrayLike) { var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"]; if (!it) { if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") { if (it) o = it; var i = 0; var F = function F() {}; return { s: F, n: function n() { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }, e: function e(_e) { throw _e; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var normalCompletion = true, didErr = false, err; return { s: function s() { it = it.call(o); }, n: function n() { var step = it.next(); normalCompletion = step.done; return step; }, e: function e(_e2) { didErr = true; err = _e2; }, f: function f() { try { if (!normalCompletion && it.return != null) it.return(); } finally { if (didErr) throw err; } } }; }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
var getCssMapObject = exports.getCssMapObject = function getCssMapObject(node) {
  // We assume the argument `node` is already a cssMap() call.

  // Things like the number of arguments to cssMap and the type of
  // cssMap's argument are handled by the TypeScript compiler, so
  // we don't bother with creating eslint errors for these here

  if (node.arguments.length !== 1 || node.arguments[0].type !== 'ObjectExpression') {
    return;
  }
  return node.arguments[0];
};
var findNodeReference = function findNodeReference(references, node) {
  return references.find(function (reference) {
    return reference.identifier === node;
  });
};
var getAllowedFunctionCalls = function getAllowedFunctionCalls(options) {
  var _options$;
  if (options.length === 0 || ((_options$ = options[0]) === null || _options$ === void 0 ? void 0 : _options$.allowedFunctionCalls) === undefined) {
    return [];
  }

  // Beyond the basic check of "does allowedFunctionCalls exist?",
  // we assume ESLint's rule checker type checks the contents of allowedFunctionCalls
  // as it should
  return options[0].allowedFunctionCalls;
};
var CssMapObjectChecker = exports.CssMapObjectChecker = /*#__PURE__*/function () {
  function CssMapObjectChecker(cssMapObject, context) {
    (0, _classCallCheck2.default)(this, CssMapObjectChecker);
    this.allowedFunctionCalls = getAllowedFunctionCalls(context.options);
    this.cssMapObject = cssMapObject;
    this.report = context.report;
    this.references = context.getScope().references;
  }
  (0, _createClass2.default)(CssMapObjectChecker, [{
    key: "isNotWhitelistedFunction",
    value: function isNotWhitelistedFunction(callee) {
      var _reference$resolved,
        _this = this;
      if (callee.type !== 'Identifier' || this.allowedFunctionCalls.length === 0) {
        return true;
      }
      var reference = findNodeReference(this.references, callee);
      var definitions = reference === null || reference === void 0 || (_reference$resolved = reference.resolved) === null || _reference$resolved === void 0 ? void 0 : _reference$resolved.defs;
      if (!definitions) {
        return true;
      }
      return definitions.some(function (definition) {
        // We add some restrictions to keep this simple...
        // Forbid non-imported functions
        if (definition.type !== 'ImportBinding') {
          return true;
        }
        // Forbid default imports (e.g. `import React from 'react'`)
        if (definition.node.type !== 'ImportSpecifier') {
          return true;
        }
        var packageName = definition.parent.source.value;
        var importedFunctionName = definition.node.imported.name;
        return !_this.allowedFunctionCalls.some(function (_ref) {
          var _ref2 = (0, _slicedToArray2.default)(_ref, 2),
            allowedPackageName = _ref2[0],
            allowedFunctionName = _ref2[1];
          return allowedPackageName === packageName && allowedFunctionName === importedFunctionName;
        });
      });
    }
  }, {
    key: "checkCssMapObjectValue",
    value: function checkCssMapObjectValue(value) {
      if (value.type === 'CallExpression' && this.isNotWhitelistedFunction(value.callee)) {
        // object value is a function call in the style
        // {
        //     key: functionCall(), ...
        // }
        this.report({
          node: value,
          messageId: 'noFunctionCalls'
        });
      } else if (value.type === 'ArrowFunctionExpression' || value.type === 'FunctionExpression') {
        // object value is a function call in the style
        // {
        //     key: (prop) => prop.color,       // ArrowFunctionExpression
        //     get danger() { return { ... } }, // FunctionExpression
        // }
        this.report({
          node: value,
          messageId: 'noInlineFunctions'
        });
      } else if (value.type === 'BinaryExpression' || value.type === 'LogicalExpression') {
        this.checkCssMapObjectValue(value.left);
        this.checkCssMapObjectValue(value.right);
      } else if (value.type === 'Identifier') {
        var _reference$resolved2;
        var reference = findNodeReference(this.references, value);

        // Get the variable's definition when initialised. Assume that the last definition
        // is the most recent one.
        //
        // Ideally we would try to get the variable's value at the point at which
        // cssMap() is run, but ESLint doesn't seem to give us an easy way to
        // do that...
        var definitions = reference === null || reference === void 0 || (_reference$resolved2 = reference.resolved) === null || _reference$resolved2 === void 0 ? void 0 : _reference$resolved2.defs;
        if (!definitions || definitions.length === 0) {
          // Variable is not defined :thinking:
          return;
        }
        var _iterator = _createForOfIteratorHelper(definitions),
          _step;
        try {
          for (_iterator.s(); !(_step = _iterator.n()).done;) {
            var definition = _step.value;
            if (definition.type === 'Variable' && definition.node.init) {
              return this.checkCssMapObjectValue(definition.node.init);
            }
          }
        } catch (err) {
          _iterator.e(err);
        } finally {
          _iterator.f();
        }
      } else if (value.type === 'ObjectExpression') {
        // Object inside another object
        this.checkCssMapObject(value);
      } else if (value.type === 'TemplateLiteral') {
        // object value is a template literal, something like
        //     `hello world`
        //     `hello ${functionCall()} world`
        //     `hello ${someVariable} world`
        // etc.
        //
        // where the expressions are the parts enclosed within the
        // ${ ... }
        var _iterator2 = _createForOfIteratorHelper(value.expressions),
          _step2;
        try {
          for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
            var expression = _step2.value;
            this.checkCssMapObjectValue(expression);
          }
        } catch (err) {
          _iterator2.e(err);
        } finally {
          _iterator2.f();
        }
      }
    }
  }, {
    key: "checkCssMapObject",
    value: function checkCssMapObject(cssMapObject) {
      var _iterator3 = _createForOfIteratorHelper(cssMapObject.properties),
        _step3;
      try {
        for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
          var property = _step3.value;
          if (property.type === 'SpreadElement') {
            this.report({
              node: property,
              messageId: 'noSpreadElement'
            });
            continue;
          }
          this.checkCssMapObjectValue(property.value);
        }
      } catch (err) {
        _iterator3.e(err);
      } finally {
        _iterator3.f();
      }
    }
  }, {
    key: "run",
    value: function run() {
      this.checkCssMapObject(this.cssMapObject);
    }
  }]);
  return CssMapObjectChecker;
}();