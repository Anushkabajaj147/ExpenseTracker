import { StyleSheet } from "react-native";
import Fonts from "../../../assets/styles/fonts";
import Colors from "../../../assets/styles/colors";

const Styles = StyleSheet.create({
    alignHeading: {
        width: '100%',
        height: '15%',
        justifyContent: 'center',
        alignItems: 'center',
        // borderWidth: 1
    },
    heading: {
        fontSize: 28,
        fontFamily: Fonts.poppinsBold,
        color: Colors.black,
        textAlign: "center"
    },
    scrollview: {
        width: '100%',
        flex: 1
    },
    alignCard: {
        width: '100%',
        paddingVertical: '8%',
        paddingHorizontal: '4%'
    },
    otpContainer: {
        paddingHorizontal: '0.5%',
        width: '100%'
    },
    eachOtpInput: {
        borderBottomWidth: 1,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        width: '15%',
        height: 55,
        backgroundColor: Colors.grey,
        borderColor: 'transparent',
        borderBottomColor: 'transparent'
    },
    pinCodeText: {
        fontSize: 16,
        color: Colors.black,
        fontFamily: Fonts.poppinsRegular
    },
    alignOtpContainer: {
        justifyContent: "center",
        alignItems: 'flex-start'
    },
    otpTxtContainer: {
        paddingHorizontal: '2%',
        width: '100%',
        height: 25,
        // borderWidth:1
    },
    alignBtn: {
        width: '100%',
        height: 50,
        marginVertical: '5%',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10
    },
    alignTxt: {
        fontSize: 18,
        fontFamily: Fonts.poppinsRegular
    },
    alignBtnContent: {
        width: '100%',
        paddingHorizontal: '4%',
        paddingVertical: "6%"
    },
    alignNavigation: {
        width: '100%',
        overflow: 'hidden',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center'
    },
    alignBottomTxt: {
        fontSize: 16,
        fontFamily: Fonts.poppinsRegular,
        textAlign: "center"
    },
    alignContent1: {
        flex: 0.65,
        justifyContent: 'center',
        alignItems: 'flex-end'
    },
    alignContent2: {
        justifyContent: "center",
        alignItems: 'center',
        paddingHorizontal: '2%'
    },
    spacing: {
        width: '100%',
        paddingVertical: '8%'
    },
    textAlign: {
        fontSize: 16,
        color: Colors.black,
        textAlign: 'left',
        fontFamily: Fonts.poppinsRegular
    },
    alignOtp: {
        width: '100%',
        alignItems: 'flex-start',
        justifyContent: 'center',
        paddingVertical: '3%'
    },
    otpError: {
        fontSize: 14,
        color: Colors.red,
        textAlign: 'left',
        fontFamily: Fonts.poppinsRegular
    },
    subSplashImg: {
        paddingVertical: '6%',
        width: '100%',
        justifyContent: "center",
        alignItems: "center",
    },
    subImg: {
        width: '100%',
        height: '100%',
    },
      alignOtpError:{
        width:'100%',
        alignItems:'flex-start',
        justifyContent:'center',
        paddingVertical:'3%'
    },
    alignErrorDirce:{
        flexDirection:'row'
    },
});
export default Styles;