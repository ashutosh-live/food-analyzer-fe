import ImageLoader from '../ImageLoader';
import { IMAGE_CATEGORY, SERVICE_STATUS, UserDetails } from '../../utils/types';
import { useEffect, useMemo, useState } from 'react';

import { useAppDispatch, useAppSelector } from '../../hooks';
import { updateProfile } from '../../slices/auth';
import {
  updateUserDetails,
  getUserProfile,
  getRolesList,
  addUser,
  userExist,
  updateUsersStatus,
} from '../../slices/user';
import {
  validateAddress,
  validateEmail,
  validateName,
  validatePhone,
} from '../../utils/validation';
import { USER_MSG } from '../../utils/messages';
import Select from 'react-select';
import { Link, useParams } from 'react-router-dom';
import { USER_STATUS } from '../../utils/constants';
import ConfirmModal from '../ConfirmModal';

const getInputProfile = (userDetails: Partial<UserDetails> | null) => {
  return {
    firstName: userDetails?.firstName || '',
    lastName: userDetails?.lastName || '',
    email: userDetails?.email || '',
    phone: userDetails?.phone || '',
    address: userDetails?.address || '',
    roleIds: userDetails?.roleIds || [],
    status: userDetails?.status,
    avatar: userDetails?.avatar || '',
  };
};

