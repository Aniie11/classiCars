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
import ImageWithLoading from '@components/global/ImageWithLoading';
import CustomButton from '@components/button/CustomButton';

const Profile = ({navigation}) => {
  const details = ({title, value}) => (
    <View style={{marginTop: hp(1), marginHorizontal: wp(4)}}>
      <View
        style={{
          ...globalStyle.bottomBorder,
          paddingBottom: hp(1),
          marginTop: hp(2),
        }}>
        <Text style={globalStyle.regularTxt}>{title}</Text>
        <Text style={[globalStyle.semiTitleTxt, {fontSize: wp(3.8)}]}>
          {value}
        </Text>
      </View>
    </View>
  );
  return (
    <View style={globalStyle.globalBg}>
      <HeaderTop1 onpressBack={() => navigation.goBack(null)} title="Profile" />
      <ImageWithLoading source={allImage.personImg} style={styles.styleImg} />
      <View>
        {details({
          title: 'Full Name',
          value: 'Ragnar Lothbrok',
        })}
        {details({
          title: 'Phone',
          value: '9803967898',
        })}
        {details({
          title: 'Email Address',
          value: 'Ragnar007@gmail.com',
        })}
        {details({
          title: 'Address',
          value: 'Kathmandu, Nepal',
        })}
        {details({
          title: 'Gender',
          value: 'Male',
        })}
        {details({
          title: 'Date of Birth',
          value: '17-08-1998',
        })}
      </View>
      <View style={globalStyle.itemInBottom}>
        <CustomButton
          onPress={() => navigation.navigate('EditProfile')}
          isRectangle
          text="Edit Profile"
        />
      </View>
    </View>
  );
};

export default Profile;

const styles = StyleSheet.create({
  styleImg: {
    height: wp(30),
    width: wp(30),
    borderRadius: wp(30),
    marginTop: hp(3),
  },
});
