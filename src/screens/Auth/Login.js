import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  SafeAreaView,
  ActivityIndicator,
  Image,
} from 'react-native';
import React, {useState} from 'react';
import gStyle from '../styles';
import {Colors, Metrix, NavigationService, auth, Images} from '../../config';
import {
  emailValidityCheck,
  fonts,
  ToastError,
  ToastInfo,
  ToastSuccess,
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
import {signInWithEmailAndPassword} from 'firebase/auth';
import {AuthAction} from '../../redux/Actions';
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
// import {GoogleSignin} from '@react-native-google-signin/google-signin';
// import {appleAuth} from '@invertase/react-native-apple-authentication';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Login = () => {
  const dispatch = useDispatch();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // ============ COMMENTED OUT: OLD FRONTEND-ONLY MODE ============
  // const FRONTEND_ONLY = true;
  // if (FRONTEND_ONLY) {
  //   Toast.show(ToastInfo('Mock login success'));
  //   return NavigationService.resetStack('UserStack');
  // }
  // ============ END OF COMMENTED FRONTEND-ONLY MODE ============

  // Google SignIn Configuration (disabled in frontend-only mode)
  // if (!FRONTEND_ONLY) {
  //   GoogleSignin.configure({
  //     webClientId: WEB_CLIENT_ID,
  //     androidClientId: ANDROID_CLIENT_ID,
  //     iosClientId: IOS_CLIENT_ID,
  //     offlineAccess: true,
  //   });
  // }

  // ============ NEW: FIREBASE LOGIN LOGIC ============
  const signIn = async () => {
    // Validate inputs
    if (!email || !password) {
      return Toast.show(ToastError('All Fields are required'));
    }

    if (!emailValidityCheck(email)) {
      return Toast.show(ToastError('Email is Invalid!'));
    }

    try {
      setLoading(true);

      // Sign in with Firebase
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email.toLowerCase(),
        password,
      );

      const user = userCredential.user;

      // Store user data in Redux
      dispatch(
        AuthAction.Signin({
          uid: user.uid,
          email: user.email,
          username: user.email.split('@')[0], // Use email prefix as username
          token: await user.getIdToken(),
        }),
      );

      // Show success message
      Toast.show(ToastSuccess('Login successful!'));

      // Navigate to Home
      setTimeout(() => {
        NavigationService.resetStack('UserStack');
      }, 500);

    } catch (error) {
      let errorMessage = 'Login failed';
      
      // Provide user-friendly error messages
      if (error.code === 'auth/user-not-found') {
        errorMessage = 'No account found with this email';
      } else if (error.code === 'auth/wrong-password') {
        errorMessage = 'Incorrect password';
      } else if (error.code === 'auth/invalid-email') {
        errorMessage = 'Invalid email address';
      } else if (error.code === 'auth/user-disabled') {
        errorMessage = 'This account has been disabled';
      } else if (error.code === 'auth/too-many-requests') {
        errorMessage = 'Too many failed attempts. Try again later';
      } else if (error.code === 'auth/invalid-credential') {
        errorMessage = 'Invalid email or password';
      } else if (error.code === 'auth/network-request-failed') {
        errorMessage = 'Network error. Check your connection';
      }

      Toast.show(ToastError(errorMessage));
      setLoading(false);
    }
  };

  // ============ COMMENTED OUT: OLD API LOGIN LOGIC ============
  // const signIn = () => {
  //   if (!email || !password) {
  //     return Toast.show(ToastError('All Fields are required'));
  //   }
  //
  //   if (!emailValidityCheck(email)) {
  //     return Toast.show(ToastError('Email is Invalid!'));
  //   }
  //
  //   const data = {
  //     email_address: email.toLowerCase(),
  //     password: CryptoJS.AES.encrypt(
  //       password,
  //       CRYPTO_JS_DECRYPION_KEY,
  //     ).toString(),
  //   };
  //   console.log('encrypted:::', data);
  //   dispatch(AuthMiddleware.Login(data));
  // };
  // ============ END OF COMMENTED OLD LOGIC ============

  const forgotPassword = () => {
    NavigationService.navigate('ForgotPassword');
  };

  //Google Login
  const googleLogin = async () => {
    // ============ COMMENTED OUT: MOCK GOOGLE LOGIN ============
    // if (FRONTEND_ONLY) {
    //   Toast.show(ToastInfo('Mock Google login'));
    //   return NavigationService.resetStack('UserStack');
    // }
    // ============ END OF COMMENTED MOCK LOGIC ============
    
    Toast.show(ToastInfo('Google login not yet implemented'));
    return;
    
    // await GoogleSignin.signOut();
    // try {
    //   let hasPlayService = await GoogleSignin.hasPlayServices();
    //   if (hasPlayService) {
    //     let userInfo = await GoogleSignin.signIn();
    //     // const firebaseToken = await messaging().getToken();

    //     if (userInfo?.data?.user) {
    //       GoogleSignin.getTokens().then(e => {
    //         let accessToken = e.accessToken;
    //         console.log('token to give', accessToken);
    //         const userDetails = {
    //           name: userInfo?.data?.user?.name,
    //           email: userInfo?.data?.user?.email,
    //         };
    //         dispatch(
    //           AuthMiddleware.CheckToken({
    //             token: accessToken,
    //             Provider: 'Google',
    //             userDetails,
    //           }),
    //         );
    //       });
    //     }
    //   }
    // } catch (err) {
    //   return Toast.show(ToastError(err?.message));
    // }
  };

  //Apple Login
  const appleLogin = async () => {
    // ============ COMMENTED OUT: MOCK APPLE LOGIN ============
    // if (FRONTEND_ONLY) {
    //   Toast.show(ToastInfo('Mock Apple login'));
    //   return NavigationService.resetStack('UserStack');
    // }
    // ============ END OF COMMENTED MOCK LOGIC ============
    
    Toast.show(ToastInfo('Apple login not yet implemented'));
    return;

    // const appleAuthRequestResponse = await appleAuth.performRequest({
    //   requestedOperation: appleAuth.Operation.LOGIN,
    //   requestedScopes: [appleAuth.Scope.EMAIL, appleAuth.Scope.FULL_NAME],
    // });

    // const credentialState = await appleAuth.getCredentialStateForUser(
    //   appleAuthRequestResponse.user,
    // );
    // console.log(
    //   'credentialStatecredentialStatecredentialState',
    //   credentialState,
    // );

    // if (credentialState === appleAuth.State.AUTHORIZED) {
    //   let accessToken = appleAuthRequestResponse.identityToken;
    //   console.log('accessTokenaccessTokenaccessTokenaccessToken', accessToken);

    //   let userDetails;

    //   if (appleAuthRequestResponse?.fullName?.givenName) {
    //     userDetails = {
    //       name:
    //         appleAuthRequestResponse?.fullName?.givenName +
    //         ' ' +
    //         appleAuthRequestResponse?.fullName?.familyName,
    //       email: appleAuthRequestResponse?.email,
    //     };
    //     await AsyncStorage.setItem('appleUser', JSON.stringify(userDetails));
    //   } else {
    //     const user = await AsyncStorage.getItem('appleUser');
    //     userDetails = JSON.parse(user);
    //   }

    //   dispatch(
    //     AuthMiddleware.CheckToken({
    //       token: accessToken,
    //       Provider: 'Apple',
    //       userDetails,
    //     }),
    //   );
    // }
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
              <View style={{position: 'relative'}}>
                <TextField
                  value={password}
                  secureTextEntry={!showPassword}
                  onChangeText={text => setPassword(text)}
                  placeholder={'***********'}
                  style={{marginTop: Metrix.VerticalSize(10), paddingRight: 50}}
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute',
                    right: 15,
                    top: Metrix.VerticalSize(27),
                    zIndex: 10,
                  }}>
                  <Image
                    source={showPassword ? Images.eyeVisible : Images.eyeHidden}
                    style={{width: 24, height: 24}}
                    resizeMode="contain"
                  />
                </TouchableOpacity>
              </View>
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
              <Button 
                buttonText={loading ? 'Logging in...' : 'Login'} 
                onPress={signIn}
                disabled={loading}
                preIcon={loading ? <ActivityIndicator size="small" color={Colors.white} style={{marginRight: 10}} /> : null}
              />
            </View>

            <View style={{marginBottom:100}}>
              <SocialLoginBtns
                googleLogin={googleLogin}
                appleLogin={appleLogin}
              />
            </View>
          </View>
        </View>
      <View
        style={{
          flex: 1,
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
              Register here
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      </ScrollView>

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
