import React, {memo} from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Toast from 'react-native-toast-message';
import {useSelector} from 'react-redux';
import {Colors, Icons, Metrix} from '../config';
import {fonts} from '../config/Constants';

function CustomModal({
  show,
  title,
  onCloseModal,
  desc,
  children,
  modalStyle = {},
  hideHeader = false,
}) {
  const loading = useSelector(state => state?.LoaderReducer?.loading);

  return (
    <Modal
      visible={show}
      onRequestClose={onCloseModal}
      transparent={true}
      animationType="fade">
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps={'handled'}
        bounces={false}
        automaticallyAdjustKeyboardInsets={true}
        contentContainerStyle={styles.modalContainer}>
        <View>
          <TouchableOpacity
            onPress={() => onCloseModal()}
            style={{
              position: 'absolute',
              zIndex: 1000,
              right: 40,
              top: -20,
              justifyContent: 'center',
              alignItems: 'center',
              height: Metrix.VerticalSize(50),
              width: Metrix.VerticalSize(50),
              borderRadius: 16,
              backgroundColor: Colors.primary,
            }}>
            <Icons.Entypo
              name={'cross'}
              size={Metrix.customFontSize(32)}
              color={Colors.white}
            />
          </TouchableOpacity>
          <View style={[styles.modalStyle, modalStyle]}>
            {!hideHeader && title && (
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitleText}>{title}</Text>

                <TouchableOpacity activeOpacity={0.6} onPress={onCloseModal}>
                  <Icons.AntDesign
                    color={Colors.textDarkColor}
                    size={Metrix.customFontSize(24)}
                    name={'closecircleo'}
                  />
                </TouchableOpacity>
              </View>
            )}
            <KeyboardAvoidingView behavior="padding">
              {children}
            </KeyboardAvoidingView>
          </View>
        </View>
      </ScrollView>
      <Toast />
    </Modal>
  );
}

export default memo(CustomModal);

export const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    // alignItems: 'center',
  },

  modalTitleText: {
    fontSize: Metrix.customFontSize(18),
    fontFamily: fonts.Medium,
    color: Colors.primary,
  },
  modalStyle: {
    alignSelf: 'center',
    backgroundColor: Colors.white,
    width: '90%',
    borderRadius: Metrix.VerticalSize(15),
    overflow: 'hidden',
  },
  modalHeader: {
    flexDirection: 'row',
    paddingHorizontal: Metrix.HorizontalSize(20),
    marginVertical: Metrix.VerticalSize(20),
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
