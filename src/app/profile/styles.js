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
        height: '10%',
        justifyContent: 'flex-start',
        alignItems: 'center',
    },
    infoCard: {
        width: '100%',
        justifyContent: "center",
        alignItems: 'center',
        borderRadius: 15,
        backgroundColor: Colors.grey,
        paddingVertical: '2%',
        paddingHorizontal: '5%',
        marginVertical: '7%'
    },
    editIcon: {
        width: '100%',
        justifyContent: 'center',
        alignItems: 'flex-end'
    },
    imgCard: {
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: '1%'
    },

    alignModal: {
        flex: 1,
        paddingHorizontal: "5%",
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.5)',
    },
    addProfileCard: {
        borderWidth: 1,
        borderColor: Colors.grey,
        width: '100%',
        padding: '5%',
        backgroundColor: Colors.white,
        borderWidth: 1,
        elevation: 10,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center'
    },
    imgSize: {
        height: 90,
        width: 90,
        borderRadius: 100
    },
    infoDetail: {
        width: '100%',
        justifyContent: 'center',
        alignItems: 'flex-start',
        paddingVertical: '2%'
    },
    infoDetail1: {
        width: '100%',
        paddingVertical: '0.5%',
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center'
    },
    infoSubDetail: {
        flex: 0.35,
        justifyContent: 'center',
        alignItems: "flex-end"
    },
    infoSubDetail2: {
        flex: 0.65,
        justifyContent: 'center',
        alignItems: "flex-start"
    },
    infoCard2: {
        width: '100%',
        paddingVertical: '2%',
        justifyContent: 'center',
        alignItems: "flex-start"
    },
    infoSubCard: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        display: 'flex',
        paddingVertical: '1%'
    },
    infoSubCard1: {
        flex: 0.15,
    },
    infoSubCard2: {
        flex: 0.85
    },
    logoutBtn: {
        width: '100%',
        borderRadius: 10,
        borderWidth: 1,
        borderColor: Colors.red,
        justifyContent: 'center',
        alignItems: 'center',
        height: 50,
        marginVertical: '5%'
    },
    logoutTxt: {
        fontSize: 18,
        fontFamily: Fonts.poppinsMedium,
        textAlign: 'center'
    },
    bottomTab: {
        width: '100%',
        position: 'absolute',
        bottom: 0,
    },
    infoTxt: {
        fontSize: 16,
        color: Colors.black
    },
    aligncrdContent1: {
        width: '100%',
        paddingVertical: '2%',
        flexDirection: 'row',
        justifyContent: "center",
    },
    profileHeading: {
        flex: 0.8,
        justifyContent: "center",
    },
    addProfileTxt: {
        fontSize: 18,
        fontFamily: Fonts.poppinsSemiBold,
        textAlign: 'center',
        color: Colors.black
    },
    removeBtn: {
        flex: 0.2,
        justifyContent: 'center',
        alignItems: 'flex-end'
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
    profileOtherInfo: {
        fontSize: 16,
        color: Colors.black,
        fontFamily: Fonts.poppinsRegular
    },
    alignContent: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    alignBtnModal: {
        width: '100%',
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
    },
    alignImgContent: {
        // flexDirection: 'row',
        alignItems: 'flex-start',
        paddingHorizontal: "4%",
        width: '100%',
        paddingVertical: '2%',
        justifyContent: 'center'
    },
    alignBtn: {
        width: '100%',
        paddingVertical: '5%',
        // borderWidth:1
    },
    alignScrolView: {
        width: '100%'
    },
    spacing: {
        paddingVertical: '8%',
        width: '100%'
    },
    textAlign: {
        fontSize: 15,
        color: Colors.black,
        textAlign: 'left',
        fontFamily: Fonts.poppinsRegular
    },
    modalBtn: {
        paddingVertical: '8%',
        width: '100%'
    },
    alignImg: {
        borderRadius: 13,
        width: '100%',
        height: '100%'
    },
    profileUpdateIconAlign:{
        position:"absolute",
        bottom:0,
        zIndex:1,
        justifyContent:'center',
        alignItems:'flex-end',
        width:'20%'
    },
})

export default Styles;