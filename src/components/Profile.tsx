import ImageLoader from './ImageLoader';
import { IMAGE_CATEGORY } from '../utils/types';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

import { useAppDispatch, useAppSelector } from '../hooks';
import { updateProfile } from '../slices/auth';
import ChangeProfilePassword from './ChangeProfilePassword';

const Profile = () => {
  const dispatch = useAppDispatch();
  const userDetails = useAppSelector((state) => state.auth.userDetails);
  const passErrorMsg = useAppSelector((state) =>
    state.password.passwordErrors ? state.password.passwordErrors : ''
  );

  const [showAvatarBar, setShowAvatarBar] = useState(false);
  const [currentAvatar, setCurrentAvatar] = useState(
    userDetails?.avatar || 'type_1.png'
  );

  function setAvatar(avatarName: string) {
    setCurrentAvatar(avatarName);
  }

  const handleProfileUpdate = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const userDetails = {
      firstName: data.get('firstName') as string,
      lastName: data.get('lastName') as string,
      phone: data.get('phone') as number | string,
      address: data.get('address') as string,
    };
    setShowAvatarBar(false);
    dispatch(updateProfile(userDetails));
  };

  const avatarList = [];

  /* need to optimise and fix this code */
  for (let i = 1; i <= 16; i++) {
    avatarList.push(
      <li aria-hidden="true" key={i} onClick={() => setAvatar(`type_${i}.png`)}>
        <ImageLoader
          name={`type_${i}.png`}
          category={IMAGE_CATEGORY.AVATAR64}
          className="img-fluid"
        />
      </li>
    );
  }

  useEffect(() => {
    if (currentAvatar != userDetails?.avatar) {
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
                  <label htmlFor="firstName">First name</label>
                  <input
                    type="text"
                    name="firstName"
                    defaultValue={userDetails?.firstName || ''}
                  />
                </li>
                <li className="colHalf">
                  <label htmlFor="lastName">Last name</label>
                  <input
                    type="text"
                    name="lastName"
                    defaultValue={userDetails?.lastName || ''}
                  />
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
                    type="number"
                    name="phone"
                    defaultValue={userDetails?.phone || ''}
                  />
                </li>
                <li>
                  <label htmlFor="address">Address</label>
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
          <ChangeProfilePassword />
        </div>
      </div>
    </section>
  );
};

export default Profile;
