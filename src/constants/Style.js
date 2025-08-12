import {allColor, allFont} from '@constants';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

export default {
  globalBg: {flex: 1, backgroundColor: allColor.bgColor},
  bg: {flex: 1, backgroundColor: allColor.bgColor1},
  itemInCenter: {alignItems: 'center', justifyContent: 'center'},
  itemInRow: {alignItems: 'center', flexDirection: 'row'},
  itemInBottom: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingBottom: hp(3),
  },
  spaceRowItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  styleImg5: {
    height: wp(5),
    width: wp(5),
  },
  styleImg6: {
    height: wp(6),
    width: wp(6),
  },
  marginH: {marginHorizontal: wp(4)},
  margin: {marginTop: hp(3), marginHorizontal: wp(4)},
  flex1: {flex: 1},
  txtInputStyle: {
    height: hp(7),
    width: wp(92),
    borderWidth: 1,
    borderRadius: wp(2),
    borderColor: allColor.borderColor,
    paddingHorizontal: wp(4),
  },
  bottomBorder: {
    borderBottomWidth: 0.8,
    borderColor: allColor.borderColor,
  },

  viewCard: {
    borderBottomWidth: 0.8,
    borderColor: allColor.borderColor,
    paddingHorizontal: wp(4),
    paddingVertical: hp(2),
  },

  shadow: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },

  //mostly used View

  squareViewIcon: {
    height: wp(12),
    width: wp(12),
    borderRadius: wp(3),
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
  },

  cardView: {
    paddingHorizontal: wp(4),
    marginHorizontal: wp(4),
    marginTop: hp(2),
    paddingVertical: hp(2),
    borderRadius: wp(2),
    borderWidth: 1,
    borderColor: allColor.borderColor,
  },

  //For mostly used text style
  titleTxt: {
    fontFamily: allFont.bold,
    fontSize: wp(4),
    color: allColor.headerTxt,
  },
  subTitleTxt: {
    fontFamily: allFont.regular,
    fontSize: wp(3.5),
    color: allColor.subTitle,
  },
  regularTxt: {
    fontFamily: allFont.regular,
    fontSize: wp(3.5),
    color: 'black',
  },
  boldTxt: {
    fontFamily: allFont.bold,
    fontSize: wp(3.8),
    color: 'black',
  },

  mediumTitleTxt: {
    fontFamily: allFont.medium,
    fontSize: wp(3.5),
    color: allColor.heading,
  },
  semiTitleTxt: {
    fontFamily: allFont.semiBold,
    fontSize: wp(3.5),
    color: allColor.headerTxt,
  },

  priceTxt: {
    color: allColor.priceColor,
    fontFamily: allFont.bold,
    fontSize: wp(4.8),
  },
  personTxt: {
    color: allColor.personName,
    fontFamily: allFont.semiBold,
    fontSize: wp(3.5),
  },
  descriptionTxt: {
    fontFamily: allFont.regular,
    color: allColor.descriptionColor,
    marginTop: hp(1),
    fontSize: wp(3.3),
  },
  desTxt1: {
    fontFamily: allFont.regular,
    color: allColor.neutral,
    marginTop: hp(0.5),
    fontSize: wp(3.2),
  },
  dateTxt: {
    fontFamily: allFont.regular,
    fontSize: wp(3),
    color: allColor.dateColor,
  },

  cardTitle: {
    fontFamily: allFont.bold,
    fontSize: wp(4),
    color: allColor.cardTitle,
  },
  cardHeader: {
    fontFamily: allFont.semiBold,
    fontSize: wp(3.6),
    color: allColor.cardHeading,
  },

  nameTxt: {
    fontFamily: allFont.medium,
    fontSize: wp(3.5),
    color: allColor.nameColor,
  },

  tagTxt: {
    fontFamily: allFont.regular,
    color: allColor.tag,
    marginTop: hp(1),
  },

  circlePanelAtWidth: (w = wp(3)) => {
    return {width: w, height: w, borderRadius: wp(100)};
  },
  headerTxt: {
    fontFamily: allFont.bold,
    fontSize: wp(4.5),
    marginTop: hp(2),
    color: allColor.headerTxt,
  },
  headerTxt1: {color: allColor.secondary},
};
