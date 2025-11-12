import { StyleSheet } from "react-native";
import Colors from "../../assets/styles/colors";
import Fonts from "../../assets/styles/fonts";

const Styles = StyleSheet.create({
    tabContainer: {
        width: '100%',
        paddingVertical:'2%',
        display: 'flex',
        flexDirection: 'row',
        borderTopLeftRadius:15,
        borderTopRightRadius:15,
        backgroundColor:Colors.grey,
        justifyContent: 'space-evenly'
    },
    tab: {
        flex: 1,
        alignItems: 'center'
    },
    addContainer: {
        width: 40,
        height: 40,
        borderRadius:100,
        justifyContent:'center',
        alignItems:'center',
    },
    tabtxt: {
        fontSize: 15,
        fontFamily: Fonts.poppinsRegular,
        color: Colors.black
    }
});
export default Styles;