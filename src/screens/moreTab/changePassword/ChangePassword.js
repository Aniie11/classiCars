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
import InputPassword from '@components/input/InputPassword';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import CustomButton from '@components/button/CustomButton';

const ChangePassword = ({navigation}) => {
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
      <HeaderTop1
        onpressBack={() => navigation.goBack(null)}
        title="Change Password"
      />
      <View style={globalStyle.marginH}>
        <InputPassword
          title="Enter Old Password"
          placeholder="Enter old password"
        />
        <InputPassword
          title="Enter New Password"
          placeholder="Enter new password"
        />
        <InputPassword
          title="Confirm New Password"
          placeholder="Confirm New Password"
        />
      </View>

      {btnVisible && (
        <View style={globalStyle.itemInBottom}>
          <CustomButton
            // onPress={() => navigation.navigate('EditProfile')}
            isRectangle
            text="Save"
          />
        </View>
      )}
    </View>
  );
};

export default ChangePassword;

const styles = StyleSheet.create({});
