import { useEffect, useState } from 'react';
import * as gnps from "../services/gnps";
import { useAppDispatch } from '../hooks';
import { Link } from 'react-router-dom';
import ImageLoader from './ImageLoader';
import { hideOverlay, showOverlay } from '../slices/Overlay';


const Strains = () => {
  const [inputValue, setInputValue] = useState("");
  const [apiResponse, setApiResponse] = useState<string | null>(null);
  const dispatch = useAppDispatch();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
    setApiResponse(null);
  };
  const searchQuery = async () => {
     dispatch(showOverlay());
    console.log("Calling API for strains:", inputValue);
    try {
      let params = { formula: inputValue };
      let response = await gnps.getGNPShData(params);
      console.log("API response:", response);
      if (response.status) {
        console.log("API response:", response.data);
        setApiResponse(response.data);
      }
    } catch (error) {
      console.error("Error calling API:", error);
    }finally {
  
      dispatch(hideOverlay());
    }
  };
  const parseAnswerToHTML = (text: string): string => {
    const lines = text.split('\n');
    let html = '';
    let inTable = false;
    let tableRows: string[] = [];

    for (const line of lines) {
      const trimmedLine = line.trim();
      if (trimmedLine.startsWith('|')) {
        if (!inTable) {
          inTable = true;
          tableRows = [];
        }
        tableRows.push(line);
      } else {
       
        html += `${line}<br/>`;
      }
    }

    return html;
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
                              placeholder="Enter chemical formula"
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
                                <td><b>Formula</b></td>
                                <td>{inputValue}</td>
                              </tr>
                              <tr>
                                <td><b>Number of Strains Found</b></td>
                                <td>{apiResponse.strains ? apiResponse.strains.length : 0}</td>
                              </tr>
                              <tr>
                                <td><b>monoisotopicMass</b></td>
                                <td>
                                  {apiResponse.massData && apiResponse.massData.monoisotopicMass  ? (
                                    <p>{apiResponse.massData.monoisotopicMass}</p>
                                  ) : (
                                    <p>No massData found.</p>
                                  )}
                                </td>
                              </tr>
                              <tr>
                                <td><b>Strains</b></td>
                                <td>
                                  {apiResponse.strains && apiResponse.strains.length > 0 ? (
                                    <ul>
                                      {apiResponse.strains.map((strain: any, index: number) => (
                                        <li key={index}>
                                          <Link to={`/plants/strain/${strain.id}`}>
                                            {strain}
                                          </Link>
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
                          <p>No strains found.</p>
                        )}
                      </div>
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
                                