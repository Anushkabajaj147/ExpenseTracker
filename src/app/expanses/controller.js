import Constant from "../../api/constant";
import MainScreen from "../../api/main";

const fetchExpenses = async () => {
  let response = await MainScreen.get(`${Constant.api}expenses`);
  console.log(' fetch expenses', response);
  return response;
};

const fetchEachUser = async (profileId) => {
  console.log('expense each user', `${Constant.api}expenses/profile/${profileId}`);
  let response = await MainScreen.get(`${Constant.api}expenses/profile/${profileId}`);
  return response;
};

const fetchSearchRecord = async ( search) => {
  console.log('search', `${Constant.api}expense-search?search=${search}`);
  let response = await MainScreen.get(`${Constant.api}expense-search?search=${search}`);
  return response;
};

const expenseFilter = async (relation,date) => {
  let response;
  // if (date === undefined) {
  if(relation && date===undefined)
  {
   response = await MainScreen.get(`${Constant.api}expense-filter?profile=${relation}`)
  }
  else if(relation===0 && date)
  {
    response = await MainScreen.get(`${Constant.api}expense-filter?time_filter=${date}`)
  }
  else if(relation && date)
  {
    response = await MainScreen.get(`${Constant.api}expense-filter?profile=${relation}&&time_filter=${date}`)
  }

  // console.log('filter',`${Constant.api}expense-filter?profile=${relation}&&time_filter=${date}`,response);
  return response;
  // }
};

const ControllerScreen = {
  fetchExpenses,
  fetchEachUser,
  fetchSearchRecord,
  expenseFilter
};

export default ControllerScreen;