import { useState } from 'react';

import { clearError, forgotPassword, resetPassword } from '../../slices/password';
import { useAppDispatch, useAppSelector } from '../../hooks';

import Copyright from '../Copyright';
import ImageLoader from '../ImageLoader';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { validateOTP, validatePassword } from '../../utils/validation';
import { SERVICE_STATUS } from '../../utils/types';

const VerifyOtp = () => {
  const errorMsg = useAppSelector((state) => state.password.errorMsg);
  const passwordStatus = useAppSelector((state) => state.password.status);
  const email = useAppSelector((state) => state.password.email);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const [inputResetPassword, setInputResetPassword] = useState({
    otp: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [resetPasswordError, setResetPasswordError] = useState({
    otp: '',
    newPassword: '',
    confirmPassword: '',
  });

  const onInputPasswordChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = event.target;
    setInputResetPassword((prev) => ({ ...prev, [name]: value }));
    validateResetPassInput(event);
  };

  const validateResetPassInput = (
    event:
      | React.ChangeEvent<HTMLInputElement>
      | React.FocusEvent<HTMLInputElement>
  ) => {
    if (errorMsg) {
      dispatch(clearError());
    }
    const { name, value } = event.target;
    setResetPasswordError((prev) => {
      const stateObj = { ...prev, [name]: '' };

      switch (name) {
        case 'otp':
          const validOtp = validateOTP(value);
          if (!validOtp.isValidOtp) {
            stateObj['otp'] = validOtp.otpError;
          }
          break;

        case 'newPassword':
          const validPass = validatePassword(value);
          if (!validPass.isValidPassword) {
            stateObj['newPassword'] = validPass.passwordErrorMsg;
          } else if (
            inputResetPassword.confirmPassword &&
            value !== inputResetPassword.confirmPassword
          ) {
            stateObj['confirmPassword'] =
              'Password and confirm password does not match.';
          } else {
            stateObj['confirmPassword'] = inputResetPassword.confirmPassword
              ? ''
              : resetPasswordError && resetPasswordError.confirmPassword;
          }

          stateObj['newPassword'] = validPass.passwordErrorMsg;
          if (inputResetPassword.otp) {
            stateObj['otp'] = '';
          }
          break;

        case 'confirmPassword':
          if (!value) {
            stateObj['confirmPassword'] = 'Please enter confirm password.';
          } else if (
            inputResetPassword.newPassword &&
            value !== inputResetPassword.newPassword
          ) {
            stateObj['confirmPassword'] =
              'Password and confirm password does not match.';
          }
          if (inputResetPassword.otp) {
            stateObj['otp'] = '';
          }
          break;

        default:
          break;
      }

      return stateObj;
    });
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    const otp = data.get('otp') as string;
    const newPassword = data.get('newPassword') as string;
    const confirmPassword = data.get('confirmPassword') as string;
    const resetDetails = {
      email,
      otp,
      newPassword,
      confirmPassword,
    };

    if (
      resetPasswordError.otp ||
      resetPasswordError.newPassword ||
      resetPasswordError.confirmPassword
    ) {
      return false;
    }

    dispatch(
      resetPassword(resetDetails, () => {
        navigate('/login');
      })
    );
  };

  const resendOtp = () => {
    dispatch(
      forgotPassword(email, () => {
        <Navigate to="/verifyotp" />;
      })
    );
  };

  if (!email || email == '') return <Navigate to="/login" replace={true} />;

  return (
    <div className="mainBg-Section">
      <ImageLoader name="bg-main.jpg" className="fixedBg" />
      <div className="loginBg-shapes">
        <ImageLoader name="shape.svg" />
      </div>
      <div className="loginConatiner verifyOtp">
        <form className="loginSection" onSubmit={handleSubmit}>
          <h2 className="loginHead">Reset Password</h2>
          <p className="forgotInfo">
            Please enter the OTP sent to your email {email}
          </p>
          <ul className="login-form">
            <li>
              {/* <label htmlFor="otp">Enter OTP</label> */}
              <input
                type="number"
                name="otp"
                placeholder="Enter OTP"
                onChange={onInputPasswordChange}
                onBlur={validateResetPassInput}
                className={
                  (errorMsg || resetPasswordError.otp) && 'error-Danger'
                }
              />
              {(resetPasswordError.otp || errorMsg) && (
                <p className="error-msz">
                  {resetPasswordError.otp || errorMsg}
                </p>
              )}
            </li>
            <li>
              {/* <label htmlFor="newPasssword">New Password</label> */}
              <input
                type="text"
                name="newPassword"
                placeholder="Enter New Password"
                onChange={onInputPasswordChange}
                onBlur={validateResetPassInput}
                className={
                  resetPasswordError &&
                  resetPasswordError.newPassword &&
                  'error-Danger'
                }
              />
              {resetPasswordError && resetPasswordError.newPassword && (
                <p className="error-msz">{resetPasswordError.newPassword}</p>
              )}
            </li>
            <li>
              {/* <label htmlFor="confirmPassword">Confirm Password</label> */}
              <input
                type="text"
                name="confirmPassword"
                placeholder="Re-enter New Password"
                onChange={onInputPasswordChange}
                onBlur={validateResetPassInput}
                className={
                  resetPasswordError &&
                  resetPasswordError.confirmPassword &&
                  'error-Danger'
                }
              />
              {resetPasswordError && resetPasswordError.confirmPassword && (
                <p className="error-msz">
                  {resetPasswordError.confirmPassword}
                </p>
              )}
            </li>
            <li>
              <Link to="#" onClick={() => resendOtp()} className="forgotPass">
                Resend OTP
              </Link>
            </li>
          </ul>
          <div className="btnSet">
            <button type="submit" className="btn btn-big">
              Confirm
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
  );
};

export default VerifyOtp;
