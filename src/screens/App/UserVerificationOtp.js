import {StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';
import React, {useEffect, useState} from 'react';
import gStyle from '../styles';
import {Button, Header} from '../../components';
import {Colors, Metrix, NavigationService} from '../../config';
import {fonts} from '../../config/Constants';
import OTPInputView from '@twotalltotems/react-native-otp-input';

const UserVerificationOtp = () => {
  const [otp, setOtp] = useState('');
  const [resendSeconds, setResendSeconds] = useState(30);

  useEffect(() => {
    if (resendSeconds <= 0) {
      return;
    }
    const intervalId = setInterval(() => {
      setResendSeconds(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(intervalId);
  }, [resendSeconds]);

  const onResend = () => {
    setResendSeconds(30);
  };

  const onPressSave = () => {
    NavigationService.navigate('UserVerificationSuccess');
  };

  return (
    <View style={gStyle.container}>
      <Header back={true} title={'Verification'} />
      <View style={{paddingHorizontal: Metrix.HorizontalSize(20)}}>
        <View style={{marginVertical: Metrix.VerticalSize(10)}}>
          <View style={{paddingBottom: Metrix.VerticalSize(0)}}>
            <View
              style={{
                marginVertical: Metrix.VerticalSize(20),
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <View
                style={{
                  borderRadius: 80,
                  height: Metrix.VerticalSize(80),
                  width: Metrix.VerticalSize(80),
                  borderWidth: 5,
                  borderColor: Colors.primary,
                }}>
                <Image
                  resizeMode={'stretch'}
                  style={{width: '100%', height: '100%', borderRadius: 100}}
                  source={{
                    uri: 'https://xsgames.co/randomusers/assets/avatars/male/37.jpg',
                  }}
                />
              </View>
              <View
                style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginTop: Metrix.VerticalSize(10),
                }}>
                <Text
                  style={[
                    styles.titleText,
                    {fontSize: Metrix.customFontSize(14), color: Colors.white},
                  ]}>
                  Digital Podigree{' '}
                </Text>
                <Text
                  style={[
                    styles.titleText,
                    {fontSize: Metrix.customFontSize(14)},
                  ]}>
                  digitalprodigee_official
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View style={{marginTop: Metrix.VerticalSize(10)}}>
          <Text
            style={{
              color: Colors.lighGray,
              fontFamily: fonts.Light,
              textAlign: 'center',
            }}>
            Enter the Code We sent on your Phone “+1 234 56789” to Verify your
            Account
          </Text>

          <OTPInputView
            style={styles.textInputCont}
            pinCount={5}
            placeholderCharacter="-"
            placeholderTextColor={'#FF6565'}
            codeInputFieldStyle={styles.otpTextInputStyle}
            autoFocusOnLoad={true}
            onCodeChanged={val => setOtp(val)}
          />
          <View style={styles.resendContainer}>
            {resendSeconds > 0 ? (
              <Text style={styles.resendText}>
                Resend code in {resendSeconds} secs
              </Text>
            ) : (
              <TouchableOpacity onPress={onResend}>
                <Text style={styles.resendLink}>Resend Code</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
      <View
        style={{
          paddingHorizontal: Metrix.HorizontalSize(20),
          position: 'absolute',
          bottom: Metrix.VerticalSize(30),
          width: '100%',
          zIndex: 10,
          marginTop: Metrix.VerticalSize(30),
        }}>
        <Button buttonText={'Verify'} onPress={onPressSave} />
      </View>
    </View>
  );
};

export default UserVerificationOtp;

const styles = StyleSheet.create({
  mainContainer: {
    marginBottom: Metrix.VerticalSize(40),
    borderRadius: 12,
  },
  textStyle: {
    color: Colors.textLightGray,
    fontSize: Metrix.customFontSize(14),
    fontFamily: fonts.Regular,
    lineHeight: Metrix.VerticalSize(20),
  },
  titleText: {
    fontFamily: fonts.Medium,
    fontSize: Metrix.customFontSize(20),
    color: Colors.primary,
  },
  textInputCont: {
    marginVertical: Metrix.VerticalSize(15),
    height: Metrix.VerticalSize(48),
  },
  otpTextInputStyle: {
    backgroundColor: Colors.secondary,
    borderRadius: 10,
    fontSize: 20,
    color: '#FF6565',
    height: Metrix.VerticalSize(55),
    width: Metrix.HorizontalSize(50),
    marginHorizontal: Metrix.HorizontalSize(5),
    borderColor: Colors.secondary,
  },
  resendContainer: {
    alignItems: 'center',
    marginTop: Metrix.VerticalSize(10),
  },
  resendText: {
    color: Colors.textLightColor,
    fontFamily: fonts.Medium,
  },
  resendLink: {
    color: Colors.primary,
    fontFamily: fonts.Medium,
  },
});
