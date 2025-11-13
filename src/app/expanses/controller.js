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

const fetchSearchRecord = async (search) => {
  console.log('search', `${Constant.api}expense-search?search=${search}`);
  let response = await MainScreen.get(`${Constant.api}expense-search?search=${search}`);
  return response;
};

const expenseFilter = async (relation, date) => {
  let response;
  console.log('filter controller', relation, date);
  if (relation.length !== 0 && date === undefined) {
    response = await MainScreen.get(`${Constant.api}expense-filter?profile=${relation}`)
    console.log('response filter in controller', response)
  }
  else if (relation === undefined && date.length !== 0) {
    response = await MainScreen.get(`${Constant.api}expense-filter?time_filter=${date}`)
    console.log('response filter in controller', response)
  }
  else if (relation.length !== 0 && date.length !== 0) {
    response = await MainScreen.get(`${Constant.api}expense-filter?profile=${relation}&&time_filter=${date}`)
    console.log('response filter in controller', response)
  }
  return response;
};

const ControllerScreen = {
  fetchExpenses,
  fetchEachUser,
  fetchSearchRecord,
  expenseFilter
};

export default ControllerScreen;