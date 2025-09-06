/* eslint-disable prettier/prettier */
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import gStyle from '../styles';
import {Header} from '../../components';
import {Colors, Metrix} from '../../config';
import {fonts} from '../../config/Constants';

const lorem =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.';

const PrivacyPolicy = () => {
  return (
    <View style={gStyle.container}>
      <Header back={true} title={'Privacy Policy'} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: Metrix.HorizontalSize(20),
          paddingVertical: Metrix.VerticalSize(10),
          paddingBottom: Metrix.VerticalSize(120),
        }}>
        <Text style={styles.text}>{lorem + lorem + lorem}</Text>
      </ScrollView>

      <View
        style={{
          position: 'absolute',
          bottom: Metrix.VerticalSize(30),
          width: '100%',
          paddingHorizontal: Metrix.HorizontalSize(20),
        }}>
        <TouchableOpacity
          activeOpacity={0.9}
          style={{
            backgroundColor: Colors.primary,
            borderRadius: 16,
            paddingVertical: Metrix.VerticalSize(16),
            alignItems: 'center',
          }}>
          <Text style={{color: Colors.black, fontFamily: fonts.Bold}}>
            Agree
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default PrivacyPolicy;

const styles = StyleSheet.create({
  text: {
    color: Colors.textLightGray,
    fontFamily: fonts.Light,
    fontSize: Metrix.customFontSize(14),
    lineHeight: Metrix.VerticalSize(24),
  },
});
