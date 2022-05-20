import { useEffect } from 'react';

import Background from '../assets/bg-main.jpg';
import Shape from '../assets/shape.svg';

import { forgotPassword, loginFailed, logout } from '../slices/auth';
import { SERVICE_STATUS } from '../utils/constants';
import { useAppDispatch, useAppSelector } from '../hooks';
import Copyright from './Copyright';

const ForgotPassword = () => {
  const authStatus = useAppSelector((state) => state.auth.status);
  const errorMsg = useAppSelector((state) => state.auth.errorMsg);
  const successMsg = useAppSelector((state) => state.auth.successMsg);

  const dispatch = useAppDispatch();

  useEffect(() => {
    // Update the document title using the browser API
    dispatch(logout());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    
    const email = data.get('email') as string;
    console.log(email);
    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;

    if (!emailRegex.test(email)) {
      dispatch(loginFailed('Please enter a valid email'));
    } else {
      dispatch(forgotPassword(email));
    }
  };
  return (
    <>
      <div className="mainBg-Section">
        <img src={Background} className="fixedBg" alt=""/>
        <div className="loginBg-shapes">
          <img src={Shape} alt=""/>
        </div>	
        <div className="loginConatiner">		
          <form className="loginSection" onSubmit={handleSubmit}>
              <h2 className="loginHead">Forgot Password?</h2>
              <p className="forgotInfo">Please, enter your email address, you will receive a link to create a new password via email.</p>
              <ul className="login-form">
                  <li>
                    <input type="text" name="email" placeholder="Email address"/>
                  </li> 		       		        
              </ul>
              <div className="btnSet">
                  <button type="submit" className="btn btn-big">Send</button>
                </div>
          </form> 
          <Copyright/>    		 		
        </div>
      </div>
    </>
  );
};

export default ForgotPassword;
