import {
  Button,
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  SafeAreaView,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import React from 'react';
import {Colors, Icons, Metrix, NavigationService} from '../../config';
import gStyle from '../styles';
import {fonts} from '../../config/Constants';
import {PostCard, RowCard} from '../../components';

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
    onPress: () => {
      NavigationService.navigate('UserVerification');
    },
  },
  {
    id: '3',
    name: 'My Events',
    onPress: () => NavigationService.navigate('MyEvents'),
  },
  {
    id: '4',
    name: 'My Contest',
    onPress: () => NavigationService.navigate('MyContest'),
  },
  {
    id: '5',
    name: 'My Booked Events',
    onPress: () => NavigationService.navigate('BookedEvents'),
  },
  {
    id: '6',
    name: 'Participated Contest',
    onPress: () => NavigationService.navigate('ParticipatedContests'),
  },
];
const Profile = () => {
  const insets = useSafeAreaInsets();
  
  return (
    <SafeAreaView style={gStyle.safeAreaContainer}>
      {/* Fixed Header */}
      <View style={[styles.headerContainer, {paddingTop: insets.top +0}]}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingHorizontal: Metrix.HorizontalSize(20),
            paddingTop: 20,
          }}>
          <TouchableOpacity onPress={() => NavigationService.openDrawer()}>
            <Icons.FontAwesome
              name={'bars'}
              size={Metrix.customFontSize(22)}
              color={Colors.white}
            />
          </TouchableOpacity>
          <View>
            <Text style={styles.titleText}>Profile</Text>
          </View>
          <TouchableOpacity>
            <Icons.FontAwesome
              name={'bell'}
              size={Metrix.customFontSize(22)}
              color={Colors.white}
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Scrollable Content */}
      <ScrollView
        style={[styles.scrollContainer, {marginTop: insets.top + 20}]}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: Metrix.VerticalSize(130)}}>
        <View style={{paddingHorizontal: Metrix.HorizontalSize(20)}}>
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

            <View style={{marginVertical: Metrix.VerticalSize(20)}}>
              {profileData?.map(item => (
                <RowCard key={item.id} data={item} />
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Profile;

const styles = StyleSheet.create({
  titleText: {
    fontFamily: fonts.Medium,
    fontSize: Metrix.customFontSize(20),
    color: Colors.primary,
  },
  headerContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
  },
  scrollContainer: {
    flex: 1,
    marginTop: 80, // Adjust this value based on header height
  },
});
