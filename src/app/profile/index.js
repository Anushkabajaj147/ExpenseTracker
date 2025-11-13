import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, Modal, Alert, ToastAndroid } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons';
import Images from '../../assets/styles/images';
import Styles from './styles';
import { Input } from '@rneui/themed';
import Helpers from '../helper';
import GlobalStyles from '../../assets/styles/globalStyles';
import Colors from '../../assets/styles/colors';
import TabScreen from '../../navigation/tabs';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import Fonts from '../../assets/styles/fonts';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../redux/userSlice';
import ControllerScreen from './controller';
import Loader from '../helper/loader';
import { addArray } from '../../redux/expensesProfile';
import Constant from '../../api/constant';
import EncryptedStorage from 'react-native-encrypted-storage';
// import VerifyToken from '../helper/verifyToken';
// import UserLogout from '../helper/logout';
import GlobalController from '../../api/globalController';
const ProfileScreen = () => {
  const user_id = useSelector((state) => state.auth.user_id);
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const [openModal, setOpenModal] = useState(false);
  const [name, setName] = useState('');
  const [nameError, setNameError] = useState('');
  const [image, setImage] = useState('');
  const [imageError, setImageError] = useState('');
  const [nameFocused, setNameFocused] = useState(false);
  const [relation, setRelation] = useState('');
  const [relationError, setRelationError] = useState('');
  const [relationFocused, setRelationFocused] = useState('');
  const [profileDetail, setProfileDetail] = useState({});
  const [loader, setLoader] = useState(false);
  const [profileImg, setProfileImg] = useState(null);
  const [profileName, setProfileName] = useState(null);
  const [profileEmail, setProfileEmail] = useState(null);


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
      console.log('erroe in  token logout', err)
    }
  };


  const eachSectionExpense = {
    month: month,
    // array: null
  };

  const month = ['January', 'Februry', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  useFocusEffect(
    useCallback(() => {
      const AuthTokenHandle = async () => {

        let tokenCheck = await VerifyToken();
        console.log('token check have  or  not', tokenCheck);
        if (tokenCheck) {
          fetchUserDetail();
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
      }
      AuthTokenHandle();
    }, [])
  );


  useEffect(() => {
    fetchProfileRecord();
    let index = 0;
    let array = [];
    while (index < 12) {
      eachSectionExpense.month = month[index];
      array[array.length] = eachSectionExpense.month;
      index = index + 1;
      console.log('each section expense',)
      // setSectionExpense()
    }
    console.log('arrray in sectionExpense', array);
  }, []);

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
        handleErrors('image', null)
      }
      else if (response.assets && response.assets.length > 0) {
        handleErrors('image', response.assets[0].uri);
        handleImgUpload(image);
      }
      else if (response.errorCode) {
        console.log('Check Error Code', response.errorCode);
        handleErrors('image', null)
      }
      else {
        console.log('Check Error Code', response.errorMessage);
        handleErrors('image', null)
      }
    }
    catch (err) {
      console.log('error', err);
      handleErrors('image', null)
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
        handleImgUpload(image);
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

  const handleLogout = async () => {
    try {
      let response = await ControllerScreen.logout();
      console.log('response on logout btn press', response);
      setLoader(true);
      if (response && response.status === 200) {
        setLoader(false);
        ToastAndroid.showWithGravity(response.data.message, ToastAndroid.SHORT, ToastAndroid.CENTER);
        await EncryptedStorage.removeItem("authToken");
        navigation.reset({
          index: 0,
          routes: [{
            name: 'login-screen'
          }]
        })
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
  };



  // const fetchUserDetail = async (user_id, from) => {
  const fetchUserDetail = async (from) => {

    try {
      // setLoader(true);
      // let response = await ControllerScreen.fetchUserDetail(user_id);
      let response = await ControllerScreen.fetchUserDetail();

      console.log(' edit btn response', response);
      if (response && response.status === 200) {
        setLoader(false);
        let fetchResponse = response && response.data.data;
        console.log('fetch user record', fetchResponse);
        setProfileImg(fetchResponse.image);
        setProfileName(fetchResponse.name);
        setProfileEmail(fetchResponse.email);
        setRelation(fetchResponse.email)
        setName(fetchResponse.name)
        // if (from === 'editBtn') {
        //   setOpenModal(true);
        //   setRelation(fetchResponse.email)
        //   setName(fetchResponse.name)
        // }
        // else {
        // if (fetchResponse && fetchResponse !== null) {
        // setProfileDetail(fetchResponse);
        // console.log('fetchresponse of user', fetchResponse);
      }
      else {
        setLoader(false);
        setProfileDetail({});
        ToastAndroid.showWithGravity('Something Went Wrong', ToastAndroid.SHORT, ToastAndroid.CENTER);
        // }
      }
    }

    catch (err) {
      setLoader(false);
    }
    finally {
      setLoader(false);
    }
  };

  const handleErrors = (label, record) => {
    if (label === 'email') {
      setRelation(record);
      if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(record)) {
        setRelationError('Enter  Email as abc@gmail.com or abc123@gmail.com');
        setRelationFocused(true);
      }
      else if (record.length === 0) {
        setTitleError('Enter Email');
        setRelationFocused(true);
      }

      else {
        setRelationError('');
        setRelationFocused(false);
      }

    }
    else if (label === 'image') {
      setImage(record);
      if (!/^.*\.(jpg|jpeg|png)$/i.test(image)) {
        setImageError('Use .jpg or .jpeg Format ');
      }
      else if (!record && record === null) {
        setImageError('Select Image');
      }
      else {
        setImageError('');
      }
    }
    else {
      setName(record);
      if (record.length === 0 || record.length < 3) {
        setNameError('Enter Name');
        setNameFocused(true);
      }
      else {
        setNameError('');
        setNameFocused(false);
      }

    }
  };

  const record = {
    email: relation,
    name: name,
    image: null
  };


  // const handleSubmit = async (user_id, record) => {
  const handleSubmit = async () => {

    if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(relation) && name.length > 2) {
      try {
        console.log('update record',record);
        setLoader(true);
        // console.log('record login ', relation, name, image);
        let response = await ControllerScreen.updateUserDetail( record);
        // let response = await ControllerScreen.updateUserDetail(user_id, record);
        if (response && response.status === 200) {
          setLoader(true);
          ToastAndroid.showWithGravity(response.data.message, ToastAndroid.SHORT, ToastAndroid.CENTER);
          setName('');
          setRelation('');
          setImage(null);
          setOpenModal(false);
          // fetchUserDetail(user_id);
          fetchUserDetail();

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
  }


  const fetchProfileRecord = async () => {
    let eachProfile = {
      id: null,
      name: 'Me',
    };
    try {
      // setLoader(true);
      // let response = await ControllerScreen.fetchProfiles(user_id);
      let response = await ControllerScreen.fetchProfiles();

      console.log('profiles records', response)
      let array = [];
      if (response && response.status === 200) {
        setLoader(false);
        array[array.length] = eachProfile;
        response.data.map((item) => {
          array[array.length] = {
            id: item && item.prof_id,
            name: item && item.name,
            relation: item && item.relation
          }
        })
        dispatch(addArray(array));
        console.log('redux update ', array)
      }
      else {
        setLoader(false);
        ToastAndroid.showWithGravity('Something Went Wrong', ToastAndroid.SHORT, ToastAndroid.CENTER);
      }
    }
    catch (err) {
      setLoader(false);
    }
    finally {
      setLoader(false);
    }
  };





  const handleImgUpload = async (image) => {
    try {
      console.log('image passed', image);
      let response = await ControllerScreen.uploadImg(image);
      setLoader(true);
      if (response) {
        setLoader(false);
        let imagePath = response && response.data && response.data.data && response.data.data.image_path;
        setProfileImg(imagePath)
        console.log('response of image');
      }
      else {
        setLoader(false);
        ToastAndroid.showWithGravity('Something Went Wrong', ToastAndroid.SHORT, ToastAndroid.CENTER);
      }
    }
    catch (err) {
    ToastAndroid.showWithGravity('InValid Image Type', ToastAndroid.SHORT, ToastAndroid.CENTER);
    }
    finally {
      setLoader(false);
    }

  };


  const SelectUploadImg = () => {
    Alert.alert('Want to upload Image',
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

    )
  };
  return (
    <View style={GlobalStyles.mainView}>
      <View style={GlobalStyles.subContainer}>
        <ScrollView
          style={Styles.alignScrolView}>
          <View style={Styles.alignHeading}>
            <Text style={Styles.heading}>Profile</Text>
          </View>
          <View style={Styles.infoCard}>
            <TouchableOpacity style={Styles.editIcon}>
              <MaterialDesignIcons
                size={18}
                name='pencil'
                color={Colors.black}
                // onPress={() => fetchUserDetail(user_id, 'editBtn')}
                onPress={() =>
                  setOpenModal(true)
                  //  fetchUserDetail('editBtn')
                }

              />
            </TouchableOpacity>

            <TouchableOpacity style={Styles.imgCard}onPress={() => SelectUploadImg()}>
              <Image
                source={profileImg === null ? Images.userDemo : { uri: `${Constant.image}${profileImg}` }}
                resizeMode='cover'
                style={Styles.imgSize}
              />
              <TouchableOpacity style={Styles.profileUpdateIconAlign}>
                <MaterialDesignIcons
                  name='camera'
                  size={32}
                  color={Colors.extraGrey} />
              </TouchableOpacity>
            </TouchableOpacity>
            <View style={Styles.infoDetail}>
              {/* {profileDetail && profileDetail.name !== null && ( */}
              <View style={Styles.infoDetail1}>
                <View style={Styles.infoSubDetail}>
                  <Text style={[Styles.infoTxt, { fontFamily: Fonts.poppinsRegular }]} numberOfLines={1} ellipsizeMode='tail'>{profileName && profileDetail.name !== null && 'Name:'}</Text>
                </View>
                <View style={Styles.infoSubDetail2}>
                  <Text style={[Styles.infoTxt, { fontFamily: Fonts.poppinsSemiBold }]} numberOfLines={1} ellipsizeMode='tail'>{profileName && profileDetail.name !== null && profileName}</Text>
                </View>
              </View>
              {/* )} */}
              <View style={Styles.infoDetail1}>
                <View style={Styles.infoSubDetail}>
                  <Text style={[Styles.infoTxt, { fontFamily: Fonts.poppinsRegular, }]} numberOfLines={1} ellipsizeMode='tail'>Email:</Text>
                </View>
                <View style={[Styles.infoSubDetail2]}>
                  <Text style={[Styles.infoTxt, { fontFamily: Fonts.poppinsRegular, }]} numberOfLines={1} ellipsizeMode='tail'>{profileEmail && profileEmail !== null && profileEmail}</Text>
                </View>
              </View>

            </View>
          </View>
          <View style={Styles.infoCard2}>
            <TouchableOpacity style={Styles.infoSubCard} onPress={() => navigation.navigate('report-screen')}>
              <View style={Styles.infoSubCard1}>
                <MaterialDesignIcons
                  name='speedometer'
                  size={18}
                  color={Colors.blue} />
              </View>
              <View style={Styles.infoSubCard2}>
                <Text style={Styles.profileOtherInfo} numberOfLines={1} ellipsizeMode='tail'>Reports & Analytics</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity style={Styles.infoSubCard} onPress={() => navigation.navigate('profileList-screen')}>
              <View style={Styles.infoSubCard1}>
                <MaterialDesignIcons
                  name='account'
                  size={18}
                  color={Colors.blue} />
              </View>
              <View style={Styles.infoSubCard2}>
                <Text style={Styles.profileOtherInfo} numberOfLines={1} ellipsizeMode='tail'>Profile List</Text>
              </View>
            </TouchableOpacity>
            <View style={Styles.infoSubCard}>
              <View style={Styles.infoSubCard1}>
                <MaterialDesignIcons
                  name='headphones'
                  size={18}
                  color={Colors.blue} />
              </View>
              <View style={Styles.infoSubCard2}>
                <Text style={Styles.profileOtherInfo} numberOfLines={1} ellipsizeMode='tail'>Support @codeartisanlab.com</Text>
              </View>
            </View>
          </View>
          <View style={Styles.alignBtn}>
            <TouchableOpacity style={Styles.logoutBtn} onPress={() => handleLogout()}>
              <Text style={[Styles.logoutTxt, { color: Colors.red }]}>Logout</Text>
            </TouchableOpacity>
          </View>
          <View style={Styles.spacing} />
        </ScrollView>
        {openModal && (
          <Modal
            visible={openModal}
            transparent={true}
            animationType='slide'>
            <View style={Styles.alignModal}>
              <View style={Styles.addProfileCard}>
                <View style={Styles.aligncrdContent1}>
                  <View style={Styles.profileHeading}>
                    <Text style={Styles.addProfileTxt}>Profile</Text>
                  </View>
                  <TouchableOpacity style={Styles.removeBtn}
                    onPress={() => setOpenModal(false)}>
                    <MaterialDesignIcons
                      size={18}
                      name='close'
                      color={Colors.black}
                    />
                  </TouchableOpacity>
                </View>
                <Input
                  value={name}
                  onChangeText={(text) => {
                    handleErrors('name', text);
                  }}
                  inputStyle={Styles.textAlign}
                  inputMode='text'
                  keyboardType='name-phone-pad'
                  containerStyle={nameFocused ? GlobalStyles.focusedInputContainer : GlobalStyles.isFocusedInputContainer}
                  label={<Helpers label={'Name'} />}
                  placeholder='John Doe'
                  errorMessage={nameError}
                />
                <Input
                  value={relation}
                  onChangeText={(text) => {
                    handleErrors('email', text);
                  }}
                  // maxLength={13}
                  keyboardType='email-address'
                  inputMode='email'
                  inputStyle={Styles.textAlign}
                  placeholder='xyz@gmail.com'
                  containerStyle={relationFocused ? GlobalStyles.focusedInputContainer : GlobalStyles.isFocusedInputContainer}
                  label={<Helpers label={'Email'} />}
                  errorMessage={relationError}
                />
                <View style={Styles.modalBtn}>
                  <TouchableOpacity
                    style={[Styles.alignBtnModal, { backgroundColor: Colors.blue }]}
                    // onPress={() => handleSubmit(user_id, record)}>
                    onPress={() => handleSubmit()}>

                    <Text style={[Styles.logoutTxt, { color: Colors.white }]}>Update</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </Modal>
        )}
      </View>
      <View style={Styles.bottomTab}>
        <TabScreen />
      </View>
      <Loader value={loader} />
    </View>
  );
};




export default ProfileScreen;