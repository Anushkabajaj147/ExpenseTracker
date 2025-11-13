import Constant from "../../../api/constant";
import MainScreen from "../../../api/main";

const login = async (data) => {
    let post = {
        "email": `${data.email}`,
        "otp": data && data.otp,
        "name":null
    };
    console.log('login data', post, Constant.api + "login",'data passed',post);
    let response = await MainScreen.post(Constant.api + "login", post)
    return response;
};

const OTPGenerate = async (otp) => {

    let post = {
        "email": `${otp.email}`
    }
    console.log('otp gernating',Constant.api + "send-otp", post)
    let response = await MainScreen.post(Constant.api + "send-otp", post);
    return response;

};

const ControllerScreen = {
    login,
    OTPGenerate
};

export default ControllerScreen;