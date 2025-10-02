/* eslint-disable prettier/prettier */
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  SafeAreaView,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import gStyle from '../styles';
import {TextField} from '../../components';
import {Colors, Metrix, NavigationService, Icons, db} from '../../config';
import {fonts} from '../../config/Constants';
import {useRoute} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import {ref, push} from 'firebase/database';
import Toast from 'react-native-toast-message';

const ContestEntryForm = () => {
  const route = useRoute();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [handle, setHandle] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Get contest data from route params
  const contestData = route?.params?.contestData;
  const currentUser = useSelector(state => state?.AuthReducer?.user);

  // Check if all required fields are filled
  const isFormValid = () => {
    return firstName.trim() !== '' && 
           lastName.trim() !== '' && 
           email.trim() !== '' && 
           handle.trim() !== '';
  };

  // Generate random participation ID
  const generateRandomParticipationId = () => {
    return Math.floor(Math.random() * 1000000000000).toString();
  };

  const handleSubmitContest = async () => {
    if (!currentUser?.uid) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'User not authenticated. Please login again.',
      });
      return;
    }

    if (!contestData) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Contest data not found.',
      });
      return;
    }

    try {
      setIsSubmitting(true);

      const participationData = {
        ...contestData,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
        socialMediaHandle: handle.trim(),
        participationDate: new Date().toISOString(),
        participationId: generateRandomParticipationId(),
        userId: currentUser.uid,
        userEmail: currentUser.email,
        status: 'submitted',
      };

      // Save to user's participated contests
      const userParticipatedContestsRef = ref(db, `participatedContests/${currentUser.uid}/contests`);
      const newParticipationRef = push(userParticipatedContestsRef, participationData);

      console.log('Contest participation submitted successfully with ID:', newParticipationRef.key);

      Toast.show({
        type: 'success',
        text1: 'Success',
        text2: 'Contest entry submitted successfully!',
      });

      // Navigate back to Contests screen
      NavigationService.navigate('Contests');

    } catch (error) {
      console.error('Error submitting contest participation:', error);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to submit contest entry. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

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
          <Text style={styles.headerTitle}>Enter Contest</Text>
        </View>
      </View>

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
          {contestData?.contestName || contestData?.name || 'Contest Entry'}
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
          activeOpacity={isFormValid() && !isSubmitting ? 0.9 : 1}
          onPress={isFormValid() && !isSubmitting ? handleSubmitContest : null}
          disabled={!isFormValid() || isSubmitting}
          style={{
            borderRadius: 16,
            paddingVertical: Metrix.VerticalSize(16),
            backgroundColor: isFormValid() && !isSubmitting ? Colors.primary : Colors.lighGray,
            alignItems: 'center',
            opacity: isFormValid() && !isSubmitting ? 1 : 0.6,
          }}>
          <Text style={{color: Colors.black, fontFamily: fonts.Bold}}>
            {isSubmitting ? 'Submitting...' : 'Submit Contest'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default ContestEntryForm;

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
