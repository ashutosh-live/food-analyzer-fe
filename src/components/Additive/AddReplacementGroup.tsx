import React, { useState } from 'react';
import { Button, Modal } from 'react-bootstrap';
import _ from 'underscore';
import { useAppDispatch, useAppSelector } from '../../hooks';
import Select from 'react-select';
import {
  createReplacementGroup,
  updateReplacementGroup,
} from '../../slices/additiveDetail';
import { hideOverlay, showOverlay } from '../../slices/Overlay';
import { toastNotifyError } from '../../slices/toast';
import { GridRow, LookUp } from '../../utils/types';
import ImageLoader from '../ImageLoader';
import Overlay from '../Overlay';

type Props = {
  title: string;
  additiveId: number;
  currentEditGroup?: GridRow;
  productAdditivePicklist?: [];
  handleCancel: VoidFunction;
  isShowAddReplacement: boolean;
  functionality: number;
};

export const setGroupDataFunc = (currentEditGroupData: GridRow) => {
  const groupData: any = {};
  const currentEditGroup =
    currentEditGroupData && currentEditGroupData.data
      ? currentEditGroupData.data
      : {};
  if (
    currentEditGroup &&
    currentEditGroup.groupData &&
    currentEditGroup.group &&
    currentEditGroup.group.value &&
    +currentEditGroup.group.value > 0
  ) {
    currentEditGroup.groupData.map((grp: any) => {
      Object.assign(groupData, {
        [grp.additivesPlantReplacementId]: {
          checked: true,
          percent: grp.percentage,
          extractionId: grp.extractionId,
        },
      });
    });
  }
  return groupData;
};

export const setReplacementGroupDataFunc = (currentEditGroupData: GridRow) => {
  const replacementGroupData: any = {};
  const currentEditGroup =
    currentEditGroupData && currentEditGroupData.data
      ? currentEditGroupData.data
      : {};
  if (
    currentEditGroup &&
    currentEditGroup.groupData &&
    currentEditGroup.group &&
    currentEditGroup.group.value &&
    +currentEditGroup.group.value > 0
  ) {
    replacementGroupData.groupId = currentEditGroup.group.value;
    replacementGroupData.groupName = currentEditGroup.group.label;
    replacementGroupData.foodCategory =
      currentEditGroup.replacementGroupFoodCategory;
    replacementGroupData.productCategory =
      currentEditGroup.replacementGroupProductCategory;
    replacementGroupData.groupData = setGroupDataFunc(currentEditGroupData);
  }
  return replacementGroupData;
};

