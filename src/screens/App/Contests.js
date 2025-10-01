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
import {Colors, Icons, Metrix, NavigationService} from '../../config';
import gStyle from '../styles';
import {fonts} from '../../config/Constants';
import {DottedCard} from '../../components';

const PreviousContestCard = () => {
  return (
    <View
      style={{
        width: Metrix.HorizontalSize(140),
        marginHorizontal: Metrix.HorizontalSize(10),
        padding: Metrix.VerticalSize(10),
        borderRadius: 12,
        borderWidth: 1,
        borderStyle: 'dashed',
        borderColor: Colors.primary,
        backgroundColor: Colors.secondary,
      }}>
      <View style={{width: '100%', height: Metrix.VerticalSize(120)}}>
        <Image
          source={{
            uri: 'https://loremflickr.com/cache/resized/65535_53788209569_a2eb2a2e34_320_240_nofilter.jpg',
          }}
          style={{height: '100%', width: '100%'}}
          resizeMode={'stretch'}
        />
      </View>
      <View style={{marginTop: Metrix.VerticalSize(10)}}>
        <Text
          style={{
            color: Colors.white,
            fontSize: Metrix.customFontSize(14),
            fontFamily: fonts.Medium,
          }}>
          Contest Name
        </Text>
        <Text
          style={{
            color: Colors.lighGray,
            fontSize: Metrix.customFontSize(10),
            fontFamily: fonts.Medium,
          }}>
          LA, California
        </Text>
      </View>
    </View>
  );
};

const ContestCard = () => {
  return (
    <View style={{marginVertical: Metrix.VerticalSize(-10)}}>
      <DottedCard
        cardStyle={{borderColor: Colors.primary, marginBottom: Metrix.VerticalSize(35)}}
        onPress={() => NavigationService.navigate('ContestEntryForm')}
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
                <Text style={{color: Colors.white, fontFamily: fonts.Light}}>
                  Beyonce Event
                </Text>
                <Text style={{color: Colors.lighGray, fontFamily: fonts.Light}}>
                  TID: 156516516516
                </Text>
              </View>

              <TouchableOpacity
                onPress={() => NavigationService.navigate('ContestEntryForm')}>
                <Text
                  style={{
                    color: Colors.primary,
                    fontSize: Metrix.customFontSize(11),
                    textDecorationLine: 'underline',
                    fontFamily: fonts.Medium,
                  }}>
                  View Details
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        }
      />
    </View>
  );
};

const Contests = () => {
  const renderHeader = () => (
    <View style={{marginVertical: Metrix.VerticalSize(20)}}>
      <Text
        style={{
          color: Colors.white,
          fontSize: Metrix.customFontSize(18),
          fontFamily: fonts.Medium,
        }}>
        Previous Contests Winners
      </Text>
      <View style={{marginVertical: Metrix.VerticalSize(10)}}>
        <FlatList
          data={[1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 11, 21]}
          horizontal
          showsHorizontalScrollIndicator={false}
          renderItem={({item, index}) => <PreviousContestCard data={item} />}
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
      </View>
      <View style={{marginVertical: Metrix.VerticalSize(20)}}>
        <Text
          style={{
            color: Colors.white,
            fontSize: Metrix.customFontSize(18),
            fontFamily: fonts.Medium,
          }}>
          Current Contests
        </Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={gStyle.safeAreaContainer}>
      <View style={{paddingHorizontal: Metrix.HorizontalSize(20)}}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: 20,
          }}>
          <TouchableOpacity onPress={() => NavigationService.openDrawer()}>
            <Icons.FontAwesome
              name={'bars'}
              size={Metrix.customFontSize(22)}
              color={Colors.white}
            />
          </TouchableOpacity>
          <View>
            <Text style={styles.titleText}>Contests</Text>
          </View>
          <TouchableOpacity>
            <Icons.FontAwesome
              name={'bell'}
              size={Metrix.customFontSize(22)}
              color={Colors.appBgColor}
            />
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        contentContainerStyle={{
          paddingHorizontal: Metrix.HorizontalSize(20),
          paddingBottom: Metrix.VerticalSize(20),
        }}
        ListHeaderComponent={renderHeader}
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

export default Contests;

const styles = StyleSheet.create({
  titleText: {
    fontFamily: fonts.Medium,
    fontSize: Metrix.customFontSize(20),
    color: Colors.primary,
  },
});
