"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = require("@emotion/react");
var _new = require("@atlaskit/button/new");
var _check = _interopRequireDefault(require("@atlaskit/icon/glyph/check"));
var _cross = _interopRequireDefault(require("@atlaskit/icon/glyph/cross"));
var _colors = require("@atlaskit/theme/colors");
var _constants = require("./constants");
/** @jsxRuntime classic */
/** @jsx jsx */

var buttonsContainerStyles = (0, _react.css)({
  display: 'flex',
  marginBlockStart: "var(--ds-space-075, 6px)",
  position: 'absolute',
  // eslint-disable-next-line @atlaskit/design-system/ensure-design-token-usage
  insetBlockStart: '100%',
  // eslint-disable-next-line @atlaskit/design-system/ensure-design-token-usage
  insetInlineEnd: 0,
  flexShrink: 0
});
var buttonWrapperBaseStyles = (0, _react.css)({
  boxSizing: 'border-box',
  width: "var(--ds-space-400, 32px)",
  zIndex: 200,
  backgroundColor: "var(--ds-surface-overlay, ".concat(_colors.N0, ")"),
  borderRadius: "var(--ds-border-radius, 3px)",
  fontSize: _constants.fontSize,
  '&:last-child': {
    marginInlineStart: "var(--ds-space-050, 4px)"
  },
  boxShadow: "var(--ds-shadow-overlay, ".concat("0 4px 8px -2px ".concat(_colors.N50A, ", 0 0 1px ").concat(_colors.N60A), ")"),
  // These buttons are floating, so they need an override to overlay interaction states
  // eslint-disable-next-line @atlaskit/design-system/no-nested-styles
  '& > button': {
    backgroundColor: "var(--ds-surface-overlay, ".concat(_colors.N20A, ")")
  },
  // eslint-disable-next-line @atlaskit/design-system/no-nested-styles
  '& > button:hover': {
    backgroundColor: "var(--ds-surface-overlay-hovered, ".concat(_colors.N30A, ")")
  },
  // eslint-disable-next-line @atlaskit/design-system/no-nested-styles
  '& > button:active': {
    backgroundColor: "var(--ds-surface-overlay-pressed, rgba(179, 212, 255, 0.6))",
    color: "var(--ds-text, ".concat(_colors.B400, ")")
  }
});
var Buttons = function Buttons(_ref) {
  var confirmButtonLabel = _ref.confirmButtonLabel,
    cancelButtonLabel = _ref.cancelButtonLabel,
    onMouseDown = _ref.onMouseDown,
    onCancelClick = _ref.onCancelClick;
  return (0, _react.jsx)("div", {
    css: buttonsContainerStyles
  }, (0, _react.jsx)("div", {
    css: buttonWrapperBaseStyles
  }, (0, _react.jsx)(_new.IconButton, {
    type: "submit",
    icon: _check.default,
    UNSAFE_size: "small",
    onMouseDown: onMouseDown,
    label: confirmButtonLabel
  })), (0, _react.jsx)("div", {
    css: buttonWrapperBaseStyles
  }, (0, _react.jsx)(_new.IconButton, {
    icon: _cross.default,
    UNSAFE_size: "small",
    label: cancelButtonLabel,
    onClick: onCancelClick,
    onMouseDown: onMouseDown
  })));
};
var _default = exports.default = Buttons;