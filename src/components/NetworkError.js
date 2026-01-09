import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet, Image} from 'react-native';
import {IMAGES} from './Images';

const NetworkError = ({onRetry, title = 'Retry'}) => {
  return (
    <View style={styles.mainView}>
      <Image source={IMAGES?.WifiImage} style={styles.wifiImageStyle} />
      <Text style={styles.errorMsgText}>
        Please check your internet connection and try again.
      </Text>
      <TouchableOpacity onPress={onRetry} style={styles.buttonStyle}>
        <Text style={styles.buttonTextStyle}>{title}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  wifiImageStyle: {
    height: 100,
    width: 100,
    resizeMode: 'contain',
  },
  errorMsgText: {
    fontSize: 16,
    fontWeight: '400',
    color: '#131111',
    marginHorizontal: 10,
    textAlign: 'center',
  },
  buttonStyle: {
    backgroundColor: '#e08d34',
    marginTop: 10,
    paddingHorizontal: 30,
    paddingVertical: 8,
    borderRadius: 6,
  },
  buttonTextStyle: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '500',
  },
});

export default NetworkError;
