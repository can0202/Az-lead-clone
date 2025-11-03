import { CLEAN_STATE } from 'types/actions/Auth.actions';
import {
  CLEAN_SIGNUP_STATE,
  SET_SIGNUP_COUNTDOWN,
  SET_SIGNUP_EMAIL,
} from 'types/actions/Signup.actions';
import { ISignupStep } from 'types/models/Signup';

export type InitialStateType = {
  email: string;
  step: ISignupStep;
  countdown?: number;
};

const initialState: InitialStateType = {
  email: '',
  step: null,
  countdown: 0,
};

const signupReducer = (state = initialState, action: any) => {
  switch (action.type) {
    case SET_SIGNUP_EMAIL: {
      return {
        ...state,
        email: action.payload.email,
      };
    }
    case SET_SIGNUP_COUNTDOWN: {
      return {
        ...state,
        countdown: action.payload.countdown,
      };
    }
    case CLEAN_SIGNUP_STATE: {
      return initialState;
    }
    case CLEAN_STATE: {
      return initialState;
    }
    default:
      return state;
  }
};
export default signupReducer;
