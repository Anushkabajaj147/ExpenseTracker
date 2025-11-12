import Constant from '../../api/constant';
import MainScreen from './../../api/main';
const expenses = async (data) => {
  const formData = new FormData();
  let response;
  if (data.image && data.image !== null) {
    let img = data.image;
    let imgSplit = img.split('.');
    imgSplit = imgSplit[imgSplit.length - 1];
    // console.log('extension of  image', imgSplit);
    formData.append('user_id', data && data.user_id);
    formData.append('title', data.title);
    formData.append('date', data.date);
    formData.append('amount', data.amount);
    formData.append('profile', data.profile === null ? null : data.profile.toString());
    formData.append('image', {
      uri: `${data.image}`,
      type: `image/${imgSplit}`,
      name: `expense_image.${imgSplit}`,
    });
    console.log('add expense', Constant.api + "expenses", formData)
    response = MainScreen.post(`${Constant.api}expenses`, formData, true);
  }
  else {
    console.log('add expense', data)
    const post = {
      "user_id": data && data.user_id,
      "title": data.title,
      "date": data.date,
      "amount": data.amount,
      "profile": data.profile === null ? null : data.profile.toString(),
      "image": data.image
    };
    response = MainScreen.post(`${Constant.api}expenses`, post);
  }
  console.log(' add expesnes res', response);
  return response;
};

const addProfile = async (data) => {
  let post = {
    "user_id": data && data.user_id,
    "name": data && data.name,
    "relation": data && data.relation
  };
  let response = await MainScreen.post(Constant.api + "profile", post);
  return response;
};

const fetchProfiles = async () => {
  let response = await MainScreen.get(`${Constant.api}profile`);
  return response;

};
const ControllerScreen = {
  expenses,
  addProfile,
  fetchProfiles
};
export default ControllerScreen;