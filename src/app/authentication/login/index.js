import { View, Text, TouchableOpacity, ScrollView, ToastAndroid, Image } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import GlobalStyles from '../../../assets/styles/globalStyles';
import Styles from './styles';
import { Input } from '@rneui/themed';
import Helpers from '../../helper';
import Colors from '../../../assets/styles/colors';
import { useNavigation } from '@react-navigation/native';
import ControllerScreen from './controller';
import { OtpInput } from 'react-native-otp-entry';
import { useDispatch } from 'react-redux';
import { login } from '../../../redux/userSlice';
import Loader from './../../helper/loader';
import Images from '../../../assets/styles/images';
import EncryptedStorage from 'react-native-encrypted-storage';
const LoginScreen = () => {
  const navigation = useNavigation();
  const [mobileNoFocused, setMobileNoFocused] = useState(false);
  const [title, setTitle] = useState('');
  const [titleError, setTitleError] = useState('');
  const [otp, setOtp] = useState('');
  const [otpError, setOtpError] = useState(false);
  const dispatch = useDispatch();
  const [loader, setLoader] = useState(false);
  const [btnDisable, setBtnDisable] = useState(true);
  const [timer, setTimer] = useState(0);
  const [showTimer, setShowTimer] = useState(false);
  const [error, setError] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [expirOtpSubmut, setExpireOtpSubmit] = useState(0);

  useEffect(()=>{
    const AuthTokenHandle = async () => {
      let tokenCheck=await EncryptedStorage.getItem("authToken");
    console.log('login check token have',tokenCheck);
    }
    AuthTokenHandle();
  },[]);

  useEffect(() => {
    if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(title) && otp.length === 6) {
      setOtpError(false);
      setShowTimer(false);
    }
  }, [title, otp]);

  useEffect(() => {
    if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(title)) {
      generateOTP();
    }
  }, [title]);

  useEffect(() => {
    if (otp.length === 6) {
      setOtpError(false);
      setShowTimer(false);
    }
  }, [otp]);




  let otpGenerate = {
    "email": title
  };

  useEffect(() => {
    if (timer > 0 && showTimer) {   //first get response from generate  otp then otptimer show
      let interval = null;

      if (timer > 0) {
        setShowTimer(true);
        interval = setInterval(() => {
          setTimer((prev) => prev - 1)
        }, 1000);
      }
      else if (timer === 0) {
        setShowTimer(true);
        setTimer(0);
        clearInterval(interval);
      }
      return () => {
        setShowTimer(false);
        clearInterval(interval);
      }
    }
  }, [showTimer, timer]);
  const generateOTP = async () => {
    try {
      setLoader(true);
      let response = await ControllerScreen.OTPGenerate(otpGenerate);
      console.log('otp resigster response', response);
      if (response && response.status === 200) {
        setLoader(false);
        setTimer(59);
        setShowTimer(true)
      }
      else
      {
        setLoader(false);
        ToastAndroid.showWithGravity('Something  Went  Wrong',ToastAndroid.SHORT,ToastAndroid.CENTER);
      }
    }
    catch (err) {
      setLoader(false);
      if (err && err.status === 400) {
        setError(true);
        setErrorMsg(err.message);

      }

      else if (err && err.status === 404) {
        setError(true);
        setErrorMsg(err.message);

      }
    }
    finally{
      setLoader(false);
    }
  };



  useEffect(() => {
    if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(title) && otp.length === 6) {
      setBtnDisable(false);
    }
  }, [title, otp]);

  const handleErrors = (label, record) => {

    if (label === 'email') {
      setTitle(record);
      if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(record)) {
        setMobileNoFocused(true);
        setTitleError('Enter  Email as abc@gmail.com or abc123@gmail.com');
        setShowTimer(false);
        setError(false);
        // setOtpNotMatched(false);
        // setUserNotExist(false);
        setOtpError(false);
      }
      else if (record.length === 0) {
        setTitleError('Enter Email');
        setMobileNoFocused(true);
        setShowTimer(false);
        setError(false);
        setOtpError(false);
      }
      else {
        setMobileNoFocused(false);
        setTitleError('');
      }

    }
    else {
      setOtp(record);
      if (record.length === 4) {
        setOtpError(false);
      }
      else {
        setOtpError(true);
        setError(false);
        // setOtpNotMatched(false);

        // setUserNotExist(false);
      }

    }
  };

  const record = {
    email: title,
    otp: otp
  };


  const handleSubmit = async () => {
    if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(title) && otp.length === 6) {
      try {
        setLoader(true);
        let response = await ControllerScreen.login(record);
        console.log('RESPONSE REGISTER', response);
        // console.log('record login ',response.data,response.status,response);
        if (response && response.status === 200) {
          setLoader(false);
          let token = response && response.data && response.data.token
        await  EncryptedStorage.setItem("authToken", JSON.stringify(token));
          let user_id = response && response.data && response.data.data && response.data.data.user_id;
          dispatch(login({ user_id: user_id }))
          // setOtpNotMatched(false);
          // setUserNotExist(false);
          ToastAndroid.showWithGravity(response.data.message, ToastAndroid.SHORT, ToastAndroid.CENTER);
          setOtp('');
          setTitle('');
          navigation.reset({
            index: 0,
            routes: [{
              name: 'addExpense-screen',
              params: {
                'from': 'loginScreen'
              }
            }]
          });
        }
        else
        {
          setLoader(false);
          ToastAndroid.showWithGravity('something went  wrong',ToastAndroid.SHORT,ToastAndroid.CENTER);
        }
      }
      catch (err) {
        console.log('err', err.status);
        setLoader(false);
        if (err && err.status === 401) {
          setError(true);
          setErrorMsg(err.message);
          setExpireOtpSubmit((prev) => prev + 1);
          ToastAndroid.showWithGravity('InValid Record',ToastAndroid.SHORT,ToastAndroid.CENTER);
          if (expirOtpSubmut === 3 && err && err.status === 429) {
            setError(true);
            setErrorMsg(err.message)
          }
        }
         else if(err && err.status === 400){  //(404)
          setError(true);
          setErrorMsg(err.message)
          ToastAndroid.showWithGravity('Bad request',ToastAndroid.SHORT,ToastAndroid.CENTER);
        }
        else {  //(404)
          setError(true);
          setErrorMsg(err.message)
          ToastAndroid.showWithGravity('not found',ToastAndroid.SHORT,ToastAndroid.CENTER);
        }
      }
      finally{
        setLoader(false);
      }
    }
  };

  return (
    <View style={GlobalStyles.mainView}>
      <ScrollView style={Styles.scrollview}>
        <View style={Styles.alignHeading}>
          <Text style={Styles.heading}>Login</Text>
        </View>
        <View style={Styles.alignCard}>
          <Input
            label={<Helpers label={"Email"} />}
            value={title}
            keyboardType='email-address'
            inputMode='email'
            onChangeText={(text) => {
              handleErrors('email', text);
            }}
            inputStyle={Styles.textAlign}
            placeholder='xyz@gmail.com'
            containerStyle={mobileNoFocused ? GlobalStyles.focusedInputContainer : GlobalStyles.isFocusedInputContainer}
            errorMessage={titleError}
          />
          {/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(title)
            && (
              <View style={Styles.alignOtpContainer}>
                <View style={Styles.otpTxtContainer}>
                  <Text>{<Helpers label={"OTP"} />}</Text>
                </View>
                <OtpInput
                  numberOfDigits={6}
                  onTextChange={(text) => {
                    handleErrors('otp', text);
                  }}
                  autoFocus={false}
                  blurOnFilled={true}
                  type='numeric'
                  placeholder='*'
                  focusColor={Colors.blue}
                  theme={{
                    containerStyle: Styles.otpContainer,
                    pinCodeContainerStyle: Styles.eachOtpInput,
                    pinCodeTextStyle: Styles.pinCodeText,
                    focusedPinCodeContainerStyle: Styles.eachOtpInput,
                    placeholderTextStyle: Styles.pinCodeText
                  }}
                />

                {showTimer && timer && timer !== 0 && (
                  <View style={[Styles.alignOtpError]}>
                    {/* {timer && timer !== 0 && */}
                    <View style={Styles.alignErrorDirce}>
                      <Text style={Styles.otpError}>Resend OTP in 00:</Text>
                      <Text style={Styles.otpError}>{timer}</Text>
                    </View>

                    {/* } */}
                  </View>
                )

                }


                {!showTimer && timer === 0 && otp.length === 0 && (
                  <View style={[Styles.alignOtpError]}>
                    <TouchableOpacity onPress={() => generateOTP()}>
                      <Text style={[Styles.otpError, { textDecorationLine: 'underline' }]}>Resend OTP</Text>
                    </TouchableOpacity>
                  </View>
                )}
                {otpError && (
                  <View style={Styles.alignOtp}>
                    <Text style={Styles.otpError}>Enter OTP</Text>
                  </View>
                )}

                {/* {otpNotMatched && (
                <View style={Styles.alignOtp}>
                  <Text style={Styles.otpError}>OTP not matched!</Text>
                </View>
              )} */}
              </View>
            )}
          {error && (
            <View style={Styles.alignOtp}>
              <Text style={Styles.otpError}>{errorMsg}</Text>
            </View>
          )}
          {/* {userNotExist && (
            <View style={Styles.alignOtp}>
              <Text style={Styles.otpError}>Don't have an account.Please Signup</Text>
            </View>
          )} */}

          <View style={Styles.alignBtnContent}>
            <TouchableOpacity disabled={btnDisable} style={[Styles.alignBtn, btnDisable ? { backgroundColor: Colors.disableColor } : { backgroundColor: Colors.blue }]} onPress={() => {
              handleSubmit()
            }}>
              <Text style={[Styles.alignTxt, btnDisable ? { color: Colors.grey } : { color: Colors.white }]}>Login</Text>
            </TouchableOpacity>
          </View>
          {/* <View style={Styles.alignNavigation}>
            <Text style={[Styles.alignBottomTxt,
            { color: Colors.black }]} numberOfLines={1} ellipsizeMode='tail'>Don't have an account?</Text>
            <TouchableOpacity style={Styles.alignContent2} onPress={() => navigation.navigate('register-screen')}>
              <Text style={[Styles.alignBottomTxt, { color: Colors.blue }]} numberOfLines={1} ellipsizeMode='tail'>Register</Text>
            </TouchableOpacity>
          </View> */}
        </View>
        <View
          style={Styles.spacing} />
      </ScrollView>

      <View style={Styles.subSplashImg}>
        <Image
          source={Images.companyLogo}
          resizeMode='cover'
        />
      </View>
      <Loader value={loader} />
    </View>
  );
};

export default LoginScreen;