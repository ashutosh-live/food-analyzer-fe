import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { getUserProfile } from '../../slices/user';
import ImageLoader from '../ImageLoader';
import ChangeProfilePassword from './ChangeProfilePassword';
import Profile from './Profile';

const UserWrapper = () => {
  const userId = +(useParams().userId || 0);
  const [showAvatarBar, setShowAvatarBar] = useState(false);

  const hideAvatarBar = () => {
    showAvatarBar && setShowAvatarBar(false);
  };
  const dispatch = useAppDispatch();
  useEffect(() => {
    console.log(userId);
    userId > 0 && dispatch(getUserProfile(userId));
    // Update the document title using the browser API
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);
  const isProfile = location.pathname.includes('/profile');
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
              <li>{isProfile ? 'Profile' : userDetails?.name}</li>
            </ul>
          </div>
        </div>
        <div className="profile-container">
          <Profile
            userId={userId}
            isProfile={isProfile}
            hideAvatarBar={hideAvatarBar}
            userDetails={userDetails}
          />
          {isProfile && <ChangeProfilePassword hideAvatarBar={hideAvatarBar} />}
        </div>
      </div>
    </section>
  );
};

export default UserWrapper;
