import { useEffect } from 'react';

import { clearError, forgotPassword, loginFailed, logout } from '../slices/auth';
import { useAppDispatch, useAppSelector } from '../hooks';

import Copyright from './Copyright';
import ImageLoader from './ImageLoader';
import { Link } from 'react-router-dom';

const ForgotPassword = () => {
  const authStatus = useAppSelector((state) => state.auth.status);
  const errorMsg = useAppSelector((state) => state.auth.errorMsg);
  const successMsg = useAppSelector((state) => state.auth.successMsg);
  console.log(errorMsg);
  console.log(authStatus);
  console.log(successMsg);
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

    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;

    if (!emailRegex.test(email)) {
      dispatch(loginFailed('Please enter a valid email'));
    } else {
      dispatch(forgotPassword(email));
    }
  };

  const handleEmail = (event: React.FocusEvent<HTMLInputElement>) => {
    let email = event.target.value;
    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    console.log(email);
    if (!emailRegex.test(email)) {
      console.log('hee');
      dispatch(loginFailed('Please enter a valid email'));
    } else {
      dispatch(clearError());
    }
  };

  return (
    <>
      <div className="mainBg-Section">
      <ImageLoader name="bg-main.jpg" className="fixedBg" />
        <div className="loginBg-shapes">
        <ImageLoader name="shape.svg" />
        </div>	
        <div className="loginConatiner">		
          <form className="loginSection" onSubmit={handleSubmit}>
              <h2 className="loginHead">Forgot Password?</h2>
              <p className="forgotInfo">Please, enter your email address, you will receive a link to create a new password via email.</p>
              <ul className="login-form">
                  <li>
                    <input 
                    className={
                      errorMsg 
                      ? `error-Danger`
                      : ''
                    } 
                    type="text" 
                    name="email"
                    placeholder="Email address" 
                    onBlur={handleEmail}
                  />

                  {errorMsg && (
                    <div className="tooltip-custom">
                      <ImageLoader className="closeIcon" name="cross-white.svg" />
                      <span className="tooltiptext">{errorMsg}</span>
                    </div>
                  )}
                  </li>
                  <li>
                    <Link to="/login" className="forgotPass" >Back to Login</Link>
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
