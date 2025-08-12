import {StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';
import React, {useState, useEffect} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont, allImage, globalStyle} from '@constants';
import InputComponent from '@components/input/InputComponent';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import CustomButton from '@components/button/CustomButton';
import InputPassword from '@components/input/InputPassword';
import HeadingText from '@components/header/HeadingText';
import ToggleSwitch from 'toggle-switch-react-native';

const Login = ({navigation}) => {
  const [isRemember, setIsRemember] = useState(false);
  return (
    <View style={globalStyle.globalBg}>
      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: hp(6)}}>
        <View style={globalStyle.itemInCenter}>
          <Image
            resizeMode="contain"
            source={allImage.logo}
            style={styles.styleLogo}
          />
          <HeadingText styleTxt1={styles.txtH} txt1="Welcome" txt2="back" />
          <Text style={globalStyle.subTitleTxt}>Login to your account</Text>
        </View>

        <View style={globalStyle.marginH}>
          <InputComponent title="Full Name" placeholder="Full Name" />
          <InputPassword title="Password" placeholder="Password" />

          <View style={{marginTop: hp(3), ...globalStyle.spaceRowItem}}>
            <Text style={globalStyle.regularTxt}>Remember me</Text>

            <ToggleSwitch
              size="small"
              isOn={isRemember}
              onColor={allColor.btnColor}
              offColor="#EBEDF0"
              onToggle={() => {
                setIsRemember(!isRemember);
              }}
            />
          </View>

          <CustomButton
            onPress={() => navigation.navigate('TabRoutes')}
            isRectangle
            styleOverride={styles.styleBtn}
            text="Sign in"
          />
          <TouchableOpacity onPress={() => navigation.navigate('Forgot')}>
            <Text style={styles.styleTxt1}>Forgot Password?</Text>
          </TouchableOpacity>

          <View style={styles.styleO}>
            <View style={styles.styleO1} />
            <Text style={globalStyle.regularTxt}>or sign in with</Text>
            <View style={styles.styleO1} />
          </View>
        </View>

        <View
          style={{
            ...globalStyle.spaceRowItem,
            width: wp(30),
            alignSelf: 'center',
          }}>
          <TouchableOpacity>
            <Image
              resizeMode="contain"
              source={allImage.fb}
              style={styles.styleIcon}
            />
          </TouchableOpacity>
          <TouchableOpacity>
            <Image
              resizeMode="contain"
              source={allImage.google}
              style={styles.styleIcon}
            />
          </TouchableOpacity>
          <TouchableOpacity>
            <Image
              resizeMode="contain"
              source={allImage.apple}
              style={styles.styleIcon}
            />
          </TouchableOpacity>
        </View>
      </KeyboardAwareScrollView>

      <TouchableOpacity
        style={globalStyle.itemInBottom}
        onPress={() => navigation.navigate('RegisterOption')}>
        <Text style={styles.styleB}>
          Don’t have an account?
          <Text style={styles.styleB1}> Register here</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default Login;

const styles = StyleSheet.create({
  styleLogo: {
    height: wp(40),
    width: wp(40),
    marginTop: hp(1),
  },
  txtH: {marginTop: hp(-1)},

  styleTxt2: {fontFamily: allFont.medium, marginTop: hp(2)},
  styleTxt3: {color: 'red'},
  styleBtn: {marginTop: hp(4)},
  styleTxt1: {
    marginTop: hp(2),
    fontFamily: allFont.medium,
    textAlign: 'center',
    color: allColor.red,
    fontSize: wp(3.8),
  },
  styleO: {
    ...globalStyle.spaceRowItem,
    marginVertical: hp(2),
    width: wp(92),
  },
  styleO1: {
    width: wp(32),
    borderWidth: 0.5,
    borderColor: allColor.borderColor,
    height: wp(0.1),
    backgroundColor: allColor.borderColor,
  },
  styleB: {fontFamily: allFont.medium, textAlign: 'center'},
  styleB1: {
    color: allColor.secondaryBtnColor,
  },
  styleIcon: {height: wp(7), width: wp(7)},
});
