import axios from "axios";
import EncryptedStorage from "react-native-encrypted-storage";

const initToken = async () => {
    let fetchToken = await EncryptedStorage.getItem("authToken");
    if (fetchToken && fetchToken !== null) {
        fetchToken = JSON.parse(fetchToken);
        return {
            headers: {
                'Authorization': `Bearer ${fetchToken}`
            },
        }
    };
}

const initTokenWithMultipart = async () => {
    let fetchToken = await EncryptedStorage.getItem("authToken");
    if (fetchToken && fetchToken !== null) {
        fetchToken = JSON.parse(fetchToken);
        return {
            headers: {
                'Content-Type': 'multipart/form-data',
                'Authorization': `Bearer ${fetchToken}`
            },
        }
    };
}


const post = async (url, record, multipart) => {
    let headerPart = multipart===undefined? await initToken() : await initTokenWithMultipart();
    console.log('post api with token', url, record, headerPart);
    let fetchRecord = axios.post(url, record, headerPart);
    return fetchRecord
};

const get = async (url) => {
    let headerPart = await initToken()
    console.log('get api with token', url, headerPart);
    let fetchRecord = axios.get(url, headerPart);
    return fetchRecord;
};

const put = async (url, record,multipart) => {
    let headerPart = multipart===undefined? await initToken() : await initTokenWithMultipart();
    console.log('multipart of  update profile',multipart,headerPart);
    console.log('put api with token', url, record, headerPart);
    let fetchRecord = axios.put(url, record, headerPart);
    console.log('put record', fetchRecord, url, record,multipart);
    return fetchRecord;
};

const deleteFunc = async (url) => {
    let headerPart = await initToken()
    console.log('delete api with token', url, headerPart);
    let fetchRecord = axios.delete(url, headerPart);
    console.log('deleye record', fetchRecord, url);
    return fetchRecord;
};






const MainScreen = {
    post,
    get,
    put,
    deleteFunc
};

export default MainScreen;