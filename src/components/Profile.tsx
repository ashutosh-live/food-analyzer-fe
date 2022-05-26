import ImageLoader from './ImageLoader';
import { IMAGE_CATEGORY } from '../utils/types';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';

import { useAppSelector } from '../hooks';

const Profile = () => {
  useEffect(() => {
    // Update the document title using the browser API
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const userDetails = useAppSelector((state) => state.auth.userDetails);

  return (
    <section className="middle-wrapper">
      <div className="container-fluid">
        <div className="row">
          <div className="col-xs-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">
            <ul className="breadcrumb-div">
              <li>
                <Link to="/plants-dashboard">
                  <ImageLoader className="imgFirst" name="home.svg" />
                </Link>
              </li>
              <li>Profile</li>
            </ul>
          </div>
          <div className="col-xs-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">
            <div className="main-title">
              <h1>
                {userDetails?.firstName || ''} {userDetails?.lastName || ''}
              </h1>
              <div className="rightPanel">
                <ul className="action-btn">
                  <li>
                    <Link to="#" className="active">
                      Save profile
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="profile-container">
          <div className="row">
            <div className="col-md-6">
              <div className="profileCol-left">
                <div className="profile-image">
                  <span>
                    <ImageLoader
                      name="type_1.png"
                      category={IMAGE_CATEGORY.AVATAR128}
                      className="img-fluid"
                    />
                  </span>
                </div>
                <ul className="profile-Listing">
                  <li className="colHalf">
                    <label>First name</label>
                    <input
                      type="text"
                      name=""
                      defaultValue={userDetails?.firstName || ''}
                    />
                  </li>
                  <li className="colHalf">
                    <label>Last name</label>
                    <input
                      type="text"
                      name=""
                      defaultValue={userDetails?.lastName || ''}
                    />
                  </li>
                  <li className="colHalf">
                    <label>Email</label>
                    <input
                      type="text"
                      name=""
                      defaultValue={userDetails?.email || ''}
                    />
                  </li>
                  <li className="colHalf">
                    <label>Phone</label>
                    <input
                      type="text"
                      name=""
                      defaultValue={userDetails?.phone || ''}
                    />
                  </li>
                  <li>
                    <label>Address</label>
                    <textarea
                      defaultValue={userDetails?.address || ''}
                    ></textarea>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-md-5">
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
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Profile;
