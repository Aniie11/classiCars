import {StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont, allImage, globalStyle} from '@constants';
import AppIntroSlider from 'react-native-app-intro-slider';

const swiperData = [
  {
    image: allImage.car,
    title: 'Buy Car',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Augue et ut lobortis risus ut. Orci sed leo eu tortor cras id.',
  },
  {
    image: allImage.car1,
    title: 'Sell Car',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Augue et ut lobortis risus ut. Orci sed leo eu tortor cras id.',
  },
  {
    image: allImage.car2,
    title: 'Explore New Car',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Augue et ut lobortis risus ut. Orci sed leo eu tortor cras id.',
  },
];
const Wizard = ({navigation}) => {
  return (
    <View style={globalStyle.globalBg}>
      <Image
        resizeMode="contain"
        source={allImage.logo}
        style={styles.styleLogo}
      />

      <View style={styles.swiperStyle}>
        <AppIntroSlider
          showPrevButton
          //  showSkipButton
          data={swiperData}
          activeDotStyle={styles.styleActiveDot}
          dotStyle={styles.styleDot}
          showNextButton
          onDone={() => navigation.navigate('Login')}
          renderPrevButton={() => {
            <TouchableOpacity style={{marginTop: hp(3)}}>
              <Image
                resizeMode="contain"
                source={allImage.back}
                style={globalStyle.styleImg5}
              />
            </TouchableOpacity>;
          }}
          renderSkipButton={() => {
            return (
              <View>
                <Text style={styles.swiperTxt}>SKIP</Text>
              </View>
            );
          }}
          renderDoneButton={() => {
            return (
              <TouchableOpacity
                onPress={() => navigation.navigate('Login')}
                style={styles.styleBtn}>
                <Text style={styles.btnTxt}>GET STARTED</Text>
                <Image source={allImage.next} style={styles.btnImg} />
              </TouchableOpacity>
            );
          }}
          renderNextButton={() => {
            return (
              <View style={styles.styleBtn1}>
                <Image source={allImage.next} style={styles.btnImg} />
              </View>
            );
          }}
          renderItem={({item, index}) => (
            <View style={styles.styleSwiper}>
              <Image
                //resizeMode="contain"
                style={styles.swiperImg}
                source={item.image}
              />
              <Text style={styles.titleTxt}>{item.title}</Text>
              <Text style={styles.desTxt}>{item.description}</Text>
            </View>
          )}
        />
      </View>
    </View>
  );
};

export default Wizard;

const styles = StyleSheet.create({
  styleActiveDot: {
    backgroundColor: allColor.theme,
    height: wp(2),
    width: wp(7),
    borderRadius: wp(2.5),
  },
  styleDot: {
    height: wp(2.5),
    width: wp(2.5),
    borderRadius: wp(2.5),
    borderColor: '#EBEDF0',
  },
  styleSwiper: {
    paddingHorizontal: wp(4),
  },
  swiperImg: {height: hp(40), width: wp(120)},
  styleLogo: {
    height: wp(40),
    width: wp(50),
    alignSelf: 'center',
  },
  swiperStyle: {
    height: hp(70),
  },
  swiperTxt: {
    fontFamily: allFont.medium,
    color: allColor.neutral,
    marginTop: hp(8),
  },
  styleBtn: {
    height: hp(7),
    width: wp(88),
    borderRadius: wp(3),
    paddingHorizontal: wp(4),
    marginTop: hp(8),
    backgroundColor: allColor.btnColor,
    ...globalStyle.spaceRowItem,
    alignSelf: 'center',
  },
  btnTxt: {
    fontFamily: allFont.medium,
    color: 'white',
    marginRight: wp(2),
  },
  btnImg: {tintColor: 'white', ...globalStyle.styleImg6},
  styleBtn1: {
    height: wp(12),
    width: wp(13),
    borderRadius: wp(3),
    marginTop: hp(6),
    backgroundColor: allColor.theme,
    ...globalStyle.itemInCenter,
  },
  titleTxt: {
    fontFamily: allFont.bold,
    marginTop: hp(1),
    fontSize: wp(7),
    textAlign: 'center',
  },
  titleTxt1: {color: allColor.theme},
  desTxt: {
    fontFamily: allFont.regular,
    textAlign: 'center',
    marginTop: hp(2),
  },
});
