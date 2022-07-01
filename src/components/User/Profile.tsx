import ImageLoader from '../ImageLoader';
import { IMAGE_CATEGORY, SERVICE_STATUS } from '../../utils/types';
import { Link } from 'react-router-dom';
import { useEffect, useMemo, useState } from 'react';

import { useAppDispatch, useAppSelector } from '../../hooks';
import { updateProfile } from '../../slices/auth';
import ChangeProfilePassword from './ChangeProfilePassword';
import {
  validateAddress,
  validateName,
  validatePhone,
} from '../../utils/validation';
import { USER_MSG } from '../../utils/messages';

const Profile = () => {
  const dispatch = useAppDispatch();
  const userDetails = useAppSelector((state) => state.auth.userDetails);
  const profileStatus = useAppSelector((state) => state.auth.profileStatus);

  const [showAvatarBar, setShowAvatarBar] = useState(false);
  const [currentAvatar, setCurrentAvatar] = useState(
    userDetails?.avatar || 'no-image.png'
  );

  const [inputProfile, setInputProfile] = useState({
    firstName: userDetails?.firstName || '',
    lastName: userDetails?.lastName || '',
    phone: userDetails?.phone || '',
    address: userDetails?.address || '',
  });

  const [profileError, setProfileError] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    address: '',
  });

  const onInputProfileChange = (
    event:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    const { name } = event.target;
    let value = event.target.value.trim();
    if (name === 'phone') {
      value = event.target.value.replace(/\D/, '');
    }
    setInputProfile((prev) => ({ ...prev, [name]: value }));
    validateProfileInput(name, value);
  };

  const validateProfileInput = (name: string, value: string) => {
    setProfileError((prev) => {
      const stateObj = { ...prev, [name]: '' };

      switch (name) {
        case 'firstName':
          const validFirstName = validateName(value);
          if (!value) {
            stateObj['firstName'] = USER_MSG.ENTER_FIRST_NAME;
          } else if (!validFirstName.isNameValid) {
            stateObj['firstName'] = validFirstName.nameError;
          }
          break;

        case 'lastName':
          const validlastName = validateName(value);
          if (!value) {
            stateObj['lastName'] = USER_MSG.ENTER_LAST_NAME;
          } else if (!validlastName.isNameValid) {
            stateObj['lastName'] = validlastName.nameError;
          }
          break;

        case 'phone':
          const validPhone = validatePhone(value);
          if (!value) {
            stateObj['phone'] = USER_MSG.ENTER_PHONE;
          } else if (!validPhone.isValidPhone) {
            stateObj['phone'] = validPhone.phoneError;
          }
          break;

        case 'address':
          const validAddress = validateAddress(value);
          if (!value) {
            stateObj['address'] = USER_MSG.ENTER_ADDRESS;
          } else if (!validAddress.isAddressValid) {
            stateObj['address'] = validAddress.addressError;
          }
          break;

        default:
          break;
      }

      return stateObj;
    });
  };

  const setAvatar = (avatarName: string) => {
    setCurrentAvatar(avatarName);
  };
  const hideAvatarBar = () => {
    showAvatarBar && setShowAvatarBar(false);
  };
  const handleProfileUpdate = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setShowAvatarBar(false);
    let isEmptyFound = false;

    Object.keys(inputProfile).map((key) => {
      if (!inputProfile[key as keyof typeof inputProfile]) {
        isEmptyFound = true;
        validateProfileInput(
          key,
          inputProfile[key as keyof typeof inputProfile]
        );
      }
    });

    if (isEmptyFound) return false;
    if (
      profileError &&
      (profileError.firstName ||
        profileError.lastName ||
        profileError.phone ||
        profileError.address)
    ) {
      return false;
    }
    dispatch(updateProfile(inputProfile));
  };

  const avatarList = useMemo(() => {
    const avatarElement = [];
    for (let i = 1; i <= 16; i++) {
      avatarElement.push(
        <li
          aria-hidden="true"
          key={i}
          onClick={() => setAvatar(`type_${i}.png`)}
        >
          <ImageLoader
            name={`type_${i}.png`}
            category={IMAGE_CATEGORY.AVATAR64}
            className="img-fluid"
          />
        </li>
      );
    }
    return avatarElement;
  }, []);

  useEffect(() => {
    if (
      currentAvatar != 'no-image.png' &&
      currentAvatar !== userDetails?.avatar
    ) {
      const updateDetails = { avatar: currentAvatar };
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
                <Link to="/">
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
                  <label htmlFor="firstName">First name *</label>
                  <input
                    type="text"
                    name="firstName"
                    onChange={onInputProfileChange}
                    value={inputProfile.firstName}
                    onFocus={hideAvatarBar}
                    onBlur={(e) =>
                      validateProfileInput(e.target.name, e.target.value)
                    }
                    className={
                      profileError && profileError.firstName && 'error-Danger'
                    }
                  />
                  {profileError && profileError.firstName && (
                    <p className="error-msz">{profileError.firstName}</p>
                  )}
                </li>
                <li className="colHalf">
                  <label htmlFor="lastName">Last name</label>
                  <input
                    type="text"
                    name="lastName"
                    onChange={onInputProfileChange}
                    onFocus={hideAvatarBar}
                    value={inputProfile.lastName}
                    onBlur={(e) =>
                      validateProfileInput(e.target.name, e.target.value)
                    }
                    className={
                      profileError && profileError.lastName && 'error-Danger'
                    }
                  />
                  {profileError && profileError.lastName && (
                    <p className="error-msz">{profileError.lastName}</p>
                  )}
                </li>
                <li className="colHalf">
                  <label htmlFor="email">Email</label>
                  <input
                    type="text"
                    name="email"
                    defaultValue={userDetails?.email || ''}
                    readOnly
                  />
                </li>
                <li className="colHalf">
                  <label htmlFor="phone">Phone</label>
                  <input
                    type="text"
                    name="phone"
                    onChange={onInputProfileChange}
                    onFocus={hideAvatarBar}
                    value={inputProfile.phone}
                    onBlur={(e) =>
                      validateProfileInput(e.target.name, e.target.value)
                    }
                    className={
                      profileError && profileError.phone && 'error-Danger'
                    }
                  />
                  {profileError && profileError.phone && (
                    <p className="error-msz">{profileError.phone}</p>
                  )}
                </li>
                <li>
                  <label htmlFor="address">Address</label>
                  <textarea
                    name="address"
                    onChange={onInputProfileChange}
                    onFocus={hideAvatarBar}
                    value={inputProfile.address}
                    onBlur={(e) =>
                      validateProfileInput(e.target.name, e.target.value)
                    }
                    className={
                      profileError && profileError.address && 'error-Danger'
                    }
                  ></textarea>
                  {profileError && profileError.address && (
                    <p className="error-msz">{profileError.address}</p>
                  )}
                </li>
              </ul>
              <div className="profile-action-btn">
                <button
                  className="btn btnSmall"
                  type="submit"
                  disabled={profileStatus === SERVICE_STATUS.INPROGRESS}
                >
                  Save profile
                </button>
              </div>
            </form>
          </div>
          <ChangeProfilePassword hideAvatarBar={hideAvatarBar} />
        </div>
      </div>
    </section>
  );
};

export default Profile;
