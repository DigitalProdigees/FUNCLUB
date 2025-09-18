import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import React, {useState} from 'react';
import gStyle from '../styles';
import {Colors, Metrix, NavigationService} from '../../config';
import {
  emailValidityCheck,
  fonts,
  ToastError,
  ToastInfo,
} from '../../config/Constants';
import {
  AuthScreensTitle,
  Button,
  SocialLoginBtns,
  TextField,
} from '../../components';
import Toast from 'react-native-toast-message';
import {AuthMiddleware} from '../../redux/Middlewares';
import {useDispatch} from 'react-redux';
// import {
//   CRYPTO_JS_DECRYPION_KEY,
//   ANDROID_CLIENT_ID,
//   IOS_CLIENT_ID,
//   WEB_CLIENT_ID,
// } from '../../../env';
// Mock values for frontend testing
const CRYPTO_JS_DECRYPION_KEY = 'mock-encryption-key-for-frontend-testing';
const ANDROID_CLIENT_ID = 'mock-android-client-id';
const IOS_CLIENT_ID = 'mock-ios-client-id';
const WEB_CLIENT_ID = 'mock-web-client-id';
import CryptoJS from 'crypto-js';
import {GoogleSignin} from '@react-native-google-signin/google-signin';
import {appleAuth} from '@invertase/react-native-apple-authentication';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Login = () => {
  const dispatch = useDispatch();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Frontend-only mode: skip backend and external auth flows
  const FRONTEND_ONLY = true;

  // Google SignIn Configuration (disabled in frontend-only mode)
  if (!FRONTEND_ONLY) {
    GoogleSignin.configure({
      webClientId: WEB_CLIENT_ID,
      androidClientId: ANDROID_CLIENT_ID,
      iosClientId: IOS_CLIENT_ID,
      offlineAccess: true,
    });
  }

  const signIn = () => {
    if (FRONTEND_ONLY) {
      Toast.show(ToastInfo('Mock login success'));
      return NavigationService.resetStack('UserStack');
    }

    if (!email || !password) {
      return Toast.show(ToastError('All Fields are required'));
    }

    if (!emailValidityCheck(email)) {
      return Toast.show(ToastError('Email is Invalid!'));
    }

    const data = {
      email_address: email.toLowerCase(),
      password: CryptoJS.AES.encrypt(
        password,
        CRYPTO_JS_DECRYPION_KEY,
      ).toString(),
    };
    console.log('encrypted:::', data);
    dispatch(AuthMiddleware.Login(data));
  };

  const forgotPassword = () => {
    NavigationService.navigate('ForgotPassword');
  };

  //Google Login
  const googleLogin = async () => {
    if (FRONTEND_ONLY) {
      Toast.show(ToastInfo('Mock Google login'));
      return NavigationService.resetStack('UserStack');
    }
    await GoogleSignin.signOut();
    try {
      let hasPlayService = await GoogleSignin.hasPlayServices();
      if (hasPlayService) {
        let userInfo = await GoogleSignin.signIn();
        // const firebaseToken = await messaging().getToken();

        if (userInfo?.data?.user) {
          GoogleSignin.getTokens().then(e => {
            let accessToken = e.accessToken;
            console.log('token to give', accessToken);
            const userDetails = {
              name: userInfo?.data?.user?.name,
              email: userInfo?.data?.user?.email,
            };
            dispatch(
              AuthMiddleware.CheckToken({
                token: accessToken,
                Provider: 'Google',
                userDetails,
              }),
            );
          });
        }
      }
    } catch (err) {
      return Toast.show(ToastError(err?.message));
    }
  };

  //Apple Login
  const appleLogin = async () => {
    if (FRONTEND_ONLY) {
      Toast.show(ToastInfo('Mock Apple login'));
      return NavigationService.resetStack('UserStack');
    }

    const appleAuthRequestResponse = await appleAuth.performRequest({
      requestedOperation: appleAuth.Operation.LOGIN,
      requestedScopes: [appleAuth.Scope.EMAIL, appleAuth.Scope.FULL_NAME],
    });

    const credentialState = await appleAuth.getCredentialStateForUser(
      appleAuthRequestResponse.user,
    );
    console.log(
      'credentialStatecredentialStatecredentialState',
      credentialState,
    );

    if (credentialState === appleAuth.State.AUTHORIZED) {
      let accessToken = appleAuthRequestResponse.identityToken;
      console.log('accessTokenaccessTokenaccessTokenaccessToken', accessToken);

      let userDetails;

      if (appleAuthRequestResponse?.fullName?.givenName) {
        userDetails = {
          name:
            appleAuthRequestResponse?.fullName?.givenName +
            ' ' +
            appleAuthRequestResponse?.fullName?.familyName,
          email: appleAuthRequestResponse?.email,
        };
        await AsyncStorage.setItem('appleUser', JSON.stringify(userDetails));
      } else {
        const user = await AsyncStorage.getItem('appleUser');
        userDetails = JSON.parse(user);
      }

      dispatch(
        AuthMiddleware.CheckToken({
          token: accessToken,
          Provider: 'Apple',
          userDetails,
        }),
      );
    }
  };

  return (
    <SafeAreaView style={gStyle.safeAreaContainer}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <StatusBar backgroundColor={Colors.appBgColor} />
        <View style={{paddingHorizontal: Metrix.HorizontalSize(20)}}>
          <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              marginTop: Metrix.VerticalSize(100),
            }}>
            <AuthScreensTitle
              title={'Login'}
              description={
                'Enter your Name, Email and Password to Create your Account on Fun Club'
              }
            />
          </View>
          <View style={{marginTop: Metrix.VerticalSize(40)}}>
            <View style={{}}>
              <Text style={{color: Colors.primary, fontFamily: fonts.Light}}>
                Email Address
              </Text>
              <TextField
                value={email}
                onChangeText={text => setEmail(text)}
                placeholder={'johnmarston@gmail.com'}
                style={{marginTop: Metrix.VerticalSize(10)}}
              />
            </View>
            <View style={{marginTop: Metrix.VerticalSize(10)}}>
              <Text style={{color: Colors.primary, fontFamily: fonts.Light}}>
                Password
              </Text>
              <TextField
                value={password}
                secureTextEntry={true}
                onChangeText={text => setPassword(text)}
                placeholder={'***********'}
                style={{marginTop: Metrix.VerticalSize(10)}}
              />
            </View>
            <View
              style={{
                marginTop: Metrix.VerticalSize(10),
                alignItems: 'flex-end',
              }}>
              <TouchableOpacity style={{}} onPress={forgotPassword}>
                <Text style={{color: Colors.primary, fontFamily: fonts.Medium}}>
                  Forgot Password?
                </Text>
              </TouchableOpacity>
            </View>

            <View style={{marginVertical: Metrix.VerticalSize(30)}}>
              <Button buttonText={'Login'} onPress={signIn} />
            </View>

            <View style={{}}>
              <SocialLoginBtns
                googleLogin={googleLogin}
                appleLogin={appleLogin}
              />
            </View>
          </View>
        </View>
      </ScrollView>
      <View
        style={{
          flex: 1,
          justifyContent: 'flex-end',
          paddingBottom: Metrix.VerticalSize(30),
          alignItems: 'center',
        }}>
        <View style={{flexDirection: 'row'}}>
          <Text style={{color: Colors.white, fontFamily: fonts.Medium}}>
            New User?
          </Text>
          <TouchableOpacity
            onPress={() => NavigationService.navigate('SignUp')}>
            <Text style={{color: Colors.primary, fontFamily: fonts.Medium}}>
              {' '}
              Register here
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Login;

const styles = StyleSheet.create({
  loginTextContainer: {
    marginBottom: Metrix.VerticalSize(20),
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  forgetPassword: {flexDirection: 'row', justifyContent: 'flex-end'},
  loginText: {
    fontFamily: fonts.Regular,
    fontSize: Metrix.customFontSize(14),
  },

  registerContainer: {
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginVertical: Metrix.VerticalSize(20),
  },
  orContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  line: {
    backgroundColor: Colors.darkGray,
    height: Metrix.VerticalSize(1),
    width: '45%',
  },
  or: {
    fontFamily: fonts.Regular,
    marginHorizontal: Metrix.HorizontalSize(10),
  },
  socialContainer: {
    marginVertical: Metrix.VerticalSize(20),
  },
});
