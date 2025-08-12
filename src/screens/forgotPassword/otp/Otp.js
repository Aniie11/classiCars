import {StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';
import React, {useState, useRef} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {globalStyle, allColor, allFont, allImage} from '@constants';
import CustomButton from '@components/button/CustomButton';
import OtpCodeInput from '@components/input/OtpCodeInput';
import HeadingText from '@components/header/HeadingText';

const Otp = ({navigation}) => {
  const input1 = useRef();
  const input2 = useRef();
  const input3 = useRef();
  const input4 = useRef();
  const input5 = useRef();
  const input6 = useRef();
  const [code0, setCode0] = useState('');
  const [code1, setCode1] = useState('');
  const [code2, setCode2] = useState('');
  const [code3, setCode3] = useState('');
  const [code4, setCode4] = useState('');
  const [code5, setCode5] = useState('');
  return (
    <View style={globalStyle.globalBg}>
      <View style={styles.styleHeader}>
        <TouchableOpacity onPress={() => navigation.goBack(null)}>
          <Image source={allImage.back} style={globalStyle.styleImg6} />
        </TouchableOpacity>
        <HeadingText txt1="OTP" txt2="Verification" />

        <Text style={styles.headerTxt2}>
          A text message with 6-digit verification code was just sent to{'\n'}
          <Text style={styles.headerTxt3}>abc1235@gmail.com</Text>
        </Text>
        <View style={globalStyle.spaceRowItem}>
          <OtpCodeInput
            value={code0}
            inputRef={input1}
            onSubmitEditing={() => input2.current.focus()}
            onChangeText={val => {
              setCode0(val);
              if (val != '') {
                input2.current.focus();
              }
            }}
          />
          <OtpCodeInput
            keyPress={({nativeEvent}) => {
              if (nativeEvent.key === 'Backspace') {
                input1.current.focus();
              }
            }}
            inputRef={input2}
            onSubmitEditing={() => input3.current.focus()}
            onChangeText={val => {
              setCode1(val);
              if (val != '') {
                input3.current.focus();
              }
            }}
          />
          <OtpCodeInput
            keyPress={({nativeEvent}) => {
              if (nativeEvent.key === 'Backspace') {
                input2.current.focus();
              }
            }}
            inputRef={input3}
            onSubmitEditing={() => input4.current.focus()}
            onChangeText={val => {
              setCode2(val);
              if (val != '') {
                input4.current.focus();
              }
            }}
          />
          <OtpCodeInput
            keyPress={({nativeEvent}) => {
              if (nativeEvent.key === 'Backspace') {
                input3.current.focus();
              }
            }}
            inputRef={input4}
            onSubmitEditing={() => input5.current.focus()}
            onChangeText={val => {
              setCode4(val);
              if (val != '') {
                input5.current.focus();
              }
            }}
          />
          <OtpCodeInput
            keyPress={({nativeEvent}) => {
              if (nativeEvent.key === 'Backspace') {
                input4.current.focus();
              }
            }}
            inputRef={input5}
            onSubmitEditing={() => input6.current.focus()}
            onChangeText={val => {
              setCode4(val);
              if (val != '') {
                input6.current.focus();
              }
            }}
          />
          <OtpCodeInput
            keyPress={({nativeEvent}) => {
              if (nativeEvent.key === 'Backspace') {
                input5.current.focus();
              }
            }}
            inputRef={input6}
            onSubmitEditing={() => ''}
            onChangeText={val => setCode5(val)}
          />
        </View>

        <Text style={styles.styleTxt}>
          Resend Code in<Text style={styles.styleTxt1}> 0:20s</Text>
        </Text>

        <CustomButton
          onPress={() => {
            navigation.navigate('ResetPassword');
          }}
          isRectangle
          styleOverride={styles.styleBtn}
          text="Verify"
        />
        <TouchableOpacity style={{alignItems: 'center', marginTop: hp(4)}}>
          <Text style={globalStyle.regularTxt}>Didn’t receive the code?</Text>

          <Text
            style={{
              fontFamily: allFont.medium,
              color: allColor.touchableTxt,
              fontSize: wp(3.2),
            }}>
            Try another phone number
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Otp;

const styles = StyleSheet.create({
  styleHeader: {paddingHorizontal: wp(4), marginTop: hp(3)},
  headerTxt: {
    fontFamily: allFont.bold,
    fontSize: wp(6),
    marginTop: hp(3),
    color: allColor.heading,
    marginBottom: hp(3),
  },
  headerTxt1: {color: allColor.secondary},
  headerTxt2: {
    fontFamily: allFont.regular,
    color: allColor.subTitle,
    marginTop: hp(2),
  },
  headerTxt3: {
    fontFamily: allFont.medium,
    color: allColor.touchableTxt,
    marginTop: hp(2),
  },
  styleTxt: {
    fontFamily: allFont.medium,
    textAlign: 'center',
    marginTop: hp(3),
    fontSize: wp(3.5),
  },
  styleTxt1: {color: allColor.theme},
  styleBtn: {marginTop: hp(4)},
  styleModal: {flex: 1, backgroundColor: 'white'},
  ModalTxt: {
    fontFamily: allFont.bold,
    color: allColor.heading,
    textAlign: 'center',
    marginTop: hp(15),
    fontSize: wp(7),
  },
  ModalTxt1: {color: allColor.theme},
});