const Profile = () => {
  const dispatch = useAppDispatch();
  const authUserId = useAppSelector((state) =>
    state.auth.userDetails?.id != undefined ? state.auth.userDetails?.id : 0
  );
  const userId = +(useParams().userId || 0);
  const isProfile = location.pathname.includes('/profile');
  const isAddUser = location.pathname.includes('/add-user');
  const userDetails = useAppSelector((state) =>
    isProfile ? state.auth.userDetails : state.user.userDetails
  );
  const { rolesLookUp, isUserExist } = useAppSelector((state) => state.user);
  const [showAvatarBar, setShowAvatarBar] = useState(false);
  const [isShowConfirmModel, setShowConfirmModel] = useState(false);
  const [isEmailInputActive, setEmailInputActive] = useState(false);
  const [userStatusModal, setUserStatusModal] = useState({
    value: '',
    label: '',
  });
  const [inputProfile, setInputProfile] = useState(
    getInputProfile(userDetails)
  );
  const profileStatus = useAppSelector((state) =>
    isProfile ? state.auth.profileStatus : state.user.status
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
    roleIds: '',
  });
  useEffect(() => {
    dispatch(getUserProfile(userId));
    dispatch(getRolesList());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId > 0]);

  const hideAvatarBar = () => {
    showAvatarBar && setShowAvatarBar(false);
  };
  useEffect(() => {
    setInputProfile(getInputProfile(userDetails));
    setCurrentAvatar(userDetails?.avatar || 'no-image.png');
    isAddUser && setInputProfile((prev) => ({ ...prev, ['status']: 1 }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userDetails]);

  const onInputProfileChange = (
    event:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    const { name } = event.target;
    let value = event.target.value.replaceAll(/\s+/g, ' ');
    if (name === 'phone') {
      value = event.target.value.replace(/\D/, '');
    }
    setInputProfile((prev) => ({ ...prev, [name]: value }));
    validateProfileInput(name, value);
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const validateProfileInput = (
    name: string,
    value: any,
    fromProfileUpdate = false,
    onInputBlur = false
  ) => {
    if (
      fromProfileUpdate &&
      name !== 'status' &&
      name !== 'roleIds' &&
      name !== 'avatar'
    ) {
      value = value.toString().trim();
    }
    setProfileError((prev) => {
      const stateObj = { ...prev, [name]: '' };
      isEmailInputActive && setEmailInputActive(false);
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
        case 'roleIds':
          if (!value.length) {
            stateObj['roleIds'] = 'Please select atleast one role';
          }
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
      validateProfileInput(
        key,
        inputProfile[key as keyof typeof inputProfile],
        true,
        false
      );
    });
    if (
      !inputProfile['firstName'].trim() ||
      !inputProfile['email'] ||
      !inputProfile.roleIds.length
    ) {
      return false;
    }
    if (
      profileError &&
      (profileError.firstName ||
        profileError.lastName ||
        profileError.phone ||
        profileError.address)
    ) {
      return false;
    }
    isAddUser
      ? dispatch(addUser(inputProfile))
      : isProfile && userId === 0
      ? dispatch(updateProfile(inputProfile, authUserId))
      : dispatch(updateUserDetails(inputProfile, userId));
  };

  const handleChangeAvatar = (avatar: string) => {
    if (avatar != userDetails?.avatar) {
      if (!isAddUser) {
        const updateDetails = {
          avatar: avatar,
          userId: !isProfile ? userId : authUserId,
        };
        isProfile && userId === 0
          ? dispatch(updateProfile(updateDetails, authUserId))
          : dispatch(updateUserDetails(updateDetails, userId));
      }
      setInputProfile((prev) => ({ ...prev, ['avatar']: avatar }));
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
    validateProfileInput(selectID, updateRoleIds);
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

  const handleCustomStatusChange = (
    selectID: string,
    selectedOption: string
  ) => {
    setInputProfile((prev) => ({ ...prev, [selectID]: selectedOption }));
  };
  const handleConfirmModal = () => {
    dispatch(
      updateUsersStatus({ status: { value: userStatusModal.value } }, [
        { id: userId },
      ])
    );
    handleCustomStatusChange('status', userStatusModal.value);
    setShowConfirmModel(false);
  };
  const handleCancelModal = () => {
    setShowConfirmModel(false);
  };
  const handleChooseStatus = (value: string, label: string) => {
    setUserStatusModal((prev) => ({
      ...prev,
      ['value']: value,
      ['label']: label,
    }));
    setShowConfirmModel(true);
  };

  const customStyles = {
    multiValueRemove: (provided: object, state: any) => ({
      ...provided,
      color: state.isSelected ? 'red' : 'white',
    }),
  };
  return (
    <section className="middle-wrapper">
      <div className="container-fluid">
        <form onSubmit={handleProfileUpdate}>
          <div className="row">
            <div className="col-xs-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">
              <ul className="breadcrumb-div">
                <li>
                  <Link to="/">
                    <ImageLoader className="imgFirst" name="home.svg" />
                  </Link>
                </li>
                <li>
                  {isProfile
                    ? 'Profile'
                    : isAddUser
                    ? 'Add User'
                    : userDetails?.firstName}
                </li>
              </ul>
            </div>
            <div className="col-xs-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">
              <div className="main-title">
                <h1>
                  {isProfile
                    ? 'Edit Profile'
                    : isAddUser
                    ? 'Add User'
                    : 'Edit User'}
                </h1>
                <div className="rightPanel">
                  <ul className="action-btn">
                    <li>
                      <button
                        className="btn active btnNormal"
                        type="submit"
                        disabled={profileStatus === SERVICE_STATUS.INPROGRESS}
                      >
                        Save profile
                      </button>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="profile-container">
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
                      <span
                        onClick={() => setShowAvatarBar(false)}
                        aria-hidden="true"
                      >
                        <ImageLoader name="closeCart.png" />
                      </span>
                      <ul className="avatar-profile">{avatarList}</ul>
                    </div>
                  ) : null}
                </div>
                {!isProfile && (
                  <div className="userStatus">
                    <ul className="statusDropdown">
                      <li>
                        <span
                          className={
                            USER_STATUS.find((obj) => {
                              return obj.value == inputProfile.status;
                            })?.className || ''
                          }
                        >
                          {USER_STATUS.find((obj) => {
                            return obj.value == inputProfile.status;
                          })?.label || ''}
                        </span>
                        {!isAddUser && (
                          <ol className="chooseValue">
                            {USER_STATUS.map((option) => {
                              return option.value != inputProfile.status ? (
                                <li key={option.value}>
                                  <Link
                                    to="#"
                                    onClick={() =>
                                      handleChooseStatus(
                                        option.value,
                                        option.label
                                      )
                                    }
                                  >
                                    {option.label}
                                  </Link>
                                </li>
                              ) : (
                                ''
                              );
                            })}
                          </ol>
                        )}
                      </li>
                    </ul>
                  </div>
                )}
              </div>
              <div className="profileForm">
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
                    <label htmlFor="email">
                      Email *
                      {profileStatus !== SERVICE_STATUS.INPROGRESS &&
                        isAddUser &&
                        isEmailInputActive && (
                          <strong className="spiner">
                            <ImageLoader
                              className="imgFirst"
                              name="spin.svg"
                              alt=""
                              title=""
                            />
                          </strong>
                        )}
                    </label>

                    <input
                      type="text"
                      name="email"
                      value={inputProfile.email}
                      onChange={onInputProfileChange}
                      onFocus={hideAvatarBar}
                      readOnly={!isAddUser}
                      onBlur={(e) =>
                        validateProfileInput(
                          e.target.name,
                          e.target.value,
                          false,
                          true
                        )
                      }
                      className={
                        profileError && profileError.email && 'error-Danger'
                      }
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
                      className={
                        profileError && profileError.phone && 'error-Danger'
                      }
                    />
                    {profileError && profileError.phone && (
                      <p className="error-msz">{profileError.phone}</p>
                    )}
                  </li>
                  <li
                    className={
                      profileError && profileError.roleIds
                        ? 'roles-error-msg'
                        : ''
                    }
                  >
                    <label htmlFor="roleIds">Roles *</label>
                    <Select
                      name="roleIds"
                      options={rolesLookUp}
                      isMulti
                      value={rolesLookUp.filter(
                        (obj) =>
                          inputProfile.roleIds &&
                          inputProfile.roleIds.includes(obj?.value)
                      )}
                      onChange={(selectedOption) =>
                        handleSelectChange('roleIds', selectedOption)
                      }
                      isDisabled={isProfile}
                      styles={customStyles}
                    />
                    {profileError && profileError.roleIds && (
                      <p className="error-msz">{profileError.roleIds}</p>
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
              </div>
            </div>
          </div>
        </form>
      </div>
      {isShowConfirmModel && (
        <ConfirmModal
          isShowModal
          handleCancel={handleCancelModal}
          handleConfirm={handleConfirmModal}
          message={`Are you sure you want to change status as ${userStatusModal.label}`}
        />
      )}
    </section>
  );
};

export default Profile;
