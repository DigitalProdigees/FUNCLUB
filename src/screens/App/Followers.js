import { FlatList, TouchableOpacity, StyleSheet, Text, View, Image, SafeAreaView } from 'react-native'
import React, { useState } from 'react';
import gStyle from '../styles';
import { Button, DottedCard, TextField } from '../../components';
import { AppData, Colors, Icons, Metrix, NavigationService } from '../../config';
import { fonts } from '../../config/Constants';


const FollowCard = () => {
    return (
        <View style={{marginVertical: Metrix.VerticalSize(10)}}>
                <DottedCard 
                    cardStyle={{borderColor: Colors.lighGray, borderWidth: 0.5}}
                    children={
                        <TouchableOpacity onPress={()=>NavigationService.navigate("UserProfile")} style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
                            <View style={{flexDirection: 'row', alignItems: 'center'}}>
                                    <View style={{height: Metrix.VerticalSize(30), width: Metrix.VerticalSize(30), borderRadius: 30, borderWidth: 1, borderColor: Colors.primary}}>
                                        <Image 
                                            source={{uri: "https://xsgames.co/randomusers/assets/avatars/male/52.jpg"}}
                                            style={{width: '100%', height: '100%', borderRadius: 30}}
                                        />
                                    </View>
                                    <Text style={{fontFamily: fonts.Medium, marginLeft: Metrix.HorizontalSize(10), color: Colors.primary}}>digitalpodigree!</Text>
                                </View>

                            <TouchableOpacity style={{justifyContent: 'center', alignItems: 'center', borderRadius: 5, borderColor: Colors.primary, borderWidth: 1, backgroundColor: Colors.secondary}}>
                                <Text style={{color: Colors.white, padding: Metrix.VerticalSize(5), fontSize: Metrix.customFontSize(10), fontFamily: fonts.Light}}>UnFollow</Text>

                            </TouchableOpacity>
                        </TouchableOpacity>
                    }
                />
        </View>
    )
}

const Followers = () => {   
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
          <Text style={styles.headerTitle}>Followers</Text>
        </View>
      </View>

        <View style={{paddingHorizontal: Metrix.HorizontalSize(20)}}>
            <View style={{marginVertical: Metrix.VerticalSize(10),}}>
            <FlatList
                data={[1, 2, 3, 4, 5,6,7,8,9,10,11,12,13]}
                contentContainerStyle={{paddingBottom: Metrix.VerticalSize(100)}}
                showsVerticalScrollIndicator={false}
                renderItem={({ item, index }) => <FollowCard data={item} />}
                keyExtractor={item => item?.toString()}
                ListEmptyComponent={
                <Text style={{ fontFamily: fonts.Bold, color: Colors.white, fontSize: Metrix.customFontSize(22) }}>
                    No Data Found
                </Text>
                }
          />
            </View>
        </View>
        
    </SafeAreaView>
  );
}

export default Followers;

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
    lineHeight: Metrix.VerticalSize(20)
  }
});