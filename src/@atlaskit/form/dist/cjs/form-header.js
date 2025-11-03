"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = exports.FormHeaderTitle = exports.FormHeaderDescription = exports.FormHeaderContent = void 0;
var _react = require("@emotion/react");
var _primitives = require("@atlaskit/primitives");
var _constants = require("@atlaskit/theme/constants");
var _typography = require("@atlaskit/theme/typography");
/** @jsxRuntime classic */
/** @jsx jsx */

var fontFamily = (0, _constants.fontFamily)();
var formHeaderContentStyles = (0, _primitives.xcss)({
  minWidth: '100%',
  marginBlockStart: 'space.100'
});
var formHeaderDescriptionStyles = (0, _primitives.xcss)({
  marginBlockStart: 'space.100'
});
var formHeaderTitleStyles = (0, _react.css)({
  lineHeight: "var(--ds-font-lineHeight-500, 32px)",
  marginBlockStart: 0,
  marginInlineEnd: "var(--ds-space-400, 32px)",
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap'
});
var formHeaderWrapperStyles = (0, _react.css)({
  fontFamily: "".concat(fontFamily)
});

// eslint-disable-next-line @atlaskit/design-system/consistent-css-prop-usage
var lightH700Styles = (0, _react.css)((0, _typography.h700)({
  theme: {
    mode: 'light'
  }
}));
var FormHeaderContent = exports.FormHeaderContent = function FormHeaderContent(_ref) {
  var children = _ref.children;
  return (0, _react.jsx)(_primitives.Box, {
    xcss: formHeaderContentStyles
  }, children);
};
var FormHeaderDescription = exports.FormHeaderDescription = function FormHeaderDescription(_ref2) {
  var children = _ref2.children;
  return (0, _react.jsx)(_primitives.Box, {
    xcss: formHeaderDescriptionStyles
  }, children);
};
var FormHeaderTitle = exports.FormHeaderTitle = function FormHeaderTitle(_ref3) {
  var children = _ref3.children;
  return (0, _react.jsx)("h2", {
    css: [lightH700Styles, formHeaderTitleStyles]
  }, children);
};
var FormHeaderWrapper = function FormHeaderWrapper(_ref4) {
  var children = _ref4.children;
  return (0, _react.jsx)("div", {
    css: formHeaderWrapperStyles
  }, children);
};

/**
 * __Form header__.
 *
 * A form header contains the form component's heading and subheadings. This provides the correct padding
 * and styling for it.
 *
 * - [Examples](https://atlaskit.atlassian.com/packages/design-system/form/docs/layout)
 * - [Code](https://atlaskit.atlassian.com/packages/design-system/form/docs/layout)
 * - [Usage](https://atlaskit.atlassian.com/packages/design-system/form/docs/layout).
 */
var FormHeader = function FormHeader(_ref5) {
  var children = _ref5.children,
    description = _ref5.description,
    title = _ref5.title;
  return (0, _react.jsx)(FormHeaderWrapper, null, title && (0, _react.jsx)(FormHeaderTitle, null, title), description && (0, _react.jsx)(FormHeaderDescription, null, description), children && (0, _react.jsx)(FormHeaderContent, null, children));
};
var _default = exports.default = FormHeader;