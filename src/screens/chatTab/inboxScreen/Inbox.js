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
import HeaderTop from '@components/header/HeaderTop';
import InboxCard from '@components/card/InboxCard';

const Inbox = ({navigation}) => {
  return (
    <View style={globalStyle.globalBg}>
      <HeaderTop title="Chat" />
      <View style={globalStyle.flex1}>
        <FlatList
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{paddingBottom: hp(2)}}
          data={[0, 1, 2, 3, 4]}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({item, index}) => (
            <InboxCard onPress={() => navigation.navigate('ChatScreen')} />
          )}
        />
      </View>
    </View>
  );
};

export default Inbox;

const styles = StyleSheet.create({});
