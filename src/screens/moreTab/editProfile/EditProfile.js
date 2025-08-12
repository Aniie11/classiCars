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
import ImageWithLoading from '@components/global/ImageWithLoading';
import CustomButton from '@components/button/CustomButton';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import InputComponent from '@components/input/InputComponent';
import ViewWithIcon from '@components/viewStyle/ViewWithIcon';

const EditProfile = ({navigation}) => {
  const [selectGender, setSelectGender] = useState(0);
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
        showRightTxt
        onpressBack={() => navigation.goBack(null)}
        title="Edit"
      />
      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: hp(10)}}>
        <View style={styles.imgView}>
          <ImageWithLoading
            source={allImage.personImg}
            style={styles.userImg}
          />
          <TouchableOpacity style={styles.camView}>
            <Image
              resizeMode="contain"
              source={allImage.Camera}
              style={styles.camIcon}
            />
          </TouchableOpacity>
        </View>
        <View style={globalStyle.marginH}>
          <InputComponent title="Full Name" placeholder="Ragnar " />
          <InputComponent title="Last Name" placeholder="Lothbrok" />
          <InputComponent
            title="Address"
            placeholder="Maitidevi, Kathmandu, Nepal"
          />
          <InputComponent
            type="email-address"
            title="Email"
            placeholder="abc@gmail.com"
          />
          <InputComponent
            type="number-pad"
            title="Phone Number"
            placeholder="9803967898"
          />
          <ViewWithIcon
            title="Date of Birth (Optional)"
            txt="17-10-1999"
            icon={allImage.calendar}
          />
          <Text
            style={{
              fontFamily: allFont.medium,
              fontSize: wp(3.8),
              marginTop: hp(2),
            }}>
            Gender
          </Text>
          <View style={globalStyle.itemInRow}>
            {['Male', 'Female', 'Other'].map((item, index) => (
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => setSelectGender(index)}
                key={index}
                style={{marginLeft: wp(4), ...globalStyle.itemInRow}}>
                <View
                  style={{
                    backgroundColor:
                      selectGender === index ? allColor.theme : '#E0E0E0',
                    ...globalStyle.itemInCenter,
                    height: wp(4.5),
                    width: wp(4.5),
                    borderRadius: wp(5),
                    marginTop: hp(1),
                    marginRight: wp(2),
                  }}>
                  {selectGender === index && (
                    <Image
                      resizeMode="contain"
                      source={allImage.tick}
                      style={{
                        height: wp(2),
                        width: wp(2),
                        tintColor: 'white',
                      }}
                    />
                  )}
                </View>
                <Text
                  style={{
                    fontFamily: allFont.regular,
                    fontSize: wp(3.4),
                    marginTop: hp(0.5),
                  }}>
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </KeyboardAwareScrollView>

      {btnVisible && (
        <View style={globalStyle.itemInBottom}>
          <CustomButton
            onPress={() => navigation.navigate('EditProfile')}
            isRectangle
            text="Save"
          />
        </View>
      )}
    </View>
  );
};

export default EditProfile;

const styles = StyleSheet.create({
  imgView: {
    marginTop: hp(3),
    ...globalStyle.itemInCenter,
    marginBottom: hp(3),
  },
  userImg: {
    height: wp(28),
    width: wp(28),
    borderRadius: wp(28),
  },
  camView: {
    marginTop: hp(-4),
    marginLeft: wp(15),
    height: wp(10),
    width: wp(10),
    borderRadius: wp(10),
    backgroundColor: 'black',
    ...globalStyle.itemInCenter,
  },
  camIcon: {...globalStyle.styleImg5, tintColor: 'white'},
});
