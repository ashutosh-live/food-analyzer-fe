import { useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';

import Copyright from './Copyright';
import ImageLoader from './ImageLoader';
import { useAppSelector, useAppDispatch } from '../hooks';
import { login, loginFailed, logout } from '../slices/auth';
import { SERVICE_STATUS } from '../utils/types';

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
              <input type="text" name="email" placeholder="Email*" />
              <div className="tooltip-custom">
                <ImageLoader className="closeIcon" name="cross-white.svg" />
                <span className="tooltiptext">Wrong Email</span>
				    	</div>
            </li>
            <li>
              <input type="password" name="password" placeholder="Password*" />
              <div className="tooltip-custom">
                <ImageLoader className="closeIcon" name="cross-white.svg" />
                <span className="tooltiptext">Wrong Password</span>
				    	</div>
              <Link to="/forgotPassword" className="forgotPass">
                Forgot Password?
              </Link>
            </li>
            <li>
              <div className="checkbox">
                <input type="checkbox" name="" id="one" />
                <label htmlFor="one">Remember Me</label>
              </div>
            </li>
          </ul>
          {authStatus === SERVICE_STATUS.INPROGRESS && (
            <div className="spinner-border" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          )}
          {errorMsg && authStatus === SERVICE_STATUS.FAILED && (
            <div className="alert-danger" role="alert">
              {errorMsg}!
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
