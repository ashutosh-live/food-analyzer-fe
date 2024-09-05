import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks';
import Select from 'react-select';

import DataGrid from '../DataGrid';
import ImageLoader from '../ImageLoader';

import { GridRow, GridCell, GridData, SERVICE_STATUS } from '../../utils/types';
import {
  PLANT_FUNCTIONALITY_GRID_SETTINGS,
  PLANT_PART_EXCLUDE_IDS,
} from '../../utils/constants';
import {
  getPlantFunctionalities,
  savePlantFuncationlity,
  updatePlantFuncationlity,
  uploadFunctionalitySheet,
} from '../../slices/plantDetail';
import ConfirmModal from '../ConfirmModal';
import { PLANT_MSG } from '../../utils/messages';
import { hideOverlay, showOverlay } from '../../slices/Overlay';
import FileSaver from 'file-saver';

interface FunctionlitiesProp {
  plantId: number;
  data?: object;
}

const getEditFuncFormData = (
  plantFuncRow: Record<string, GridCell> | undefined = {}
) =>
  Object.keys(plantFuncRow).reduce(
    (acc, rowCellKey) => ({
      ...acc,
      [rowCellKey]:
        plantFuncRow[rowCellKey].value || plantFuncRow[rowCellKey].label,
    }),
    {}
  );

