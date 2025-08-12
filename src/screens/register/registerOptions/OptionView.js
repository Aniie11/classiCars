import {StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';
import React, {useState, useRef} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {globalStyle, allColor, allFont, allImage} from '@constants';

const OptionView = ({onPress, icon, txt, viewStyle}) => {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.styleG, {...viewStyle}]}>
      <Image resizeMode="contain" source={icon} style={globalStyle.styleImg5} />
      <Text style={styles.txtG}>{txt}</Text>
      <View />
    </TouchableOpacity>
  );
};

export default OptionView;

const styles = StyleSheet.create({
  styleG: {
    ...globalStyle.txtInputStyle,
    ...globalStyle.spaceRowItem,
    marginTop: hp(2),
  },
  txtG: {marginLeft: wp(4), ...globalStyle.mediumTitleTxt},
});
