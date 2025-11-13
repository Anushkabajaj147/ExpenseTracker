import MainScreen from './../../api/main';
import Constant from './../../api/constant';

const authTokenVerify=async()=>{
        let response=await MainScreen.get(`${Constant.api}me`);
        return response;
};

const ControllerScreen={
    authTokenVerify
};

export default ControllerScreen;