import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  TextInput,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allFont, allColor, allImage, globalStyle} from '@constants';
import ImageWithLoading from '@components/global/ImageWithLoading';
import CustomButton from '@components/button/CustomButton';

const AgentEnquireCard = ({
  item = {
    agentPhoto: allImage.personImg,
    agentName: 'Lindas Lockwood',
  },

  onpressEnquire,
  styleView,
  onpressMakeOffer,
}) => {
  return (
    <View>
      <View style={[styles.styleB1, {...styleView}]}>
        <View style={globalStyle.spaceRowItem}>
          <ImageWithLoading source={item.agentPhoto} style={styles.imgB} />
          <View>
            <Text style={globalStyle.personTxt}>{item.agentName}</Text>
            <View style={styles.styleB2}>
              <CustomButton
                onPress={onpressEnquire}
                isRectangle
                text="ENQUIRE"
                textOverride={styles.btnTxt}
                styleOverride={styles.styleB6}
              />
              <CustomButton
                onPress={onpressMakeOffer}
                isRectangle
                text="Make an Offer"
                textOverride={styles.btnTxt1}
                styleOverride={styles.styleBtn}
              />
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

export default AgentEnquireCard;

const styles = StyleSheet.create({
  styleB1: {
    backgroundColor: allColor.bg,
    paddingHorizontal: wp(4),
    paddingVertical: hp(3),
    //...globalStyle.shadow,
    ...globalStyle.spaceRowItem,
    borderTopLeftRadius: wp(6),
    borderTopRightRadius: wp(6),
  },
  styleB2: {
    ...globalStyle.itemInRow,
    marginTop: hp(1),
  },
  imgB: {
    height: wp(15),
    width: wp(15),
    borderRadius: wp(2),
    marginRight: wp(4),
  },
  styleB4: {marginTop: hp(2), ...globalStyle.itemInRow},
  styleB5: {
    height: wp(8),
    width: wp(8),
    borderRadius: wp(2),
    backgroundColor: allColor.bg,
    ...globalStyle.itemInCenter,
  },
  styleB6: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#40B866',
    width: wp(23),
    height: hp(4.8),
  },
  btnTxt: {color: '#40B866', fontSize: wp(3)},
  styleBtn: {
    width: wp(35),
    marginLeft: wp(2),
    height: hp(4.8),
  },
  btnTxt1: {fontSize: wp(3.2)},
});
