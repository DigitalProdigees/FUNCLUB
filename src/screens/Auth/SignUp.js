/* eslint-disable no-unused-vars */

/* eslint-disable react/no-unstable-nested-components */

import {
  View,
  Text,
  ImageBackground,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Platform,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import React, {useState} from 'react';
import gStyle from '../styles';
import {Colors, Icons, Images, Metrix, NavigationService} from '../../config';
import {
  emailValidityCheck,
  fonts,
  nameValidityCheck,
  passwordValidityCheck,
  ToastError,
  ToastInfo,
} from '../../config/Constants';
import {
  AuthScreensTitle,
  Button,
  CheckboxComp,
  Header,
  SocialLoginBtns,
  TextField,
} from '../../components';
import Toast from 'react-native-toast-message';
// import {CRYPTO_JS_DECRYPION_KEY} from '../../../env';
// Mock encryption key for frontend testing
const CRYPTO_JS_DECRYPION_KEY = 'mock-encryption-key-for-frontend-testing';
import CryptoJS from 'crypto-js';
import {useDispatch} from 'react-redux';
import {AuthMiddleware} from '../../redux/Middlewares';

const SignUp = () => {
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isCheckedPrivacyPolicy, setIsCheckedPrivacyPolicy] = useState(false);
  const [isCheckedTermsAndCondition, setIsCheckedTermsAndConditions] =
    useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch();

  const toastConfig = {
    tomatoToast: ({props}) => (
      <View style={styles.customPasswordToast}>
        <Text style={styles.propTextOne}>{props.text1}</Text>
        <Text style={styles.propTextTwo}>{props.text2}</Text>
      </View>
    ),
  };

  const signUp = () => {
    if (
      !name ||
      !username ||
      !email ||
      !password ||
      !isCheckedPrivacyPolicy ||
      !isCheckedTermsAndCondition
    ) {
      return Toast.show(ToastError('All Fields are required'));
    }

    if (!nameValidityCheck(name)) {
      return Toast.show(ToastError('Please enter the correct Name'));
    }

    if (!emailValidityCheck(email)) {
      return Toast.show(ToastError('Please enter the correct email address'));
    }

    if (!passwordValidityCheck(password)) {
      return Toast.show({
        type: 'tomatoToast',
        props: {
          text1: 'Error',
          text2:
            'Password must contain minimum eight characters, at least one capital letter, one number and one special character.',
        },
      });
    }
    
    // ============ COMMENTED OUT: OLD API SIGNUP LOGIC ============
    // const payload = {
    //   email_address: email,
    //   username,
    //   password: CryptoJS.AES.encrypt(
    //     password,
    //     CRYPTO_JS_DECRYPION_KEY,
    //   ).toString(),
    //   name,
    //   role_id: 1,
    // };
    // dispatch(AuthMiddleware.Signup(payload));
    // ============ END OF COMMENTED OLD LOGIC ============

    // ============ NEW: FIREBASE SIGNUP LOGIC ============
    // Navigate to Verification screen with credentials
    // Account will be created there using Firebase
    Toast.show(ToastInfo('Redirecting to create account...'));
    NavigationService.navigate('Verification', {
      email: email.toLowerCase(),
      password: password,
      username: username,
      name: name,
      type: 'Signup',
    });
  };

  return (
    <SafeAreaView style={gStyle.safeAreaContainer}>
      <StatusBar backgroundColor={Colors.appBgColor} />
      {!passwordValidityCheck(password) && <Toast config={toastConfig} />}
      <ScrollView showsVerticalScrollIndicator={false}>
        <View
          style={{
            paddingHorizontal: Metrix.HorizontalSize(20),
            paddingVertical: 16,
          }}>
          <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              marginTop: Metrix.VerticalSize(10),
            }}>
            <AuthScreensTitle
              title={'Create your Account'}
              description={
                'Enter your Name, Email and Password to Create your Account on FunClub'
              }
            />
          </View>
          <View style={{marginTop: Metrix.VerticalSize(40)}}>
            <View style={{}}>
              <Text style={{color: Colors.primary, fontFamily: fonts.Light}}>
                Full Name
              </Text>
              <TextField
                value={name}
                onChangeText={text => setName(text)}
                placeholder={'John Martin'}
                style={{marginTop: Metrix.VerticalSize(10)}}
              />
            </View>

            <View style={{marginTop: Metrix.VerticalSize(10)}}>
              <Text style={{color: Colors.primary, fontFamily: fonts.Light}}>
                Username
              </Text>
              <TextField
                value={username}
                onChangeText={text => setUsername(text)}
                placeholder={'johnmarston'}
                style={{marginTop: Metrix.VerticalSize(10)}}
              />
            </View>

            <View style={{marginTop: Metrix.VerticalSize(10)}}>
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

            <View style={{marginTop: Metrix.VerticalSize(10)}}>
              <View style={{flexDirection: 'row'}}>
                <CheckboxComp
                  checked={isCheckedTermsAndCondition}
                  onPress={() =>
                    setIsCheckedTermsAndConditions(!isCheckedTermsAndCondition)
                  }
                />
                <Text
                  style={{
                    color: Colors.white,
                    fontFamily: fonts.Light,
                    fontSize: Metrix.customFontSize(12),
                  }}>
                  By Signup, I agree with
                </Text>
                <TouchableOpacity>
                  <Text
                    style={{
                      color: Colors.primary,
                      fontFamily: fonts.Medium,
                      fontSize: Metrix.customFontSize(12),
                    }}>
                    {' '}
                    Terms And Condition
                  </Text>
                </TouchableOpacity>
              </View>
              <View style={{flexDirection: 'row'}}>
                <CheckboxComp
                  checked={isCheckedPrivacyPolicy}
                  onPress={() =>
                    setIsCheckedPrivacyPolicy(!isCheckedPrivacyPolicy)
                  }
                />
                <Text
                  style={{
                    color: Colors.white,
                    fontFamily: fonts.Light,
                    fontSize: Metrix.customFontSize(12),
                  }}>
                  By Signup, I agree with
                </Text>
                <TouchableOpacity>
                  <Text
                    style={{
                      color: Colors.primary,
                      fontFamily: fonts.Medium,
                      fontSize: Metrix.customFontSize(12),
                    }}>
                    {' '}
                    Privacy Policy
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={{marginVertical: Metrix.VerticalSize(30)}}>
              <Button buttonText={'Create Account'} onPress={signUp} />
            </View>
            
            <View style={{marginBottom: -20}}>
              <SocialLoginBtns />
            </View>
          </View>
        </View>
        <View style={styles.loginContainer}>
          <View style={{flexDirection: 'row'}}>
            <Text style={styles.alreadyUser}>Already a User?</Text>
            <TouchableOpacity onPress={() => NavigationService.goBack()}>
              <Text style={styles.loginHere}>Login here</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SignUp;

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
  customPasswordToast: {
    height: 'auto',
    width: '90%',
    backgroundColor: 'white',
    paddingHorizontal: Metrix.HorizontalSize(20),
    paddingVertical: Metrix.VerticalSize(10),
    borderRadius: 6,
    borderColor: '#FE6301',
    borderLeftWidth: 5,
  },
  propTextOne: {
    fontSize: Metrix.HorizontalSize(12),
    fontWeight: 'bold',
    marginBottom: 2,
    color: Colors.black,
  },
  propTextTwo: {
    fontSize: 10,
    margin: 0,
    color: '#979797',
  },
  loginContainer: {
    marginVertical: Metrix.VerticalSize(50),
    alignItems: 'center',
  },
  alreadyUser: {
    color: Colors.white,
    fontFamily: fonts.Medium,
  },
  loginHere: {
    color: Colors.primary,
    fontFamily: fonts.Medium,
    marginLeft: Metrix.HorizontalSize(5),
  },
});
