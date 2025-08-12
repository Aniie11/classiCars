import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  TextInput,
  Modal,
  ScrollView,
  FlatList,
  ImageBackground,
} from 'react-native';
import React, {useState, useRef} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {globalStyle, allColor, allFont, allImage} from '@constants';

const More = ({navigation}) => {
  const tabs = (icon, value, nav) => {
    return (
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={() => navigation.navigate(nav)}
        style={styles.containerT}>
        <Image
          resizeMode="contain"
          source={icon}
          style={[globalStyle.styleImg6, {tintColor: allColor.theme}]}
        />
        <Text style={styles.styleTxtT}>{value}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={globalStyle.bg}>
      <View
        style={{
          paddingHorizontal: wp(4),
          borderBottomWidth: 0.8,
          borderColor: allColor.borderColor,
          height: hp(15),
          backgroundColor: 'white',
        }}>
        <Text style={globalStyle.headerTxt}>More</Text>
        <Image
          resizeMode="contain"
          source={allImage.logo}
          style={styles.styleLogo}
        />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: hp(3)}}>
        <View style={styles.containerL}>
          <Text style={styles.styleTxt}>GENERAL</Text>
          {tabs(allImage.user, 'My Profile', 'Profile')}
          {tabs(allImage.Paper1, 'My Enquiry', 'MyEnquiry')}
        </View>
        <View style={styles.containerL}>
          <Text style={styles.styleTxt}>SETTINGS</Text>
          {tabs(allImage.key, 'Change Password', 'ChangePassword')}
          {tabs(
            allImage.Setting,
            'Notification Settings',
            'NotificationSettings',
          )}
        </View>
        <View style={styles.containerL}>
          <Text style={styles.styleTxt}>HELP & LEGAL</Text>
          {tabs(allImage.Call, 'Contact Us', 'ContactUs')}
          {tabs(allImage.privacy, 'Policies', 'Policies')}
        </View>
        <View style={styles.containerL}>
          <Text style={styles.styleTxt}>LOGOUT</Text>
          {tabs(allImage.Logout, 'Logout', 'MyProfile')}
        </View>
      </ScrollView>
    </View>
  );
};

export default More;

const styles = StyleSheet.create({
  styleLogo: {
    height: wp(40),
    width: wp(40),
    alignSelf: 'center',
    marginTop: hp(-7),
  },
  containerT: {
    width: wp(100),
    height: hp(7),
    ...globalStyle.itemInRow,
    paddingHorizontal: wp(4),
  },
  styleTxtT: {
    fontFamily: allFont.regular,
    marginLeft: wp(4),
    fontSize: wp(3.5),
  },
  styleTxt: {
    color: allColor.subTitle,
    fontFamily: allFont.regular,
    marginTop: hp(2),
    fontSize: wp(3.5),
    marginBottom: hp(1),
    marginLeft: wp(4),
  },
  containerL: {
    borderBottomWidth: 1,
    borderColor: allColor.borderColor,
  },
});
