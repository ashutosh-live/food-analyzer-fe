import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
// import _debounce from 'lodash/debounce';

import { useAppDispatch, useAppSelector } from '../../hooks';
import { getTabPropsValues, updatePlantProp } from '../../slices/plantDetail';
import { SERVICE_STATUS } from '../../utils/types';
import ImageLoader from './../ImageLoader';
interface TabPaneProps {
  tabID: string;
  tabProps: Record<string, string>[];
  plantId: number;
  plantExtractionId: number;
}

const PlantPropertiesForm = ({
  tabID,
  tabProps,
  plantId,
  plantExtractionId,
}: TabPaneProps) => {
  const dispatch = useAppDispatch();
  const { plantProps } = useAppSelector((state) => state.plantDetail);
  const progressStatus = useAppSelector((state) => state.plantDetail.status);

  const [activeTabPropId, setActiveTabPropId] = useState('');
  const [tabPropsValues, setTabPropsValues] = useState({
    ...(plantProps[tabID] || {}),
  });

  useEffect(() => {
    if (plantExtractionId)
      dispatch(getTabPropsValues(tabID, plantId, plantExtractionId));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tabID, plantExtractionId]);

  useEffect(() => {
    setTabPropsValues({
      ...(plantProps[tabID] || {}),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plantProps]);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ID: string
  ) => {
    const updatedTabPropsValues = {
      ...tabPropsValues,
      [ID]: event.currentTarget.value,
    };
    setTabPropsValues(updatedTabPropsValues);
  };

  const handleBlur = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ID: string
  ) => {
    setActiveTabPropId(ID);
    dispatch(
      updatePlantProp(
        tabID,
        plantId,
        plantExtractionId,
        event.currentTarget.name,
        tabPropsValues[ID],
        () => {
          dispatch(getTabPropsValues(tabID, plantId, plantExtractionId));
        }
      )
    );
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
              </label>
              {Type === 'textarea' && (
                <textarea
                  key={ID}
                  name={DbName}
                  value={tabPropsValues[ID] || ''}
                  onChange={(e) => handleChange(e, ID)}
                  onBlur={(e) => handleBlur(e, ID)}
                ></textarea>
              )}
              {Type === 'number' && (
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
function tabID(tabID: any, plantId: any, plantExtractionId: any): any {
  throw new Error('Function not implemented.');
}
