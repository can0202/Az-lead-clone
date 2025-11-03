import { API_ENDPOINTS } from 'services/apiUrl';
import API from 'api/Request';
import {
  CLEAN_SIGNUP_STATE,
  SET_SIGNUP_COUNTDOWN,
  SET_SIGNUP_EMAIL,
} from 'types/actions/Signup.actions';

export const onSetSignupEmail = (email: string) => {
  return (dispatch) => {
    dispatch({
      type: SET_SIGNUP_EMAIL,
      payload: {
        email: email,
      },
    });
  };
};

export const onSetSignupCountdown = (countdown: number) => {
  return (dispatch) => {
    dispatch({
      type: SET_SIGNUP_COUNTDOWN,
      payload: {
        countdown: countdown,
      },
    });
  };
};

export const onCleanSignupState = () => {
  return (dispatch) => {
    dispatch({
      type: CLEAN_SIGNUP_STATE,
    });
  };
};
