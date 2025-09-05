import { Image, StyleSheet, Text } from 'react-native'
import React from 'react'
import { Colors, Metrix } from '../config';
import { fonts } from '../config/Constants';


const AuthScreensTitle = ({ title, titleStyle = {}, descStyle = {}, description, image }) => {
  return (
    <>
      {image && <Image resizeMode={'contain'} style={styles.image} source={image} />}
      <Text style={[styles.title, titleStyle]}>{title}</Text>
      <Text style={[styles.desc, descStyle]}>{description}</Text>
    </>
  )
}

export default AuthScreensTitle;

const styles = StyleSheet.create({
  title: {
    fontFamily: fonts.Medium,
    fontSize: Metrix.customFontSize(32),
    color: Colors.primary,
    textAlign: 'center'
  },
  desc: {
    fontFamily: fonts.Light,
    fontSize: Metrix.customFontSize(18),
    marginTop: Metrix.VerticalSize(10),
    color: Colors.white,
    textAlign: 'center'
  },
  image: {
    height: Metrix.VerticalSize(100),
    width: Metrix.VerticalSize(100),
    marginBottom: Metrix.VerticalSize(10)
  }
})