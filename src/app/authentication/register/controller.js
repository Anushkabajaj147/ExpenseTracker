import Constant from "../../../api/constant";
import MainScreen from "../../../api/main";
const register = async (data) => {

    let post = {
        "mobile": data && data.phoneNumber,
        "otp": data && data.otp,
        "name": null,
    };
    let response = await MainScreen.post(Constant.api + "register", post);
    return response;
};

const OTPGenerate = async (otp) => {

    let post = {
        "mobile": otp && otp.mobile
    }
    console.log('otp gernating',Constant.api + "send-register-otp", post)
    let response = await MainScreen.post(Constant.api + "send-register-otp", post);
    return response;

};

const ControllerScreen = {
    register,
    OTPGenerate
};


export default ControllerScreen;