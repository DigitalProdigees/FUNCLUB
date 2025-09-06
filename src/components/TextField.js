import React, {memo} from 'react';
import {TextInput, StyleSheet} from 'react-native';
import {Colors, Metrix} from '../config';

function TextField({
  secureTextEntry = false,
  onChangeText = () => {},
  value = '',
  placeholderTextColor = Colors.lighGray,
  style = {},
  multiline = false,
  keyboardType = 'default',
  noOfLines = 1,
  placeholder = '',
  disable = true,
  centered = false, // New prop for center alignment
}) {
  return (
    <>
      <TextInput
        style={{
          ...styles.input,
          // Override padding when centered
          ...(centered && {
            paddingLeft: 5,
            paddingRight: 5,
            textAlign: 'center',
          }),
          ...style,
          textAlignVertical: multiline ? 'top' : 'center',
        }}
        placeholder={placeholder}
        keyboardType={keyboardType}
        value={value}
        numberOfLine={noOfLines}
        multiline={multiline}
        secureTextEntry={secureTextEntry}
        onChangeText={onChangeText}
        placeholderTextColor={placeholderTextColor}
        editable={disable}
      />
    </>
  );
}

export default memo(TextField);

const styles = StyleSheet.create({
  iconStyle: {
    position: 'absolute',
    zIndex: 100,
    top: Metrix.VerticalSize(22),
  },
  input: {
    backgroundColor: Colors.secondary,
    marginTop: Metrix.VerticalSize(10),
    width: '100%',
    height: Metrix.VerticalSize(58),
    fontSize: Metrix.customFontSize(20),
    padding: 5,
    paddingLeft: Metrix.HorizontalSize(20),
    color: Colors.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#FF0F0F1A',
  },
});