const PlantFunctionalities = ({ plantId, data }: FunctionlitiesProp) => {
  const dispatch = useAppDispatch();
  const progressStatus = useAppSelector((state) => state.plantDetail.status);
  const functionalityRef = useRef<HTMLDivElement>(null);
  const { plantFunctionalities } = useAppSelector((state) => state.plantDetail);
  const { plantFunctionalitiesLookup, plantPartsLookUp, sourceLookup } =
    useAppSelector((state) => state.plantDetail);
  const [showAddFunctionality, setShowAddFunctionality] = useState(false);
  const [functionalityFormData, setFunctionalityFormData] = useState(
    getEditFuncFormData()
  );
  const [plantFunctionlityId, setPlantFunctionlityId] = useState(0);
  const [valueChange, setValueChange] = useState(false);

  const [functionalityError, setFunctionalityError] = useState(false);
  const [plantPartError, setPlantPartError] = useState(false);
  const [bioActiveCompoundsError, setBioActiveCompoundsError] = useState(false);
  const [sourceLinkError, setSourceLinkError] = useState(false);
  const [explanationError, setExplanationPartError] = useState(false);
  const [isFunctionalityButton, setFunctionalityButton] = useState(false);
  const [isShowConfirmModel, setShowConfirmModel] = useState(false);

  useEffect(() => {
    plantId && dispatch(getPlantFunctionalities(plantId));
    setShowAddFunctionality(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plantId]);

  const handleToggle = () => {
    setShowAddFunctionality(!showAddFunctionality);
    setFunctionalityFormData({});
    setPlantFunctionlityId(0);
    setFunctionalityError(false);
    setBioActiveCompoundsError(false);
    setSourceLinkError(false);
    setExplanationPartError(false);
    setPlantPartError(false);
    setFunctionalityButton(false);
    setShowConfirmModel(false);
    setValueChange(false);
  };

  const handleEditClick = (rowItem: GridRow) => {
    setPlantFunctionlityId(Number(rowItem.id));
    setShowAddFunctionality(true);
    setFunctionalityFormData(getEditFuncFormData(rowItem.data));
    setFunctionalityError(false);
    setBioActiveCompoundsError(false);
    setSourceLinkError(false);
    setExplanationPartError(false);
    setPlantPartError(false);
    setValueChange(false);
    functionalityRef.current !== null &&
      functionalityRef.current.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectChange = (
    selectID: string,
    selectedOption: { value: number; label: string }
  ) => {
    selectID === 'functionality' && setFunctionalityError(false);

    selectID === 'plantPart' && setPlantPartError(false);

    setValueChange(true);

    setFunctionalityFormData({
      ...functionalityFormData,
      [selectID]: selectedOption.value,
    });
  };
  const handleFormChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setBioActiveCompoundsError(
      !functionalityFormData || !functionalityFormData.bioActiveCompounds
    );
    setSourceLinkError(
      !functionalityFormData || !functionalityFormData.sourceLink
    );
    setExplanationPartError(
      !functionalityFormData || !functionalityFormData.explanation
    );
    setFunctionalityFormData({
      ...functionalityFormData,
      [event.currentTarget.name]: event.currentTarget.value,
    });
    setValueChange(true);
  };

  const handleConfirmModal = () => {
    handleToggle();
  };
  const handleCancelModal = () => {
    setShowConfirmModel(false);
  };

  const handleOnCancel = () => {
    valueChange && setShowConfirmModel(true);
    !valueChange && handleToggle();
  };
  const validateFunctionality = () => {
    const updatedPlantFunctionalityStatus =
      !functionalityFormData || !functionalityFormData.functionality;

    const updatedPlantPartStatus =
      !functionalityFormData ||
      !functionalityFormData.plantPart ||
      PLANT_PART_EXCLUDE_IDS.includes(functionalityFormData.plantPart);
    setFunctionalityError(updatedPlantFunctionalityStatus);
    setPlantPartError(updatedPlantPartStatus);
    setBioActiveCompoundsError(
      !functionalityFormData || !functionalityFormData.bioActiveCompounds
    );
    setSourceLinkError(
      !functionalityFormData || !functionalityFormData.sourceLink
    );
    setExplanationPartError(
      !functionalityFormData || !functionalityFormData.explanation
    );
    if (!updatedPlantFunctionalityStatus && !updatedPlantPartStatus) {
      setFunctionalityButton(true);
      plantFunctionlityId ? updateFunctionality() : savePlantFunctionality();
    }
  };

  //Save-Update Plant Functionality
  const updateFunctionality = () => {
    dispatch(
      updatePlantFuncationlity(
        functionalityFormData,
        plantFunctionlityId,
        () => {
          dispatch(getPlantFunctionalities(plantId));
          handleToggle();
          setFunctionalityError(false);
          setPlantPartError(false);
          setBioActiveCompoundsError(false);
          setSourceLinkError(false);
          setExplanationPartError(false);
        }
      )
    );
  };
  const saveFile = () => {
    FileSaver.saveAs(
      functionalityFormData.functionality_sheet_path,
      functionalityFormData.functionality_sheet
    );
  };
  const savePlantFunctionality = () => {
    dispatch(
      savePlantFuncationlity(functionalityFormData, plantId, () => {
        dispatch(getPlantFunctionalities(plantId));
        handleToggle();
        setFunctionalityError(false);
        setPlantPartError(false);
        setBioActiveCompoundsError(false);
        setSourceLinkError(false);
        setExplanationPartError(false);
      })
    );
  };
  //Function to upload sample sheet
  const uploadFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const formdata = new FormData();
    [...event.currentTarget.files].forEach((file) => {
      //add default on first image upload
      formdata.append('document', file, `${file.name}`);
    });
    (async () => {
      dispatch(showOverlay());
      await dispatch(uploadFunctionalitySheet(+plantFunctionlityId, formdata));
      dispatch(hideOverlay());
    })();
  };
  return (
    <>
      <div ref={functionalityRef} className="row">
        <div className="plantsParts-container">
          <div className="add-functionalities">
            <div className="small-title">
              {!data && <h2>Functionalities</h2>}
              {!showAddFunctionality && !data && (
                <Link to="#" className="addBtn" onClick={handleToggle}>
                  <span>
                    <ImageLoader
                      className="imgFirst img-fluid"
                      name="plus.svg"
                    />
                    <ImageLoader
                      className="imghover img-fluid"
                      name="plus-green.svg"
                    />
                  </span>
                </Link>
              )}
            </div>
            {showAddFunctionality && (
              <div className="formListing-block">
                <div className="formSection-New form-Alignment">
                  <ul className="formListing">
                    <li>
                      <label htmlFor="functionality">Functionality *</label>
                      <strong>
                        <Select
                          name="functionality"
                          options={plantFunctionalitiesLookup}
                          onChange={(selectedOption) =>
                            handleSelectChange('functionality', selectedOption)
                          }
                          value={plantFunctionalitiesLookup.find(
                            (obj) =>
                              obj.value === functionalityFormData.functionality
                          )}
                        />
                        {functionalityError && (
                          <p className="error-msz">
                            {PLANT_MSG.SELECT_FUNCTIONALITY}
                          </p>
                        )}
                      </strong>
                    </li>
                    <li className="topAlign">
                      <label
                        className="lineHeight"
                        htmlFor="bioActiveCompounds"
                      >
                        Bio Active
                        <br />
                        Compounds *
                      </label>
                      <strong>
                        <textarea
                          name="bioActiveCompounds"
                          value={
                            functionalityFormData?.bioActiveCompounds || ''
                          }
                          onChange={handleFormChange}
                        ></textarea>
                        {bioActiveCompoundsError && (
                          <p className="error-msz">
                            {PLANT_MSG.ENTER_BIO_ACTIVE_COMPOUNDS}{' '}
                          </p>
                        )}
                      </strong>
                    </li>
                    <li>
                      <label htmlFor="source">Source</label>
                      <strong>
                        <Select
                          name="source"
                          options={sourceLookup}
                          onChange={(selectedOption) =>
                            handleSelectChange('source', selectedOption)
                          }
                          value={sourceLookup.filter(
                            (obj) => obj.value === functionalityFormData.source
                          )}
                        />
                      </strong>
                    </li>
                    <li className="topAlign">
                      <label htmlFor="sourceLink">Source link *</label>
                      <strong>
                        <textarea
                          name="sourceLink"
                          defaultValue={functionalityFormData?.sourceLink || ''}
                          onChange={handleFormChange}
                        ></textarea>
                        {sourceLinkError && (
                          <p className="error-msz">
                            {PLANT_MSG.ENTER_SOURCE_LINK}{' '}
                          </p>
                        )}
                      </strong>
                    </li>
                  </ul>
                  <ul className="formListing">
                    <li>
                      <label htmlFor="plantPart">Plant Part *</label>
                      <strong>
                        <Select
                          name="plantPart"
                          options={plantPartsLookUp}
                          onChange={(selectedOption) =>
                            handleSelectChange('plantPart', selectedOption)
                          }
                          value={plantPartsLookUp.filter(
                            (obj) =>
                              obj.value === functionalityFormData.plantPart
                          )}
                        />
                        {plantPartError && (
                          <p className="error-msz">{PLANT_MSG.SELECT_PART}</p>
                        )}
                      </strong>
                    </li>

                    <li className="topAlign">
                      <label htmlFor="explanation">Explanation *</label>
                      <strong>
                        <textarea
                          name="explanation"
                          value={functionalityFormData?.explanation || ''}
                          onChange={handleFormChange}
                        ></textarea>
                        {explanationError && (
                          <p className="error-msz">
                            {PLANT_MSG.ENTER_EXPLAINATION}{' '}
                          </p>
                        )}
                      </strong>
                    </li>
                    <li className="topAlign">
                      <label htmlFor="comment">Comment</label>
                      <strong>
                        <textarea
                          name="comment"
                          value={functionalityFormData?.comment || ''}
                          onChange={handleFormChange}
                        ></textarea>
                      </strong>
                    </li>
                    {plantFunctionlityId > 0 && (
                      <li>
                        <label htmlFor="sampleSheet" aria-hidden>
                          Sample Sheet - ( Click To upload )
                        </label>
                        <strong className="download-btn">
                          <input
                            type="file"
                            id="sampleSheet"
                            onChange={uploadFile}
                            accept="application/pdf"
                          />
                        </strong>
                        {functionalityFormData?.functionality_sheet &&
                          functionalityFormData?.functionality_sheet_path && (
                            <Link
                              className="upload-item"
                              to="#"
                              onClick={saveFile}
                            >
                              {functionalityFormData?.functionality_sheet}
                              <span>
                                <ImageLoader
                                  className="imgFirst img-fluid"
                                  name="download-icon.png"
                                />
                                <ImageLoader
                                  className="imghover img-fluid"
                                  name="download-icon-hover.png"
                                />
                              </span>
                            </Link>
                          )}
                      </li>
                    )}
                  </ul>
                </div>
                <ul className="action-btn">
                  <li>
                    <button className="btn btnNormal" onClick={handleOnCancel}>
                      Cancel
                    </button>
                  </li>
                  <li>
                    <button
                      className="active btn btnNormal"
                      onClick={validateFunctionality}
                      disabled={
                        progressStatus === SERVICE_STATUS.INPROGRESS &&
                        isFunctionalityButton
                      }
                    >
                      {plantFunctionlityId
                        ? 'Save Functionality'
                        : 'Add Functionality'}
                    </button>
                  </li>
                </ul>
              </div>
            )}
            {!data && (
              <DataGrid
                dataGridSettings={{
                  ...PLANT_FUNCTIONALITY_GRID_SETTINGS,
                  limit: plantFunctionalities.totalResultCount,
                  showResult: false,
                }}
                gridData={{
                  ...plantFunctionalities,
                  totalResultCount: plantFunctionalities.totalResultCount,
                }}
                onRowClick={handleEditClick}
              />
            )}
            {data && (
              <div className="formListing-block">
                <div className="formSection-New form-Alignment">
                  <ul className="formListing">
                    <li>
                      <label htmlFor="functionality">Functionality *</label>
                      <strong>
                        <Select
                          name="functionality"
                          options={data.functionality}
                          defaultValue={data.functionality}
                          value={data.functionality}
                          isDisabled
                        />
                      </strong>
                    </li>
                    <li className="topAlign">
                      <label
                        className="lineHeight"
                        htmlFor="bioActiveCompounds"
                      >
                        Bio Active
                        <br />
                        Compounds
                      </label>
                      <strong>
                        <textarea
                          name="bioActiveCompounds"
                          value={data?.bioActiveCompounds.label || ''}
                          readOnly
                        ></textarea>
                      </strong>
                    </li>
                    <li>
                      <label htmlFor="source">Source</label>
                      <strong>
                        <Select
                          name="source"
                          options={sourceLookup}
                          value={sourceLookup.filter(
                            (obj) => obj.value === data?.source.value
                          )}
                          isDisabled
                        />
                      </strong>
                    </li>
                    <li className="topAlign">
                      <label htmlFor="sourceLink">Source link</label>
                      <strong>
                        <textarea
                          name="sourceLink"
                          value={data?.sourceLink.label || ''}
                          readOnly
                        ></textarea>
                      </strong>
                    </li>
                  </ul>
                  <ul className="formListing">
                    <li>
                      <label htmlFor="plantPart">Plant Part *</label>
                      <strong>
                        <Select
                          name="plantPart"
                          options={data.plantPart}
                          defaultValue={data.plantPart}
                          value={data.plantPart}
                          isDisabled
                        />
                      </strong>
                    </li>
                    <li className="topAlign">
                      <label htmlFor="explanation">Explanation</label>
                      <strong>
                        <textarea
                          name="explanation"
                          value={data?.explanation.label || ''}
                          readOnly
                        ></textarea>
                      </strong>
                    </li>
                    <li className="topAlign">
                      <label htmlFor="comment">Comment</label>
                      <strong>
                        <textarea
                          name="comment"
                          value={data?.comment.label || ''}
                          readOnly
                        ></textarea>
                      </strong>
                    </li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      {isShowConfirmModel && (
        <ConfirmModal
          isShowModal={true}
          handleCancel={handleCancelModal}
          handleConfirm={handleConfirmModal}
          message={PLANT_MSG.LEAVE_UNSAVED}
        />
      )}
    </>
  );
};
export default PlantFunctionalities;
