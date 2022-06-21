import { useState } from 'react';

import { useAppDispatch, useAppSelector } from '../../hooks';
import { changePassword } from '../../slices/password';
import { SERVICE_STATUS } from '../../utils/types';
import { validatePassword } from '../../utils/validation';
import ImageLoader from '../ImageLoader';

const ChangeProfilePassword = ({ hideAvatarBar }) => {
  const dispatch = useAppDispatch();
  const passwordStatus = useAppSelector((state) => state.password.status);
  const [inputPassword, setInputPassword] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [passwordError, setPasswordError] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);

  const onInputPasswordChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = event.target;
    setInputPassword((prev) => ({ ...prev, [name]: value }));
    validateInput(name, value);
  };

  const validateInput = (name: string, value: string) => {
    setPasswordError((prev) => {
      const stateObj = { ...prev, [name]: '' };

      switch (name) {
        case 'currentPassword':
          if (!value) {
            stateObj['currentPassword'] = 'Please enter current password';
          }
          break;

        case 'newPassword':
          const validPass = validatePassword(value);
          if (!validPass.isValidPassword) {
            stateObj['newPassword'] = validPass.passwordErrorMsg;
          } else if (
            inputPassword.confirmPassword &&
            value !== inputPassword.confirmPassword
          ) {
            stateObj['confirmPassword'] =
              'Password and confirm password does not match';
          } else {
            stateObj['confirmPassword'] = inputPassword.confirmPassword
              ? ''
              : passwordError && passwordError.confirmPassword;
          }

          stateObj['newPassword'] = validPass.passwordErrorMsg;
          if (inputPassword.currentPassword) {
            stateObj['currentPassword'] = '';
          }
          break;

        case 'confirmPassword':
          if (!value) {
            stateObj['confirmPassword'] = 'Please confirm password';
          } else if (
            inputPassword.newPassword &&
            value !== inputPassword.newPassword
          ) {
            stateObj['confirmPassword'] =
              'Password and confirm password does not match';
          }
          if (inputPassword.currentPassword) {
            stateObj['currentPassword'] = '';
          }
          break;

        default:
          break;
      }

      return stateObj;
    });
  };

  const handleChangePassword = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    hideAvatarBar();
    let isEmptyFound = false;

    Object.keys(inputPassword).map((key) => {
      if (!inputPassword[key as keyof typeof inputPassword]) {
        isEmptyFound = true;
        validateInput(key, inputPassword[key as keyof typeof inputPassword]);
      }
    });

    if (isEmptyFound) return false;

    if (
      passwordError &&
      (passwordError.currentPassword ||
        passwordError.newPassword ||
        passwordError.confirmPassword)
    ) {
      return false;
    }

    dispatch(changePassword(inputPassword));
  };

  return (
    <div className="profileCol-right">
      <form onSubmit={handleChangePassword}>
        <h2>Change Password</h2>
        <ul className="profile-Listing">
          <li>
            <label htmlFor="currentPassword">Current Password *</label>
            <input
              type="password"
              name="currentPassword"
              onChange={onInputPasswordChange}
              onFocus={hideAvatarBar}
              onBlur={(e) => validateInput(e.target.name, e.target.value)}
              className={
                passwordError && passwordError.currentPassword && 'error-Danger'
              }
            />
            {passwordError && passwordError.currentPassword && (
              <p className="error-msz">{passwordError.currentPassword}</p>
            )}
          </li>
          <li>
            <label htmlFor="newPassword">New Password *</label>
            <input
              type={showPassword ? 'text' : 'password'}
              name="newPassword"
              onChange={onInputPasswordChange}
              onFocus={hideAvatarBar}
              onBlur={(e) => validateInput(e.target.name, e.target.value)}
              className={
                passwordError && passwordError.newPassword && 'error-Danger'
              }
            />
            <label
              className="eyeIcon"
              onClick={() => setShowPassword(!showPassword)}
            >
              <ImageLoader className="eye-icon" name="eye.svg" />
            </label>
            {passwordError && passwordError.newPassword && (
              <p className="error-msz">{passwordError.newPassword}</p>
            )}
          </li>
          <li>
            <label htmlFor="confirmPassword">Confirm New Password *</label>
            <input
              type="password"
              name="confirmPassword"
              onFocus={hideAvatarBar}
              onChange={onInputPasswordChange}
              onBlur={(e) => validateInput(e.target.name, e.target.value)}
              className={
                passwordError && passwordError.confirmPassword && 'error-Danger'
              }
            />
            {passwordError && passwordError.confirmPassword && (
              <p className="error-msz">{passwordError.confirmPassword}</p>
            )}
          </li>
        </ul>
        <div className="profile-action-btn MT69">
          <button className="btn btnSmall" value="" type="submit">
            Update Password
            {passwordStatus === SERVICE_STATUS.INPROGRESS && (
              <div className="spiner">
                <ImageLoader className="imgFirst" name="spin.svg" />
              </div>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChangeProfilePassword;
