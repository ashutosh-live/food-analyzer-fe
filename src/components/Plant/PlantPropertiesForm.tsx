import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { useAppDispatch, useAppSelector } from '../../hooks';
import { getTabPropsValues, updatePlantProp } from '../../slices/plantDetail';
import { PLANT_PROP_MSG } from '../../utils/messages';
import { SERVICE_STATUS } from '../../utils/types';
import {
  validateNegativePostive,
  validateNumber,
} from '../../utils/validation';
import ImageLoader from './../ImageLoader';
interface TabPaneProps {
  tabID: string;
  tabProps: Record<string, string>[];
  dataID: number;
  plantExtractionId: number;
  readOnly: boolean;
}

const PlantPropertiesForm = ({
  tabID,
  tabProps,
  dataID,
  plantExtractionId,
  readOnly,
}: TabPaneProps) => {
  const dispatch = useAppDispatch();
  const { plantProps } = useAppSelector((state) => state.plantDetail);
  const progressStatus = useAppSelector((state) => state.plantDetail.status);

  const [activeTabPropId, setActiveTabPropId] = useState('');
  const [tabPropsValues, setTabPropsValues] = useState({
    ...(plantProps[tabID] || {}),
  });
  const [changeValue, setChangeValue] = useState(false);
  const [fieldValidation, setFieldValidaton] = useState(false);
  useEffect(() => {
    if (plantExtractionId)
      dispatch(getTabPropsValues(tabID, dataID, plantExtractionId));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tabID, plantExtractionId]);

  useEffect(() => {
    setTabPropsValues({
      ...(plantProps[tabID] || {}),
    });
    // eslint-disable`-next-line react-hooks/exhaustive-deps
  }, [plantProps]);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ID: string,
    Type: string
  ) => {
    const { value } = event.currentTarget;
    if (tabPropsValues[ID] != value) {
      setChangeValue(true);
      setFieldValidaton(true);
    }
    if (
      value != '' &&
      Type === 'decimalNegativePositive' &&
      !validateNegativePostive(value)
    ) {
      setActiveTabPropId(ID);
      setFieldValidaton(false);
    }
    if (value != '' && Type === 'number' && !validateNumber(value)) {
      setActiveTabPropId(ID);
      setFieldValidaton(false);
    }

    const updatedTabPropsValues = {
      ...tabPropsValues,
      [ID]: value,
    };
    setTabPropsValues(updatedTabPropsValues);
  };

  const handleBlur = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ID: string
  ) => {
    if (changeValue && fieldValidation) {
      setChangeValue(false);
      setActiveTabPropId(ID);
      dispatch(
        updatePlantProp(
          tabID,
          dataID,
          plantExtractionId,
          event.currentTarget.name,
          tabPropsValues[ID],
          () => {
            dispatch(getTabPropsValues(tabID, dataID, plantExtractionId));
          }
        )
      );
    }
  };

  return (
    <div className="tabsDetail-container">
      <ul className="tabsListing">
        {tabProps.map(({ ID, DbName, Label, Type }) => {
          return (
            <li key={ID}>
              <label>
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
                  onBlur={(e) => handleBlur(e, ID)}
                  readOnly={readOnly}
                ></textarea>
              )}
              {(Type === 'number' || 'decimalNegativePositive') && (
                <span>
                  <input
                    type="text"
                    key={ID}
                    name={DbName}
                    value={tabPropsValues[ID] || ''}
                    onChange={(e) => handleChange(e, ID, Type)}
                    onBlur={(e) => handleBlur(e, ID)}
                    readOnly={readOnly}
                  ></input>
                  {activeTabPropId === ID && !fieldValidation && (
                    <p className="number-error-msz">
                      {Label}
                      {Type === 'number'
                        ? PLANT_PROP_MSG.NUMBER
                        : PLANT_PROP_MSG.DECIMAL}
                    </p>
                  )}
                </span>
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
