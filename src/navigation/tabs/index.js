import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import Styles from './styles';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';
import Colors from '../../assets/styles/colors';
import { useNavigation, useRoute } from '@react-navigation/native';
const TabScreen = () => {
    const routing = useRoute();
    const navigation = useNavigation();
    return (
        <View style={Styles.tabContainer}>
            <TouchableOpacity style={[Styles.tab,{justifyContent: 'center'}]} onPress={() => navigation.navigate('expanse-screen')}>
                <MaterialDesignIcons
                    name='wallet'
                    size={30}
                    color={routing.name === 'expanse-screen' ? Colors.blue : Colors.black}
                />
                <Text style={Styles.tabtxt}>Expense</Text>
            </TouchableOpacity>
            <View style={[Styles.tab,{justifyContent: 'flex-start',paddingVertical:'0.5%'}]}>
                <TouchableOpacity style={[Styles.addContainer,{ backgroundColor:routing.name==='addExpense-screen'?Colors.blue:Colors.black,}]} onPress={() => navigation.navigate('addExpense-screen')}>
                    <MaterialDesignIcons
                        name='plus'
                        size={30}
                        color={Colors.white}
                    />
                </TouchableOpacity>

            </View>
            <TouchableOpacity style={[Styles.tab,{justifyContent: 'center'}]}  onPress={() => navigation.navigate('profile-screen')}>
                <MaterialDesignIcons
                    name='account'
                    size={30}
                    color={routing.name === 'profile-screen' ? Colors.blue : Colors.black}
                />
                <Text style={Styles.tabtxt}>Profile</Text>
            </TouchableOpacity>
        </View>
    )
}

export default TabScreen