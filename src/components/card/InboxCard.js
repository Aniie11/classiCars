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

const InboxCard = ({onPress}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        ...globalStyle.viewCard,
        flexDirection: 'row',
        justifyContent: 'space-between',
      }}>
      <Image
        source={allImage.personImg}
        style={{
          height: wp(13),
          width: wp(13),
          borderRadius: wp(13),
        }}
      />
      <View style={{width: wp(65)}}>
        <Text style={{fontFamily: allFont.semiBold, fontSize: wp(3.5)}}>
          Tiana Dias
        </Text>
        <Text style={globalStyle.desTxt1}>
          Hi Jake, how are you? I saw on Jungle that we have Dragonfly in
          common.😄
        </Text>
      </View>
      <View>
        <Text
          style={{
            fontFamily: allFont.regular,
            fontSize: wp(3),
            color: allColor.subTitle,
          }}>
          14:50
        </Text>
        <View
          style={{
            backgroundColor: allColor.red,
            ...globalStyle.itemInCenter,
            height: wp(5),
            width: wp(5),
            borderRadius: wp(5),
            marginTop: hp(1),
            alignSelf: 'flex-end',
          }}>
          <Text
            style={{
              color: 'white',
              fontSize: wp(2.6),
              fontFamily: allFont.regular,
            }}>
            2
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default InboxCard;

const styles = StyleSheet.create({});
