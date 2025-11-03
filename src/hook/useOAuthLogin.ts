import { useGoogleLogin } from '@react-oauth/google';
import { useEffect, useState } from 'react';

import { initialUrl } from 'shared/constants/AppConst';
import { createChallenge } from 'utils/CodeChallenge';

export const useGoogleOAuth = ({ onSuccess, onError }) => {
  const scope = process.env.REACT_APP_GOOGLE_SCOPE;
  const signInGoogle = useGoogleLogin({
    flow: 'auth-code',
    scope,
    onSuccess: (response) => {
      onSuccess(response, 'google');
    },
    onError: (response) => onError(response),
  });

  return { signInGoogle };
};

export const useFacebookOAuth = ({ onSuccess, onError }) => {
  const appId = process.env.REACT_APP_FACEBOOK_APP_ID;
  const version = process.env.REACT_APP_FACEBOOK_SDK_VERSION;
  const [fbSdkLoaded, setFbSdkLoaded] = useState(false);
  const scope = process.env.REACT_APP_FACEBOOK_SCOPE;

  useEffect(() => {
    if ((window as any as any).FB) setFbSdkLoaded(true);
    else {
      loadSdkAsynchronously();
      setFbAsyncInit();
    }
  }, []);

  const signInFacebook = () => {
    if (fbSdkLoaded) {
      (window as any).FB.login(
        (response) => {
          const { authResponse } = response;
          if (!authResponse) onError(response);
          else onSuccess(authResponse);
        },
        { scope },
      );
    }
  };

  const setFbAsyncInit = function () {
    (window as any).fbAsyncInit = () => {
      (window as any).FB.init({
        appId,
        autoLogAppEvents: true,
        xfbml: true,
        version,
      });
      setFbSdkLoaded(true);
    };
  };

  const loadSdkAsynchronously = () => {
    (function (d, s, id) {
      const fjs = d.getElementsByTagName(s)[0];
      if (d.getElementById(id)) {
        return;
      }
      const js: any = d.createElement(s);
      js.id = id;
      js.src = 'https://connect.facebook.net/en_US/sdk.js';
      fjs.parentNode.insertBefore(js, fjs);
    })(document, 'script', 'facebook-jssdk');
  };

  return { signInFacebook, logoutFacebook };
};

export const logoutFacebook = () => {
  try {
    (window as any).FB.api('/me/permissions', 'DELETE', {}, function () {
      (window as any).FB.logout(() => {});
    });
  } catch {
    return;
  }
};

export const loginWithVarsId = async () => {
  const REACT_APP_SSO_SERVER_URL = process.env.REACT_APP_SSO_SERVER_URL;
  const APP_CODE = process.env.REACT_APP_SSO_APP_CODE;
  const CLIENT_ID = process.env.REACT_APP_SSO_CLIENT_ID;
  const challenge = await createChallenge();
  const urlObj = new URL(window.location.href);
  urlObj.hash = '';
  window.history.pushState('', '', urlObj);
  const redirectTo = process.env.BASE_CLIENT_URL + initialUrl;
  const codeVerifier = challenge.code_verifier;
  localStorage.setItem('codeVerifier', codeVerifier);
  const codeChallenge = challenge.code_challenge;
  const url = `${REACT_APP_SSO_SERVER_URL}?redirectTo=${redirectTo}&appCode=${APP_CODE}&clientId=${CLIENT_ID}&codeChallenge=${codeChallenge}`;
  return url;
};
