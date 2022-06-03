import { useState } from 'react';

import { useAppDispatch, useAppSelector } from '../hooks';
import { changePassword, changePasswordFailed } from '../slices/password';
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

  const onInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setInput((prev) => ({
      ...prev,
      [name]: value,
    }));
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
            stateObj['currentPassword'] = "current password can't be empty.";
          }
          break;

        case 'newPassword':
          const alphabetRegExp = /(?=.*?[a-zA-Z])/;
          const digitsRegExp = /(?=.*?[0-9])/;
          const specialCharRegExp = /(?=.*?[@$.!%*#?&])/;
          const minLengthRegExp = /.{6,}/;
          const passwordLength = value.length;
          const alphabetPassword = alphabetRegExp.test(value);
          const digitsPassword = digitsRegExp.test(value);
          const specialCharPassword = specialCharRegExp.test(value);
          const minLengthPassword = minLengthRegExp.test(value);

          let errorMsg = '';
          if (passwordLength === 0) {
            errorMsg = 'Please enter Password.';
          } else if (!alphabetPassword) {
            errorMsg = 'At least one Alphabet';
          } else if (!digitsPassword) {
            errorMsg = 'At least one digit';
          } else if (!specialCharPassword) {
            errorMsg = 'At least one Special Character @$.!%*#?&';
          } else if (!minLengthPassword) {
            errorMsg = 'At least minumum 6 characters';
          } else if (input.confirmPassword && value !== input.confirmPassword) {
            stateObj['confirmPassword'] =
              'Password and Confirm Password does not match.';
          } else {
            stateObj['confirmPassword'] = input.confirmPassword
              ? ''
              : passwordError && passwordError.confirmPassword;
          }

          stateObj['newPassword'] = errorMsg;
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

    for (const key of Object.keys(input)) {
      let msg = '';

      switch (key) {
        case 'currentPassword':
          msg = 'current password';
          break;
        case 'newPassword':
          msg = 'new password';
          break;
        case 'confirmPassword':
          msg = 'confirm password';
          break;
        default:
          break;
      }
      if (!input[key]) {
        isEmptyFound = true;
        setPasswordError((prevState) => ({
          ...prevState,
          [key]: `${msg} can't be empty!`,
        }));
      }
    }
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
            <label>Old Password</label>
            <input
              type="text"
              name="currentPassword"
              value={input.currentPassword}
              onChange={onInputChange}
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
            <label>New Password</label>
            <input
              type="text"
              name="newPassword"
              value={input.newPassword}
              onChange={onInputChange}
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
            <label>Confirm New Password</label>
            <input
              type="text"
              name="confirmPassword"
              value={input.confirmPassword}
              onChange={onInputChange}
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
