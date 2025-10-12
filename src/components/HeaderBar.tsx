import { useLocation, Link } from 'react-router-dom';

import ImageLoader from './ImageLoader';

import { useAppSelector, useAppDispatch } from '../hooks';
import { logout } from '../slices/auth';
import { SERVICE_STATUS, IMAGE_CATEGORY } from '../utils/types';
import { checkPermission } from '../utils/common';
import {
  ADMIN_ROUTE_PERMISSION,
  GENE_ROUTE_PERMISSION,
  REPORT_ROUTE_PERMISSION,
} from '../utils/constants';
import { hotjar } from 'react-hotjar';

const HeaderBar = () => {
  const location = useLocation();
  const authStatus = useAppSelector((state) => state.auth.status);
  const userDetails = useAppSelector((state) => state.auth.userDetails);
  const authRoles = useAppSelector((state) => state.auth?.authRolesLabel);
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
                    <ImageLoader name="deepBio2.png" height="100%" width="100%"/>
                  </Link>
                </div>

                <ul className="nav-list">
                  <li className={`list-item ${location.pathname.includes('/plants') ? 'active' : ''}`}  >
                    <Link to="/plants">Big Database</Link>
                    <ul className="subDropdown-Menu">
                      <li><Link to="/plants">Plants</Link> </li>
                      <li><Link to="/additives">Additives</Link></li>
                      <li><Link to="/additive-assignment">Additive Assignment</Link></li>
                      <li><Link to="/animal-based">Animal Based</Link></li>
                      <li><Link to="/ultra-processed">Ultraprocessed</Link></li>
                      <li><Link to="/Protein">Proteins</Link></li>
                      <li><Link to="/Gene">Genes</Link></li>
                      <li><Link to="/vector">Vectors</Link></li>
                      <li><Link to="/microbial-strains">Microbial Strains</Link></li>
                    </ul>
                  </li>

                  <li className={`list-item ${location.pathname.includes('/plants') ? 'active' : ''}`}  >
                    <Link to="/plants">Settings & Manuals</Link>
                    <ul className="subDropdown-Menu">
                      <li><Link to="/reports">Reports</Link> </li>
                      <li><Link to="/users">Users</Link></li>
                      <li><Link to="/#">Users Manuals</Link></li>
                    </ul>
                  </li>

                  <li className={`list-item ${location.pathname.includes('/plants') ? 'active' : ''}`}  >
                    <Link to="/plants">Research Tools</Link>
                    <ul className="subDropdown-Menu">
                      <li><Link to="/smartSearch">Primary Search</Link></li>
                      <li><Link to="/secondarySearch">Secondary Search</Link></li>
                    </ul>
                  </li>
                   <li className={`list-item ${location.pathname.includes('/plants') ? 'active' : ''}`}  >
                    <Link to="/plants">PF Lab</Link>
                    <ul className="subDropdown-Menu">
                       <li><Link to="/PfToolRepository">PF Tool Repository</Link></li>
                      <li><Link to="/strains">Strain Identification</Link></li>
                      <li><Link to="#">Genetic Engineering</Link></li>
                      <li><Link to="#">Process Optimization</Link></li>
                      <li><Link to="#">Proposal Writing</Link></li>
                      <li><Link to="#">IP & Compliance</Link></li>
                    </ul>
                  </li>

                  {/*
                  <li
                    className={`list-item ${location.pathname.includes('/plants') ? 'active' : ''
                      }`}
                  >
                    <Link to="/plants">Plants</Link>
                  </li>
                  <li
                    className={`list-item ${location.pathname.includes('/additives') ? 'active' : ''
                      }`}
                  >
                    <Link to="/additives">Additives</Link>
                  </li>
                  <li
                    className={`list-item ${location.pathname.includes('/additive-assignment')
                        ? 'active'
                        : ''
                      }`}
                  >
                    <Link to="/additive-assignment">Additives Assignment</Link>
                  </li>
                  <li
                    className={`list-item ${location.pathname.includes('/animal-based')
                        ? 'active'
                        : ''
                      }`}
                  >
                    <Link to="/animal-based">Animal Based</Link>
                  </li>
                  <li
                    className={`list-item ${location.pathname.includes('/ultra-processed')
                        ? 'active'
                        : ''
                      }`}
                  >
                    <Link to="/ultra-processed">Ultra Processed</Link>
                  </li>
                  {checkPermission(REPORT_ROUTE_PERMISSION, authRoles) && (
                    <li
                      className={`list-item ${location.pathname.includes('/reports') ? 'active' : ''
                        }`}
                    >
                      <Link to="/reports">Reports</Link>
                    </li>
                  )}
                  {checkPermission(ADMIN_ROUTE_PERMISSION, authRoles) && (
                    <li
                      className={`list-item ${location.pathname.includes('/users') ? 'active' : ''
                        }`}
                    >
                      <Link to="/users">Users</Link>
                    </li>
                  )}
                  {checkPermission(GENE_ROUTE_PERMISSION, authRoles) && (
                    <li
                      className={`list-item ${location.pathname.includes('/Gene') ? 'active' : ''
                        }`}
                    >
                      <Link to="/Gene">Gene</Link>
                    </li>
                  )}
                  {checkPermission(GENE_ROUTE_PERMISSION, authRoles) && (
                    <li
                      className={`list-item ${location.pathname.includes('/Protein') ? 'active' : ''
                        }`}
                    >
                      <Link to="/Protein">Protein</Link>
                    </li>
                  )}
                  {checkPermission(GENE_ROUTE_PERMISSION, authRoles) && (
                    <li
                      className={`list-item ${location.pathname.includes('/vector') ? 'active' : ''
                        }`}
                    >
                      <Link to="/vector">Vector</Link>
                    </li>
                  )}
                  {checkPermission(GENE_ROUTE_PERMISSION, authRoles) && (
                    <li
                      className={`list-item ${location.pathname.includes('/microbial-strains')
                          ? 'active'
                          : ''
                        }`}
                    >
                      <Link to="/microbial-strains">Microbial Strains</Link>
                    </li>
                  )}
                  <li
                    className={`list-item ${location.pathname.includes('/fara') ? 'active' : ''
                      }`}
                  >
                    <Link to="/fara">FARA</Link>
                  </li>
                  <li
                    className={`list-item ${location.pathname.includes('/smartSearch') ? 'active' : ''
                      }`}
                  >
                    <Link to="/smartSearch">Smart Search</Link>
                  </li>
                  <li
                    className={`list-item ${location.pathname.includes('/secondarySearch') ? 'active' : ''
                      }`}
                  >
                    <Link to="/secondarySearch">Secondary Search</Link>
                  </li>
                  <li
                    className={`list-item ${location.pathname.includes('/strains') ? 'active' : ''
                      }`}
                  >
                    <Link to="/strains">Strains</Link>
                  </li>
                  */}
                </ul>
              </div>
            </div>
            <div className="col-xs-12 col-sm-12 col-md-3 col-lg-3 col-xl-3">
              <div className="rightColoum">
                <div className="userInfo">
                  <Link to="#">
                    <strong>{`${userDetails.firstName} ${userDetails.lastName || ''
                      }`}</strong>
                    <span>
                      <ImageLoader
                        name={userDetails?.avatar || 'no-image.png'}
                        category={IMAGE_CATEGORY.AVATAR128}
                        className="img-fluid"
                      />
                    </span>
                    <label htmlFor="arrow">
                      <ImageLoader name="arrow.svg" className="img-fluid" />
                    </label>
                  </Link>
                  <ul className="showMenu">
                    <li>
                      <Link to="/profile">
                        <span>
                          <ImageLoader
                            className="imgFirst img-fluid"
                            name="profile.svg"
                          />
                          <ImageLoader
                            className="imghover img-fluid"
                            name="profile-green.svg"
                          />
                        </span>
                        Profile
                      </Link>
                    </li>
                    <li>
                      <Link to="/change-password">
                        <span>
                          <ImageLoader
                            className="imgFirst img-fluid"
                            name="password.png"
                          />
                          <ImageLoader
                            className="imghover img-fluid"
                            name="password-green.png"
                          />
                        </span>
                        Change Password
                      </Link>
                    </li>
                    <li>
                      <Link to="/" onClick={handleClick}>
                        <span>
                          <ImageLoader
                            className="imgFirst img-fluid"
                            name="Logout.svg"
                          />
                          <ImageLoader
                            className="imghover img-fluid"
                            name="Logout-green.svg"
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
