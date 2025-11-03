var isButtonHtmlElement = function isButtonHtmlElement(node) {
  return node.openingElement.name.name === 'button';
};
export var shouldSuggest = function shouldSuggest(node) {
  if (!node) {
    return false;
  }
  if (!isButtonHtmlElement(node)) {
    return false;
  }
  return true;
};