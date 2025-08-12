import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Keyboard,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {globalStyle, allColor, allFont, allImage} from '@constants';
import HeaderTop1 from '@components/header/HeaderTop1';
import NotificationComponent from './NotificationComponent';

const NotificationSettings = ({navigation}) => {
  return (
    <View style={globalStyle.globalBg}>
      <HeaderTop1
        onpressBack={() => navigation.goBack(null)}
        title="Notification Settings"
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: hp(3)}}>
        <View>
          <NotificationComponent
            title="System Notifications"
            text="Receive System Notification"
          />
          <NotificationComponent
            title="Ads Notifications"
            text="Receive Ads Notification"
          />
          <NotificationComponent
            title="Push Notifications"
            text="Receive Push Notification"
          />
          <NotificationComponent
            title="Enquiry Notifications"
            text="Receive Enquiry Notification"
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default NotificationSettings;

const styles = StyleSheet.create({});
