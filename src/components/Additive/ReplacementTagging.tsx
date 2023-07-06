import Select from 'react-select';
import { Button, Modal } from 'react-bootstrap';
import { LookUp } from '../../utils/types';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { useEffect } from 'react';
import { getAdditiveReplacementTags } from '../../slices/additiveDetail';
import Overlay from '../Overlay';
import { hideOverlay, showOverlay } from '../../slices/Overlay';
import { PRIOR_REPLACEMENT_STATUS_LIST, PRIOR_REPLACEMENT_TYPE_LIST } from '../../utils/constants';
interface ReplacementTaggingProp {
  showReplacementTagging: boolean;
  additiveId: number;
  additiveReplacementId: number;
  productCategoryLookUp: LookUp[];
  foodCategoryLookUp: LookUp[];
  handleCancel?: VoidFunction;
  handleDoneModal?: VoidFunction;
  setSelectedFoodCategory: (inputText: LookUp[]) => void;
  setSelectedProductCategory: (inputText: LookUp[]) => void;
  selectedProductCategory?: LookUp[];
  selectedFoodCategory?: LookUp[];
  setComment: (inputText: string) => void;
  comment: string;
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
}: ReplacementTaggingProp) => {
  const { productCategoryLookUp, foodCategoryLookUp } = useAppSelector(
    (state) => state.additiveDetail
  );
  const dispatch = useAppDispatch();
  useEffect(() => {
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
              setComment(replacementTagDt.comment);
            }
          )
        );
      }
      await dispatch(hideOverlay());
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [additiveReplacementId]);

  const handleSelectChange = (
    selectID: string,
    selectedOption: { value: number; label: string }
  ) => {
    if (selectID === 'foodCategory') {
      setSelectedFoodCategory(selectedOption);
    } else if (selectID === 'productCategory') {
      setSelectedProductCategory(selectedOption);
    }
  };
  const onChange = (comment: string) => {
    setComment(comment);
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
          <h3>Replacement Tagging</h3>
        </Modal.Header>
        <Modal.Body>
          <div className="replacementTagging-container">
            <ul className="replacementTagging-list">
              <li>
                <label htmlFor="replacementStatus">Replacement Status</label>
                <Select
                  name="replacementStatus"
                  options={PRIOR_REPLACEMENT_STATUS_LIST}
                  onChange={(selectedOption) =>
                    handleSelectChange('replacementStatus', selectedOption)
                  }
                  value={selectedProductCategory}
                />
              </li>
              <li>
                <label htmlFor="replacementType">Replacement Type</label>
                <Select
                  name="replacementType"
                  options={PRIOR_REPLACEMENT_TYPE_LIST}
                  onChange={(selectedOption) =>
                    handleSelectChange('replacementType', selectedOption)
                  }
                  value={selectedProductCategory}
                />
              </li>
              <li>
                <label htmlFor="productCategory">Product Category</label>
                <Select
                  name="productCategory"
                  isMulti
                  options={productCategoryLookUp}
                  onChange={(selectedOption) =>
                    handleSelectChange('productCategory', selectedOption)
                  }
                  value={selectedProductCategory}
                />
              </li>
              <li>
                <label htmlFor="foodCategory">Food Category</label>
                <Select
                  name="foodCategory"
                  isMulti
                  options={foodCategoryLookUp}
                  onChange={(selectedOption) =>
                    handleSelectChange('foodCategory', selectedOption)
                  }
                  value={selectedFoodCategory}
                />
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
            onClick={handleDoneModal}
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
