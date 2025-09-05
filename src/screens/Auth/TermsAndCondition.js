import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react';
import gStyle from '../styles';
import { Button, Header } from '../../components';
import { AppData, Colors, Metrix } from '../../config';
import { fonts } from '../../config/Constants';

const TermsAndCondition = ({route}) => {
  return (
    <View style={gStyle.container}>
      <Header back={true} title={route?.params?.name} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: Metrix.HorizontalSize(20),
          paddingVertical: Metrix.VerticalSize(40),
        }}
        style={styles.mainContainer}
      >
        <Text style={styles.textStyle}>
          {AppData.TermsAndConditionData.para1}
        </Text>
        <Text style={styles.textStyle}>
         {AppData.TermsAndConditionData.para2}
        </Text>
        <Text style={styles.textStyle}>
          {AppData.TermsAndConditionData.para3}
        </Text>
        <Text style={styles.textStyle}>
          {AppData.TermsAndConditionData.para1}
        </Text>
        <Text style={styles.textStyle}>
         {AppData.TermsAndConditionData.para2}
        </Text>
        <Text style={styles.textStyle}>
          {AppData.TermsAndConditionData.para3}
        </Text>
        
      </ScrollView>
      <View style={{paddingHorizontal: Metrix.HorizontalSize(20), position: 'absolute', bottom: Metrix.VerticalSize(30), width: '100%', zIndex: 10, marginTop: Metrix.VerticalSize(30)}}>
          <Button buttonText={'I Agree'} />
      </View>
    </View>
  );
}

export default TermsAndCondition;

const styles = StyleSheet.create({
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