import { View, Text, Image, Animated } from 'react-native';
import React, { useEffect } from 'react';
import Styles from './styles';
import Images from './../../../assets/styles/images';
import { useNavigation } from '@react-navigation/native';

const ThankyouScreen = () => {
    const navigation = useNavigation();
    const Animation = new  Animated.Value(0);
    useEffect(() => {
        Animated.timing(Animation, {
            toValue: 1,
            duration: 1500,
            useNativeDriver: true
        }).start(({ finished }) => {
            if (finished) {
                navigation.reset({
                    index: 0,
                    routes: [{
                        name: 'addExpense-screen',
                        params:{
                            'from':'thankyuScreen'
                        }
                    }]
                })
            }
        })
    }, [navigation, Animation]);

    const interpolation = Animation.interpolate({
        inputRange: [0, 1],
        outputRange: [0.2, 0.9]
    })

    return (
        <Animated.View style={[Styles.mainView, { opacity: interpolation }]}>
            <View style={Styles.subMain}>
                <View style={Styles.imageSize}>
                    <Image
                        source={Images.thankyou}
                        resizeMode='cover'
                        style={Styles.imgStyling}
                    />
                </View>
                <View style={Styles.alignThankyouTxt}>
                    <Text style={Styles.thankyouTxt}>Congratulations ! You have  been successfully registered!</Text>
                </View>

            </View>
        </Animated.View>
    );
};

export default ThankyouScreen;
