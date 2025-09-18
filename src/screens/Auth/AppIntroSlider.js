/* eslint-disable react-native/no-inline-styles */

import {Image, StatusBar, StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import gStyle from '../styles';
import {Colors, Images, Metrix, NavigationService} from '../../config';
import {AuthScreensTitle, Button} from '../../components';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {fonts} from '../../config/Constants';
import AsyncStorage from '@react-native-async-storage/async-storage';

const data = [
  {
    id: '1',
    title: 'Engage with your Friends & Family',
    description:
      'Interact with your loved ones by commenting on their posts, sharing their content with others and give them a Fire Like',
    image: Images.slide3,
  },
  {
    id: '2',
    title: 'Engage with your Friends & Family',
    description:
      'Interact with your loved ones by commenting on their posts, sharing their content with others and give them a Fire Like',
    image: Images.slide1,
  },
  {
    id: '3',
    title: 'Engage with your Friends & Family',
    description:
      'Interact with your loved ones by commenting on their posts, sharing their content with others and give them a Fire Like',
    image: Images.slide2,
  },
];

const AppIntroSlider = () => {
  const [index, setIndex] = useState(0);

  const skip = async () => {
    // Mark onboarding as completed
    await AsyncStorage.setItem('onboarding_completed', 'true');
    NavigationService.navigate('Login');
  };
  const showSkip = data[index].id !== '1';
  return (
    <View style={gStyle.imgBg}>
      <StatusBar backgroundColor={Colors.appBgColor} />
      <View
        style={{
          paddingHorizontal: Metrix.HorizontalSize(20),
          marginTop: Metrix.VerticalSize(50),
        }}>
        <View
          style={{height: 5, borderRadius: 5, backgroundColor: '#FF9B9B7D'}}>
          <View
            style={{
              height: 5,
              borderRadius: 5,
              width: (index + 1) * 25 + '%',
              backgroundColor: Colors.primary,
            }}
          />
        </View>
        <View style={{marginTop: Metrix.VerticalSize(30)}}>
          <AuthScreensTitle
            titleStyle={{
              textAlign: 'left',
              fontSize: Metrix.customFontSize(35),
            }}
            descStyle={{
              textAlign: 'left',
              fontSize: Metrix.customFontSize(18),
            }}
            description={data[index].description}
            title={data[index].title}
          />
        </View>
      </View>
      <View style={{height: Metrix.VerticalSize(450)}}>
        <Image
          source={data[index].image}
          resizeMode={'cover'}
          style={{height: '100%', width: '100%'}}
        />
      </View>

      <View
        style={{
          paddingHorizontal: Metrix.HorizontalSize(20),
          marginTop: Metrix.VerticalSize(10),
          flexDirection: 'row',
          justifyContent: showSkip ? 'space-between' : 'flex-end',
          alignItems: 'center',
        }}>
        {showSkip && (
          <TouchableOpacity onPress={skip}>
            <Text style={{color: Colors.primary, fontFamily: fonts.Medium}}>
              Skip for Now
            </Text>
          </TouchableOpacity>
        )}

        <View style={{width: '50%'}}>
          <Button
            buttonText={'Next'}
            onPress={async () => {
              if (index == 2) {
                // Mark onboarding as completed when user finishes all slides
                await AsyncStorage.setItem('onboarding_completed', 'true');
                NavigationService.navigate('GetStarted');
              } else {
                setIndex(index + 1);
              }
            }}
            btnStyle={{paddingVertical: Metrix.VerticalSize(15)}}
          />
        </View>
      </View>
    </View>
  );
};

export default AppIntroSlider;

const styles = StyleSheet.create({});
