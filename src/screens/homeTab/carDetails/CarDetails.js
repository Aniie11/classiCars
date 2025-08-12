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
import CustomButton from '@components/button/CustomButton';
import Swiper from 'react-native-swiper';
import ImageWithLoading from '@components/global/ImageWithLoading';
import AgentEnquireCard from '@components/card/AgentEnquireCard';

const descriptionList = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit Tristiqueurna',
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit Tristiqueurna',
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit Tristiqueurna',
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit Tristiqueurna',
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit Tristiqueurna',
];

const featureList = [
  {
    txt: 'Offer Type',
    txt1: 'Offering',
  },
  {
    txt: 'Sale By',
    txt1: 'Owner',
  },
  {
    txt: 'Make',
    txt1: 'Audi',
  },
  {
    txt: 'Condtion',
    txt1: 'Used',
  },
  {
    txt: 'Model',
    txt1: 'A3',
  },
  {
    txt: 'Transmission',
    txt1: 'Automatic',
  },
];
const CarDetails = ({navigation}) => {
  const [isFav, setIsFav] = useState(false);
  const [selectTabs, setSelectTabs] = useState(0);
  return (
    <View style={globalStyle.globalBg}>
      <View style={styles.styleBtn}>
        <View style={globalStyle.spaceRowItem}>
          <TouchableOpacity
            onPress={() => navigation.goBack(null)}
            style={styles.styleBtn1}>
            <Image
              source={allImage.back}
              style={[globalStyle.styleImg6, {tintColor: 'white'}]}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setIsFav(!isFav)}
            style={[
              styles.styleBtn1,
              {backgroundColor: isFav ? allColor.btnColor : 'black'},
            ]}>
            <Image
              source={isFav ? allImage.Heart : allImage.Heart1}
              style={[globalStyle.styleImg6, {tintColor: 'white'}]}
            />
          </TouchableOpacity>
        </View>
      </View>
      <ScrollView
        style={globalStyle.flex1}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: hp(10)}}>
        <View style={styles.styleSwiper}>
          <Swiper
            loop={false}
            activeDotStyle={styles.styleActiveDot}
            dotStyle={styles.styleDot}>
            {[allImage.carImg, allImage.carImg, allImage.carImg].map(
              (item, index) => {
                return (
                  <View style={styles.styleSwiper} key={index}>
                    <ImageWithLoading source={item} style={styles.swiperImg} />
                  </View>
                );
              },
            )}
          </Swiper>
        </View>
        <View style={{marginTop: hp(1), paddingHorizontal: wp(4)}}>
          <View style={globalStyle.spaceRowItem}>
            <Text
              style={{
                fontFamily: allFont.semiBold,
                color: allColor.theme,
                fontSize: wp(4),
              }}>
              Bugatti Car For Sale
            </Text>
            <View
              style={{
                backgroundColor: allColor.touchableTxt,
                ...globalStyle.spaceRowItem,
                paddingHorizontal: wp(3),
                width: wp(20),
                height: hp(4.3),
                borderRadius: wp(2),
                marginTop: hp(1),
              }}>
              <Text
                style={{
                  color: 'white',
                  fontFamily: allFont.regular,
                  fontSize: wp(3),
                }}>
                Share
              </Text>
              <Image
                resizeMode="contain"
                source={allImage.star}
                style={{height: wp(3.5), width: wp(3.5)}}
              />
            </View>
          </View>
          <Text style={{fontFamily: allFont.bold, fontSize: wp(6)}}>
            $620,000
          </Text>
          <View style={{flexDirection: 'row', marginTop: hp(1)}}>
            {['Audi', 'White', 'Automatic'].map((item, index) => (
              <View
                key={index}
                style={{
                  backgroundColor: '#F5F6F7',
                  // width: wp(15),
                  height: hp(4.3),
                  borderRadius: wp(2),
                  ...globalStyle.itemInCenter,
                  paddingHorizontal: wp(4),
                  marginRight: wp(5),
                }}>
                <Text
                  style={{
                    fontFamily: allFont.semiBold,
                    fontSize: wp(3.2),
                  }}>
                  {item}
                </Text>
              </View>
            ))}
          </View>
          <View style={{marginVertical: hp(1.5), ...globalStyle.itemInRow}}>
            <Image
              resizeMode="contain"
              source={allImage.location}
              style={globalStyle.styleImg5}
            />
            <Text
              style={{
                fontFamily: allFont.semiBold,
                marginLeft: wp(2),
                fontSize: wp(3.2),
              }}>
              Sydney, New South Wales
            </Text>
          </View>
          <View style={globalStyle.spaceRowItem}>
            <View style={[globalStyle.itemInRow, {width: wp(73)}]}>
              <View style={globalStyle.itemInRow}>
                <Text style={[globalStyle.regularTxt, {fontSize: wp(3)}]}>
                  Sale By:
                </Text>
                <View
                  style={{
                    backgroundColor: allColor.fadedGreen,
                    width: wp(15),
                    height: hp(4),
                    borderRadius: wp(2),
                    ...globalStyle.itemInCenter,
                    marginLeft: wp(1),
                  }}>
                  <Text
                    style={{
                      color: allColor.secondartSubTxt,
                      fontFamily: allFont.semiBold,
                      fontSize: wp(3),
                    }}>
                    Daniel
                  </Text>
                </View>
              </View>
              <View style={[globalStyle.itemInRow, {marginLeft: wp(5)}]}>
                <Text style={[globalStyle.regularTxt, {fontSize: wp(3)}]}>
                  Ad ID:<Text style={globalStyle.boldTxt}>2568</Text>
                </Text>
              </View>
            </View>

            <View style={globalStyle.itemInRow}>
              <Image
                resizeMode="contain"
                source={allImage.Show}
                style={{...globalStyle.styleImg5, tintColor: allColor.theme}}
              />
              <Text
                style={{
                  fontFamily: allFont.bold,
                  marginLeft: wp(1),
                  fontSize: wp(3.5),
                  color: allColor.theme,
                }}>
                77
              </Text>
            </View>
          </View>

          <View style={{marginTop: hp(1.5), ...globalStyle.spaceRowItem}}>
            <View style={globalStyle.itemInRow}>
              <View
                style={{
                  backgroundColor: '#1DA1F2',
                  ...globalStyle.spaceRowItem,
                  paddingHorizontal: wp(3),
                  width: wp(22),
                  height: hp(4.5),
                  borderRadius: wp(2),
                  marginTop: hp(1),
                }}>
                <Image
                  resizeMode="contain"
                  source={allImage.star}
                  style={{height: wp(3.5), width: wp(3.5)}}
                />
                <Text
                  style={{
                    color: 'white',
                    fontFamily: allFont.regular,
                    fontSize: wp(3),
                  }}>
                  Tweet
                </Text>
                <Text
                  style={{
                    color: 'white',
                    fontFamily: allFont.regular,
                    fontSize: wp(3),
                  }}>
                  5
                </Text>
              </View>
              <View
                style={{
                  backgroundColor: '#1877F2',
                  ...globalStyle.spaceRowItem,
                  paddingHorizontal: wp(3),
                  width: wp(20),
                  height: hp(4.5),
                  borderRadius: wp(2),
                  marginTop: hp(1),
                  marginLeft: wp(2),
                }}>
                <Image
                  resizeMode="contain"
                  source={allImage.star}
                  style={{height: wp(3.5), width: wp(3.5)}}
                />
                <Text
                  style={{
                    color: 'white',
                    fontFamily: allFont.regular,
                    fontSize: wp(3),
                  }}>
                  Like
                </Text>
                <Text
                  style={{
                    color: 'white',
                    fontFamily: allFont.regular,
                    fontSize: wp(3),
                  }}>
                  5
                </Text>
              </View>
            </View>

            <View>
              <Text style={globalStyle.subTitleTxt}>Added on</Text>
              <Text style={[globalStyle.semiTitleTxt, {color: allColor.theme}]}>
                12 Days Ago
              </Text>
            </View>
          </View>
        </View>
        <View style={styles.container1}>
          <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
            {['Overview', 'Features', 'Location'].map((item, index) => (
              <TouchableOpacity
                onPress={() => setSelectTabs(index)}
                key={index}
                style={{
                  ...styles.styleTab,
                  borderColor:
                    selectTabs === index
                      ? allColor.theme
                      : allColor.borderColor,
                  borderBottomWidth: selectTabs === index ? 1.8 : 0.8,
                }}>
                <Text style={styles.tabTxt}>{item}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.styleTabA}>
          {selectTabs === 0 && (
            <View>
              <Text style={[globalStyle.titleTxt, {marginTop: hp(2)}]}>
                Property Descriptions
              </Text>
              <Text style={globalStyle.descriptionTxt}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris,
                quis aliquam, egestas nisl sit quisque. Nulla nisi at lobortis
                feugiat risus arcu aenean. Nullam accumsan, sed nisl vitae
                pellentesque. Vestibulum nibh elit nibh nunc, in proin dictumst
                facilisis.
              </Text>

              {descriptionList.map((item, index) => (
                <View key={index} style={styles.styleB4}>
                  <View style={styles.styleDot1} />
                  <Text style={styles.styleTxt}>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit
                    Tristique urna
                  </Text>
                </View>
              ))}
            </View>
          )}
          {selectTabs === 1 && (
            <View>
              <Text style={[globalStyle.semiTitleTxt, {marginTop: hp(2)}]}>
                Features
              </Text>

              <FlatList
                numColumns="3"
                data={featureList}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({item, index}) => (
                  <View
                    style={{
                      width: wp(30),
                      marginTop: hp(3),
                      ...globalStyle.itemInCenter,
                      borderRightWidth: 0.5,
                      borderLeftWidth: 0.5,
                      borderColor: allColor.borderColor,
                    }}>
                    <Text
                      style={{
                        fontFamily: allFont.bold,
                        fontSize: wp(3.2),
                        marginBottom: hp(0.5),
                      }}>
                      {item.txt}
                    </Text>
                    <Text style={globalStyle.subTitleTxt}>{item.txt1}</Text>
                  </View>
                )}
              />

              <TouchableOpacity>
                <Text
                  style={{
                    textAlign: 'right',
                    marginTop: hp(3),
                    color: allColor.theme,
                    fontFamily: allFont.semiBold,
                  }}>
                  View More
                </Text>
              </TouchableOpacity>
            </View>
          )}

          {selectTabs === 2 && (
            <View>
              <Text style={[globalStyle.semiTitleTxt, {marginTop: hp(2)}]}>
                Location
              </Text>
            </View>
          )}
        </View>
      </ScrollView>

      <View style={styles.styleB}>
        <AgentEnquireCard
          onpressEnquire={() => navigation.navigate('SendEnquiry')}
        />
      </View>
    </View>
  );
};

