import React, {Component} from 'react';
import {Keyboard} from 'react-native';
import Toast from 'react-native-toast-message';
import {ApiCaller, Images, NavigationService} from '../../config';
import {AuthAction, LoaderAction} from '../Actions';
import {ToastError, ToastSuccess, maskEmail} from '../../config/Constants';
import {Store} from '..';

export class AuthMiddleware extends Component {
  static Signup = payload => {
    return async dispatch => {
      const data = {
        endPoint: '/auth/sign-up',
        method: 'post',
        body: payload,
        headers: {},
        customUrl: '',
        dispatch,
      };

      const response = await ApiCaller.Request(data);
      console.log('responseeee-Signup=====>>', response);
      if (response) {
        const {access_token, user} = response?.data;
        dispatch(AuthAction.UpdateTempUser({...user, token: access_token}));
        NavigationService.navigate('Verification', {
          email: payload.email_address,
          type: 'Signup',
        });
      }
    };
  };

  static CheckToken = ({token, Provider, userDetails = {}}) => {
    return async dispatch => {
      const data = {
        endPoint: '/auth/social-authentication',
        method: 'post',
        body: {},
        headers: {Authorization: token, Provider},
        customUrl: '',
        dispatch,
      };

      const response = await ApiCaller.Request(data);

      if (response) {
        console.log('responseeee-CheckToken=====>>', response);

        if (
          (Provider === 'Google' || Provider === 'Apple') &&
          !response?.data?.login
        ) {
          const raw_user = {...response?.data?.foundUser};
          delete raw_user.provider;
          dispatch(
            AuthAction.UpdateTempUser({
              ...raw_user,
              login: true,
              token: response?.data?.access_token,
            }),
          );
          return NavigationService.navigate('CompleteYourProfile', {
            ...userDetails,
            token: response?.data?.access_token,
          });
        }
        const {access_token, foundUser, login} = response?.data;
        dispatch(AuthAction.Signin({...foundUser, token: access_token, login}));
        NavigationService.resetStack('UserStack');
      }
    };
  };

  static CompleteProfile = ({payload, token}) => {
    return async dispatch => {
      const data = {
        endPoint: '/auth/social-profile',
        method: 'post',
        body: payload,
        headers: {Authorization: token},
        customUrl: '',
        dispatch,
      };
      console.log('line number 74====sana', data);

      const response = await ApiCaller.Request(data);
      if (response) {
        console.log('responseeee-CompleteProfile=====>>', response);
        const {User, session, message} = response?.data;
        dispatch(AuthAction.Signin({...User, token: session?.jwt_token}));
        Toast.show(ToastSuccess(message));
        NavigationService.resetStack('UserStack');
      }
    };
  };

  static Login(payload) {
    return async dispatch => {
      const data = {
        endPoint: '/auth/login',
        method: 'post',
        body: payload,
        headers: {},
        customUrl: '',
        dispatch,
      };

      const response = await ApiCaller.Request(data);
      console.log('responseeee-Login=====>>', response);

      if (response) {
        const {user, session} = response?.data;
        dispatch(AuthAction.Signin({...user, token: session?.jwt_token}));
        Toast.show(ToastSuccess('User Logged in!'));
        NavigationService.resetStack('UserStack');
      }
    };
  }

  static ForgotPassword(payload) {
    return async dispatch => {
      const data = {
        endPoint: '/auth/forgot-password',
        method: 'post',
        body: payload,
        headers: {},
        customUrl: '',
        dispatch,
      };

      const response = await ApiCaller.Request(data);
      console.log('responseeee-ForgotPassword=====>>', response);

      if (response) {
        const {access_token} = response?.data;
        dispatch(AuthAction.UpdateTempUser({token: access_token}));
        NavigationService.navigate('ForgotPasswordLinkSent', {
          email: payload.email_address,
        });
      }
    };
  }

