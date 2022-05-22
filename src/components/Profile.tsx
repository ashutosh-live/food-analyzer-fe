import ImageLoader from './ImageLoader';
import { IMAGE_CATEGORY } from '../utils/types';

const Profile = () => {
  return (
    <section className="middle-wrapper">
      <div className="container-fluid">
        <div className="row">
          <div className="col-xs-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">
            <ul className="breadcrumb-div">
              <li>
                <a href="javascript:void(0);">
                  <svg
                    width="18px"
                    height="15px"
                    viewBox="0 0 18 15"
                    version="1.1"
                    xmlns="http://www.w3.org/2000/svg"
                    xmlnsXlink="http://www.w3.org/1999/xlink"
                  >
                    <g
                      id="15-May"
                      stroke="none"
                      stroke-width="1"
                      fill="none"
                      fill-rule="evenodd"
                    >
                      <g
                        id="Plant-Dashboard-Detail"
                        transform="translate(-34.000000, -155.000000)"
                        fill="#6EB724"
                        fill-rule="nonzero"
                      >
                        <g
                          id="iconfinder_Home_4476910"
                          transform="translate(34.000000, 155.000000)"
                        >
                          <path
                            d="M17.9498747,8.98814256 C17.853044,9.22292835 17.6185986,9.37649661 17.35836,9.37560115 L15.4295077,9.37560115 L15.4295077,14.3750668 C15.4283783,14.7197522 15.14118,14.9989023 14.7865569,15 L11.5718031,15 L11.5718031,10.6254676 C11.5718031,9.24490325 10.4203676,8.12573474 9,8.12573474 C7.57963238,8.12573474 6.42819692,9.24490325 6.42819692,10.6254676 L6.42819692,15 L3.21344308,15 C2.85882003,14.9989023 2.57162169,14.7197522 2.57049231,14.3750668 L2.57049231,9.37560115 L0.641640003,9.37560115 C0.381401407,9.37649661 0.146956011,9.22292835 0.0501252952,8.98814256 C-0.0503070162,8.75539381 0.0029351089,8.48678611 0.185144957,8.30696537 L8.54350495,0.182833699 C8.79616083,-0.0609445664 9.20383917,-0.0609445664 9.45649505,0.182833699 L17.814855,8.30696537 C17.9970649,8.48678611 18.050307,8.75539381 17.9498747,8.98814256 Z"
                            id="Path"
                          ></path>
                        </g>
                      </g>
                    </g>
                  </svg>
                </a>
              </li>
              <li>Hymenodium crinitus</li>
            </ul>
          </div>
          <div className="col-xs-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">
            <div className="main-title">
              <h1>Ashley Graham</h1>
              <div className="rightPanel">
                <ul className="action-btn">
                  <li>
                    <a href="javascript:void(0);" className="active">
                      Save profile
                    </a>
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
                    <input type="text" name="" />
                  </li>
                  <li className="colHalf">
                    <label>Last name</label>
                    <input type="text" name="" />
                  </li>
                  <li className="colHalf">
                    <label>Email</label>
                    <input type="text" name="" />
                  </li>
                  <li className="colHalf">
                    <label>Phone</label>
                    <input type="text" name="" />
                  </li>
                  <li>
                    <label>Address</label>
                    <textarea></textarea>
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
