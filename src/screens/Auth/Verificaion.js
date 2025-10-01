/* eslint-disable no-dupe-keys */

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Platform,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import React, {useState, useEffect, useRef} from 'react';
import gStyle from '../styles';
import {Colors, Images, Metrix, NavigationService, auth} from '../../config';
import {
  ToastError,
  ToastSuccess,
  fmtMSS,
  fonts,
  maskEmail,
} from '../../config/Constants';
import {AuthScreensTitle, Button, Header} from '../../components';
import Toast from 'react-native-toast-message';
import OTPInputView from '@twotalltotems/react-native-otp-input';
import {useDispatch} from 'react-redux';
import {AuthMiddleware} from '../../redux/Middlewares';
import {createUserWithEmailAndPassword} from 'firebase/auth';
import {AuthAction} from '../../redux/Actions';

const Verification = ({route, navigate}) => {
  const {email, type, password, username} = route?.params;

  const dispatch = useDispatch();
  
  // ============ COMMENTED OUT: OTP VERIFICATION LOGIC ============
  // const resentTimes = useRef(1);
  // const [code, setCode] = useState('');
  // const [isResend, setIsResend] = useState(false);
  // const [resendButtonEnableTimer, setResetButtonEnableTimer] = useState(30);

  // useEffect(() => {
  //   let myInterval = setInterval(() => {
  //     setResetButtonEnableTimer(
  //       resendButtonEnableTimer => resendButtonEnableTimer - 1,
  //     );
  //   }, 1000);
  //   return () => {
  //     clearInterval(myInterval);
  //     clearInterval(resentTimes.current);
  //   };
  // }, []);

  // const apiCall = {
  //   forgotPassword: () =>
  //     AuthMiddleware.VerifyOTPForgetPassword({
  //       payload: {OTP: code, email_address: email},
  //       cb: () => NavigationService.navigate('SetNewPassword'),
  //     }),
  //   Signup: () =>
  //     AuthMiddleware.VerifyOTPSignUp({
  //       payload: {OTP: code},
  //       cb: () =>
  //         NavigationService.navigate('SuccessScreen', {
  //           data: {
  //             image: Images.success,
  //             title: 'Successfully Verified',
  //             description:
  //               'Your Account is set now, we will redirect you to provide information.',
  //           },
  //         }),
  //     }),
  // };

  // const resend = () => {
  //   resentTimes.current += 1;
  //   dispatch(
  //     AuthMiddleware.ResendOTP({
  //       cb: () => {
  //         Toast.show(ToastSuccess('OTP Resend Successfully'));
  //         setResetButtonEnableTimer(resentTimes.current == 2 ? 60 : 300);
  //       },
  //     }),
  //   );
  // };

  // const confirm = () => {
  //   if (!code) {
  //     return Toast.show(ToastError('Enter OTP sent to your registered Email'));
  //   }
  //   if (code && code.length < 5) {
  //     return Toast.show(
  //       ToastError('Enter 6-digit OTP  sent to your registered Email & Phone'),
  //     );
  //   }
  //   dispatch(apiCall[type]());
  // };
  // ============ END OF COMMENTED OTP LOGIC ============

  // ============ NEW: SIMPLIFIED SIGNUP LOGIC ============
  const [loading, setLoading] = useState(false);

  // Auto-create account when component mounts
  useEffect(() => {
    createFirebaseAccount();
  }, []);

  const createFirebaseAccount = async () => {
    if (type !== 'Signup') {
      // If not signup, just navigate to success
      NavigationService.navigate('SuccessScreen', {
        data: {
          image: Images.success,
          title: 'Successfully Verified',
          description: 'Your Account is set now.',
        },
      });
      return;
    }

    try {
      setLoading(true);
      
      // Create account in Firebase
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password || 'DefaultPassword123!', // Use password from params or default
      );

      const user = userCredential.user;

      // Store user data in Redux
      dispatch(
        AuthAction.Signin({
          uid: user.uid,
          email: user.email,
          username: username || email.split('@')[0],
          token: await user.getIdToken(),
        }),
      );

      // Show success message
      Toast.show(ToastSuccess('Account created successfully!'));

      // Navigate directly to Home screen
      setTimeout(() => {
        NavigationService.resetStack('UserStack');
      }, 1000);

    } catch (error) {
      let errorMessage = 'Failed to create account';

      if (error.code === 'auth/email-already-in-use') {
        errorMessage = 'Email already in use';
      } else if (error.code === 'auth/weak-password') {
        errorMessage = 'Password should be at least 6 characters';
      } else if (error.code === 'auth/invalid-email') {
        errorMessage = 'Invalid email address';
      }

      Toast.show(ToastError(errorMessage));
      setLoading(false);
    }
  };

  const handleConfirm = () => {
    createFirebaseAccount();
  };

  return (
    <SafeAreaView style={gStyle.safeAreaContainer}>
      <StatusBar backgroundColor={Colors.appBgColor} />
      <Header
        back={true}
        onBackPress={() => NavigationService.resetStack('AuthStack')}
      />

      {/* Scrollable content area */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{flex: 1}}
        contentContainerStyle={{flexGrow: 1, justifyContent: 'center'}}>
        <View style={{paddingHorizontal: Metrix.HorizontalSize(20)}}>
          <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              marginTop: Metrix.VerticalSize(70),
            }}>
            <AuthScreensTitle
              title={loading ? 'Creating Account...' : 'Account Created!'}
              description={
                loading
                  ? `Please wait while we create your account for ${email}`
                  : `Your account has been created successfully! Redirecting to Home...`
              }
            />
          </View>

          {/* ============ COMMENTED OUT: OTP INPUT UI ============ */}
          {/* <View style={{marginTop: Metrix.VerticalSize(40)}}>
            <View style={{}}>
              <Text style={{color: Colors.primary, fontFamily: fonts.Light}}>
                OTP
              </Text>
              <OTPInputView
                style={styles.textInputCont}
                pinCount={5}
                placeholderCharacter="-"
                codeInputFieldStyle={styles.otpTextInputStyle}
                autoFocusOnLoad={true}
                onCodeChanged={val => setCode(val)}
              />
            </View>
            <View style={{marginVertical: Metrix.VerticalSize(10)}}>
              <Button buttonText={'Confirm'} onPress={confirm} />
            </View>
            <View
              style={{
                marginTop: Metrix.VerticalSize(10),
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
              <Text
                style={{
                  color: Colors.secondary,
                  fontFamily: fonts.Medium,
                  color: Colors.textLightColor,
                }}>
                {resendButtonEnableTimer > 0 &&
                  'Expires in ' + fmtMSS(resendButtonEnableTimer)}
              </Text>
              <TouchableOpacity
                onPress={resend}
                disabled={resendButtonEnableTimer > 0}>
                <Text style={{color: Colors.primary, fontFamily: fonts.Medium}}>
                  Resend Code
                </Text>
              </TouchableOpacity>
            </View>
          </View> */}
          {/* ============ END OF COMMENTED OTP UI ============ */}

          {/* Loading indicator */}
          {loading && (
            <View style={{marginTop: Metrix.VerticalSize(40), alignItems: 'center'}}>
              <Text style={{color: Colors.white, fontFamily: fonts.Medium, fontSize: 16}}>
              </Text>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Fixed registration link at bottom */}
      <View
        style={{
          paddingBottom: Metrix.VerticalSize(10),
          paddingHorizontal: Metrix.HorizontalSize(20),
          alignItems: 'center',
        }}>
        <View style={{flexDirection: 'row', paddingVertical: 20}}>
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

export default Verification;

const styles = StyleSheet.create({
  loginTextContainer: {
    marginBottom: Metrix.VerticalSize(20),
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  forgetPassword: {flexDirection: 'row', justifyContent: 'flex-end'},
  textInputCont: {
    marginVertical: Metrix.VerticalSize(15),
    height: Metrix.VerticalSize(48),
  },
  otpTextInputStyle: {
    backgroundColor: Colors.secondary,
    borderRadius: 10,
    color: Colors.white,
    height: Metrix.VerticalSize(55),
    width: Metrix.HorizontalSize(50),
    marginHorizontal: Metrix.HorizontalSize(5),
    borderWidth: 1,
    borderColor: Colors.lighGray,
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
