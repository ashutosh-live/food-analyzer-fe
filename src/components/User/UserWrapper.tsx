import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ImageLoader from '../ImageLoader';
import ChangeProfilePassword from './ChangeProfilePassword';
import Profile from './Profile';

const UserWrapper = () => {
  const userId = +(useParams().userId || 0);
  console.log(userId);
  const [showAvatarBar, setShowAvatarBar] = useState(false);
  const hideAvatarBar = () => {
    showAvatarBar && setShowAvatarBar(false);
  };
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
          <Profile userId={userId} hideAvatarBar={hideAvatarBar} />
          <ChangeProfilePassword hideAvatarBar={hideAvatarBar} />
        </div>
      </div>
    </section>
  );
};

export default UserWrapper;
