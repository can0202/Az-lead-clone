/** @jsxRuntime classic */
/** @jsx jsx */

import { css, jsx } from '@emotion/react';
import { Box, xcss } from '@atlaskit/primitives';
import { h600 } from '@atlaskit/theme/typography';
const formSectionDescriptionStyles = xcss({
  marginBlockStart: 'space.100'
});
const formSectionTitleStyles = css({
  lineHeight: "var(--ds-space-400, 32px)",
  marginBlockStart: 0,
  marginInlineEnd: "var(--ds-space-400, 32px)",
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap'
});
const formSectionWrapperStyles = xcss({
  marginBlockStart: 'space.300'
});

// eslint-disable-next-line @atlaskit/design-system/consistent-css-prop-usage
const lightH600Styles = css(h600({
  theme: {
    mode: 'light'
  }
}));
const FormSectionWrapper = ({
  children
}) => {
  return jsx(Box, {
    xcss: formSectionWrapperStyles
  }, children);
};
const FormSectionTitle = ({
  children
}) => {
  return jsx("h3", {
    css: [formSectionTitleStyles, lightH600Styles]
  }, children);
};
const FormSectionDescription = ({
  children
}) => {
  return jsx(Box, {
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
const FormSection = ({
  children,
  description,
  title
}) => {
  return jsx(FormSectionWrapper, null, title && jsx(FormSectionTitle, null, title), description && jsx(FormSectionDescription, null, description), children);
};
export default FormSection;