import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont} from '@constants';

const HeadingText = ({txt1, txt2, styleTxt1, styleTxt2}) => {
  return (
    <View>
      <Text
        style={{
          fontFamily: allFont.bold,
          marginTop: hp(1),
          fontSize: wp(7),
          ...styleTxt1,
        }}>
        {txt1}
        <Text style={{color: allColor.theme, ...styleTxt2}}>
          {' '}
          {''}
          {txt2}!
        </Text>
      </Text>
    </View>
  );
};

export default HeadingText;

const styles = StyleSheet.create({});
