import { useLocation, Link } from 'react-router-dom';

import Logo from '../assets/logo.png';
import Profile from '../assets/profile-big.jpg';
import ArrowSVG from '../assets/arrow.svg';
import ProfileSVG from '../assets/profile.svg';
import ProfileGreenSVG from '../assets/profile-green.svg';
import LogoutSVG from '../assets/Logout.svg';
import LogoutGreenSVG from '../assets/Logout-green.svg';

// import { PATH_TITLE_MAP } from '../utils/constants';
import { useAppSelector, useAppDispatch } from '../hooks';
import { logout } from '../slices/auth';
import { SERVICE_STATUS } from '../utils/constants';

const HeaderBar = () => {
  const location = useLocation();

  const authStatus = useAppSelector((state) => state.auth.status);
  const userDetails = useAppSelector((state) => state.auth.userDetails);

  const dispatch = useAppDispatch();

  const handleClick = () => {
    dispatch(logout());
  };

  if (authStatus !== SERVICE_STATUS.SUCCESS || !userDetails) {
    return <p />;
  }

  return (
    <header>
      <div className="headerSection">
        <div className="container-fluid">
          <div className="row">
            <div className="col-xs-12 col-sm-12 col-md-9 col-lg-9 col-xl-9">
              <div className="header-left">
                <div className="logo-wrapper">
                  <Link to="/" title="">
                    <img src={Logo} alt="" />
                  </Link>
                </div>
                <ul className="nav-list">
                  <li
                    className={`list-item ${
                      location.pathname === '/plants-dashboard' ? 'active' : ''
                    }`}
                  >
                    <Link to="/plants-dashboard">Plants</Link>
                  </li>
                  <li
                    className={`list-item ${
                      location.pathname === '/additives-dashboard'
                        ? 'active'
                        : ''
                    }`}
                  >
                    <Link to="/additives-dashboard">Additives</Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-xs-12 col-sm-12 col-md-3 col-lg-3 col-xl-3">
              <div className="rightColoum">
                <div className="userInfo">
                  <Link to="/account">
                    <strong>{`${userDetails.firstName} ${userDetails.lastName}`}</strong>
                    <span>
                      <img
                        src={Profile}
                        className="img-fluid"
                        alt=""
                        title=""
                      />
                    </span>
                    <label>
                      <img
                        src={ArrowSVG}
                        className="img-fluid"
                        alt=""
                        title=""
                      />
                    </label>
                  </Link>
                  <ul className="showMenu">
                    <li>
                      <Link to="/profile">
                        <span>
                          <img
                            className="imgFirst img-fluid"
                            src={ProfileSVG}
                            alt=""
                            title=""
                          />
                          <img
                            className="imghover img-fluid"
                            src={ProfileGreenSVG}
                            alt=""
                            title=""
                          />
                        </span>
                        Profile
                      </Link>
                    </li>
                    <li>
                      <Link to="/" onClick={handleClick}>
                        <span>
                          <img
                            className="imgFirst img-fluid"
                            src={LogoutSVG}
                            alt=""
                            title=""
                          />
                          <img
                            className="imghover img-fluid"
                            src={LogoutGreenSVG}
                            alt=""
                            title=""
                          />
                        </span>
                        Logout
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default HeaderBar;
