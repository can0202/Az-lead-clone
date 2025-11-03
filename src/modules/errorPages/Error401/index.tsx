'use client';
import React from 'react';

import IntlMessages from '@crema/utility/IntlMessages';
import AppPageMeta from '@crema/components/AppPageMeta';
import AppErrorPage from 'components/molecules/AppErrorPage';
import image401 from 'assets/image/401.png';

const Error401 = () => {
  return (
    <>
      <AppPageMeta title="Unauthorized" />
      <AppErrorPage
        image={image401.src}
        title={<IntlMessages id="common.title401" />}
        description={<IntlMessages id="common.description401" />}
      />
    </>
  );
};

export default Error401;
