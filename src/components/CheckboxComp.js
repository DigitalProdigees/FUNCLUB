import { Text, TouchableOpacity, StyleSheet } from 'react-native'
import React, {memo} from 'react';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { Colors, Metrix } from '../config';
import { fonts } from '../config/Constants';

const CheckboxComp = ({checked=false, onPress=()=>{}, title}) => {
  return (
    <TouchableOpacity style={styles.container} activeOpacity={0.6} onPress={onPress}>
        <MaterialCommunityIcons name={checked ? 'checkbox-marked' : 'checkbox-blank-outline'} size={Metrix.customFontSize(22)} color={ checked ? Colors.primary : Colors.secondary } />
        <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  )
}

export default memo(CheckboxComp);

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    text: {
        fontFamily: fonts.RobotoLight,
        color: Colors.black,
        fontSize: Metrix.customFontSize(14),
        marginLeft: Metrix.HorizontalSize(5)
    }
})