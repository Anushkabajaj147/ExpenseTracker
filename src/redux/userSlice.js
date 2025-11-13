const { createSlice } = require("@reduxjs/toolkit");

const authSlice = createSlice({
    name: 'auth',
    initialState: {
        user_id: null,
        isAuthenticate: false   //another keys like name ,record ,token also set here 
    },
    reducers: {
        singin: (state, action) => {
            state.user_id = action.payload.user_id;
            state.isAuthenticate = true
        },
        login: (state, action) => {
            state.user_id = action.payload.user_id;
            state.isAuthenticate = true
        },
        logout: (state) => {
            state.user_id = null;
            state.isAuthenticate = false
        }
    }
});


let authReducer = authSlice.reducer;
export const { login, logout, singin } = authSlice.actions;
export default  authReducer ;
