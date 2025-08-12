import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
} from 'react-native';
import React, {useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont, globalStyle, allImage} from '@constants';

const InputPassword = ({
  title,
  showTitle = true,
  isRequired = false,
  txtStyle,
  styleView,
  styleInput,
  ...props
}) => {
  const [showPw, setShowPw] = useState(true);

  return (
    <View>
      {showTitle && (
        <Text
          style={{
            fontFamily: allFont.medium,
            fontSize: wp(3.8),
            marginTop: hp(2),
            ...txtStyle,
          }}>
          {title}
          {isRequired && <Text style={{color: 'red'}}>*</Text>}
        </Text>
      )}

      <View style={[styles.inputView, {...styleView}]}>
        <TextInput
          secureTextEntry={showPw}
          style={[styles.inputView1, {...styleInput}]}
          {...props}
        />
        <TouchableOpacity onPress={() => setShowPw(!showPw)}>
          <Image
            resizeMode="contain"
            source={showPw ? allImage.Show : allImage.hide}
            style={styles.styleImg1}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default InputPassword;

const styles = StyleSheet.create({
  inputView: {
    ...globalStyle.txtInputStyle,
    marginTop: hp(1),
    ...globalStyle.spaceRowItem,
  },
  inputView1: {width: wp(75)},
  styleImg1: {...globalStyle.styleImg6, tintColor: allColor.lightGrey},
});
