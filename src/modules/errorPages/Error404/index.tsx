'use client';
import React from 'react';

import IntlMessages from '@crema/utility/IntlMessages';
import AppPageMeta from '@crema/components/AppPageMeta';
import AppErrorPage from 'components/molecules/AppErrorPage';
import image404 from 'assets/image/404.png';
type Error404 = {
  title: React.ReactNode | string;
  description: React.ReactNode | string;
};
const Error404 = () => {
  return (
    <>
      <AppPageMeta title="Not Found" />
      <AppErrorPage
        image={image404.src}
        title={<IntlMessages id="common.title404" />}
        description={<IntlMessages id="common.description404" />}
      />
    </>
  );
};

export default Error404;
