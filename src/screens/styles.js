import {StatusBar, StyleSheet, SafeAreaView} from 'react-native';
import {Colors, Metrix} from '../config';
import {fonts} from '../config/Constants';

export default StyleSheet.create({
  title: {
    fontFamily: fonts.Bold,
    marginVertical: Metrix.VerticalSize(10),
    fontSize: Metrix.customFontSize(24),
  },
  description: {
    fontFamily: fonts.Regular,
    color: Colors.lighGray,
    textAlign: 'justify',
    fontSize: Metrix.customFontSize(12),
  },
  container: {
    flex: 1,
    backgroundColor: Colors.appBgColor,
  },
  safeAreaContainer: {
    flex: 1,
    backgroundColor: Colors.appBgColor,
  },

  modalBtns: {
    marginVertical: Metrix.VerticalSize(40),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalImageContainer: {
    height: Metrix.VerticalSize(180),
    borderWidth: 1,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderStyle: 'dashed',
    borderColor: Colors.borderGray,
  },
  label: {fontFamily: fonts.Regular, fontSize: Metrix.customFontSize(14)},
  headingText: {
    fontFamily: fonts.Medium,
    fontSize: Metrix.customFontSize(16),
    marginLeft: Metrix.HorizontalSize(10),
  },
  eyeIconStyle: {
    position: 'absolute',
    zIndex: 100,
    top: Metrix.VerticalSize(38),
    right: Metrix.HorizontalSize(15),
  },
  bottomTabScreen: {
    flex: 1,
    paddingHorizontal: Metrix.HorizontalSize(20),
  },
  whiteContainer: {
    marginVertical: Metrix.VerticalSize(5),
    backgroundColor: Colors.white,
    paddingHorizontal: Metrix.HorizontalSize(10),
    paddingVertical: Metrix.VerticalSize(20),
    borderRadius: 12,
  },
  phoneInputContainer: {
    width: '100%',
    marginTop: Metrix.VerticalSize(10),
    borderRadius: 8,
    height: 50,
    borderColor: Colors.lighGray,
    borderWidth: 1,
  },
  phoneInputTextStyle: {
    height: Metrix.VerticalSize(50),
    fontSize: Metrix.customFontSize(12),
  },
  imgBg: {
    flex: 1,
    backgroundColor: Colors.appBgColor,
  },
  greetingsText: {
    fontFamily: fonts.Medium,
    fontSize: Metrix.customFontSize(18),
  },
  statusCardStyle: {
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: Metrix.HorizontalSize(10),
    paddingVertical: Metrix.VerticalSize(5),
    marginTop: Metrix.VerticalSize(5),
    backgroundColor: Colors.successBg,
    borderRadius: 2,
  },
  bottomContainer: {
    height: '100%',
    justifyContent: 'flex-end',
  },
  bottomBtn: {
    position: 'absolute',
    alignSelf: 'center',
    width: '100%',
    zIndex: 100,
    bottom: Metrix.VerticalSize(120),
  },
  shadowContainer: {
    padding: 8,
    shadowColor: '#000',
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
    backgroundColor: Colors.white,
    marginVertical: Metrix.VerticalSize(5),
    borderRadius: 20,
    shadowOffset: {
      width: 0,
      height: 1,
    },
  },

  titleContainer: {
    height: Metrix.VerticalSize() - Metrix.VerticalSize(200),
    width: Metrix.HorizontalSize(),
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: Metrix.VerticalSize(300),
    height: Metrix.VerticalSize(300),
  },
  overlay: {
    height: '100%',
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.black,
    opacity: 0.2,
  },
  //confirg toast
  customPasswordToast: {
    height: 'auto',
    width: '90%',
    backgroundColor: 'white',
    paddingHorizontal: Metrix.HorizontalSize(20),
    paddingVertical: Metrix.VerticalSize(10),
    borderRadius: 6,
    borderColor: '#FE6301',
    borderLeftWidth: 5,
  },
  //marginns
  marginTop10: {
    marginTop: Metrix.VerticalSize(10),
  },
  marginTop20: {
    marginTop: Metrix.VerticalSize(20),
  },
  marginTop30: {
    marginTop: Metrix.VerticalSize(30),
  },
  marginTop40: {
    marginTop: Metrix.VerticalSize(40),
  },
});
