'use client';
import React from 'react';

import IntlMessages from '@crema/utility/IntlMessages';
import AppPageMeta from '@crema/components/AppPageMeta';
import AppErrorPage from 'components/molecules/AppErrorPage';
import image500 from 'assets/image/500.png';

const Error500 = () => {
  return (
    <>
      <AppPageMeta title="Server Error" />
      <AppErrorPage
        image={image500.src}
        title={<IntlMessages id="common.title500" />}
        description={<IntlMessages id="common.description500" />}
      />
    </>
  );
};

export default Error500;
