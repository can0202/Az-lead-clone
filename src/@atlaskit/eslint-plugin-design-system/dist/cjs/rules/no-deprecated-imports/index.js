"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.pathWithCustomMessageId = exports.name = exports.importNameWithCustomMessageId = exports.default = void 0;
var _slicedToArray2 = _interopRequireDefault(require("@babel/runtime/helpers/slicedToArray"));
var _createRule = require("../utils/create-rule");
var _getDeprecatedConfig = require("../utils/get-deprecated-config");
var _types = require("../utils/types");
function _createForOfIteratorHelper(o, allowArrayLike) { var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"]; if (!it) { if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") { if (it) o = it; var i = 0; var F = function F() {}; return { s: F, n: function n() { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }, e: function e(_e) { throw _e; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var normalCompletion = true, didErr = false, err; return { s: function s() { it = it.call(o); }, n: function n() { var step = it.next(); normalCompletion = step.done; return step; }, e: function e(_e2) { didErr = true; err = _e2; }, f: function f() { try { if (!normalCompletion && it.return != null) it.return(); } finally { if (didErr) throw err; } } }; }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; } /**
                                                                                                                                                                                     * Forked from original `no-restricted-imports` although the source has been substantially changed.
                                                                                                                                                                                     *
                                                                                                                                                                                     * To ensure compliance the license from eslint has been included and the original attribution.
                                                                                                                                                                                     * @author Guy Ellis
                                                                                                                                                                                     *
                                                                                                                                                                                     * Copyright OpenJS Foundation and other contributors, <www.openjsf.org>
                                                                                                                                                                                     *
                                                                                                                                                                                     * Permission is hereby granted, free of charge, to any person obtaining a copy
                                                                                                                                                                                     * of this software and associated documentation files (the "Software"), to deal
                                                                                                                                                                                     * in the Software without restriction, including without limitation the rights
                                                                                                                                                                                     * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
                                                                                                                                                                                     * copies of the Software, and to permit persons to whom the Software is
                                                                                                                                                                                     * furnished to do so, subject to the following conditions:
                                                                                                                                                                                     *
                                                                                                                                                                                     * The above copyright notice and this permission notice shall be included in
                                                                                                                                                                                     * all copies or substantial portions of the Software.
                                                                                                                                                                                     *
                                                                                                                                                                                     * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
                                                                                                                                                                                     * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
                                                                                                                                                                                     * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
                                                                                                                                                                                     * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
                                                                                                                                                                                     * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
                                                                                                                                                                                     * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
                                                                                                                                                                                     * THE SOFTWARE.
                                                                                                                                                                                     */
var name = exports.name = 'no-deprecated-imports';
var importNameWithCustomMessageId = exports.importNameWithCustomMessageId = 'importNameWithCustomMessage';
var pathWithCustomMessageId = exports.pathWithCustomMessageId = 'pathWithCustomMessage';
var rule = (0, _createRule.createRule)({
  name: name,
  defaultOptions: [{
    deprecatedConfig: (0, _getDeprecatedConfig.getConfig)('imports')
  }],
  meta: {
    type: 'suggestion',
    docs: {
      description: 'Disallow importing deprecated modules.',
      recommended: 'error'
    },
    messages: {
      pathWithCustomMessage: "'{{importSource}}' import is restricted from being used. {{customMessage}}",
      importNameWithCustomMessage: "'{{importName}}' import from '{{importSource}}' is restricted. {{customMessage}}"
    },
    schema: [{
      type: 'object',
      properties: {
        deprecatedConfig: {
          type: 'object',
          properties: {
            '.+': {
              type: 'object',
              properties: {
                message: {
                  type: 'string'
                },
                importSpecifiers: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      importName: {
                        type: 'string'
                      },
                      message: {
                        type: 'string'
                      }
                    },
                    required: ['importName']
                  }
                }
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
    var defaultDeprecatedConfig = options.deprecatedConfig;
    var restrictedPathMessages = ((_context$options$ = context.options[0]) === null || _context$options$ === void 0 ? void 0 : _context$options$.deprecatedConfig) || defaultDeprecatedConfig;
    if (!(0, _types.isDeprecatedImportConfig)(restrictedPathMessages)) {
      throw new Error('Config is invalid for deprecated imports');
    }

    /**
     * Report a restricted path.
     * @param {string} importSource path of the import
     * @param {node} node representing the restricted path reference
     * @param {Map<string,TSESTree.Node>} importNames Map of import names that are being imported
     * @returns {void}
     * @private
     */
    function checkRestrictedPathAndReport(importSource, node, importNames) {
      if (!Object.prototype.hasOwnProperty.call(restrictedPathMessages, importSource)) {
        return;
      }
      var config = restrictedPathMessages[importSource];

      // The message will only exist if the import is completely banned,
      // eg a deprecated package
      if ('message' in config) {
        context.report({
          node: node,
          messageId: pathWithCustomMessageId,
          data: {
            importSource: importSource,
            customMessage: config.message
          }
        });
      }

      // if there are specific named exports that are banned,
      // iterate through and check if they're being imported
      if ('importSpecifiers' in config) {
        var _config$importSpecifi;
        (_config$importSpecifi = config.importSpecifiers) === null || _config$importSpecifi === void 0 || _config$importSpecifi.forEach(function (restrictedImport) {
          if (importNames.has(restrictedImport.importName)) {
            context.report({
              node: importNames.get(restrictedImport.importName),
              messageId: importNameWithCustomMessageId,
              data: {
                importName: restrictedImport.importName,
                importSource: importSource,
                customMessage: restrictedImport.message
              }
            });
          }
        });
      }
    }

    /**
     * Checks a node to see if any problems should be reported.
     * @param {ASTNode} node The node to check.
     * @returns {void}
     * @private
     */
    var checkNode = function checkNode(node) {
      var importSource = node.source.value.trim();
      var importNames = new Map();
      if ('specifiers' in node) {
        var _iterator = _createForOfIteratorHelper(node.specifiers),
          _step;
        try {
          for (_iterator.s(); !(_step = _iterator.n()).done;) {
            var specifier = _step.value;
            var _name = void 0;
            if (specifier.type === 'ImportDefaultSpecifier') {
              _name = 'default';
            } else if (specifier.type === 'ImportNamespaceSpecifier') {
              _name = '*';
            } else if (specifier.type === 'ImportSpecifier') {
              _name = specifier.imported.name;
            } else if (specifier.local) {
              _name = specifier.local.name;
            }
            if (_name) {
              importNames.set(_name, specifier);
            }
          }
        } catch (err) {
          _iterator.e(err);
        } finally {
          _iterator.f();
        }
      }
      checkRestrictedPathAndReport(importSource, node, importNames);
    };
    return {
      ImportDeclaration: checkNode,
      ExportNamedDeclaration: function ExportNamedDeclaration(node) {
        if (node.source) {
          checkNode(node);
        }
      }
    };
  }
});
var _default = exports.default = rule;