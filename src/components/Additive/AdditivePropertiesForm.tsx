import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Select from 'react-select';

import { useAppDispatch, useAppSelector } from '../../hooks';
import {
  getTabPropsValues,
  updateAdditiveProperty,
} from '../../slices/additiveDetail';
import { ADDITIVE_MSG } from '../../utils/messages';
import { ComponentProps, SERVICE_STATUS } from '../../utils/types';
import ImageLoader from '../ImageLoader';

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
  const { additiveProps } = useAppSelector((state) => state.additiveDetail);

  const progressStatus = useAppSelector((state) => state.additiveDetail.status);

  const [activeTabPropId, setActiveTabPropId] = useState('');
  const [activeTabPropError, setActiveTabPropError] = useState(false);

  const [tabPropsValues, setTabPropsValues] = useState({
    ...(additiveProps[tabID] || {}),
  });
  const [changeValue, setChangeValue] = useState(false);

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
    tabPropsValues[ID] != event.currentTarget.value ? setChangeValue(true) : '';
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
    if (changeValue && !updatedAdditiveName) {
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
  return (
    <div className="tabsDetail-container">
      <ul className="tabsListing">
        {tabProps.map(({ ID, DbName, Label, Type, ReadOnly, Required }) => {
          return (
            <li key={ID}>
              <label htmlFor={ID}>
                {`${Label}${Required ? '*' : ''}`}
                {progressStatus === SERVICE_STATUS.INPROGRESS &&
                  activeTabPropId === ID &&
                  !activeTabPropError && (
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
                  activeTabPropId === ID &&
                  !activeTabPropError && (
                    <strong id={DbName}>
                      <span className="autoHide">Saved</span>
                    </strong>
                  )}
              </label>
              {/* {Type === 'text' && className === 'disabledselect' && (
                <input
                  type="text"
                  readOnly={className === 'disabledselect' ? true : false}
                  key={ID}
                  name={DbName}
                  value={tabPropsValues[ID] || ''}
                />
              )} */}
              {Type === 'text' && (
                <input
                  type="text"
                  key={ID}
                  name={DbName}
                  value={tabPropsValues[ID] || ''}
                  onChange={(e) => handleChange(e, ID)}
                  onBlur={(e) => handleBlur(e, ID)}
                  readOnly={ReadOnly}
                />
              )}
              {/* {Type === 'textarea' && className === 'disabledselect' && (
                <textarea
                  key={ID}
                  name={DbName}
                  readOnly
                  value={tabPropsValues[ID] || ''}
                ></textarea>
              )} */}
              {Type === 'textarea' && (
                <textarea
                  key={ID}
                  name={DbName}
                  value={tabPropsValues[ID] || ''}
                  onChange={(e) => handleChange(e, ID)}
                  onBlur={(e) => handleBlur(e, ID)}
                ></textarea>
              )}
              {Type === 'select' && (
                <Select name={DbName} isDisabled={ReadOnly} />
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
              {activeTabPropError && activeTabPropId === ID && (
                <p className="error-msz">{ADDITIVE_MSG.ENTER_ADD_NAME}</p>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default AdditivePropertiesForm;
