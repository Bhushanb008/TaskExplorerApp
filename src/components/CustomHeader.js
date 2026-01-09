import {StyleSheet, Text, View, TouchableOpacity, Image} from 'react-native';
import React from 'react';
import {IMAGES} from './Images';

const CustomHeader = ({Heading, backIcon, onBackPress}) => {
  return (
    <View style={styles.headerViewStyle}>
      {backIcon && (
        <TouchableOpacity onPress={onBackPress} style={styles.backButtonStyle}>
          <View style={styles?.backIconViewStyle}>
            <Image
              source={IMAGES?.backIcon}
              style={styles?.backIconImageStyle}
            />
          </View>
        </TouchableOpacity>
      )}

      <Text style={[styles.headerTextStyle, {marginLeft: backIcon ? 6 : 16}]}>
        {Heading}
      </Text>
    </View>
  );
};

export default CustomHeader;

const styles = StyleSheet.create({
  headerViewStyle: {
    paddingVertical: 12,
    backgroundColor: '#e78331',
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButtonStyle: {
    paddingHorizontal: 10,
    marginLeft: 6,
  },
  backIconViewStyle: {
    borderWidth: 1,
    borderRadius: 6,
    padding: 3,
  },
  backIconImageStyle: {
    width: 22,
    height: 22,
    resizeMode: 'contain',
  },
  backIconStyle: {
    fontSize: 20,
    fontWeight: '500',
    color: 'white',
  },
  headerTextStyle: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
  },
});
