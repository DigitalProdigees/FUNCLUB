/* eslint-disable prettier/prettier */
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  SafeAreaView,
} from 'react-native';
import React from 'react';
import gStyle from '../styles';
import {DottedCard} from '../../components';
import {Colors, Icons, Metrix, NavigationService} from '../../config';
import {fonts} from '../../config/Constants';

const Row = ({title, onPress}) => (
  <View style={{marginVertical: Metrix.VerticalSize(10)}}>
    <DottedCard
      onPress={onPress}
      cardStyle={{
        borderColor: Colors.primary,
        backgroundColor: Colors.secondary,
      }}
      children={
        <View style={styles.rowInner}>
          <Text style={styles.rowTitle}>{title}</Text>
          <Icons.AntDesign
            name={'right'}
            color={Colors.white}
            size={Metrix.customFontSize(18)}
          />
        </View>
      }
    />
  </View>
);

const SettingsV2 = () => {
  return (
    <SafeAreaView style={gStyle.safeAreaContainer}>
      <View style={{paddingHorizontal: Metrix.HorizontalSize(20)}}>
        <View style={styles.header}>
          <TouchableOpacity 
            activeOpacity={0.7}
            onPress={() => NavigationService.goBack()}
            hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}
            style={{
              position: 'absolute',
              left: 0,
              zIndex: 10,
              padding: 5,
            }}>
            <Icons.Ionicons
              name={'arrow-back'}
              size={Metrix.customFontSize(24)}
              color={Colors.white}
            />
          </TouchableOpacity>
          <View>
            <Text style={styles.titleText}>Settings</Text>
          </View>
          <View />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingVertical: Metrix.VerticalSize(10),
            marginTop: 20,
          }}
          style={styles.mainContainer}>
          <Row title={'Notifications'} onPress={() => {}} />
          <Row title={'Change Password'} onPress={() => {}} />
          <Row title={'About Funclub'} onPress={() => {}} />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default SettingsV2;

const styles = StyleSheet.create({
  mainContainer: {
    marginBottom: Metrix.VerticalSize(40),
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Metrix.VerticalSize(16),
    position: 'relative',
  },
  titleText: {
    fontFamily: fonts.Medium,
    fontSize: Metrix.customFontSize(24),
    color: Colors.primary,
  },
  rowInner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowTitle: {
    color: Colors.white,
    fontFamily: fonts.Medium,
    fontSize: Metrix.customFontSize(16),
  },
});
