import {ScrollView, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import gStyle from '../styles';
import {DottedCard, Header} from '../../components';
import {Colors, Icons, Metrix} from '../../config';
import {fonts} from '../../config/Constants';

const verifiedBadges = [
  {id: 1, name: 'Public Figure', color: '#FFD400'},
  {id: 2, name: 'Celebrity', color: '#14FF00'},
];

const activityBadges = [{id: 3, name: 'Active FunCluber', color: '#FFD400'}];

const Badges = () => {
  return (
    <View style={gStyle.container}>
      <Header back={true} title={'Badges'} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: Metrix.HorizontalSize(20),
          paddingVertical: Metrix.VerticalSize(40),
        }}
        style={styles.mainContainer}>
        <Text
          style={{
            color: Colors.white,
            fontFamily: fonts.Medium,
          }}>
          Verified Badges:
        </Text>

        <View style={{marginVertical: Metrix.VerticalSize(5)}}>
          {verifiedBadges.map(val => (
            <View
              style={{marginVertical: Metrix.VerticalSize(10)}}
              key={val?.id?.toString()}>
              <DottedCard
                cardStyle={{
                  borderColor: val?.color,
                  backgroundColor: 'transparent',
                }}
                children={
                  <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    <Icons.MaterialIcons
                      name={'verified'}
                      color={val?.color}
                      size={Metrix.customFontSize(18)}
                    />
                    <Text style={{color: val?.color, fontFamily: fonts.Medium}}>
                      {'  '}
                      {val?.name}
                    </Text>
                  </View>
                }
              />
            </View>
          ))}
        </View>

        <Text
          style={{
            color: Colors.white,
            fontFamily: fonts.Medium,
            marginTop: Metrix.VerticalSize(10),
          }}>
          Activity Badges:
        </Text>

        <View style={{marginVertical: Metrix.VerticalSize(5)}}>
          {activityBadges.map(val => (
            <View
              style={{marginVertical: Metrix.VerticalSize(10)}}
              key={val?.id?.toString()}>
              <DottedCard
                cardStyle={{
                  borderColor: val?.color,
                  backgroundColor: 'transparent',
                }}
                children={
                  <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    <Icons.MaterialIcons
                      name={'verified'}
                      color={val?.color}
                      size={Metrix.customFontSize(18)}
                    />
                    <Text style={{color: val?.color, fontFamily: fonts.Medium}}>
                      {'  '}
                      {val?.name}
                    </Text>
                  </View>
                }
              />
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default Badges;

const styles = StyleSheet.create({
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
});
