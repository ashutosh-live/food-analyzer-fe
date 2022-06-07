import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { getPhysicoChemicalProps } from '../../slices/plantDetail';
import { PLANT_DETAIL_TABS } from '../../utils/constants';
import TabPaneGrid from '../TabPaneGrid';

interface PlantPropertiesProps {
  plantId: number | string;
}

const PlantProperties = ({ plantId }: PlantPropertiesProps) => {
  const dispatch = useAppDispatch();
  const { physicoChemicalProps } = useAppSelector((state) => state.plantDetail);
  console.log(physicoChemicalProps);

  useEffect(() => {
    const plantIdNum = +(plantId || 0);
    dispatch(getPhysicoChemicalProps(plantIdNum, 64));

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plantId]);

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
          propsValues={physicoChemicalProps}
        />
      </div>
    </div>
  );
};
export default PlantProperties;
