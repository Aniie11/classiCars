import {StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont, allImage, globalStyle} from '@constants';

const HeaderTop1 = ({
  leftImg = allImage.back,
  onpressBack,
  title,
  rightImg,
  onpressRight,
  showRightImg = false,
  style,
  showRightTxt = false,
  rightTxt = 'Cancel',
}) => {
  return (
    <View
      style={{
        ...styles.container,
        ...style,
      }}>
      <View style={globalStyle.itemInRow}>
        <TouchableOpacity onPress={onpressBack}>
          <Image style={globalStyle.styleImg6} source={leftImg} />
        </TouchableOpacity>
        <Text style={styles.styleTxt}>{title}</Text>
      </View>
      <View>
        {showRightTxt ? (
          <TouchableOpacity>
            <Text
              style={{
                color: allColor.touchableTxt,
                fontFamily: allFont.regular,
                fontSize: wp(3.4),
              }}>
              {rightTxt}
            </Text>
          </TouchableOpacity>
        ) : (
          <View>
            {showRightImg && (
              <TouchableOpacity onPress={onpressRight}>
                <Image style={globalStyle.styleImg5} source={rightImg} />
              </TouchableOpacity>
            )}
          </View>
        )}
      </View>
    </View>
  );
};

export default HeaderTop1;

const styles = StyleSheet.create({
  container: {
    height: hp(8),
    width: wp(100),
    borderBottomWidth: 1,
    paddingHorizontal: wp(4),
    borderColor: allColor.borderColor,
    ...globalStyle.spaceRowItem,
  },
  styleTxt: {
    fontFamily: allFont.medium,
    fontSize: wp(4),
    marginLeft: wp(5),
  },
});
