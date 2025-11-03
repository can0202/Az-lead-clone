"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _main = require("../utils/create-no-exported-rule/main");
var _createRule = require("../utils/create-rule");
var _isSupportedImport = require("../utils/is-supported-import");
var noExportedCssRule = (0, _createRule.createLintRule)({
  meta: {
    name: 'no-exported-css',
    type: 'problem',
    docs: {
      description: 'Forbid exporting `css` function calls. Exporting `css` function calls can result in unexpected behaviour at runtime, and is not statically analysable.',
      recommended: true,
      severity: 'warn'
    },
    messages: {
      unexpected: "`css` can't be exported - this will cause unexpected behaviour at runtime. Instead, please move your `css(...)` code to the same file where these styles are being used."
    },
    schema: [{
      type: 'object',
      properties: {
        importSources: {
          type: 'array',
          items: [{
            type: 'string'
          }]
        }
      },
      additionalProperties: false
    }]
  },
  create: (0, _main.createNoExportedRule)(_isSupportedImport.isCss, 'unexpected')
});
var _default = exports.default = noExportedCssRule;