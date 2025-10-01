import { View, Text, StyleSheet, ScrollView, StatusBar, SafeAreaView } from 'react-native'
import React, { useState } from 'react';
import gStyle from '../styles';
import { Colors, Metrix, NavigationService } from '../../config';
import { fonts, passwordValidityCheck, ToastError, ToastSuccess } from '../../config/Constants';
import { AuthScreensTitle, Button, Header, TextField } from '../../components';
import Toast from 'react-native-toast-message';
// import { CRYPTO_JS_DECRYPION_KEY } from '../../../env';
// Mock encryption key for frontend testing
const CRYPTO_JS_DECRYPION_KEY = 'mock-encryption-key-for-frontend-testing';
import CryptoJS from 'crypto-js';
import { useDispatch } from 'react-redux';
import { AuthMiddleware } from '../../redux/Middlewares';


const toastConfig = {

  tomatoToast: ({ props }) => (
    <View style={gStyle.customPasswordToast}>
      <Text style={{
        fontSize: 12, fontWeight: "bold", marginBottom: 2, color: '#000'
      }}>{props.text1
        }</Text>
      <Text style={{ fontSize: 10, margin: 0, color: '#979797' }}>{props.text2}</Text>
    </View>
  )
};


const SetNewPassword = () => {

  const dispatch = useDispatch();

  const [password1, setPassword1] = useState('');
  const [password2, setPassword2] = useState('');
  const [seePassword1, setSeePassword1] = useState(false);
  const [seePassword2, setSeePassword2] = useState(false);


  const updatePassword = () => {
    Toast.show(ToastSuccess('Your Password has been updated successfully. Please login to continue'));
    NavigationService.resetStack('Login');
  }

  const resetPassword = () => {

    if (!password1 || !password2) {
      return Toast.show(ToastError('All fields are required'));
    }
    if (!passwordValidityCheck(password1)) {
      return Toast.show({
        type: 'tomatoToast',
        props: {
          text1: 'Error',
          text2: 'Password must contain minimum eight characters, at least one capital letter, one number and one special character.'
        }
      });
    }
    if (password1 !== password2) {
      return Toast.show(ToastError('Passwords should be same'));
    }

    const payload = {
      "password": CryptoJS.AES.encrypt(password1, CRYPTO_JS_DECRYPION_KEY).toString(),
      "confirm_password": CryptoJS.AES.encrypt(password2, CRYPTO_JS_DECRYPION_KEY).toString(),
    }

    dispatch(AuthMiddleware.ResetPassword(payload))
    console.warn(payload);

  }

  return (
    <SafeAreaView style={gStyle.safeAreaImgBg}>
      <StatusBar backgroundColor={'transparent'} translucent={true} />
      <Header back={true}  onBackPress={() => NavigationService.resetStack('AuthStack')} />
      {!passwordValidityCheck(password1) && <Toast config={toastConfig} />}

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{ paddingHorizontal: Metrix.HorizontalSize(20) }}>
          <View style={{ justifyContent: 'center', alignItems: 'center', marginTop: Metrix.VerticalSize(70) }}>
            <AuthScreensTitle title={'Set new password'} description={`Set a new password to continue securely.`} />
          </View>
          <View style={{ marginTop: Metrix.VerticalSize(40) }}>

            <View style={{ marginTop: Metrix.VerticalSize(10) }}>
              <Text style={{ color: Colors.primary, fontFamily: fonts.Light }}>New Password</Text>
              <TextField
                value={password1}
                secureTextEntry={true}
                onChangeText={text => setPassword1(text)}
                placeholder={'***********'}
                style={{ marginTop: Metrix.VerticalSize(10) }}
              />
            </View>

            <View style={{ marginTop: Metrix.VerticalSize(10) }}>
              <Text style={{ color: Colors.primary, fontFamily: fonts.Light }}>Confirm New Password</Text>
              <TextField
                value={password2}
                secureTextEntry={true}
                onChangeText={text => setPassword2(text)}
                placeholder={'***********'}
                style={{ marginTop: Metrix.VerticalSize(10) }}
              />
            </View>

            <View style={gStyle.marginTop30}>
              <Button buttonText={'Confirm'} onPress={resetPassword} />
            </View>
          </View>
        </View>
      </ScrollView>
  </SafeAreaView>
  )
}

export default SetNewPassword;

const styles = StyleSheet.create({
  loginTextContainer: {
    marginBottom: Metrix.VerticalSize(20),
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  },
  forgetPassword: { flexDirection: 'row', justifyContent: 'flex-end' },
  loginText: {
    fontFamily: fonts.Regular,
    fontSize: Metrix.customFontSize(14),
  },
  eyeIconStyle: {
    position: 'absolute',
    zIndex: 100,
    top: Metrix.VerticalSize(38),
    right: Metrix.HorizontalSize(15),
  },
  registerContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginVertical: Metrix.VerticalSize(20),
  },
  orContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  },
  line: {
    backgroundColor: Colors.darkGray,
    height: Metrix.VerticalSize(1),
    width: '45%'
  },
  or: {
    fontFamily: fonts.Regular,
    marginHorizontal: Metrix.HorizontalSize(10)
  },
  socialContainer: {
    marginVertical: Metrix.VerticalSize(20)
  }
})