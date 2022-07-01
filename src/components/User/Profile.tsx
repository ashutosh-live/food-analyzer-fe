import ImageLoader from '../ImageLoader';
import { IMAGE_CATEGORY, SERVICE_STATUS, UserDetails } from '../../utils/types';
import { useEffect, useMemo, useState } from 'react';

import { useAppDispatch, useAppSelector } from '../../hooks';
import { updateProfile } from '../../slices/auth';
import { getUserProfile, updateUserDetails } from '../../slices/user';
import {
  validateAddress,
  validateName,
  validatePhone,
} from '../../utils/validation';
import { USER_MSG } from '../../utils/messages';
import Select from 'react-select';
import { USER_ROLE_OPTIONS } from '../../utils/constants';

interface ProfileProp {
  hideAvatarBar: VoidFunction;
  userId: number;
  isProfile: boolean;
  userDetails: Partial<UserDetails>;
}
const getInputProfile = (userDetails: Partial<UserDetails>) => {
  return {
    firstName: userDetails?.firstName || '',
    lastName: userDetails?.lastName || '',
    phone: userDetails?.phone || '',
    address: userDetails?.address || '',
    userId: userDetails?.id || 0,
  };
};

const Profile = ({
  hideAvatarBar,
  userId,
  isProfile,
  userDetails,
}: ProfileProp) => {
  const dispatch = useAppDispatch();
  const authUserId = useAppSelector((state) => state.auth.userDetails?.id);
  const profileStatus = useAppSelector((state) =>
    isProfile ? state.auth.profileStatus : state.user.profileStatus
  );

  const [showAvatarBar, setShowAvatarBar] = useState(false);
  const [inputProfile, setInputProfile] = useState(
    getInputProfile(userDetails)
  );

  const [currentAvatar, setCurrentAvatar] = useState(
    userDetails?.avatar || 'no-image.png'
  );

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
    let value =
      name === 'address' ? event.target.value : event.target.value.trim();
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
          if (!validlastName.isNameValid) {
            stateObj['lastName'] = validlastName.nameError;
          }
          break;

        case 'phone':
          const validPhone = validatePhone(value);
          if (!validPhone.isValidPhone) {
            stateObj['phone'] = validPhone.phoneError;
          }
          break;

        case 'address':
          const validAddress = validateAddress(value);
          if (!validAddress.isAddressValid) {
            stateObj['address'] = validAddress.addressError;
          }
          break;

        default:
          break;
      }

      return stateObj;
    });
  };

  const handleProfileUpdate = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    setShowAvatarBar(false);
    const isEmptyFound = false;

    Object.keys(inputProfile).map((key) => {
      if (!inputProfile[key as keyof typeof inputProfile]) {
        // isEmptyFound = true;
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
    isProfile && userId === 0
      ? dispatch(updateProfile(inputProfile))
      : dispatch(updateUserDetails(inputProfile));
  };

  const handleChangeAvatar = (avatar: string) => {
    if (avatar != userDetails?.avatar) {
      const updateDetails = {
        avatar: avatar,
        userId: !isProfile ? userId : authUserId,
      };
      isProfile && userId === 0
        ? dispatch(updateProfile(updateDetails))
        : dispatch(updateUserDetails(updateDetails));
      setCurrentAvatar(avatar);
    }
  };

  const userRoles = (() => {
    const roles = [];
    userDetails.roleIds?.map((value) => {
      roles.push({
        value: value,
        label: value,
      });
    });
    return roles;
  })();

  const avatarList = useMemo(() => {
    const avatarElement = [];
    for (let i = 1; i <= 16; i++) {
      avatarElement.push(
        <li
          aria-hidden="true"
          key={i}
          onClick={() => handleChangeAvatar(`type_${i}.png`)}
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
  }, [userDetails]);
  return (
    <div className="profileCol-left">
      <div className="profileFullSection">
        <div className="profile-image">
          <span
            onClick={() => setShowAvatarBar(!showAvatarBar)}
            aria-hidden="true"
          >
            <ImageLoader
              name={currentAvatar}
              category={IMAGE_CATEGORY.AVATAR128}
              className="img-fluid current-avatar"
            />
          </span>

          {showAvatarBar ? (
            <div className="avatarBlock">
              <span onClick={() => setShowAvatarBar(false)} aria-hidden="true">
                <ImageLoader name="closeCart.png" />
              </span>
              <ul className="avatar-profile">{avatarList}</ul>
            </div>
          ) : null}
        </div>
      </div>
      <div className="profileForm">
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
                value={userDetails?.email || ''}
                readOnly
                onChange={onInputProfileChange}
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
                className={profileError && profileError.phone && 'error-Danger'}
              />
              {profileError && profileError.phone && (
                <p className="error-msz">{profileError.phone}</p>
              )}
            </li>
            <li>
              <label>Select roles</label>
              <Select
                name="roles"
                options={USER_ROLE_OPTIONS}
                isMulti={true}
                defaultValue={userRoles}
              />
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
    </div>
  );
};

export default Profile;
