import {
  StyleSheet,
  Text,
  View,
  ImageBackground,
  Image,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont, allImage, globalStyle} from '@constants';

const CarDetailsCard = ({styleView, styleImg, styleLike, onPress}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={{
        marginLeft: wp(4),
        width: wp(75),
        marginTop: hp(2),
        borderTopRightRadius: wp(5),
        borderTopLeftRadius: wp(5),
        overflow: 'hidden',
        backgroundColor: 'white',
        paddingBottom: hp(2),
        ...styleView,
      }}>
      <ImageBackground
        source={allImage.personImg}
        style={{
          height: hp(20),
          width: wp(75),
          paddingHorizontal: wp(3),
          borderRadius: wp(5),
          ...styleImg,
        }}>
        <View style={globalStyle.spaceRowItem}>
          <View
            style={{
              backgroundColor: allColor.theme,
              ...globalStyle.spaceRowItem,
              paddingHorizontal: wp(3),
              width: wp(24),
              height: hp(4.3),
              borderRadius: wp(2),
              marginTop: hp(1),
            }}>
            <Image
              resizeMode="contain"
              source={allImage.star}
              style={{height: wp(3.5), width: wp(3.5)}}
            />
            <Text
              style={{
                color: 'white',
                fontFamily: allFont.regular,
                fontSize: wp(3),
              }}>
              Featured
            </Text>
          </View>
          <View
            style={{
              height: wp(10),
              width: wp(10),
              borderRadius: wp(3),
              backgroundColor: 'black',
              ...globalStyle.itemInCenter,
              ...styleLike,
            }}>
            <Image
              resizeMode="contain"
              source={allImage.Heart1}
              style={{...globalStyle.styleImg5, tintColor: 'white'}}
            />
          </View>
        </View>
        <View style={{}}>
          <View
            style={{
              backgroundColor: allColor.theme,
              width: wp(15),
              height: hp(4.3),
              borderRadius: wp(2),
              marginTop: hp(9),
              ...globalStyle.itemInCenter,
            }}>
            <Text
              style={{
                color: 'white',
                fontFamily: allFont.regular,
                fontSize: wp(3),
              }}>
              Used
            </Text>
          </View>
        </View>
      </ImageBackground>

      <View style={{flexDirection: 'row'}}>
        {['Audi', 'White', 'Automatic'].map((item, index) => (
          <View
            key={index}
            style={{
              backgroundColor: allColor.bg,
              // width: wp(15),
              height: hp(4.3),
              borderRadius: wp(2),
              marginTop: hp(2),
              ...globalStyle.itemInCenter,
              paddingHorizontal: wp(4),
              marginLeft: wp(4),
            }}>
            <Text
              style={{
                fontFamily: allFont.semiBold,
                fontSize: wp(3.2),
              }}>
              {item}
            </Text>
          </View>
        ))}
      </View>

      <View style={{marginTop: hp(2), ...globalStyle.spaceRowItem}}>
        <Text
          style={{
            color: allColor.priceColor,
            fontFamily: allFont.bold,
            fontSize: wp(5),
          }}>
          $ 220,000
        </Text>

        <View style={globalStyle.itemInRow}>
          <Text style={[globalStyle.regularTxt, {fontSize: wp(3)}]}>
            Sale By:
          </Text>
          <View
            style={{
              backgroundColor: allColor.fadedGreen,
              width: wp(15),
              height: hp(4),
              borderRadius: wp(2),
              ...globalStyle.itemInCenter,
              marginLeft: wp(1),
            }}>
            <Text
              style={{
                color: allColor.secondartSubTxt,
                fontFamily: allFont.semiBold,
                fontSize: wp(3),
              }}>
              Owner
            </Text>
          </View>
        </View>
      </View>

      <Text style={globalStyle.headerTxt}>Audi Car for Sale</Text>
      <View style={{marginTop: hp(1), ...globalStyle.itemInRow}}>
        <Image
          resizeMode="contain"
          source={allImage.location}
          style={globalStyle.styleImg5}
        />
        <Text style={[globalStyle.regularTxt, {marginLeft: wp(2)}]}>
          Sydney, New South Wales
        </Text>
      </View>
      <Text
        style={{
          marginTop: hp(1),
          fontFamily: allFont.regular,
          color: allColor.subTitle,
          fontSize: wp(3.4),
        }}>
        14 Days ago
      </Text>
    </TouchableOpacity>
  );
};

export default CarDetailsCard;

const styles = StyleSheet.create({});
