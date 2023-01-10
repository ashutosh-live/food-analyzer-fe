import React, { useState } from 'react';
import { Button, Modal } from 'react-bootstrap';
import _ from 'underscore';
import { useAppDispatch, useAppSelector } from '../../hooks';
import {
  createReplacementGroup,
  getReplacementGroupGridData,
} from '../../slices/additiveDetail';
type Props = {
  title: string;
  additiveId: number;
  currentEditGroup?: any;
  productAdditivePicklist?: [];
  handleCancel: VoidFunction;
  isShowModal: boolean;
};

export const setGroupDataFunc = (currentEditGroup: any) => {
  const groupData: any = {};
  if (
    currentEditGroup &&
    currentEditGroup.groupData &&
    currentEditGroup.groupId > 0
  ) {
    currentEditGroup.groupData.map((grp: any) => {
      Object.assign(groupData, {
        [grp.additivesPlantReplacementId]: {
          checked: true,
          percent: grp.percentage,
        },
      });
    });
  }
  return groupData;
};

export const setReplacementGroupDataFunc = (
  currentEditGroup: any,
  productAdditivePicklist: any
) => {
  const replacementGroupData: any = {};
  if (
    currentEditGroup &&
    currentEditGroup.groupData &&
    currentEditGroup.groupId > 0
  ) {
    replacementGroupData.groupId = currentEditGroup.groupId;
    replacementGroupData.groupName = currentEditGroup.groupName;
    replacementGroupData.groupData = setGroupDataFunc(currentEditGroup);
    replacementGroupData.additives = [];
    currentEditGroup.additives.length > 0 &&
      currentEditGroup.additives.forEach((element: any) => {
        const productAdditivePicklistIndex =
          productAdditivePicklist &&
          productAdditivePicklist.findIndex(
            (item: any) => item.value === element
          );
        replacementGroupData.additives.push(
          productAdditivePicklist[productAdditivePicklistIndex]
        );
      });
  }
  return replacementGroupData;
};

const AddReplacementGroup = (props: Props) => {
  const dispatch = useAppDispatch();
  const {
    isShowModal,
    title,
    additiveId,
    currentEditGroup,
    productAdditivePicklist,
    handleCancel,
  } = props;
  const { replacementGridData } = useAppSelector(
    (state) => state.additiveDetail
  );

  const [groupData, setGroupData] = useState<any>(
    setGroupDataFunc(currentEditGroup)
  );
  const [replacementGroupData, setReplacementGroupData] = useState(
    setReplacementGroupDataFunc(currentEditGroup, productAdditivePicklist)
  );

  const [errorMessage, setErrorMessage] = useState<string>('');
  const [activeTabPropId, setActiveTabPropId] = useState([]);
  //   const [selectedAdditives, setSelectedAdditives] = useState(
  //     replacementGroupData.additives
  //   );

  const handleGroup = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setReplacementGroupData({
      ...replacementGroupData,
      [event.currentTarget.name]: event.currentTarget.value,
    });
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
        [groupDataId]: { checked: true, percent: 0 },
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
    if (
      replacementGroupData.groupName &&
      replacementGroupData.groupName != '' &&
      replacementGroupData.groupName != null
    ) {
      const updatedData = {
        ...replacementGroupData,
        ['additiveId']: additiveId,
      };
      setReplacementGroupData(updatedData);
      console.log(updatedData);
      dispatch(
        createReplacementGroup(additiveId, updatedData, () => {
          dispatch(getReplacementGroupGridData(additiveId)), handleCancel;
        })
      );
    } else {
      setErrorMessage('Group Name is required');
    }
  };

  return (
    <>
      <Modal
        show={isShowModal}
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
          <div className="create_Replacement_Group">
            <div className="create_Replacement-header">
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
                  <p className="error-msz">{errorMessage}</p>
                )}
              </div>
            </div>
            <div className="table-wrapper table-responsive create_Replacement_Table">
              <table className="table table-formating">
                <thead>
                  <tr>
                    <th scope="col">Select</th>
                    <th scope="col">Plant name</th>
                    <th scope="col">Functionalities</th>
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
                                <div class="checkbox">
                                  <input id="additives_plant_replacement_ids" name="additives_plant_replacement_ids" value={replacement.replacementId.value} checked={
                                    !!groupData[replacement.replacementId.value]
                                  }
                                  onChange={onChangeCheckBox} type="checkbox" />
                                  <label for="additives_plant_replacement_ids"></label>
                                </div>
                                //<input
                                  type="checkbox"
                                  id="additives_plant_replacement_ids"
                                  name="additives_plant_replacement_ids"
                                  value={replacement.replacementId.value}
                                  checked={
                                    !!groupData[replacement.replacementId.value]
                                  }
                                  onChange={onChangeCheckBox}
                                />//
                              </td>
                              <td>
                                {replacement.plantName.label}
                              </td>
                              <td>
                                {replacement.functionality.label}
                              </td>
                              <td>
                                <input
                                  type="text"
                                  id={replacement.replacementId.value}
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
                                      ? groupData[replacement.replacementId.value]
                                          .percent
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
        <Modal.Footer>
          <Button bsPrefix="btn btnSmall" variant="" onClick={handleCancel}>
            Cancel
          </Button>
          <Button
            bsPrefix="btn btnSmall active"
            variant=""
            onClick={handleSubmit}
          >
            Submit
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default AddReplacementGroup;
