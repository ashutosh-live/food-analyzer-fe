import { Link } from 'react-router-dom';


import ImageLoader from '../ImageLoader';
import InternetResearch from './InternetResearch';



const FARA = () => {
 
  return (
    <section className="middle-wrapper">
      <div className="container-fluid">
        <div className="row">
          <div className="col-xs-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">
            <div className="top-breadcrumb-header">
              <ul className="breadcrumb-div">
                <li>
                  <Link
                    to="/plants"
                    onClick={()=>{}}
                  >
                    <ImageLoader
                      className="imgFirst img-fluid"
                      name="home.svg"
                      alt=""
                      title=""
                    />
                  </Link>
                </li>
                <li>Food Analyzer Research Assistant</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="full-left-panel-tabs">
            <div className="fixed-right-panel">
              <div className="tab-content" id="nav-tabContent">
                  {<InternetResearch/>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FARA;
