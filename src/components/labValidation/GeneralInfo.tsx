import { useEffect, useState } from 'react';
import { LabSampleType } from '../../utils/types';
import Select from 'react-select';
import { PLANT_MSG } from '../../utils/messages';
import _ from 'underscore';
import { useAppDispatch, useAppSelector } from '../../hooks';
import {
  getUploadSampleSheet,
  uploadSampleSheet,
} from '../../slices/plantDetail';
import { Link } from 'react-router-dom';
import ImageLoader from '../ImageLoader';
import FileSaver from 'file-saver';
import { hideOverlay, showOverlay } from '../../slices/Overlay';

type GeneralInfoProps = {
  labSampleItem: LabSampleType;
  updateFunc: (labSample: LabSampleType) => void;
};
const GeneralInfo = (props: GeneralInfoProps) => {
  const dispatch = useAppDispatch();
  const {
    plantPartsLookUp,
    plantFormsLookUp,
    plantSubPartsLookUp,
    geoAreaLookUp,
    uploadSampleSheetFlag,
  } = useAppSelector((state) => state.plantDetail);
  const [plantFormError, setPlantFormError] = useState(false);
  const [plantPartError, setPlantPartError] = useState(false);
  const [preparationError, setPreparationError] = useState(false);
  const [supplierError, setSupplierError] = useState(false);
  const [sampleNoError, setSampleNoError] = useState(false);
  const emptyObj: LabSampleType = {
    labSampleId: '',
    sampleNo: '',
    plantPart: -1,
    plantForm: -1,
    plantSubPart: -1,
    preparation: '',
    supplierId: -1,
    plantId: '',
    geographicalArea: -1,
    sampleSheet: '',
    sampleSheetPath: '',
  };
  const [labSampleObj, setLabSampleObj] = useState<LabSampleType>(emptyObj);

  const { suppliers } = useAppSelector((state) => state.suppliers);

  useEffect(() => {
    if (_.isEqual(labSampleObj, emptyObj)) setLabSampleObj(props.labSampleItem);
  }, []);

  useEffect(() => {
    if (_.isEqual(labSampleObj, emptyObj)) setLabSampleObj(props.labSampleItem);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props]);

  useEffect(() => {
    props.updateFunc(labSampleObj);
    labSampleObj.sampleSheet && dispatch(getUploadSampleSheet(true));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [labSampleObj]);

  const handleSelectChange = (
    selectID: string,
    selectedOption: { value: number; label: string; forms: []; subParts: [] }
  ) => {
    if (selectID === 'plantPart') {
      setPlantPartError(false);
      setLabSampleObj({
        ...labSampleObj,
        [selectID]: selectedOption.value,
      });
    } else if (selectID === 'plantSubPart') {
      setLabSampleObj({
        ...labSampleObj,
        [selectID]: selectedOption.value,
      });
    } else if (selectID === 'plantForm') {
      setLabSampleObj({
        ...labSampleObj,
        [selectID]: selectedOption.value,
      });
      setPlantFormError(false);
    } else if (selectID === 'supplierId') {
      setLabSampleObj({
        ...labSampleObj,
        [selectID]: selectedOption.value,
      });

      selectedOption.value < 1
        ? setSupplierError(true)
        : setSupplierError(false);
    } else if (selectID === 'geographicalArea') {
      setLabSampleObj({
        ...labSampleObj,
        [selectID]: selectedOption.value,
      });
    }
  };

  const handleFormChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    event.currentTarget.name === 'sampleNo' && event.currentTarget.value === ''
      ? setSampleNoError(true)
      : setSampleNoError(false);

    event.currentTarget.name === 'preparation' &&
    event.currentTarget.value === ''
      ? setPreparationError(true)
      : setPreparationError(false);

    setLabSampleObj({
      ...labSampleObj,
      [event.currentTarget.name]: event.currentTarget.value,
    });
  };

  //Function to upload sample sheet
  const uploadImage = (event: React.ChangeEvent<HTMLInputElement>) => {
    const formdata = new FormData();
    [...event.currentTarget.files].forEach((file) => {
      //add default on first image upload
      formdata.append('document', file, `${file.name}`);
    });
    (async () => {
      dispatch(showOverlay());
      await dispatch(uploadSampleSheet(+labSampleObj.labSampleId, formdata));
      dispatch(hideOverlay());
    })();
  };

  const saveFile = () => {
    FileSaver.saveAs(labSampleObj.sampleSheetPath, labSampleObj.sampleSheet);
  };

  const handleUploadClick = () => {
    dispatch(getUploadSampleSheet(!uploadSampleSheetFlag));
  };
  return (
    <div>
      <div className="tabsDetail-container">
        <ul className="tabsListing">
          <li>
            <h5>General Info</h5>
          </li>
          <li></li>
          <li>
            <label htmlFor="sampleNo">Sample No *</label>
            <strong>
              <input
                type="text"
                name="sampleNo"
                onChange={handleFormChange}
                value={labSampleObj?.sampleNo || ''}
                readOnly={true}
              />
              {sampleNoError && <p className="error-msz">Enter Sample No</p>}
            </strong>
          </li>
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
                  (obj) => obj.value === labSampleObj?.plantPart
                )}
              />
              {plantPartError && (
                <p className="error-msz">{PLANT_MSG.SELECT_PART}</p>
              )}
            </strong>
          </li>
          <li>
            <label htmlFor="plantSubPart">Plant Sub Part</label>
            <strong>
              <Select
                name="plantSubPart"
                options={plantSubPartsLookUp}
                onChange={(selectedOption) =>
                  handleSelectChange('plantSubPart', selectedOption)
                }
                value={plantSubPartsLookUp.filter(
                  (obj) => obj.value === labSampleObj?.plantSubPart
                )}
              />
            </strong>
          </li>
          <li>
            <label htmlFor="plantForm">Plant Form *</label>
            <strong>
              <Select
                name="plantForm"
                options={plantFormsLookUp}
                onChange={(selectedOption) =>
                  handleSelectChange('plantForm', selectedOption)
                }
                value={
                  plantFormsLookUp &&
                  plantFormsLookUp.filter(
                    (obj) => obj?.value === labSampleObj?.plantForm
                  )
                }
              />
              {plantFormError && (
                <p className="error-msz">{PLANT_MSG.SELECT_FORM}</p>
              )}
            </strong>
          </li>
          <li>
            <label htmlFor="supplierId">Supplier *</label>
            <strong>
              <Select
                name="supplierId"
                options={suppliers}
                onChange={(selectedOption) =>
                  handleSelectChange('supplierId', selectedOption)
                }
                value={suppliers.filter(
                  (obj) => obj.value === labSampleObj?.supplierId
                )}
              />
              {supplierError && <p className="error-msz">Select a supplier</p>}
            </strong>
          </li>
          <li>
            <label htmlFor="supplierId">Geographical Area *</label>
            <strong>
              <Select
                name="geographicalArea"
                options={geoAreaLookUp}
                onChange={(selectedOption) =>
                  handleSelectChange('geographicalArea', selectedOption)
                }
                value={
                  geoAreaLookUp &&
                  geoAreaLookUp.filter(
                    (obj) => obj.value === labSampleObj?.geographicalArea
                  )
                }
              />
              {supplierError && <p className="error-msz">Select a supplier</p>}
            </strong>
          </li>
          <li className="fullCol topAlign">
            <label htmlFor="preparation">Sample Name *</label>
            <strong>
              <textarea
                name="preparation"
                onChange={handleFormChange}
                value={labSampleObj?.preparation || ''}
              ></textarea>
              {preparationError && (
                <p className="error-msz">{PLANT_MSG.ENTER_PREPARATION}</p>
              )}
            </strong>
          </li>
          <li>
            <label htmlFor="supplierId">
              Sample Sheet{' '}
              {uploadSampleSheetFlag && (
                <Link to="#" onClick={handleUploadClick}>
                  {' '}
                  - Click here to edit
                </Link>
              )}
            </label>
            {!labSampleObj?.sampleSheetPath && !uploadSampleSheetFlag && (
              <strong className="download-btn">
                <input
                  type="file"
                  id="sampleSheet"
                  style={{ display: 'block' }}
                  onChange={uploadImage}
                  accept="application/pdf"
                />
              </strong>
            )}
            {labSampleObj?.sampleSheetPath && uploadSampleSheetFlag && (
              <Link className="upload-item" to="#" onClick={saveFile}>
                {labSampleObj?.sampleSheet}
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
        </ul>
      </div>
    </div>
  );
};

export default GeneralInfo;
