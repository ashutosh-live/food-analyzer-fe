import Select from 'react-select';
import ImageLoader from '../ImageLoader';
import { Button, Modal } from 'react-bootstrap';
import {
  FoodCategoryLookUp,
  LookUp,
  ProductCategoryLookUp,
} from '../../utils/types';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { useEffect } from 'react';
import {
  getAdditiveReplacementTags,
  getOtherPriorAdditives,
} from '../../slices/additiveDetail';
import Overlay from '../Overlay';
import { hideOverlay, showOverlay } from '../../slices/Overlay';
import {
  PRIOR_REPLACEMENT_STATUS_LIST,
  PRIOR_REPLACEMENT_TYPE_LIST,
} from '../../utils/constants';
import { Link } from 'react-router-dom';
import _ from 'underscore';
import OtherReplacements from './OtherReplacements';
interface ReplacementTaggingProp {
  showReplacementTagging: boolean;
  additiveId: number;
  additiveReplacementId: number;
  productCategoryLookUp: LookUp[];
  foodCategoryLookUp: LookUp[];
  handleCancel?: VoidFunction;
  handleDoneModal: () => void;
  setSelectedFoodCategory: (inputText: FoodCategoryLookUp[]) => void;
  selectedFoodCategory: FoodCategoryLookUp[];
  setSelectedProductCategory: (inputText: ProductCategoryLookUp[]) => void;
  selectedProductCategory: ProductCategoryLookUp[];
  setComment: (inputText: string) => void;
  comment: string;
  setReplacementType: (inputText: string | number) => void;
  setStatus: (inputText: string | number) => void;
  replacementType: string | number;
  status: string | number;
}

