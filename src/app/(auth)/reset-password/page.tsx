'use client';
import React from 'react';

import ResetPassword from 'modules/resetPassword';

const PageResetPassword = () => {
  const query = new URLSearchParams(window.location.search);
  const token = query.get('token');
  return <ResetPassword token={token} />;
};

export default PageResetPassword;
