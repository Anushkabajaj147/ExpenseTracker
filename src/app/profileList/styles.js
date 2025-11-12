import { StyleSheet } from "react-native";
import Fonts from "../../assets/styles/fonts";
import Colors from './../../assets/styles/colors';

const Styles = StyleSheet.create({
    heading: {
        fontSize: 30,
        fontFamily: Fonts.poppinsBold,
        color: Colors.black,
        textAlign: "center"
    },
    alignHeading: {
        paddingVertical: '2%'
    },
    eachCard: {
        borderRadius: 10,
        flex: 0.5,
        flexDirection: 'row',
        padding: '2%',
        margin: "1%",
        backgroundColor: Colors.grey,
    },
    cardOne: {
        flex: 0.85,
        justifyContent: 'center',
        alignItems: 'center',
    },
    cardTwo: {
        flex: 0.15,
        justifyContent: 'flex-start',
        alignItems: 'center',
    },
    expenseBtn: {
        paddingHorizontal: "5%",
        marginVertical: '3%',
        paddingVertical: '2%',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 5,
        backgroundColor: Colors.blue
    },
    iconContainer: {
        width: '100%',
        flex: 0.2,
        alignItems: 'center',
    },
    imgContainer: {
        height: 50,
        width: 50,
        borderRadius: 100
    },
    profileContentContainer: {
        paddingHorizontal: '2%',
        marginVertical: '5%'
    },
    profileColumnWrapper: {
        flex: 1
    },
    bottomTab: {
        width: '100%',
        position: 'absolute',
        bottom: 0
    },
    text: {
        fontSize: 16,
        fontFamily: Fonts.poppinsSemiBold,
        color: Colors.black
    },
    text2: {
        fontSize: 12,
        fontFamily: Fonts.poppinsMedium,
        color: Colors.black
    },
    subText: {
        fontSize: 12,
        color: Colors.white,
        fontFamily: Fonts.poppinsRegular
    },
    txtContainer: {
        width: '100%',
        alignItems: "center",
        height: 25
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
    modalContentAlign: {
        width: '100%',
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
    addProfileTxt: {
        fontSize: 18,
        fontFamily: Fonts.poppinsBold,
        textAlign: 'center',
        color: Colors.black
    },
    removeBtn: {
        flex: 0.2,
        justifyContent: 'center',
        alignItems: 'flex-end'
    },
    alignModalInput: {
        paddingVertical: '2%',
        width: '100%'
    },
    textAlign: {
        fontSize: 16,
        color: Colors.black,
        textAlign: 'left',
        fontFamily: Fonts.poppinsRegular
    },
    alignModalBtn: {
        paddingVertical: '2%',
        width: '100%'
    },
    alignBtn: {
        width: '100%',
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
        backgroundColor:Colors.blue
    },
    alignTxt: {
        fontSize: 18,
        fontFamily: Fonts.poppinsRegular,
        color: Colors.white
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
    subMainView: {
        alignItems: 'center',
       flex:1,
       paddingVertical:'50%',
        width:'100%',
    },
    alginEmptyScreen:{
        width:'100%',
        flex:1
    },
     alignBtnContainer: {
        width: '100%',
        paddingVertical: '3%',
        paddingHorizontal:'3%',
        justifyContent: 'center',
        alignItems: "flex-end"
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
    addingBtnTxt: {
        fontSize: 15,
        color: Colors.blue,
        fontFamily: Fonts.poppinsRegular
    },
});

export default Styles;