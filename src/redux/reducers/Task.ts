import { CLEAN_STATE } from 'types/actions/Auth.actions';

export type InitialStateType = {
  boardDataStore: any;
  lanesStore: any;
};

const initialState: InitialStateType = {
  boardDataStore: {
    lanes: [],
  },
  lanesStore: '',
};

const taskReducer = (state = initialState, action: any) => {
  switch (action.type) {
    case CLEAN_STATE:
      return initialState;
    default:
      return state;
  }
};
export default taskReducer;
