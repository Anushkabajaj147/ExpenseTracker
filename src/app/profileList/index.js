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
      fetchProfileRecord();
    }, [])
  );

  const fetchProfile = async (id) => {
    try {
      setLoader(true);
      let response = await ControllerScreen.fetchProfile(id);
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

    }
    catch (err) {
      setLoader(false);
      console.log('err in fetching profile i profile list', err);
    }

  };

  const fetchProfileRecord = async () => {
    try {
      setLoader(true);
      let response = await ControllerScreen.fetchProfiles(userId);
      if (response && response.status === 200) {
        setLoader(false);
        console.log('profiles records', response.data);
        setData(response.data);
      }
      else {
        setLoader(false);
        setData([]);
      }
    }
    catch (err) {
      setLoader(false);
      console.log('err in add expense,fetch profiles', err);
    }
  };


  // const handleSubmit = async () => {
  //   if (title.length === 10 && otp.length === 4) {
  //     try {
  //       console.log('record login ',title,otp,record);
  //       let response = await ControllerScreen.login(record);
  //        console.log('RESPONSE REGISTER',response);
  //       // console.log('record login ',response.data,response.status,response);
  //       if (response && response.status === 200) {
  //         let user_id=response && response.data && response.data.data.user_id;
  //         dispatch(login({user_id:user_id}))
  //         setOtpNotMatched(false);
  //         //loader set
  //         //check data  in json format or  not  
  //         setUserNotExist(false);
  //         ToastAndroid.showWithGravity(response.data.message, ToastAndroid.SHORT, ToastAndroid.CENTER);
  //         setOtp('');
  //         setTitle('');
  //         navigation.navigate('thankyou-screen');
  //       }
  //       else if (response && response.status === 401) {
  //         setOtpNotMatched(true);
  //         setOtpError(false);
  //       }
  //       else {
  //         setOtpNotMatched(false);
  //         setUserNotExist(true)
  //       }

  //     }
  //     catch (err) {
  //       console.log('error occur', err);
  //     }
  //   }
  // };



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
    }
    catch (err) {
      setLoader(false);
      console.log('err in profile list updateprofile', err);
    }
  };

  const handleDelete = async (id) => {
    try {
      setLoader(true);
      let response = await ControllerScreen.deleteProfile(id)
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
    }
    catch (err) {
      setLoader(false);
      console.log('err in delete profile', err);
    }
  };
  // const data = [
  //   {
  //     id: 1,
  //     relation: "Brother",
  //     name: 'John Deo'
  //   },
  //   {
  //     id: 2,
  //     relation: "Sister",
  //     name: 'Esa Bell'
  //   },
  //   {
  //     id: 3,
  //     relation: "Father",
  //     name: 'Charlie'
  //   },
  //   {
  //     id: 4,
  //     relation: "Mother",
  //     name: 'Ela'
  //   },
  //   {
  //     id: 5,
  //     relation: "Friend",
  //     name: 'Ela Esia'
  //   },
  //   {
  //     id: 6,
  //     relation: "Friend",
  //     name: 'Ela Charles Johnhh'
  //   },

  // ];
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
            <TouchableOpacity style={Styles.addBtn} onPress={() =>navigation.reset({
              index:0,
              routes:[{
                name:'addExpense-screen',
                params:{
                  from:'profileList',
                  modalValue:true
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