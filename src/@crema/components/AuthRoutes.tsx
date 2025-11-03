import React, { ReactNode } from 'react';
import AppLoader from './AppLoader';

type AuthRoutesProps = {
  children: ReactNode;
};

const AuthRoutes: React.FC<AuthRoutesProps> = ({ children }) => {
  return <>{children}</>;
};

export default AuthRoutes;
