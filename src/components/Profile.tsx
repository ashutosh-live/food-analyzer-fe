import ImageLoader from './ImageLoader';
import { IMAGE_CATEGORY } from '../utils/types';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';

import { useAppDispatch, useAppSelector } from '../hooks';
import { changePassword, changePasswordFailed } from '../slices/password';
import { updateProfile } from '../slices/auth';

const Profile = () => {
  
  const dispatch = useAppDispatch();
  const userDetails = useAppSelector((state) => state.auth.userDetails);
  const passErrorMsg = useAppSelector((state) => state.password.passwordErrors ? state.password.passwordErrors : '');

  const [showAvatarBar, setShowAvatarBar] = useState(false);
  const [currentAvatar, setCurrentAvatar] = useState(
    userDetails?.avatar || 'type_1.png'
  );

  const [input, setInput] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [passwordError, setPasswordError] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })

 //toast defined
  const notify = (message: string, type: string = 'default') => toast(message, {type: type});
  

  const onInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setInput(prev => ({
      ...prev,
      [name]: value
    }));
    validateInput(event);
  }
 
  const validateInput = (event: React.ChangeEvent<HTMLInputElement> | React.FocusEvent<HTMLInputElement>) => {
    let { name, value } = event.target;
    setPasswordError(prev => {
      const stateObj = { ...prev, [name]: "" };
    
      switch (name) {
        case "currentPassword":
          if (!value) {
            stateObj['currentPassword'] = "current password can't be empty.";
          }
          break;

        case "newPassword":
          const alphabetRegExp      = /(?=.*?[a-zA-Z])/;
          const digitsRegExp        = /(?=.*?[0-9])/;
          const specialCharRegExp   = /(?=.*?[@$.!%*#?&])/;
          const minLengthRegExp     = /.{6,}/;
          const passwordLength      = value.length;
          const alphabetPassword    = alphabetRegExp.test(value);
          const digitsPassword      = digitsRegExp.test(value);
          const specialCharPassword = specialCharRegExp.test(value);
          const minLengthPassword   = minLengthRegExp.test(value);

          let errorMsg ="";
          if(passwordLength===0){
              errorMsg="Please enter Password.";
          } else if(!alphabetPassword){
              errorMsg="At least one Alphabet";
          } else if(!digitsPassword){
              errorMsg="At least one digit";
          } else if(!specialCharPassword){
              errorMsg="At least one Special Character @$.!%*#?&";
          } else if(!minLengthPassword){
              errorMsg="At least minumum 6 characters";
          } else if (input.confirmPassword && value !== input.confirmPassword) {
              stateObj["confirmPassword"] = "Password and Confirm Password does not match.";
          } else {
              stateObj["confirmPassword"] = input.confirmPassword ? "" : passwordError && passwordError.confirmPassword;
          } 

          stateObj['newPassword'] = errorMsg;
          if(input.currentPassword){
            stateObj['currentPassword'] = ''
          }
          break;

        case "confirmPassword":
          if (!value) {
            stateObj['confirmPassword'] = "Please enter Confirm Password.";
          } else if (input.newPassword && value !== input.newPassword) {
            stateObj['confirmPassword'] = "Password and Confirm Password does not match.";
          }
          if(input.currentPassword){
            stateObj['currentPassword'] = ''
          }
          break;

        default:
          break;
      }

    return stateObj;
  });
    
  }

  function setAvatar(avatarName: string) {
    setCurrentAvatar(avatarName);      
  }

  const handleProfileUpdate = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const userDetails = {
      'firstName': data.get('firstName') as string,
      'lastName': data.get('lastName') as string,
      'phone': data.get('phone') as number | string,
      'address': data.get('address') as string,
    };
    setShowAvatarBar(false);
    dispatch(updateProfile(userDetails));
  };

  const handleChangePassword = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    let isEmptyFound = false;

    for (let key of Object.keys(input)) {
      let msg = '';
      
      switch(key){
        case 'currentPassword':
          msg = 'current password'
          break;
        case 'newPassword':
          msg = 'new password'
          break;
        case 'confirmPassword':
          msg = 'confirm password'
          break;
        default:
          break;
      } 
      if(!input[key]){
        isEmptyFound =  true;
        setPasswordError(prevState => ({
          ...prevState,
          [key] : `${msg} can't be empty!`
       }));
      } 
    }
    if(isEmptyFound) return false;
    
    if(passwordError && 
      (passwordError.currentPassword || passwordError.newPassword || passwordError.confirmPassword)){
        return false;
    }

    const data = new FormData(event.currentTarget);
    const passwordObj = {
      currentPassword: data.get('currentPassword') as string,
      newPassword: data.get('newPassword') as string,
      confirmPassword: data.get('confirmPassword') as string,
    };
    notify('submitting', 'success');
    dispatch(changePassword(passwordObj));
    
  };

  const avatarList = [];

  /* need to optimise and fix this code */
  for (let i = 1; i <= 16; i++) {
    avatarList.push(
      <li key={i} onClick={() => setAvatar(`type_${i}.png`)}>
        <ImageLoader
          name={`type_${i}.png`}
          category={IMAGE_CATEGORY.AVATAR64}
          className="img-fluid"
        />
      </li>
    );
  }

  useEffect(() => {
    if(currentAvatar != userDetails?.avatar){
      const updateDetails = {'avatar' : currentAvatar};
      dispatch(updateProfile(updateDetails));
    }
    // Update the document title using the browser API
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentAvatar]);

  return (
    <section className="middle-wrapper">
      <div className="container-fluid">
        <div className="row">
          <div className="col-xs-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">
            <ul className="breadcrumb-div">
              <li>
                <Link to="/plants">
                  <ImageLoader className="imgFirst" name="home.svg" />
                </Link>
              </li>
              <li>Profile</li>
            </ul>
          </div>
        </div>
        <div className="profile-container">
          <div className="profileCol-left">
            <div className="profileFullSection">
              <div className="profile-image">
                <span onClick={() => setShowAvatarBar(!showAvatarBar)}>
                  <ImageLoader
                    name={currentAvatar}
                    category={IMAGE_CATEGORY.AVATAR128}
                    className="img-fluid current-avatar"
                  />
                </span>

                {showAvatarBar ? (
                  <div className="avatarBlock">
                    <label onClick={() => setShowAvatarBar(false)}>
                      <ImageLoader name="closeCart.png" />
                    </label>
                    <ul className="avatar-profile">{avatarList}</ul>
                  </div>
                ) : null}
              </div>
            </div>
            <form onSubmit={handleProfileUpdate}>
              <ul className="profile-Listing">
                <li className="colHalf">
                  <label>First name</label>
                  <input
                    type="text"
                    name="firstName"
                    defaultValue={userDetails?.firstName || ''}
                  />
                </li>
                <li className="colHalf">
                  <label>Last name</label>
                  <input
                    type="text"
                    name="lastName"
                    defaultValue={userDetails?.lastName || ''}
                  />
                </li>
                <li className="colHalf">
                  <label>Email</label>
                  <input
                    type="text"
                    name="email"
                    defaultValue={userDetails?.email || ''}
                    readOnly
                  />
                </li>
                <li className="colHalf">
                  <label>Phone</label>
                  <input
                    type="number"
                    name="phone"
                    defaultValue={userDetails?.phone || ''}
                  />
                </li>
                <li>
                  <label>Address</label>
                  <textarea
                    name="address"
                    defaultValue={userDetails?.address || ''}
                  ></textarea>
                </li>
              </ul>
              <div className="profile-action-btn">
                <button className="btn btnSmall" type="submit">
                  Save profile
                </button>
              </div>
            </form>
          </div>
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
                  { passwordError && passwordError.currentPassword &&
                    <div className="tooltip-custom">
                      <ImageLoader className="closeIcon" name="cross-white.svg" />
                      <span className="tooltiptext">{passwordError.currentPassword}</span>
                    </div>
                  }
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
                  { passwordError && passwordError.newPassword &&
                    <div className="tooltip-custom">
                      <ImageLoader className="closeIcon" name="cross-white.svg" />
                      <span className="tooltiptext">{passwordError.newPassword}</span>
                    </div>
                  }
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
                  { passwordError && passwordError.confirmPassword &&
                    <div className="tooltip-custom">
                      <ImageLoader className="closeIcon" name="cross-white.svg" />
                      <span className="tooltiptext">{passwordError.confirmPassword}</span>
                    </div>
                  }
                </li>
              </ul>
              <div className="profile-action-btn MT69">
                <button className="btn btnSmall" value="" type="submit">
                  Update Password
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <ToastContainer autoClose={3000}/>
    </section>
  );
};

export default Profile;
