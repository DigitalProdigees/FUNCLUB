/* eslint-disable prettier/prettier */
import React from 'react';
import {Image, Text, View} from 'react-native';
import {Images} from '../../config';

const SplashScreen = () => {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: 'black',
        paddingVertical: 30,
      }}>
      {/* Centered image container */}
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <Image
          source={Images.iclogo}
          style={{
            width: 300,
            height: 300,
            resizeMode: 'contain',
          }}
        />
      </View>

      {/* Loading text at bottom */}
      <View
        style={{
          alignItems: 'center',
        }}>
        <Text style={{color: '#FF6565'}}>
          Copyright © 2023 FunClub | All Rights Reserved{' '}
        </Text>
      </View>
    </View>
  );
};

export default SplashScreen;
