import * as React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {Colors, Metrix, NavigationService} from './src/config';
import {
  AddNewEvent,
  AddNewPost,
  AddTitleAndDescription,
  AppIntroSlider,
  OnboardingCheck,
  Badges,
  Checkout,
  CheckoutStepTwo,
  CheckoutStepThree,
  CheckoutStepFour,
  PrivacyPolicy,
  SettingsV2,
  ContestEntryForm,
  MyContest,
  BookedEvents,
  ParticipatedContests,
  Contact,
  EditProfile,
  EnterContesUser,
  EnterContest,
  EventPreview,
  EventDetails,
  Followers,
  Following,
  ForgotPassword,
  GetStarted,
  Login,
  MyEvents,
  PurchaseHistory,
  SetNewPassword,
  SignUp,
  SuccessScreen,
  TermsAndCondition,
  UserProfile,
  UserVerification,
  UserVerificationOtp,
  UserVerificationSuccess,
  Verification,
  CompleteYourProfile,
  ForgotPasswordLinkSent,
} from './src/screens';
import {ActivityIndicator, View} from 'react-native';
import {connect} from 'react-redux';
import {BottomTabs, DrawerComponent} from './src/components';

const Stack = createStackNavigator();

//Auth Stack
const AuthStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{headerShown: false, gestureEnabled: false}}
      initialRouteName="OnboardingCheck">
      <Stack.Screen name="GetStarted" component={GetStarted} />
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="SignUp" component={SignUp} />
      <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
      <Stack.Screen name="Verification" component={Verification} />
      {/* Commented out OTP and SetNewPassword flow for forgot password */}
      {/* <Stack.Screen name="Verification" component={Verification} /> */}
      {/* <Stack.Screen name="SetNewPassword" component={SetNewPassword} /> */}
      {/* <Stack.Screen name="SuccessScreen" component={SuccessScreen} /> */}
      <Stack.Screen
        name="ForgotPasswordLinkSent"
        component={ForgotPasswordLinkSent}
      />
      <Stack.Screen
        name="CompleteYourProfile"
        component={CompleteYourProfile}
      />
      {/* Removed from flow but keeping for other routes if needed */}
      {/* <Stack.Screen name="SetNewPassword" component={SetNewPassword} /> */}
      <Stack.Screen name="TermsAndConditions" component={TermsAndCondition} />
      <Stack.Screen name="SuccessScreen" component={SuccessScreen} />
      <Stack.Screen name="OnboardingCheck" component={OnboardingCheck} />
      <Stack.Screen name="AppIntroSlider" component={AppIntroSlider} />
    </Stack.Navigator>
  );
};

//User Stack
const UserStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{headerShown: false, gestureEnabled: false}}
      initialRouteName="Drawer">
      <Stack.Screen name="Drawer" component={DrawerComponent} />
      <Stack.Screen name="BottomTabs" component={BottomTabs} />
      <Stack.Screen name="Contact" component={Contact} />
      <Stack.Screen name="AddNewPost" component={AddNewPost} />
      <Stack.Screen
        name="AddTitleAndDesciption"
        component={AddTitleAndDescription}
      />
      <Stack.Screen name="Badges" component={Badges} />
      <Stack.Screen name="PurchaseHistory" component={PurchaseHistory} />
      <Stack.Screen name="EnterContest" component={EnterContest} />
      <Stack.Screen name="EnterContestUser" component={EnterContesUser} />
      <Stack.Screen name="Followers" component={Followers} />
      <Stack.Screen name="Following" component={Following} />
      <Stack.Screen name="EditProfile" component={EditProfile} />
      <Stack.Screen name="UserProfile" component={UserProfile} />
      <Stack.Screen name="UserVerification" component={UserVerification} />
      <Stack.Screen
        name="UserVerificationOtp"
        component={UserVerificationOtp}
      />
      <Stack.Screen
        name="UserVerificationSuccess"
        component={UserVerificationSuccess}
      />
      <Stack.Screen name="AddNewEvent" component={AddNewEvent} />
      <Stack.Screen name="MyEvents" component={MyEvents} />
      <Stack.Screen name="EventPreview" component={EventPreview} />
      <Stack.Screen name="EventDetails" component={EventDetails} />
      <Stack.Screen name="CheckoutStepTwo" component={CheckoutStepTwo} />
      <Stack.Screen name="CheckoutStepThree" component={CheckoutStepThree} />
      <Stack.Screen name="CheckoutStepFour" component={CheckoutStepFour} />
      <Stack.Screen name="PrivacyPolicy" component={PrivacyPolicy} />
      <Stack.Screen name="SettingsV2" component={SettingsV2} />
      <Stack.Screen name="ContestEntryForm" component={ContestEntryForm} />
      <Stack.Screen name="MyContest" component={MyContest} />
      <Stack.Screen name="BookedEvents" component={BookedEvents} />
      <Stack.Screen name="ParticipatedContests" component={ParticipatedContests} />
      <Stack.Screen name="Checkout" component={Checkout} />
    </Stack.Navigator>
  );
};

//App Navigation
class AppNavigation extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    // const loading = useSelector(state => state.LoaderReducer.loading);
    let {loading, user} = this.props;
    return (
      <>
        <NavigationContainer
          theme={{colors: {background: Colors.appBgColor}}}
          ref={ref => NavigationService.setTopLevelNavigator(ref)}>
          <Stack.Navigator
            screenOptions={{headerShown: false}}
            initialRouteName={!user ? 'AuthStack' : 'UserStack'}>
            <Stack.Screen name="AuthStack" component={AuthStack} />
            <Stack.Screen name="UserStack" component={UserStack} />
          </Stack.Navigator>
        </NavigationContainer>
        {loading && (
          <View
            style={{
              height: Metrix.VerticalSize(),
              width: Metrix.HorizontalSize(),
              position: 'absolute',
              zIndex: 1,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <View
              style={{
                paddingHorizontal: Metrix.VerticalSize(30),
                paddingVertical: Metrix.VerticalSize(30),
                borderRadius: Metrix.VerticalSize(10),
                backgroundColor: Colors.primary,
              }}>
              <ActivityIndicator size="large" color={Colors.white} />
            </View>
          </View>
        )}
      </>
    );
  }
}

const mapStateToProps = state => ({
  loading: state.LoaderReducer.loading,
  user: state.AuthReducer.user,
});
const mapDispatchToProps = dispatch => ({});

export default connect(mapStateToProps, mapDispatchToProps)(AppNavigation);
