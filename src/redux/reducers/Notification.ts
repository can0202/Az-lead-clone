import { CLEAN_STATE } from 'types/actions/Auth.actions';
import {
  GET_NOTIFY_GROUP_FAILED,
  GET_NOTIFY_GROUP_SUCCESS,
  RELOAD_NOTIFICATION,
  RESET_RELOAD_NOTIFICATION,
} from 'types/actions/Notification.action';

export type InitialStateType = {
  groups: Array<any>;
  isReload: boolean;
};

const initialState: InitialStateType = {
  groups: [],
  isReload: false,
};

const notificationReducer = (state = initialState, action: any) => {
  switch (action.type) {
    case GET_NOTIFY_GROUP_SUCCESS: {
      return {
        ...initialState,
        groups: action.payload,
      };
    }
    case GET_NOTIFY_GROUP_FAILED: {
      return {
        ...initialState,
        groups: [],
      };
    }
    case RELOAD_NOTIFICATION: {
      return {
        ...initialState,
        isReload: true,
      };
    }
    case RESET_RELOAD_NOTIFICATION: {
      return {
        ...initialState,
        isReload: false,
      };
    }
    case CLEAN_STATE:
      return initialState;
    default:
      return state;
  }
};
export default notificationReducer;
