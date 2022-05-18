import { useLocation, Link } from 'react-router-dom';

import Logo from '../assets/logo.png';
import Profile from '../assets/profile-big.jpg';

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
                      <svg
                        width="10px"
                        height="6px"
                        viewBox="0 0 10 6"
                        version="1.1"
                        xmlns="http://www.w3.org/2000/svg"
                        xmlnsXlink="http://www.w3.org/1999/xlink"
                      >
                        <g
                          id="15-May"
                          stroke="none"
                          strokeWidth="1"
                          fill="none"
                          fillRule="evenodd"
                          strokeDasharray="0,0"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <g
                            id="Plant-Dashboard-Profile-option"
                            transform="translate(-1395.000000, -70.000000)"
                            fillRule="nonzero"
                            stroke="#6F767E"
                            strokeWidth="2"
                          >
                            <g
                              id="Group-14"
                              transform="translate(34.000000, 33.000000)"
                            >
                              <g
                                id="Group-2"
                                transform="translate(1194.500000, 16.000000)"
                              >
                                <path
                                  d="M175.5,22 L171.5,26 L167.5,22"
                                  id="Arrow-Down"
                                  transform="translate(171.500000, 24.000000) scale(1, -1) translate(-171.500000, -24.000000) "
                                ></path>
                              </g>
                            </g>
                          </g>
                        </g>
                      </svg>
                    </label>
                  </Link>
                  <ul className="showMenu">
                    <li>
                      <Link to="/profile">Profile</Link>
                    </li>
                    <li>
                      <Link to="/" onClick={handleClick}>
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
