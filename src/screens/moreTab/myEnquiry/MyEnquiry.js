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
import MyEnquiryCard from './MyEnquiryCard';

const MyEnquiry = ({navigation}) => {
  const [selectTabs, setSelectTabs] = useState(0);

  return (
    <View style={globalStyle.globalBg}>
      <HeaderTop1
        onpressBack={() => navigation.goBack(null)}
        title="My Enquiry"
      />
      <View style={styles.container1}>
        {['Enquiry History', 'Offer History'].map((item, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => setSelectTabs(index)}
            style={{
              ...styles.container2,
              borderBottomWidth: selectTabs === index ? 1.8 : 0.8,
              borderColor:
                selectTabs === index ? allColor.theme : allColor.borderColor,
            }}>
            <Text
              style={[
                styles.styleTxt2,
                {
                  fontFamily:
                    selectTabs === index ? allFont.medium : allFont.regular,
                },
              ]}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={globalStyle.flex1}>
        {selectTabs === 0 && (
          <FlatList
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{paddingBottom: hp(2)}}
            data={[0, 1, 2, 3, 4]}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({item, index}) => (
              <MyEnquiryCard
                onPress={() =>
                  navigation.navigate('EnquiryHistory', {showOffer: false})
                }
              />
            )}
          />
        )}
        {selectTabs === 1 && (
          <FlatList
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{paddingBottom: hp(2)}}
            data={[0, 1, 2, 3, 4]}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({item, index}) => (
              <MyEnquiryCard
                showOffer
                onPress={() =>
                  navigation.navigate('EnquiryHistory', {showOffer: true})
                }
              />
            )}
          />
        )}
      </View>
    </View>
  );
};

export default MyEnquiry;

const styles = StyleSheet.create({
  container1: {flexDirection: 'row', marginTop: hp(1)},
  container2: {
    height: hp(5.3),
    width: wp(50),
    ...globalStyle.itemInCenter,
  },
  styleTxt2: {fontSize: wp(3.7)},
});
