import MainScreen from './../../api/main';
import Constant from './../../api/constant';
const fetchProfiles = async (userId) => {
  console.log(`list ${Constant.api}profile/?user_id=${userId}`);
  let response = await MainScreen.get(`${Constant.api}profile/?user_id=${userId}`);
  return response;
};

const deleteProfile = (id) => {
  console.log('delete profile', `${Constant.api}profile/${id}`);
  let response = MainScreen.deleteFunc(`${Constant.api}profile/${id}`);
  return response;
};

const updateProfile = (id, record) => {
  console.log('update profile', `${Constant.api}profile/${id}`, record);
  let response = MainScreen.put(`${Constant.api}profile/${id}`, record);
  return response;
};

const fetchProfile = async (id) => {
  console.log('get profile', Constant.api + 'profile/' + id);
  let response = await MainScreen.get(Constant.api + 'profile/' + id);
  console.log('get profile', response);
  return response
};
const ControllerScreen = {
  fetchProfiles,
  deleteProfile,
  updateProfile,
  fetchProfile
};
export default ControllerScreen;