const ReplacementTagging = ({
  additiveId,
  additiveReplacementId,
  showReplacementTagging,
  handleCancel,
  handleDoneModal,
  setSelectedFoodCategory,
  setSelectedProductCategory,
  selectedProductCategory,
  selectedFoodCategory,
  setComment,
  comment,
  setReplacementType,
  setStatus,
  replacementType,
  status,
}: ReplacementTaggingProp) => {
  const { productCategoryLookUp, foodCategoryLookUp } = useAppSelector(
    (state) => state.additiveDetail
  );
  const dispatch = useAppDispatch();

  useEffect(() => {
    additiveReplacementId > 0 &&
      dispatch(getOtherPriorAdditives(additiveReplacementId));
    (async () => {
      dispatch(showOverlay());
      if (additiveId > 0 && additiveReplacementId > 0) {
        await dispatch(
          getAdditiveReplacementTags(
            additiveId,
            additiveReplacementId,
            (replacementTagDt: any) => {
              replacementTagDt.productCategory &&
                replacementTagDt.productCategory.length > 0 &&
                setSelectedProductCategory(replacementTagDt.productCategory);
              replacementTagDt.foodCategory &&
                replacementTagDt.foodCategory.length > 0 &&
                setSelectedFoodCategory(replacementTagDt.foodCategory);
            }
          )
        );
      } else {
        setSelectedProductCategory([
          {
            dataId: 1 + '-PC',
            value: '',
            status: '',
            comment: '',
          },
        ]);
        setSelectedFoodCategory([
          {
            dataId: 1 + '-FC',
            value: '',
            status: '',
            comment: '',
          },
        ]);
      }
      await dispatch(hideOverlay());
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [additiveReplacementId]);

  const handleSelectChange = (selectID: string, selectedOption: any) => {
    selectID === 'status' && setStatus(selectedOption.value);
    selectID === 'replacementType' && setReplacementType(selectedOption.value);
  };
  const onChange = (comment: string) => {
    setComment(comment);
  };
  const handleLocalDoneModal = () => {
    handleDoneModal();
  };

  const handleAddProductCategory = () => {
    let dataId = 1;
    if (selectedProductCategory && selectedProductCategory?.length > 0) {
      const currentDataIdArr = selectedProductCategory[
        selectedProductCategory?.length - 1
      ].dataId
        .toString()
        .split('-');
      dataId = +currentDataIdArr[0] + 1;
    }

    setSelectedProductCategory([
      ...selectedProductCategory,
      {
        dataId: dataId + '-PC',
        value: '',
        status: '',
        comment: '',
      },
    ]);
  };
  const handleRemoveProductCategory = (
    removeProductCategory: ProductCategoryLookUp
  ) => {
    const filteredArray = selectedProductCategory.filter(
      (item) => item.dataId !== removeProductCategory.dataId
    );
    setSelectedProductCategory(filteredArray);
  };
  const handleProductCategoryChange = (
    selectedOption: any,
    currentProductCategory: ProductCategoryLookUp
  ) => {
    const filteredArray = [...selectedProductCategory];
    const index = _.findIndex(filteredArray, {
      dataId: currentProductCategory.dataId,
    });
    const updateobj: ProductCategoryLookUp = { ...currentProductCategory };
    updateobj['value'] = selectedOption.value;
    updateobj['categoryError'] = '';
    filteredArray[index] = updateobj;
    setSelectedProductCategory(filteredArray);
  };
  const handleProductCategoryStatus = (
    selectedOption: any,
    currentProductCategory: ProductCategoryLookUp
  ) => {
    const filteredArray = [...selectedProductCategory];
    const index = _.findIndex(filteredArray, {
      dataId: currentProductCategory.dataId,
    });
    const updateobj: ProductCategoryLookUp = { ...currentProductCategory };
    updateobj['status'] = selectedOption.value;
    filteredArray[index] = updateobj;
    updateobj['statusError'] = '';
    setSelectedProductCategory(filteredArray);
  };
  const handleProductCategoryComment = (
    comment: string,
    currentProductCategory: ProductCategoryLookUp
  ) => {
    const filteredArray = [...selectedProductCategory];
    const index = _.findIndex(filteredArray, {
      dataId: currentProductCategory.dataId,
    });
    const updateobj: ProductCategoryLookUp = { ...currentProductCategory };
    updateobj['comment'] = comment;
    filteredArray[index] = updateobj;
    setSelectedProductCategory(filteredArray);
    console.log(updateobj);
  };
  // Food Category Section
  const handleAddFoodCategory = () => {
    let dataId = 1;
    if (selectedFoodCategory && selectedFoodCategory?.length > 0) {
      const currentDataIdArr = selectedFoodCategory[
        selectedFoodCategory?.length - 1
      ].dataId
        .toString()
        .split('-');
      dataId = +currentDataIdArr[0] + 1;
    }

    setSelectedFoodCategory([
      ...selectedFoodCategory,
      {
        dataId: dataId + '-FC',
        value: '',
        status: '',
        comment: '',
      },
    ]);
  };
  const handleRemoveFoodCategory = (removeFoodCategory: FoodCategoryLookUp) => {
    const filteredArray = selectedFoodCategory.filter(
      (item) => item.value != removeFoodCategory.value
    );
    setSelectedFoodCategory(filteredArray);
  };
  const handleFoodCategoryChange = (
    selectedOption: any,
    currentFoodCategory: FoodCategoryLookUp
  ) => {
    const filteredArray = [...selectedFoodCategory];
    const index = _.findIndex(filteredArray, {
      dataId: currentFoodCategory.dataId,
    });
    const updateobj: FoodCategoryLookUp = { ...currentFoodCategory };
    updateobj['value'] = selectedOption.value;
    filteredArray[index] = updateobj;
    setSelectedFoodCategory(filteredArray);
  };
  const handleFoodCategoryStatus = (
    selectedOption: any,
    currentFoodCategory: FoodCategoryLookUp
  ) => {
    const filteredArray = [...selectedFoodCategory];
    const index = _.findIndex(filteredArray, {
      dataId: currentFoodCategory.dataId,
    });
    const updateobj: FoodCategoryLookUp = { ...currentFoodCategory };
    updateobj['status'] = selectedOption.value;
    filteredArray[index] = updateobj;
    setSelectedFoodCategory(filteredArray);
  };
  const handleFoodCategoryComment = (
    comment: string,
    currentFoodCategory: FoodCategoryLookUp
  ) => {
    const filteredArray = [...selectedFoodCategory];
    const index = _.findIndex(filteredArray, {
      dataId: currentFoodCategory.dataId,
    });
    const updateobj: FoodCategoryLookUp = { ...currentFoodCategory };
    updateobj['comment'] = comment;
    filteredArray[index] = updateobj;
    setSelectedFoodCategory(filteredArray);
    console.log(updateobj);
  };

  return (
    <>
      <Modal
        show={showReplacementTagging}
        dialogClassName="confirmation-modal replacementTagging-modal"
        onHide={handleCancel}
        animation={false}
      >
        <Modal.Header closeButton>
          <h3>Replacement Details</h3>
        </Modal.Header>
        <Modal.Body>
          <div className="replacementTagging-container">
            <div className="replacementTagging-main-block">
              <ul className="replacementTagging-list">
                <li>
                  <div className="mergeCol">
                    <label htmlFor="status">Status</label>
                    <Select
                      name="status"
                      options={PRIOR_REPLACEMENT_STATUS_LIST}
                      onChange={(selectedOption) =>
                        handleSelectChange('status', selectedOption)
                      }
                      value={PRIOR_REPLACEMENT_STATUS_LIST.find(
                        (obj) => obj.value == status
                      )}
                    />
                  </div>
                  <div className="mergeCol">
                    <label htmlFor="replacementType">Replacement Type</label>
                    <Select
                      name="replacementType"
                      options={PRIOR_REPLACEMENT_TYPE_LIST}
                      onChange={(selectedOption) =>
                        handleSelectChange('replacementType', selectedOption)
                      }
                      value={PRIOR_REPLACEMENT_TYPE_LIST.find(
                        (obj) => obj.value == replacementType
                      )}
                    />
                  </div>
                </li>
                <li>
                  <label htmlFor="comment">Comments</label>
                  <textarea
                    name="comment"
                    value={comment}
                    onChange={(e) => onChange(e.currentTarget.value)}
                    placeholder="Write your comments here"
                  />
                  <span class="historylink">History 
                    <div className="closeIcon">
                      <ImageLoader
                        className="imgFirst img-fluid"
                        name="down-arrow.png"
                      />
                      <ImageLoader
                        className="imghover img-fluid"
                        name="down-arrow-green.png"
                      />                      
                    </div>
                  </span>
                </li>
              </ul>
              <div className="historyBlock-listing">
                
                <table>
                  <thead>
                    <tr>
                      <th>Comments</th>
                      <th>Added By, Added on</th>                    
                    </tr>
                  </thead>
                  <tbody>  
                    <tr>
                      <td>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</td>
                      <td>
                        <label>
                          <h3>Test Tulika Software</h3>
                          <p>08-09-2023</p>
                        </label>
                      </td>                    
                   </tr>
                    <tr>
                      <td>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</td>
                      <td>James Smith, Alex Rob</td>                    
                   </tr>
                    <tr>
                      <td>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</td>
                      <td>James Smith, Alex Rob</td>                    
                   </tr>
                  </tbody> 
                </table>
              </div>
            </div>   
            <div className="additive-Full-sec">
              <div className="additive-col-new">
                <div className="product-title-header">
                  <div className="product-title">
                    Product Category
                    <Link
                      to="#"
                      className="addBtn"
                      onClick={handleAddProductCategory}
                    >
                      <span>
                        <ImageLoader
                          className="imgFirst img-fluid"
                          name="plus.svg"
                        />
                        <ImageLoader
                          className="imghover img-fluid"
                          name="plus-green.svg"
                        />
                      </span>
                    </Link>
                  </div>
                </div>
                <ul className="newCol-Full">
                  {selectedProductCategory &&
                    selectedProductCategory.length > 0 &&
                    selectedProductCategory.map((productCategory, key) => {
                      //for the product categoty picklist
                      let pLookUp = [
                        { label: 'Select...', value: '' },
                        ...productCategoryLookUp,
                      ];
                      selectedProductCategory.map((fd) => {
                        pLookUp = pLookUp.filter(
                          (item: LookUp) =>
                            item.value != fd.value ||
                            item.value == productCategory.value
                        );
                      });
                      return (
                        <li key={key}>
                          <div className="close-header">
                            <button
                              type="button"
                              className="btn-close"
                              onClick={() =>
                                handleRemoveProductCategory(productCategory)
                              }
                            ></button>
                          </div>

                          <div className="main-block">
                            <div className="block-1">
                              <label htmlFor="productCategory">
                                Product Category
                              </label>
                              <Select
                                name="productCategory"
                                isSearchable
                                options={pLookUp}
                                onChange={(selectedOption) =>
                                  handleProductCategoryChange(
                                    selectedOption,
                                    productCategory
                                  )
                                }
                                value={pLookUp.find(
                                  (obj) => obj.value == productCategory.value
                                )}
                              />
                              <p className="error">
                                {productCategory.categoryError &&
                                  productCategory.categoryError}
                              </p>
                            </div>
                            <div className="block-1">
                              <label htmlFor="productCategory">Status</label>
                              <Select
                                name="status"
                                options={PRIOR_REPLACEMENT_STATUS_LIST}
                                onChange={(selectedOption) =>
                                  handleProductCategoryStatus(
                                    selectedOption,
                                    productCategory
                                  )
                                }
                                value={PRIOR_REPLACEMENT_STATUS_LIST.find(
                                  (obj) => obj.value == productCategory.status
                                )}
                              />
                              <p className="error">
                                {productCategory.statusError &&
                                  productCategory.statusError}
                              </p>
                            </div>
                          </div>
                          <div className="main-block">
                            <div className="block-3">
                              <label htmlFor="comment">Comments</label>
                              <textarea
                                name="comment"
                                value={productCategory.comment}
                                onChange={(e) =>
                                  handleProductCategoryComment(
                                    e.currentTarget.value,
                                    productCategory
                                  )
                                }
                                placeholder="Write your comments here"
                              />
                            </div>
                          </div>
                        </li>
                      );
                    })}
                </ul>
              </div>
              <div className="additive-col-new">
                <div className="product-title-header">
                  <div className="product-title">
                    Food Category
                    <Link
                      to="#"
                      className="addBtn"
                      onClick={handleAddFoodCategory}
                    >
                      <span>
                        <ImageLoader
                          className="imgFirst img-fluid"
                          name="plus.svg"
                        />
                        <ImageLoader
                          className="imghover img-fluid"
                          name="plus-green.svg"
                        />
                      </span>
                    </Link>
                  </div>
                </div>
                <ul className="newCol-Full">
                  {selectedFoodCategory &&
                    selectedFoodCategory.length > 0 &&
                    selectedFoodCategory.map((foodCategory, key) => {
                      //for the food categoty picklist
                      let fLookUp = [
                        { label: 'Select...', value: '' },
                        ...foodCategoryLookUp,
                      ];
                      selectedFoodCategory.map((fd) => {
                        fLookUp = fLookUp.filter(
                          (item: LookUp) =>
                            item.value != fd.value ||
                            item.value == foodCategory.value
                        );
                      });
                      return (
                        <li key={key}>
                          <div className="close-header">
                            <button
                              type="button"
                              className="btn-close"
                              onClick={() =>
                                handleRemoveFoodCategory(foodCategory)
                              }
                            ></button>
                          </div>

                          <div className="main-block">
                            <div className="block-1">
                              <label htmlFor="foodCategory">
                                Food Category
                              </label>
                              <Select
                                name="foodCategory"
                                isSearchable
                                options={fLookUp}
                                onChange={(selectedOption) =>
                                  handleFoodCategoryChange(
                                    selectedOption,
                                    foodCategory
                                  )
                                }
                                value={fLookUp.find(
                                  (obj) => obj.value == foodCategory.value
                                )}
                              />
                              <p className="error">
                                {foodCategory.categoryError &&
                                  foodCategory.categoryError}
                              </p>
                            </div>
                            <div className="block-1">
                              <label htmlFor="status">Status</label>
                              <Select
                                name="status"
                                options={PRIOR_REPLACEMENT_STATUS_LIST}
                                onChange={(selectedOption) =>
                                  handleFoodCategoryStatus(
                                    selectedOption,
                                    foodCategory
                                  )
                                }
                                value={PRIOR_REPLACEMENT_STATUS_LIST.find(
                                  (obj) => obj.value == foodCategory.status
                                )}
                              />
                              <p className="error">
                                {foodCategory.statusError &&
                                  foodCategory.statusError}
                              </p>
                            </div>
                          </div>
                          <div className="main-block">
                            <div className="block-3">
                              <label htmlFor="comment">Comments</label>
                              <textarea
                                name="comment"
                                value={foodCategory.comment}
                                onChange={(e) =>
                                  handleFoodCategoryComment(
                                    e.currentTarget.value,
                                    foodCategory
                                  )
                                }
                                placeholder="Write your comments here"
                              />
                            </div>
                          </div>
                        </li>
                      );
                    })}
                </ul>
              </div>
            </div>
            {additiveReplacementId > 0 && <OtherReplacements />}
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button bsPrefix="btn btnSmall" variant="" onClick={handleCancel}>
            Cancel
          </Button>
          <Button
            bsPrefix="btn btnSmall active"
            variant=""
            onClick={handleLocalDoneModal}
          >
            Done
          </Button>
        </Modal.Footer>
        <Overlay />
      </Modal>
    </>
  );
};

export default ReplacementTagging;
