'use client';
import React from 'react';

import EmailVerify from 'components/organism/EmailVerify';

const Page = () => {
  const query = new URLSearchParams(window.location.search);
  const token = query.get('token');
  return <EmailVerify token={token} />;
};

export default Page;
