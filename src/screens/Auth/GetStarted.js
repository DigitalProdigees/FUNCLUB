/* eslint-disable react-native/no-inline-styles */

import {
  View,
  Text,
  ImageBackground,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Image,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import React from 'react';
import gStyle from '../styles';
import {Colors, Images, Metrix, NavigationService} from '../../config';
import {fonts} from '../../config/Constants';
import {AuthScreensTitle, Button} from '../../components';

const GetStarted = () => {
  return (
    <SafeAreaView style={gStyle.safeAreaImgBg}>
      <StatusBar backgroundColor={'transparent'} translucent={true} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <Image
          style={{height: Metrix.VerticalSize(500), width: '100%'}}
          source={Images.getStarted}
          resizeMode={'cover'}
        />

        <View
          style={{
            marginTop: Metrix.VerticalSize(30),
            paddingHorizontal: Metrix.HorizontalSize(20),
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <View style={{paddingHorizontal: Metrix.HorizontalSize(10)}}>
            <AuthScreensTitle
              title={'Getting Excited?'}
              titleStyle={{
                fontSize: Metrix.customFontSize(42),
                textAlign: 'justify',
              }}
              description={
                <>
                  This Weekend Enjoy as much as you can with your friends and
                  family with
                  {'\n'}
                  <Text style={{color: '#FF6565'}}>FunClub</Text>
                </>
              }
            />
          </View>
          <View
            style={{width: '100%', marginVertical: Metrix.VerticalSize(30)}}>
            <Button
              buttonText={'Get Started'}
              onPress={() => NavigationService.navigate('SignUp')}
            />
          </View>

          <View style={styles.alreadyUserContainer}>
            <Text style={styles.alreadyUserText}>Already a User?</Text>
            <TouchableOpacity
              onPress={() => NavigationService.navigate('Login')}>
              <Text style={styles.loginHereText}> Login here</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default GetStarted;

const styles = StyleSheet.create({
  text: {
    width: '20%',
    fontSize: 15,
    color: Colors.white,
    fontWeight: 'bold',
  },
  btnContainer: {
    marginTop: Metrix.VerticalSize(30),
    paddingHorizontal: Metrix.HorizontalSize(30),
  },
  loginTextContainer: {
    marginVertical: Metrix.VerticalSize(20),
    marginBottom: Metrix.VerticalSize(50),
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginText: {
    fontFamily: fonts.Medium,
    fontSize: Metrix.customFontSize(14),
  },
  alreadyUserContainer: {
    flexDirection: 'row',
    marginBottom: Metrix.VerticalSize(25),
  },
  alreadyUserText: {color: Colors.white, fontFamily: fonts.Medium},
  loginHereText: {color: Colors.primary, fontFamily: fonts.Medium},
});
