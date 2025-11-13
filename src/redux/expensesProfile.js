import { createSlice } from "@reduxjs/toolkit";

const addExpenseProfiles = createSlice({
    name: 'expenseSlice',
    initialState: {
        profile: []
    },
    reducers: {
        addArray: (state, action) => {
            if (action.payload && action.payload.length > 0) {
                state.profile = action.payload;
            }
        }
    }
})

let expProfileReducer = addExpenseProfiles.reducer;
export const { addArray } = addExpenseProfiles.actions;
export default expProfileReducer;