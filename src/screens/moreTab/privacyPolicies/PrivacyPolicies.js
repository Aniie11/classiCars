import HeaderTop1 from '@components/header/HeaderTop1';
import {globalStyle, allColor, allFont, allImage} from '@constants';
import React, {useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const PrivacyPolicy = ({navigation}) => {
  return (
    <View style={globalStyle.globalBg}>
      <HeaderTop1
        title="Privacy Policy"
        onpressBack={() => navigation.goBack(null)}
      />

      <View style={styles.container}>
        <Text style={styles.styleTxt}>Privacy{'\n'}Policy</Text>
        <Text style={styles.styleTxt1}>
          This is the browser preview of privacy policy
        </Text>
      </View>
    </View>
  );
};

export default PrivacyPolicy;

const styles = StyleSheet.create({
  container: {flex: 1, marginHorizontal: wp(4), ...globalStyle.itemInCenter},
  styleTxt: {
    color: allColor.theme,
    textAlign: 'center',
    fontFamily: allFont.bold,
    fontSize: wp(7.5),
  },
  styleTxt1: {
    marginTop: hp(2),
    fontFamily: allFont.regular,
    fontSize: wp(3.8),
    textAlign: 'center',
    color: allColor.subTitle,
  },
});
