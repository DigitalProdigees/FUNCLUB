import { View, Text,TouchableOpacity, StyleSheet } from 'react-native'
import React, { memo } from 'react'
import { Colors, Metrix } from '../config'
import { fonts } from '../config/Constants'

const Tabs = ({tabs, selected=0, setSelectedTab}) => {
  return (
    <View style={styles.tabContainer}>
       
        {
            tabs?.map((val,ind)=>(
                <TouchableOpacity activeOpacity={0.7} onPress={()=>setSelectedTab(ind)} style={{...styles.tab, backgroundColor: selected == ind ? Colors.white : 'transparent'}}>
                    <Text style={{...styles.tabText, color: selected == ind ? Colors.secondary : Colors.textLightColor,}}>{val}</Text>
                </TouchableOpacity>
            ))
        }
    </View>
  )
}

export default memo(Tabs);
const styles = StyleSheet.create({
  tabContainer: {
    backgroundColor: Colors.tabInactiveColor,
    borderRadius: 8,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  tab: {
    width: "48%",
    paddingVertical: Metrix.VerticalSize(8),
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
    marginHorizontal: Metrix.HorizontalSize(3),
    marginVertical: Metrix.VerticalSize(3),
  },
  tabText: { fontSize: Metrix.customFontSize(14), fontFamily: fonts.Medium },
});