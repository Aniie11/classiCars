import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Keyboard,
  Platform,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {globalStyle, allColor, allFont, allImage} from '@constants';
import HeaderTop1 from '@components/header/HeaderTop1';
import CustomButton from '@components/button/CustomButton';
import ImageWithLoading from '@components/global/ImageWithLoading';
import MenuPopup from '@components/menuPopup/MenuPopup';
import MultiSlider from '@ptomasroos/react-native-multi-slider';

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

const bodyTypeList = [
  {
    icon: allImage.carB,
    bodyType: 'Roadster',
  },
  {
    icon: allImage.carC,
    bodyType: 'Convertible',
  },
  {
    icon: allImage.carB,
    bodyType: 'Coupe',
  },
  {
    icon: allImage.carA,
    bodyType: 'Cab Chassis',
  },
  {
    icon: allImage.carB,
    bodyType: 'Hatchback',
  },
  {
    icon: allImage.carB,
    bodyType: 'Sedan',
  },
  {
    icon: allImage.carB,
    bodyType: 'Suv',
  },
  {
    icon: allImage.carD,
    bodyType: 'Pickup',
  },
];

const Filter = ({navigation}) => {
  const [distanceTravel, setDistanceTravel] = useState(['min', 'max']);
  const [priceRange, setPriceRange] = useState(['Min Price', 'Max Price']);

  const [selectChoice, setSelectChoice] = useState(0);
  const [chooseCar, setChooseCar] = useState(0);
  const [selectCondition, setSelectCondition] = useState(0);
  const [selectColor, setSelectColor] = useState(0);
  const [selectTransmission, setSelectTransmission] = useState(0);
  const [selectBodyType, setSelectBodyType] = useState(0);
  const [selectRegistered, setSelectRegistered] = useState(0);
  const [salesBy, setSalesBy] = useState(0);
  const [selectLocation, setSelectLocation] = useState(0);
  const [offerType, setOfferType] = useState(0);
  const [priceType, setPriceType] = useState(0);
  const [selectMinYear, setSelectMinYear] = useState('Min');
  const [selectMaxYear, setSelectMaxYear] = useState('Max');
  return (
    <View style={globalStyle.bg}>
      <HeaderTop1
        showRightTxt
        onpressBack={() => navigation.goBack(null)}
        title="Filters"
        rightTxt="Reset All"
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: hp(10)}}>
        <View>
          <Text style={styles.styleTxt}>I want to</Text>
          <View style={styles.container}>
            {['Sell Car', 'Buying Car'].map((item, index) => (
              <TouchableOpacity
                onPress={() => setSelectChoice(index)}
                key={index}
                style={{
                  ...styles.containerA,
                  borderColor:
                    selectChoice === index
                      ? allColor.btnColor
                      : allColor.borderColor,
                }}>
                {selectChoice === index && (
                  <Image
                    resizeMode="contain"
                    source={allImage.tick}
                    style={[
                      styles.styleIconA,
                      {
                        tintColor:
                          selectChoice === index ? allColor.btnColor : 'black',
                      },
                    ]}
                  />
                )}
                <Text
                  style={{
                    ...styles.txtA,
                    color: selectChoice === index ? allColor.theme : 'black',
                  }}>
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={styles.styleTxt}>Make</Text>
          <View style={styles.container}>
            {carList.map((item, index) => (
              <TouchableOpacity
                onPress={() => setChooseCar(index)}
                key={index}
                style={{
                  marginLeft: wp(4),
                  backgroundColor: 'white',
                  height: wp(25),
                  width: wp(25),
                  borderRadius: wp(2),
                  ...globalStyle.itemInCenter,
                  borderWidth: 0.6,
                  borderColor:
                    chooseCar === index ? allColor.theme : allColor.borderColor,
                }}>
                <ImageWithLoading
                  resizeMode="contain"
                  source={item.icon}
                  style={{height: wp(13), width: wp(13)}}
                />
                <View style={globalStyle.itemInRow}>
                  {chooseCar === index && (
                    <Image
                      resizeMode="contain"
                      source={allImage.tick}
                      style={[
                        styles.styleIconA,
                        {
                          tintColor:
                            chooseCar === index ? allColor.btnColor : 'black',
                        },
                      ]}
                    />
                  )}
                  <Text
                    style={[
                      globalStyle.regularTxt,
                      {color: chooseCar === index ? allColor.theme : 'black'},
                    ]}>
                    {item.carName}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={styles.styleTxt}>Condition</Text>
          <View style={styles.container}>
            {['All', 'Brand New', 'Used', 'Demo'].map((item, index) => (
              <TouchableOpacity
                onPress={() => setSelectCondition(index)}
                key={index}
                style={{
                  ...styles.containerA,
                  borderColor:
                    selectCondition === index
                      ? allColor.btnColor
                      : allColor.borderColor,
                }}>
                {selectCondition === index && (
                  <Image
                    resizeMode="contain"
                    source={allImage.tick}
                    style={[
                      styles.styleIconA,
                      {
                        tintColor:
                          selectCondition === index
                            ? allColor.btnColor
                            : 'black',
                      },
                    ]}
                  />
                )}
                <Text
                  style={{
                    ...styles.txtA,
                    color: selectCondition === index ? allColor.theme : 'black',
                  }}>
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={styles.styleTxt}>Color</Text>
          <View style={styles.container}>
            {[
              '#EB5757',
              '#F2994A',
              '#F2C94C',
              '#219653',
              '#2F80ED',
              '#9B51E0',
              '#56CCF2',
            ].map((item, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => setSelectColor(index)}
                style={{
                  height: wp(8),
                  width: wp(8),
                  borderRadius: wp(8),
                  ...globalStyle.itemInCenter,
                  marginLeft: wp(4),
                  borderColor: item,
                  borderWidth: selectColor === index ? 1.5 : 0,
                }}>
                <View
                  style={{
                    height: wp(6),
                    width: wp(6),
                    borderRadius: wp(6),
                    backgroundColor: item,
                    ...globalStyle.itemInCenter,
                  }}>
                  {selectColor === index && (
                    <Image
                      resizeMode="contain"
                      source={allImage.tick}
                      style={styles.styleIcon1}
                    />
                  )}
                </View>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={styles.styleTxt}>Transmission</Text>
          <View style={styles.container}>
            {['Any', 'Automatic', 'Manual'].map((item, index) => (
              <TouchableOpacity
                onPress={() => setSelectTransmission(index)}
                key={index}
                style={{
                  ...styles.containerA,
                  borderColor:
                    selectTransmission === index
                      ? allColor.btnColor
                      : allColor.borderColor,
                }}>
                {selectTransmission === index && (
                  <Image
                    resizeMode="contain"
                    source={allImage.tick}
                    style={[
                      styles.styleIconA,
                      {
                        tintColor:
                          selectTransmission === index
                            ? allColor.btnColor
                            : 'black',
                      },
                    ]}
                  />
                )}
                <Text
                  style={{
                    ...styles.txtA,
                    color:
                      selectTransmission === index ? allColor.theme : 'black',
                  }}>
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={styles.styleTxt}>Body Type</Text>
          <View style={styles.container}>
            {bodyTypeList.map((item, index) => (
              <TouchableOpacity
                onPress={() => setSelectBodyType(index)}
                style={{
                  marginLeft: wp(4),
                  backgroundColor: 'white',
                  height: wp(32),
                  width: wp(32),
                  borderWidth: 0.6,
                  borderRadius: wp(3),
                  ...globalStyle.itemInCenter,
                  paddingBottom: hp(2),
                  borderColor:
                    selectBodyType === index
                      ? allColor.theme
                      : allColor.borderColor,
                }}>
                <ImageWithLoading
                  resizeMode="contain"
                  source={item.icon}
                  style={{height: wp(25), width: wp(25)}}
                />
                <View style={globalStyle.itemInRow}>
                  {selectBodyType === index && (
                    <Image
                      resizeMode="contain"
                      source={allImage.tick}
                      style={[
                        styles.styleIconA,
                        {
                          tintColor:
                            selectBodyType === index
                              ? allColor.btnColor
                              : 'black',
                          marginTop: hp(-2),
                        },
                      ]}
                    />
                  )}

                  <Text
                    style={{
                      fontFamily: allFont.regular,
                      fontSize: wp(3.4),
                      marginTop: hp(-2),
                      color:
                        selectBodyType === index ? allColor.btnColor : 'black',
                    }}>
                    {item.bodyType}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={styles.styleTxt}>Registered</Text>
          <View style={styles.container}>
            {['Yes', 'No'].map((item, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => setSelectRegistered(index)}
                style={{...globalStyle.itemInRow, marginLeft: wp(4)}}>
                <View
                  style={{
                    marginRight: wp(2),
                    height: wp(5.5),
                    width: wp(5.5),
                    borderRadius: wp(6),
                    borderWidth: 1.4,
                    ...globalStyle.itemInCenter,
                    borderColor:
                      selectRegistered === index
                        ? allColor.theme
                        : allColor.borderColor,
                  }}>
                  <View
                    style={{
                      height: wp(3.5),
                      width: wp(3.5),
                      borderRadius: wp(3.5),
                      backgroundColor:
                        selectRegistered === index ? allColor.theme : '#DFE2E6',
                      ...globalStyle.itemInCenter,
                    }}
                  />
                </View>
                <Text style={globalStyle.regularTxt}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={styles.styleTxt}>Sales By</Text>
          <View style={styles.container}>
            {['Dealer', 'Owner'].map((item, index) => (
              <TouchableOpacity
                onPress={() => setSalesBy(index)}
                key={index}
                style={{
                  ...styles.containerA,
                  borderColor:
                    salesBy === index
                      ? allColor.btnColor
                      : allColor.borderColor,
                }}>
                {salesBy === index && (
                  <Image
                    resizeMode="contain"
                    source={allImage.tick}
                    style={[
                      styles.styleIconA,
                      {
                        tintColor:
                          salesBy === index ? allColor.btnColor : 'black',
                      },
                    ]}
                  />
                )}
                <Text
                  style={{
                    ...styles.txtA,
                    color: salesBy === index ? allColor.theme : 'black',
                  }}>
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={styles.styleTxt}>Year</Text>
          <View style={{...globalStyle.spaceRowItem, paddingHorizontal: wp(4)}}>
            <MenuPopup
              showTitle={false}
              styleView={{width: wp(40), height: hp(6)}}
              styleMenu1={{width: wp(40), marginTop: hp(6)}}
              data={['1', '2', '3']}
              onSelect={item => setSelectMinYear(item)}
              selectedValue={selectMinYear}
              icon={allImage.dropDown}
            />
            <View
              style={{
                width: wp(4),
                height: wp(0.5),
                backgroundColor: 'black',
              }}
            />
            <MenuPopup
              showTitle={false}
              styleView={{width: wp(40), height: hp(6)}}
              styleMenu1={{width: wp(40), marginTop: hp(6)}}
              data={['1', '2', '3']}
              onSelect={item => setSelectMaxYear(item)}
              selectedValue={selectMaxYear}
              icon={allImage.dropDown}
            />
          </View>
          <Text style={styles.styleTxt}>Distance Travelled (km)</Text>
          <View style={{}}>
            <View style={{marginHorizontal: wp(4)}}>
              <MultiSlider
                markerStyle={{
                  ...Platform.select({
                    ios: {
                      height: 30,
                      width: 30,
                      shadowColor: '#000000',
                      shadowOffset: {
                        width: 0,
                        height: 3,
                      },
                      shadowRadius: 1,
                      shadowOpacity: 0.1,
                    },
                    android: {
                      ...globalStyle.styleImg5,
                      borderRadius: wp(6),
                      backgroundColor: 'white',
                      ...globalStyle.shadow,
                    },
                  }),
                }}
                pressedMarkerStyle={{
                  ...Platform.select({
                    android: {
                      ...globalStyle.styleImg5,
                      borderRadius: wp(6),
                      backgroundColor: allColor.theme,
                    },
                  }),
                }}
                selectedStyle={{
                  backgroundColor: allColor.theme,
                }}
                trackStyle={{
                  backgroundColor: allColor.borderColor,
                }}
                touchDimensions={{
                  ...globalStyle.styleImg6,
                  borderRadius: wp(6),
                  slipDisplacement: 50,
                }}
                values={[distanceTravel[0], distanceTravel[1]]}
                sliderLength={wp(92)}
                onValuesChange={values => setDistanceTravel(values)}
                min={0}
                max={100}
                allowOverlap={false}
                minMarkerOverlapDistance={5}
              />
              <View style={globalStyle.spaceRowItem}>
                <View
                  style={{
                    height: hp(6),
                    width: wp(40),
                    borderColor: allColor.borderColor,
                    borderWidth: 1,
                    borderRadius: wp(2),
                    paddingHorizontal: wp(3),
                    ...globalStyle.spaceRowItem,
                  }}>
                  <Text style={{fontSize: wp(3.5)}}>{distanceTravel[0]}</Text>
                  <Text
                    style={{
                      fontFamily: allFont.regular,
                      fontSize: wp(3.4),
                      color: allColor.theme,
                    }}>
                    Km
                  </Text>
                </View>
                <View
                  style={{
                    width: wp(4),
                    height: wp(0.5),
                    backgroundColor: 'black',
                  }}
                />
                <View
                  style={{
                    height: hp(6),
                    width: wp(40),
                    borderColor: allColor.borderColor,
                    borderWidth: 1,
                    borderRadius: wp(2),
                    paddingHorizontal: wp(3),
                    ...globalStyle.spaceRowItem,
                  }}>
                  <Text style={{fontSize: wp(3.5)}}>{distanceTravel[1]}</Text>
                  <Text
                    style={{
                      fontFamily: allFont.regular,
                      fontSize: wp(3.4),
                      color: allColor.theme,
                    }}>
                    Km
                  </Text>
                </View>
              </View>
            </View>
          </View>
          <Text style={styles.styleTxt}>Location</Text>
          <View style={{flexDirection: 'row', flexWrap: 'wrap'}}>
            {[
              'All Locations',
              'Victoria',
              'Western Australia',
              'Tasmania',
              'South Australia',
              'Queensland',
              'Northern Territory',
              'New South Wales',
              'Australian Capital Territory',
            ].map((item, index) => (
              <TouchableOpacity
                onPress={() => setSelectLocation(index)}
                key={index}
                style={{
                  ...styles.containerA,
                  marginTop: hp(1.5),
                  borderColor:
                    selectLocation === index
                      ? allColor.btnColor
                      : allColor.borderColor,
                }}>
                {selectLocation === index && (
                  <Image
                    resizeMode="contain"
                    source={allImage.tick}
                    style={[
                      styles.styleIconA,
                      {
                        tintColor:
                          selectLocation === index
                            ? allColor.btnColor
                            : 'black',
                      },
                    ]}
                  />
                )}
                <Text
                  style={{
                    ...styles.txtA,
                    color: selectLocation === index ? allColor.theme : 'black',
                  }}>
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={styles.styleTxt}>Price Range ($)</Text>
          <View style={{}}>
            <View style={{marginHorizontal: wp(4)}}>
              <MultiSlider
                markerStyle={{
                  ...Platform.select({
                    ios: {
                      height: 30,
                      width: 30,
                      shadowColor: '#000000',
                      shadowOffset: {
                        width: 0,
                        height: 3,
                      },
                      shadowRadius: 1,
                      shadowOpacity: 0.1,
                    },
                    android: {
                      ...globalStyle.styleImg5,
                      borderRadius: wp(6),
                      backgroundColor: 'white',
                      ...globalStyle.shadow,
                    },
                  }),
                }}
                pressedMarkerStyle={{
                  ...Platform.select({
                    android: {
                      ...globalStyle.styleImg5,
                      borderRadius: wp(6),
                      backgroundColor: allColor.theme,
                    },
                  }),
                }}
                selectedStyle={{
                  backgroundColor: allColor.theme,
                }}
                trackStyle={{
                  backgroundColor: allColor.borderColor,
                }}
                touchDimensions={{
                  ...globalStyle.styleImg6,
                  borderRadius: wp(6),
                  slipDisplacement: 50,
                }}
                values={[priceRange[0], priceRange[1]]}
                sliderLength={wp(92)}
                onValuesChange={values => setPriceRange(values)}
                min={0}
                max={100}
                allowOverlap={false}
                minMarkerOverlapDistance={5}
              />
              <View style={globalStyle.spaceRowItem}>
                <View
                  style={{
                    height: hp(6),
                    width: wp(40),
                    borderColor: allColor.borderColor,
                    borderWidth: 1,
                    borderRadius: wp(2),
                    paddingHorizontal: wp(3),
                    ...globalStyle.spaceRowItem,
                  }}>
                  <Text style={{fontSize: wp(3.5)}}>{priceRange[0]}</Text>
                  <Text
                    style={{
                      fontFamily: allFont.semiBold,
                      fontSize: wp(3.8),
                      color: allColor.theme,
                    }}>
                    $
                  </Text>
                </View>
                <View
                  style={{
                    width: wp(4),
                    height: wp(0.5),
                    backgroundColor: 'black',
                  }}
                />
                <View
                  style={{
                    height: hp(6),
                    width: wp(40),
                    borderColor: allColor.borderColor,
                    borderWidth: 1,
                    borderRadius: wp(2),
                    paddingHorizontal: wp(3),
                    ...globalStyle.spaceRowItem,
                  }}>
                  <Text style={{fontSize: wp(3.5)}}>{priceRange[1]}</Text>
                  <Text
                    style={{
                      fontFamily: allFont.semiBold,
                      fontSize: wp(3.8),
                      color: allColor.theme,
                    }}>
                    $
                  </Text>
                </View>
              </View>
            </View>
          </View>
          <Text style={styles.styleTxt}>Offer Type</Text>
          <View style={styles.container}>
            {['Offering', 'Wanted'].map((item, index) => (
              <TouchableOpacity
                onPress={() => setOfferType(index)}
                key={index}
                style={{
                  ...styles.containerA,
                  borderColor:
                    offerType === index
                      ? allColor.btnColor
                      : allColor.borderColor,
                }}>
                {offerType === index && (
                  <Image
                    resizeMode="contain"
                    source={allImage.tick}
                    style={[
                      styles.styleIconA,
                      {
                        tintColor:
                          offerType === index ? allColor.btnColor : 'black',
                      },
                    ]}
                  />
                )}
                <Text
                  style={{
                    ...styles.txtA,
                    color: offerType === index ? allColor.theme : 'black',
                  }}>
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={styles.styleTxt}>Price Type</Text>

          <View style={styles.container}>
            <ScrollView
              horizontal={true}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{paddingRight: wp(4)}}>
              {['Fixed', 'Negotiable', 'Free', 'Swap/Trade'].map(
                (item, index) => (
                  <TouchableOpacity
                    onPress={() => setPriceType(index)}
                    key={index}
                    style={{
                      ...styles.containerA,
                      borderColor:
                        priceType === index
                          ? allColor.btnColor
                          : allColor.borderColor,
                    }}>
                    {priceType === index && (
                      <Image
                        resizeMode="contain"
                        source={allImage.tick}
                        style={[
                          styles.styleIconA,
                          {
                            tintColor:
                              priceType === index ? allColor.btnColor : 'black',
                          },
                        ]}
                      />
                    )}
                    <Text
                      style={{
                        ...styles.txtA,
                        color: priceType === index ? allColor.theme : 'black',
                      }}>
                      {item}
                    </Text>
                  </TouchableOpacity>
                ),
              )}
            </ScrollView>
          </View>
        </View>
      </ScrollView>
      <View style={globalStyle.itemInBottom}>
        <CustomButton
          // onPress={() => navigation.navigate('EditProfile')}
          isRectangle
          text="Apply Filter"
        />
      </View>
    </View>
  );
};

export default Filter;

const styles = StyleSheet.create({
  styleTxt: {...globalStyle.titleTxt, marginTop: hp(2), marginLeft: wp(4)},
  container: {flexDirection: 'row', marginTop: hp(1.5)},
  containerA: {
    paddingHorizontal: wp(4),
    borderRadius: wp(2),
    height: hp(5),
    // width: wp(20),
    marginRight: wp(4),
    ...globalStyle.itemInCenter,
    flexDirection: 'row',
    backgroundColor: 'white',
    borderWidth: 1,
    marginLeft: wp(4),
  },
  styleIconA: {height: wp(3.5), width: wp(3.5), marginRight: wp(3)},
  txtA: {fontFamily: allFont.regular, fontSize: wp(3.2)},
  styleIcon1: {
    height: wp(3),
    width: wp(3),
    tintColor: 'white',
  },
});
