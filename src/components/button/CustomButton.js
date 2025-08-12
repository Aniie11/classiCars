import React from 'react';
import {View, Text, TouchableOpacity, ActivityIndicator} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont, globalStyle} from '../../constants';

const CustomButton = ({
  text,
  styleOverride,
  textOverride,
  isRectangle,
  children,
  isLoading,
  onPress,
  disabled,
  opacity = 0.7,
}) => {
  const rectangleStyle = isRectangle
    ? {
        height: hp(6.5),
        borderRadius: wp(3),
        backgroundColor: allColor.btnColor,
        ...globalStyle.itemInCenter,
        width: wp(92),
        alignSelf: 'center',
      }
    : {};

  return (
    <TouchableOpacity
      //hitSlop={{top: 15, left: 15, right: 15}}
      disabled={disabled}
      activeOpacity={opacity}
      onPress={onPress}
      style={{
        ...rectangleStyle,
        ...styleOverride,
      }}>
      {text ? (
        <View>
          {isLoading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text
              style={{
                color: 'white',
                fontFamily: allFont.medium,
                fontSize: wp(3.4),
                ...textOverride,
              }}>
              {text}
            </Text>
          )}
        </View>
      ) : (
        children
      )}
    </TouchableOpacity>
  );
};

export default CustomButton;
