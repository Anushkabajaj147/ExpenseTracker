import MainScreen from './../api/main';
import Constant from './constant';
const GlobalTokenVerify=async()=>{
    let response=await MainScreen.get(`${Constant.api}me`);
    return response;
};
const GlobalLogout=async()=>{
    let response=await MainScreen.post(`${Constant.api}logout`);
    return response;
};
const GlobalController={
    GlobalTokenVerify,
    GlobalLogout
};

export default GlobalController;