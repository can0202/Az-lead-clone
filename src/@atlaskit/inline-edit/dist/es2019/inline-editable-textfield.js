import _extends from "@babel/runtime/helpers/extends";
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
const errorIconContainerStyles = css({
  paddingRight: "var(--ds-space-075, 6px)",
  lineHeight: '100%'
});
const readViewForTextFieldStyles = css({
  display: 'flex',
  maxWidth: '100%',
  minHeight: `${8 * 2.5 / fontSize}em`,
  padding: `${"var(--ds-space-100, 8px)"} ${"var(--ds-space-075, 6px)"}`,
  fontSize: fontSize,
  lineHeight: 8 * 2.5 / fontSize,
  wordBreak: 'break-word'
});
const compactStyles = css({
  padding: `${"var(--ds-space-050, 4px)"} ${"var(--ds-space-075, 6px)"}`
});
const noop = () => {};
const InlineEditableTextfield = props => {
  const {
    isCompact = false,
    defaultValue,
    placeholder,
    testId,
    onCancel: providedOnCancel = noop
  } = props;
  const textFieldRef = useRef();
  const onCancel = useCallback(() => {
    if (textFieldRef.current) {
      textFieldRef.current.value = defaultValue || '';
    }
    providedOnCancel();
  }, [defaultValue, providedOnCancel]);
  return jsx(InlineEdit, _extends({}, props, {
    onCancel: onCancel,
    defaultValue: defaultValue,
    editView: ({
      errorMessage,
      isInvalid,
      ...props
    }) => jsx(InlineDialog, {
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
        primaryColor: `var(--ds-icon-danger, ${R400})`
      })),
      testId: testId,
      isCompact: isCompact,
      autoFocus: true
    }))),
    readView: () => jsx("div", {
      css: [readViewForTextFieldStyles, isCompact && compactStyles],
      "data-compact": isCompact,
      "data-testid": testId && `read-view-${testId}`
    }, defaultValue || placeholder)
  }));
};
export default InlineEditableTextfield;