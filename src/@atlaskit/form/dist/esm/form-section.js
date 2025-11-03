/** @jsxRuntime classic */
/** @jsx jsx */

import { css, jsx } from '@emotion/react';
import { Box, xcss } from '@atlaskit/primitives';
import { h600 } from '@atlaskit/theme/typography';
var formSectionDescriptionStyles = xcss({
  marginBlockStart: 'space.100'
});
var formSectionTitleStyles = css({
  lineHeight: "var(--ds-space-400, 32px)",
  marginBlockStart: 0,
  marginInlineEnd: "var(--ds-space-400, 32px)",
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap'
});
var formSectionWrapperStyles = xcss({
  marginBlockStart: 'space.300'
});

// eslint-disable-next-line @atlaskit/design-system/consistent-css-prop-usage
var lightH600Styles = css(h600({
  theme: {
    mode: 'light'
  }
}));
var FormSectionWrapper = function FormSectionWrapper(_ref) {
  var children = _ref.children;
  return jsx(Box, {
    xcss: formSectionWrapperStyles
  }, children);
};
var FormSectionTitle = function FormSectionTitle(_ref2) {
  var children = _ref2.children;
  return jsx("h3", {
    css: [formSectionTitleStyles, lightH600Styles]
  }, children);
};
var FormSectionDescription = function FormSectionDescription(_ref3) {
  var children = _ref3.children;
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
var FormSection = function FormSection(_ref4) {
  var children = _ref4.children,
    description = _ref4.description,
    title = _ref4.title;
  return jsx(FormSectionWrapper, null, title && jsx(FormSectionTitle, null, title), description && jsx(FormSectionDescription, null, description), children);
};
export default FormSection;