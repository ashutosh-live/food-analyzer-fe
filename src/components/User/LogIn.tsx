import { useEffect, useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';

import { useAppSelector, useAppDispatch } from '../../hooks';
import { clearError, login, logout } from '../../slices/auth';
import { USER_MSG } from '../../utils/messages';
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
  const [inputLoginError, setInputLoginError] = useState({
    email: '',
    password: '',
  });
  const [inputLogin, setInputLogin] = useState({
    email: '',
    password: '',
  });

  const authStatus = useAppSelector((state) => state.auth.status);
  const errorMsg = useAppSelector((state) => state.auth.errorMsg);

  const onLoginInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    if (errorMsg) {
      dispatch(clearError());
    }
    setInputLogin((prev) => ({ ...prev, [name]: value }));
    validateLoginInput(name, value);
  };

  const validateLoginInput = (name: string, value: string) => {
    setInputLoginError((prev) => {
      const stateObj = { ...prev, [name]: '' };
      switch (name) {
        case 'email':
          if (!value) {
            stateObj['email'] = USER_MSG.ENTER_EMAIL;
          } else if (!validateEmail(value)) {
            stateObj['email'] = USER_MSG.INVALID_EMAIL;
          }
          break;

        case 'password':
          if (!value) {
            stateObj['password'] = USER_MSG.ENTER_PASSWORD;
          }
          break;

        default:
          break;
      }

      return stateObj;
    });
  };

  useEffect(() => {
    // Update the document title using the browser API
    dispatch(logout());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    let isEmptyFound = false;

    Object.keys(inputLogin).map((key) => {
      if (!inputLogin[key as keyof typeof inputLogin]) {
        isEmptyFound = true;
        validateLoginInput(key, inputLogin[key as keyof typeof inputLogin]);
      }
    });

    if (!isEmptyFound && !inputLoginError.email && !inputLoginError.password) {
      dispatch(
        login(inputLogin.email, inputLogin.password, () => {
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

  const passwordToggle = () => {
    setShowPassword(!showPassword);
  };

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
                onChange={onLoginInputChange}
                className={
                  authStatus === SERVICE_STATUS.FAILED &&
                  (errorMsg.code == 'AUTH0005' ||
                    errorMsg.code == 'AUTH0008' ||
                    errorMsg.code == 'AUTH0003' ||
                    inputLoginError.email)
                    ? `error-Danger`
                    : ''
                }
                type="text"
                name="email"
                placeholder="Email*"
                autoComplete="email"
              />
              {authStatus === SERVICE_STATUS.FAILED &&
                (errorMsg.code == 'AUTH0005' ||
                  errorMsg.code == 'AUTH0008' ||
                  errorMsg.code == 'AUTH0003' ||
                  inputLoginError.email) && (
                  <p className="error-msz">
                    {errorMsg.code == 'AUTH0003'
                      ? "Failed to log in. This user don't have access for Food Analyser"
                      : errorMsg.message || inputLoginError.email}
                  </p>
                )}
            </li>
            <li>
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                onChange={onLoginInputChange}
                placeholder="Password*"
                autoComplete="current-password"
                className={
                  authStatus === SERVICE_STATUS.FAILED &&
                  (errorMsg.code == 'AUTH0006' || inputLoginError.password)
                    ? `error-Danger`
                    : ''
                }
              />
              {authStatus === SERVICE_STATUS.FAILED &&
                (errorMsg.code == 'AUTH0006' || inputLoginError.password) && (
                  <p className="error-msz">
                    {errorMsg.message || inputLoginError.password}
                  </p>
                )}
              <strong aria-hidden onClick={passwordToggle}>
                <ImageLoader className="eye-icon" name="eye.svg" />
              </strong>
            </li>
            <li>
              <Link to="/forgotPassword" className="forgotPass">
                Forgot Password?
              </Link>
            </li>
          </ul>

          <div className="btnSet">
            <button
              type="submit"
              className="btn btn-big"
              disabled={authStatus === SERVICE_STATUS.INPROGRESS}
            >
              Log In
            </button>
          </div>
        </form>
        <Copyright />
      </div>
    </>
  );
};

export default SignIn;
