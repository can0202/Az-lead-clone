// eslint-disable-next-line import/no-extraneous-dependencies

import { isNodeOfType } from 'eslint-codemod-utils';
export const isDecendantOfGlobalToken = node => {
  if (isNodeOfType(node, 'CallExpression') && isNodeOfType(node.callee, 'Identifier') && (node.callee.name === 'token' || node.callee.name === 'getTokenValue')) {
    return true;
  }
  if (node.parent) {
    return isDecendantOfGlobalToken(node.parent);
  }
  return false;
};
export const isDecendantOfType = (node, type, skipNode = true) => {
  if (!skipNode && node.type === type) {
    return true;
  }
  if (node.parent) {
    return isDecendantOfType(node.parent, type, false);
  }
  return false;
};
export const isPropertyKey = node => {
  if (isNodeOfType(node, 'Identifier') && isDecendantOfType(node, 'Property')) {
    const parent = node.parent;
    return node === parent.key || parent.shorthand;
  }
  return false;
};
export const isDecendantOfStyleJsxAttribute = node => {
  if (isNodeOfType(node, 'JSXAttribute')) {
    return true;
  }
  if (node.parent) {
    return isDecendantOfStyleJsxAttribute(node.parent);
  }
  return false;
};
export const isDecendantOfSvgElement = node => {
  if (isNodeOfType(node, 'JSXElement')) {
    // @ts-ignore
    if (node.openingElement.name.name === 'svg') {
      return true;
    }
  }
  if (node.parent) {
    return isDecendantOfSvgElement(node.parent);
  }
  return false;
};
const cssInJsCallees = ['css', 'styled', 'styled2'];
export const isCssInJsTemplateNode = node => (node === null || node === void 0 ? void 0 : node.type) === 'TaggedTemplateExpression' && node.tag.type === 'MemberExpression' && node.tag.object.type === 'Identifier' && node.tag.object.name === 'styled';
export const isCssInJsCallNode = node => (node === null || node === void 0 ? void 0 : node.type) === 'CallExpression' && node.callee.type === 'Identifier' && cssInJsCallees.includes(node.callee.name);
export const isCssInJsObjectNode = node => (node === null || node === void 0 ? void 0 : node.type) === 'CallExpression' && node.callee.type === 'MemberExpression' && node.callee.object.type === 'Identifier' && cssInJsCallees.includes(node.callee.object.name);
const isXcssCallNode = node => (node === null || node === void 0 ? void 0 : node.type) === 'CallExpression' && node.callee.type === 'Identifier' && node.callee.name === 'xcss';
export const isDecendantOfStyleBlock = node => {
  if (node.type === 'VariableDeclarator') {
    if (node.id.type !== 'Identifier') {
      return false;
    }
    if (
    // @ts-ignore typeAnnotation is not defined by types
    node.id.typeAnnotation &&
    // @ts-ignore typeAnnotation is not defined by types
    node.id.typeAnnotation.typeAnnotation.type === 'GenericTypeAnnotation' &&
    // @ts-ignore typeAnnotation is not defined by types
    node.id.typeAnnotation.typeAnnotation.id.type === 'Identifier') {
      // @ts-ignore typeAnnotation is not defined by types
      const typeName = node.id.typeAnnotation.typeAnnotation.id.name;
      const hasCSSType = ['CSSProperties', 'CSSObject'].some(el => typeName.includes(el));
      if (hasCSSType) {
        return true;
      }
    }

    // @ts-ignore Name is not defined in types
    const varName = node.id.name.toLowerCase();
    return ['style', 'css', 'theme'].some(el => varName.includes(el));
  }

  // xcss contains types for all properties that accept tokens, so ignore xcss for linting as it will report false positives
  if (isXcssCallNode(node)) {
    return false;
  }
  if (isCssInJsCallNode(node) || isCssInJsObjectNode(node) || isCssInJsTemplateNode(node)) {
    return true;
  }
  if (node.type === 'TaggedTemplateExpression' && node.tag.type === 'Identifier' && node.tag.name === 'css') {
    return true;
  }
  if (node.parent) {
    return isDecendantOfStyleBlock(node.parent);
  }
  return false;
};
export const isChildOfType = (node, type) => isNodeOfType(node.parent, type);