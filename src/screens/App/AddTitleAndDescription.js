/* eslint-disable react/no-unstable-nested-components */

/* eslint-disable no-undef */

import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import {Colors, Icons, Metrix, NavigationService} from '../../config';
import gStyle from '../styles';
import {fonts} from '../../config/Constants';
import {
  DottedCard,
  Header,
  PostCard,
  Button,
  TextField,
} from '../../components';

const AddTitleAndDescription = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [link, setLink] = useState('');
  const [tags, setTags] = useState('');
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
    <View style={gStyle.imgBg}>
      <Header back={true} title={'Add New Post'} right={<BellIcon />} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{paddingHorizontal: Metrix.HorizontalSize(20)}}>
          <View style={{marginVertical: Metrix.VerticalSize(0)}}>
            <PostCard />
          </View>

          <View
            style={{
              marginVertical: Metrix.VerticalSize(20),
              paddingBottom: Metrix.VerticalSize(80),
              marginTop: -20,
            }}>
            <View style={{marginTop: Metrix.VerticalSize(20)}}>
              <Text style={{color: Colors.white, fontFamily: fonts.Light}}>
                Add Title
              </Text>
              <TextField
                value={title}
                onChangeText={text => setTitle(text)}
                placeholder={'Hello World'}
                style={{marginTop: Metrix.VerticalSize(10)}}
              />
            </View>

            <View style={{marginTop: Metrix.VerticalSize(20)}}>
              <Text style={{color: Colors.white, fontFamily: fonts.Light}}>
                Add Description
              </Text>
              <TextField
                multiline={true}
                value={description}
                onChangeText={text => setDescription(text)}
                placeholder={'Type here..'}
                style={{
                  marginTop: Metrix.VerticalSize(10),
                  height: Metrix.VerticalSize(100),
                }}
              />
            </View>

            <View style={{marginTop: Metrix.VerticalSize(20)}}>
              <Text style={{color: Colors.white, fontFamily: fonts.Light}}>
                Add Link (Optional)
              </Text>
              <TextField
                value={link}
                onChangeText={text => setLink(text)}
                placeholder={'Add link'}
                style={{marginTop: Metrix.VerticalSize(10)}}
              />
            </View>
            <View style={{marginTop: Metrix.VerticalSize(20)}}>
              <Text style={{color: Colors.white, fontFamily: fonts.Light}}>
                Add Tags (max 5)
              </Text>
              <TextField
                value={tags}
                onChangeText={text => setTags(text)}
                placeholder={'Business, coach, finance, money, power'}
              />
            </View>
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
        <Button buttonText={'Publish Post'} onPress={() => {}} />
      </View>
    </View>
  );
};

export default AddTitleAndDescription;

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
