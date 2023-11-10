import Select from 'react-select';
import { Button, Modal } from 'react-bootstrap';
import { LookUp } from '../../utils/types';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { useEffect, useState } from 'react';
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
import DataGrid from '../DataGrid';
import { OTHER_PRIOR_ADDITIVES } from '../../utils/additive';
interface ReplacementTaggingProp {
  showReplacementTagging: boolean;
  additiveId: number;
  additiveReplacementId: number;
  productCategoryLookUp: LookUp[];
  foodCategoryLookUp: LookUp[];
  handleCancel?: VoidFunction;
  handleDoneModal: () => void;
  setSelectedFoodCategory: (inputText: LookUp[]) => void;
  setSelectedProductCategory: (inputText: LookUp[]) => void;
  selectedProductCategory?: LookUp[];
  selectedFoodCategory?: LookUp[];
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
  const { productCategoryLookUp, foodCategoryLookUp, otherPriorReplacements } =
    useAppSelector((state) => state.additiveDetail);
  const [foodCategoryError, setFoodCategoryError] = useState('');
  const [productCategoryError, setProductCategoryError] = useState('');

  const dispatch = useAppDispatch();
  const handleAdditiveClick = (rowItem: {
    id: number | string;
    data: { additiveName: { value: number; label: string } };
  }) => {
    window.open(`/additives/${rowItem.data.additiveName.value}`, '_blank');
  };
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
                setSelectedProductCategory(
                  productCategoryLookUp.filter((obj) =>
                    replacementTagDt.productCategory.includes(obj.value)
                  )
                );
              replacementTagDt.foodCategory &&
                replacementTagDt.foodCategory.length > 0 &&
                setSelectedFoodCategory(
                  foodCategoryLookUp.filter((obj) =>
                    replacementTagDt.foodCategory.includes(obj.value)
                  )
                );
            }
          )
        );
      }
      await dispatch(hideOverlay());
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [additiveReplacementId]);

  const handleSelectChange = (selectID: string, selectedOption: any) => {
    if (selectID === 'foodCategory') {
      setSelectedFoodCategory(selectedOption);
      setFoodCategoryError('');
    }

    if (selectID === 'productCategory') {
      setSelectedProductCategory(selectedOption);
      setProductCategoryError('');
    }

    selectID === 'status' && setStatus(selectedOption.value);
    selectID === 'replacementType' && setReplacementType(selectedOption.value);
  };
  const onChange = (comment: string) => {
    setComment(comment);
  };
  const handleLocalDoneModal = () => {
    if (
      selectedFoodCategory &&
      selectedFoodCategory?.length > 0 &&
      selectedProductCategory &&
      selectedProductCategory?.length > 0
    ) {
      handleDoneModal();
    } else {
      (!selectedFoodCategory ||
        (selectedFoodCategory && selectedFoodCategory.length == 0)) &&
        setFoodCategoryError('Please select the food category');
      (!selectedProductCategory ||
        (selectedProductCategory && selectedProductCategory.length == 0)) &&
        setProductCategoryError('Please select the product category');
    }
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
              </li>
              
              
              {/* <li className="btnSection">
                <Button
                  bsPrefix="btn btnSmall"
                  variant=""
                  onClick={handleCancel}
                >
                  Cancel
                </Button>
                <Button
                  bsPrefix="btn btnSmall active"
                  variant=""
                  onClick={handleLocalDoneModal}
                >
                  Done
                </Button>
              </li> */}
            </ul>
            <div className="additive-Full-sec">
              <div className="additive-col-new">                
                <div className="product-title-header">
                  <div className="product-title">
                    Product Category<span>*</span>
                  </div>
                  <div className="add-col">
                      <a href="#">Add Field</a>
                  </div>
                </div>  
                <ul className="newCol-Full">
                  <li>
                      <div className="close-header">
                        <button type="button" class="btn-close" ></button>
                      </div>  
                      <div className="block-1">
                        <label htmlFor="productCategory">
                          Product Category<span>*</span>
                        </label>
                        <Select
                          name="productCategory"
                          isMulti
                          options={productCategoryLookUp}
                          onChange={(selectedOption) =>
                            handleSelectChange('productCategory', selectedOption)
                          }
                          value={selectedProductCategory}
                        />
                        <p className="error">{productCategoryError}</p>
                      </div>
                      <div className="block-2">
                        <label htmlFor="productCategory">
                          Product Category<span>*</span>
                        </label>
                        <Select
                          name="productCategory"
                          isMulti
                          options={productCategoryLookUp}
                          onChange={(selectedOption) =>
                            handleSelectChange('productCategory', selectedOption)
                          }
                          value={selectedProductCategory}
                        />
                        <p className="error">{productCategoryError}</p>
                      </div>
                      <div className="block-3">
                        <label htmlFor="comment">Comments</label>
                        <textarea
                          name="comment"
                          value={comment}
                          onChange={(e) => onChange(e.currentTarget.value)}
                          placeholder="Write your comments here"
                        /> 
                      </div>    
                    </li>                    
                </ul> 
              </div>
              <div className="additive-col-new">
                <div className="product-title-header">
                  <div className="product-title">
                     Food Category<span>*</span>
                  </div>
                  <div className="add-col">
                      <a href="#">Add Field</a>
                  </div>
                </div>  
                <ul className="newCol-Full">                  
                  <li>
                    <div className="block-1">
                      <label htmlFor="foodCategory">
                        Food Category<span>*</span>
                      </label>
                      <Select
                        name="foodCategory"
                        isMulti
                        options={foodCategoryLookUp}
                        onChange={(selectedOption) =>
                          handleSelectChange('foodCategory', selectedOption)
                        }
                        value={selectedFoodCategory}
                      />
                      <p className="error">{foodCategoryError}</p>
                    </div> 
                    <div className="block-2">
                      <label htmlFor="foodCategory">
                        Food Category<span>*</span>
                      </label>
                      <Select
                        name="foodCategory"
                        isMulti
                        options={foodCategoryLookUp}
                        onChange={(selectedOption) =>
                          handleSelectChange('foodCategory', selectedOption)
                        }
                        value={selectedFoodCategory}
                      />
                      <p className="error">{foodCategoryError}</p>
                    </div>  
                    <div className="block-3">
                        <label htmlFor="comment">Comments</label>
                        <textarea
                          name="comment"
                          value={comment}
                          onChange={(e) => onChange(e.currentTarget.value)}
                          placeholder="Write your comments here"
                        /> 
                      </div>
                  </li>             
                </ul> 
              </div>                  
            </div>  
            {additiveReplacementId > 0 && (
              <div className="additiveTable-New">
                <h3>Other Replacements</h3>
                <DataGrid
                  dataGridSettings={{
                    ...OTHER_PRIOR_ADDITIVES,
                    showResult: false,
                  }}
                  gridData={{
                    ...otherPriorReplacements,
                    totalResultCount: otherPriorReplacements.totalResultCount,
                  }}
                  onRowClick={handleAdditiveClick}
                />
              </div>
            )}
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
