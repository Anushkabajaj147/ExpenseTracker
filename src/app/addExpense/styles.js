import { StyleSheet } from "react-native";
import Colors from './../../assets/styles/colors';
import Fonts from './../../assets/styles/fonts';

const Styles = StyleSheet.create({
    color: {
        backgroundColor: Colors.white,
        width: '100%'
    },

    heading: {
        textAlign: 'center',
        fontSize: 28,
        color: Colors.black,
        fontFamily: Fonts.poppinsBold
    },
    alignAddBtn: {
        width: '100%',
        paddingVertical: '2%',
        justifyContent: 'center',
        paddingHorizontal: '2%',
        alignItems: 'flex-end'
    },
    addBtn: {
        width: '30%',
        padding: '2%',
        backgroundColor: Colors.white,
        overflow: 'hidden',
        // height: 40,
        borderRadius: 8,
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: Colors.blue,
        justifyContent: 'center',
        display: 'flex'
    },
    imageContainer: {
        width: '100%',
        paddingVertical: '2%'
    },
    addingBtnTxt: {
        fontSize: 15,
        color: Colors.blue,
        fontFamily: Fonts.poppinsRegular
    },
    alignImageContainer: {
        width: '100%',
        paddingVertical: '1%'
    },
    containerStyle: {
        width: '100%',
        justifyContent: 'center',
        flexDirection: 'row',
        alignItems: 'flex-start',
        paddingVertical: '1%'
    },
    inputContainerStyle: {
        width: '100%',
        paddingVertical: '2%'
    },
    profileInputContainer: {
        width: '100%',
        height: 110
    },
    inputContainer: {
        marginVertical: '2%',
        width: '40%',
        height: 100,
        backgroundColor: Colors.grey,
        outlineWidth: 1,
        borderRadius: 12,
        outlineColor: Colors.darkGrey,
        outlineStyle: "dashed"
    },
    alignScrollView: {
        paddingHorizontal: "2%",
        paddingVertical: '5%'
    },
    inputStyle: {
        fontSize: 18,
        fontFamily: Fonts.poppinsRegular,
        color: Colors.black,
    },
    alignBtn: {
        width: '100%',
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
        backgroundColor: Colors.blue
    },
     alignBtn2: {
        width: '100%',
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
        backgroundColor:'#19567eff'
    },
    alignTxt: {
        fontSize: 18,
        fontFamily: Fonts.poppinsRegular
    },
    alignImgContent: {
        // flexDirection: 'row',
        alignItems: 'flex-start',
        paddingHorizontal: "4%",
        width: '100%',
        paddingVertical: '2%',
        justifyContent: 'center'
    },
    alignContent: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    alignImg: {
        height: '100%',
        width: '100%',
        borderRadius: 12,
    },
    alignModal: {
        flex: 1,
        paddingHorizontal: "5%",
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.7)',
    },
    addProfileCard: {
        width: '100%',
        padding: '5%',
        elevation: 10,
        backgroundColor: Colors.white,
        borderWidth: 1,
        borderColor: Colors.grey,
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center'
    },
    aligncrdContent1: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: "center",
        alignItems: 'center'
    },
    profileHeading: {
        flex: 0.8,
        justifyContent: "center",
        alignItems: 'center'
    },
    removeBtn: {
        flex: 0.2,
        justifyContent: 'center',
        alignItems: 'flex-end'
    },
    addProfileTxt: {
        fontSize: 18,
        fontFamily: Fonts.poppinsSemiBold,
        textAlign: 'center',
        color: Colors.black
    },
    alignDateContainer: {
        width: '100%'
    },
    profileTxt: {
        fontSize: 16,
        fontFamily: Fonts.poppinsRegular,
        color: Colors.black
    },
    bottomTab: {
        width: '100%',
        position: 'absolute',
        bottom: 0
    },
    spacing: {
        width: '100%',
        paddingVertical: '8%'
    },
    alignBtnContainer: {
        width: '100%',
        paddingVertical: '3%',
        justifyContent: 'center',
        alignItems: "flex-end"
    },
    textAlign: {
        fontSize: 15,
        color: Colors.black,
        textAlign: 'left',
        fontFamily: Fonts.poppinsRegular
    },
    alignBtnContent: {
        width: '100%',
        paddingVertical: '8%',
        paddingHorizontal: '3%'
    },
    modalContentAlign: {
        width: '100%',
    },
    alignModalInput: {
        paddingVertical: '2%',
        width: '100%'
    },
    alignModalBtn: {
        paddingVertical: '2%',
        width: '100%'
    },
    alginEachContent: {
        paddingHorizontal: '2%',
    },
    alignImage: {
        height:'100%',
      width:'100%'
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
});


export default Styles;