export default CarDetails;

const styles = StyleSheet.create({
  styleBtn: {
    position: 'absolute',
    zIndex: 1,
    paddingHorizontal: wp(4),
    marginTop: hp(3),
    width: wp(100),
  },
  styleBtn1: {
    height: wp(12),
    width: wp(12),
    borderRadius: wp(3),
    backgroundColor: 'black',
    ...globalStyle.itemInCenter,
  },
  styleActiveDot: {
    height: wp(2),
    width: wp(2),
    borderRadius: wp(4),
    backgroundColor: allColor.btnColor,
  },
  styleDot: {
    height: wp(2),
    width: wp(2),
    borderRadius: wp(3),
    backgroundColor: 'white',
  },
  styleSwiper: {height: hp(32)},
  swiperImg: {height: hp(32), width: wp(100)},
  container1: {
    flexDirection: 'row',
    marginTop: hp(3),
    borderBottomWidth: 0.8,
    borderColor: allColor.borderColor,
  },
  styleTab: {
    paddingHorizontal: wp(4),
    paddingBottom: hp(1.5),
    width: wp(33.3),
    ...globalStyle.itemInCenter,
  },
  tabTxt: {fontFamily: allFont.semiBold},
  styleTabA: {
    paddingHorizontal: wp(4),
    paddingBottom: hp(1),
  },
  styleDot1: {
    height: wp(2),
    width: wp(2),
    borderRadius: wp(3),
    backgroundColor: allColor.dotColor,
  },
  styleB4: {marginTop: hp(1.5), ...globalStyle.itemInRow},
  styleTxt: {fontFamily: allFont.regular, marginLeft: wp(2)},
  styleB: {justifyContent: 'flex-end'},
});
