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

const ViewWithIcon = ({
  title,
  showTitle = true,
  isRequired = false,
  txt,
  titleTxt,
  styleView,
  styleTxt,
  icon,
  onPress,
}) => {
  return (
    <View>
      {showTitle && (
        <Text
          style={{
            fontFamily: allFont.medium,
            fontSize: wp(3.8),
            marginTop: hp(2),
            ...titleTxt,
          }}>
          {title}
          {isRequired && <Text style={{color: 'red'}}>*</Text>}
        </Text>
      )}

      <TouchableOpacity
        onPress={onPress}
        style={[styles.inputView, {...styleView}]}>
        <Text
          style={{
            fontFamily: allFont.regular,
            fontSize: wp(3.8),
            color: '#42526D',
            ...styleTxt,
          }}>
          {txt}
        </Text>
        <Image resizeMode="contain" source={icon} style={styles.styleImg1} />
      </TouchableOpacity>
    </View>
  );
};

export default ViewWithIcon;

const styles = StyleSheet.create({
  inputView: {
    ...globalStyle.txtInputStyle,
    marginTop: hp(1),
    ...globalStyle.spaceRowItem,
  },

  styleImg1: {...globalStyle.styleImg5, tintColor: allColor.iconColor},
});
