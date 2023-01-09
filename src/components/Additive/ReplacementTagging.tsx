import React, { useEffect, useState } from 'react';
import Select from 'react-select';
import { Button, Modal } from 'react-bootstrap';
import { LookUp } from '../../utils/types';
import {
  getFoodCategoriesLookUp,
  getProductCategoriesLookUp,
} from '../../slices/additiveDetail';
import { useAppDispatch, useAppSelector } from '../../hooks';
interface ReplacementTaggingProp {
  showReplacementTagging: boolean;
  additiveId: number;
  productCategoryLookUp: LookUp[];
  foodCategoryLookUp: LookUp[];
  handleCancel?: VoidFunction;
  setSelectedFoodCategory: (inputText: LookUp[]) => void;
  setSelectedProductCategory: (inputText: LookUp[]) => void;
}

const ReplacementTagging = ({
  additiveId,
  showReplacementTagging,
  handleCancel,
  setSelectedFoodCategory,
  setSelectedProductCategory,
}: ReplacementTaggingProp) => {
  //   const [selectedFoodCategory, setSelectedFoodCategory] = useState([]);
  //   const [selectedProductCategory, setSelectedFoodCategory] = useState([]);
  const dispatch = useAppDispatch();
  const { productCategoryLookUp, foodCategoryLookUp, additiveReplacementId } =
    useAppSelector((state) => state.additiveDetail);

  useEffect(() => {
    dispatch(getProductCategoriesLookUp());
    dispatch(getFoodCategoriesLookUp());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [additiveId]);

  const handleSelectChange = (
    selectID: string,
    selectedOption: { value: number; label: string }
  ) => {
    console.log(selectedOption);
    if (selectID === 'foodCategory') {
      setSelectedFoodCategory(selectedOption);
    } else if (selectID === 'productCategory') {
      setSelectedProductCategory(selectedOption);
    }
  };

  const handleDone = () => {
    console.log(additiveId);
  };

  return (
    <>
      <Modal
        show={showReplacementTagging}
        dialogClassName="confirmation-modal replacementTagging-modal"
        onHide={handleCancel}
        animation={false}
      >
        <Modal.Header closeButton></Modal.Header>
        <Modal.Body>
          <div className="replacementTagging-container">
            <h3>Replacement Tagging Form</h3>
            <ul className="replacementTagging-list">
              <li>
                <Select
                name="productCategory"
                isMulti
                options={productCategoryLookUp}
                onChange={(selectedOption) =>
                  handleSelectChange('productCategory', selectedOption)
                }
                //value={selectedProductCategory}
                // value={productCategoryLookUp.filter(
                //   (obj) => obj.value === selectedFoodCategory.productCategory
                // )}
                />
              </li>
              <li>
                <Select
                  name="foodCategory"
                  isMulti
                  options={foodCategoryLookUp}
                  onChange={(selectedOption) =>
                    handleSelectChange('foodCategory', selectedOption)
                  }
                  //value={selectedFoodCategory}
                />
              </li>
            </ul>
          </div>  
        </Modal.Body>
        <Modal.Footer>
          <Button bsPrefix="btn btnSmall" variant="" onClick={handleCancel}>
            Cancel
          </Button>
          <Button
            bsPrefix="btn btnSmall active"
            variant=""
            onClick={handleCancel}
          >
            Done
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default ReplacementTagging;
