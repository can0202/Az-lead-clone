import {
  CLEAN_SIGNIN_STATE,
  CLEAN_STATE,
  SET_SIGN_IN_EMAIL,
  SET_SIGNIN_STEP,
} from 'types/actions/Auth.actions';
import { ISigninStep, SigninSteps } from 'types/models/Signin';

export type InitialStateType = {
  email: string;
  step: ISigninStep;
};

const initialState: InitialStateType = {
  email: '',
  step: SigninSteps.ENTER_EMAIL,
};

const signinReducer = (state = initialState, action: any) => {
  switch (action.type) {
    case SET_SIGN_IN_EMAIL: {
      return {
        ...state,
        email: action.payload.email,
      };
    }
    case SET_SIGNIN_STEP: {
      return {
        ...state,
        step: action.payload.step,
      };
    }
    case CLEAN_SIGNIN_STATE: {
      return initialState;
    }
    default:
      return state;
  }
};
export default signinReducer;
