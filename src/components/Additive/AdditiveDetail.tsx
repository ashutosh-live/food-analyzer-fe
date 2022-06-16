import { Link } from 'react-router-dom';
import { ADDITIVE_DETAIL_TABS } from '../../utils/constants';
import ImageLoader from '../ImageLoader';
import TabPaneGrid from '../TabPaneGrid';

interface AdditiveDetailProps {
  additiveId: number;
}

const AdditiveDetail = ({ additiveId }: AdditiveDetailProps) => {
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
          <TabPaneGrid
            tabList={ADDITIVE_DETAIL_TABS}
            activeTab="additiveDetail"
            dataID={additiveId}
          />
        </div>
      </div>
    </>
  );
};

export default AdditiveDetail;
