import { Button, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { Colors, Icons, Metrix, NavigationService } from '../../config';
import gStyle from '../styles';
import { fonts } from '../../config/Constants';
import { RowCard } from '../../components';


const profileData = [
  {
    id: '1',
    name: 'Notifications',
    onPress: ()=>{}
  },
  {
    id: '2',
    name: 'Change Password',
    onPress: ()=>{}
  },
  {
    id: '3',
    name: 'About Funclub',
    onPress: ()=>{}
  },
]

const Settings = () => {
  return (
    <View style={gStyle.imgBg}>
      <View style={{ paddingHorizontal: Metrix.HorizontalSize(20) }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: Metrix.VerticalSize(40),
          }}>
          <TouchableOpacity onPress={()=>NavigationService.openDrawer()}>
            <Icons.FontAwesome name={'bars'} size={Metrix.customFontSize(22)} color={Colors.white} />
          </TouchableOpacity>
          <View>
            <Text style={styles.titleText}>Settings</Text>
          </View>
          <TouchableOpacity>
            <Icons.FontAwesome name={'bell'} size={Metrix.customFontSize(22)} color={Colors.white} />
          </TouchableOpacity>
        </View>

        <View style={{marginVertical: Metrix.VerticalSize(20)}}>
          {profileData?.map(item => (
              <RowCard key={item.id} data={item} />
            ))}
        </View>

      </View>
    </View>
  );
};

export default Settings;

const styles = StyleSheet.create({
  titleText: {
    fontFamily: fonts.Medium,
    fontSize: Metrix.customFontSize(20),
    color: Colors.primary,
  },
});
