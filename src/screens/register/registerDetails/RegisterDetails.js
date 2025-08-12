import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  TextInput,
  Modal,
  ScrollView,
} from 'react-native';
import React, {useState, useRef} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  Menu,
  MenuOptions,
  MenuOption,
  MenuTrigger,
} from 'react-native-popup-menu';
import {globalStyle, allColor, allFont, allImage} from '@constants';
import CustomButton from '@components/button/CustomButton';
import HeadingText from '@components/header/HeadingText';
import InputComponent from '@components/input/InputComponent';
import ViewWithIcon from '@components/viewStyle/ViewWithIcon';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import InputPassword from '@components/input/InputPassword';
import SuccessModal from '@components/success/SuccessModal';

const RegisterDetails = ({navigation}) => {
  const [popupValue, setPopupValue] = useState('977');
  const [successModal, setSuccessModal] = useState(false);

  return (
    <View style={globalStyle.globalBg}>
      <View style={globalStyle.margin}>
        <TouchableOpacity onPress={() => navigation.goBack(null)}>
          <Image source={allImage.back} style={globalStyle.styleImg6} />
        </TouchableOpacity>
        <HeadingText txt1="Register" />
      </View>
      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: hp(3)}}>
        <View style={styles.container}>
          <Image source={allImage.personImg} style={styles.styleImg} />
          <View style={styles.container3}>
            <Image
              resizeMode="contain"
              source={allImage.Camera}
              style={globalStyle.styleImg5}
            />
          </View>
        </View>

        <View style={globalStyle.margin}>
          <InputComponent title="First Name" placeholder="Enter first name" />
          <InputComponent title="Last Name" placeholder="Enter last name" />
          <InputComponent title="Address" placeholder="Enter your address" />

          <View>
            <Text style={globalStyle.regularTxt}>Phone Number</Text>

            <View style={styles.containerA}>
              <Menu>
                <MenuTrigger>
                  <View style={styles.styleMenu}>
                    <Text style={styles.styleMenuTxt}>+{popupValue}</Text>
                    <Image
                      source={allImage.dropDown}
                      resizeMode="contain"
                      style={[styles.styleIcon, {tintColor: 'black'}]}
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

          <InputComponent
            keyboardType="email-address"
            title="Email Address"
            placeholder="Enter your email address"
          />
          <ViewWithIcon
            title="Date of Birth (Optional)"
            txt="DD - MM - YYYY"
            icon={allImage.calendar}
          />
          <InputPassword title="Password" placeholder="Enter your password" />
          <InputPassword
            title="Confirm Password"
            placeholder="Confirm your password"
          />
          <CustomButton
            onPress={() => {
              setSuccessModal(true);
              setTimeout(() => {
                navigation.navigate('Login');
                setSuccessModal(false);
              }, 2500);
            }}
            isRectangle
            text="Register"
            styleOverride={{marginVertical: hp(3)}}
          />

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
      </KeyboardAwareScrollView>
      <Modal
        animationType="fade"
        visible={successModal}
        onRequestClose={() => {
          setSuccessModal(false);
        }}>
        <SuccessModal txt="Register" txt1="Successful" />
      </Modal>
    </View>
  );
};

export default RegisterDetails;

const styles = StyleSheet.create({
  container: {marginTop: hp(3), alignSelf: 'center'},
  styleImg: {height: wp(28), width: wp(28), borderRadius: wp(28)},
  container2: {marginHorizontal: wp(4), paddingBottom: hp(5)},
  container3: {
    height: wp(9),
    width: wp(9),
    borderRadius: wp(9),
    alignSelf: 'center',
    ...globalStyle.itemInCenter,
    marginLeft: wp(20),
    marginTop: hp(-5),
    backgroundColor: 'black',
  },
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

  containerA: {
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
  styleIcon: {height: wp(4), width: wp(4)},
});
