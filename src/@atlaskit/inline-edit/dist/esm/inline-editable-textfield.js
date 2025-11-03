import _extends from "@babel/runtime/helpers/extends";
import _objectWithoutProperties from "@babel/runtime/helpers/objectWithoutProperties";
var _excluded = ["errorMessage", "isInvalid"];
/** @jsxRuntime classic */
/** @jsx jsx */
import { useCallback, useRef } from 'react';
import { css, jsx } from '@emotion/react';
import ErrorIcon from '@atlaskit/icon/glyph/error';
import InlineDialog from '@atlaskit/inline-dialog';
import Textfield from '@atlaskit/textfield';
import { R400 } from '@atlaskit/theme/colors';
import InlineEdit from './inline-edit';
import { fontSize } from './internal/constants';
var errorIconContainerStyles = css({
  paddingRight: "var(--ds-space-075, 6px)",
  lineHeight: '100%'
});
var readViewForTextFieldStyles = css({
  display: 'flex',
  maxWidth: '100%',
  minHeight: "".concat(8 * 2.5 / fontSize, "em"),
  padding: "var(--ds-space-100, 8px)".concat(" ", "var(--ds-space-075, 6px)"),
  fontSize: fontSize,
  lineHeight: 8 * 2.5 / fontSize,
  wordBreak: 'break-word'
});
var compactStyles = css({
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
  var textFieldRef = useRef();
  var onCancel = useCallback(function () {
    if (textFieldRef.current) {
      textFieldRef.current.value = defaultValue || '';
    }
    providedOnCancel();
  }, [defaultValue, providedOnCancel]);
  return jsx(InlineEdit, _extends({}, props, {
    onCancel: onCancel,
    defaultValue: defaultValue,
    editView: function editView(_ref) {
      var errorMessage = _ref.errorMessage,
        isInvalid = _ref.isInvalid,
        props = _objectWithoutProperties(_ref, _excluded);
      return jsx(InlineDialog, {
        isOpen: isInvalid,
        content: jsx("div", {
          id: "error-message"
        }, errorMessage),
        placement: "right"
      }, jsx(Textfield, _extends({}, props, {
        ref: textFieldRef,
        elemAfterInput: isInvalid && jsx("div", {
          css: errorIconContainerStyles
        }, jsx(ErrorIcon, {
          label: "error",
          primaryColor: "var(--ds-icon-danger, ".concat(R400, ")")
        })),
        testId: testId,
        isCompact: isCompact,
        autoFocus: true
      })));
    },
    readView: function readView() {
      return jsx("div", {
        css: [readViewForTextFieldStyles, isCompact && compactStyles],
        "data-compact": isCompact,
        "data-testid": testId && "read-view-".concat(testId)
      }, defaultValue || placeholder);
    }
  }));
};
export default InlineEditableTextfield;