import { View, Text, StatusBar } from 'react-native';
import React from 'react';
import StackScreen from './src/navigation/Stack/index';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import Colors from './src/assets/styles/colors';
import GlobalStyles from './src/assets/styles/globalStyles';
import LoginScreen from './src/app/authentication/login/index';
import { ThemeProvider } from '@rneui/themed';
import theme from './src/assets/styles/theme';
import {Provider} from 'react-redux';
import AuthStore from './src/redux/store';
const App = () => {
  return (
    <View style={GlobalStyles.mainView}>
      <StatusBar
        barStyle={'dark-content'}
        backgroundColor={Colors.white}
        animated={true} />
      <SafeAreaView edges={['top', 'bottom']}
        style={GlobalStyles.main}>
       <Provider store={AuthStore}>
          <ThemeProvider theme={theme} >
          <NavigationContainer>
            <StackScreen />
          </NavigationContainer>
        </ThemeProvider>
        </Provider>   
      </SafeAreaView>
    </View>

  )
};

export default App