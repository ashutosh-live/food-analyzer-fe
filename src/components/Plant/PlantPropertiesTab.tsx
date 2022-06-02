import { Link } from 'react-router-dom';
import { PLANT_DETAIL_TABS } from '../../utils/constants';
import TabPaneGrid from '../TabPaneGrid';

interface PlantPropertiesTabProps {
  plantId: number | string;
}

const PlantPropertiesTab = ({ plantId }: PlantPropertiesTabProps) => {
  console.log(plantId);
  return (
    <div className="row">
      <div className="plantsTabs-container">
        <ul className="plantsListing">
          <li>
            <Link to="javascript:void(0);">Fruit</Link>
          </li>
          <li>
            <Link className="active" to="javascript:void(0);">
              Leaf
            </Link>
          </li>
          <li>
            <Link to="javascript:void(0);">Stem</Link>
          </li>
          <li>
            <Link to="javascript:void(0);">Roots</Link>
          </li>
          <li>
            <Link to="javascript:void(0);">Seeds</Link>
          </li>
          <li>
            <Link to="javascript:void(0);">Seeds334</Link>
          </li>
        </ul>
        <TabPaneGrid tabList={PLANT_DETAIL_TABS} />
      </div>
    </div>
  );
};
export default PlantPropertiesTab;
