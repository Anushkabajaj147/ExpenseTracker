import { View, Text } from 'react-native';
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack'
import SplashScreen from './../../app/splash';
import Styles from './styles'
import LoginScreen from '../../app/authentication/login';
import RegisterScreen from '../../app/authentication/register';
import AddExpense from './../../app/addExpense';
import ExpanseScreen from '../../app/expanses';
import ProfileScreen from './../../app/profile'
import ProfileList from './../../app/profileList';
import ReportScreen from './../../app/report&analytics';
import ThankyouScreen from './../../app/authentication/thankyou';
const StackScreen = () => {
  const Stack = createStackNavigator();
  return (
    <Stack.Navigator screenOptions={Styles.screenOption} initialRouteName='splash-screen'>
      <Stack.Screen name='splash-screen' component={SplashScreen} />
      <Stack.Screen name='login-screen' component={LoginScreen} />
      <Stack.Screen name='register-screen' component={RegisterScreen} />
      <Stack.Screen name='thankyou-screen' component={ThankyouScreen} />
      <Stack.Screen name='addExpense-screen' component={AddExpense} />
      <Stack.Screen name='expanse-screen' component={ExpanseScreen} />
      <Stack.Screen name='profile-screen' component={ProfileScreen} />
      <Stack.Screen name='profileList-screen' component={ProfileList} />
      <Stack.Screen name='report-screen' component={ReportScreen} />
    </Stack.Navigator>
  );
};

export default StackScreen;