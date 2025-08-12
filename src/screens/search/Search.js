import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import React, {useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont, allImage, globalStyle} from '@constants';

const Search = ({navigation}) => {
  return (
    <View style={globalStyle.globalBg}>
      <View style={styles.container}>
        <TouchableOpacity onPress={() => navigation.goBack(null)}>
          <Image
            resizeMode="contain"
            source={allImage.back}
            style={globalStyle.styleImg6}
          />
        </TouchableOpacity>
        <View style={styles.container1}>
          <Image
            resizeMode="contain"
            source={allImage.Search}
            style={globalStyle.styleImg5}
          />
          <TextInput placeholder="Search" style={styles.styleInput} />

          <View
            style={{
              backgroundColor: allColor.iconColor,
              ...globalStyle.itemInCenter,
              ...globalStyle.styleImg5,
              borderRadius: wp(6),
            }}>
            <Image
              resizeMode="contain"
              source={allImage.cross}
              style={{height: wp(3), width: wp(3), tintColor: 'white'}}
            />
          </View>
        </View>
      </View>

      <View style={styles.container2}>
        <Text style={styles.styleTxt1}>Marketing</Text>
      </View>

      <Text style={styles.styleTxt2}>Recently Searched</Text>

      <View style={styles.container3}>
        <View style={globalStyle.itemInRow}>
          <Image source={allImage.time} style={styles.styleImg1} />
          <View style={{marginLeft: wp(2), width: wp(60)}}>
            <Text style={globalStyle.regularTxt}>General Awareness</Text>
          </View>
        </View>
        <Image source={allImage.cross} style={styles.styleImg1} />
      </View>
    </View>
  );
};

export default Search;

const styles = StyleSheet.create({
  container: {
    height: hp(10),
    ...globalStyle.viewCard,
    ...globalStyle.spaceRowItem,
  },
  container1: {
    ...globalStyle.txtInputStyle,
    width: wp(82),
    height: hp(6),
    borderWidth: 0,
    backgroundColor: allColor.inputBg,
    ...globalStyle.spaceRowItem,
  },
  styleInput: {width: wp(57), marginLeft: wp(2)},
  styleTxt: {color: allColor.touchableTxt, fontFamily: allFont.medium},
  container2: {
    paddingBottom: hp(2),
    paddingHorizontal: wp(4),
  },
  styleTxt1: {...globalStyle.regularTxt, marginTop: hp(2)},
  styleTxt2: {...globalStyle.semiTitleTxt, ...globalStyle.margin},
  container3: {
    paddingHorizontal: wp(4),
    borderBottomWidth: 1,
    paddingVertical: hp(2),
    borderColor: allColor.borderColor,
    ...globalStyle.spaceRowItem,
  },
  styleImg: {tintColor: allColor.grey, marginRight: wp(2)},
  styleImg1: {tintColor: allColor.grey, ...globalStyle.styleImg5},
});
