"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.getConfig = void 0;
var defaults = {
  patterns: ['paragraph-elements', 'span-elements', 'strong-elements', 'emphasis-elements']
};
var getConfig = exports.getConfig = function getConfig(overrides) {
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/assign
  // start with an empty object, then merge in the defaults, then merge in overrides.
  // The empty object is returned, as well as modified in place
  return Object.assign({}, defaults, overrides);
};