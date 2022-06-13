import { useEffect } from 'react';
import { Link } from 'react-router-dom';
// import _debounce from 'lodash/debounce';

import { useAppDispatch, useAppSelector } from '../hooks';
import { getTabPropsValues, updatePlantProp } from '../slices/plantDetail';
interface TabPaneProps {
  tabID: string;
  tabProps: Record<string, string>[];
  plantId: number;
  plantExtractionId: number;
}

const TabPaneProperties = ({
  tabID,
  tabProps,
  plantId,
  plantExtractionId,
}: TabPaneProps) => {
  const dispatch = useAppDispatch();
  const tabPropsValues = useAppSelector(
    (state) => state.plantDetail.plantProps
  );

  useEffect(() => {
    dispatch(getTabPropsValues(tabID, plantId, plantExtractionId));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tabID]);

  // const handleChange = useCallback(
  //   _debounce((propertyName: string, propertyValue: string) => {
  //     dispatch(
  //       updatePlantProp(tabID, plantId, 64, propertyName, propertyValue)
  //     );
  //   }, 100),
  //   []
  // );
  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    dispatch(
      updatePlantProp(
        tabID,
        plantId,
        plantExtractionId,
        event.currentTarget.name,
        event.currentTarget.value
      )
    );
    //dispatch(getTabPropsValues(tabID, plantId, plantExtractionId));
    tabPropsValues[tabID][event.currentTarget.id] = event.currentTarget.value;
  };
  console.log(tabPropsValues);
  return (
    <div className="tabsDetail-container">
      <ul className="tabsListing">
        {tabProps.map(({ ID, DbName, Label, Type }) => {
          return (
            <li key={ID}>
              <label>{Label}</label>
              {Type === 'textarea' && (
                <textarea
                  key={ID}
                  name={DbName}
                  value={
                    tabPropsValues[tabID] && tabPropsValues[tabID][ID]
                      ? tabPropsValues[tabID][ID]
                      : ''
                  }
                  onChange={(e) => handleChange(e)}
                  // onBlur={(e) =>
                  //   handleChange(
                  //     tabPropsValues[ID],
                  //     e.currentTarget.name,
                  //     e.currentTarget.value
                  //   )
                  // }
                ></textarea>
              )}
              {Type === 'number' && (
                <ol className="pagination">
                  <li className="number">
                    <span>1</span>
                  </li>
                  <li>
                    <Link to="#">2</Link>
                  </li>
                  <li>
                    <Link to="#">3</Link>
                  </li>
                  <li>
                    <Link to="#">4</Link>
                  </li>
                  <li>
                    <Link to="#">5</Link>
                  </li>
                </ol>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default TabPaneProperties;
