import { configureStore } from "@reduxjs/toolkit"
import authReducer from "./userSlice";
import expProfileReducer from './expensesProfile';
const AuthStore = configureStore({
    reducer: {
        auth: authReducer,
        expenseSlice: expProfileReducer
    }
});

export default AuthStore;