/* eslint-disable react/no-unstable-nested-components */
import React, {memo} from 'react';
import {
  StyleSheet,
  View,
  TouchableOpacity,
  Platform,
  Image,
} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {
  AppData,
  Colors,
  Images,
  Metrix,
  NavigationService,
  Icons,
} from '../config';
import {Home, Events, Profile, Contests} from '../screens';

const BottomTabs = () => {
  const Tab = createBottomTabNavigator();
  const tabs = [
    {
      id: '1',
      name: 'Home',
      component: Home,
    },
    {
      id: '2',
      name: 'Profile',
      component: Profile,
    },
    {
      id: '3',
      name: 'Events',
      component: Events,
    },
    {
      id: '5',
      name: 'Contests',
      component: Contests,
    },
  ];

  return (
    <>
      <Tab.Navigator
        tabBar={props => {
          return (
            <View
              style={{
                ...styles.tabContainer,
                ...styles.shadow,
              }}>
              {props.state.routes.map((val, index) => (
                <TouchableOpacity
                  key={index.toString()}
                  onPress={() => {
                    props.navigation.navigate(val.name);
                  }}
                  // eslint-disable-next-line react-native/no-inline-styles
                  style={{
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: Metrix.VerticalSize(15),
                    backgroundColor: Colors.secondary,
                    borderRadius: 100,
                  }}>
                  <Image
                    source={
                      props.state.index == index
                        ? AppData.images[index + 'w']
                        : AppData.images[index + 'b']
                    }
                    resizeMode={'contain'}
                    style={styles.tabItemImageStyle}
                  />
                </TouchableOpacity>
              ))}
              {/* Floating Plus Button overlaying the tab bar (Home, Events, Contests) */}
              {(props.state.routes[props.state.index]?.name === 'Home' ||
                props.state.routes[props.state.index]?.name === 'Events' ||
                props.state.routes[props.state.index]?.name === 'Contests') && (
                <TouchableOpacity
                  onPress={() => {
                    const active = props.state.routes[props.state.index]?.name;
                    let routeName = 'AddNewPost';
                    if (active === 'Events') {
                      routeName = 'AddNewEvent';
                    } else if (active === 'Contests') {
                      routeName = 'EnterContest';
                    }
                    NavigationService.navigate(routeName);
                  }}
                  style={styles.plusButton}
                  activeOpacity={0.9}>
                  <Icons.Entypo
                    name={'plus'}
                    size={Metrix.customFontSize(32)}
                    color={Colors.black}
                  />
                </TouchableOpacity>
              )}
            </View>
          );
        }}
        screenOptions={({route}) => ({
          headerShown: false,
          style: {
            borderTopWidth: 0,
            elevation: 0,
            ...styles.shadow,
          },
          keyboardHidesTabBar: true,
        })}>
        {tabs?.map(val => (
          <Tab.Screen
            key={val?.id}
            name={val?.name}
            component={val?.component}
          />
        ))}
      </Tab.Navigator>
    </>
  );
};

const styles = StyleSheet.create({
  tabContainer: {
    height: Metrix.VerticalSize(90),
    paddingHorizontal: Metrix.HorizontalSize(10),
    alignItems: 'center',
    backgroundColor: Colors.appBgColor,

    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    borderWidth: 0.2,
    borderBottomWidth: 0,
    borderColor: 'red',
    zIndex: 1,
  },
  tabItemImageStyle: {
    width: Metrix.VerticalSize(22),
    height: Metrix.VerticalSize(22),
  },
  plusButton: {
    position: 'absolute',
    top: -Metrix.VerticalSize(25),
    left: '53%',
    transform: [{translateX: -Metrix.VerticalSize(25)}],
    height: Metrix.VerticalSize(50),
    width: Metrix.VerticalSize(50),
    borderRadius: Metrix.VerticalSize(25),
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 12,
    zIndex: 10,
  },
});

export default memo(BottomTabs);
