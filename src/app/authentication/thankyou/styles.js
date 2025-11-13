import { StyleSheet } from "react-native";
import Colors from './../../../assets/styles/colors';
import Fonts from './../../../assets/styles/fonts';
const Styles=StyleSheet.create({

    mainView: {
        flex: 1,
        backgroundColor: Colors.white
    },
    subMain: {
        width: "100%",
        paddingVertical: '5%',
        paddingHorizontal: "9%",
        flex: 1
    },
    imageSize: {
        justifyContent: "flex-end",
        alignItems: "center",
        width: "100%",
        flex: 1
    },
    imgStyling: {
        width: 250,
        height: 250
    },
    thankyouTxt: {
        fontSize: 18,
        fontFamily: Fonts.poppinsMedium,
        color: Colors.black,
        textAlign: 'center'
    },
    alignThankyouTxt: {
        justifyContent: "flex-start",
        alignItems: 'center',
        width: '100%',
        flex: 0.7,
    }
});

export default Styles;