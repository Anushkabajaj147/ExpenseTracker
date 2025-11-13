import GlobalController from './../../api/globalController';

const UserLogout = async () => {
    try {
        let response = await GlobalController.GlobalLogout();
        if (response && response.status === 200) {
            return true;
            // setLoader(false);
            // ToastAndroid.showWithGravity(response.data.message, ToastAndroid.SHORT, ToastAndroid.CENTER);
            // navigation.reset({
            //   index: 0,
            //   routes: [{
            //     name: 'login-screen'
            //   }]
            // })
        }
        else {
            return false;
            // setLoader(false);
            // ToastAndroid.showWithGravity('Something Went Wrong', ToastAndroid.SHORT, ToastAndroid.CENTER);
        }
    }
    catch (err) {
        // return (err,false)
        //   setLoader(false);
        //   ToastAndroid.showWithGravity('Something Went Wrong', ToastAndroid.SHORT, ToastAndroid.CENTER);
    }
};

export default UserLogout;