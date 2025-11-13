import { View, Text, TouchableOpacity, ScrollView, Dimensions, Image, ToastAndroid } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import GlobalStyles from '../../assets/styles/globalStyles';
import Styles from './styles';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';
import Colors from '../../assets/styles/colors';
import { BarChart, PieChart } from 'react-native-gifted-charts';
import TabScreen from '../../navigation/tabs';
import Fonts from '../../assets/styles/fonts';
import ControllerScreen from './controller';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { G, Text as SvgText } from 'react-native-svg';
import Loader from '../helper/loader';
import { color } from '@rneui/base';
import Images from '../../assets/styles/images';
// import VerifyToken from '../helper/verifyToken';
// import UserLogout from '../helper/logout';
import EncryptedStorage from 'react-native-encrypted-storage';
import GlobalController from '../../api/globalController';
const ReportScreen = () => {
    // const totalValue = new Dimensions.get('window').width*100;
    const [containerWidth, setContainerWidth] = useState(0);
    const [containerHeight, setContainerHeight] = useState(0);
    const [sideBar, setSideBar] = useState([]);
    const [data, setData] = useState([]);
    const [loader, setLoader] = useState(false);
    const user_id = useSelector((state) => state.auth.user_id);
    const [total, setTotal] = useState(0);
    const navigation = useNavigation();
    const type = [
        'Weekly', 'Monthly', 'Yearly'
    ];


    const dataColors = ['#38b6ff', '#3498db', '#0cc0df', '#506e9a', '#2d8bba', '#41b8d5', '#6ce5e8', '#38b6ff', '#3498db', '#0cc0df', '#506e9a', '#2d8bba', '#41b8d5', '#6ce5e8'];
    const weekData = [
        {
            value: 10,
            label: 'Mon',
            color: '#6ce5e8'
        },
        {
            value: 30,
            label: 'Tue',
            color: '#41b8d5'
        },
        {
            value: 50,
            label: 'Wed',
            color: '#2d8bba'
        },
        {
            value: 100,
            label: 'Thur',
            color: '#506e9a'
        },
        {
            value: 70,
            label: 'Fri',
            color: '#0cc0df'
        },
        {
            value: 20,
            label: 'Sat',
            color: '#3498db'
        },
        {
            value: 30,
            label: 'Sun',
            color: '#38b6ff'
        }
    ]
    const MonthData = [
        {
            value: 2000,
            label: 'Week1'
        },
        {
            value: 1300,
            label: 'Week2'
        },
        {
            value: 5500,
            label: 'Week3'
        },
        {
            value: 10000,
            label: 'Week4'
        },

    ]
    const yearData = [
        {
            value: 12000,
            label: 'Jan-Mar'
        },
        {
            value: 13000,
            label: 'Apr-Jun'
        },
        {
            value: 55000,
            label: 'Jul-Sep'
        },
        {
            value: 100000,
            label: 'Oct-Dec'
        },
    ];

    const [filter, setFilter] = useState(type[0].toLowerCase());
    const [openFilter, setOpenFilter] = useState(false);
    const handleLayout = (event) => {
        const { width, height } = event.nativeEvent.layout;
        setContainerWidth(width);
        setContainerHeight(height);
    };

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

    useFocusEffect(
        useCallback(() => {
            const AuthTokenHandle = async () => {
                let tokenCheck = await VerifyToken();
                console.log('token check have  or  not', tokenCheck);
                if (tokenCheck) {
                    fetchReport(filter);
                    // fetchReport();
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

const fetchReport = async (filter) => {

    try {
        setLoader(true);
        let response = await ControllerScreen.fetchResportData(filter);

        console.log('fetchreport', response)
        if (response && response.status === 200) {
            setLoader(false);
            let getData = response && response.data;
            let labels = getData.labels;
            let sideBar = getData.sidebar;
            setSideBar(sideBar);
            const fetchData = getData.data;
            const array = [];
            fetchData.map((item, index) => {
                array[array.length] = {
                    value: Number(item),
                    label: labels && labels?.[index],
                    color: dataColors && dataColors?.[index],
                    topLabelComponent: () => (
                        <View style={{ width: '100%', paddingVertical: '5%' }}>
                            <Text
                                numberOfLines={1}
                                ellipsizeMode="tail"
                                style={{ color: 'black', fontSize: 13, textAlign: 'center' }}
                            >
                                {Number(item)}
                            </Text>
                        </View>
                    ),
                }
            });
            let arrayAnother = array.filter((item) => item.value !== 0);
            let totalValue = 0;
            if (arrayAnother.length !== 0) {
                arrayAnother.map((item) => {
                    totalValue += item.value;
                })
                setTotal(totalValue);
                setData(arrayAnother);
            }
            else {
                setTotal(totalValue);
                setData([]);
            }
            console.log('datas', arrayAnother, 'labels', getData.labels);
        }
        else {
            setLoader(false);
            ToastAndroid.showWithGravity('Something Went Wrong', ToastAndroid.SHORT, ToastAndroid.CENTER);
        }
    }

    catch (err) {
        setLoader(false)
    }
    finally {
        setLoader(false);
    }

};

const renderExternalLabel = (item) => {
    // const totalValue=data.reduce((sum,item)=>sum+Number(item.value),0);
    // const percentage = ((item.value / totalValue) * 100).toFixed(1);
    return (
        <G>
            <SvgText
                x={item.labelLeft ? -40 : 10}
                y={-5}
                fill="gray"
                fontSize={11}
                textAnchor="middle"
            >
                {item.label}
            </SvgText>

            {/* Second line: percentage */}
            <SvgText
                x={item.labelLeft ? -40 : 5} // same X so they align vertically
                y={7} // move percentage below the name
                fill="gray"
                fontSize={11}
                textAnchor="middle"
            >{item.value}
                {/* {`${percentage}%`} */}
            </SvgText>
        </G>
    );
};


return (
    <View style={GlobalStyles.mainView}>
        <ScrollView style={Styles.scrollContainer}
            contentContainerStyle={Styles.scrollable}
            showsVerticalScrollIndicator={false}>
            <View style={Styles.alignHeading}>
                <Text style={Styles.heading}>Reports</Text>
            </View>
            <View style={Styles.filterCard}>
                <View style={Styles.subHeading}>
                    <View style={Styles.subHeadingContent}>
                        <Text style={[Styles.subHeadingTxt, { fontFamily: Fonts.poppinsRegular }]} numberOfLines={1} ellipsizeMode='tail'>Statics</Text>
                    </View>
                    <TouchableOpacity style={Styles.subHeadingContent2} onPress={() => setOpenFilter(true)}>
                        <Text style={[Styles.subHeadingTxt2]} numberOfLines={1} ellipsizeMode='tail' >{filter}</Text>
                        <MaterialDesignIcons
                            size={20}
                            color={Colors.white}
                            name={openFilter ? 'chevron-up' : 'chevron-down'} />
                    </TouchableOpacity>
                </View>
                {openFilter && (
                    <View style={Styles.openFilter}>
                        <ScrollView style={Styles.filterCardContent}
                            contentContainerStyle={Styles.openFilterContentContainer}
                            showsVerticalScrollIndicator={false}>
                            {type.map((record, index) => (
                                <TouchableOpacity key={index} style={Styles.eachContent} onPress={() => {
                                    setFilter(record);
                                    record = record.toLowerCase();
                                    console.log('filter', record);
                                    fetchReport(record);
                                    // fetchReport(record);

                                    setOpenFilter(false)

                                }}>
                                    <Text style={[Styles.subHeadingTxt, { fontFamily: Fonts.poppinsMedium, }]} numberOfLines={1} ellipsizeMode='tail'>{record}</Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                    </View>
                )}
            </View>
            {data.length !== 0 && (
                <>
                    <View style={Styles.alignBarChart}>
                        <Text style={[Styles.subHeadingTxt, { textAlign: "center", fontFamily: Fonts.poppinsMedium }]}>Total-Rs {total}</Text>
                        <View style={Styles.barChartContainer} onLayout={handleLayout}>
                            <BarChart
                                height={containerHeight - 80}
                                width={containerWidth - 100}
                                data={data}
                                frontColor={Colors.blue}
                                xAxisLabelTextStyle={{ color: Colors.darkGrey, fontSize: 12 }}
                                yAxisTextStyle={{ color: Colors.darkGrey, fontWeight: '500', fontSize: 11 }}
                                barWidth={26}
                                overflowTop={5}
                                // topLabelTextStyle={{ fontSize: 8, color: "gray", fontFamily: Fonts.poppinsRegular, textAlign: 'left' }}
                                // topLabelContainerStyle={{ marginBottom: '2%' }}
                                noOfSections={sideBar.length - 1}
                                rulesColor={Colors.darkGrey}
                                hideYAxisText={false}
                                hideRules={false}
                                yAxisThickness={0}
                                xAxisThickness={1}
                                xAxisType='dotted'
                                barBorderTopLeftRadius={5}
                                barBorderTopRightRadius={5}
                                initialSpacing={12}
                                scrollAnimation={false}
                                spacing={12}
                            />
                        </View>
                    </View>
                    <View style={[Styles.alignBarChart, { justifyContent: 'center', alignItems: 'center' }]}>
                        {Array.isArray(data) && data.length > 0 && (
                            <PieChart
                                data={data.map((item) => ({
                                    value: item && Number(item.value),
                                    label: item && item.label,
                                    color: item && item.color
                                }))}
                                showText={false}
                                showValuesAsLabels={false}
                                showTextBackground={false}
                                radius={80}
                                focusOnPress={false}
                                sectionAutoFocus={false}
                                showExternalLabels={true}
                                labelLineConfig={{
                                    color: "gray",
                                    length: 5,
                                    // tailLength:2,
                                    // labelComponentMargin:'1%',
                                    avoidOverlappingOfLabels: true,
                                }}
                                labelsPosition="outward"
                                externalLabelComponent={renderExternalLabel}
                                donut={true}
                                textSize={11}
                                extraRadius={50}
                                strokeWidth={0}
                            />
                        )}
                    </View>
                </>
            )}
            {data.length === 0 && (
                <View style={Styles.alignEmptyContent}>
                    <Text style={[Styles.subHeadingTxt, { textAlign: "center", fontFamily: Fonts.poppinsMedium }]}>Total-Rs {total}</Text>
                    <View style={Styles.alignEmptyData}>
                        <Image
                            source={Images.emptyArray}
                            resizeMode='cover'
                            style={Styles.alignImage}
                        />
                        <Text style={Styles.alignEmptyList}>Oops! Report  not found</Text>
                    </View>
                </View>

            )}
            <View style={Styles.scrolling} />
        </ScrollView>
        <View style={Styles.bottomTab}>
            <TabScreen />
        </View>
        <Loader value={loader} />
    </View>
);
};

export default ReportScreen;