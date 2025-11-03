"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.getConfig = void 0;
var _fs = _interopRequireDefault(require("fs"));
var _path = _interopRequireDefault(require("path"));
var getConfig = exports.getConfig = function getConfig(specifier) {
  var configPath = _path.default.resolve(__dirname, '..', '..', '..', 'configs', 'deprecated.json');
  var source = _fs.default.readFileSync(configPath, 'utf8');
  var parsedConfig = JSON.parse(source);
  return parsedConfig[specifier];
};