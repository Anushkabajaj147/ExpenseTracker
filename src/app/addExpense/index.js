import { View, Text, ScrollView, TouchableOpacity, Alert, Modal, Image, ToastAndroid } from 'react-native';
import React, { use, useCallback, useEffect, useState } from 'react';
import { Input } from '@rneui/themed';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';
import GlobalStyles from './../../assets/styles/globalStyles';
import Styles from './styles';
import Colors from '../../assets/styles/colors';
import Helpers from './../../app/helper';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import DatePicker from 'react-native-date-picker';
import TabScreen from './../../navigation/tabs';
import Images from '../../assets/styles/images';
import ControllScreen from './controller';
// import EncryptedStorage from 'react-native-encrypted-storage';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { addArray } from '../../redux/expensesProfile';
import Loader from '../helper/loader';
// import VerifyToken from './../helper/verifyToken';
import GlobalController from './../../api/globalController';
import EncryptedStorage from 'react-native-encrypted-storage';
// import UserLogout from '../helper/logout';
const AddExpense = ({ route }) => {
  const { from, modalValue } = route.params ? route.params : '';
  const [modal, setModal] = useState(false);
  const [openDatePicker, setDatePicker] = useState(false);
  const [openProfile, setOpenProfile] = useState(false);
  const [title, setTitle] = useState('');
  const [titlError, setTitleError] = useState('');
  const [focusedTitle, setFocusedTitle] = useState(false);
  const [pickDate, setPickDate] = useState(new Date());
  const [date, setDate] = useState('');
  const [dateError, setDateError] = useState('');
  const [focusedDate, setFocusedDate] = useState(false);
  const [image, setImage] = useState(null);
  const [imageError, setImageError] = useState('');
  const [imageErrorMsg, setImageErrorMsg] = useState('');
  const [amount, setAmount] = useState('');
  const [amountError, setAmountError] = useState('');
  const [amountFocused, setAmountFocused] = useState(false);
  const [profile, setProfile] = useState('');
  const [profileError, setProfileError] = useState('');
  const [name, setName] = useState('');
  const [nameError, setNameError] = useState('');
  const [nameFocused, setNameFocused] = useState(false);
  const [relation, setRelation] = useState('');
  const [relationError, setRelationError] = useState('');
  const [relationFocused, setRelationFocused] = useState(false);
  const [addProfile, setAddProfile] = useState([]);
  const [disableSave, setDisableSave] = useState(true);
  const [profileId, setProfileId] = useState(null);
  const navigation = useNavigation();
  let userId = useSelector((state) => state.auth.user_id);
  const dispatch = useDispatch();
  const [loader, setLoader] = useState(false);
  const [btnDisable, setBtnDisable] = useState(true);
  const [modalDisable, setModalDisable] = useState(true);
  // const verifyToken = async () => {
  //   try {
  //     setLoader(false);
  //     let response = await GlobalController.GlobalTokenVerify();
  //     if (response && response.status === 200) {
  //       <verifyToken value={true} />
  //     }
  //     else {
  //       <verifyToken value={false} />
  //     }
  //   }
  //   catch (err) {
  //     if (err && err.status === 401) {
  //       <verifyToken value={false} />
  //     }
  //     <verifyToken value={false} />
  //   }
  //   finally {
  //     <verifyToken value={false} />
  //   }
  // };


  const VerifyToken = async () => {
    try {
      let response = await GlobalController.GlobalTokenVerify();
      console.log('token verify res', response);
      if (response && response.status === 200) {
        return true
      }
      else {
        return false;
      }
    }
    catch (err) {
      console.log('erroe in verify token', err)
    }
  };

  const UserLogout = async () => {
    try {
      let response = await GlobalController.GlobalLogout();
      if (response && response.status === 200) {
        return true;
      }
      else {
        return false;
      }
    }
    catch (err) {
      console.log('erroe in  token', err)
    }
  };


  useFocusEffect(
    useCallback(() => {
      const AuthTokenHandle = async () => {
        let tokenCheck = await VerifyToken();
        console.log('token check have  or  not', tokenCheck);
        if (tokenCheck) {
          fetchProfileRecord();
          if (from && modalValue) {
            setModal(modalValue);
          }
        }
        else {
          await UserLogout()
          await EncryptedStorage.removeItem("authToken");
          navigation.reset({
            index: 0,
            routes: [{
              name: 'login-screen'
            }]
          })
        }
      };
      AuthTokenHandle();
    }, [])
  );

  useEffect(() => {
    if (title.length !== 0 && date.length !== 0 && amount.length !== 0 && profile.length !== 0) {
      setBtnDisable(false);
    }
  }, [title, date, amount, profile]);

  useEffect(() => {
    if (name.length > 2 && relation.length > 2) {
      setModalDisable(false);
    }
  }, [name, relation]);

  const fetchProfileRecord = async () => {
    let eachProfile = {
      id: null,
      name: 'Me',
    };
    try {
      setLoader(true);
      // let response = await ControllScreen.fetchProfiles(userId);
      let response = await ControllScreen.fetchProfiles();
      console.log('profiles records', response)
      let array = [];
      if (response && response.status === 200) {
        setLoader(false);
        array[array.length] = eachProfile;
        response.data.data.map((item) => {
          array[array.length] = {
            id: item && item.prof_id,
            name: item && item.name,
            relation: item && item.relation
          }
        })
        dispatch(addArray(array));
        setAddProfile(array);
        console.log('add expense have', array)
        return { status: 200, data: array }
      }
      else {
        setLoader(false);
        ToastAndroid.showWithGravity('Something Went Wrong', ToastAndroid.SHORT, ToastAndroid.CENTER);
      }
    }
    catch (err) {
      setLoader(false);
      console.log('err in add expense,fetch profiles', err);
      return { status: 500, data: [] }
    }
    finally {
      setLoader(false);
    }
  };

  let fetchArray = useSelector((state) => state.expenseSlice.profile)
  console.log('fetchArray', fetchArray);

  const handleCamera = async () => {
    const options = {
      mediaType: 'photo',
      quality: 1,
      cameraType: 'front',
      saveToPhotos: true
    };

    const response = await launchCamera(options);
    try {
      console.log('inside function', response)
      if (response.didCancel) {
        console.log('User Cancel Camera Launcher');
        handleErrors('image', null);
      }
      else if (response.assets && response.assets.length > 0) {
        handleErrors('image', response.assets[0].uri);
      }
      else if (response.errorCode) {
        console.log('Check Error Code', response.errorCode);
        handleErrors('image', null);
      }
      else {
        console.log('Check Error Code', response.errorMessage);
        handleErrors('image', null);
      }
    }
    catch (err) {
      console.log('error', err);
      handleErrors('image', null);
    }
  };

  const handleGallery = async () => {
    const options = {
      mediaType: 'photo',
      quality: 1,
      selectionLimit: 1
    };
    const response = await launchImageLibrary(options);

    try {
      if (response.didCancel) {
        console.log('User Cancel Camera Launcher');
        handleErrors('image', null);
      }
      else if (response.assets && response.assets.length > 0) {
        handleErrors('image', response.assets[0].uri);
      }
      else {
        console.log('Check Error Code', response.errorCode);
        handleErrors('image', null);
      }
    }
    catch (err) {
      console.log('error', err);
      handleErrors('image', null);
    }
  }

  const handleErrors = (label, record) => {
    if (label === 'title') {
      setTitle(record);
      if (record.length === 0 || record.length < 2) {
        setFocusedTitle(true);
        setTitleError('Enter Title');
      }
      else {
        setFocusedTitle(false);
        setTitleError('');
      }
    }
    else if (label === 'date') {
      if (record.length === 0) {
        setDateError('Enter Date');
      }
      else {
        setDateError('');
      }
    }
    else if (label === 'amount') {
      setAmount(record);
      if (record.length === 0 || record.length < 2) {
        setAmountFocused(true);
        setAmountError('Enter Amount');
      }
      else {
        setAmountFocused(false);
        setAmountError('');
      }
    }
    else if (label === 'image') {
      setImage(record);
      if (!/^.*\.(jpg|jpeg|png)$/i.test(image)) {
        setImageError(true);
        setImageErrorMsg('Use .jpg or .jpeg Format ');
      }
      // else if (!record && record === null) {
      //   setImageError(true);
      //   setImageErrorMsg('Select Image');
      // }
      else {
        setImageError(false);
        setImageError('');
      }
    }
    else if (label === 'profile') {
      setProfile(record);
      if (!record && record.length === 0) {
        setProfileError('Enter Profile');
      }
      else {
        setProfileError('');
      }
    }
    else if (label === 'name') {
      setName(record);
      if (record.length === 0 || record.length < 2) {
        setNameFocused(true);
        setNameError('Enter Name')
      }
      else {
        setNameFocused(false);
        setNameError('');
      }
    }
    else if (label === 'relation') {
      setRelation(record);
      if (record.length === 0 || record.length < 2) {
        setRelationError('Enter Name');
        setRelationFocused(true);
      }
      else {
        setRelationFocused(false);
        setRelationError('');
      }
    }
  };

  const record = {
    title: title,
    date: date,
    amount: amount,
    profile: profileId,
    image: image
  };

  const profileRecord = {
    name: name,
    relation: relation
  };

  const handleSubmit = async () => {
    if (title.length !== 0 && date.length !== 0 && amount.length !== 0 && profile.length !== 0) {
      try {
        setLoader(true)
        console.log('record expense add', record);
        let response = await ControllScreen.expenses(record);
        console.log('response', response);
        if (response && response.status === 201) {
          setLoader(false)
          setTitle('');
          setDate('');
          setAmount('');
          setProfile('');
          setProfileId(null);
          setImage(null);
          ToastAndroid.showWithGravity(response.data.message, ToastAndroid.SHORT, ToastAndroid.CENTER);
          navigation.reset({
            index: 0,
            routes: [{
              name: 'expanse-screen'
            }]
          })
        }
        else {
          setLoader(false)
          console.log('add exp. in try', response)
          ToastAndroid.showWithGravity('Something Went Wrong', ToastAndroid.SHORT, ToastAndroid.CENTER);
        }
      }
      catch (err) {
        setLoader(false)
        if (err && err.status === 400) {
          ToastAndroid.showWithGravity('Something Went Wrong', ToastAndroid.SHORT, ToastAndroid.CENTER);
        }
      }
      finally {
        setLoader(false);
      }
    }
  }

  const submitProfileRecord = async () => {
    if (name.length > 2 && relation.length > 2) {
      try {
        setLoader(true)
        let response = await ControllScreen.addProfile(profileRecord)
        console.log('respose', response);
        if (response && response.status === 201) {
          setLoader(false);
          let finishFirst = await fetchProfileRecord();
          if (finishFirst && finishFirst.status === 200) {
            setModal(false);
            setName('');
            setRelation('');
            ToastAndroid.showWithGravity(response.data.message, ToastAndroid.SHORT, ToastAndroid.CENTER);
          }
        }
        else {
          setLoader(false);
          ToastAndroid.showWithGravity('Something Went Wrong', ToastAndroid.SHORT, ToastAndroid.CENTER);
        }

      }
      catch (err) {
        setLoader(false);
        ToastAndroid.showWithGravity('Something Went Wrong', ToastAndroid.SHORT, ToastAndroid.CENTER);
      }
      finally {
        setLoader(false);
      }

    }

  };

  return (
    <View style={GlobalStyles.mainView}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={Styles.alignScrollView}
        style={Styles.color}>
        <Text style={Styles.heading}>Add Expense</Text>
        <View style={Styles.alignAddBtn}>
          <View style={Styles.alignBtnContainer}>
            <TouchableOpacity style={Styles.addBtn} onPress={() => setModal(true)}>
              <MaterialDesignIcons
                size={15}
                name='plus'
                color={Colors.blue}
              />
              <Text style={Styles.addingBtnTxt} numberOfLines={1} ellipsizeMode='tail'>Add Profile</Text>
            </TouchableOpacity>
          </View>

          <Input
            value={title}
            onChangeText={(text) => {
              handleErrors('title', text)
            }}
            keyboardType='name-phone-pad'
            inputMode='text'
            inputStyle={Styles.textAlign}
            containerStyle={focusedTitle ? GlobalStyles.focusedInputContainer : GlobalStyles.isFocusedInputContainer}
            label={<Helpers label={'Title'} />}
            placeholder='Grocery'
            errorMessage={titlError}
          />
          <TouchableOpacity style={Styles.alignDateContainer} onPress={() => setDatePicker(true)}>
            <Input
              containerStyle={
                // focusedDate ? GlobalStyles.focusedInputContainer : 
                GlobalStyles.isFocusedInputContainer}
              editable={false}
              inputStyle={Styles.textAlign}
              caretHidden={false}
              value={date}
              label={<Helpers label={'Date'} />}
              placeholder='00/00/0000'
              // onFocus={() => setFocusedTitle(true)}
              rightIcon={<MaterialDesignIcons
                size={18}
                name='calendar'
                color={Colors.darkGrey} />}
            // errorMessage={dateError}
            />
            {openDatePicker && (
              <DatePicker
                modal
                mode='date'
                open={true}
                date={pickDate}
                onDateChange={(date) => {
                  setPickDate(date)
                }}
                confirmText='Confirm'
                buttonColor={'black'}
                dividerColor={'black'}
                cancelText='Cancel'
                onConfirm={() => {
                  let fullDate = '';
                  let month = '';
                  let date = '';
                  let year = '';
                  fullDate = pickDate.toLocaleDateString();
                  fullDate = fullDate.split('/');
                  month = fullDate[0];
                  date = fullDate[1];
                  year = fullDate[2];
                  setDate(year + '-' + month + '-' + date);
                  setDatePicker(false);
                  // setFocusedDate(false)
                  handleErrors('date', date);
                }}
                onCancel={() => {
                  setDatePicker(false);
                  // handleErrors('date', '');
                }} />
            )}
          </TouchableOpacity>

          <Input
            value={amount}
            onChangeText={(text) => {
              handleErrors('amount', text)
            }}
            keyboardType='numeric'
            inputMode='numeric'
            inputStyle={Styles.textAlign}
            containerStyle={amountFocused ? GlobalStyles.focusedInputContainer : GlobalStyles.isFocusedInputContainer}
            label={<Helpers label={'Amount'} />}
            placeholder='2500.00'
            errorMessage={amountError}

          />
          <View style={Styles.alignDateContainer}>
            <Input
              containerStyle={GlobalStyles.isFocusedInputContainer}
              inputStyle={Styles.textAlign}
              label={<Helpers label={'Profile'} />}
              placeholder='Select profile'
              caretHidden={true}
              editable={false}

              value={profile}
              rightIcon={
                <MaterialDesignIcons
                  size={18}
                  name={openProfile ? 'chevron-up' : 'chevron-down'}
                  color={Colors.darkGrey}
                  onPress={() => setOpenProfile((prev) => !prev)} />
              }
            //  errorMessage={profile}
            />
            {openProfile && fetchArray !== null && (
              <View style={[Styles.alignDateContainer, { paddingHorizontal: '2%' }]}>
                <ScrollView style={[GlobalStyles.subMain, { borderRadius: 10 }]} contentContainerStyle={{ paddingVertical: "2%", paddingHorizontal: '4%' }}>
                  {fetchArray.map((item, index) => (
                    <TouchableOpacity key={index} style={Styles.alginEachContent} onPress={() => {
                      setOpenProfile(false);
                      handleErrors('profile', item.name);
                      setProfileId(item && item.id)
                    }}>
                      <Text style={Styles.profileTxt}>{`${item && item.name} ${item && item.relation ? '(' + item.relation + ')' : ''}`}</Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            )}

          </View>

          <View style={Styles.alignImgContent}>
            <Text>{<Helpers label='Image' />}</Text>
            <TouchableOpacity style={Styles.inputContainer}
              onPress={() => Alert.alert('Want to upload Image',
                'OK then select one option',
                [
                  {
                    text: 'Select Gallery',
                    onPress: () => {
                      handleGallery()
                    }
                  },
                  {
                    text: 'Select Camera',
                    onPress: () => {
                      handleCamera();

                    }
                  }
                ]

              )}>
              {image === null && (
                <View style={Styles.alignContent}>
                  <MaterialDesignIcons
                    name='cloud-upload'
                    size={35}
                    color={Colors.darkGrey}
                  />
                </View>)}
              {image && (
                <View style={Styles.alignImage}>
                  <Image source={{ uri: image }}
                    resizeMode='cover'
                    style={Styles.alignImg} />
                </View>
              )}
            </TouchableOpacity>
            {/* {imageError && (
              <View style={Styles.alignOtp}>
                <Text style={Styles.otpError}>{imageError}</Text>
              </View>
            )} */}
          </View>
          <View style={Styles.alignBtnContent}>
            <TouchableOpacity
              disabled={btnDisable}
              style={[Styles.alignBtn, btnDisable ? { backgroundColor: Colors.disableColor } : { backgroundColor: Colors.blue }]}
              onPress={() => {
                handleSubmit();
              }}
            //  disabled={disableSave}
            >
              <Text style={[Styles.alignTxt, btnDisable ? { color: Colors.grey } : { color: Colors.white }]}>Save</Text>
            </TouchableOpacity>
          </View>

        </View>
        <View
          style={Styles.spacing} />
      </ScrollView>
      {modal && (
        <Modal
          visible={modal}
          transparent={true}
          animationType='slide'>
          <View style={Styles.alignModal}>
            <View style={Styles.addProfileCard}>
              <View style={Styles.modalContentAlign}>
                <View style={Styles.aligncrdContent1}>
                  <View style={Styles.profileHeading}>
                    <Text style={Styles.addProfileTxt}>Add Profile</Text>
                  </View>
                  <TouchableOpacity style={Styles.removeBtn}
                    onPress={() => { setModal(false) }}>
                    <MaterialDesignIcons
                      size={18}
                      name='close'
                      color={Colors.black}
                    />
                  </TouchableOpacity>
                </View>
                <View style={Styles.alignModalInput}>
                  <Input
                    value={name}
                    onChangeText={(text) => {
                      handleErrors('name', text);
                    }}
                    keyboardType='name-phone-pad'
                    inputMode='text'
                    inputStyle={Styles.textAlign}
                    containerStyle={nameFocused ? GlobalStyles.focusedInputContainer : GlobalStyles.isFocusedInputContainer}
                    label={<Helpers label={'Name'} />}
                    placeholder='John Doe'
                    errorMessage={nameError}
                  />
                  <Input
                    value={relation}
                    onChangeText={(text) => {
                      handleErrors('relation', text);
                    }}
                    keyboardType='name-phone-pad'
                    inputMode='text'
                    inputStyle={Styles.textAlign}
                    containerStyle={relationFocused ? GlobalStyles.focusedInputContainer : GlobalStyles.isFocusedInputContainer}
                    label={<Helpers label={'Relation'} />}
                    placeholder='Brother'
                    errorMessage={relationError}
                  />
                  <View style={Styles.alignModalBtn}>
                    <TouchableOpacity
                      disabled={modalDisable}
                      style={[Styles.alignBtn, modalDisable ? { backgroundColor: Colors.disableColor } : { backgroundColor: Colors.blue }]}
                      onPress={() => submitProfileRecord()} >
                      <Text style={[Styles.alignTxt, btnDisable ? { color: Colors.grey } : { color: Colors.white }]}>Save</Text>
                    </TouchableOpacity>
                  </View>


                </View>
              </View>

            </View>
          </View>
        </Modal>
      )}
      <View style={Styles.bottomTab}>
        <TabScreen />
      </View>
      <Loader value={loader} />
    </View>
  );
};

export default AddExpense;