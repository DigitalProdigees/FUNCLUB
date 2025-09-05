import React, { memo } from 'react';
import { TouchableOpacity, StyleSheet, Text } from 'react-native';
import { Colors, Metrix } from '../config';
import { fonts } from '../config/Constants';


function Button({
  buttonText = "",
  textStyle = {},
  btnStyle = {},
  onPress = () => { },
  shadow = true,
  disabled = false,
  preIcon = null,
  postIcon = null
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      disabled={disabled}
      style={
        shadow ? { ...styles.buttonStyle, ...styles.btnShadow, ...btnStyle } : { ...styles.buttonStyle, ...btnStyle }
      }
      onPress={onPress}
    >
      {preIcon}
      <Text style={{ ...styles.btnTextStyle, ...textStyle }}>{buttonText}</Text>
      {postIcon}
    </TouchableOpacity>
  )
}

export default memo(Button);

const styles = StyleSheet.create({
  buttonStyle: {
    width: '100%',
    paddingHorizontal: Metrix.HorizontalSize(12),
    paddingVertical: Metrix.VerticalSize(20),
    borderRadius: 15,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.primary
  },
  btnShadow: {
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 10,
  },

  btnTextStyle: {
    fontSize: Metrix.customFontSize(16),
    color: Colors.textDarkColor,
    fontFamily: fonts.Medium
  },
});