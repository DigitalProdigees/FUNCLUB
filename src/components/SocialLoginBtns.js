/* eslint-disable prettier/prettier */
import {
  Image,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import {Colors, Images, Metrix} from '../config';

const SocialLoginBtns = ({googleLogin, appleLogin}) => {
  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
      }}>
      <TouchableOpacity style={styles.circularContainer} onPress={googleLogin}>
        <Image
          source={Images.google}
          resizeMode={'contain'}
          style={{
            height: Metrix.VerticalSize(30),
            width: Metrix.VerticalSize(30),
          }}
        />
      </TouchableOpacity>
      {Platform.OS == 'ios' && (
        <TouchableOpacity onPress={appleLogin} style={styles.circularContainer}>
          <Image
            source={Images.apple}
            resizeMode={'contain'}
            style={{
              height: Metrix.VerticalSize(30),
              width: Metrix.VerticalSize(30),
              left:-1
            }}
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

export default SocialLoginBtns;

const styles = StyleSheet.create({
  circularContainer: {
    marginHorizontal: Metrix.HorizontalSize(10),
    padding: Metrix.VerticalSize(10),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.secondary,
    borderRadius: Metrix.VerticalSize(100),
    borderWidth: 1,
    borderColor: Colors.primary,
  },
});
