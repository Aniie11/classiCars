import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from 'react-native';
import React, {useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {globalStyle, allColor, allFont, allImage} from '@constants';

const MyEnquiryCard = ({showOffer = false, onPress}) => {
  return (
    <TouchableOpacity onPress={onPress} style={globalStyle.viewCard}>
      <View style={globalStyle.spaceRowItem}>
        <Text style={globalStyle.semiTitleTxt}>Audi Car for Sale</Text>
        <Text style={globalStyle.priceTxt}>$100,500</Text>
      </View>
      <View style={[globalStyle.spaceRowItem, {marginTop: hp(1)}]}>
        <Text style={globalStyle.subTitleTxt}>Enquiry Agent</Text>
        <Text style={globalStyle.personTxt}>Linda Lockwood</Text>
      </View>
      {showOffer && (
        <View style={[globalStyle.spaceRowItem, {marginTop: hp(1)}]}>
          <Text style={globalStyle.subTitleTxt}>Offered Price</Text>
          <Text style={[globalStyle.boldTxt, {fontSize: wp(4)}]}>$90,000</Text>
        </View>
      )}

      <Text
        style={{
          ...globalStyle.dateTxt,
          textAlign: 'right',
          marginTop: hp(1),
        }}>
        Wed, 02 Jun, 2022
      </Text>
    </TouchableOpacity>
  );
};

export default MyEnquiryCard;

const styles = StyleSheet.create({});
