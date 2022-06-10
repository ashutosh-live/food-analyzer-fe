import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppSelector } from '../../hooks';
import { PLANT_DETAIL_TABS } from '../../utils/constants';
import { GridCell, GridData } from '../../utils/types';
import TabPaneGrid from '../TabPaneGrid';

const getBubbles = (dataList) => {
  const bubbles = (dataList || []).reduce(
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
  );

  return { primaryBubbleList: Object.keys(bubbles), bubbles };
};

interface PlantPropertiesProps {
  plantId: number | string;
}

const PlantProperties = ({ plantId }: PlantPropertiesProps) => {
  const plantIdNum = +(plantId || 0);
  const plantExtractions = useAppSelector(
    (state) => state.plantDetail.plantExtractions
  );

  const { primaryBubbleList, bubbles } = getBubbles(plantExtractions?.rowList);

  const [primaryBubble, setPrimaryBubble] = useState(primaryBubbleList[0]);
  const [secondaryBubble, setSecondaryBubble] = useState(
    (bubbles[primaryBubbleList[0]] || [])[0]?.id
  );

  const handlePrimaryBubbleClick = (bubbleKey) => {
    if (primaryBubble !== bubbleKey) {
      setPrimaryBubble(bubbleKey);
      setSecondaryBubble(bubbles[bubbleKey][0]?.id);
    }
  };

  if (!plantExtractions?.rowList || plantExtractions?.rowList.length < 1)
    return <div />;
  console.log(primaryBubble, secondaryBubble);

  return (
    <div className="row">
      <div className="plantsTabs-container">
        <ul className="plantsListing">
          {Object.keys(bubbles).map((bubbleKey) => {
            return (
              <li
                key={bubbleKey}
                onClick={() => handlePrimaryBubbleClick(bubbleKey)}
              >
                <Link
                  className={primaryBubble === bubbleKey ? 'active' : ''}
                  to="#"
                >
                  {bubbleKey}
                </Link>
              </li>
            );
          })}
        </ul>

        {bubbles[primaryBubble]?.length > 1 && (
          <ul className="plantsListing">
            {bubbles[primaryBubble].map(
              ({
                id,
                data: {
                  preparation: { label },
                },
              }) => {
                return (
                  <li key={id} onClick={() => setSecondaryBubble(id)}>
                    <Link
                      className={secondaryBubble === id ? 'active' : ''}
                      to="#"
                    >
                      {label}
                    </Link>
                  </li>
                );
              }
            )}
          </ul>
        )}
        <TabPaneGrid
          tabList={PLANT_DETAIL_TABS}
          activeTab="physicoChemical"
          plantId={plantIdNum}
          plantExtractionId={secondaryBubble}
        />
      </div>
    </div>
  );
};
export default PlantProperties;
