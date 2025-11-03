import React from 'react';

import ResetPasswordPage from 'components/organism/ResetPassword';

type PropsTypes = {
  token: string;
};

const ResetPassword = (props: PropsTypes) => {
  const { token } = props;
  return <ResetPasswordPage token={token} />;
};

export default ResetPassword;
