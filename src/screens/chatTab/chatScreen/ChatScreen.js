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

const ChatScreen = ({navigation}) => {
  return (
    <View style={globalStyle.globalBg}>
      <View style={styles.container}>
        <View style={globalStyle.itemInRow}>
          <TouchableOpacity onPress={() => navigation.goBack(null)}>
            <Image
              resizeMode="contain"
              style={globalStyle.styleImg5}
              source={allImage.back}
            />
          </TouchableOpacity>

          <View style={styles.container1}>
            <Image source={allImage.personImg} style={styles.styleImg} />

            <View>
              <Text style={styles.styleTxt}>Wade Wren</Text>
              <View style={globalStyle.itemInRow}>
                <View style={styles.container2} />
                <Text style={styles.styleTxt1}>Online</Text>
              </View>
            </View>
          </View>
        </View>
        <TouchableOpacity>
          <Image
            resizeMode="contain"
            style={globalStyle.styleImg5}
            source={allImage.menuDot}
          />
        </TouchableOpacity>
      </View>

      <View style={globalStyle.itemInBottom}>
        <View style={styles.container3}>
          <View style={styles.container4}>
            <Image
              resizeMode="contain"
              source={allImage.smiley}
              style={globalStyle.styleImg5}
            />
            <TextInput
              placeholder="Type a message"
              style={styles.styleTxtInput}
            />
            <View style={globalStyle.itemInRow}>
              <TouchableOpacity>
                <Image
                  resizeMode="contain"
                  source={allImage.cam1}
                  style={globalStyle.styleImg5}
                />
              </TouchableOpacity>
              <TouchableOpacity>
                <Image
                  resizeMode="contain"
                  source={allImage.clip}
                  style={[globalStyle.styleImg5, {marginLeft: wp(2)}]}
                />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.container5}>
            <Image
              resizeMode="contain"
              source={allImage.mic}
              style={globalStyle.styleImg5}
            />
          </View>
        </View>
      </View>
    </View>
  );
};

export default ChatScreen;

const styles = StyleSheet.create({
  container: {
    height: hp(9),
    width: wp(100),
    paddingHorizontal: wp(4),
    backgroundColor: 'white',
    ...globalStyle.spaceRowItem,
    borderBottomWidth: 1,
    borderColor: allColor.borderColor,
  },
  container1: {marginLeft: wp(4), ...globalStyle.itemInRow},
  styleImg: {
    height: wp(10),
    width: wp(10),
    borderRadius: wp(10),
    marginRight: wp(3),
  },
  styleTxt: {
    color: 'black',
    fontFamily: allFont.medium,
    marginBottom: hp(0.5),
    fontSize: wp(3.4),
  },
  container2: {
    backgroundColor: allColor.secondartSubTxt,
    height: wp(2),
    width: wp(2),
    borderRadius: wp(2),
  },
  styleTxt1: {
    color: 'black',
    fontFamily: allFont.regular,
    marginLeft: wp(2),
    fontSize: wp(3.2),
  },
  container3: {
    ...globalStyle.spaceRowItem,
    paddingHorizontal: wp(4),
    width: wp(100),
  },
  container4: {
    ...globalStyle.txtInputStyle,
    ...globalStyle.spaceRowItem,
    width: wp(78),
    backgroundColor: allColor.bg,
  },

  styleTxtInput: {width: wp(45)},
  container5: {
    height: wp(10),
    width: wp(10),
    borderRadius: wp(10),
    backgroundColor: allColor.btnColor,
    ...globalStyle.itemInCenter,
  },
});
