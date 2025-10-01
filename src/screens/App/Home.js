import {
  FlatList,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  SafeAreaView,
} from 'react-native';
import React from 'react';
import {Colors, Icons, Metrix, NavigationService} from '../../config';
import gStyle from '../styles';
import {capitalize, fonts} from '../../config/Constants';
import {PostCard} from '../../components';
import {useSelector} from 'react-redux';

const Home = () => {
  const user = useSelector(state => state?.AuthReducer?.user);
  console.log('useSelectoruseSelectoruseSelectoruseSelector', user);

  return (
    <SafeAreaView style={gStyle.safeAreaContainer}>
      <StatusBar backgroundColor={Colors.appBgColor} />
      <View style={{paddingHorizontal: Metrix.HorizontalSize(20)}}>
        <View style={styles.dahsboardHeader}>
          <TouchableOpacity onPress={() => NavigationService.openDrawer()}>
            <Icons.FontAwesome
              name={'bars'}
              size={Metrix.customFontSize(22)}
              color={Colors.white}
            />
          </TouchableOpacity>
          <View>
            <Text style={styles.titleText}>
              Welcome {capitalize(user?.username ?? '')}
            </Text>
          </View>
          <TouchableOpacity>
            <Icons.FontAwesome
              name={'bell'}
              size={Metrix.customFontSize(22)}
              color={Colors.white}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.flatlistContainer}>
          <FlatList
            data={[1, 2, 3, 4, 5]}
            showsVerticalScrollIndicator={false}
            renderItem={({item, index}) => <PostCard data={item} />}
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
      </View>

      {/** Floating button moved into tab bar overlay */}
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  titleText: {
    fontFamily: fonts.Medium,
    fontSize: Metrix.customFontSize(20),
    color: Colors.primary,
  },
  flatlistContainer: {
    marginVertical: Metrix.VerticalSize(40),
    marginBottom: 80,
  },
  dahsboardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
  },
});
