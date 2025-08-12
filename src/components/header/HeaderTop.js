import {StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont, allImage, globalStyle} from '@constants';

const HeaderTop = ({
  rightImg = allImage.ring,
  sideImg = allImage.Search,
  title,
  onpressRight,
  onpressSide,
  showSideImg = true,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.styleTxt}>{title}</Text>

      <View style={globalStyle.itemInRow}>
        {showSideImg && (
          <TouchableOpacity onPress={onpressSide}>
            <Image
              resizeMode="contain"
              source={sideImg}
              style={globalStyle.styleImg6}
            />
          </TouchableOpacity>
        )}
        <TouchableOpacity onPress={onpressRight}>
          <Image
            resizeMode="contain"
            source={rightImg}
            style={{marginLeft: wp(5), ...globalStyle.styleImg6}}
          />

          {/*      <View style={styles.styleBell1}>
            <Text style={styles.bellTxt}>2</Text>
        </View>*/}
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default HeaderTop;

const styles = StyleSheet.create({
  styleBell: {
    marginRight: wp(3),
    height: wp(6),
    width: wp(6),
  },
  styleBell1: {
    position: 'absolute',
    backgroundColor: allColor.red,
    ...globalStyle.itemInCenter,
    height: wp(3.8),
    width: wp(5),
    borderRadius: wp(2),
    marginLeft: wp(3),
  },
  bellTxt: {
    color: 'white',
    fontSize: wp(2.6),
    fontFamily: allFont.regular,
  },
  container: {
    height: hp(8),
    width: wp(100),
    borderBottomWidth: 1,
    paddingHorizontal: wp(4),
    borderColor: allColor.borderColor,
    ...globalStyle.spaceRowItem,
  },
  styleTxt: {
    fontFamily: allFont.semiBold,
    fontSize: wp(4.5),
  },
});
