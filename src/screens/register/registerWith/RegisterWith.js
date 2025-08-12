import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  Keyboard,
  ScrollView,
  TextInput,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {globalStyle, allColor, allFont, allImage} from '@constants';
import CustomButton from '@components/button/CustomButton';
import HeadingText from '@components/header/HeadingText';
import {
  Menu,
  MenuOptions,
  MenuOption,
  MenuTrigger,
} from 'react-native-popup-menu';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import InputWithIcon from '@components/input/InputWithIcon';

const RegisterWith = ({navigation}) => {
  const [selectOption, setSelectOption] = useState(true);
  const [popupValue, setPopupValue] = useState('977');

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
      <KeyboardAwareScrollView showsVerticalScrollIndicator={false}>
        <View style={globalStyle.margin}>
          <TouchableOpacity onPress={() => navigation.goBack(null)}>
            <Image source={allImage.back} style={globalStyle.styleImg6} />
          </TouchableOpacity>
          <HeadingText txt1="Register" txt2="with" />
        </View>
        <View style={{marginTop: hp(3), ...globalStyle.itemInRow}}>
          <TouchableOpacity
            onPress={() => setSelectOption(true)}
            style={{
              height: hp(5),
              width: wp(50),
              ...globalStyle.itemInCenter,
              borderBottomWidth: selectOption ? 2 : 1,
              borderColor: selectOption ? 'black' : allColor.borderColor,
            }}>
            <Text style={{fontFamily: allFont.regular}}>Phone</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setSelectOption(false)}
            style={{
              height: hp(5),
              width: wp(50),
              ...globalStyle.itemInCenter,
              borderBottomWidth: selectOption ? 1 : 2,
              borderColor: selectOption ? allColor.borderColor : 'black',
            }}>
            <Text style={{fontFamily: allFont.regular}}>Email</Text>
          </TouchableOpacity>
        </View>
        <View style={globalStyle.margin}>
          {selectOption ? (
            <View>
              <Text style={globalStyle.regularTxt}>Phone Number</Text>

              <View style={styles.container}>
                <Menu>
                  <MenuTrigger>
                    <View style={styles.styleMenu}>
                      <Text style={styles.styleMenuTxt}>+{popupValue}</Text>
                      <Image
                        source={allImage.dropDown}
                        resizeMode="contain"
                        style={[styles.styleImg, {tintColor: 'black'}]}
                      />
                    </View>
                  </MenuTrigger>

                  <MenuOptions optionsContainerStyle={styles.styleMenu1}>
                    <ScrollView showsVerticalScrollIndicator={false}>
                      {['977', '977', '977'].map((item, index) => (
                        <MenuOption
                          onSelect={() => {
                            setPopupValue(item);
                          }}
                          key={index}>
                          <View style={styles.styleMenu2}>
                            <Text style={styles.styleMenuTxt}>+{item}</Text>
                          </View>
                        </MenuOption>
                      ))}
                    </ScrollView>
                  </MenuOptions>
                </Menu>

                <View style={styles.container1} />

                <TextInput
                  placeholder="Phone"
                  keyboardType="phone-pad"
                  style={styles.styleTxtInput}
                />
              </View>
            </View>
          ) : (
            <InputWithIcon
              keyboardType="email-address"
              title="Email Address"
              icon={allImage.mail}
              placeholder="Email Address"
              txtStyle={{marginTop: 0, fontFamily: allFont.regular}}
            />
          )}

          <CustomButton
            onPress={() => navigation.navigate('Verification')}
            isRectangle
            text="Send Code"
            styleOverride={{marginTop: hp(3)}}
          />
        </View>
      </KeyboardAwareScrollView>
      {btnVisible && (
        <View style={globalStyle.itemInBottom}>
          <View style={styles.styleB}>
            <Text style={styles.txtB}>By continuing, you agree to our</Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('TermsConditions')}>
              <Text style={styles.txtB1}> Terms & Conditions</Text>
            </TouchableOpacity>
            <Text style={styles.txtB}>and confirm that you have read</Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('PrivacyPolicy')}>
              <Text style={styles.txtB1}> Privacy Policy</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
};

export default RegisterWith;

const styles = StyleSheet.create({
  container: {
    ...globalStyle.itemInRow,
    borderWidth: 1,
    marginTop: hp(1),
    borderRadius: wp(2),
    borderColor: allColor.borderColor,
  },
  container1: {
    height: hp(3),
    width: wp(0.01),
    borderWidth: 0.5,
    backgroundColor: allColor.borderColor,
  },
  styleTxtInput: {
    paddingHorizontal: wp(3),
    width: wp(68),
    fontSize: wp(3.4),
  },
  styleMenu: {
    height: hp(6),
    borderColor: allColor.lightGrey,
    paddingHorizontal: wp(3),
    width: wp(22),
    ...globalStyle.spaceRowItem,
  },
  styleMenu1: {
    marginTop: hp(6),
    width: wp(20),
    height: hp(15),
  },
  styleMenu2: {
    height: hp(3.5),
    borderBottomWidth: 1,
    alignItems: 'center',
    borderColor: allColor.borderColor,
  },
  styleMenuTxt: {
    fontFamily: allFont.medium,
    fontSize: wp(3),
  },
  styleImg: {height: wp(4), width: wp(4)},
  styleB: {
    paddingHorizontal: wp(6),
    flexDirection: 'row',
    width: wp(100),
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  txtB: {
    fontFamily: allFont.regular,
    textAlign: 'center',
    fontSize: wp(3.8),
  },
  txtB1: {
    color: allColor.btnColor,
    fontFamily: allFont.semiBold,
  },
});
