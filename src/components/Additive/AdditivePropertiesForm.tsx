import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
// import _debounce from 'lodash/debounce';

import { useAppDispatch, useAppSelector } from '../../hooks';
import {
  getTabPropsValues,
  updateAdditiveProp,
} from '../../slices/plantDetail';
import { SERVICE_STATUS } from '../../utils/types';
import ImageLoader from './../ImageLoader';
interface AdditivePropertiesFormProps {
  tabID: string;
  tabProps: Record<string, string>[];
  dataID: number;
}

const AdditivePropertiesForm = ({
  tabID,
  tabProps,
  dataID,
}: AdditivePropertiesFormProps) => {
  const dispatch = useAppDispatch();
  const { additiveProps } = useAppSelector((state) => state.additiveDetail);
  const progressStatus = useAppSelector((state) => state.additiveDetail.status);

  const [activeTabPropId, setActiveTabPropId] = useState('');
  const [tabPropsValues, setTabPropsValues] = useState({
    ...(additiveProps[tabID] || {}),
  });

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
  };

  return (
    <div className="tabsDetail-container additiveBlock">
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
              <span>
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
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default AdditivePropertiesForm;
