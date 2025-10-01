import { Button, FlatList, StyleSheet, Text, TouchableOpacity, View, SafeAreaView } from 'react-native';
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
    <SafeAreaView style={gStyle.safeAreaContainer}>
      <View style={{ paddingHorizontal: Metrix.HorizontalSize(20) }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: Metrix.VerticalSize(16),
            position: 'relative',
          }}>
          <TouchableOpacity 
            onPress={()=>NavigationService.openDrawer()}
            style={{
              position: 'absolute',
              left: 0,
              zIndex: 1,
            }}>
            <Icons.FontAwesome name={'bars'} size={Metrix.customFontSize(22)} color={Colors.white} />
          </TouchableOpacity>
          <View>
            <Text style={styles.titleText}>Settings</Text>
          </View>
          <TouchableOpacity
            style={{
              position: 'absolute',
              right: 0,
            }}>
            <Icons.FontAwesome name={'bell'} size={Metrix.customFontSize(22)} color={Colors.white} />
          </TouchableOpacity>
        </View>

        <View style={{marginVertical: Metrix.VerticalSize(20)}}>
          {profileData?.map(item => (
              <RowCard key={item.id} data={item} />
            ))}
        </View>

      </View>
    </SafeAreaView>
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
