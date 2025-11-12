import { StyleSheet } from "react-native";
import Fonts from "../../assets/styles/fonts";
import Colors from "../../assets/styles/colors";

const Styles = StyleSheet.create({
    heading: {
        fontSize: 28,
        fontFamily: Fonts.poppinsBold,
        color: Colors.black,
        textAlign: "center"
    },
    alignHeading: {
        width: '100%',
        justifyContent: 'flex-start',
        alignItems: 'center',
    },
    subHeading: {
        width: '100%',
        flexDirection: 'row',
        display: 'flex',
        position: 'relative',
        zIndex: 0,
    },
    subHeadingContent: {
        flex: 0.6,
        justifyContent: 'center',
        paddingVertical: '2%',
        alignItems: 'flex-start'
    },
    subHeadingContent2: {
        borderRadius: 10,
        backgroundColor: Colors.blue,
        flex: 0.4,
        paddingVertical: '2%',
        justifyContent: 'space-evenly',
        flexDirection: 'row',
        alignItems: 'center'
    },
    subHeadingTxt: {
        fontSize: 18,
        color: Colors.black
    },
    subHeadingTxt2: {
        fontSize: 16,
        fontFamily: Fonts.poppinsRegular,
        color: Colors.white
    },
    filterOpenCard: {
        borderWidth: 1,
        width: '100%',
        paddingVertical: '2%'
    },
    filterCard: {
        width: '100%',
        paddingVertical: '2%',
        paddingHorizontal: "5%"
    },
    openFilter: {
        width: "100%",
        justifyContent: 'center',
        alignItems: 'flex-end',
        top: 55,
        left: 20,
        position: 'absolute',
        zIndex: 1,
    },
    filterCardContent: {
        width: '40%',
        paddingVertical: '2%',
        borderRadius: 10,
        borderWidth: 1,
        borderColor: 'transparent',
        backgroundColor: Colors.grey
    },
    openFilterContentContainer: {
        paddingHorizontal: '5%',
        paddingVertical: '2%'
    },
    eachContent: {
        flex: 1
    },
    barXAxisStyle: {
        fontSize: 15,
        color: Colors.darkGrey,
        fontFamily: Fonts.poppinsMedium
    },
    barChartContainer: {
        height: 300,
        paddingHorizontal: '2%',
        justifyContent:'center',
        alignItems:'center'
    },
    bottomTab: {
        width: '100%',
        position: 'absolute',
        bottom: 0
    },
    alignBarChart: {
        paddingVertical: '5%',
        width: '100%',
    },
    scrolling: {
        width: '100%',
        paddingVertical: '15%'
    },
    scrollable: {
        paddingVertical: "5%",
        width: '100%'
    },
    scrollContainer: {
        width: '100%'
    },
    alignContent: {
        width: '100%',
        paddingVertical: '0.5%',
        borderWidth:1
    },
    alignImage: {
        height: 150,
        width: 150
    },
    alignEmptyList: {
        fontSize: 18,
        fontFamily: Fonts.poppinsRegular,
        color: Colors.black
    },
    alignEmptyData: {
        width: '100%',
        alignItems: 'center',
        paddingVertical: '50%'
    },
    alignEmptyContent:{
        width:'100%',
        paddingVertical:'2%'
    },
});

export default Styles;