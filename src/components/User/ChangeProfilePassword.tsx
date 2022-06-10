import { useState } from 'react';

import { useAppDispatch } from '../../hooks';
import { changePassword } from '../../slices/password';
import { validatePassword } from '../../utils/validation';

const ChangeProfilePassword = () => {
  const dispatch = useAppDispatch();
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

  const onInputPasswordChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = event.target;
    setInputPassword((prev) => ({ ...prev, [name]: value }));
    validateInput(event);
  };

  const validateInput = (
    event:
      | React.ChangeEvent<HTMLInputElement>
      | React.FocusEvent<HTMLInputElement>
  ) => {
    const { name, value } = event.target;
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
              'Password and confirm password does not match.';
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
            stateObj['confirmPassword'] = 'Please enter confirm password.';
          } else if (
            inputPassword.newPassword &&
            value !== inputPassword.newPassword
          ) {
            stateObj['confirmPassword'] =
              'Password and confirm password does not match.';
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
    let isEmptyFound = false;

    Object.keys(inputPassword).map(function (key) {
      const errMsg = key.split(/(?=[A-Z])/);
      if (!inputPassword[key]) {
        isEmptyFound = true;
        setPasswordError((prevState) => ({
          ...prevState,
          [key]: `Please enter ${errMsg[0]} ${errMsg[1].toLowerCase()}.`,
        }));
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
            <label htmlFor="currentPassword">Current Password</label>
            <input
              type="text"
              name="currentPassword"
              value={inputPassword.currentPassword}
              onChange={onInputPasswordChange}
              onBlur={validateInput}
              className={
                passwordError && passwordError.currentPassword && 'error-Danger'
              }
            />
            {passwordError && passwordError.currentPassword && (
              <p className="error-msz">{passwordError.currentPassword}</p>
            )}
          </li>
          <li>
            <label htmlFor="newPassword">New Password</label>
            <input
              type="text"
              name="newPassword"
              value={inputPassword.newPassword}
              onChange={onInputPasswordChange}
              onBlur={validateInput}
              className={
                passwordError && passwordError.newPassword && 'error-Danger'
              }
            />
            {passwordError && passwordError.newPassword && (
              <p className="error-msz">{passwordError.newPassword}</p>
            )}
          </li>
          <li>
            <label htmlFor="confirmPassword">Confirm New Password</label>
            <input
              type="text"
              name="confirmPassword"
              value={inputPassword.confirmPassword}
              onChange={onInputPasswordChange}
              onBlur={validateInput}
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
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChangeProfilePassword;
