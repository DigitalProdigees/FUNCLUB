import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import React, {memo} from 'react';
import {Colors, Metrix, NavigationService} from '../config';
import {Icons} from '../config';
import gStyle from '../screens/styles';
import {fonts} from '../config/Constants';

function Header({
  back,
  plus = false,
  transparent = false,
  title,
  right = null,
  left = null,
  onPressPlus,
  onBackPress = () => NavigationService?.goBack(),
}) {
  return (
    <SafeAreaView style={{marginTop: Metrix.VerticalSize(30)}}>
      <View
        style={
          back || title || plus
            ? {...styles.container, backgroundColor: Colors.appBgColor}
            : {}
        }>
        {back ? (
          <TouchableOpacity
            style={gStyle.shadowContainer}
            activeOpacity={0.6}
            onPress={onBackPress}>
            <Icons.Entypo
              name={'chevron-thin-left'}
              size={Metrix.customFontSize(14)}
              color={Colors.black}
            />
          </TouchableOpacity>
        ) : left ? (
          left
        ) : (
          <View />
        )}

        {title && (
          <View>
            <Text style={styles.titleText}>{title}</Text>
          </View>
        )}

        {plus ? (
          <TouchableOpacity
            style={gStyle.shadowContainer}
            activeOpacity={0.6}
            onPress={onPressPlus}>
            <Icons.Feather
              name={'plus'}
              size={Metrix.customFontSize(18)}
              color={Colors.secondary}
            />
          </TouchableOpacity>
        ) : right ? (
          right
        ) : (
          <View />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
    flexDirection: 'row',
    marginTop: -19,
    justifyContent: 'space-between',
    paddingHorizontal: Metrix.HorizontalSize(20),
    alignItems: 'center',
  },
  titleText: {
    fontFamily: fonts.Medium,
    fontSize: Metrix.customFontSize(24),
    color: Colors.primary,
  },
  bellIcon: {
    paddingHorizontal: Metrix.HorizontalSize(8),
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
});

export default memo(Header);
