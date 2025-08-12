import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  Keyboard,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {globalStyle, allColor, allFont, allImage} from '@constants';
import CustomButton from '@components/button/CustomButton';
import HeadingText from '@components/header/HeadingText';
import OptionView from './OptionView';

const RegisterOption = ({navigation}) => {
  return (
    <View style={globalStyle.globalBg}>
      <View style={globalStyle.itemInCenter}>
        <Image
          resizeMode="contain"
          source={allImage.logo}
          style={styles.styleLogo}
        />
        <HeadingText styleTxt1={styles.txtH} txt1="Register" txt2="Here" />
        <Text style={globalStyle.subTitleTxt}>Create your account</Text>
      </View>
      <View style={globalStyle.margin}>
        <OptionView
          onPress={() => navigation.navigate('RegisterWith')}
          icon={allImage.user}
          txt="Use phone or email"
        />
        <OptionView
          icon={allImage.fb}
          viewStyle={{borderColor: allColor.touchableTxt}}
          txt="Continue with Facebook"
        />
        <OptionView
          viewStyle={{borderColor: allColor.red}}
          icon={allImage.google}
          txt="Continue with Google"
        />
        <OptionView
          viewStyle={{borderColor: 'black'}}
          icon={allImage.apple}
          txt="Continue with Apple"
        />
      </View>
      <TouchableOpacity
        onPress={() => navigation.navigate('Login')}
        style={globalStyle.itemInBottom}>
        <Text style={styles.styleB}>
          Already have an account?
          <Text style={styles.styleB1}> Sign in</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default RegisterOption;

const styles = StyleSheet.create({
  styleLogo: {
    height: wp(40),
    width: wp(40),
    marginTop: hp(-3),
  },
  txtH: {marginTop: hp(-3)},
  styleB: {fontFamily: allFont.medium, textAlign: 'center'},
  styleB1: {
    color: allColor.secondaryBtnColor,
  },
});
