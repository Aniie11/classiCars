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
import HeadingText from '@components/header/HeadingText';
import CarDetailsCard from '@components/card/CarDetailsCard';
import ImageWithLoading from '@components/global/ImageWithLoading';

const carList = [
  {
    icon: allImage.audi,
    carName: 'Audi',
  },
  {
    icon: allImage.bmw,
    carName: 'BMW',
  },
  {
    icon: allImage.ford,
    carName: 'Ford',
  },
  {
    icon: allImage.audi,
    carName: 'Audi',
  },
  {
    icon: allImage.bmw,
    carName: 'BMW',
  },
  {
    icon: allImage.ford,
    carName: 'Ford',
  },
];
const Dashboard = ({navigation}) => {
  const titles = ({title, onpress}) => {
    return (
      <View style={styles.styleT}>
        <Text style={styles.txtT}>{title}</Text>
        <TouchableOpacity onPress={() => navigation.navigate(onpress)}>
          <Text style={styles.txtT1}>See all</Text>
        </TouchableOpacity>
      </View>
    );
  };
  return (
    <View style={globalStyle.globalBg}>
      <View style={globalStyle.margin}>
        <View style={{...globalStyle.spaceRowItem}}>
          <View
            style={{
              ...globalStyle.itemInRow,
              width: wp(75),
            }}>
            <ImageWithLoading
              source={allImage.personImg}
              style={{
                height: wp(13),
                width: wp(13),
                borderRadius: wp(13),
                marginRight: wp(5),
              }}
            />
            <View>
              <HeadingText
                txt1="Hello,"
                txt2="Ragnar"
                styleTxt1={{fontSize: wp(4.5), fontFamily: allFont.semiBold}}
              />
              <Text
                style={{
                  fontFamily: allFont.regular,
                  color: allColor.subTitle,
                  fontSize: wp(3.7),
                  marginTop: hp(0.3),
                }}>
                Find your desired cars
              </Text>
            </View>
          </View>
          <TouchableOpacity>
            <Image
              resizeMode="contain"
              source={allImage.ring}
              style={{height: wp(7), width: wp(7)}}
            />
            <View style={styles.styleBell1}>
              <Text style={styles.bellTxt}>2</Text>
            </View>
          </TouchableOpacity>
        </View>

        <View style={{marginTop: hp(2), ...globalStyle.spaceRowItem}}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => navigation.navigate('Search')}
            style={styles.container1}>
            <Image
              resizeMode="contain"
              source={allImage.Search}
              style={[globalStyle.styleImg5, {tintColor: allColor.iconColor}]}
            />
            <TextInput
              editable={false}
              placeholder="Search"
              style={styles.styleInput}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate('Filter')}
            style={{
              ...globalStyle.squareViewIcon,
              backgroundColor: allColor.btnColor,
            }}>
            <Image
              resizeMode="contain"
              source={allImage.Filter}
              style={[globalStyle.styleImg6, {tintColor: 'white'}]}
            />
          </TouchableOpacity>
        </View>
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: hp(5)}}>
        <View>
          <FlatList
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{paddingRight: wp(4)}}
            data={carList}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({item, index}) => (
              <View
                style={{
                  marginLeft: wp(4),
                  backgroundColor: 'white',
                  height: wp(25),
                  width: wp(25),
                  borderWidth: 0.6,
                  borderColor: allColor.borderColor,
                  borderRadius: wp(2),
                  ...globalStyle.itemInCenter,
                  marginTop: hp(3),
                }}>
                <ImageWithLoading
                  resizeMode="contain"
                  source={item.icon}
                  style={{height: wp(13), width: wp(13)}}
                />
                <Text style={globalStyle.regularTxt}>{item.carName}</Text>
              </View>
            )}
          />
        </View>

        <View>
          {titles({
            title: 'Body Type',
            onpress: 'Study',
          })}
          <FlatList
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{paddingRight: wp(4)}}
            data={[0, 1, 2, 3, 4]}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({item, index}) => (
              <View
                style={{
                  marginLeft: wp(4),
                  backgroundColor: 'white',
                  height: wp(32),
                  width: wp(32),
                  borderWidth: 0.6,
                  borderColor: allColor.borderColor,
                  borderRadius: wp(3),
                  ...globalStyle.itemInCenter,
                  marginTop: hp(2),
                  paddingBottom: hp(2),
                }}>
                <ImageWithLoading
                  resizeMode="contain"
                  source={allImage.carB}
                  style={{height: wp(25), width: wp(25)}}
                />
                <Text
                  style={{
                    fontFamily: allFont.regular,
                    fontSize: wp(3.4),
                    marginTop: hp(-2),
                  }}>
                  Convertible
                </Text>
              </View>
            )}
          />
        </View>

        <View style={globalStyle.flex1}>
          <View style={styles.container2}>
            <Text style={globalStyle.regularTxt}>Advertisement</Text>
            <TouchableOpacity style={globalStyle.itemInRow}>
              <Text style={styles.styleTxt2}>Ads</Text>
              <Image
                resizeMode="contain"
                source={allImage.cross}
                style={styles.styleImg}
              />
            </TouchableOpacity>
          </View>
          <ScrollView
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{paddingRight: wp(4)}}>
            {[allImage.img1, allImage.img1].map((item, index) => (
              <ImageWithLoading
                key={index}
                source={item}
                style={styles.styleImg1}
              />
            ))}
          </ScrollView>
        </View>

        <Text style={{...globalStyle.titleTxt, ...globalStyle.margin}}>
          Most Viewed
        </Text>
        <FlatList
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{paddingRight: wp(4)}}
          data={[0, 1, 2, 3, 4]}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({item, index}) => (
            <CarDetailsCard onPress={() => navigation.navigate('CarDetails')} />
          )}
        />
      </ScrollView>
    </View>
  );
};

export default Dashboard;

const styles = StyleSheet.create({
  styleBell1: {
    position: 'absolute',
    backgroundColor: allColor.red,
    ...globalStyle.itemInCenter,
    height: wp(4),
    width: wp(4),
    borderRadius: wp(5),
    left: wp(3),
    top: hp(-0.8),
  },
  bellTxt: {
    color: 'white',
    fontSize: wp(2.5),
    fontFamily: allFont.regular,
  },
  container1: {
    ...globalStyle.txtInputStyle,
    width: wp(75),
    backgroundColor: 'white',
    ...globalStyle.itemInRow,
    borderWidth: 0.6,
  },
  styleInput: {width: wp(60), marginLeft: wp(2)},

  styleT: {
    ...globalStyle.spaceRowItem,
    paddingHorizontal: wp(4),
    marginTop: hp(2.5),
  },
  txtT: {
    fontFamily: allFont.bold,
    color: allColor.heading,
    fontSize: wp(4),
  },
  txtT1: {
    fontFamily: allFont.regular,
    color: allColor.touchableTxt,
    fontSize: wp(3.5),
  },
  container2: {...globalStyle.spaceRowItem, ...globalStyle.margin},
  styleTxt2: {
    fontFamily: allFont.regular,
    color: allColor.grey,
    fontSize: wp(3),
  },
  styleImg: {
    tintColor: allColor.grey,
    height: wp(3),
    width: wp(3),
    marginTop: hp(-1),
  },
  styleImg1: {
    borderRadius: wp(3),
    height: hp(20),
    width: wp(75),
    marginLeft: wp(4),
    marginTop: hp(1.5),
  },
});
