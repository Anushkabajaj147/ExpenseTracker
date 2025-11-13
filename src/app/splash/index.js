import { View, Animated, Image } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import Styles from './styles';
import EncryptedStorage from 'react-native-encrypted-storage';
import { useSelector } from 'react-redux';
import ControllerScreen from './controller';
import GlobalController from '../../api/globalController';
// import VerifyToken from '../helper/verifyToken';
const SplashScreen = () => {
    const navigation = useNavigation();
    const Animation = new Animated.Value(0);
const [state,setState]=useState(false);


  const VerifyToken = async () => {
    try {
      let response = await GlobalController.GlobalTokenVerify();
      console.log('token verify res',response);
      if (response && response.status === 200) {
        return true
      }
      else {
        return false;
      }
    }
    catch (err) {
         return false;
    }
  };


   useEffect(() => {
      const AuthTokenHandle = async () => {
      let tokenCheck= await VerifyToken();
      console.log('token check have  or  not',tokenCheck);
      if (tokenCheck) {
        setState(true)
      }
      else
      {
        setState(false)
      }
    }
    AuthTokenHandle();
    }, [])
  




    const userId = useSelector((state) => state.auth.user_id)
    console.log('userId', userId);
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
                    console.log('state value',state);
                    if(state===true)
                    {
                        navigation.reset({
                             index: 0,
                             routes: [{
                                 name: 'addExpense-screen'
                             }]
                         })
                    }
                    else
                    {
                         navigation.reset({
                             index: 0,
                             routes: [{
                                 name: 'login-screen'
                             }]
                         })
                    }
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
                    <View style={[Styles.subImgSize]}>
                        <Image
                            source={require('./../../assets/images/companylogo.png')}
                            resizeMode='cover'
                        />
                    </View>

                </View>
            </View>
        </Animated.View>
    );
};

export default SplashScreen;