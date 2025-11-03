/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  env: {
    NEXT_PUBLIC_INITIAL_URL: '/dashboard',
    NEXT_PUBLIC_STATE_TYPE: 'context',
    NEXT_PUBLIC_FILESTACK_KEY: 'Ach6MsgoQHGK6tCaq5uJgz',
    NEXT_PUBLIC_LAYOUT: 'default',
    NEXT_PUBLIC_MULTILINGUAL: 'true',
    NEXT_PUBLIC_PRIMARY_COLOR: '#0A8FDC',
    NEXT_PUBLIC_SECONDARY_COLOR: '#F04F47',
    NEXT_PUBLIC_THEME_MODE: 'light',
    NEXT_PUBLIC_NAV_STYLE: 'default',
    NEXT_PUBLIC_LAYOUT_TYPE: 'full-width',
    BASE_URL: process.env.BASE_URL,
    BASE_CLIENT_URL: process.env.BASE_CLIENT_URL,
    REACT_APP_SSO_CLIENT_ID: process.env.REACT_APP_SSO_CLIENT_ID,
    REACT_APP_SSO_CLIENT_SECRET: process.env.REACT_APP_SSO_CLIENT_SECRET,
    REACT_APP_SSO_APP_CODE: process.env.REACT_APP_SSO_APP_CODE,
    REACT_APP_SSO_SERVER_URL: process.env.REACT_APP_SSO_SERVER_URL,

    REACT_APP_FACEBOOK_SDK_VERSION: process.env.REACT_APP_FACEBOOK_SDK_VERSION,
    REACT_APP_FACEBOOK_APP_ID: process.env.REACT_APP_FACEBOOK_APP_ID,
    REACT_APP_FACEBOOK_SCOPE: process.env.REACT_APP_FACEBOOK_SCOPE,
    REACT_APP_GOOGLE_SCOPE: process.env.REACT_APP_GOOGLE_SCOPE,
    REACT_APP_GOOGLE_CLIENT_ID: process.env.REACT_APP_GOOGLE_CLIENT_ID,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

module.exports = nextConfig;
