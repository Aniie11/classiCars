import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  TextInput,
  Modal,
  ScrollView,
  FlatList,
  ImageBackground,
} from 'react-native';
import React, {useState, useRef} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {globalStyle, allColor, allFont, allImage} from '@constants';
import HeaderTop from '@components/header/HeaderTop';

const Enquiry = ({navigation}) => {
  const [selectTabs, setSelectTabs] = useState(0);
  return (
    <View style={globalStyle.globalBg}>
      <HeaderTop title="Enquiry" />

      <View style={styles.container1}>
        {['Pending', 'Active', 'Closed'].map((item, index) => (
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

      <View
        style={{
          ...globalStyle.squareViewIcon,
          borderRadius: wp(12),
          backgroundColor: allColor.btnColor,
          position: 'absolute',
          bottom: hp(3),
          right: wp(4),
        }}>
        <Image
          resizeMode="contain"
          source={allImage.add}
          style={[globalStyle.styleImg5, {tintColor: 'white'}]}
        />
      </View>
    </View>
  );
};

export default Enquiry;

const styles = StyleSheet.create({
  container1: {flexDirection: 'row', marginTop: hp(1)},
  container2: {
    height: hp(5),
    width: wp(33),
    ...globalStyle.itemInCenter,
  },
  styleTxt2: {fontSize: wp(3.7)},
});
