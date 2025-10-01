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
import {Colors, Images, Metrix, NavigationService} from '../../config';
import {
  emailValidityCheck,
  fonts,
  ToastError,
  ToastSuccess,
} from '../../config/Constants';
import {AuthScreensTitle, Button, Header, TextField} from '../../components';
import Toast from 'react-native-toast-message';
import {useDispatch} from 'react-redux';
import {AuthMiddleware} from '../../redux/Middlewares';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');

  const dispatch = useDispatch();

  const confirm = () => {
    if (!email) {
      return Toast.show(ToastError('Email is required'));
    }

    if (!emailValidityCheck(email)) {
      return Toast.show(ToastError('Please Enter the valid Email!'));
    }

    const data = {email_address: email};
    dispatch(AuthMiddleware.ForgotPassword(data));
  };

  return (
    <SafeAreaView style={gStyle.safeAreaImgBg}>
      <StatusBar backgroundColor={Colors.appBgColor} />
      <Header back={true} />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{paddingHorizontal: Metrix.HorizontalSize(20)}}>
          <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              marginTop: Metrix.VerticalSize(70),
            }}>
            <AuthScreensTitle
              title={'Forgot Password?'}
              description={'Please enter your Email Address'}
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

            <View style={gStyle.marginTop20}>
              <Button buttonText={'Confirm'} onPress={confirm} />
            </View>
            {/* <View style={{ marginTop: Metrix.VerticalSize(10), flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text style={{ color: Colors.secondary, fontFamily: fonts.Medium, color: Colors.textLightColor }}>Expires In 3:20</Text>

              <TouchableOpacity>
                <Text style={{ color: Colors.primary, fontFamily: fonts.Medium }}>Resend Code</Text>
              </TouchableOpacity>
            </View> */}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ForgotPassword;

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
