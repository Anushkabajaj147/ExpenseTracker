
import Constant from '../../api/constant';
import MainScreen from './../../api/main';
const fetchUserDetail = async (id) => {
     console.log('fetch user in profile screen',`${Constant.api}user/${id}`);
    let response = await MainScreen.get(`${Constant.api}user/${id}`);
    return response;
};

const updateUserDetail = async (id, data) => {
    let post;
    let response;
        post = {
            "mobile": data && data.mobile,
            "name": data && data.name,
        };
        console.log('update profile', `${Constant.api}user/${id}`, post);
        response = MainScreen.put(`${Constant.api}user/${id}`, post);
    return response;
};

const fetchProfiles = async () => {
    let response = await MainScreen.get(`${Constant.api}profile`);
    return response;

};

const uploadImg = async (image) => {
    let SplitImg=image.split('.');
    SplitImg=SplitImg[SplitImg.length-1];
    console.log('image extension are',SplitImg);
    let formaData = new FormData();
    formaData.append("image",{ 
        uri:image,
        type:`image/${SplitImg}`,
        name:`profile_image.${SplitImg}`
    });
    let response = await MainScreen.post(`${Constant.api}upload-profile-image`, formaData,true);
    console.log('res of image  upload of  profile',response);
    return response;
};

const logout=async()=>{
    let response=await MainScreen.post(`${Constant.api}logout`);
    return response;
};
const ControllerScreen = {
    fetchUserDetail,
    updateUserDetail,
    fetchProfiles,
    uploadImg,
    logout
};
export default ControllerScreen;