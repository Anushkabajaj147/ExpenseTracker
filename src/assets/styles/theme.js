import { createTheme } from "@rneui/themed";
import Fonts from "./fonts";
import Colors from "./colors";

const theme = createTheme({
    components: {
        Input: {
            inputContainerStyle: {
                borderColor:"transparent",
                borderRadius: 10,
                backgroundColor: Colors.grey,
                height: 55,
                paddingHorizontal: '2%',
                justifyContent: 'center',
                alignItems: 'center',
                width: '100%'
            },
            errorStyle: {
                fontSize: 14,
                color: Colors.red,
                textAlign:'left',
                fontFamily: Fonts.poppinsRegular
            },
            placeholderTextColor:Colors.darkGrey 

        },
    }
});

export default theme;