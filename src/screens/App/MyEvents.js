import {FlatList, TouchableOpacity, StyleSheet, Text, View, SafeAreaView} from 'react-native';
import React from 'react';
import gStyle from '../styles';
import {DottedCard, Header} from '../../components';
import {Colors, Icons, Metrix, NavigationService} from '../../config';
import {fonts} from '../../config/Constants';

const ContestCard = () => {
  return (
    <View style={{marginVertical: Metrix.VerticalSize(10)}}>
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => NavigationService.navigate('EventDetails')}>
        <DottedCard
          cardStyle={{borderColor: Colors.primary}}
          children={
            <View style={{}}>
              <View
                style={{
                  paddingHorizontal: Metrix.HorizontalSize(-10),
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                <View>
                  <Text style={{color: Colors.white, fontFamily: fonts.Medium}}>
                    Event Name
                  </Text>
                  <Text
                    style={{color: Colors.lighGray, fontFamily: fonts.Light}}>
                    LA, California {'    '} 15 Oct, 2023
                  </Text>
                </View>
                <TouchableOpacity
                  onPress={() => NavigationService.navigate('EventDetails')}
                  style={{
                    justifyContent: 'center',
                    alignItems: 'center',
                    height: Metrix.VerticalSize(30),
                    width: Metrix.VerticalSize(30),
                    borderRadius: 30,
                    backgroundColor: Colors.primary,
                  }}>
                  <Icons.FontAwesome
                    name={'pencil-square-o'}
                    size={Metrix.customFontSize(18)}
                    color={Colors.white}
                  />
                </TouchableOpacity>
              </View>
            </View>
          }
        />
      </TouchableOpacity>
    </View>
  );
};

const MyEvents = () => {
  const renderHeader = () => (
    <View
      style={{
        paddingHorizontal: Metrix.HorizontalSize(20),
        paddingTop: Metrix.VerticalSize(20),
      }}>
      <Text style={{color: Colors.white, fontFamily: fonts.Light}}>
        Verified Badges
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={gStyle.safeAreaContainer}>
      <Header back={true} title={'My Events'} />
      <FlatList
        contentContainerStyle={{
          paddingHorizontal: Metrix.HorizontalSize(20),
          paddingVertical: Metrix.VerticalSize(20),
        }}
        ListHeaderComponent={renderHeader}
        style={styles.mainContainer}
        data={[1, 2, 3, 4, 5]}
        showsVerticalScrollIndicator={false}
        renderItem={({item, index}) => <ContestCard data={item} />}
        keyExtractor={item => item?.toString()}
        ListEmptyComponent={
          <Text
            style={{
              fontFamily: fonts.Bold,
              color: Colors.white,
              fontSize: Metrix.customFontSize(22),
            }}>
            No Data Found
          </Text>
        }
      />
    </SafeAreaView>
  );
};

export default MyEvents;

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
