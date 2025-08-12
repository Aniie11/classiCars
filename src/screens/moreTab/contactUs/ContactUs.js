import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Modal,
} from 'react-native';
import React, {useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {globalStyle, allColor, allFont, allImage} from '@constants';
import HeaderTop1 from '@components/header/HeaderTop1';
import CustomButton from '@components/button/CustomButton';

const ContactUs = ({navigation}) => {
  const [openModal, setOpenModal] = useState(false);
  return (
    <View style={globalStyle.globalBg}>
      <HeaderTop1
        onpressBack={() => navigation.goBack(null)}
        title="Contact Us"
      />
      <Image
        resizeMode="contain"
        source={allImage.support}
        style={styles.styleImg}
      />
      <Text style={styles.styleTxt}>How can we help you?</Text>
      <Text style={styles.styleTxt1}>
        It looks like you are experiencing problems.{'\n'}We are here to help so
        please{'\n'}get in touch with us
      </Text>
      <View style={styles.container}>
        <TouchableOpacity style={styles.container1}>
          <Image
            resizeMode="contain"
            source={allImage.calling}
            style={styles.styleImg1}
          />
          <Text style={styles.styleTxt2}>Call Us</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setOpenModal(true)}
          style={styles.container1}>
          <Image
            resizeMode="contain"
            source={allImage.msg}
            style={styles.styleImg1}
          />
          <Text style={styles.styleTxt2}>Message Us</Text>
        </TouchableOpacity>
      </View>
      <Modal
        animationType="slide"
        transparent={true}
        visible={openModal}
        onRequestClose={() => {
          setOpenModal(false);
        }}>
        <View style={styles.styleModal}>
          <TouchableOpacity
            activeOpacity={1}
            onPress={() => setOpenModal(false)}
            style={styles.styleModal1}>
            <Image
              resizeMode="contain"
              source={allImage.cross}
              style={globalStyle.styleImg6}
            />
          </TouchableOpacity>
          <View style={styles.styleModal2}>
            <Text style={styles.ModaTxt}>Send a Message</Text>
            <TextInput
              multiline={true}
              placeholder="Type your message here..."
              style={styles.ModalInput}
            />
            <CustomButton isRectangle text="Send" />
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default ContactUs;

const styles = StyleSheet.create({
  styleImg: {
    width: wp(85),
    height: hp(30),
    marginTop: hp(3),
    alignSelf: 'center',
  },
  styleTxt: {
    fontFamily: allFont.bold,
    textAlign: 'center',
    marginTop: hp(4),
    fontSize: wp(4.5),
    color: allColor.theme,
  },
  styleTxt1: {
    ...globalStyle.desTxt1,
    textAlign: 'center',
  },
  container: {
    marginTop: hp(7),
    ...globalStyle.spaceRowItem,
    paddingHorizontal: wp(4),
  },
  container1: {
    width: wp(43),
    height: wp(43),
    borderRadius: wp(2),
    backgroundColor: allColor.bg,
    ...globalStyle.itemInCenter,
  },
  styleImg1: {height: wp(7), width: wp(7)},
  styleTxt2: {
    textAlign: 'center',
    fontFamily: allFont.medium,
    marginTop: hp(2),
    fontSize: wp(3.8),
  },
  styleModal: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  styleModal1: {
    height: wp(10),
    width: wp(10),
    borderRadius: wp(10),
    backgroundColor: 'white',
    alignSelf: 'center',
    ...globalStyle.itemInCenter,
  },
  styleModal2: {
    backgroundColor: 'white',
    marginTop: hp(1.5),
    minHeight: hp(20),
    width: wp(100),
    borderTopRightRadius: wp(8),
    borderTopLeftRadius: wp(8),
    paddingVertical: hp(3),
    paddingHorizontal: wp(6),
  },
  ModaTxt: {
    fontFamily: allFont.bold,
    textAlign: 'center',
    fontSize: wp(4.5),
  },
  ModalInput: {
    ...globalStyle.txtInputStyle,
    backgroundColor: allColor.bg,
    textAlignVertical: 'top',
    marginTop: hp(2),
    height: hp(23),
    fontSize: wp(3.8),
    marginBottom: hp(3),
    borderWidth: 0,
  },
});
