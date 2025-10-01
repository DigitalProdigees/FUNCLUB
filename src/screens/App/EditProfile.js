import {FlatList, StyleSheet, Text, View, Image, SafeAreaView, ScrollView, TouchableOpacity} from 'react-native';
import React, {useState} from 'react';
import gStyle from '../styles';
import {Button, TextField} from '../../components';
import {Colors, Icons, Metrix, NavigationService} from '../../config';
import {fonts} from '../../config/Constants';

const EditProfile = () => {
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [bio, setBio] = useState('');
  const [link, setLink] = useState('');
  return (
    <SafeAreaView style={gStyle.safeAreaContainer}>
      {/* Custom Header with centered title */}
      <View style={styles.header}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => NavigationService.goBack()}
          hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}
          style={{
            position: 'absolute',
            left: Metrix.HorizontalSize(20),
            zIndex: 10,
            padding: 5,
          }}>
          <View style={gStyle.shadowContainer}>
            <Icons.Entypo
              name={'chevron-thin-left'}
              size={Metrix.customFontSize(14)}
              color={Colors.black}
            />
          </View>
        </TouchableOpacity>
        <View>
          <Text style={styles.headerTitle}>Edit Profile</Text>
        </View>
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: Metrix.VerticalSize(30)}}>
        <View style={{paddingHorizontal: Metrix.HorizontalSize(20)}}>
          <View style={{marginVertical: Metrix.VerticalSize(10)}}>
          <View style={{paddingBottom: Metrix.VerticalSize(0)}}>
            <View
              style={{
                marginVertical: Metrix.VerticalSize(20),
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <View
                style={{
                  borderRadius: 80,
                  height: Metrix.VerticalSize(80),
                  width: Metrix.VerticalSize(80),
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
                <Text
                  style={[
                    styles.titleText,
                    {fontSize: Metrix.customFontSize(14), color: Colors.white},
                  ]}>
                  Digital Podigree{' '}
                </Text>
                <Text
                  style={[
                    styles.titleText,
                    {fontSize: Metrix.customFontSize(14)},
                  ]}>
                  digitalprodigee_official
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View style={{marginTop: Metrix.VerticalSize(10)}}>
          <Text style={{color: Colors.white, fontFamily: fonts.Light}}>
            Name
          </Text>
          <TextField
            value={name}
            onChangeText={text => setName(text)}
            placeholder={'John Martin'}
            style={{marginTop: Metrix.VerticalSize(10), fontSize: 15}}
          />
        </View>

        <View style={{marginTop: Metrix.VerticalSize(10)}}>
          <Text style={{color: Colors.white, fontFamily: fonts.Light}}>
            User Name
          </Text>
          <TextField
            value={username}
            onChangeText={text => setUsername(text)}
            placeholder={'@username'}
            style={{marginTop: Metrix.VerticalSize(10), fontSize: 15}}
          />
        </View>

        <View style={{marginTop: Metrix.VerticalSize(10)}}>
          <Text style={{color: Colors.white, fontFamily: fonts.Light}}>
            Bio
          </Text>
          <TextField
            value={bio}
            onChangeText={text => setBio(text)}
            placeholder={'Bio'}
            style={{
              marginTop: Metrix.VerticalSize(10),
              fontSize: 15,
            }}
          />
        </View>

        <View style={{marginTop: Metrix.VerticalSize(10)}}>
          <Text
            style={{
              color: Colors.white,
              fontFamily: fonts.Light,
              paddingVertical: 4,
            }}>
            Link
          </Text>
          <TextField
            value={link}
            onChangeText={text => setLink(text)}
            placeholder={'Add Link here'}
            style={{marginTop: Metrix.VerticalSize(10), fontSize: 15}}
          />
        </View>

        <View style={{marginTop: Metrix.VerticalSize(30)}}>
          <Button buttonText={'Save'} />
        </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default EditProfile;

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Metrix.VerticalSize(16),
    marginBottom: 20,
    position: 'relative',
  },
  headerTitle: {
    fontFamily: fonts.Medium,
    fontSize: Metrix.customFontSize(24),
    color: Colors.primary,
  },
  mainContainer: {
    marginBottom: Metrix.VerticalSize(40),
    borderRadius: 12,
  },
  textStyle: {
    color: Colors.textLightGray,
    fontSize: Metrix.customFontSize(14),
    fontFamily: fonts.Regular,
    lineHeight: Metrix.VerticalSize(20),
  },
  titleText: {
    fontFamily: fonts.Medium,
    fontSize: Metrix.customFontSize(20),
    color: Colors.primary,
  },
});
