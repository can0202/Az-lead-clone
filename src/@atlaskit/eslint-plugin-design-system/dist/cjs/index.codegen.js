"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.configs = void 0;
Object.defineProperty(exports, "rules", {
  enumerable: true,
  get: function get() {
    return _index.default;
  }
});
var _all = _interopRequireDefault(require("./presets/all.codegen"));
var _recommended = _interopRequireDefault(require("./presets/recommended.codegen"));
var _index = _interopRequireDefault(require("./rules/index.codegen"));
/**
 * THIS FILE WAS CREATED VIA CODEGEN DO NOT MODIFY {@see http://go/af-codegen}
 * @codegen <<SignedSource::11fe367c1ab4107f7418a84fa435cc23>>
 * @codegenCommand yarn workspace @atlaskit/eslint-plugin-design-system codegen
 */

var configs = exports.configs = {
  all: _all.default,
  recommended: _recommended.default
};