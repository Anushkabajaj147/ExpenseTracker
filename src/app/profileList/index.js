import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, Alert, ToastAndroid, Modal } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import Images from '../../assets/styles/images';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import Styles from './styles';
import GlobalStyles from '../../assets/styles/globalStyles';
import Colors from '../../assets/styles/colors';
import TabScreen from '../../navigation/tabs';
import Helpers from '../helper';
import { Input } from '@rneui/themed';
import { useSelector } from 'react-redux';
import ControllerScreen from './controller';
import Constant from '../../api/constant';
import Loader from '../helper/loader';
// import VerifyToken from '../helper/verifyToken';
// import UserLogout from '../helper/logout';
import EncryptedStorage from 'react-native-encrypted-storage';
import GlobalController from '../../api/globalController';
const ProfileList = () => {
  let userId = useSelector((state) => state.auth.user_id);
  const navigation = useNavigation();
  const [modal, setModal] = useState(false);
  const [name, setName] = useState('');
  const [nameError, setNameError] = useState('');
  const [nameFocused, setNameFocused] = useState(false);
  const [relation, setRelation] = useState('');
  const [relationError, setRelationError] = useState('');
  const [relationFocused, setRelationFocused] = useState(false);
  const [data, setData] = useState([]);
  const [updateId, setUpdateId] = useState(null);
  const [profileList, setProfileList] = useState({});
  const [loader, setLoader] = useState(false);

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
      return false;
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
      return false
    }
  };

  const handleErrors = (label, record) => {
    if (label === 'name') {
      setName(record);
      if (record.length === 0 || record.length < 2) {
        setNameFocused(true);
        setNameError('Enter Name');
      }
      else {
        setNameFocused(false);
        setNameError('');
      }

    }
    else {
      setRelation(record);
      if (record.length === 0 || record.length < 2) {
        setRelationFocused(true);
        setRelationError('Enter Name');
      }
      else {
        setRelationFocused(false);
        setRelationError('');
      }

    }
  };

  useFocusEffect(
    useCallback(() => {
      const AuthTokenHandle = async () => {
        let tokenCheck = await VerifyToken();
        console.log('token check have  or  not', tokenCheck);
        if (tokenCheck) {
          fetchProfileRecord();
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


  const fetchProfile = async (id) => {
    try {
      setLoader(true);
      let response = await ControllerScreen.fetchProfile(id);
      console.log('each profile record fetch', response);
      if (response && response.status === 200) {
        setLoader(false);
        console.log('res', response.data);
        let nameFetch = response.data.name;
        let relationFetch = response.data.relation;
        setProfileList(response && response.data);
        handleErrors('name', nameFetch);
        handleErrors('relation', relationFetch);
        setTimeout(() => {
          setModal(true);
        }, 0);
      }
      else {
        setLoader(false);
        console.log('each profile record in tryfetch', response);
        ToastAndroid.showWithGravity('Something Went Wrong', ToastAndroid.SHORT, ToastAndroid.CENTER);
      }

    }
    catch (err) {
      console.log('each profile record fetch in catch', err);
      setLoader(false);
    }
    finally {
      setLoader(false);
    }

  };

  const fetchProfileRecord = async () => {
    try {
      setLoader(true);
      let response = await ControllerScreen.fetchProfiles();
      if (response && response.status === 200) {
        setLoader(false);
        console.log('profiles records', response.data.data);
        setData(response.data.data);
      }
      else {
        setLoader(false);
        ToastAndroid.showWithGravity('Something Went Wrong', ToastAndroid.SHORT, ToastAndroid.CENTER);
        setData([]);
      }
    }
    catch (err) {
      setLoader(false);
      console.log('err in profile list', err);
    }
    finally {
      setLoader(false);
    }
  };


  const handleUpdateProfile = async (id) => {

    try {
      setLoader(true);
      const record = {
        name: name,
        relation: relation
      };

      let response = await ControllerScreen.updateProfile(id, record);
      if (response && response.status === 200) {
        setLoader(false);
        ToastAndroid.showWithGravity(response.data.message, ToastAndroid.SHORT, ToastAndroid.CENTER);
        setModal(false);
        setName('');
        setRelation('');
        navigation.reset({
          index: 0,
          routes: [{
            name: 'profile-screen'
          }]
        })
        fetchProfileRecord();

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

  const handleDelete = async (id) => {
    try {
      setLoader(true);
      let response = await ControllerScreen.deleteProfile(id);
      console.log('res in delete', response);
      if (response && response.status === 200) {
        setLoader(false);
        ToastAndroid.showWithGravity(response.data.message, ToastAndroid.SHORT, ToastAndroid.CENTER);
        navigation.reset({
          index: 0,
          routes: [{
            name: 'profile-screen'
          }]
        })
      }
      else {
        console.log('res in delete', response);
        setLoader(false);
        ToastAndroid.showWithGravity('Something Went Wrong', ToastAndroid.SHORT, ToastAndroid.CENTER);
      }
    }
    catch (err) {
      setLoader(false);
         ToastAndroid.showWithGravity('Profile not  found', ToastAndroid.SHORT, ToastAndroid.CENTER);
      console.log('res in delete', err);
    }
    finally {
      setLoader(false);
    }
  };
 
  return (
    <View style={GlobalStyles.mainView}>
      <View style={Styles.alignHeading}>
        <Text style={Styles.heading}>Profile List</Text>
      </View>

      {data.length !== 0 && (
        <FlatList
          data={data}
          numColumns={2}
          columnWrapperStyle={Styles.profileColumnWrapper}
          contentContainerStyle={Styles.profileContentContainer}
          renderItem={({ item }) => {
            return (
              <View style={Styles.eachCard}>
                <View style={Styles.cardOne}>
                  {item && item.image ?
                    <Image
                      source={{ uri: `${Constant.image}${item.image}` }}
                      resizeMode='cover'
                      style={Styles.imgContainer} /> :

                    <Image
                      source={Images.userDemo}
                      resizeMode='cover'
                      style={Styles.imgContainer} />
                  }
                  <View style={[Styles.txtContainer, { justifyContent: 'flex-end' }]}>
                    <Text style={[Styles.text]} numberOfLines={1} ellipsizeMode='tail'>
                      {item && item.name}
                    </Text>
                  </View>
                  <View style={[Styles.txtContainer, { justifyContent: 'flex-start' }]}>
                    <Text style={[Styles.text2]} numberOfLines={1} ellipsizeMode='tail'>
                      {item && item.relation}
                    </Text>
                  </View>

                  <TouchableOpacity style={Styles.expenseBtn} onPress={() => navigation.reset({
                    index: 0,
                    routes: [{
                      name: 'expanse-screen',
                      params: {
                        'from': 'profileList',
                        'profileId': item && item.prof_id
                      }
                    }]
                  })}>
                    <Text style={Styles.subText} numberOfLines={1} ellipsizeMode='tail'>Expense</Text>
                  </TouchableOpacity>
                </View>
                <View style={Styles.cardTwo}>
                  <TouchableOpacity style={[Styles.iconContainer, { justifyContent: 'center' }]}
                    onPress={() => Alert.alert("Want to Delete This Profile",
                      "Press Button",
                      [
                        {
                          text: 'Delete',
                          onPress: () => {
                            handleDelete(item && item.prof_id);
                          }
                        },
                        {
                          text: 'Cancel',
                        }
                      ]
                    )}>
                    <MaterialDesignIcons
                      name='delete'
                      size={18}
                      color={Colors.red}
                    />
                  </TouchableOpacity>

                  <TouchableOpacity style={[Styles.iconContainer, { justifyContent: 'flex-start' }]} onPress={() => {
                    fetchProfile(item && item.prof_id);
                    setUpdateId(item && item.prof_id);
                  }}>
                    <MaterialDesignIcons
                      name='pencil'
                      size={18}
                      color={Colors.red}
                    />
                  </TouchableOpacity>

                </View>
              </View>
            )
          }}
        />
      )}
      {data.length === 0 && (
        <View style={Styles.alginEmptyScreen}>
          <View style={Styles.alignBtnContainer}>
            <TouchableOpacity style={Styles.addBtn} onPress={() => navigation.reset({
              index: 0,
              routes: [{
                name: 'addExpense-screen',
                params: {
                  from: 'profileList',
                  modalValue: true
                },
              }]
            })}>
              <MaterialDesignIcons
                size={15}
                name='plus'
                color={Colors.blue}
              />
              <Text style={Styles.addingBtnTxt} numberOfLines={1} ellipsizeMode='tail'>Add Profile</Text>
            </TouchableOpacity>
          </View>
          <View style={Styles.subMainView}>
            <Image
              source={Images.emptyArray}
              resizeMode='cover'
              style={Styles.alignImage}
            />
            <Text style={Styles.alignEmptyList}>Oops! Data not found</Text>
          </View>
        </View>

      )}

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
                    <Text style={Styles.addProfileTxt}>Update Profile</Text>
                  </View>
                  <TouchableOpacity style={Styles.removeBtn}
                    onPress={() => {
                      setModal(false);
                    }}>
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
                      handleErrors('name', text)
                    }}
                    inputMode='text'
                    defaultValue={'Mohan'}
                    keyboardType='name-phone-pad'
                    inputStyle={Styles.textAlign}
                    containerStyle={nameFocused ? GlobalStyles.focusedInputContainer : GlobalStyles.isFocusedInputContainer}
                    label={<Helpers label={'Name'} />}
                    placeholder={'John Doe'}
                    errorMessage={nameError}
                  />
                  <Input
                    value={relation}
                    onChangeText={(text) => {
                      handleErrors('relation', text)
                    }}
                    inputMode='text'
                    keyboardType='name-phone-pad'
                    inputStyle={Styles.textAlign}
                    containerStyle={relationFocused ? GlobalStyles.focusedInputContainer : GlobalStyles.isFocusedInputContainer}
                    label={<Helpers label={'Relation'} />}
                    placeholder={'Brother'}
                    errorMessage={relationError}
                  />
                  <View style={Styles.alignModalBtn}>
                    <TouchableOpacity style={[Styles.alignBtn]} onPress={() => handleUpdateProfile(updateId)}>
                      <Text style={[Styles.alignTxt]}>Update</Text>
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

export default ProfileList;