import { StyleSheet } from "react-native";
import Fonts from "../../../assets/styles/fonts";
import Colors from "../../../assets/styles/colors";

const Styles = StyleSheet.create({
    alignHeading: {
        width: '100%',
        height: '15%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    textAlign: {
        fontSize: 16,
        color: Colors.black,
        fontFamily: Fonts.poppinsRegular
    },
    heading: {
        fontSize: 30,
        fontFamily: Fonts.poppinsBold,
        color: Colors.black,
        textAlign: "center",
    },
    alignOtpContainer: {
        justifyContent: "center",
        alignItems: 'flex-start'
    },
    alignCard: {
        width: '100%',
        paddingVertical: '8%',
        paddingHorizontal: '4%'
    },
    otpTxtContainer: {
        paddingHorizontal: '2%',
        width: '100%',
        height: 25,
        // borderWidth:1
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
    alignBtnContent: {
        width: '100%',
        paddingHorizontal: '4%',
        paddingVertical: "6%",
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
    alignNavigation: {
        overflow: 'hidden',
        width: '100%',
        flexDirection: 'row',

        justifyContent: 'center',
        alignItems: 'center'
    },
    alignContent1: {
        flex: 0.7,
        justifyContent: 'center',
        alignItems: 'flex-end'
    },
    alignBottomTxt: {
        fontSize: 16,
        fontFamily: Fonts.poppinsRegular,
        textAlign: 'center'
    },
    alignContent2: {
        paddingHorizontal:'2%',
        justifyContent: "center",
        alignItems: 'center'
    },
    scrollview: {
        width: '100%',
        flex:1,
    },
    spacing: {
        width: '100%',
        paddingVertical: '8%'
    },
    errorStyle: {
        fontSize: 14,
        color: Colors.red,
        textAlign: 'left',
        fontFamily: Fonts.poppinsRegular
    },
     pinCodeText: {
        fontSize: 16,
        color: Colors.black,
        fontFamily: Fonts.poppinsRegular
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
    otpError: {
        fontSize: 14,
        color: Colors.red,
        textAlign: 'left',
        fontFamily: Fonts.poppinsRegular
    },
     subSplashImg: {
          paddingVertical:'6%',
        width: '100%',
        justifyContent: "center",
        alignItems: "center"
    },
     subImg: {
        width: '100%',
        height: '100%',
    },
});
export default Styles;