import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PLANT_TABS } from '../../utils/constants';
import { GridData } from '../../utils/types';
import TabPaneGrid from '../TabPaneGrid';

const getBubbles = (dataList: GridData) => {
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
  plantId: number;
  plantExtractions?: GridData;
  setExtractionID?: (extractionID: number) => void;
  readOnly?: boolean;
  functionality?: number;
  functionalityName?: string;
}

const PlantProperties = ({
  plantId,
  plantExtractions,
  setExtractionID,
  readOnly,
  functionality,
  functionalityName,
}: PlantPropertiesProps) => {
  const {
    primaryBubbleList: initialPrimaryBubbleList,
    bubbles: initialBubbles,
  } = getBubbles(plantExtractions?.rowList);

  const [bubbles, setBubbles] = useState(initialBubbles);
  const [primaryBubble, setPrimaryBubble] = useState(
    initialPrimaryBubbleList[0]
  );
  const [secondaryBubble, setSecondaryBubble] = useState(
    (bubbles[initialPrimaryBubbleList[0]] || [])[0]?.id
  );

  useEffect(() => {
    const {
      primaryBubbleList: updatedPrimaryBubbleList,
      bubbles: updatedBubbles,
    } = getBubbles(plantExtractions?.rowList);

    setBubbles(updatedBubbles);
    setPrimaryBubble(updatedPrimaryBubbleList[0]);
    const extractionID: number = (updatedBubbles[updatedPrimaryBubbleList[0]] ||
      [])[0]?.id;
    setSecondaryBubble(extractionID);
    setExtractionID && setExtractionID(extractionID);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plantExtractions]);

  const handlePrimaryBubbleClick = (bubbleKey: string) => {
    if (primaryBubble !== bubbleKey) {
      setPrimaryBubble(bubbleKey);
      setSecondaryBubble(bubbles[bubbleKey][0]?.id);
      setExtractionID && setExtractionID(bubbles[bubbleKey][0]?.id);
    }
  };

  if (!plantExtractions?.rowList || plantExtractions?.rowList.length < 1)
    return <div />;
  // return (
  //   <>
  //     <div className="dateNotFound">
  //       <h1>
  //         No Data Found <Link to="#">Click Here To Add</Link>
  //       </h1>
  //     </div>
  //     <div />
  //   </>
  // );

  return (
    <div className="row">
      <div className="plantsTabs-container">
        <ul className="plantsListing">
          {Object.keys(bubbles).map((bubbleKey) => {
            return (
              <li
                key={bubbleKey}
                onClick={() => handlePrimaryBubbleClick(bubbleKey)}
                aria-hidden="true"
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
          <ul className="plantsListing plantsInner">
            {bubbles[primaryBubble].map(
              ({
                id,
                data: {
                  preparation: { label },
                },
              }) => {
                return (
                  <li
                    key={id}
                    onClick={() => {
                      setSecondaryBubble(id);
                      setExtractionID && setExtractionID(id);
                    }}
                    aria-hidden="true"
                  >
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
          tabList={PLANT_TABS}
          activeTab="physicoChemical"
          dataID={plantId}
          plantExtractionId={secondaryBubble}
          readOnly={readOnly}
          functionality={functionality}
          functionalityName={functionalityName}
        />
      </div>
    </div>
  );
};
export default PlantProperties;
