/* eslint-disable react/no-unstable-nested-components */
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import React from 'react';
import {Colors, Icons, Images, Metrix, NavigationService} from '../../config';
import gStyle from '../styles';
import {fonts} from '../../config/Constants';
import {DottedCard, Header, PostCard, Button} from '../../components';

const AddNewPost = () => {
  // Handler for bell icon press
  const handleBellPress = () => {
    // Add your notification functionality here
    console.log('Bell icon pressed');
    // Example: NavigationService.navigate('Notifications');
  };

  // Bell icon component using custom image
  const BellIcon = () => (
    <TouchableOpacity activeOpacity={0.6} onPress={handleBellPress}>
      <Image
        source={Images.bell}
        style={styles.bellIconImage}
        resizeMode={'contain'}
      />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={gStyle.safeAreaContainer}>
      <StatusBar backgroundColor={Colors.appBgColor} />
      <Header back={true} title={'Add New Post'} right={<BellIcon />} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{paddingHorizontal: Metrix.HorizontalSize(20)}}>
          <View style={{marginVertical: Metrix.VerticalSize(0)}}>
            <PostCard />
          </View>

          <View>
            <Text style={{color: Colors.white, fontFamily: fonts.Light}}>
              Social Media
            </Text>
            <DottedCard
              onPress={() => NavigationService.navigate('A')}
              cardStyle={{
                justifyContent: 'center',
                paddingVertical: Metrix.VerticalSize(20),
                marginTop: Metrix.VerticalSize(10),
                alignItems: 'center',
              }}
              children={
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <TouchableOpacity
                    onPress={() => {}}
                    style={{
                      justifyContent: 'center',
                      alignItems: 'center',
                      height: Metrix.VerticalSize(30),
                      width: Metrix.VerticalSize(30),
                      borderRadius: 30,
                      backgroundColor: Colors.primary,
                    }}>
                    <Icons.Entypo
                      name={'folder'}
                      size={Metrix.customFontSize(18)}
                      color={Colors.white}
                    />
                  </TouchableOpacity>
                  <Text style={{color: Colors.white, fontFamily: fonts.Medium}}>
                    {'   '}Attach File (3mb max)
                  </Text>
                </View>
              }
            />
          </View>
        </View>
      </ScrollView>
      <View
        style={{
          paddingHorizontal: Metrix.HorizontalSize(20),
          position: 'absolute',
          bottom: Metrix.VerticalSize(30),
          width: '100%',
          zIndex: 10,
          marginTop: Metrix.VerticalSize(30),
        }}>
        <Button
          buttonText={'Add Title & Description'}
          onPress={() => NavigationService.navigate('AddTitleAndDesciption')}
        />
      </View>
    </SafeAreaView>
  );
};

export default AddNewPost;

const styles = StyleSheet.create({
  titleText: {
    fontFamily: fonts.Medium,
    fontSize: Metrix.customFontSize(20),
    color: Colors.primary,
  },
  bellIconImage: {
    width: Metrix.VerticalSize(29),
    height: Metrix.VerticalSize(29),
  },
});
