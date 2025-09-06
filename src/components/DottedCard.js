import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {Colors, Metrix} from '../config';

const DottedCard = ({
  children,
  onPress = () => {},
  clickable = false,
  cardStyle = {},
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={clickable}
      style={[styles.container, cardStyle]}>
      {children}
    </TouchableOpacity>
  );
};

export default DottedCard;

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    paddingVertical: Metrix.VerticalSize(15),
    paddingHorizontal: Metrix.HorizontalSize(20),
    borderRadius: 10,
    borderStyle: 'dashed',
    borderColor: Colors.primary,
    backgroundColor: Colors.secondary,
  },
});
