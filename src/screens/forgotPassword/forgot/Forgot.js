import {StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';
import React, {useState, useRef} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {globalStyle, allColor, allFont, allImage} from '@constants';
import InputComponent from '@components/input/InputComponent';
import CustomButton from '@components/button/CustomButton';
import HeadingText from '@components/header/HeadingText';

const Forgot = ({navigation}) => {
  return (
    <View style={globalStyle.globalBg}>
      <View style={globalStyle.margin}>
        <TouchableOpacity onPress={() => navigation.goBack(null)}>
          <Image source={allImage.back} style={globalStyle.styleImg6} />
        </TouchableOpacity>
        <HeadingText txt1="Forgot" txt2="Password" />
        <Text style={styles.headerTxt2}>
          Please enter your email address or phone to request a password reset
        </Text>
        <InputComponent
          title="Phone / Email Address"
          placeholder="Phone / Email Address"
        />
        <CustomButton
          onPress={() => navigation.navigate('Otp')}
          isRectangle
          styleOverride={styles.styleB}
          text="Send Code"
        />
      </View>
    </View>
  );
};

export default Forgot;

const styles = StyleSheet.create({
  headerTxt2: {
    fontFamily: allFont.regular,
    color: allColor.subTitle,
    marginTop: hp(2),
  },
  styleB: {marginTop: hp(4)},
});