  static ResendOTP = ({cb}) => {
    const {token} = Store?.getState()?.AuthReducer?.tempUser;

    return async dispatch => {
      const data = {
        endPoint: '/auth/resend-otp',
        method: 'put',
        body: {},
        headers: {Authorization: token},
        customUrl: '',
        dispatch,
      };

      const response = await ApiCaller.Request(data);
      if (response) {
        cb();
      }
    };
  };

  static VerifyOTPForgetPassword = ({payload, cb}) => {
    const {token} = Store?.getState()?.AuthReducer?.tempUser;
    return async dispatch => {
      const data = {
        endPoint: '/auth/forgot-password/verify-otp',
        method: 'put',
        body: payload,
        headers: {Authorization: token},
        customUrl: '',
        dispatch,
      };

      const response = await ApiCaller.Request(data);
      if (response) {
        cb();
      }
    };
  };

  static VerifyOTPSignUp = ({payload, cb}) => {
    const {token} = Store?.getState()?.AuthReducer?.tempUser;
    return async dispatch => {
      const data = {
        endPoint: '/auth/verify-otp',
        method: 'put',
        body: payload,
        headers: {Authorization: token},
        customUrl: '',
        dispatch,
      };

      const response = await ApiCaller.Request(data);
      if (response) {
        cb();
      }
    };
  };

  static ResetPassword(payload) {
    const {token} = Store?.getState()?.AuthReducer?.tempUser;
    return async dispatch => {
      const data = {
        endPoint: '/auth/reset-password',
        method: 'post',
        body: payload,
        headers: {Authorization: token},
        customUrl: '',
        dispatch,
      };

      const response = await ApiCaller.Request(data);
      if (response) {
        NavigationService.navigate('SuccessScreen', {
          data: {
            image: Images.success,
            title: 'Password Reset',
            description:
              'Your Password is set now, we will redirect you to provide information.',
          },
        });
      }
    };
  }

  // FUN CLUB
  static UpdateProfile({fd, callback, accessToken}) {
    return async dispatch => {
      // let payload = {
      //   email: email,
      //   password: password,
      // };
      console.log('formData', fd);
      console.log('tken====', accessToken);
      try {
        dispatch(LoaderAction.LoaderTrue());
        let response = await ApiCaller.Post('Account/UpdateProfile', fd, {
          Authorization: 'Bearer ' + accessToken,
          'Content-Type': 'multipart/form-data',
          Accept: 'application/json',
        });
        console.log('Update Profile Response', response);
        if (response?.status == 200) {
          dispatch(LoaderAction.LoaderFalse());
          Keyboard.dismiss();
          dispatch(AuthAction.Signin(response?.data?.data));
          callback(response?.data);
        } else {
          dispatch(LoaderAction.LoaderFalse());
          callback('error');
          if (response?.data?.statusCode != 401) {
            console.log('erro', response?.data?.message);
          }
        }
      } catch (e) {
        dispatch(LoaderAction.LoaderFalse());
        console.log('Error', e);
      }
    };
  }

  static UpdateProfile({formData, token, callback}) {
    return async dispatch => {
      let fd = new FormData();
      fd.append('imageUrl', formData);
      console.log('formData', fd);
      try {
        dispatch(LoaderAction.LoaderTrue());
        let response = await ApiCaller.Post('Upload/UploadProfilePicture', fd, {
          Authorization: `Bearer ${token}`,
          // 'Content-Type': 'multipart/form-data',
        });
        console.log('Update Profile Response', response);
        if (response?.status == 200) {
          dispatch(LoaderAction.LoaderFalse());
          // dispatch(AuthAction.Signin(response?.data?.data));
          callback(response?.data);
        } else {
          dispatch(LoaderAction.LoaderFalse());
          callback(response?.data);
          if (response?.data?.statusCode != 401) {
            console.log('erro', response?.data?.message);
          }
          // NavigationService.navigate('AuthStack');
        }
      } catch (e) {
        dispatch(LoaderAction.LoaderFalse());
        console.log('Error', e);
      }
    };
  }
}

export default AuthMiddleware;
