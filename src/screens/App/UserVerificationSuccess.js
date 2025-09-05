import {FlatList, StyleSheet, Text, View, Image} from 'react-native';
import React, {useState} from 'react';
import gStyle from '../styles';
import {DottedCard, Header} from '../../components';
import {Colors, Icons, Metrix} from '../../config';
import {fonts} from '../../config/Constants';

const UserVerificationSuccess = () => {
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
                  height: Metrix.VerticalSize(120),
                  width: Metrix.VerticalSize(120),
                  borderWidth: 5,
                  borderColor: Colors.primary,
                }}>
                <Image
                  resizeMode={'stretch'}
                  style={{width: '100%', height: '100%', borderRadius: 120}}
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
                    {fontSize: Metrix.customFontSize(16), color: Colors.white},
                  ]}>
                  Digital Podigree{' '}
                </Text>
                <Text
                  style={[
                    styles.titleText,
                    {fontSize: Metrix.customFontSize(16)},
                  ]}>
                  digitalprodigee_official
                </Text>
              </View>
            </View>
          </View>
        </View>
      </View>

      <View
        style={{
          marginVertical: Metrix.VerticalSize(20),
          paddingHorizontal: Metrix.HorizontalSize(70),
        }}>
        <Text
          style={[
            styles.titleText,
            {
              fontSize: Metrix.customFontSize(16),
              textAlign: 'center',
              color: Colors.white,
            },
          ]}>
          Congratulations you are now Verified as:{' '}
        </Text>
      </View>
      <View style={{paddingHorizontal: Metrix.HorizontalSize(20)}}>
        <DottedCard
          cardStyle={{borderColor: 'yellow', backgroundColor: 'transparent'}}
          children={
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
                paddingVertical: 6,
              }}>
              <Icons.MaterialIcons
                name={'verified'}
                color={'yellow'}
                size={Metrix.customFontSize(30)}
              />
              <Text
                style={{
                  color: 'yellow',
                  fontFamily: fonts.Medium,
                  fontSize: 20,
                }}>
                {'   '}Public Figure
              </Text>
            </View>
          }
        />
      </View>
    </View>
  );
};

export default UserVerificationSuccess;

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
    color: Colors.white,
    height: Metrix.VerticalSize(55),
    width: Metrix.HorizontalSize(50),
    marginHorizontal: Metrix.HorizontalSize(5),
    borderWidth: 1,
    borderColor: Colors.lighGray,
  },
});
