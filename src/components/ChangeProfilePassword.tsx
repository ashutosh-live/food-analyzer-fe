import { useState } from 'react';

import { useAppDispatch } from '../hooks';
import { changePassword } from '../slices/password';
import { validatePassword } from '../utils/validation';
import ImageLoader from './ImageLoader';

const ChangeProfilePassword = () => {
  const dispatch = useAppDispatch();
  const [input, setInput] = useState({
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
    setInput((prev) => ({ ...prev, [name]: value }));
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
          } else if (input.confirmPassword && value !== input.confirmPassword) {
            stateObj['confirmPassword'] =
              'Password and Confirm Password does not match.';
          } else {
            stateObj['confirmPassword'] = input.confirmPassword
              ? ''
              : passwordError && passwordError.confirmPassword;
          }

          stateObj['newPassword'] = validPass.passwordErrorMsg;
          if (input.currentPassword) {
            stateObj['currentPassword'] = '';
          }
          break;

        case 'confirmPassword':
          if (!value) {
            stateObj['confirmPassword'] = 'Please enter Confirm Password.';
          } else if (input.newPassword && value !== input.newPassword) {
            stateObj['confirmPassword'] =
              'Password and Confirm Password does not match.';
          }
          if (input.currentPassword) {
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

    Object.keys(input).map(function (key) {
      const errMsg = key.split(/(?=[A-Z])/);
      if (!input[key]) {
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

    const data = new FormData(event.currentTarget);
    const passwordObj = {
      currentPassword: data.get('currentPassword') as string,
      newPassword: data.get('newPassword') as string,
      confirmPassword: data.get('confirmPassword') as string,
    };
    dispatch(changePassword(passwordObj));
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
              value={input.currentPassword}
              onChange={onInputPasswordChange}
              onBlur={validateInput}
            />
            {passwordError && passwordError.currentPassword && (
              <div className="tooltip-custom">
                <ImageLoader className="closeIcon" name="cross-white.svg" />
                <span className="tooltiptext">
                  {passwordError.currentPassword}
                </span>
              </div>
            )}
          </li>
          <li>
            <label htmlFor="newPassword">New Password</label>
            <input
              type="text"
              name="newPassword"
              value={input.newPassword}
              onChange={onInputPasswordChange}
              onBlur={validateInput}
            />
            {passwordError && passwordError.newPassword && (
              <div className="tooltip-custom">
                <ImageLoader className="closeIcon" name="cross-white.svg" />
                <span className="tooltiptext">{passwordError.newPassword}</span>
              </div>
            )}
          </li>
          <li>
            <label htmlFor="confirmPassword">Confirm New Password</label>
            <input
              type="text"
              name="confirmPassword"
              value={input.confirmPassword}
              onChange={onInputPasswordChange}
              onBlur={validateInput}
            />
            {passwordError && passwordError.confirmPassword && (
              <div className="tooltip-custom">
                <ImageLoader className="closeIcon" name="cross-white.svg" />
                <span className="tooltiptext">
                  {passwordError.confirmPassword}
                </span>
              </div>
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
