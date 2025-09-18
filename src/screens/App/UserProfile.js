import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  SafeAreaView,
} from 'react-native';
import React from 'react';
import {Colors, Icons, Images, Metrix, NavigationService} from '../../config';
import gStyle from '../styles';
import {fonts} from '../../config/Constants';
import {Header, PostCard, RowCard, Button} from '../../components';

const profileData = [
  {
    id: '1',
    name: 'Edit Profile',
    onPress: () => {
      NavigationService.navigate('EditProfile');
    },
  },
  {
    id: '2',
    name: 'Verify Account',
    onPress: () => {},
  },
  {
    id: '3',
    name: 'My Events',
    onPress: () => {},
  },
];
const Bar = () => (
  <TouchableOpacity activeOpacity={0.6}>
    <Image source={Images.bar} style={styles.bellIconImage} />
  </TouchableOpacity>
);
const Share = () => (
  <TouchableOpacity activeOpacity={0.6}>
    <Image
      source={Images.share}
      style={styles.bellIconImage}
      resizeMode={'contain'}
    />
  </TouchableOpacity>
);
const UserProfile = () => {
  return (
    <SafeAreaView style={gStyle.safeAreaContainer}>
      <Header left={<Bar />} right={<Share />} title={'Profile'} />
      <View style={{paddingHorizontal: Metrix.HorizontalSize(20)}}>
        <View
          style={{
            marginVertical: Metrix.VerticalSize(20),
            paddingBottom: Metrix.VerticalSize(130),
          }}>
          <View
            style={{
              marginVertical: Metrix.VerticalSize(20),
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <View
              style={{
                borderRadius: 140,
                height: Metrix.VerticalSize(140),
                width: Metrix.VerticalSize(140),
                borderWidth: 5,
                borderColor: Colors.primary,
              }}>
              <Image
                resizeMode={'stretch'}
                style={{width: '100%', height: '100%', borderRadius: 100}}
                source={{
                  uri: 'https://xsgames.co/randomusers/assets/avatars/male/37.jpg',
                }}
              />
            </View>
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'center',
                marginTop: Metrix.VerticalSize(10),
              }}>
              <Text style={[styles.titleText, {color: Colors.white}]}>
                Digital Podigree{' '}
                <Icons.MaterialIcons
                  name={'verified'}
                  color={'yellow'}
                  size={Metrix.customFontSize(22)}
                />
              </Text>
              <Text
                style={[
                  styles.titleText,
                  {fontSize: Metrix.customFontSize(16)},
                ]}>
                digitalprodigee_official
              </Text>
            </View>

            <View
              style={{
                flexDirection: 'row',
                marginVertical: Metrix.VerticalSize(10),
                justifyContent: 'space-around',
                alignItems: 'center',
              }}>
              <TouchableOpacity
                onPress={() => {}}
                style={{marginHorizontal: Metrix.HorizontalSize(20)}}>
                <View style={{justifyContent: 'center', alignItems: 'center'}}>
                  <Text
                    style={[
                      styles.titleText,
                      {
                        color: Colors.white,
                        fontSize: Metrix.customFontSize(18),
                      },
                    ]}>
                    64
                  </Text>
                  <Text
                    style={[
                      styles.titleText,
                      {fontSize: Metrix.customFontSize(16)},
                    ]}>
                    Post
                  </Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => NavigationService.navigate('Followers')}
                style={{marginHorizontal: Metrix.HorizontalSize(20)}}>
                <View style={{justifyContent: 'center', alignItems: 'center'}}>
                  <Text
                    style={[
                      styles.titleText,
                      {
                        color: Colors.white,
                        fontSize: Metrix.customFontSize(18),
                      },
                    ]}>
                    120
                  </Text>
                  <Text
                    style={[
                      styles.titleText,
                      {fontSize: Metrix.customFontSize(16)},
                    ]}>
                    Followers
                  </Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => NavigationService.navigate('Following')}
                style={{marginHorizontal: Metrix.HorizontalSize(20)}}>
                <View style={{justifyContent: 'center', alignItems: 'center'}}>
                  <Text
                    style={[
                      styles.titleText,
                      {
                        color: Colors.white,
                        fontSize: Metrix.customFontSize(18),
                      },
                    ]}>
                    248
                  </Text>
                  <Text
                    style={[
                      styles.titleText,
                      {fontSize: Metrix.customFontSize(16)},
                    ]}>
                    Following
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>
          <View style={{}}>
            <Button
              btnStyle={{
                width: '50%',
                paddingVertical: Metrix.VerticalSize(15),
                alignSelf: 'center',
              }}
              buttonText={'Follow Back'}
            />
          </View>

          <View
            style={{
              height: 1,
              width: '100%',
              backgroundColor: Colors.primary,
              marginVertical: Metrix.VerticalSize(20),
            }}
          />

          <Text
            style={[
              styles.titleText,
              {color: Colors.primary, fontSize: Metrix.customFontSize(18)},
            ]}>
            Bio:{' '}
          </Text>
          <Text
            style={[
              styles.titleText,
              {
                color: Colors.lighGray,
                fontFamily: fonts.Medium,
                fontSize: Metrix.customFontSize(12),
              },
            ]}>
            Lorum Ipsum said to sa scn asdas Lorum Ipsum said to sa scn asdas
            Lorum Ipsum said to sa scn asdas Lorum Ipsum said to sa scn asdas
          </Text>
        </View>
      </View>

      <TouchableOpacity
        onPress={() => NavigationService.navigate('AddNewPost')}
        style={styles.floatingButton}>
        <Icons.Entypo
          name={'plus'}
          size={Metrix.customFontSize(32)}
          color={Colors.black}
        />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default UserProfile;

const styles = StyleSheet.create({
  bellIconImage: {
    width: Metrix.VerticalSize(29),
    height: Metrix.VerticalSize(29),
  },
  titleText: {
    fontFamily: fonts.Medium,
    fontSize: Metrix.customFontSize(20),
    color: Colors.primary,
  },
});
