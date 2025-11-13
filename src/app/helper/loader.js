import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import React from 'react';
import Colors from '../../assets/styles/colors';

const Loader = (prop) => {
  return (
    prop.value && (
      <ActivityIndicator
        animating={true}
        color={Colors.blue}
        size={60}
        style={Styles.loader} />
    )
  )
};

export default Loader;

const Styles = StyleSheet.create({
  loader: {
    flex: 1,
    position: "absolute",
    zIndex: 1,
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    backgroundColor: Colors.BackgroundColor
  }
})