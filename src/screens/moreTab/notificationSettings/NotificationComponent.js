import {StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';
import React, {useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {globalStyle, allColor, allFont, allImage} from '@constants';
import ToggleSwitch from 'toggle-switch-react-native';

const NotificationComponent = ({title, text}) => {
  const [isToogleSwitch, setIsToogleSwitch] = useState(false);
  return (
    <View style={styles.container}>
      <View style={{width: wp(72)}}>
        <Text style={styles.styleTxt}>{title}</Text>
        <Text style={styles.styleTxt1}>{text}</Text>
      </View>

      <ToggleSwitch
        size="small"
        isOn={isToogleSwitch}
        onColor={allColor.btnColor}
        offColor={allColor.lightGrey}
        onToggle={() => {
          setIsToogleSwitch(!isToogleSwitch);
        }}
      />
    </View>
  );
};

export default NotificationComponent;

const styles = StyleSheet.create({
  container: {
    ...globalStyle.spaceRowItem,
    marginHorizontal: wp(4),
    borderBottomColor: allColor.borderColor,
    borderBottomWidth: 0.7,
    paddingVertical: hp(2),
  },

  styleTxt: {
    fontFamily: allFont.semiBold,
    fontSize: wp(3.5),
  },
  styleTxt1: {
    fontFamily: allFont.regular,
    fontSize: wp(3.2),
    color: allColor.subTitle,
    marginTop: hp(0.5),
  },

  containera: {marginTop: hp(1), ...globalStyle.itemInRow},
  styleTxta: {
    color: allColor.red,
    fontSize: wp(3.4),
    fontFamily: allFont.medium,
  },
  styleImga: {
    height: wp(4),
    width: wp(4),
    tintColor: allColor.red,
  },
});
