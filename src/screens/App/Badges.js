import {ScrollView, StyleSheet, Text, View, SafeAreaView, TouchableOpacity} from 'react-native';
import React from 'react';
import gStyle from '../styles';
import {DottedCard} from '../../components';
import {Colors, Icons, Metrix, NavigationService} from '../../config';
import {fonts} from '../../config/Constants';

const verifiedBadges = [
  {id: 1, name: 'Public Figure', color: '#FFD400'},
  {id: 2, name: 'Celebrity', color: '#14FF00'},
];

const activityBadges = [{id: 3, name: 'Active FunCluber', color: '#FFD400'}];

const Badges = () => {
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
          <Text style={styles.headerTitle}>Badges</Text>
        </View>
      </View>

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
    </SafeAreaView>
  );
};

export default Badges;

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
});
