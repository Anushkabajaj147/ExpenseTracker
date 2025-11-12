import MainScreen from './../../api/main';
import Constant from './../../api/constant';
const fetchResportData = async (filter) => {
    if (filter === undefined) {
        console.log('filter', filter);
        let response = await MainScreen.get(`${Constant.api}expense-report?filter=weekly`);
        return response;
    }
    else {
        console.log('filter', filter);
        let response = await MainScreen.get(`${Constant.api}expense-report?filter=${filter}`);
        return response;
    }
};

const ControllerScreen = {
    fetchResportData
};
export default ControllerScreen;