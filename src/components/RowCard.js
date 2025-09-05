import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Colors, Icons, Metrix } from '../config';
import { fonts } from '../config/Constants';

const RowCard = ({data}) => {
    return (
      <TouchableOpacity
        onPress={data?.onPress}
        activeOpacity={0.7}
        style={styles.rowContainer}>
        <Text style={styles.rowTitle}>{data?.name}</Text>
  
        <Icons.AntDesign name={'right'} color={Colors.white} size={Metrix.customFontSize(18)} />
  
      </TouchableOpacity>
    );
  };
export default RowCard;

const styles = StyleSheet.create({
    rowContainer: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-between', 
        alignItems: 'center',
        paddingVertical: Metrix.VerticalSize(10),
        paddingHorizontal: Metrix.HorizontalSize(20),
        borderWidth: 1, 
        borderColor: Colors.primary,
        borderRadius: 10,
        borderStyle: 'dashed',
        backgroundColor: Colors.secondary,
        marginVertical: Metrix.VerticalSize(10),
      },
      rowTitle: {
        color: Colors.white,
        fontFamily: fonts.Bold,
        fontSize: Metrix.customFontSize(16),
      },
})