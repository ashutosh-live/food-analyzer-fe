import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { getUserProfile, getRolesList } from '../../slices/user';
import ImageLoader from '../ImageLoader';
import Profile from './Profile';

const UserWrapper = () => {
  const userId = +(useParams().userId || 0);
  const dispatch = useAppDispatch();
  const profileRef = useRef();

  useEffect(() => {
    dispatch(getUserProfile(userId));
    dispatch(getRolesList());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId > 0]);

  const isProfile = location.pathname.includes('/profile');
  const isAddUser = !isProfile && userId === 0 ? true : false;

  const userDetails = useAppSelector((state) =>
    isProfile ? state.auth.userDetails : state.user.userDetails
  );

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
                    <button className="active btn btnNormal" onClick={() => {}}>
                      Save
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="profile-container">
          <Profile
            // ref={profileRef}
            userId={userId}
            isProfile={isProfile}
            isAddUser={isAddUser}
            userDetails={userDetails}
          />
        </div>
      </div>
    </section>
  );
};

export default UserWrapper;
