'use client';
import React from 'react';

import IntlMessages from '@crema/utility/IntlMessages';
import AppPageMeta from '@crema/components/AppPageMeta';
import AppErrorPage from 'components/molecules/AppErrorPage';
import image403 from 'assets/image/403.png';

const Error403 = () => {
  return (
    <>
      <AppPageMeta title="Unauthorized" />
      <AppErrorPage
        image={image403.src}
        title={<IntlMessages id="common.notifications" />}
        description={<IntlMessages id="common.description403" />}
      />
    </>
  );
};

export default Error403;
