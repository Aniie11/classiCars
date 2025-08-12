import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import Wizard from '@screens/wizard/Wizard';
import Login from '@screens/login/Login';
import RegisterWith from '@screens/register/registerWith/RegisterWith';
import RegisterOption from '@screens/register/registerOptions/RegisterOption';
import RegisterDetails from '@screens/register/registerDetails/RegisterDetails';
import Verification from '@screens/register/verification/Verification';
import Forgot from '@screens/forgotPassword/forgot/Forgot';
import Otp from '@screens/forgotPassword/otp/Otp';
import ResetPassword from '@screens/forgotPassword/resetPassword/ResetPassword';
import TabRoutes from './TabRoutes';
import Search from '@screens/search/Search';
import Profile from '@screens/moreTab/profile/Profile';
import EditProfile from '@screens/moreTab/editProfile/EditProfile';
import MyEnquiry from '@screens/moreTab/myEnquiry/MyEnquiry';
import ChangePassword from '@screens/moreTab/changePassword/ChangePassword';
import NotificationSettings from '@screens/moreTab/notificationSettings/NotificationSettings';
import ContactUs from '@screens/moreTab/contactUs/ContactUs';
import Policies from '@screens/moreTab/policies/Policies';
import TermsConditions from '@screens/moreTab/termsConditions/TermsConditions';
import PrivacyPolicies from '@screens/moreTab/privacyPolicies/PrivacyPolicies';
import EnquiryHistory from '@screens/moreTab/enquiryHistory/EnquiryHistory';
import ChatScreen from '@screens/chatTab/chatScreen/ChatScreen';
import Filter from '@screens/homeTab/filter/Filter';
import CarDetails from '@screens/homeTab/carDetails/CarDetails';
import MakeOffer from '@screens/homeTab/makeOffer/MakeOffer';
import HomeEnquiry from '@screens/homeTab/homeEnquiry/HomeEnquiry';

const Stack = createStackNavigator();

const MyStack = () => {
  return (
    <Stack.Navigator
      screenOptions={({route, navigation}) => ({headerShown: false})}
      // initialRouteName="RegisterDetails"
    >
      <Stack.Screen name="Wizard" component={Wizard} />

      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="RegisterOption" component={RegisterOption} />
      <Stack.Screen name="RegisterWith" component={RegisterWith} />
      <Stack.Screen name="RegisterDetails" component={RegisterDetails} />
      <Stack.Screen name="Verification" component={Verification} />
      <Stack.Screen name="Forgot" component={Forgot} />
      <Stack.Screen name="Otp" component={Otp} />
      <Stack.Screen name="ResetPassword" component={ResetPassword} />

      <Stack.Screen name="TabRoutes" component={TabRoutes} />

      <Stack.Screen name="Search" component={Search} />
      <Stack.Screen name="Filter" component={Filter} />
      <Stack.Screen name="CarDetails" component={CarDetails} />
      <Stack.Screen name="MakeOffer" component={MakeOffer} />
      <Stack.Screen name="HomeEnquiry" component={HomeEnquiry} />

      <Stack.Screen name="ChatScreen" component={ChatScreen} />

      {/*More Tabs */}
      <Stack.Screen name="Profile" component={Profile} />
      <Stack.Screen name="EditProfile" component={EditProfile} />
      <Stack.Screen name="MyEnquiry" component={MyEnquiry} />
      <Stack.Screen name="EnquiryHistory" component={EnquiryHistory} />

      <Stack.Screen name="ChangePassword" component={ChangePassword} />
      <Stack.Screen
        name="NotificationSettings"
        component={NotificationSettings}
      />
      <Stack.Screen name="ContactUs" component={ContactUs} />
      <Stack.Screen name="Policies" component={Policies} />
      <Stack.Screen name="TermsConditions" component={TermsConditions} />
      <Stack.Screen name="PrivacyPolicies" component={PrivacyPolicies} />
    </Stack.Navigator>
  );
};

export default MyStack;
