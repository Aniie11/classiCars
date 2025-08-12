import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
} from 'react-native';
import React, {useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont, globalStyle, allImage} from '@constants';

const InputWithIcon = ({
  title,
  showTitle = true,
  isRequired = false,
  txtStyle,
  styleView,
  styleInput,
  icon,
  ...props
}) => {
  return (
    <View>
      {showTitle && (
        <Text
          style={{
            fontFamily: allFont.medium,
            fontSize: wp(3.8),
            marginTop: hp(2),
            ...txtStyle,
          }}>
          {title}
          {isRequired && <Text style={{color: 'red'}}>*</Text>}
        </Text>
      )}

      <View style={[styles.inputView, {...styleView}]}>
        <Image resizeMode="contain" source={icon} style={styles.styleImg1} />
        <TextInput style={[styles.inputView1, {...styleInput}]} {...props} />
      </View>
    </View>
  );
};

export default InputWithIcon;

const styles = StyleSheet.create({
  inputView: {
    ...globalStyle.txtInputStyle,
    marginTop: hp(1),
    ...globalStyle.spaceRowItem,
  },
  inputView1: {width: wp(75)},
  styleImg1: {...globalStyle.styleImg6, tintColor: allColor.lightGrey},
});
