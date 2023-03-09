import React, { useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';
import _ from 'underscore';
import { useAppDispatch, useAppSelector } from '../../hooks';
import {
  getReplacementGroupPropsValues,
  updateReplacementGroupPropsValues,
} from '../../slices/additiveDetail';
import { hideOverlay, showOverlay } from '../../slices/Overlay';
import { PROP_MSG } from '../../utils/messages';
import { REPLACEMENT_FUNCTIONALITY_PROPERTIES } from '../../utils/replacementGroupProperties';
import { SERVICE_STATUS } from '../../utils/types';
import { validateProperty } from '../../utils/validation';
import ImageLoader from '../ImageLoader';
import Overlay from '../Overlay';
type Props = {
  title: string;
  groupId: number;
  handleCancel: VoidFunction;
  isShowAddProperties: boolean;
  functionality: number;
};

const ReplacementGroupProperties = ({
  isShowAddProperties,
  title,
  handleCancel,
  functionality,
  groupId,
}: Props) => {
  const dispatch = useAppDispatch();

  const {
    replacementGroupProps,
    updateReplacementGroupPropertyStatus,
    errorMsg,
    additiveFunctionalityName,
  } = useAppSelector((state) => state.additiveDetail);

  const [activeTabPropId, setActiveTabPropId] = useState('');
  const [changeValue, setChangeValue] = useState(false);
  const [isFieldValidate, setIsFieldValidate] = useState(false);
  const [propsValues, setPropsValues] = useState({
    ...(replacementGroupProps || {}),
  });
  useEffect(() => {
    if (groupId > 0 && additiveFunctionalityName != '' && functionality > 0) {
      (async () => {
        dispatch(showOverlay());
        await dispatch(
          getReplacementGroupPropsValues(
            groupId,
            functionality,
            additiveFunctionalityName.trim().toLowerCase()
          )
        );
        await dispatch(hideOverlay());
      })();
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [groupId]);

  useEffect(() => {
    setPropsValues({
      ...(replacementGroupProps || {}),
    });
    setChangeValue(false);
  }, [replacementGroupProps, groupId]);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ID: string,
    Type: string
  ) => {
    const { value } = event.currentTarget;
    if (propsValues[ID] != value) {
      setChangeValue(true);
      setIsFieldValidate(true);
    }
    if (value != '' && !validateProperty(value, Type)) {
      setActiveTabPropId(ID);
      setIsFieldValidate(false);
      return;
    }

    const updatedPropsValues = {
      ...propsValues,
      [ID]: event.currentTarget.value,
    };
    setPropsValues(updatedPropsValues);
  };
  const handleBlur = (ID: string, DbName: string) => {
    if (changeValue && isFieldValidate) {
      setChangeValue(false);
      setIsFieldValidate(true);
      setActiveTabPropId(ID);
      dispatch(
        updateReplacementGroupPropsValues(
          groupId,
          functionality,
          DbName,
          propsValues[ID],
          () => {
            dispatch(
              getReplacementGroupPropsValues(
                groupId,
                functionality,
                additiveFunctionalityName.trim().toLowerCase()
              )
            );
          }
        )
      );
    }
  };
  return (
    <>
      <Modal
        show={isShowAddProperties}
        dialogClassName="confirmation-modal replacementTagging-modal"
        onHide={handleCancel}
        animation={false}
      >
        <Modal.Header closeButton>
          <h4 className="commanHeading">
            {/* <img src={Images.PlusCircleSvg} className="me-3 " alt="" />  */}
            {title}
          </h4>
        </Modal.Header>
        <Modal.Body>
          <div className="tabsDetail-container">
            <ul className="tabsListing">
              {errorMsg !== 'Record Not Found' ? (
                REPLACEMENT_FUNCTIONALITY_PROPERTIES.map((obj, key) => {
                  if (
                    obj.FunctionalityName.includes(
                      additiveFunctionalityName.trim().toLowerCase()
                    )
                  ) {
                    return (
                      <li key={key}>
                        <label>
                          {obj.Label}
                          {obj.Unit != '' ? ' (' + obj.Unit + ')' : ''}
                          {updateReplacementGroupPropertyStatus ===
                            SERVICE_STATUS.INPROGRESS &&
                            activeTabPropId === obj.ID && (
                              <strong id={obj.DbName}>
                                <ImageLoader
                                  className="imgFirst"
                                  name="spin.svg"
                                  alt=""
                                  title=""
                                />
                              </strong>
                            )}
                          {updateReplacementGroupPropertyStatus ===
                            SERVICE_STATUS.SUCCESS &&
                            activeTabPropId === obj.ID && (
                              <strong id={obj.DbName}>
                                <span className="autoHide saved">Saved</span>
                              </strong>
                            )}
                          {updateReplacementGroupPropertyStatus ===
                            SERVICE_STATUS.FAILED &&
                            activeTabPropId === obj.ID && (
                              <strong id={obj.DbName}>
                                <span className="autoHide error">Error</span>
                              </strong>
                            )}
                        </label>
                        {(obj.Type === 'number' ||
                          obj.Type === 'decimal' ||
                          obj.Type === 'decimalNegativePositive' ||
                          obj.Type === 'range') && (
                          <span>
                            <input
                              type="text"
                              key={obj.ID}
                              name={obj.DbName}
                              value={propsValues[obj.ID] || ''}
                              onChange={(e) =>
                                handleChange(e, obj.ID, obj.Type)
                              }
                              onBlur={() => handleBlur(obj.ID, obj.DbName)}
                              readOnly={obj.ReadOnly}
                            ></input>
                            {activeTabPropId === obj.ID && !isFieldValidate && (
                              <p className="number-error-msz">
                                {obj.Label}
                                {obj.Type === 'number'
                                  ? PROP_MSG.NUMBER
                                  : obj.Type === 'decimalNegativePositive' ||
                                    obj.Type === 'decimal'
                                  ? PROP_MSG.DECIMAL
                                  : obj.Type === 'range'
                                  ? PROP_MSG.RANGE
                                  : 'Field is required'}
                              </p>
                            )}
                          </span>
                        )}
                        {obj.Type === 'textarea' && (
                          <textarea
                            key={obj.ID}
                            name={obj.DbName}
                            value={propsValues[obj.ID] || ''}
                            onChange={(e) => handleChange(e, obj.ID, obj.Type)}
                            onBlur={() => handleBlur(obj.ID, obj.DbName)}
                            readOnly={obj.ReadOnly}
                          ></textarea>
                        )}
                        {obj.Type === 'text' && (
                          <input
                            type="text"
                            key={obj.ID}
                            name={obj.DbName}
                            value={propsValues[obj.ID] || ''}
                            onChange={(e) => handleChange(e, obj.ID, obj.Type)}
                            onBlur={() => handleBlur(obj.ID, obj.DbName)}
                            readOnly={obj.ReadOnly}
                          />
                        )}
                      </li>
                    );
                  }
                })
              ) : (
                <li>Properties Not Found</li>
              )}
            </ul>
          </div>
        </Modal.Body>
        <Overlay />
      </Modal>
    </>
  );
};

export default ReplacementGroupProperties;
