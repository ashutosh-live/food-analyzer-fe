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
      <ul className="plantsSection">
        <li>
          <label htmlFor="productCategory">Product category</label>          
          <strong className="disabledselect">
            <Select
              name="productCategory"
              isMulti
              options={productCategoryLookUp}
            />
          </strong>          
        </li>
        <li>
          <label htmlFor="foodCategory">Food category</label>
          <strong className="disabledselect">   
              <Select
                name="foodCategory"
                isMulti
                options={foodCategoryLookUp}
              />            
          </strong>
        </li>
        <li>
          <label htmlFor="function">Function</label>
          <strong>
            <input type="text" name="function" />
          </strong>
        </li>
        <li>
          <label htmlFor="researchId">Prior research ID</label>
          <strong>
            <input type="text" name="researchId" />
          </strong>
        </li>                
        <li>
          <label htmlFor="maxLevel">Max level</label>
          <strong>
            <input type="text" name="maxLevel" />
          </strong>
        </li>
        <li>
          <label htmlFor="number">Number</label>
          <strong>
            <input type="text" name="number" />
          </strong>
        </li>
        <li className="topAlign">
          <label htmlFor="synonyms">Synonyms</label>
          <strong>
            <textarea name="synonyms"></textarea>
          </strong>
        </li>
        <li className="topAlign">
          <label htmlFor="comment">Comment</label>
          <strong>
            <textarea name="comment"></textarea>
          </strong>
        </li>
      </ul>
    </div>
  );
};
export default AdditiveDetailForm;
