import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Platform,
  TouchableOpacity,
  Linking,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {allColor, allFont, allImage, globalStyle} from '../constants';
import Dashboard from '@screens/homeTab/dashboard/Dashboard';
import Favourite from '@screens/favTab/Favourite';
import Enquiry from '@screens/enquiryTab/enquiryScreen/Enquiry';
import Inbox from '@screens/chatTab/inboxScreen/Inbox';
import More from '@screens/moreTab/moreScreen/More';

const Tab = createBottomTabNavigator();

const TabRoutes = () => {
  return (
    <Tab.Navigator
      screenOptions={{tabBarVisible: true}}
      tabBarOptions={{
        activeTintColor: allColor.theme,
        style: {
          height: Platform.OS === 'android' ? hp(8) : hp(10.5),
        },
        showLabel: false,
      }}>
      <Tab.Screen
        name="Home"
        component={Dashboard}
        options={{
          tabBarIcon: ({color, focused, size}) => (
            <Image
              resizeMode="contain"
              style={[
                styles.styleImg,
                {
                  tintColor: focused ? allColor.theme : 'black',
                },
              ]}
              source={focused ? allImage.Home : allImage.Home1}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Favourite"
        component={Favourite}
        options={{
          tabBarIcon: ({color, focused, size}) => (
            <Image
              resizeMode="contain"
              style={[
                styles.styleImg,
                {
                  tintColor: focused ? allColor.theme : 'black',
                },
              ]}
              source={focused ? allImage.Heart : allImage.Heart1}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Enquiry"
        component={Enquiry}
        options={{
          tabBarIcon: ({color, focused, size}) => (
            <Image
              resizeMode="contain"
              style={[
                styles.styleImg,
                {
                  tintColor: focused ? allColor.theme : 'black',
                },
              ]}
              source={focused ? allImage.Paper : allImage.Paper1}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Inbox"
        component={Inbox}
        options={{
          tabBarIcon: ({color, focused, size}) => (
            <Image
              resizeMode="contain"
              style={[
                styles.styleImg,
                {
                  tintColor: focused ? allColor.theme : 'black',
                },
              ]}
              source={focused ? allImage.Chat : allImage.Chat1}
            />
          ),
        }}
      />
      <Tab.Screen
        name="More"
        component={More}
        options={{
          tabBarIcon: ({color, focused, size}) => (
            <Image
              resizeMode="contain"
              style={[
                styles.styleImg,
                {
                  tintColor: focused ? allColor.theme : 'black',
                },
              ]}
              source={focused ? allImage.More : allImage.More1}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
};
export default TabRoutes;

const styles = StyleSheet.create({
  styleImg: {
    ...globalStyle.styleImg6,
    marginTop: hp(0.5),
  },
});
