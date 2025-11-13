import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import Colors from '../../assets/styles/colors';
import Fonts from '../../assets/styles/fonts';

const Helpers = (props) => {
  return (
    props.label !== "Image"?(
      <View style={Styles.alignLabel}>
        <Text style={Styles.textAlign}>{props.label}</Text>
        <Text style={[Styles.astrickSign,{color: Colors.red,}]}>*</Text>
      </View>
      ):(
          <View style={Styles.alignLabel}>
        <Text style={Styles.textAlign}>{props.label}</Text>
        <Text style={[Styles.astrickSign,{color: Colors.darkGrey,}]}>(Optional)</Text>
      </View>
      )

  );
};

export default Helpers;

const Styles = StyleSheet.create({
  alignLabel: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    // paddingVertical:'0.5%',
    // borderWidth:1
  },
  astrickSign: {
    fontSize: 15,
    fontFamily: Fonts.poppinsMedium
  },
  textAlign: {
    fontSize: 15,
    color: Colors.black,
    textAlign: 'center',
    fontFamily: Fonts.poppinsMedium
  },
});