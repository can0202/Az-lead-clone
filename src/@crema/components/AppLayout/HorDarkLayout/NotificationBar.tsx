import React from 'react';
import { StyledHeaderAlertDark } from './index.styled';

export default function NotificationBar() {
  return (
    <StyledHeaderAlertDark
      message=" Get flat 60% off on your first purchase"
      type="warning"
      closable
    />
  );
}
