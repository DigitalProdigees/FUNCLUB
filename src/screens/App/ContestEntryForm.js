/* eslint-disable prettier/prettier */
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import gStyle from '../styles';
import {Header, TextField} from '../../components';
import {Colors, Metrix, NavigationService} from '../../config';
import {fonts} from '../../config/Constants';

const ContestEntryForm = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [handle, setHandle] = useState('');

  return (
    <View style={gStyle.container}>
      <Header back={true} title={'Enter Contest'} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: Metrix.HorizontalSize(20),
          paddingVertical: Metrix.VerticalSize(20),
          paddingBottom: Metrix.VerticalSize(120),
        }}>
        <Text
          style={{
            color: Colors.primary,
            textAlign: 'center',
            fontFamily: fonts.Bold,
            fontSize: Metrix.customFontSize(28),
            marginBottom: Metrix.VerticalSize(10),
          }}>
          Beyonce Contest
        </Text>

        <Text style={styles.label}>First Name</Text>
        <TextField
          value={firstName}
          placeholder="John"
          placeholderTextColor="#868686"
          onChangeText={setFirstName}
          style={styles.input}
        />

        <Text style={styles.label}>Last Name</Text>
        <TextField
          placeholder="Martin"
          placeholderTextColor="#868686"
          value={lastName}
          onChangeText={setLastName}
          style={styles.input}
        />

        <Text style={styles.label}>Email</Text>
        <TextField
          value={email}
          placeholder="johnmarston@gmail.com"
          placeholderTextColor="#868686"
          onChangeText={setEmail}
          style={[styles.input]}
        />

        <Text style={styles.label}>Social Media Handle (URL)</Text>
        <TextField
          value={handle}
          placeholderTextColor="#868686"
          onChangeText={setHandle}
          multiline
          placeholder={'Type here...'}
          style={{
            marginTop: Metrix.VerticalSize(10),
            borderColor: '#FF0F0F1A',
            borderWidth: 1,
            backgroundColor: Colors.secondary,
            borderRadius: 12,
            height: Metrix.VerticalSize(150), // Adjust this value as needed
            textAlignVertical: 'top', // This ensures text starts from the top in multiline
          }}
        />
      </ScrollView>

      <View
        style={{
          position: 'absolute',
          bottom: Metrix.VerticalSize(30),
          width: '100%',
          paddingHorizontal: Metrix.HorizontalSize(20),
        }}>
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => NavigationService.goBack()}
          style={{
            borderRadius: 16,
            paddingVertical: Metrix.VerticalSize(16),
            backgroundColor: Colors.primary,
            alignItems: 'center',
          }}>
          <Text style={{color: Colors.black, fontFamily: fonts.Bold}}>
            Submit Contest
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ContestEntryForm;

const styles = StyleSheet.create({
  handleInput: {
    height: Metrix.VerticalSize(200), // Adjust this value as needed
    textAlignVertical: 'top', // This ensures text starts from the top in multiline
  },
  label: {
    color: Colors.white,
    fontFamily: fonts.Medium,
    marginTop: Metrix.VerticalSize(10),
  },
  input: {
    marginTop: Metrix.VerticalSize(10),
    borderColor: '#FF0F0F1A',
    borderWidth: 1,
    backgroundColor: Colors.secondary,
    borderRadius: 12,
  },
});
