import { useEffect, useState } from 'react';
import * as gnps from "../services/gnps";
import { useAppDispatch } from '../hooks';
import { Link } from 'react-router-dom';
import ImageLoader from './ImageLoader';
import { hideOverlay, showOverlay } from '../slices/Overlay';


const Strains = () => {
  // State for metabolite form
  const [metaboliteForm, setMetaboliteForm] = useState({
    metabolites_name: '',
    SMILES: '',
    INCHIKEY: '',
    CHEMICAL_FORMULA: '',
    AVERAGE_MASS: '',
    MONO_MASS: '',
  });

  const handleMetaboliteFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setMetaboliteForm(prev => ({ ...prev, [name]: value }));
  };

  const handleMetaboliteFormSubmit = async () => {
    dispatch(showOverlay());
    console.log("Calling ML API for with form:", metaboliteForm);
    try {
      let response = await gnps.predictMicrobialData(metaboliteForm);
      console.log("API response:", response);
      if (response) {
        console.log("API response:", response);
        setPredictApiResponse(response);
      }
    } catch (error) {
      console.error("Error calling API:", error);
    } finally {

      dispatch(hideOverlay());
    }
  };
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
  const [predictApiResponse, setPredictApiResponse] = useState<string | null>(null);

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
                      {/* 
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
                      */}
                      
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

                       {/*  <div><b>Enter Lipid Information</b></div> */}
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
                    {/* New form for Metabolite input */}
                    <div className="formSection-New form-Alignment">
                      <form onSubmit={e => {
                          e.preventDefault();
                          handleMetaboliteFormSubmit();
                        }}>
                        <div><b>Enter Metabolite Information</b></div>
                        <ul className="formListing">
                          <li>
                            <input
                              type="text"
                              name="metabolites_name"
                              value={metaboliteForm.metabolites_name}
                              onChange={handleMetaboliteFormChange}
                              placeholder="Metabolite Name"
                            />
                          </li>
                          <li>
                            <input
                              type="text"
                              name="SMILES"
                              value={metaboliteForm.SMILES}
                              onChange={handleMetaboliteFormChange}
                              placeholder="SMILES"
                            />
                          </li>
                          <li>
                            <input
                              type="text"
                              name="INCHIKEY"
                              value={metaboliteForm.INCHIKEY}
                              onChange={handleMetaboliteFormChange}
                              placeholder="INCHIKEY"
                            />
                          </li>
                          <li>
                            <input
                              type="text"
                              name="CHEMICAL_FORMULA"
                              value={metaboliteForm.CHEMICAL_FORMULA}
                              onChange={handleMetaboliteFormChange}
                              placeholder="Chemical Formula"
                            />
                          </li>
                          <li>
                            <input
                              type="text"
                              name="AVERAGE_MASS"
                              value={metaboliteForm.AVERAGE_MASS}
                              onChange={handleMetaboliteFormChange}
                              placeholder="Average Mass"
                            />
                          </li>
                          <li>
                            <input
                              type="text"
                              name="MONO_MASS"
                              value={metaboliteForm.MONO_MASS}
                              onChange={handleMetaboliteFormChange}
                              placeholder="Mono Mass"
                            />
                          </li>
                        </ul>
                        <ul className="formListing action-btn">
                          <li>
                            <button className="btn-custom" type="submit" >
                              Submit Metabolite Info
                            </button>
                          </li>
                        </ul>
                      </form>
                    </div>
                    <div className="formSection-New form-Alignment">
                      <div className="">
                        {predictApiResponse ? (
                          (() => {
                            let resp = predictApiResponse;
                            if (typeof resp === 'string') {
                              try { resp = JSON.parse(resp); } catch { return <pre>{predictApiResponse}</pre>; }
                            }
                            if (!resp || typeof resp !== 'object') return <pre>{JSON.stringify(predictApiResponse, null, 2)}</pre>;
                            const { predictions, probabilities, sample_count, success } = resp;
                            return (
                              <div style={{ padding: 10, border: '1px solid #ccc', borderRadius: 5 }}>
                                <div>Prediction Success: {success ? 'Yes' : 'No'}</div>
                                <hr />
                                <div><b>Predictions:</b></div>
                                <ul>
                                  <li><b>Organism:</b> {Array.isArray(predictions?.organism) ? predictions.organism.join(', ') : ''}</li>
                                  <li><b>Kingdom:</b> {Array.isArray(predictions?.kingdom) ? predictions.kingdom.join(', ') : ''}</li>
                                  <li><b>Phylum:</b> {Array.isArray(predictions?.phylum) ? predictions.phylum.join(', ') : ''}</li>
                                </ul>
                                <hr />
                                <div><b>Probabilities:</b></div>
                                {probabilities && (
                                  <div>
                                    {/* Organism Probabilities */}
                                    {Array.isArray(probabilities.organism) && probabilities.organism.length > 0 && (
                                      <div style={{marginBottom: 100}}>
                                        <b>Organism Probabilities (Top 100):</b>
                                        <table style={{width: '100%', fontSize: '0.95em', marginTop: 4, marginBottom: 8}}>
                                          <thead><tr><th style={{textAlign:'left'}}>Organism</th></tr></thead>
                                          <tbody>
                                            {Object.entries(probabilities.organism[0])
                                              .sort((a, b) => b[1] - a[1])
                                              .slice(0, 100)
                                              .map(([org, prob]) => (
                                                <tr key={org}>
                                                  <td>{org}</td>
                                                  <td style={{textAlign:'right'}}>{Number(prob).toExponential(3)}</td>
                                                </tr>
                                              ))}
                                          </tbody>
                                        </table>
                                      </div>
                                    )}
                                    {/* Kingdom Probabilities 
                                    {Array.isArray(probabilities.kingdom) && probabilities.kingdom.length > 0 && (
                                      <div style={{marginBottom: 100}}>
                                        <b>Kingdom Probabilities (Top 100):</b>
                                        <table style={{width: '100%', fontSize: '0.95em', marginTop: 4, marginBottom: 8}}>
                                          <thead><tr><th style={{textAlign:'left'}}>Kingdom</th></tr></thead>
                                          <tbody>
                                            {Object.entries(probabilities.kingdom[0])
                                              .sort((a, b) => b[1] - a[1])
                                              .slice(0, 100)
                                              .map(([king, prob]) => (
                                                <tr key={king}>
                                                  <td>{king}</td>
                                                </tr>
                                              ))}
                                          </tbody>
                                        </table>
                                      </div>
                                    )}*/}
                                    {/* Phylum Probabilities 
                                    {Array.isArray(probabilities.phylum) && probabilities.phylum.length > 0 && (
                                      <div style={{marginBottom: 100}}>
                                        <b>Phylum Probabilities (Top 100):</b>
                                        <table style={{width: '100%', fontSize: '0.95em', marginTop: 4, marginBottom: 8}}>
                                          <thead><tr><th style={{textAlign:'left'}}>Phylum</th><th style={{textAlign:'right'}}>Probability</th></tr></thead>
                                          <tbody>
                                            {Object.entries(probabilities.phylum[0])
                                              .sort((a, b) => b[1] - a[1])
                                              .slice(0, 100)
                                              .map(([phy, prob]) => (
                                                <tr key={phy}>
                                                  <td>{phy}</td>
                                                  <td style={{textAlign:'right'}}>{Number(prob).toExponential(3)}</td>
                                                </tr>
                                              ))}
                                          </tbody>
                                        </table>
                                      </div>
                                    )}*/}
                                  </div>
                                )}
                              </div>
                            );
                          })()
                        ) : (
                          <p>No API Response</p>
                        )}
                        {apiResponse2 ? (
                            <div style={{ padding: 10, border: '1px solid #ccc', borderRadius: 5,fontWeight: 'bold' }}>
                              <b style={{ fontWeight: 'bold' }}>API Response Found:</b>
                              {(() => {
                                const resp = apiResponse2;
                                if (!resp || typeof resp !== 'object') return <pre>{JSON.stringify(apiResponse2, null, 2)}</pre>;
                                const data = resp.data || {};
                                return (
                                  <div style={{marginTop: 10}}>
                                    <div>Lipid Name:<b> {data.lipidName}</b></div>
                                    <div>Search Parameters:
                                      <ul>
                                        <li>Application:<b> {data.searchParameters?.application}</b></li>
                                        <li>Chemical Formula:<b> {data.searchParameters?.chemicalFormula}</b></li>
                                      </ul>
                                    </div>
                                    <hr></hr>
                                    <div>Molecular Data:
                                      <ul>
                                        <li>Source:<b> {data.molecularData?.source}</b></li>
                                        <li>Lipid Name:<b> {data.molecularData?.lipidName}</b></li>
                                        <li>Molecular Formula:<b> {data.molecularData?.molecularFormula}</b></li>
                                        <li>Molecular Weight:<b> {data.molecularData?.molecularWeight}</b></li>
                                        <li>InChI:<b> {data.molecularData?.inchi}</b></li>
                                        <li>PubChem CID:<b> {data.molecularData?.pubchemCID}</b></li>
                                        <li><b>Retrieved At:</b> {data.molecularData?.retrievedAt}</li>
                                      </ul>
                                    </div>
                                    <hr></hr>
                                    <div>Biological Data:
                                      <ul>
                                        <li>Source:<b> {data.biologicalData?.source}</b></li>
                                        <li>Lipid Name:<b> {data.biologicalData?.lipidName}</b></li>
                                        <li>Total Results:<b> {data.biologicalData?.totalResults}</b></li>
                                        <li>Retrieved At:<b> {data.biologicalData?.retrievedAt}</b></li>
                                        <li>Related Proteins:
                                          {Array.isArray(data.biologicalData?.relatedProteins) && data.biologicalData.relatedProteins.length > 0 ? (
                                            <ul>
                                              {data.biologicalData.relatedProteins.map((protein, idx) => (
                                                <li key={idx}>
                                                  ID:<b> {protein.id}</b>, Name:<b> {protein.name}</b>, Organism:<b> {protein.organism}</b>, Function:<b> {protein.function}</b>
                                                </li>
                                              ))}
                                            </ul>
                                          ) : ' None'}
                                        </li>
                                      </ul>
                                    </div>
                                    <hr></hr>
                                    <div>Literature Data:
                                      <ul>
                                        <li>Source:<b> {data.literatureData?.source}</b></li>
                                        <li>Lipid Name:<b> {data.literatureData?.lipidName}</b></li>
                                        <li>Total Results:<b> {data.literatureData?.totalResults}</b></li>
                                        <li>Retrieved At:<b> {data.literatureData?.retrievedAt}</b></li>
                                        <li>Recent Papers:
                                          {Array.isArray(data.literatureData?.recentPapers) && data.literatureData.recentPapers.length > 0 ? (
                                            <ul>
                                              {data.literatureData.recentPapers.map((paper, idx) => (
                                                <li key={idx} style={{marginBottom: 8}}>
                                                  <div>Title:<b> {paper.title}</b></div>
                                                  <div>Authors:<b> {paper.authors}</b></div>
                                                  <div>Journal:<b> {paper.journal}</b></div>
                                                  <div>Year:<b> {paper.year}</b></div>
                                                  <div>DOI:<b> <a href={paper.url} target="_blank" rel="noopener noreferrer">{paper.doi}</a></b></div>
                                                  <div>Citations:<b> {paper.citationCount}</b></div>
                                                </li>
                                              ))}
                                            </ul>
                                          ) : ' None'}
                                        </li>
                                      </ul>
                                    </div>
                                    <hr></hr>
                                    <div>Production Organisms:
                                      {Array.isArray(data.productionOrganisms) && data.productionOrganisms.length > 0 ? (
                                        <ul>
                                          {data.productionOrganisms.map((org, idx) => (
                                            <li key={idx} style={{marginBottom: 8}}>
                                              <div>Organism:<b> {org.organism}</b></div>
                                              <div>Lipid Name:<b> {org.lipidName}</b></div>
                                              <div>Production Capacity:<b> {org.productionCapacity}</b></div>
                                              <div>Purity Achievable:<b> {org.purityAchievable}</b></div>
                                              <div>Applications:<b> {Array.isArray(org.applications) ? org.applications.join(', ') : ''}</b></div>
                                              <div>Optimal Conditions:<b> Temp: {org.optimalConditions?.temperature}°C, pH: {org.optimalConditions?.pH}, Fermentation Time: {org.optimalConditions?.fermentationTime}h</b></div>
                                              <div>Yield:<b> {org.yield}</b></div>
                                              <div>References:<b> {Array.isArray(org.references) ? org.references.join(', ') : ''}</b></div>
                                              <div>Data Source:<b> {org.dataSource}</b></div>
                                            </li>
                                          ))}
                                        </ul>
                                      ) : ' None'}
                                    </div>
                                    <hr></hr>
                                    <div>Matching Strains:
                                      {Array.isArray(data.matchingStrains) && data.matchingStrains.length > 0 ? (
                                        <ul>
                                          {data.matchingStrains.map((strain, idx) => (
                                            <li key={idx} style={{marginBottom: 8}}>
                                              <div>Organism:<b> {strain.organism}</b></div>
                                              <div>Lipid Name:<b> {strain.lipidName}</b></div>
                                              <div>Production Capacity:<b> {strain.productionCapacity}</b></div>
                                              <div>Purity Achievable:<b> {strain.purityAchievable}</b></div>
                                              <div>Applications:<b> {Array.isArray(strain.applications) ? strain.applications.join(', ') : ''}</b></div>
                                              <div>Optimal Conditions:<b> Temp: {strain.optimalConditions?.temperature}°C, pH: {strain.optimalConditions?.pH}, Fermentation Time: {strain.optimalConditions?.fermentationTime}h</b></div>
                                              <div>Yield:<b> {strain.yield}</b></div>
                                              <div>References:<b> {Array.isArray(strain.references) ? strain.references.join(', ') : ''}</b></div>
                                              <div>Data Source:<b> {strain.dataSource}</b></div>
                                              <div>Recommendation:<b> {strain.recommendation}</b></div>
                                            </li>
                                          ))}
                                        </ul>
                                      ) : ' None'}
                                    </div>
                                    <hr></hr>
                                    <div>Recommendations:
                                      {Array.isArray(data.recommendations) && data.recommendations.length > 0 ? (
                                        <ul>
                                          {data.recommendations.map((rec, idx) => (
                                            <li key={idx} style={{marginBottom: 8}}>
                                              <div>Type:<b> {rec.type}</b></div>
                                              <div>Title:<b> {rec.title}</b></div>
                                              <div>Description:<b> {rec.description}</b></div>
                                              <div>Confidence:<b> {rec.confidence}</b></div>
                                              <div>Action Items:<b> {Array.isArray(rec.actionItems) ? rec.actionItems.join(', ') : ''}</b></div>
                                            </li>
                                          ))}
                                        </ul>
                                      ) : ' None'}
                                    </div>
        
                                   
                                  </div>
                                );
                              })()}
                            </div>
                          ) : (
                            <p>No API Response</p>
                          )}
                        </div>
                      {/* 
                      <form
                        onSubmit={e => {
                          e.preventDefault();
                          searchCompound();
                        }}

                      >
                        <div><b>Search Command by smiles and method</b></div>
                        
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
                      */}
                    </div>
                     {/* 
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
                    */}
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
