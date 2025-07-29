import { useEffect, useState } from 'react';
import * as gnps from "../services/gnps";
import { useAppDispatch } from '../hooks';
import { Link } from 'react-router-dom';
import ImageLoader from './ImageLoader';
import { hideOverlay, showOverlay } from '../slices/Overlay';


const Strains = () => {
  const [inputValue, setInputValue] = useState("");
  const [form, setForm] = useState({
    smiles: "",
    method: "",
    threshold: "",
    origin_type: "",
    mw_min: "",
    mw_max: "",
  });
  const [originTypeform, setOriginTypeform] = useState({
    smiles: "",
    method: "",
    similarity_threshold: "",
    origin_type: "",
  });

  // State for lipid form
  const [lipidForm, setLipidForm] = useState({
    lipidName: '',
    chemicalFormula: '',
    application: '',
  });

  const handleLipidFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setLipidForm(prev => ({ ...prev, [name]: value }));
  };



  const [apiResponse, setApiResponse] = useState<string | null>(null);
  const [apiResponse2, setApiResponse2] = useState<string | null>(null);
  const dispatch = useAppDispatch();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
    setApiResponse(null);
  };
  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };
  const handleOriginYypeFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setOriginTypeform(prev => ({ ...prev, [name]: value }));
  };
  const searchQuery = async () => {
    dispatch(showOverlay());
    console.log("Calling API for strains:", inputValue);
    try {
      let params = { smiles: inputValue };
      let response = await gnps.getGNPShData(params);
      console.log("API response:", response);
      if (response.status) {
        console.log("API response:", response.data);
        setApiResponse(response.data);
      }
    } catch (error) {
      console.error("Error calling API:", error);
    } finally {

      dispatch(hideOverlay());
    }
  };

  const searchCompound = async () => {
    dispatch(showOverlay());
    console.log("Calling API for with form:", form);
    try {
      let params = { smiles: inputValue };
      let response = await gnps.getCompoundData(form);
      console.log("API response:", response);
      if (response) {
        console.log("API response:", response);
        setApiResponse2(response);
      }
    } catch (error) {
      console.error("Error calling API:", error);
    } finally {

      dispatch(hideOverlay());
    }
  };
    const handleLipidFormSubmit = async () => {
    dispatch(showOverlay());
    console.log("Calling API for with form:", lipidForm);
    try {
      let params = { smiles: inputValue };
      let response = await gnps.getCompoundData(lipidForm);
      console.log("API response:", response);
      if (response) {
        console.log("API response:", response);
        setApiResponse2(response);
      }
    } catch (error) {
      console.error("Error calling API:", error);
    } finally {

      dispatch(hideOverlay());
    }
  };
  const searchCompoundByOrigin = async () => {
    dispatch(showOverlay());
    console.log("Calling API for with form:", originTypeform);
    try {
      let response = await gnps.getMicrobialData(originTypeform);
      console.log("API response:", response);
      if (response) {
        console.log("API response:", response);
        setApiResponse2(response);
      }
    } catch (error) {
      console.error("Error calling API:", error);
    } finally {

      dispatch(hideOverlay());
    }
  };
  return (


    <div className="container-fluid">
      <div className="row">
        <div className="col-xs-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">
          <div className="top-breadcrumb-header">
            <ul className="breadcrumb-div">
              <li>
                <Link to={'/plants'}>
                  <ImageLoader
                    className="imgFirst img-fluid"
                    name="home.svg"
                    alt=""
                    title=""
                  />
                </Link>
              </li>
              <li>Strains</li>
            </ul>
          </div>
        </div>
      </div>
      <div >
        <div className="full-left-panel-tabs">
          <div className="fixed-right-panel">
            <div className="tab-content" >
              <div className="row">
                <div className="plantsParts-container">
                  <div className="add-functionalities plantsParts-container">
                    <div className="formListing-block">
                      <div className="formSection-New form-Alignment">

                        <ul className="formListing">

                          <li className="topAlign">
                            <input
                              type="text"
                              value={inputValue}
                              onChange={handleInputChange}
                              placeholder="Enter chemical smiles"
                            /></li>
                        </ul>
                        <ul className="formListing action-btn">
                          <li>
                            {inputValue.trim().split(/\s+/).length >= 1 && (
                              <button
                                className="btn-custom"
                                onClick={searchQuery}
                              >
                                Find Strains
                              </button>
                            )}
                          </li>
                        </ul>
                      </div>
                      <div className="">
                        {apiResponse ? (
                          <table className="table table-striped">
                            <thead>
                              <tr>
                                <th>Property</th>
                                <th>Value</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td><b>Smile</b></td>
                                <td>{inputValue}</td>
                              </tr>
                              <tr>
                                <td><b>Number of Strains Found</b></td>
                                <td>{apiResponse.compounds ? apiResponse.compounds.length : 0}</td>
                              </tr>

                              <tr>
                                <td><b>Strains</b></td>
                                <td>
                                  {apiResponse.compounds && apiResponse.compounds.length > 0 ? (
                                    <ul>
                                      {apiResponse.compounds.map((compound: any, index: number) => (
                                        <li key={index}>
                                          <b>Compound:</b> {compound.compoundName} <b>Strain:</b><span>{compound.strain}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  ) : (
                                    <p>No strains found.</p>
                                  )}
                                </td>
                              </tr>

                            </tbody>
                          </table>
                        ) : (
                          <p></p>
                        )}
                      </div>
                    </div>
                    <div className="formSection-New form-Alignment">
                      <form
                        onSubmit={e => {
                          e.preventDefault();
                          handleLipidFormSubmit();
                        }}

                      >
                    
                        <div><b>Enter Lipid Information</b></div>
                        <ul className="formListing">
                          <li>
                            <input
                              type="text"
                              name="lipidName"
                              value={lipidForm.lipidName}
                              onChange={handleLipidFormChange}
                              placeholder="Lipid Name"
                            />
                          </li>
                          <li>
                            <input
                              type="text"
                              name="chemicalFormula"
                              value={lipidForm.chemicalFormula}
                              onChange={handleLipidFormChange}
                              placeholder="Chemical Formula"
                            />
                          </li>
                          <li>
                            <input
                              type="text"
                              name="application"
                              value="industrial"
                              readOnly={true}
                              onChange={handleLipidFormChange}
                              placeholder="Application"
                            />
                          </li>
                        </ul>
                        <ul className="formListing action-btn">
                          <li>
                            <button className="btn-custom" type="submit">
                              Submit Lipid Info
                            </button>
                          </li>
                        </ul>
                      </form>
                    </div>
                    <div className="formSection-New form-Alignment">
                      <form
                        onSubmit={e => {
                          e.preventDefault();
                          searchCompound();
                        }}

                      >
                        <div><b>Search Command by smiles and method</b></div>
                        <div className="">
                          {apiResponse2 ? (
                            <div>API Response Found: <pre>{JSON.stringify(apiResponse2, null, 2) }</pre></div>
                          ) : (
                            <p>No API Response</p>
                          )}
                        </div>
                        <ul className="formListing">
                          <li className="topAlign">
                            <input
                              type="text"
                              name="smiles"
                              onChange={handleFormChange}
                              placeholder="Enter chemical smiles"
                              size={10} // Adjust maxLength as needed  
                            />
                          </li>
                          <li>
                            <input
                              type="text"
                              name="method"
                              onChange={handleFormChange}
                              placeholder="Method"
                            />
                          </li>
                          <li>
                            <input
                              type="text"
                              name="threshold"
                              onChange={handleFormChange}
                              placeholder="Threshold"
                            />
                          </li>
                          <li>
                            <input
                              type="text"
                              name="origin_type"
                              onChange={handleFormChange}
                              placeholder="Origin Type"
                            />
                          </li>
                          <li>
                            <input
                              type="text"
                              name="mw_min"
                              onChange={handleFormChange}
                              placeholder="MW Min"
                            />
                          </li>
                          <li>
                            <input
                              type="text"
                              name="mw_max"
                              onChange={handleFormChange}
                              placeholder="MW Max"
                            />
                          </li>
                        </ul>
                        <ul className="formListing action-btn">
                          <li>
                            <button className="btn-custom" type="submit">
                              Find Strains
                            </button>
                          </li>
                        </ul>
                      </form>
                    </div>
                    <div className="formSection-New form-Alignment">
                      <form
                        onSubmit={e => {
                          e.preventDefault();
                          searchCompoundByOrigin();
                        }}

                      >
                        <div><b>Search Command by smiles and Origin Type</b></div>
                        <ul className="formListing">
                          <li className="topAlign">
                            <input
                              type="text"
                              name="smiles"
                              onChange={handleOriginYypeFormChange}
                              placeholder="Enter chemical smiles"
                              size={10} // Adjust maxLength as needed  
                            />
                          </li>
                          <li>
                            <input
                              type="text"
                              name="method"
                              onChange={handleOriginYypeFormChange}
                              placeholder="Method"
                            />
                          </li>
                          <li>
                            <input
                              type="text"
                              name="similarity_threshold"
                              onChange={handleOriginYypeFormChange}
                              placeholder="Similarity Threshold"
                            />
                          </li>
                          <li>
                            <input
                              type="text"
                              name="origin_type"
                              onChange={handleOriginYypeFormChange}
                              placeholder="Origin Type"
                            />
                          </li>
                        </ul>
                        <ul className="formListing action-btn">
                          <li>
                            <button className="btn-custom" type="submit">
                              Find Strains by only Origin Type
                            </button>
                          </li>
                        </ul>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>


  );
};

export default Strains;
