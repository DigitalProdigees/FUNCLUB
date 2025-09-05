import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {Colors, Icons, Metrix} from '../config';
import {fonts} from '../config/Constants';

const PostCard = ({data}) => {
  return (
    <View style={styles.container}>
      <View
        style={{
          paddingHorizontal: Metrix.VerticalSize(15),
          paddingVertical: Metrix.VerticalSize(10),
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <View
            style={{
              height: Metrix.VerticalSize(30),
              width: Metrix.VerticalSize(30),
              borderRadius: 30,
              borderWidth: 1,
              borderColor: Colors.primary,
            }}>
            <Image
              source={{
                uri: 'https://xsgames.co/randomusers/assets/avatars/male/52.jpg',
              }}
              style={{width: '100%', height: '100%', borderRadius: 30}}
            />
          </View>
          <Text
            style={{
              fontFamily: fonts.Medium,
              marginLeft: Metrix.HorizontalSize(10),
              color: Colors.primary,
            }}>
            digitalpodigree!
          </Text>
        </View>
        <Text
          style={{
            fontFamily: fonts.Medium,
            fontSize: Metrix.customFontSize(12),
            marginLeft: Metrix.HorizontalSize(10),
            color: Colors.lighGray,
          }}>
          45 min ago
        </Text>
      </View>
      <TouchableOpacity activeOpacity={0.7}>
        <View style={{height: Metrix.VerticalSize(180), width: '100%'}}>
          <Image
            source={{
              uri: 'https://plus.unsplash.com/premium_photo-1683121126477-17ef068309bc?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGFydHl8ZW58MHx8MHx8fDA%3D',
            }}
            resizeMode={'cover'}
            style={{height: '100%', width: '100%'}}
          />
        </View>
      </TouchableOpacity>
      <View
        style={{
          paddingHorizontal: Metrix.VerticalSize(15),
          paddingVertical: Metrix.VerticalSize(10),
          flexDirection: 'row',
          justifyContent: 'space-around',
          alignItems: 'center',
        }}>
        <TouchableOpacity>
          <Icons.FontAwesome5
            name={'fire'}
            size={Metrix.customFontSize(22)}
            color={Colors.primary}
          />
        </TouchableOpacity>
        <TouchableOpacity>
          <Icons.Feather
            name={'message-circle'}
            size={Metrix.customFontSize(22)}
            color={Colors.primary}
          />
        </TouchableOpacity>
        <TouchableOpacity>
          <Icons.Feather
            name={'send'}
            size={Metrix.customFontSize(22)}
            color={Colors.primary}
          />
        </TouchableOpacity>
        <TouchableOpacity>
          <Icons.Feather
            name={'bookmark'}
            size={Metrix.customFontSize(22)}
            color={Colors.primary}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default PostCard;

const styles = StyleSheet.create({
  container: {
    borderRadius: 18,
    backgroundColor: Colors.secondary,
    marginVertical: Metrix.VerticalSize(15),
  },
});
