import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Select from 'react-select';

import { useAppDispatch, useAppSelector } from '../../hooks';
import {
  getTabPropsValues,
  updateAdditiveProperty,
  uploadSampleSheets,
} from '../../slices/additiveDetail';
import { ADDITIVE_MSG, PROP_MSG } from '../../utils/messages';
import {
  ComponentProps,
  SERVICE_STATUS,
  SampleSheetData,
} from '../../utils/types';
import { validateProperty } from '../../utils/validation';
import ImageLoader from '../ImageLoader';
import { hideOverlay, showOverlay } from '../../slices/Overlay';

interface AdditivePropertiesFormProps {
  tabID: string;
  tabProps: ComponentProps[];
  dataID: number;
}

const AdditivePropertiesForm = ({
  tabID,
  tabProps,
  dataID,
}: AdditivePropertiesFormProps) => {
  const dispatch = useAppDispatch();
  const { additiveProps, sampleSheets } = useAppSelector(
    (state) => state.additiveDetail
  );

  const progressStatus = useAppSelector(
    (state) => state.additiveDetail.updatePropertyStatus
  );

  const [activeTabPropId, setActiveTabPropId] = useState('');
  const [activeTabPropError, setActiveTabPropError] = useState(false);

  const [tabPropsValues, setTabPropsValues] = useState({
    ...(additiveProps[tabID] || {}),
  });
  const [changeValue, setChangeValue] = useState(false);
  const [isFieldValidate, setIsFieldValidate] = useState(false);

  useEffect(() => {
    if (dataID) dispatch(getTabPropsValues(tabID, dataID));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tabID, dataID]);

  useEffect(() => {
    setTabPropsValues({
      ...(additiveProps[tabID] || {}),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [additiveProps]);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ID: string,
    Type: string
  ) => {
    const { value } = event.currentTarget;
    if (tabPropsValues[ID] != value) {
      setChangeValue(true);
      setIsFieldValidate(true);
    }
    if (value != '' && !validateProperty(value, Type)) {
      setActiveTabPropId(ID);
      setIsFieldValidate(false);
    }

    const updatedTabPropsValues = {
      ...tabPropsValues,
      [ID]: event.currentTarget.value,
    };
    setActiveTabPropError(false);
    setTabPropsValues(updatedTabPropsValues);
  };

  const handleBlur = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ID: string
  ) => {
    const updatedAdditiveName = !!(
      ID === 'additiveName' && event.currentTarget.value === ''
    );

    if (
      changeValue &&
      ID === 'additiveName' &&
      event.currentTarget.value === ''
    ) {
      setActiveTabPropId(ID);
      setActiveTabPropError(updatedAdditiveName);
    }

    if (changeValue && isFieldValidate && !updatedAdditiveName) {
      setChangeValue(false);
      setActiveTabPropId(ID);
      dispatch(
        updateAdditiveProperty(
          tabID,
          dataID,
          event.currentTarget.name,
          tabPropsValues[ID],
          () => {
            dispatch(getTabPropsValues(tabID, dataID));
          }
        )
      );
    }
  };

  //Function to upload plant images
  const uploadSheets = (
    event: React.ChangeEvent<HTMLInputElement>,
    ID: string
  ) => {
    alert(ID);
    const selectedFilesCount = event.currentTarget.files?.length || 0;
    console.log(selectedFilesCount);
    console.log(ID);
    const formdata = new FormData();
    [...event.currentTarget.files].forEach((file) => {
      //add default on first image upload
      formdata.append('sampleSheets', file);
    });
    dispatch(showOverlay());
    dispatch(
      uploadSampleSheets(formdata, dataID, ID, () => {
        dispatch(hideOverlay());
      })
    );
  };
  return (
    <div className="tabsDetail-container">
      <ul className="tabsListing">
        {tabProps.map(({ ID, Label, Type, ReadOnly, Required, ClassName }) => {
          return (
            <>
              <li key={ID}>
                <label htmlFor={ID}>
                  {`${Label}${Required ? ' *' : ''}`}
                  {progressStatus === SERVICE_STATUS.INPROGRESS &&
                    activeTabPropId === ID &&
                    !activeTabPropError && (
                      <strong id={ID}>
                        <ImageLoader
                          className="imgFirst"
                          name="spin.svg"
                          alt=""
                          title=""
                        />
                      </strong>
                    )}
                  {progressStatus === SERVICE_STATUS.SUCCESS &&
                    activeTabPropId === ID &&
                    !activeTabPropError && (
                      <strong id={ID}>
                        <span className="autoHide">Saved</span>
                      </strong>
                    )}
                  {progressStatus === SERVICE_STATUS.FAILED &&
                    activeTabPropId === ID && (
                      <strong id={ID}>
                        <span className="autoHide"></span>
                      </strong>
                    )}
                </label>
                {Type === 'text' && (
                  <span>
                    <input
                      type="text"
                      key={ID}
                      name={ID}
                      value={tabPropsValues[ID] || ''}
                      onChange={(e) => handleChange(e, ID, Type)}
                      onBlur={(e) => handleBlur(e, ID)}
                      readOnly={ReadOnly}
                      className={ClassName}
                    />
                    {activeTabPropError && activeTabPropId === ID && (
                      <p className="error-msz">{ADDITIVE_MSG.ENTER_ADD_NAME}</p>
                    )}
                  </span>
                )}
                {Type === 'textarea' && (
                  <textarea
                    key={ID}
                    name={ID}
                    value={tabPropsValues[ID] || ''}
                    onChange={(e) => handleChange(e, ID, Type)}
                    onBlur={(e) => handleBlur(e, ID)}
                  ></textarea>
                )}
                {Type === 'select' && (
                  <Select name={ID} isDisabled={ReadOnly} />
                )}

                {(Type === 'number' ||
                  Type === 'decimalNegativePositive' ||
                  Type === 'range' ||
                  Type === 'decimal') && (
                  <span>
                    <input
                      type="text"
                      key={ID}
                      name={ID}
                      value={tabPropsValues[ID] || ''}
                      onChange={(e) => handleChange(e, ID, Type)}
                      onBlur={(e) => handleBlur(e, ID)}
                      readOnly={ReadOnly}
                      className={ClassName}
                    />
                    {activeTabPropId === ID && !isFieldValidate && (
                      <p className="number-error-msz">
                        {Label}
                        {Type === 'number'
                          ? PROP_MSG.NUMBER
                          : Type === 'decimalNegativePositive' ||
                            Type === 'decimal'
                          ? PROP_MSG.DECIMAL
                          : Type === 'range'
                          ? PROP_MSG.RANGE
                          : ' Field is required'}
                      </p>
                    )}
                  </span>
                )}
                {/* {Type === 'fileUpload' && (
                  <>
                    <input
                      type="file"
                      multiple={true}
                      id="formFile"
                      style={{ display: 'none' }}
                      onChange={(e) => uploadSheets(e, ID)}
                      accept=".pdf,.doc"
                    />
                    <label className="addBtn" htmlFor="formFile">
                      <ImageLoader
                        className="imgFirst img-fluid"
                        name="plus.svg"
                        alt=""
                        title=""
                      />
                      <ImageLoader
                        className="imghover img-fluid"
                        name="plus-green.svg"
                        alt=""
                        title=""
                      />
                    </label>
                  </>
                )} */}
              </li>
              {Type === 'fileUpload' && (
                <li key="fileUpload" className="fullCol">
                  <label htmlFor="sampleSheet" aria-hidden>
                    Sample Sheet - ( Click To upload )
                  </label>
                  <strong className="download-btn">
                    <input
                      type="file"
                      id="sampleSheet"
                      style={{ display: 'none' }}
                      onChange={(e) => uploadSheets(e, ID)}
                      accept="application/pdf"
                      multiple={true}
                    />
                  </strong>

                  {tabPropsValues['additiveUploadSheets'] &&
                    tabPropsValues['additiveUploadSheets'].length > 0 &&
                    tabPropsValues['additiveUploadSheets'].map(
                      (sampleSheet: SampleSheetData) => (
                        <Link
                          key={sampleSheet.sampleSheetId}
                          className="upload-item"
                          to="#"
                        >
                          {sampleSheet.fileName}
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
                          <span>
                            <ImageLoader
                              className="imgFirst img-fluid"
                              name="del-icon.png"
                            />
                            <ImageLoader
                              className="imghover img-fluid"
                              name="del-icon-hover.png"
                            />
                          </span>
                        </Link>
                      )
                    )}
                </li>
              )}
            </>
          );
        })}
      </ul>
    </div>
  );
};

export default AdditivePropertiesForm;
