import { Link } from 'react-router-dom';
import { useAppSelector } from '../../hooks';
import { PLANT_DETAIL_TABS } from '../../utils/constants';
import { GridCell, GridData } from '../../utils/types';
import TabPaneGrid from '../TabPaneGrid';

interface PlantPropertiesProps {
  plantId: number | string;
}

const PlantProperties = ({ plantId }: PlantPropertiesProps) => {
  const plantExtractionId = 64;
  const plantIdNum = +(plantId || 0);
  const plantExtractions = useAppSelector(
    (state) => state.plantDetail.plantExtractions
  );
  console.log(
    (plantExtractions?.rowList || []).reduce(
      (acc, item) => ({
        ...acc,
        [`${item.data.plantPart?.label} - ${item.data.plantForm?.label}`]: [
          ...(acc[
            `${item.data.plantPart?.label} - ${item.data.plantForm?.label}`
          ] || []),
          item,
        ],
      }),
      {}
    )
  );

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
        <TabPaneGrid
          tabList={PLANT_DETAIL_TABS}
          activeTab="physicoChemical"
          plantId={plantIdNum}
          plantExtractionId={plantExtractionId}
        />
      </div>
    </div>
  );
};
export default PlantProperties;
