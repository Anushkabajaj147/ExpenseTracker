import { StyleSheet } from 'react-native';
import Colors from './../../assets/styles/colors';
const Styles = StyleSheet.create({
    view: {
        flex: 1,
        backgroundColor: Colors.lightGrey
    },
    lineargradient: {
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1
    },
    splashImg: {
        width: 250,
        height: 250
    },
    subImg: {
        width: '100%',
        height: '100%',
    },
    splashScreen: {
        backgroundColor: Colors.white,
        flex: 1
    },
    subContent: {
        paddingVertical: '10%',
        paddingHorizontal: "2%",
        justifyContent: "center",
        alignItems: "center",
        flex: 1
    },
    splashImgContent: {
        flex: 0.6,
        width: '100%',
        justifyContent: "flex-end",
        alignItems: "center",
    },
    subSplashImg: {
        flex: 0.4,
        width: '100%',
        justifyContent: "flex-end",
        alignItems: "center"
    },
    subImgSize:
    {
        paddingVertical: '6%',
        width: '100%',
        justifyContent: "center",
        alignItems: "center"
    }
});

export default Styles;