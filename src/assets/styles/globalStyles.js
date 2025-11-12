import { StyleSheet } from "react-native";
import Colors  from "./colors";

 const GlobalStyles=StyleSheet.create({
    mainView:{
        flex:1,
      backgroundColor:Colors.white
    },
    main:{
      flex:1
    },
    subContainer:{
      paddingHorizontal:'8%'
    },
    subMain:{
      flex:1,
      backgroundColor:Colors.grey
    },
    subMainView:{
      justifyContent:'center',
      alignItems:'center',
     flex:1
    },
     focusedInputContainer: {
        width: '100%',       
    },
    isFocusedInputContainer:{
        width:'100%',
        height: 95
    },
});

export default GlobalStyles;