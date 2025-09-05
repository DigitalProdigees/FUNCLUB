/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import gStyle from '../styles';
import {Header} from '../../components';
import {Colors, Images, Metrix, NavigationService} from '../../config';
import {fonts, maskEmail} from '../../config/Constants';

const ForgotPasswordLinkSent = ({route}) => {
  const email = route?.params?.email ?? '';
  return (
    <View style={gStyle.imgBg}>
      <StatusBar backgroundColor={Colors.appBgColor} />
      <Header back={true} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{flexGrow: 1}}>
        <View
          style={{
            paddingHorizontal: Metrix.HorizontalSize(20),
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <Image
            source={Images.link}
            resizeMode={'contain'}
            style={{
              height: Metrix.VerticalSize(120),
              width: Metrix.VerticalSize(120),
            }}
          />
          <Text
            style={{
              color: Colors.primary,
              fontFamily: fonts.Medium,
              fontSize: Metrix.customFontSize(36),
              marginTop: Metrix.VerticalSize(20),
            }}>
            Forget Password
          </Text>
          <Text
            style={{
              color: Colors.white,
              fontFamily: fonts.Light,
              textAlign: 'center',
              marginTop: Metrix.VerticalSize(15),
              fontSize: Metrix.customFontSize(16),
            }}>
            We already sent a code to your email {maskEmail(email)}.
          </Text>
          <Text
            onPress={() => NavigationService.navigate('Login')}
            style={{
              color: Colors.primary,
              fontFamily: fonts.Medium,
              textAlign: 'center',
              marginTop: Metrix.VerticalSize(10),
              fontSize: Metrix.customFontSize(16),
            }}>
            Click on Link to Reset your Password.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

export default ForgotPasswordLinkSent;

const styles = StyleSheet.create({});
