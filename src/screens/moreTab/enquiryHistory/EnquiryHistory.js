import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  FlatList,
  TextInput,
} from 'react-native';
import React, {useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {globalStyle, allColor, allFont, allImage} from '@constants';
import HeaderTop1 from '@components/header/HeaderTop1';

const EnquiryHistory = ({navigation, route}) => {
  const showOffer = route.params.showOffer;

  const details = ({title, value}) => (
    <View
      style={{
        paddingVertical: hp(1),
        ...globalStyle.spaceRowItem,
        ...globalStyle.bottomBorder,
        marginTop: hp(1),
      }}>
      <Text style={globalStyle.subTitleTxt}>{title}</Text>
      <Text
        style={[
          globalStyle.regularTxt,
          {
            fontSize: title === 'Offered Price' ? wp(4.5) : wp(3.4),
            color: title === 'Offered Price' ? allColor.priceColor : 'black',
            fontFamily:
              title === 'Offered Price' ? allFont.bold : allFont.regular,
          },
        ]}>
        {value}
      </Text>
    </View>
  );
  return (
    <View style={globalStyle.globalBg}>
      <HeaderTop1
        onpressBack={() => navigation.goBack(null)}
        title="Enquiry History"
      />

      <View style={globalStyle.margin}>
        <View style={globalStyle.spaceRowItem}>
          <Text style={globalStyle.semiTitleTxt}>Audi Car for Sale</Text>
          <Text style={globalStyle.priceTxt}>$100,500</Text>
        </View>
        <View>
          {details({
            title: 'Full Name',
            value: 'Ragnar Lothbrok',
          })}
          {details({
            title: 'Email Address',
            value: 'Ragnar007@gmail.com',
          })}
          {details({
            title: 'Agent Name',
            value: 'Linda Lockwood',
          })}
          {details({
            title: 'Enquiry Date',
            value: 'Wed, 02 Jun, 2022',
          })}
          {showOffer && (
            <View>
              {details({
                title: 'Offered Price',
                value: '$90,000',
              })}
            </View>
          )}
          <Text style={[globalStyle.subTitleTxt, {marginTop: hp(2)}]}>
            Description
          </Text>
          <Text style={globalStyle.descriptionTxt}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lobortis
            lectus tellus senectus quisque eu in imperdiet sem. Feugiat urna,
            mus quam placerat sem bibendum sit bibendum pulvinar.
          </Text>
        </View>
      </View>
    </View>
  );
};

export default EnquiryHistory;

const styles = StyleSheet.create({});