const AddReplacementGroup = (props: Props) => {
  const dispatch = useAppDispatch();
  const {
    isShowAddReplacement,
    additiveId,
    currentEditGroup,
    handleCancel,
    functionality,
  } = props;
  const { replacementGridData, productCategoryLookUp, foodCategoryLookUp } =
    useAppSelector((state) => state.additiveDetail);
  const [groupData, setGroupData] = useState<any>(
    setGroupDataFunc(currentEditGroup)
  );
  const [replacementGroupData, setReplacementGroupData] = useState(
    setReplacementGroupDataFunc(currentEditGroup)
  );

  const [errorMessage, setErrorMessage] = useState<string>('');
  const [activeTabPropId, setActiveTabPropId] = useState([]);
  const [selectedFoodCategory, setSelectedFoodCategory] = useState<LookUp[]>(
    replacementGroupData.foodCategory
  );
  const [selectedProductCategory, setSelectedProductCategory] = useState<
    LookUp[]
  >(replacementGroupData.productCategory);

  const handleGroup = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setReplacementGroupData({
      ...replacementGroupData,
      [event.currentTarget.name]: event.currentTarget.value,
    });
    setErrorMessage('');
  };

  const onChangeCheckBox = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value: groupDataId } = event.currentTarget;
    if (groupData[groupDataId]) {
      const { [groupDataId]: removeKey, ...updatedGroupData } = groupData;
      setGroupData(updatedGroupData);
      setReplacementGroupData({
        ...replacementGroupData,
        ['groupData']: updatedGroupData,
      });
    } else {
      const updatedArray = {
        ...groupData,
        [groupDataId]: {
          checked: true,
          percent: 0,
          extractionId: event.currentTarget.id,
        },
      };
      setGroupData(updatedArray);
      setReplacementGroupData({
        ...replacementGroupData,
        ['groupData']: updatedArray,
      });
      setActiveTabPropId([...activeTabPropId, event.currentTarget.value]);
    }
  };

  const onPercentChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    //console.log(!isNaN(+event.currentTarget.value));
    setGroupData({
      ...groupData,
      [event.currentTarget.name]: {
        checked: true,
        extractionId: event.currentTarget.id,
        percent:
          !isNaN(+event.currentTarget.value) &&
          +event.currentTarget.value <= 100
            ? +event.currentTarget.value
            : groupData[event.currentTarget.name].percent,
      },
    });
    setReplacementGroupData({
      ...replacementGroupData,
      ['groupData']: {
        ...groupData,
        [event.currentTarget.name]: {
          checked: true,
          extractionId: event.currentTarget.id,
          percent:
            !isNaN(+event.currentTarget.value) &&
            +event.currentTarget.value <= 100
              ? +event.currentTarget.value
              : groupData[event.currentTarget.name].percent,
        },
      },
    });
  };

  const handleSubmit = () => {
    (async () => {
      dispatch(showOverlay());
      if (
        replacementGroupData.groupName &&
        replacementGroupData.groupName != '' &&
        replacementGroupData.groupName != null &&
        replacementGroupData.groupData &&
        Object.keys(replacementGroupData.groupData).length > 0
      ) {
        const updatedData = {
          ...replacementGroupData,
          ['additiveId']: additiveId,
          ['functionalityId']: functionality,
          ['foodCategory']: selectedFoodCategory,
          ['productCategory']: selectedProductCategory,
        };
        setReplacementGroupData(updatedData);
        currentEditGroup && currentEditGroup.id
          ? await dispatch(
              updateReplacementGroup(
                additiveId,
                +currentEditGroup.id,
                updatedData,
                handleCancel
              )
            )
          : await dispatch(
              createReplacementGroup(additiveId, updatedData, handleCancel)
            );
        await dispatch(hideOverlay());
      } else {
        if (
          !replacementGroupData.groupName ||
          replacementGroupData.groupName == '' ||
          replacementGroupData.groupName == null
        ) {
          setErrorMessage('Group Name is required');
        } else if (
          !replacementGroupData ||
          !replacementGroupData.groupData ||
          (replacementGroupData &&
            replacementGroupData.groupData &&
            Object.keys(replacementGroupData.groupData).length === 0) ||
          (replacementGroupData.groupData &&
            replacementGroupData.groupData.length == 0)
        ) {
          dispatch(toastNotifyError('Please select the plant to create group'));
        }
        await dispatch(hideOverlay());
      }
    })();
  };
  const handleSelectChange = (
    selectID: string,
    selectedOption: { value: number; label: string }
  ) => {
    selectID == 'foodCategory' && setSelectedFoodCategory(selectedOption);

    selectID == 'productCategory' && setSelectedProductCategory(selectedOption);
  };
  return (
    <>
      <Modal
        show={isShowAddReplacement}
        dialogClassName="confirmation-modal replacementTagging-modal"
        onHide={handleCancel}
        animation={false}
      >
        <Modal.Header closeButton>
          <h4 className="commanHeading">
            <ImageLoader
              name="plusCircle.svg"
              className="me-3 "
              alt="plusCircle.svg"
            />
            {currentEditGroup && currentEditGroup.id
              ? 'Edit Replacement Group'
              : 'Create Replacement Group'}
          </h4>
        </Modal.Header>
        <Modal.Body>
          <div className="create_Replacement_Group">
            <div className="create_Replacement-header">
              <div className="col-Top-left">
                <label className="fmtBold" htmlFor="form2Example1">
                  Group Name
                </label>
                <div className="create-groupName">
                  <input
                    type="text"
                    id="groupName"
                    name="groupName"
                    className={
                      errorMessage
                        ? ' groupField-Input error'
                        : 'groupField-Input'
                    }
                    value={replacementGroupData.groupName}
                    onChange={(e) => handleGroup(e)}
                  />
                  {errorMessage && errorMessage != '' && (
                    <p className="create-groupName error-msz">{errorMessage}</p>
                  )}
                </div>
              </div>
              <div className="col-Top-right">
                <Button
                  bsPrefix="btn btnSmall active"
                  variant=""
                  onClick={handleSubmit}
                >
                  Submit
                </Button>
              </div>
            </div>
            <div className="create_Replacement-form">
              <ul>
                <li>
                  <label className="fmtBold" htmlFor="form2Example1">
                    Product Category
                  </label>
                  <div className="create-groupName">
                    <Select
                      name="productCategory"
                      options={productCategoryLookUp}
                      onChange={(selectedOption) =>
                        handleSelectChange('productCategory', selectedOption)
                      }
                      isMulti={true}
                      value={selectedProductCategory}
                    />
                    {errorMessage && errorMessage != '' && (
                      <p className="create-groupName error-msz">
                        {errorMessage}
                      </p>
                    )}
                  </div>
                </li>
                <li>
                  <label className="fmtBold" htmlFor="form2Example1">
                    Food Category
                  </label>
                  <div className="create-groupName">
                    <Select
                      name="foodCategory"
                      isMulti
                      options={foodCategoryLookUp}
                      onChange={(selectedOption) =>
                        handleSelectChange('foodCategory', selectedOption)
                      }
                      value={selectedFoodCategory}
                    />
                    {errorMessage && errorMessage != '' && (
                      <p className="create-groupName error-msz">
                        {errorMessage}
                      </p>
                    )}
                  </div>
                </li>
              </ul>
            </div>
            <div className="table-wrapper table-responsive create_Replacement_Table">
              <table className="table table-formating">
                <thead>
                  <tr>
                    <th scope="col">Select</th>
                    <th scope="col">Plant name</th>
                    <th scope="col">Plant Part</th>
                    <th scope="col">Form</th>
                    <th scope="col">Functionality</th>
                    <th scope="col">Preparation</th>
                    <th scope="col">Percentage</th>
                  </tr>
                </thead>
                <tbody>
                  {replacementGridData &&
                  replacementGridData.rowList.length > 0 ? (
                    <>
                      {_.map(
                        replacementGridData.rowList,
                        (replacementData: any, index: number) => {
                          const replacement = replacementData.data;

                          return (
                            <tr key={index}>
                              <td>
                                <div className="checkbox">
                                  <input
                                    id={replacement.preparation.value}
                                    name="additives_plant_replacement_ids"
                                    value={replacement.replacementId.value}
                                    checked={
                                      !!groupData[
                                        replacement.replacementId.value
                                      ]
                                    }
                                    onChange={onChangeCheckBox}
                                    type="checkbox"
                                  />
                                  <label
                                    htmlFor={replacement.preparation.value}
                                  ></label>
                                </div>
                                {/* //
                                <input
                                  type="checkbox"
                                  id="additives_plant_replacement_ids"
                                  name="additives_plant_replacement_ids"
                                  value={replacement.replacementId.value}
                                  checked={
                                    !!groupData[replacement.replacementId.value]
                                  }
                                  onChange={onChangeCheckBox}
                                />
                                // */}
                              </td>
                              <td>{replacement.plantName.label}</td>
                              <td>{replacement.plantPart.label}</td>
                              <td>{replacement.plantForm.label}</td>
                              <td>{replacement.functionality.label}</td>
                              <td>
                                <div>{replacement.preparation.label}</div>
                              </td>
                              <td>
                                <input
                                  type="text"
                                  id={replacement.preparation.value}
                                  className={
                                    activeTabPropId.includes(
                                      replacement.replacementId.value
                                    )
                                      ? 'groupField-Input  hide-Input'
                                      : 'groupField-Input'
                                  }
                                  name={replacement.replacementId.value}
                                  readOnly={
                                    !groupData[replacement.replacementId.value]
                                  }
                                  value={
                                    groupData[replacement.replacementId.value]
                                      ? groupData[
                                          replacement.replacementId.value
                                        ].percent
                                      : ''
                                  }
                                  onChange={onPercentChange}
                                />
                              </td>
                            </tr>
                          );
                        }
                      )}
                    </>
                  ) : (
                    <>
                      <tr>
                        <td colSpan={6}>
                          <div
                            className={
                              'd-flex mt-2 justify-content-center align-items-center flex-wrap'
                            }
                          >
                            No Record Present
                          </div>
                        </td>
                      </tr>
                    </>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </Modal.Body>
        <Overlay />
      </Modal>
    </>
  );
};

export default AddReplacementGroup;
