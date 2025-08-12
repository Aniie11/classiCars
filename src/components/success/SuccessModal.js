import {StyleSheet, Text, View, TextInput} from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allFont, allColor, globalStyle} from '../../constants';
import LottieView from 'lottie-react-native';

let successLoader = require('@constants/loader/success.json');

const SuccessModal = ({txt, txt1}) => {
  return (
    <View style={styles.styleModal}>
      <Text style={styles.ModalTxt}>
        {txt}
        {'\n'}
        <Text style={styles.ModalTxt1}>{txt1}!</Text>
      </Text>
      <LottieView
        source={successLoader}
        autoPlay
        loop
        style={{
          height: wp(65),
          width: wp(65),
          alignSelf: 'center',
        }}
      />
    </View>
  );
};

export default SuccessModal;

const styles = StyleSheet.create({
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
