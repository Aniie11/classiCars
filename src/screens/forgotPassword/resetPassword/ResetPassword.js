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
import InputPassword from '@components/input/InputPassword';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import HeadingText from '@components/header/HeadingText';

const ResetPassword = ({navigation}) => {
  const [btnVisible, setBtnVisible] = useState(true);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setBtnVisible(false); // or some other action
      },
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setBtnVisible(true); // or some other action
      },
    );

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);
  return (
    <View style={globalStyle.globalBg}>
      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: hp(6)}}>
        <View style={globalStyle.margin}>
          <TouchableOpacity onPress={() => navigation.goBack(null)}>
            <Image source={allImage.back} style={globalStyle.styleImg6} />
          </TouchableOpacity>
          <HeadingText txt1="Reset" txt2="Password" />
          <Text style={styles.headerTxt2}>
            Your new password must be different from the previously used
            password
          </Text>
          <InputPassword
            title="New Password"
            placeholder="Enter new password"
          />
          <InputPassword
            title="Confirm Password"
            placeholder="Confirm new Password"
          />
        </View>
      </KeyboardAwareScrollView>
      {btnVisible && (
        <View style={globalStyle.itemInBottom}>
          <CustomButton
            onPress={() => navigation.navigate('Login')}
            isRectangle
            text="Reset Password"
          />
        </View>
      )}
    </View>
  );
};

export default ResetPassword;

const styles = StyleSheet.create({
  headerTxt2: {
    fontFamily: allFont.regular,
    color: allColor.subTitle,
    marginTop: hp(2),
  },
});
