import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { useAppDispatch, useAppSelector } from '../../hooks';
import { getTabPropsValues, updatePlantProp } from '../../slices/plantDetail';
import { PROP_MSG } from '../../utils/messages';
import { AdditiveFunctionalityField, SERVICE_STATUS } from '../../utils/types';
import { validateProperty } from '../../utils/validation';
import ImageLoader from './../ImageLoader';
import { ADDITIVE_SUGGESION_FILTERS } from '../../utils/additiveFunctionalityMapping';
interface TabPaneProps {
  tabID: string;
  tabProps: Record<string, any>[];
  dataID: number;
  plantExtractionId: number;
  readOnly: boolean;
  functionality: number;
  functionalityName: string;
}

const PlantPropertiesForm = ({
  tabID,
  tabProps,
  dataID,
  plantExtractionId,
  readOnly,
  functionality,
  functionalityName,
}: TabPaneProps) => {
  const dispatch = useAppDispatch();
  const { plantProps } = useAppSelector((state) => state.plantDetail);
  const progressStatus = useAppSelector(
    (state) => state.plantDetail.updatePropertyStatus
  );

  const [activeTabPropId, setActiveTabPropId] = useState('');
  const [tabPropsValues, setTabPropsValues] = useState({
    ...(plantProps[tabID] || {}),
  });
  const [changeValue, setChangeValue] = useState(false);
  const [isFieldValidate, setIsFieldValidate] = useState(false);
  useEffect(() => {
    if (plantExtractionId > -1) {
      dispatch(getTabPropsValues(tabID, dataID, plantExtractionId));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tabID, plantExtractionId]);

  useEffect(() => {
    setTabPropsValues({
      ...(plantProps[tabID] || {}),
    });
    setChangeValue(false);
  }, [plantProps, tabID]);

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
      return;
    }

    const updatedTabPropsValues = {
      ...tabPropsValues,
      [ID]: event.currentTarget.value,
    };
    setTabPropsValues(updatedTabPropsValues);
  };

  const handleBlur = (ID: string, DbName: string) => {
    if (changeValue && isFieldValidate) {
      setChangeValue(false);
      setIsFieldValidate(true);
      setActiveTabPropId(ID);
      dispatch(
        updatePlantProp(
          tabID,
          dataID,
          plantExtractionId,
          DbName,
          tabPropsValues[ID],
          () => {
            dispatch(getTabPropsValues(tabID, dataID, plantExtractionId));
          }
        )
      );
    }
  };
  const handleTinyIntClick = (
    ID: string,
    DbName: string,
    Value: number | string
  ) => {
    const updatedTabPropsValues = {
      ...tabPropsValues,
      [ID]: Value,
    };
    setTabPropsValues(updatedTabPropsValues);
    setActiveTabPropId(ID);
    dispatch(
      updatePlantProp(tabID, dataID, plantExtractionId, DbName, Value, () => {
        dispatch(getTabPropsValues(tabID, dataID, plantExtractionId));
      })
    );
  };

  return (
    <div className="tabsDetail-container">
      <ul className="tabsListing">
        {tabProps.map((tabObj) => {
          const ID = tabObj.ID;
          const DbName = tabObj.DbName;
          const Label = tabObj.Label;
          const Type = tabObj.Type;
          //
          const additiveFunctionalityArr: AdditiveFunctionalityField[] =
            ADDITIVE_SUGGESION_FILTERS[functionalityName] &&
            ADDITIVE_SUGGESION_FILTERS[functionalityName];
          const newadditiveFunctionalityArr =
            additiveFunctionalityArr &&
            additiveFunctionalityArr.length > 0 &&
            additiveFunctionalityArr.filter(
              (additiveObjField: AdditiveFunctionalityField) =>
                additiveObjField.ID == ID && additiveObjField.highlight == true
            );
          //
          // const FunctionalityArr: number[] = tabObj.Functionality
          //   ? tabObj.Functionality
          //   : [];
          // console.log(functionalityName);
          // console.log(newadditiveFunctionalityArr);
          // console.log(FunctionalityArr.includes(functionality), functionality);
          return (
            <li key={ID}>
              <label
                // className={
                //   FunctionalityArr.includes(functionality) ? 'current' : ''
                // }
                className={
                  newadditiveFunctionalityArr &&
                  newadditiveFunctionalityArr.length > 0
                    ? 'current'
                    : ''
                }
              >
                {Label}
                {progressStatus === SERVICE_STATUS.INPROGRESS &&
                  activeTabPropId === ID && (
                    <strong id={DbName}>
                      <ImageLoader
                        className="imgFirst"
                        name="spin.svg"
                        alt=""
                        title=""
                      />
                    </strong>
                  )}
                {progressStatus === SERVICE_STATUS.SUCCESS &&
                  activeTabPropId === ID && (
                    <strong id={DbName}>
                      <span className="autoHide">Saved</span>
                    </strong>
                  )}
              </label>
              {Type === 'textarea' && (
                <textarea
                  key={ID}
                  name={DbName}
                  value={tabPropsValues[ID] || ''}
                  onChange={(e) => handleChange(e, ID, Type)}
                  onBlur={() => handleBlur(ID, DbName)}
                  readOnly={readOnly}
                ></textarea>
              )}
              {Type === 'text' && (
                <span>
                  <input
                    type="text"
                    key={ID}
                    name={DbName}
                    value={tabPropsValues[ID] || ''}
                    onChange={(e) => handleChange(e, ID, Type)}
                    onBlur={() => handleBlur(ID, DbName)}
                    readOnly={readOnly}
                  ></input>
                  {activeTabPropId === ID && !isFieldValidate && (
                    <p className="number-error-msz">
                      {Label}
                      {PROP_MSG.TEXT}
                    </p>
                  )}
                </span>
              )}
              {(Type === 'number' ||
                Type === 'decimalNegativePositive' ||
                Type === 'range' ||
                Type === 'decimal') && (
                <span>
                  <input
                    type="text"
                    key={ID}
                    name={DbName}
                    value={tabPropsValues[ID] || ''}
                    onChange={(e) => handleChange(e, ID, Type)}
                    onBlur={() => handleBlur(ID, DbName)}
                    readOnly={readOnly}
                  ></input>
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
              {Type === 'tinyInt' && (
                <ol className="pagination">
                  <li
                    className={
                      tabPropsValues[ID] === 1 ? 'number active' : 'number'
                    }
                  >
                    <Link
                      to="#"
                      key={DbName}
                      onClick={() => handleTinyIntClick(ID, DbName, 1)}
                      className={DbName}
                    >
                      <span>Yes</span>
                    </Link>
                  </li>
                  <li
                    className={
                      tabPropsValues[ID] === 0 ? 'number active' : 'number'
                    }
                  >
                    <Link
                      to="#"
                      key={DbName}
                      onClick={() => handleTinyIntClick(ID, DbName, 0)}
                      className={DbName}
                    >
                      <span>No</span>
                    </Link>
                  </li>
                </ol>
              )}
              {Type === 'pagination_number' && (
                <ol className="pagination">
                  <li className="number">
                    <span>1</span>
                  </li>
                  <li>
                    <Link to="#">2</Link>
                  </li>
                  <li>
                    <Link to="#">3</Link>
                  </li>
                  <li>
                    <Link to="#">4</Link>
                  </li>
                  <li>
                    <Link to="#">5</Link>
                  </li>
                </ol>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default PlantPropertiesForm;
