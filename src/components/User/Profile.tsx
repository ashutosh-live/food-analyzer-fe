import ImageLoader from '../ImageLoader';
import { IMAGE_CATEGORY, SERVICE_STATUS, UserDetails } from '../../utils/types';
import { useEffect, useMemo, useState } from 'react';

import { useAppDispatch, useAppSelector } from '../../hooks';
import { updateProfile } from '../../slices/auth';
import { updateUserDetails } from '../../slices/user';
import {
  validateAddress,
  validateEmail,
  validateName,
  validatePhone,
} from '../../utils/validation';
import { USER_MSG } from '../../utils/messages';
import Select from 'react-select';

interface ProfileProp {
  hideAvatarBar: VoidFunction;
  userId: number;
  isProfile: boolean;
  isAddUser: boolean;
  userDetails: Partial<UserDetails>;
}
const getInputProfile = (userDetails: Partial<UserDetails>) => {
  return {
    firstName: userDetails?.firstName || '',
    lastName: userDetails?.lastName || '',
    email: userDetails?.email || '',
    phone: userDetails?.phone || '',
    address: userDetails?.address || '',
    roleIds: userDetails?.roleIds || [],
  };
};

const Profile = ({
  userId,
  isProfile,
  isAddUser,
  userDetails,
}: ProfileProp) => {
  const dispatch = useAppDispatch();
  const authUserId = useAppSelector((state) => state.auth.userDetails?.id);
  const { rolesLookUp } = useAppSelector((state) => state.user);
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
    email: '',
    phone: '',
    address: '',
  });

  const hideAvatarBar = () => {
    showAvatarBar && setShowAvatarBar(false);
  };
  useEffect(() => {
    setInputProfile(getInputProfile(userDetails));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userDetails]);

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

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const validateProfileInput = (name: string, value: any) => {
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
        case 'email':
          const validEmail = validateEmail(value);
          if (!validEmail) {
            stateObj['email'] = USER_MSG.INVALID_EMAIL;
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
    Object.keys(inputProfile).map((key) => {
      if (!inputProfile[key as keyof typeof inputProfile]) {
        validateProfileInput(
          key,
          inputProfile[key as keyof typeof inputProfile]
        );
      }
    });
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
      : dispatch(updateUserDetails(inputProfile, userId));
  };

  const handleChangeAvatar = (avatar: string) => {
    if (avatar != userDetails?.avatar) {
      const updateDetails = {
        avatar: avatar,
        userId: !isProfile ? userId : authUserId,
      };
      isProfile && userId === 0
        ? dispatch(updateProfile(updateDetails))
        : dispatch(updateUserDetails(updateDetails, userId));
      setCurrentAvatar(avatar);
    }
  };

  const handleSelectChange = (
    selectID: string,
    selectedOption: [{ value: string; label: string }]
  ) => {
    const updateRoleIds: number[] = [];
    selectedOption.map((option) => updateRoleIds.push(+option.value));
    setInputProfile((prev) => ({ ...prev, [selectID]: updateRoleIds }));
  };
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
        {!isProfile && (
          <div className="userStatus">
            <Select
              name="status"
              options={[
                { value: 0, label: 'Inactive' },
                { value: 1, label: 'Active' },
                { value: 2, label: 'Deleted' },
              ]}
              value={'1'}
            />
          </div>
        )}
      </div>
      <div className="profileForm">
        <form onSubmit={handleProfileUpdate}>
          <ul className="profile-Listing">
            <li className="colHalf">
              <label htmlFor="firstName">First Name *</label>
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
              <label htmlFor="email">Email *</label>

              <input
                type="text"
                name="email"
                value={inputProfile.email}
                onChange={onInputProfileChange}
                onFocus={hideAvatarBar}
                readOnly={!isAddUser}
                onBlur={(e) =>
                  validateProfileInput(e.target.name, e.target.value)
                }
                className={profileError && profileError.email && 'error-Danger'}
              />
              {profileError && profileError.email && (
                <p className="error-msz">{profileError.email}</p>
              )}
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
              <label htmlFor="roleIds">Roles *</label>
              <Select
                name="roleIds"
                options={rolesLookUp}
                isMulti
                value={rolesLookUp.filter(
                  (obj) =>
                    inputProfile.roleIds &&
                    inputProfile.roleIds.includes(obj.value)
                )}
                onChange={(selectedOption) =>
                  handleSelectChange('roleIds', selectedOption)
                }
                isDisabled={isProfile}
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
