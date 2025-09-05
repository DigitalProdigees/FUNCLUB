import { View,StyleSheet, TouchableOpacity, Image } from 'react-native'
import React, { memo } from 'react';
import gStyle from '../screens/styles';
import { Colors, Icons, Images, Metrix } from '../config';
import TextField from './TextField';

const SearchTextField = () => {
  return (
    <View style={{}}>
        <View style={styles.searchIconStyle}>
            <Icons.EvilIcons name={'search'} size={Metrix.customFontSize(20)} color={Colors.lighGray} />
        </View>
        <TextField 
            placeholder={'Search'}
            style={{...gStyle.shadowContainer, borderWidth: 0, paddingLeft: Metrix.HorizontalSize(36)}}
        />
        <View style={styles.settingsIconStyle}>
            <View style={styles.searchIconLine} />
            <TouchableOpacity activeOpacity={0.6}>
                <Image source={Images.settings} resizeMode={'contain'} style={styles.settingImageStyle} />
            </TouchableOpacity>
        </View>
  </View>
  )
}

export default memo(SearchTextField);

const styles = StyleSheet.create({
    searchIconStyle: {
        position: "absolute",
        zIndex: 100,
        top: Metrix.VerticalSize(24),
        left: Metrix.HorizontalSize(15),
      },
      searchIconLine: {
        width: 1,
        height: "100%",
        marginRight: Metrix.HorizontalSize(5),
        backgroundColor: Colors.lighGray,
      },
      settingsIconStyle: {
        flexDirection: "row",
        position: "absolute",
        zIndex: 100,
        top: Metrix.VerticalSize(24),
        right: Metrix.HorizontalSize(15),
      },
      settingImageStyle: {
        height: Metrix.VerticalSize(20),
        width: Metrix.VerticalSize(20),
        marginLeft: Metrix.HorizontalSize(5),
      },
})