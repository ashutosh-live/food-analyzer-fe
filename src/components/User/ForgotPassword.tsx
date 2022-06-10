import { useEffect } from 'react';

import { logout } from '../../slices/auth';
import {
  clearError,
  forgotPassword,
  forgotPasswordFailed,
} from '../../slices/password';
import { useAppDispatch, useAppSelector } from '../../hooks';

import Copyright from '../Copyright';
import ImageLoader from '../ImageLoader';
import { Link, useNavigate } from 'react-router-dom';
import { validateEmail } from '../../utils/validation';
import { SERVICE_STATUS } from '../../utils/types';

const ForgotPassword = () => {
  const passwordStatus = useAppSelector((state) => state.password.status);
  const errorMsg = useAppSelector((state) => state.password.errorMsg);
  // const successMsg = useAppSelector((state) => state.auth.successMsg);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    // Update the document title using the browser API
    dispatch(logout());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = data.get('email') as string;

    if (!validateEmail(email)) {
      dispatch(forgotPasswordFailed('Please enter a valid email'));
    } else {
      dispatch(
        forgotPassword(email, () => {
          console.log('called');
          navigate('/verifyotp');
        })
      );
    }
  };

  const handleEmail = (event: React.FocusEvent<HTMLInputElement>) => {
    const email = event.target.value;
    if (!validateEmail(email)) {
      dispatch(forgotPasswordFailed('Please enter a valid email'));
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
            <p className="forgotInfo">
              Please, enter your email address, you will receive a link to
              create a new password via email.
            </p>
            <ul className="login-form">
              <li>
                <input
                  className={errorMsg ? `error-Danger` : ''}
                  type="text"
                  name="email"
                  placeholder="Email address"
                  onBlur={handleEmail}
                />

                {errorMsg && <p className="error-msz">{errorMsg}</p>}
              </li>
              <li>
                <Link to="/login" className="forgotPass">
                  Back to Login
                </Link>
              </li>
            </ul>
            <div className="btnSet">
              <button type="submit" className="btn btn-big">
                Send
                {passwordStatus === SERVICE_STATUS.INPROGRESS && (
                  <label>
                    <ImageLoader className="imgFirst" name="spin.svg" />
                  </label>
                )}
              </button>
            </div>
          </form>
          <Copyright />
        </div>
      </div>
    </>
  );
};

export default ForgotPassword;
