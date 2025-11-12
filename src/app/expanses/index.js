import { View, Text, TextInput, TouchableOpacity, Image, Modal, FlatList, SectionList, ActivityIndicator, ToastAndroid } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import GlobalStyles from '../../assets/styles/globalStyles';
import Styles from './styles';
import TabScreen from '../../navigation/tabs';
import { ScrollView } from 'react-native-gesture-handler';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';
import Colors from '../../assets/styles/colors';
import Images from './../../assets/styles/images';
import { Input } from '@rneui/themed';
import Fonts from '../../assets/styles/fonts';
import { useFocusEffect } from '@react-navigation/native';
import ControllerScreen from './controller'
import { useDispatch, useSelector } from 'react-redux';
import Constant from '../../api/constant';
import Loader from '../helper/loader';
import { color } from '@rneui/base';
const ExpanseScreen = ({ route }) => {
  const { from, profileId } = route.params ? route.params : '';
  let userId = useSelector((state) => state.auth.user_id);
  let array = useSelector((state) => state.expenseSlice.profile);
  const dispatch = useDispatch();
  const [openModal, setOpenModal] = useState(false);
  const [activeDateCheckBox, setActiveDateCheckBox] = useState(0);
  const [activeRelationCheckBox, setActiveRelationCheckBox] = useState(0);
  const [data, setData] = useState([]);
  const [searchLabel, setSearchLabel] = useState(null);
  const [labelActive, setLabelActive] = useState(false);
  const [filterRelation, setFilterRelation] = useState([]);
  const labelInfo = {
    year: null,
    month: null,
    price: null
  };
  const [activeLabelInfo, setActiveLabelInfo] = useState(null);
  const [loader, setLoader] = useState(false);
  const [btnDisable, setBtnDisable] = useState(true);
  const [showSectionList, setShowSectionList] = useState(false);
  const [visibilty, setVisibilty] = useState(true);
  const [selectDate, setSelectDate] = useState('');
  const [visibleCount, setVisibleCount] = useState(5);
  const [loading, setLoading] = useState(false);
  const [dateTxt, setDateTxt] = useState('');


  const staticArray = [
    // {
    // title:'January',
    // data:[
    { user_id: '1', date: '2025-10-29', amount: '1250', profile: '10', image: null, title: 'booking' },
    { user_id: '1', date: '2025-11-2', amount: '1050', profile: '10', image: null, title: 'booking' },
    { user_id: '1', date: '2024-5-15', amount: '150', profile: '10', image: null, title: 'booking' },
    { user_id: '1', date: '2025-12-10', amount: '1250', profile: '10', image: null, title: 'booking' },
    { user_id: '1', date: '2026-7-12', amount: '250', profile: '10', image: null, title: 'booking' },
    { user_id: '1', date: '2024-5-15', amount: '150', profile: '10', image: null, title: 'booking' },
    { user_id: '1', date: '2025-12-10', amount: '1250', profile: '10', image: null, title: 'booking' },
    { user_id: '1', date: '2026-7-12', amount: '250', profile: '10', image: null, title: 'booking' },
    { user_id: '1', date: '2027-3-10', amount: '2250', profile: '10', image: null, title: 'booking' },
    { user_id: '1', date: '2025-12-10', amount: '1250', profile: '10', image: null, title: 'booking' },
    { user_id: '1', date: '2026-7-12', amount: '250', profile: '10', image: null, title: 'booking' },
    { user_id: '1', date: '2027-3-10', amount: '2250', profile: '10', image: null, title: 'booking' },
    //   ]
    // },
    // {
    //   title:'January',
    //   data:[
    { user_id: '1', date: '2011-10-29', amount: '1050', profile: '10', image: null, title: 'booking' },
    { user_id: '1', date: '2011-11-2', amount: '1250', profile: '10', image: null, title: 'booking' },
    //   ]
    // },
  ];

  useEffect(() => {
    console.log('redux id', userId, 'from && id', from, profileId, 'array', array);
    let anotherArray = [];
    array.forEach(item => {
      const exists = anotherArray.some(obj => obj.relation === item.relation);

      if (!exists) {
        anotherArray.push({ id: item.id !== null ? item.id : null, relation: item.relation ? item.relation : "Me" });
      }
    });
    console.log('another array', anotherArray);
    setFilterRelation(anotherArray);
  }, []);

  useEffect(() => {
    if (activeDateCheckBox !== 0 || activeRelationCheckBox !== 0) {
      setBtnDisable(false);
    }
  }, [activeDateCheckBox, activeRelationCheckBox]);

  const dateArray = [
    {
      id: 1,
      text: 'Today'
    },
    {
      id: 2,
      text: 'This Month'
    },
    {
      id: 3,
      text: 'Last 30 Days'
    },
    {
      id: 4,
      text: 'Last 60 Days'
    }
  ];
  const RelationArray = [
    {
      id: 1,
      text: 'Mom'
    },
    {
      id: 2,
      text: 'Dad'
    },
    {
      id: 3,
      text: 'Brother'
    },
    {
      id: 4,
      text: 'Sister'
    },
    {
      id: 5,
      text: 'Friend'
    },
    {
      id: 6,
      text: 'Other'
    }
  ];

  useFocusEffect(
    useCallback(() => {
      if (from === 'profileList') {
        // fetchEachUser(userId, profileId);
        fetchEachUser(profileId);
      }
      else {
        // fetchExpensesList(userId);
        fetchExpensesList();

      }
    }, [])
  );


  const MonthName = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const handleReversingList = (array) => {
    if (array.length !== 0) {
      array.forEach((item) => {
        item.data.reverse();
      })
      array = array.reverse();
      array[0].visible = true
      setData(array);
      // handlePagination(array);
    }
  };


  const handleEachSection = (data) => {
    console.log('data receive in array of eah section', data)
    let array = [];
    let findArray;
    if (data.length !== 0) {
      data.map((item) => {
        const [year, Month, date] = item.date.split('-')
        console.log('year', year, 'date', Month);
        let monthNaming = MonthName[Month - 1];
        console.log('monthName', monthNaming);
        item.date = `${date}/${Month}/${year}`;

        findArray = array.find((record) =>
          record.title === monthNaming && record.year === year
        );
        if (!findArray || findArray === undefined) {
          let obj = {
            section_id: array.length + 1,
            title: monthNaming,
            data: [],
            price: null,
            year: year,
            visible: false
          };
          array.push(obj);
          findArray = obj
        }
        findArray.data.push(item);
        findArray.price += Number(item.amount);
      })
      console.log('expense listing array', array);
      handleReversingList(array)
    }

  };


  // const fetchExpensesList = async (userId) => {
  const fetchExpensesList = async () => {

    try {
      // let response = await ControllerScreen.fetchExpenses(userId);
      let response = await ControllerScreen.fetchExpenses();

      setLoader(true);
      if (response && response.status === 200) {
        setLoader(false);
        // console.log('fetch expense list',response);
        // handleEachSection(response.data)
        handleEachSection(response.data);
      }
    }
    catch (err) {
      setLoader(false);
      console.log('err in expense screen fetch expenses', err);
    }
  };


  // const handlePagination = (array, from) => {
  //   setLoading(true);
  //   array = array.map((list) => {
  //     let listData = list.data;
  //     listData = listData.slice(0, visibleCount)
  //     return { ...list, data: listData };
  //   });

  // if (from === 'sectionList') {
  //   setTimeout(() => {
  //     setData(array);
  //     setLoading(false);
  //   }, 400);
  // }
  //    setLoading(false);
  //     setData(array)

  // };

  // useFocusEffect(
  //   useCallback(() => {
  //     handlePagination(data, from);
  //   }, [handleReversingList, visibilty])
  // );

  // const fetchSearchRecord = async (userId, record) => {
  const fetchSearchRecord = async (record) => {

    try {
      setSearchLabel(record);
      if (!record || record.trim().length === 0) {
        setLabelActive(false);
        // fetchExpensesList(userId);
        fetchExpensesList(userId);

        return;
      }
      // let response = await ControllerScreen.fetchSearchRecord(userId, record);
      let response = await ControllerScreen.fetchSearchRecord(record);

      if (response && response.status === 200) {
        let data = response.data.data;
        handleEachSection(data);        // console.log('searches expesnes', data);

        // let date = data[0].date;
        // let price = data[0].amount;
        // const [year, month] = date.split('-');
        // const monthname = MonthName[month - 1];
        // labelInfo.price = price;
        // labelInfo.month = monthname;
        // labelInfo.year = year;
        // setActiveLabelInfo(labelInfo);
        setLabelActive(true);
        // setData(data);

      }
    }
    catch (err) {
      if (err.status === 404 && record.trim().length !== 0) {
        setLabelActive(false);
        // setData([]);
      }
    }
  };


  const handleProfileId = (profile) => {
    let matches = null;
    array.map((item) => {
      const id = String(item.id);
      if (!matches && id === profile) {
        matches = `${item.relation ? item.relation : ''}${item.name === 'Me' ? item.name : '(' + item.name + ')'}`
      }
    })
    return matches;
  };

  // const fetchEachUser = async (userId, profileId) => {
  const fetchEachUser = async (profileId) => {

    try {
      setLoader(true);
      let response = await ControllerScreen.fetchEachUser(profileId);

      if (response && response.status === 200) {
        setLoader(false);
        let data = [];
        data = response.data.data;
        handleEachSection(data);
        console.log('profile id  relted expenses', data);
      }
    }
    catch (err) {
      setLoader(false);
      if (err && err.status === 404) {
        setData([]);

      }
    }
  };


  const handleDate = (record) => {
    dateArray.map((item, index) => {
      if (item.id === record.id) {
        setActiveDateCheckBox(item.id);
        setSelectDate(item.text);  //check it  pass actual date
      }
    })
  };
  const handleRelation = (record) => {
    filterRelation.map((item, index) => {
      if (item.id === record.id) {
        setActiveRelationCheckBox(item.id);
      }
    })
  };


  const manipulateSectionList = (title) => {
    const updatedArray = data.map((record, index) =>
      record.title === title ?
        { ...record, visible: true } :
        { ...record, visible: false }
    );
    setData(updatedArray)
  };


  const expenseFilter = async (activeRelationCheckBox, selectDate) => {
    try {
      let response;
      if (activeRelationCheckBox === null) {
        setActiveRelationCheckBox('Me');
      }
      if (activeRelationCheckBox && activeDateCheckBox === 0) {
        response = await ControllerScreen.expenseFilter(activeRelationCheckBox);
        console.log('response', response);
      }
      else if (activeRelationCheckBox === 0 && activeDateCheckBox !== 0) {
        response = await ControllerScreen.expenseFilter(activeRelationCheckBox, selectDate);
        console.log('response', response);
      }
      else if (activeRelationCheckBox !== 0 && activeDateCheckBox !== 0) {
        response = await ControllerScreen.expenseFilter(activeRelationCheckBox, selectDate);
        console.log('response', response);
      }
      setLoader(true);
      if (response && response.status === 200) {
        setLoader(false);
        setOpenModal(false);
        let data = response.data.data;
        if (data && data.length === 0) {
          setData([]);
          ToastAndroid.showWithGravity(response.data.message, ToastAndroid.SHORT, ToastAndroid.CENTER);
        }
        else {
          handleEachSection(data);
          ToastAndroid.showWithGravity(response.data.message, ToastAndroid.SHORT, ToastAndroid.CENTER);
        }
      }

    }
    catch (err) {
      setLoader(false);
      console.log('err in expense filter', err);
    }
  };




  return (
    <View style={GlobalStyles.mainView}>
      <ScrollView
        nestedScrollEnabled={true}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={Styles.alignScrollView}
        style={Styles.color}>
        {data.length !== 0 && (
          <View style={GlobalStyles.mainView}>
            <View style={Styles.headingContainer}>
              <Text style={Styles.heading}>Expense</Text>
            </View>
            <View style={Styles.alignCard}>
              <View style={Styles.alignSubMain}>
                <View style={Styles.searchInput}>
                  <Input
                    containerStyle={Styles.inputContainer}
                    inputContainerStyle={Styles.inputInlineContainer}
                    inputStyle={Styles.textAlign}
                    inputMode='text'
                    value={searchLabel}
                    onChangeText={(text) => {
                      // fetchSearchRecord(userId, text);
                      fetchSearchRecord(text);

                    }}
                    keyboardType='name-phone-pad'
                    placeholder='Search title,amount..'
                    rightIcon={<MaterialDesignIcons
                      name={'magnify'}
                      size={20}
                      color={Colors.black}
                    />} />
                </View>
                <TouchableOpacity style={Styles.filterContainer} onPress={() => setOpenModal(true)} activeOpacity={0.7}>
                  <Text style={[Styles.alignFilterTxt]} numberOfLines={1} ellipsizeMode='tail'>Filter</Text>
                  <MaterialDesignIcons
                    name={openModal ? 'chevron-up' : 'chevron-down'}
                    size={20}
                    color={Colors.white}
                  />
                </TouchableOpacity>
              </View>
              <SectionList
                sections={data}
                invertStickyHeaders={true}
                keyExtractor={(item, index) => index.toString()}
                nestedScrollEnabled={true}
                // renderSectionFooter={({ section: { visible } }) =>
                //   visible && (
                //     <View style={Styles.alignFooterContainer}>
                //       {/* <ActivityIndicator
                //         color={Colors.blue}
                //         animating={true}
                //         size={25}
                //       /> */}
                //       <TouchableOpacity style={[Styles.alignBtn,Styles.alignBtnStyling]}>
                //         <Text style={[Styles.alignTxt,{color:Colors.blue}]}
                //           numberOfLines={1}
                //           ellipsizeMode='tail'>Render More Data</Text>
                //       </TouchableOpacity>
                //     </View>
                //   )}
                // onEndReached={() => {
                //   fetchExpensesList()
                //   handlePagination(data, 'sectionList');
                //   let count = visibleCount + 2;
                //   console.log('on end of expense list', data, count);
                //   setVisibleCount(count);
                // }}
                // onEndReachedThreshold={0.5}
                renderSectionHeader={({ section: { title, year, price } }) => {
                  return (
                    <TouchableOpacity style={Styles.aligneachSection} onPress={() => {
                      manipulateSectionList(title)
                    }}>
                      <View style={Styles.searchItems}>
                        <View style={[Styles.searchItemContent]}>
                          <View style={[Styles.alignSearchCard1, { justifyContent: 'flex-end' }]}>
                            <Text style={[Styles.alignFilterTxt3, { textAlign: 'left' }]} numberOfLines={1} ellipsizeMode='tail'>{year}</Text>
                          </View>
                          <View style={[Styles.alignSearchCard1, { justifyContent: 'flex-start', bottom: 4 }]}>
                            <Text style={[Styles.alignFilterTxt1]} numberOfLines={1} ellipsizeMode='tail'>{title}</Text>
                          </View>
                        </View>
                        <View style={[Styles.searchItemContent]}>
                          <Text style={Styles.alignFilterTxt2} numberOfLines={1} ellipsizeMode='tail'>{price}</Text>
                        </View>
                      </View>
                    </TouchableOpacity>
                  )
                }}
                contentContainerStyle={Styles.listngContent}

                style={Styles.listingContainer}
                renderItem={({ item, section: { visible } }) => {
                  let matched = handleProfileId(item && item.profile);
                  return (
                    visible === true && (<View style={Styles.listingItem}>
                      <View style={[Styles.itemCard]}>
                        <View style={[Styles.alginListedInfo, { flex: 0.3 }]}>
                          <Image
                            source={
                              item && item.image !== null ? { uri: `${Constant.image}${item.image}` } : Images.expense
                            }
                            resizeMode='cover'
                            style={Styles.imageSize}
                          />
                        </View>
                        <View style={[Styles.alginListedInfo, { flex: 0.6 }]}>
                          <Text style={[Styles.alignCardTxt, { fontSize: 15, fontFamily: Fonts.poppinsMedium }]} numberOfLines={1} ellipsizeMode='tail'>
                            {item && item.title}
                          </Text>
                          <Text style={[Styles.alignCardTxt, { fontSize: 13, fontFamily: Fonts.poppinsRegular }]} numberOfLines={1} ellipsizeMode='tail'>
                            {item && item.date}
                          </Text>
                        </View>
                      </View>
                      <View style={[Styles.itemCard2]}>
                        {matched !== null && (<View style={Styles.cardCategoryContainer}>
                          <Text style={[Styles.alignCardTxt, { fontSize: 10, fontFamily: Fonts.poppinsRegular }]} numberOfLines={1} ellipsizeMode='tail'>
                            {matched}
                          </Text>
                        </View>)}
                        <View style={Styles.alignExpense}>
                          <Text style={[Styles.alignCardTxt, { fontSize: 15, fontFamily: Fonts.poppinsMedium }]} numberOfLines={1} ellipsizeMode='tail'>
                            {item && item.amount}
                          </Text>
                        </View>
                      </View>
                    </View>)
                  )
                }}
              />
              <View style={Styles.spacing} />
            </View>
          </View>
        )}
        {
          data.length === 0 && (
            <View style={Styles.mainView}>
              <View style={Styles.headingContainer}>
                <Text style={Styles.heading}>Expense</Text>
              </View>
              <View style={Styles.alignSubMain}>
                <View style={Styles.searchInput}>
                  <Input
                    containerStyle={Styles.inputContainer}
                    inputContainerStyle={Styles.inputInlineContainer}
                    inputStyle={Styles.textAlign}
                    inputMode='text'
                    value={searchLabel}
                    onChangeText={(text) => {
                      setSearchLabel(text);
                      // fetchSearchRecord(userId, text);
                      fetchSearchRecord(text);

                    }}
                    keyboardType='name-phone-pad'
                    placeholder='Search date,title,amount'
                    rightIcon={<MaterialDesignIcons
                      name={'magnify'}
                      size={20}
                      color={Colors.black}
                    />} />
                </View>
                <TouchableOpacity style={Styles.filterContainer} onPress={() => setOpenModal(true)} activeOpacity={0.7}>
                  <Text style={[Styles.alignFilterTxt]} numberOfLines={1} ellipsizeMode='tail'>Filter</Text>
                  <MaterialDesignIcons
                    name={openModal ? 'chevron-up' : 'chevron-down'}
                    size={20}
                    color={Colors.white}
                  />
                </TouchableOpacity>
              </View>
              {/* <View style={GlobalStyles.subMainView}> */}
              <View style={{ width: '100%', alignItems: 'center', paddingVertical: '50%' }}>
                <Image
                  source={Images.emptyArray}
                  resizeMode='cover'
                  style={Styles.alignImage}
                />
                <Text style={Styles.alignEmptyList}>Oops! Data not found</Text>
              </View>
              {/* </View> */}
            </View>
          )}
      </ScrollView >
      {openModal && (
        <Modal
          animationType='slide'
          transparent={true}
          visible={openModal}
        >
          <View style={[Styles.modalMain, { padding: '15%' }]}>
            <View style={GlobalStyles.subMainView}>
              <View style={Styles.modalCard}>
                <View style={Styles.aligncrdContent1}>
                  <View style={Styles.profileHeading}>
                    <Text style={[Styles.addProfileTxt, { fontFamily: Fonts.poppinsSemiBold, textAlign: 'left', }]}>Interval</Text>
                  </View>
                  <TouchableOpacity style={Styles.removeBtn}
                    onPress={() => setOpenModal(false)}>
                    <MaterialDesignIcons
                      size={16}
                      name='close'
                      color={Colors.black}
                    />
                  </TouchableOpacity>
                </View>
                <View style={Styles.modaldates}>
                  <FlatList
                    data={dateArray}
                    keyExtractor={(item) => item.id.toString()}
                    contentContainerStyle={Styles.modalContainerStyle}
                    style={Styles.modaldates}
                    renderItem={({ item }) => {
                      return (
                        <View style={Styles.eachDate}>
                          <View style={[Styles.eachDateSections, { alignItems: 'flex-start' }]}>
                            <Text style={[Styles.addProfileTxt, { fontFamily: Fonts.poppinsRegular, textAlign: 'left' }]}>{item && item.text}</Text>
                          </View>
                          <View style={[Styles.eachDateSections2, { alignItems: 'flex-end' }]}>
                            <TouchableOpacity style={[Styles.bouncyCheckBox, { borderWidth: activeDateCheckBox === item.id ? 0 : 1, backgroundColor: activeDateCheckBox === item.id ? Colors.blue : Colors.white }]} onPress={() => {
                              console.log('date id when press are', item.id);
                              handleDate(item)
                            }} />
                          </View>
                        </View>
                      );
                    }} />
                </View>

                <View style={Styles.line} />


                <View style={Styles.alignRelationModal}>
                  <Text style={[Styles.addProfileTxt, { fontFamily: Fonts.poppinsSemiBold, textAlign: 'left' }]}>Relation</Text>
                </View>
                <View style={Styles.modaldates}>
                  <FlatList
                    data={filterRelation}
                    keyExtractor={(item, index) => index.toString()}
                    contentContainerStyle={Styles.modalContainerStyle}
                    style={Styles.modaldates}
                    renderItem={({ item }) => {
                      return (
                        <View style={Styles.eachDate}>
                          <View style={[Styles.eachDateSections, { alignItems: 'flex-start' }]}>
                            <Text style={[Styles.addProfileTxt, { fontFamily: Fonts.poppinsRegular, textAlign: 'left' }]}>{item.relation}</Text>
                          </View>
                          <View style={[Styles.eachDateSections2, { alignItems: 'flex-end' }]}>
                            <TouchableOpacity style={[Styles.bouncyCheckBox, { borderWidth: activeRelationCheckBox === item.id ? 0 : 1, backgroundColor: activeRelationCheckBox === item.id ? Colors.blue : Colors.white }]} onPress={() => {
                              console.log(' fikter relation', item.id);
                              handleRelation(item)

                            }} />
                          </View>
                        </View>
                      );
                    }} />

                </View>
                <View style={Styles.alignButtonModal}>
                  {/* <TouchableOpacity disabled={btnDisable} onPress={() => expenseFilter(userId, activeRelationCheckBox)} */}
                  <TouchableOpacity disabled={btnDisable} onPress={() => expenseFilter(activeRelationCheckBox, selectDate)}

                    style={[Styles.alignBtn, btnDisable ? { backgroundColor: Colors.disableColor } : { backgroundColor: Colors.blue }]}>
                    <Text style={[Styles.alignTxt, btnDisable ? { color: Colors.grey } : { color: Colors.white }]}>Apply</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={[Styles.alignBtn, { borderWidth: 1 }]} onPress={() => {
                    setActiveDateCheckBox(0);
                    setActiveRelationCheckBox(0);
                  }}>
                    <Text style={[Styles.alignTxt, { color: Colors.black }]}>Clear</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        </Modal>
      )}
      <View style={{
        width: '100%',
        position: 'absolute',
        bottom: 0
      }}>
        <TabScreen />
      </View>
      <Loader value={loader} />
    </View >
  );
};

export default ExpanseScreen;