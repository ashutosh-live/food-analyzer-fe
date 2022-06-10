import { useEffect, useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';

import { useAppSelector, useAppDispatch } from '../../hooks';
import { clearError, login, loginFailed, logout } from '../../slices/auth';
import { SERVICE_STATUS } from '../../utils/types';
import { validateEmail } from '../../utils/validation';

import Copyright from '../Copyright';
import ImageLoader from '../ImageLoader';

//moved user files to user folder

type LocationState = {
  from: {
    pathname: string;
  };
};

const SignIn = () => {
  const dispatch = useAppDispatch();

  const navigate = useNavigate();
  const location = useLocation();

  const from = (location.state as LocationState)?.from?.pathname || '/';
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    // Update the document title using the browser API
    dispatch(logout());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = data.get('email') as string;
    const password = data.get('password') as string;
    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;

    if (!emailRegex.test(email)) {
      dispatch(loginFailed('Please enter a valid email'));
    } else if (password === '') {
      dispatch(loginFailed('Please enter a passsword'));
    } else {
      dispatch(
        login(email, password, () => {
          // Send them back to the page they tried to visit when they were
          // redirected to the login page. Use { replace: true } so we don't create
          // another entry in the history stack for the login page.  This means that
          // when they get to the protected page and click the back button, they
          // won't end up back on the login page, which is also really nice for the
          // user experience.
          navigate(from, { replace: true });
        })
      );
    }
  };

  const handleEmail = (event: React.FocusEvent<HTMLInputElement>) => {
    const email = event.target.value;
    if (!validateEmail(email)) {
      dispatch(loginFailed('Please enter a valid email'));
    } else {
      dispatch(clearError());
    }
  };

  const passwordToggle = () => {
    setShowPassword(!showPassword);
  };

  const authStatus = useAppSelector((state) => state.auth.status);
  const errorMsg = useAppSelector((state) => state.auth.errorMsg);

  return (
    <>
      <ImageLoader name="bg-main.jpg" className="fixedBg" />
      <div className="loginBg-shapes">
        <ImageLoader name="shape.svg" />
      </div>
      <div className="loginConatiner">
        <form className="loginSection" onSubmit={handleSubmit}>
          <h2 className="loginHead">Sign In</h2>
          <ul className="login-form">
            <li>
              <input
                onBlur={handleEmail}
                className={
                  errorMsg && authStatus === SERVICE_STATUS.FAILED
                    ? `error-Danger`
                    : ''
                }
                type="text"
                name="email"
                placeholder="Email*"
                autoComplete="email"
              />
            </li>
            <li>
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Password*"
                autoComplete="current-password"
                className={
                  errorMsg && authStatus === SERVICE_STATUS.FAILED
                    ? `error-Danger`
                    : ''
                }
              />
              {errorMsg && authStatus === SERVICE_STATUS.FAILED && (
                <p className="error-msz">Invalid Credentials</p>
              )}
              <label htmlFor="eye-icon" onClick={passwordToggle}>
                <ImageLoader className="eye-icon" name="eye.svg" />
              </label>
            </li>
            <li>
              <Link to="/forgotPassword" className="forgotPass">
                Forgot Password?
              </Link>
            </li>
          </ul>

          <div className="btnSet">
            <button type="submit" className="btn btn-big">
              Log In
              {authStatus === SERVICE_STATUS.INPROGRESS && (
                <label>
                  <ImageLoader className="imgFirst" name="spin.svg" />
                </label>
              )}
            </button>
          </div>
        </form>
        <Copyright />
      </div>
    </>
  );
};

export default SignIn;
