import React from 'react';
import { LookUp } from '../../utils/types';
interface AdditiveReplacementTaggingProp {
  additiveId: number;
  productCategoryLookUp: LookUp[];
  foodCategoryLookUp: LookUp[];
}

const AdditiveReplacementTagging = ({
  additiveId,
  productCategoryLookUp,
  foodCategoryLookUp,
}: AdditiveReplacementTaggingProp) => {
  console.log(additiveId);
  console.log(productCategoryLookUp);
  console.log(foodCategoryLookUp);
  return (
    <>
      <div>
        <div className="form-outline formInput">
          <label className="form-label fmtBold" htmlFor="form2Example1">
            Tag Additive Replacement
          </label>
          <div className="groupName"></div>
        </div>
      </div>
    </>
  );
};

export default AdditiveReplacementTagging;
