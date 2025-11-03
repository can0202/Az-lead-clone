import { EToastType } from '@crema/components/AppToast/interface';
import { CLEAN_APP_STATE, SHOW_MESSAGE } from 'types/actions/Common.action';

export type InitialStateType = {
  toastProps: {
    type:
      | EToastType.ERROR
      | EToastType.INFO
      | EToastType.SUCCESS
      | EToastType.WARNING
      | '';
    message?: string;
    description?: string;
  };
  loadingApp?: boolean;
};

const initialState: InitialStateType = {
  toastProps: {
    type: '',
    message: '',
    description: '',
  },
  loadingApp: false,
};

const appReducer = (state = initialState, action: any) => {
  switch (action.type) {
    case SHOW_MESSAGE: {
      return {
        toastProps: action.payload,
      };
    }
    case CLEAN_APP_STATE:
      return initialState;
    default:
      return state;
  }
};
export default appReducer;
