'use client';
import { Image } from 'antd';

import './styles.scss';
// import Logo from 'assets/logo/logo.svg';
import Logo from 'assets/logo/logo_prohouzing.svg';
import bgLoginImg from 'assets/image/bg_login.png';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="auth" style={{ backgroundImage: `url(${bgLoginImg.src})` }}>
      <div className="logo">
        <Image src={Logo.src} loading="lazy" alt="Logo" preview={false} />
      </div>
      <div className="form">
        <div className="form__content">{children}</div>
      </div>
    </div>
  );
}
