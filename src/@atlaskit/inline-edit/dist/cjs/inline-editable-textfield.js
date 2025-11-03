"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _extends2 = _interopRequireDefault(require("@babel/runtime/helpers/extends"));
var _objectWithoutProperties2 = _interopRequireDefault(require("@babel/runtime/helpers/objectWithoutProperties"));
var _react = require("react");
var _react2 = require("@emotion/react");
var _error = _interopRequireDefault(require("@atlaskit/icon/glyph/error"));
var _inlineDialog = _interopRequireDefault(require("@atlaskit/inline-dialog"));
var _textfield = _interopRequireDefault(require("@atlaskit/textfield"));
var _colors = require("@atlaskit/theme/colors");
var _inlineEdit = _interopRequireDefault(require("./inline-edit"));
var _constants = require("./internal/constants");
var _excluded = ["errorMessage", "isInvalid"];
/** @jsxRuntime classic */
/** @jsx jsx */
var errorIconContainerStyles = (0, _react2.css)({
  paddingRight: "var(--ds-space-075, 6px)",
  lineHeight: '100%'
});
var readViewForTextFieldStyles = (0, _react2.css)({
  display: 'flex',
  maxWidth: '100%',
  minHeight: "".concat(8 * 2.5 / _constants.fontSize, "em"),
  padding: "var(--ds-space-100, 8px)".concat(" ", "var(--ds-space-075, 6px)"),
  fontSize: _constants.fontSize,
  lineHeight: 8 * 2.5 / _constants.fontSize,
  wordBreak: 'break-word'
});
var compactStyles = (0, _react2.css)({
  padding: "var(--ds-space-050, 4px)".concat(" ", "var(--ds-space-075, 6px)")
});
var noop = function noop() {};
var InlineEditableTextfield = function InlineEditableTextfield(props) {
  var _props$isCompact = props.isCompact,
    isCompact = _props$isCompact === void 0 ? false : _props$isCompact,
    defaultValue = props.defaultValue,
    placeholder = props.placeholder,
    testId = props.testId,
    _props$onCancel = props.onCancel,
    providedOnCancel = _props$onCancel === void 0 ? noop : _props$onCancel;
  var textFieldRef = (0, _react.useRef)();
  var onCancel = (0, _react.useCallback)(function () {
    if (textFieldRef.current) {
      textFieldRef.current.value = defaultValue || '';
    }
    providedOnCancel();
  }, [defaultValue, providedOnCancel]);
  return (0, _react2.jsx)(_inlineEdit.default, (0, _extends2.default)({}, props, {
    onCancel: onCancel,
    defaultValue: defaultValue,
    editView: function editView(_ref) {
      var errorMessage = _ref.errorMessage,
        isInvalid = _ref.isInvalid,
        props = (0, _objectWithoutProperties2.default)(_ref, _excluded);
      return (0, _react2.jsx)(_inlineDialog.default, {
        isOpen: isInvalid,
        content: (0, _react2.jsx)("div", {
          id: "error-message"
        }, errorMessage),
        placement: "right"
      }, (0, _react2.jsx)(_textfield.default, (0, _extends2.default)({}, props, {
        ref: textFieldRef,
        elemAfterInput: isInvalid && (0, _react2.jsx)("div", {
          css: errorIconContainerStyles
        }, (0, _react2.jsx)(_error.default, {
          label: "error",
          primaryColor: "var(--ds-icon-danger, ".concat(_colors.R400, ")")
        })),
        testId: testId,
        isCompact: isCompact,
        autoFocus: true
      })));
    },
    readView: function readView() {
      return (0, _react2.jsx)("div", {
        css: [readViewForTextFieldStyles, isCompact && compactStyles],
        "data-compact": isCompact,
        "data-testid": testId && "read-view-".concat(testId)
      }, defaultValue || placeholder);
    }
  }));
};
var _default = exports.default = InlineEditableTextfield;