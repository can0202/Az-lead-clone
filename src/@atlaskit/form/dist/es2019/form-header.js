/** @jsxRuntime classic */
/** @jsx jsx */

import { css, jsx } from '@emotion/react';
import { Box, xcss } from '@atlaskit/primitives';
import { fontFamily as getFontFamily } from '@atlaskit/theme/constants';
import { h700 } from '@atlaskit/theme/typography';
const fontFamily = getFontFamily();
const formHeaderContentStyles = xcss({
  minWidth: '100%',
  marginBlockStart: 'space.100'
});
const formHeaderDescriptionStyles = xcss({
  marginBlockStart: 'space.100'
});
const formHeaderTitleStyles = css({
  lineHeight: "var(--ds-font-lineHeight-500, 32px)",
  marginBlockStart: 0,
  marginInlineEnd: "var(--ds-space-400, 32px)",
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap'
});
const formHeaderWrapperStyles = css({
  fontFamily: `${fontFamily}`
});

// eslint-disable-next-line @atlaskit/design-system/consistent-css-prop-usage
const lightH700Styles = css(h700({
  theme: {
    mode: 'light'
  }
}));
const FormHeaderContent = ({
  children
}) => {
  return jsx(Box, {
    xcss: formHeaderContentStyles
  }, children);
};
const FormHeaderDescription = ({
  children
}) => {
  return jsx(Box, {
    xcss: formHeaderDescriptionStyles
  }, children);
};
const FormHeaderTitle = ({
  children
}) => {
  return jsx("h2", {
    css: [lightH700Styles, formHeaderTitleStyles]
  }, children);
};
const FormHeaderWrapper = ({
  children
}) => {
  return jsx("div", {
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
const FormHeader = ({
  children,
  description,
  title
}) => {
  return jsx(FormHeaderWrapper, null, title && jsx(FormHeaderTitle, null, title), description && jsx(FormHeaderDescription, null, description), children && jsx(FormHeaderContent, null, children));
};
export default FormHeader;
export { FormHeaderContent, FormHeaderDescription, FormHeaderTitle };