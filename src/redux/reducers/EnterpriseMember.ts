import { CLEAN_STATE } from 'types/actions/Auth.actions';
import { SET_ENTERPRISE_MEMBER_DRAWER_INFO } from 'types/actions/EnterpriseMember.action';

export type InitialStateType = {
  enterpriseMemberDrawerInfo: any;
};

const initialState: InitialStateType = {
  enterpriseMemberDrawerInfo: null,
};

const enterpriseMemberReducer = (state = initialState, action: any) => {
  switch (action.type) {
    case SET_ENTERPRISE_MEMBER_DRAWER_INFO: {
      return {
        ...initialState,
        enterpriseMemberDrawerInfo: action.payload,
      };
    }
    case CLEAN_STATE:
      return initialState;
    default:
      return state;
  }
};
export default enterpriseMemberReducer;
