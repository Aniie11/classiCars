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
import HeaderTop1 from '@components/header/HeaderTop1';

const Policies = ({navigation}) => {
  return (
    <View style={globalStyle.globalBg}>
      <HeaderTop1
        onpressBack={() => navigation.goBack(null)}
        title="Policies"
      />
      <TouchableOpacity
        onPress={() => navigation.navigate('TermsConditions')}
        style={styles.container}>
        <Image
          resizeMode="contain"
          style={styles.styleImg}
          source={allImage.Paper1}
        />
        <Text style={globalStyle.regularTxt}>Terms & Conditions</Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => navigation.navigate('PrivacyPolicies')}
        style={styles.container}>
        <Image
          resizeMode="contain"
          style={styles.styleImg}
          source={allImage.privacy}
        />
        <Text style={globalStyle.regularTxt}>Privacy Policies</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Policies;

const styles = StyleSheet.create({
  container: {
    height: hp(7),
    ...globalStyle.itemInRow,
    paddingHorizontal: wp(4),
    ...globalStyle.bottomBorder,
  },
  styleImg: {
    ...globalStyle.styleImg5,
    tintColor: allColor.theme,
    marginRight: wp(3),
  },
});
