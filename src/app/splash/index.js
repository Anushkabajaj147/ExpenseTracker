import { View, Animated, Image } from 'react-native';
import React, { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import Styles from './styles';
// import { useSelector } from 'react-redux';
import EncryptedStorage from 'react-native-encrypted-storage';
const SplashScreen = () => {
    const navigation = useNavigation();
    const Animation = new Animated.Value(0);
    // const userId = useSelector((state) => state.auth.user_id)
    // console.log('userId', userId);
    useEffect(() => {
        Animated.sequence([
            Animated.timing(Animation, {
                toValue: 0.5,
                duration: 1500,
                useNativeDriver: true
            }),
            Animated.timing(Animation, {
                toValue: 1,
                duration: 1500,
                useNativeDriver: true
            })]).start(({ finished }) => {
                if (finished) {
                        navigation.reset({
                            index: 0,
                            routes: [{
                                name: 'login-screen' 
                            }]
                        })
                }
            })
    }, [navigation, Animation]);


    const interpolation = Animation.interpolate({
        inputRange: [0, 0.5, 1],
        outputRange: [0.2, 0.7, 0.9]
    })
    return (
        <Animated.View style={[Styles.splashScreen, { opacity: interpolation }]} >
            <View style={Styles.subContent}>
                <View style={Styles.splashImgContent}>
                    <Image
                        source={require('./../../assets/images/applogo.png')}
                        resizeMode='cover'
                        style={Styles.splashImg} />
                </View>
                <View style={Styles.subSplashImg}>
                    <View style={{ width: '60%', height: 65 }}>
                        <Image
                            source={require('./../../assets/images/companylogo.png')}
                            resizeMode='cover'
                            style={Styles.subImg} />
                    </View>

                </View>
            </View>
        </Animated.View>
    );
};

export default SplashScreen;