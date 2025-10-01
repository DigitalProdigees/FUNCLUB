/* eslint-disable prettier/prettier */
import {StyleSheet, Text, View, SafeAreaView} from 'react-native';
import React from 'react';
import gStyle from '../styles';
import {AuthScreensTitle, Header} from '../../components';
import {Metrix, NavigationService} from '../../config';

const SuccessScreen = ({route}) => {
  setTimeout(() => {
    NavigationService.resetStack('Login');
  }, 2000);
  const {data} = route?.params;
  return (
    <SafeAreaView style={gStyle.safeAreaContainer}>
      <View style={styles.wrapperContainer}>
        <AuthScreensTitle {...data} />
      </View>
    </SafeAreaView>
  );
};

export default SuccessScreen;

const styles = StyleSheet.create({
  wrapperContainer: {
    ...gStyle.imgBg,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Metrix.HorizontalSize(30),
  },
});
