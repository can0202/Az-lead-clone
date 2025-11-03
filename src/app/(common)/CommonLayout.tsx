import React from 'react';
import PropTypes from 'prop-types';

import { StyledAuthWrap } from './CommonWrapper.styled';

export default function CommonLayout({ children }: any) {
  return <StyledAuthWrap>{children}</StyledAuthWrap>;
}
CommonLayout.propTypes = {
  children: PropTypes.node,
};
