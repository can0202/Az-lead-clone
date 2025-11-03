"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.shouldSuggest = void 0;
var isButtonHtmlElement = function isButtonHtmlElement(node) {
  return node.openingElement.name.name === 'button';
};
var shouldSuggest = exports.shouldSuggest = function shouldSuggest(node) {
  if (!node) {
    return false;
  }
  if (!isButtonHtmlElement(node)) {
    return false;
  }
  return true;
};