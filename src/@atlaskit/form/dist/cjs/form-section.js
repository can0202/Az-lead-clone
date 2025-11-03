"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = require("@emotion/react");
var _primitives = require("@atlaskit/primitives");
var _typography = require("@atlaskit/theme/typography");
/** @jsxRuntime classic */
/** @jsx jsx */

var formSectionDescriptionStyles = (0, _primitives.xcss)({
  marginBlockStart: 'space.100'
});
var formSectionTitleStyles = (0, _react.css)({
  lineHeight: "var(--ds-space-400, 32px)",
  marginBlockStart: 0,
  marginInlineEnd: "var(--ds-space-400, 32px)",
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap'
});
var formSectionWrapperStyles = (0, _primitives.xcss)({
  marginBlockStart: 'space.300'
});

// eslint-disable-next-line @atlaskit/design-system/consistent-css-prop-usage
var lightH600Styles = (0, _react.css)((0, _typography.h600)({
  theme: {
    mode: 'light'
  }
}));
var FormSectionWrapper = function FormSectionWrapper(_ref) {
  var children = _ref.children;
  return (0, _react.jsx)(_primitives.Box, {
    xcss: formSectionWrapperStyles
  }, children);
};
var FormSectionTitle = function FormSectionTitle(_ref2) {
  var children = _ref2.children;
  return (0, _react.jsx)("h3", {
    css: [formSectionTitleStyles, lightH600Styles]
  }, children);
};
var FormSectionDescription = function FormSectionDescription(_ref3) {
  var children = _ref3.children;
  return (0, _react.jsx)(_primitives.Box, {
    xcss: formSectionDescriptionStyles
  }, children);
};

/**
 * __Form section__.
 *
 * A form section is used to define a section of a form layout. This contains a section title, content
 * and a description of the section.
 *
 * - [Examples](https://atlaskit.atlassian.com/packages/design-system/form/docs/layout)
 * - [Code](https://atlaskit.atlassian.com/packages/design-system/form/docs/layout)
 * - [Usage](https://atlaskit.atlassian.com/packages/design-system/form/docs/layout).
 */
var FormSection = function FormSection(_ref4) {
  var children = _ref4.children,
    description = _ref4.description,
    title = _ref4.title;
  return (0, _react.jsx)(FormSectionWrapper, null, title && (0, _react.jsx)(FormSectionTitle, null, title), description && (0, _react.jsx)(FormSectionDescription, null, description), children);
};
var _default = exports.default = FormSection;