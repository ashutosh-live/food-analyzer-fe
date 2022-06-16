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
          <Select
            name="productCategory"
            isMulti
            options={productCategoryLookUp}
          />          
        </li>
        <li>
          <label htmlFor="foodCategory">Food category</label>          
          <Select name="foodCategory" isMulti options={foodCategoryLookUp} />          
        </li>
        <li>
          <label htmlFor="function">Function</label>          
          <input type="text" name="function" />          
        </li>
        <li>
          <label htmlFor="researchId">Prior research ID</label>
          <input type="text" name="researchId" />          
        </li>
        <li>
          <label htmlFor="maxLevel">Max level</label>          
          <input type="text" name="maxLevel" />
        </li>
        <li>
          <label htmlFor="number">Number</label>
          <input type="text" name="number" />        
        </li>
        <li className="topAlign">
          <label htmlFor="synonyms">Synonyms</label>
          <textarea name="synonyms"></textarea>
        </li>
        <li className="topAlign">
          <label htmlFor="comment">Comment</label>        
          <textarea name="comment"></textarea>          
        </li>
      </ul>
    </div>
  );
};
export default AdditiveDetailForm;
