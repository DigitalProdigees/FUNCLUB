import {
  SIGNIN,
  SIGNOUT,
  SIGNUP,
  UPADTE_NOTIFICATION_COUNT,
  UPDATE_TEMP_USER,
} from '../Constants';

const initialState = {
  user: null,
  tempUser: null,
  notificationCount: 0,
 
};

const actions = {
  SIGNIN,
  UPDATE_TEMP_USER,
  UPADTE_NOTIFICATION_COUNT,
  SIGNUP,
  SIGNOUT
}

export default function AuthReducer(state = initialState, action) {
  const result = {
    [SIGNIN] : {
        ...state,
        user: action.payload,
    },
    [UPDATE_TEMP_USER]: {
      ...state,
        tempUser: action.payload,
    },
    [UPADTE_NOTIFICATION_COUNT]: {
      ...state,
        notificationCount: action.payload,
    },
    [SIGNUP]: {
      ...state,
      user: action.payload,
    },
    [SIGNOUT]: {
      ...state,
      user: null,
      tempUser: null
    }
  }


  if(actions[action.type]){
    return state ={
      ...result[action.type]
    };
  }

  return state;
}
