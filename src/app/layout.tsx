/* eslint-disable @next/next/no-page-custom-font */
'use client';
import * as React from 'react';
import { Normalize } from 'styled-normalize';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { BrowserRouter } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';
import dayjs from 'dayjs';
import advancedFormat from 'dayjs/plugin/advancedFormat';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import localeData from 'dayjs/plugin/localeData';
import weekday from 'dayjs/plugin/weekday';
import weekOfYear from 'dayjs/plugin/weekOfYear';
import weekYear from 'dayjs/plugin/weekYear';

import NotificationConfig from '@crema/components/NotificationConfig';
import PreRenderProvider from '@crema/utility/PreRenderProvider';
import AppToast from '@crema/components/AppToast';
import { GlobalStyles } from '@crema/core/theme/GlobalStyle';
import InfoViewContextProvider from '@crema/context/AppContextProvider/InfoViewContextProvider';
import AppPageMeta from '@crema/components/AppPageMeta';
import AppLocaleProvider from '@crema/context/AppLocaleProvider';
import AppContextProvider from '@crema/context/AppContextProvider';
import AppThemeProvider from '@crema/context/AppThemeProvider';
import ValidUserProvider from '@crema/utility/ValidUserProvider';

import { persistor, store } from '../redux/store';
import { RequestInterceptor } from '../api/RequestInterceptor';
import 'antd/dist/reset.css';
import 'simplebar-react/dist/simplebar.min.css';
import '../../public/styles/index.css';
import '../styles/all.scss';

dayjs.extend(customParseFormat);
dayjs.extend(advancedFormat);
dayjs.extend(weekday);
dayjs.extend(localeData);
dayjs.extend(weekOfYear);
dayjs.extend(weekYear);

export default function RootLayout({ children }: any) {
  const [isBrowser, setIsBrowser] = React.useState(false);

  React.useEffect(() => {
    setIsBrowser(typeof window !== 'undefined');
  }, []);

  return (
    <html>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Be Vietnam:wght@100;200;300;400;500;600&display=swap"
          rel="stylesheet"
        />

        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/icon?family=Material+Icons"
        />
        <script
          async
          defer
          src="https://maps.googleapis.com/maps/api/js?key=AIzaSyBtgCpqXBu7Mdl2bzhhHnutAroyEteQo9s&v=3.exp&libraries=geometry,drawing,places"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans:ital,wght@0,100..900;1,100..900&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/icon?svg" type="image/svg" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no"
        />

        <meta
          content="Prohouzing  - Một kết nối - Mọi giá trị."
          name="description"
        />
        <meta
          property="og:title"
          content="Prohouzing  - Nền tảng quản lý thông tin khách hàng, theo dõi giao dịch và tối ưu hóa quy trình làm việc, tất cả trong một ứng dụng duy nhất."
        />
        <meta property=" og:image" content="%PUBLIC_URL%/logo512.png" />
        <meta
          property="og:site_name"
          content="Prohouzing  - Một kết nối - Mọi giá trị."
        />
      </head>
      <body style={{ overflow: 'hidden !important' }}>
        {isBrowser && (
          <Provider store={store}>
            <PersistGate loading={null} persistor={persistor}>
              <GoogleOAuthProvider
                clientId={process.env.REACT_APP_GOOGLE_CLIENT_ID}
              >
                <AppContextProvider>
                  <BrowserRouter>
                    <AppThemeProvider>
                      <AppLocaleProvider>
                        <InfoViewContextProvider>
                          <RequestInterceptor>
                            <PreRenderProvider>
                              <ValidUserProvider>
                                <AppPageMeta />
                                <GlobalStyles />
                                <Normalize />
                                <AppToast />
                                <NotificationConfig />
                                {children}
                              </ValidUserProvider>
                            </PreRenderProvider>
                          </RequestInterceptor>
                        </InfoViewContextProvider>
                      </AppLocaleProvider>
                    </AppThemeProvider>
                  </BrowserRouter>
                </AppContextProvider>
              </GoogleOAuthProvider>
            </PersistGate>
          </Provider>
        )}
      </body>
    </html>
  );
}
