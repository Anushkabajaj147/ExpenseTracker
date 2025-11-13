import GlobalController from './../../api/globalController';
const VerifyToken = async () => {
  try {
    setLoader(false);
    let response = await GlobalController.GlobalTokenVerify();
    // if(response)
    // {
    //   return(console.log('verifyToken Success res',response));
    // }
    if (response && response.status === 200) {
      return (console.log('verifyToken Success',response,response.status),
        true);
    }
    else {
      return (console.log('verifyToken fail in try',response,response.status),
        false);
    }
  }
  catch (err) {
    console.log('erroe in verify token')
    // if (err && err.status === 401) {
    //   // <verifyToken value={false} />
    //   return (console.log('verifyToken fail in catch 401'),
    //     false);
    // }
    // <verifyToken value={false} />
    // return (console.log('verifyToken fail in catch '),
    //   false);
  }
};

export default VerifyToken;