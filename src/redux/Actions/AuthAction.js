import React, {Component} from 'react';
import {
  SIGNUP,
  SIGNOUT,
  SIGNIN,
  UPDATE_TEMP_USER
} from '../Constants';

export class AuthAction extends Component {
  static Signin(data) {
    return {type: SIGNIN, payload: data};
  }
  static UpdateTempUser(data) {
    return {type: UPDATE_TEMP_USER, payload: data};
  }
  static Signup(data) {
    return {type: SIGNUP, payload: data};
  }
  static Signout() {
    return {type: SIGNOUT};
  }
  static ClearRedux() {
    return {type: SIGNOUT};
  }

}

export default AuthAction;
