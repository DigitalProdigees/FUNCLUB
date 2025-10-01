/* eslint-disable prettier/prettier */
import {createDrawerNavigator} from '@react-navigation/drawer';
import React, {memo, useEffect, useState} from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {
  AppData,
  Colors,
  Icons,
  Images,
  Metrix,
  NavigationService,
  auth,
} from '../config';
import {fonts} from '../config/Constants';
import globalStyling from '../screens/styles';
import BottomTabs from './BottomTabs';
import {useDrawerStatus} from '@react-navigation/drawer';
import {Button, RowCard} from '.';
import {AuthAction} from '../redux/Actions';
import {signOut} from 'firebase/auth';
import Toast from 'react-native-toast-message';
import {ToastSuccess} from '../config/Constants';

const Drawer = createDrawerNavigator();

const {drawerData, socialIcons} = AppData;

const DrawerComponent = ({}) => {
  return (
    <Drawer.Navigator
      drawerContent={props => <CustomDrawer {...props} />}
      screenOptions={{
        headerShown: false,
        overlayColor: 'rgba(20, 20, 20, 0.8)',
        drawerStyle: {width: '70%'},
        swipeEnabled: true,
      }}
      initialRouteName="BottomTabs">
      <Drawer.Screen
        options={{
          headerShown: false,
        }}
        name="BottomTabs"
        component={BottomTabs}
      />
    </Drawer.Navigator>
  );
};

const CustomDrawer = ({}) => {
  const dispatch = useDispatch();
  const user = useSelector(state => state?.AuthReducer?.user);

  const logout = async () => {
    try {
      // Sign out from Firebase
      await signOut(auth);
      
      // Clear Redux state
      dispatch(AuthAction.ClearRedux());
      
      // Show success message
      Toast.show(ToastSuccess('Logged out successfully'));
      
      // Navigate to Auth stack
      NavigationService.resetStack('AuthStack');
    } catch (error) {
      // Even if Firebase logout fails, clear Redux and navigate
      dispatch(AuthAction.ClearRedux());
      NavigationService.resetStack('AuthStack');
    }
  };

  return (
    <SafeAreaView style={styles.drawerContainer}>
      {useDrawerStatus() == 'open' && (
        <TouchableOpacity
          onPress={() => NavigationService.closeDrawer()}
          style={{
            position: 'absolute',
            zIndex: 1000,
            right: -10,
            top: 80,
            justifyContent: 'center',
            alignItems: 'center',
            height: Metrix.VerticalSize(50),
            width: Metrix.VerticalSize(50),
            borderRadius: 50,
            backgroundColor: Colors.primary,
          }}>
          <Icons.Entypo
            name={'cross'}
            size={Metrix.customFontSize(32)}
            color={Colors.white}
          />
        </TouchableOpacity>
      )}
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{paddingHorizontal: Metrix.HorizontalSize(20)}}>
          {/* <View style={styles.drawerCloseBtnContainer}>
            <TouchableOpacity
              style={styles.closeBtn}
              onPress={() => NavigationService.closeDrawer()}
              activeOpacity={0.7}>
              <Icons.FontAwesome
                name={'close'}
                size={Metrix.customFontSize(28)}
                color={Colors.white}
              />
            </TouchableOpacity>
          </View> */}

          <View style={{justifyContent: 'center', alignItems: 'center'}}>
            <View style={styles.userProfileImageContainer}>
              <Image
                source={Images.logo}
                resizeMode={'contain'}
                style={styles.profileImage}
              />
            </View>
          </View>

          <View style={{marginVertical: Metrix.VerticalSize(20)}}>
            {drawerData?.map(item => (
              <RowCard key={item.id} data={item} />
            ))}
          </View>

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-around',
              alignItems: 'center',
            }}>
            {socialIcons?.map(val => (
              <TouchableOpacity
                key={val?.id}
                onPress={() => val?.onPress}
                style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  height: Metrix.VerticalSize(40),
                  width: Metrix.VerticalSize(40),
                  borderRadius: 12,
                  backgroundColor: Colors.primary,
                }}>
                {val?.id == '5' ? (
                  <Icons.Ionicons
                    name={val?.name}
                    size={Metrix.customFontSize(24)}
                    color={Colors.white}
                  />
                ) : (
                  <Icons.FontAwesome
                    name={val?.name}
                    size={Metrix.customFontSize(24)}
                    color={Colors.white}
                  />
                )}
              </TouchableOpacity>
            ))}
          </View>

          <View
            style={{
              marginTop: Metrix.VerticalSize(40),
              paddingHorizontal: Metrix.HorizontalSize(40),
            }}>
            <Button
              onPress={logout}
              textStyle={{color: Colors.white}}
              buttonText={'Logout'}
              btnStyle={{
                paddingVertical: Metrix.VerticalSize(10),
                backgroundColor: Colors.secondary,
                borderWidth: 1,
                borderColor: Colors.white,
                borderStyle: 'dashed',
                borderRadius: 12,
              }}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default memo(DrawerComponent);

export const styles = StyleSheet.create({
  drawerContainer: {
    flex: 1,
    backgroundColor: Colors.appBgColor,
    justifyContent: 'center',
    alignItems: 'center',
  },
  drawerCloseBtnContainer: {marginTop: Metrix.VerticalSize(40)},
  closeBtn: {
    width: Metrix.VerticalSize(30),
    height: Metrix.VerticalSize(30),
  },
  userProfileImageContainer: {
    marginTop: Metrix.VerticalSize(40),
    width: Metrix.VerticalSize(120),
    height: Metrix.VerticalSize(120),
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileImage: {width: '100%', height: '100%'},
  iconImage: {
    width: Metrix.VerticalSize(20),
    height: Metrix.VerticalSize(20),
  },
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
});
