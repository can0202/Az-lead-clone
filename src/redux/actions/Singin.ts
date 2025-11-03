import { ISigninStep } from 'types/models/Signin';
import {
  CLEAN_SIGNIN_STATE,
  SET_SIGN_IN_EMAIL,
  SET_SIGNIN_STEP,
} from 'types/actions/Auth.actions';

export const onSetSigninStep = (step: ISigninStep) => {
  return (dispatch) => {
    dispatch({
      type: SET_SIGNIN_STEP,
      payload: {
        step: step,
      },
    });
  };
};

export const onSetSigninEmail = (email: string) => {
  return (dispatch) => {
    dispatch({
      type: SET_SIGN_IN_EMAIL,
      payload: {
        email: email,
      },
    });
  };
};

export const onCleanSigninState = () => {
  return (dispatch) => {
    dispatch({
      type: CLEAN_SIGNIN_STATE,
    });
  };
};
