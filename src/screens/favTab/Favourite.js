import {StyleSheet, Text, View, Image, FlatList} from 'react-native';
import React, {useState, useEffect} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont, allImage, globalStyle} from '@constants';
import CarDetailsCard from '@components/card/CarDetailsCard';
import HeaderTop from '@components/header/HeaderTop';

const Favourite = ({navigation}) => {
  return (
    <View style={globalStyle.globalBg}>
      <HeaderTop title="Favourite" />

      <FlatList
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: hp(2)}}
        data={[0, 1, 2, 3, 4]}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({item, index}) => (
          <CarDetailsCard
            styleView={{width: wp(92)}}
            styleImg={{width: wp(92)}}
            styleLike={{backgroundColor: allColor.theme}}
          />
        )}
      />
    </View>
  );
};

export default Favourite;

const styles = StyleSheet.create({});
