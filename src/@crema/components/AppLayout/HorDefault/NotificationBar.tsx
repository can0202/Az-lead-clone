import React from 'react';
import { StyledHeaderAlert } from './index.styled';

export default function NotificationBar() {
  return (
    <StyledHeaderAlert
      message=" Get flat 60% off on your first purchase"
      type="warning"
      closable
    />
  );
}
