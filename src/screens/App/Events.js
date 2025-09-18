import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  SafeAreaView,
} from 'react-native';
import React, {useState} from 'react';
import {Colors, Icons, Images, Metrix, NavigationService} from '../../config';
import gStyle from '../styles';
import {fonts} from '../../config/Constants';
import {CustomModal, DottedCard, EventFilterModal} from '../../components';

const ContestCard = () => {
  return (
    <TouchableOpacity style={{marginVertical: Metrix.VerticalSize(10)}}>
      <DottedCard
        cardStyle={{borderColor: Colors.primary}}
        onPress={() => NavigationService.navigate('EventPreview')}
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
                <Text style={{color: Colors.lighGray, fontFamily: fonts.Light}}>
                  LA, California {'    '} 15 Oct, 2023
                </Text>
              </View>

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
                <Icons.AntDesign
                  name={'shoppingcart'}
                  size={Metrix.customFontSize(18)}
                  color={Colors.white}
                />
              </TouchableOpacity>
            </View>
          </View>
        }
      />
    </TouchableOpacity>
  );
};

const Events = () => {
  const [showMapView, setShowMapView] = useState(false);
  const [showModalOpen, setShowModalOpen] = useState(false);

  const toggleMapView = () => setShowMapView(!showMapView);

  const openModal = () => setShowModalOpen(true);
  const closeModal = () => setShowModalOpen(false);

  return (
    <SafeAreaView style={gStyle.safeAreaContainer}>
      <View style={{paddingHorizontal: Metrix.HorizontalSize(20)}}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginTop: Metrix.VerticalSize(23),
          }}>
          <TouchableOpacity onPress={() => NavigationService.openDrawer()}>
            <Icons.FontAwesome
              name={'bars'}
              size={Metrix.customFontSize(22)}
              color={Colors.white}
            />
          </TouchableOpacity>
          <View
            style={{
              width: '85%',
            }}>
            <Text style={styles.titleText}>Available Events</Text>
          </View>
        </View>

        <View style={{marginVertical: Metrix.VerticalSize(20)}}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: 20,
            }}>
            <TouchableOpacity
              onPress={openModal}
              style={{
                justifyContent: 'center',
                borderStyle: 'dashed',
                alignItems: 'center',
                borderRadius: 5,
                borderColor: Colors.primary,
                borderWidth: 1,
                backgroundColor: Colors.darkMaroon,

                paddingHorizontal: Metrix.HorizontalSize(25),
              }}>
              <Text
                style={{
                  color: Colors.white,
                  padding: Metrix.VerticalSize(5),
                  fontSize: Metrix.customFontSize(15),
                  fontFamily: fonts.Medium,
                }}>
                Filter
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={toggleMapView}
              style={{
                justifyContent: 'center',
                borderStyle: 'dashed',
                alignItems: 'center',
                borderRadius: 5,
                borderColor: Colors.primary,
                borderWidth: 1,
                backgroundColor: Colors.darkMaroon,
                paddingHorizontal: Metrix.HorizontalSize(20),
              }}>
              <Text
                style={{
                  color: Colors.white,
                  padding: Metrix.VerticalSize(5),
                  fontSize: Metrix.customFontSize(15),
                  fontFamily: fonts.Medium,
                }}>
                {showMapView ? 'List View' : 'Map View'}
              </Text>
            </TouchableOpacity>
          </View>

          {!showMapView && (
            <FlatList
              style={{marginTop: Metrix.VerticalSize(10)}}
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
          )}
        </View>
      </View>

      {showMapView && (
        <View
          style={{
            flex: 1,
            marginTop: Metrix.VerticalSize(20),
            width: '100%',
            paddingHorizontal: Metrix.HorizontalSize(-30),
          }}>
          <Image source={Images.map} resizeMode={'contain'} />
        </View>
      )}
      {/** Plus button is now shown in BottomTabs for Events */}

      <CustomModal
        show={showModalOpen}
        title={''}
        onCloseModal={closeModal}
        children={<EventFilterModal />}
      />
    </SafeAreaView>
  );
};

export default Events;

const styles = StyleSheet.create({
  titleText: {
    fontFamily: fonts.Medium,
    fontSize: Metrix.customFontSize(20),
    color: Colors.primary,
    textAlign: 'center',
  },
});
