import ImageLoader from './ImageLoader';
import { IMAGE_CATEGORY } from '../utils/types';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

import { useAppDispatch, useAppSelector } from '../hooks';
import { updateProfile } from '../slices/auth';

const Profile = () => {
  useEffect(() => {
    // Update the document title using the browser API
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const dispatch = useAppDispatch();
  const userDetails = useAppSelector((state) => state.auth.userDetails);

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
      avatar: currentAvatar,
    };
    dispatch(updateProfile(userDetails));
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
                    <span onClick={() => setShowAvatarBar(!showAvatarBar)}>
                      <ImageLoader name="closeCart.png" />
                    </span>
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
            <h2>Change Password</h2>
            <ul className="profile-Listing">
              <li>
                <label>Old Password</label>
                <input type="text" name="" />
              </li>
              <li>
                <label>New Password</label>
                <input type="text" name="" />
              </li>
              <li>
                <label>Confirm New Password</label>
                <input type="text" name="" />
              </li>
            </ul>
            <div className="profile-action-btn">
              <button className="btn btnSmall" value="" type="button">
                Update Password
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Profile;
