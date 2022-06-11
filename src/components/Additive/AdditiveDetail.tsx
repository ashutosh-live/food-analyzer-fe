import { Link } from 'react-router-dom';
import ImageLoader from '../ImageLoader';

const AdditiveDetail = () => {
  return (
    <>
      <div className="row">
        <div className="col-xs-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">
          <ul className="breadcrumb-div">
            <li>
              <Link to="/">
                <ImageLoader
                  className="imgFirst img-fluid"
                  name="home.svg"
                  alt=""
                  title=""
                />
              </Link>
            </li>
            <li>Sorbitol Syrup (420..)</li>
          </ul>
        </div>
        <div className="col-xs-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">
          <div className="main-title">
            <h1>Sorbitol Syrup (420..)</h1>
            <div className="rightPanel">
              <ul className="action-btn">
                <li>
                  <Link to="javascript:void(0);">Mark complete</Link>
                </li>
                <li>
                  <Link
                    to="#"
                    className="active"
                    onClick={() => {
                      null;
                    }}
                  >
                    Save record
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="additiveDetails-tabs">
          <ul className="plantsTabs">
            <nav>
              <div className="nav nav-tabs" id="nav-tab" role="tablist">
                <button
                  className="nav-link active"
                  id="nav-Additive-tab"
                  data-bs-toggle="tab"
                  data-bs-target="#nav-Additive"
                  type="button"
                  role="tab"
                  aria-controls="nav-Additive-tab"
                  aria-selected="true"
                >
                  Additive Details
                </button>
                <button
                  className="nav-link"
                  id="nav-Mechanical-tab"
                  data-bs-toggle="tab"
                  data-bs-target="#nav-Mechanical"
                  type="button"
                  role="tab"
                  aria-controls="nav-Mechanical-tab"
                  aria-selected="false"
                >
                  PhysicoChemical & Mechanical Properties
                </button>
                <button
                  className="nav-link"
                  id="nav-nutrional-tab"
                  data-bs-toggle="tab"
                  data-bs-target="#nav-nutrional"
                  type="button"
                  role="tab"
                  aria-controls="nav-contact"
                  aria-selected="false"
                >
                  Organoleptic/Sensory
                </button>
              </div>
            </nav>
            <div className="tab-content" id="nav-tabContent">
              <div
                className="tab-pane fade  show active"
                id="nav-Additive"
                role="tabpanel"
                aria-labelledby="nav-Additive-tab"
              >
                <div className="tabsDetail-container">
                  <ul className="plantsSection colSmall">
                    <li>
                      <label htmlFor="productCategory">Product category</label>
                      <span>
                        <input type="text" name="productCategory" />
                      </span>
                    </li>
                    <li>
                      <label htmlFor="function">Function</label>
                      <span>
                        <input type="text" name="function" />
                      </span>
                    </li>
                    <li>
                      <label htmlFor="publicId">Public ID</label>
                      <span>
                        <input type="text" name="publicId" />
                      </span>
                    </li>
                    <li>
                      <label htmlFor="foodCategory">Food category</label>
                      <span>
                        <input type="text" name="foodCategory" />
                      </span>
                    </li>
                    <li>
                      <label htmlFor="number">Number</label>
                      <span>
                        <input type="text" name="number" />
                      </span>
                    </li>
                    <li>
                      <label htmlFor="researchId">Prior research ID</label>
                      <span>
                        <input type="text" name="researchId" />
                      </span>
                    </li>
                  </ul>
                  <ul className="plantsSection colBig">
                    <li>
                      <label htmlFor="synonyms">Synonyms</label>
                      <span>
                        <input type="text" name="synonyms" />
                      </span>
                    </li>
                    <li>
                      <label htmlFor="maxLevel">Max level</label>
                      <span>
                        <input type="text" name="maxLevel" />
                      </span>
                    </li>
                    <li className="topAlign">
                      <label htmlFor="comment">Comment</label>
                      <span>
                        <textarea name="comment"></textarea>
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
              <div
                className="tab-pane fade"
                id="nav-Mechanical"
                role="tabpanel"
                aria-labelledby="nav-Mechanical-tab"
              >
                2
              </div>
              <div
                className="tab-pane fade"
                id="nav-nutrional"
                role="tabpanel"
                aria-labelledby="nav-nutrional-tab"
              >
                3
              </div>
            </div>
          </ul>
        </div>
      </div>
    </>
  );
};

export default AdditiveDetail;
