import { useEffect, useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';

import { useAppSelector, useAppDispatch } from '../hooks';
import { clearError, login, loginFailed, logout } from '../slices/auth';
import { SERVICE_STATUS } from '../utils/types';

import Copyright from './Copyright';
import ImageLoader from './ImageLoader';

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
    let email = event.target.value;
    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;

    if (!emailRegex.test(email)) {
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
              {errorMsg && authStatus === SERVICE_STATUS.FAILED && (
                <div className="tooltip-custom">
                  <ImageLoader className="closeIcon" name="cross-white.svg" />
                  <span className="tooltiptext">{errorMsg}</span>
                </div>
              )}
            </li>
            <li>
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Password*"
                autoComplete="current-password"
              />
              <img
                onClick={passwordToggle}
                className="eye-icon"
                src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjIiIGhlaWdodD0iMTUiIHZpZXdCb3g9IjAgMCAyMiAxNSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEwLjk3NjUgMy4xMjVDMTAuNTc5OCAzLjEzMTQ3IDEwLjE4NjEgMy4xOTcyNCA5LjgwNzMzIDMuMzIwMzFDOS45ODI1NCAzLjY0MTkyIDEwLjA3NTggNC4wMDUwNCAxMC4wNzgzIDQuMzc1QzEwLjA3ODMgNC42NjIyNyAxMC4wMjQxIDQuOTQ2NzIgOS45MTg3NSA1LjIxMjEyQzkuODEzNDMgNS40Nzc1MiA5LjY1OTA2IDUuNzE4NjcgOS40NjQ0NSA1LjkyMThDOS4yNjk4NCA2LjEyNDkyIDkuMDM4OCA2LjI4NjA1IDguNzg0NTMgNi4zOTU5OUM4LjUzMDI2IDYuNTA1OTIgOC4yNTc3MyA2LjU2MjUgNy45ODI1MSA2LjU2MjVDNy42MjgwNyA2LjU1OTkzIDcuMjgwMTcgNi40NjI1NiA2Ljk3MjA1IDYuMjc5NjlDNi43Mjg5NSA3LjE1OTY5IDYuNzU3MjkgOC4wOTcyMSA3LjA1MzA0IDguOTU5NDdDNy4zNDg3OSA5LjgyMTcyIDcuODk2OTYgMTAuNTY1IDguNjE5OTEgMTEuMDg0QzkuMzQyODYgMTEuNjAzIDEwLjIwMzkgMTEuODcxNCAxMS4wODEyIDExLjg1MTNDMTEuOTU4NCAxMS44MzExIDEyLjgwNzMgMTEuNTIzMyAxMy41MDc3IDEwLjk3MTZDMTQuMjA4IDEwLjQxOTkgMTQuNzI0MyA5LjY1MjEyIDE0Ljk4MzQgOC43NzcxQzE1LjI0MjUgNy45MDIwOSAxNS4yMzEyIDYuOTY0MTcgMTQuOTUxMiA2LjA5NjJDMTQuNjcxMiA1LjIyODIzIDE0LjEzNjcgNC40NzQyMSAxMy40MjMzIDMuOTQwOTZDMTIuNzA5OSAzLjQwNzcgMTEuODUzOSAzLjEyMjI0IDEwLjk3NjUgMy4xMjVaTTIxLjYyNDUgNi45Mjk2OUMxOS41OTUgMi43OTY0OCAxNS41NzcxIDAgMTAuOTc2NSAwQzYuMzc1ODggMCAyLjM1Njg3IDIuNzk4NDQgMC4zMjg0NTkgNi45MzAwOEMwLjI0Mjg0NyA3LjEwNjg0IDAuMTk4MjQyIDcuMzAyMTMgMC4xOTgyNDIgNy41MDAyQzAuMTk4MjQyIDcuNjk4MjYgMC4yNDI4NDcgNy44OTM1NSAwLjMyODQ1OSA4LjA3MDMxQzIuMzU3OTkgMTIuMjAzNSA2LjM3NTg4IDE1IDEwLjk3NjUgMTVDMTUuNTc3MSAxNSAxOS41OTYxIDEyLjIwMTYgMjEuNjI0NSA4LjA2OTkyQzIxLjcxMDEgNy44OTMxNiAyMS43NTQ3IDcuNjk3ODcgMjEuNzU0NyA3LjQ5OThDMjEuNzU0NyA3LjMwMTc0IDIxLjcxMDEgNy4xMDY0NSAyMS42MjQ1IDYuOTI5NjlaTTEwLjk3NjUgMTMuMTI1QzcuMjg0NTUgMTMuMTI1IDMuODk5ODggMTAuOTc2NiAyLjA3MjA3IDcuNUMzLjg5OTg4IDQuMDIzNDQgNy4yODQxNyAxLjg3NSAxMC45NzY1IDEuODc1QzE0LjY2ODggMS44NzUgMTguMDUzMSA0LjAyMzQ0IDE5Ljg4MDkgNy41QzE4LjA1MzQgMTAuOTc2NiAxNC42Njg4IDEzLjEyNSAxMC45NzY1IDEzLjEyNVoiIGZpbGw9IiNCREJEQkQiLz4KPC9zdmc+Cg=="
                alt=""
              ></img>
            </li>
            <li>
              <Link to="/forgotPassword" className="forgotPass">
                Forgot Password?
              </Link>
            </li>
          </ul>
          {authStatus === SERVICE_STATUS.INPROGRESS && (
            <div className="spinner-border" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          )}

          <div className="btnSet">
            <button type="submit" className="btn btn-big">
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
