import { Link } from 'react-router-dom';
import { Carousel } from 'react-responsive-carousel';

import ImageLoader from '../ImageLoader';
import { SERVICE_STATUS } from '../../utils/types';
import { useAppSelector } from '../../hooks';
import Select from 'react-select';

interface AdditiveDetailFormProps {
  tabID: string;
  tabProps: Record<string, string>[];
  dataID: number;
}

const AdditiveDetailForm = ({ dataID }: AdditiveDetailFormProps) => {
  const additiveId = dataID;
  console.log(additiveId);
  const { additivesData, foodCategoryLookUp, productCategoryLookUp } =
    useAppSelector((state) => state.additiveDetail);

  //if (!additivesData || !additivesData.name) return <div />;

  return (
    <div className="tabsDetail-container">
      <ul className="plantsSection colSmall">
        <li>
          <label htmlFor="productCategory">Product category</label>
          <span>
            <strong>
              <Select
                name="productCategory"
                isMulti
                options={productCategoryLookUp}
              />
            </strong>
          </span>
        </li>
        <li>
          <label htmlFor="function">Function</label>
          <span>
            <input type="text" name="function" />
          </span>
        </li>
        <li>
          <label htmlFor="researchId">Prior research ID</label>
          <span>
            <input type="text" name="researchId" />
          </span>
        </li>
        <li className="topAlign">
          <label htmlFor="synonyms">Synonyms</label>
          <span>
            <textarea name="synonyms"></textarea>
          </span>
        </li>
      </ul>
      <ul className="plantsSection">
        <li>
          <label htmlFor="foodCategory">Food category</label>
          <span>
            <strong>
              <Select
                name="foodCategory"
                isMulti
                options={foodCategoryLookUp}
              />
            </strong>
          </span>
        </li>

        <li>
          <label htmlFor="maxLevel">Max level</label>
          <span>
            <input type="text" name="maxLevel" />
          </span>
        </li>
        <li>
          <label htmlFor="number">Number</label>
          <span>
            <input type="text" name="number" />
          </span>
        </li>
        <li className="topAlign">
          <label htmlFor="comment">Comment</label>
          <span>
            <textarea name="comment"></textarea>
          </span>
        </li>
      </ul>
    </div>
  );
};
export default AdditiveDetailForm;
