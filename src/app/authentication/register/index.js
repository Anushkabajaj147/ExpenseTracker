import { View, Text, TouchableOpacity, ScrollView, ToastAndroid, Image } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import GlobalStyles from '../../../assets/styles/globalStyles';
import Styles from './styles';
import { Input } from '@rneui/themed';
import Helpers from '../../helper';
import Colors from '../../../assets/styles/colors';
import { useNavigation } from '@react-navigation/native';
import ControllerScreen from './controller';
import { useSelector } from 'react-redux';
import { OtpInput } from 'react-native-otp-entry';
import { useDispatch } from 'react-redux';
import { singin } from '../../../redux/userSlice';
import Loader from '../../helper/loader';
import Images from '../../../assets/styles/images';
import EncryptedStorage from 'react-native-encrypted-storage';
const RegisterScreen = () => {
  const navigation = useNavigation();
  const [title, setTitle] = useState('');
  const [mobileNoFocused, setMobileNoFocused] = useState(false);
  const [titleError, setTitleError] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState(false);
  const [errorMsg, setErrorMsg] = useState(false);
  const [otpError, setOtpError] = useState(false);
  const dispatch = useDispatch();
  const [loader, setLoader] = useState(false);
  const [btnDisable, setBtnDisable] = useState(true);
  const [timer, setTimer] = useState(60);
  const [showTimer, setShowTimer] = useState(false);
  const [expirOtpSubmut, setExpireOtpSubmit] = useState(0);
  useEffect(() => {
    if (title.length === 10 && otp.length === 6) {
      setBtnDisable(false);
    }
  }, [title, otp]);

  useEffect(() => {
    if (title.length === 10) {
      generateOTP();
    }
  }, [title]);

  let otpGenerate = {
    "mobile": title
  };


  const generateOTP = async () => {
    console.log('within the  generate otp function')
    try {
      setLoader(true);
      let response = await ControllerScreen.OTPGenerate(otpGenerate);
      console.log('otp resigster response', response);
      if (response && response.status === 200) {
        {
          setLoader(false);
          if (response && response.status === 200) {   //first get response from generate  otp then otptimer show
            let interval = null;
            if (timer > 0) {
              setShowTimer(true);
              // setOtpError(false);
              // setOtpNotMatched(false);
              interval = setInterval(() => {
                setTimer((prev) => prev - 1)
              }, 1000);
            }
            else if (timer === 0) {
              setShowTimer(false);
              clearInterval(interval);
            }
            return () => {
              setShowTimer(false);
              clearInterval(interval);
            }
          }

        }
      }
    }
    catch (err) {
      setLoader(false);
      if (err && err.status === 409) {
        setErrorMsg(err.message)
        setError(true)
      }
    }
  };

  const handleErrors = (label, record) => {
    if (label === 'title') {
      setTitle(record);
      if (record.length === 0 || record.length < 10) {
        setMobileNoFocused(true);
        setTimer(false);
        setTitleError('Enter Phone Number');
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

      }

    }
  };

  const record = {
    phoneNumber: title,
    otp: otp
  };

  const handleSubmit = async () => {
    if (title.length === 10 && otp.length === 4) {
      try {
        setLoader(true);
        let response = await ControllerScreen.register(record);
        console.log('register response', response);
        if (response && response.status === 201) {
          // let user_id = response && response.data && response.data.data.user_id;
          let token = response && response.token
          EncryptedStorage.setItem("authToken", JSON.stringify(token));
          let user_id = response && response.data.user_id;
          dispatch(singin({ user_id: user_id }))
          ToastAndroid.showWithGravity(response.data.message, ToastAndroid.CENTER, ToastAndroid.SHORT);
          setOtp('');
          setTitle('');
          navigation.navigate('thankyou-screen');
        }
      }
      catch (err) {

        setLoader(false)
        if (err && err.status === 401) {
          // setLoader(false);
          setError(true);
          setErrorMsg(err.message)
          setExpireOtpSubmit((prev) => prev + 1);
          if (expirOtpSubmut === 3 && err && err.status === 429) {
            // setLoader(false);
            setError(true);
            setErrorMsg(err.message)
          }
        }
        else {
          // setLoader(false);
          setError(true);
          setErrorMsg(err.message);
        }
        console.log('error in register screen', err);
      }
    }
  };

  return (
    <View style={GlobalStyles.mainView}>
      <ScrollView style={Styles.scrollview}>
        <View style={Styles.alignHeading}>
          <Text style={Styles.heading}>Register</Text>
        </View>
        <View style={Styles.alignCard}>
          <Input
            label={<Helpers label={"Mobile Number"} />}
            value={title}
            onChangeText={(text) => {
              handleErrors('title', text);
            }}
            maxLength={10}
            keyboardType='numeric'
            inputMode='numeric'
            inputStyle={Styles.textAlign}
            placeholder='98XXXXX216'
            containerStyle={mobileNoFocused ? GlobalStyles.focusedInputContainer : GlobalStyles.isFocusedInputContainer}
            errorMessage={titleError}
          />
          {title.length === 10 && (
            <View style={Styles.alignOtpContainer}>
              <View style={Styles.otpTxtContainer}>
                <Text>{<Helpers label={"OTP"} />}</Text>
              </View>
              <OtpInput
                numberOfDigits={6}
                onTextChange={(text) => {
                  handleErrors('otp', text);  // check later  which onchange  key pass value to it
                  console.log('text otp', text)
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
              {showTimer &&
                <View style={[Styles.alignOtpError, Styles.alignErrorDirce]}>
                  {timer && timer !== 0 ?
                    (<View>
                      <Text style={Styles.otpError}>Resend OTP in 00:</Text>
                      <Text style={Styles.otpError}>{timer}</Text>
                    </View>)
                    :
                    (
                      <TouchableOpacity onPress={() => generateOTP()}>
                        <Text style={[Styles.otpError, { textDecorationLine: 'underline' }]}>Resend OTP</Text>
                      </TouchableOpacity>
                    )
                  }


                </View>
              }

              {otpError && (
                <View style={Styles.alignOtpError}>
                  <Text style={Styles.otpError}>Enter OTP</Text>
                </View>
              )}
              {/* {otpNotMatched && (
                <View style={Styles.alignOtpError}>
                  <Text style={Styles.otpError}>OTP not matched!</Text>
                </View>
              )} */}
            </View>
          )}
          {error && (
            <View style={Styles.alignOtpError}>
              <Text style={Styles.errorStyle}>{errorMsg}</Text>
            </View>
          )}

          {/* {userExist && (
            <View style={Styles.alignOtpError}>
              <Text style={Styles.errorStyle}>{userExistMsg}</Text>
            </View>
          )} */}
          <View style={Styles.alignBtnContent}>
            <TouchableOpacity disabled={btnDisable}
              style={[Styles.alignBtn, btnDisable ? { backgroundColor: Colors.disableColor } : { backgroundColor: Colors.blue }]} onPress={() => {
                handleSubmit()
              }}>
              <Text style={[Styles.alignTxt, btnDisable ? { color: Colors.grey } : { color: Colors.white }]}>Register</Text>
            </TouchableOpacity>
          </View>
          <View style={Styles.alignNavigation}>
            <Text style={[Styles.alignBottomTxt,
            { color: Colors.black }]} numberOfLines={1} ellipsizeMode='tail'>Already have an account?</Text>
            <TouchableOpacity style={Styles.alignContent2} onPress={() => navigation.goBack()}>
              <Text style={[Styles.alignBottomTxt, { color: Colors.blue }]} numberOfLines={1} ellipsizeMode='tail'>Login</Text>
            </TouchableOpacity>
          </View>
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

export default RegisterScreen;