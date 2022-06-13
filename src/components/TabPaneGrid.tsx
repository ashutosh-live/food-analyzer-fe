import { useState } from 'react';

import type { TabPaneSettings } from '../utils/types';

interface TabPaneGridProps {
  tabList: TabPaneSettings;
  activeTab: string;
  plantId: number;
  plantExtractionId: number;
}

const TabPaneGrid = ({
  tabList,
  activeTab,
  plantId,
  plantExtractionId,
}: TabPaneGridProps) => {
  const [activeTabID, setActiveTabID] = useState(activeTab);
  console.info('PlantProperties:plantId- In Tab Pane = ', plantId);
  console.info(
    'PlantProperties:plantExtractionId- In Tab Pane = ',
    plantExtractionId
  );
  const renderTab = () => {
    const currentTab = tabList.find(({ ID }) => ID === activeTabID);

    if (!currentTab) <div />;

    const { COMPONENT } = currentTab || {};
    return (
      <COMPONENT
        tabID={activeTabID}
        tabProps={currentTab?.PROPERTIES}
        plantId={plantId}
        plantExtractionId={plantExtractionId}
      />
    );
  };

  return (
    <ul className="plantsTabs">
      <nav>
        <div className="nav nav-tabs" id="nav-tab" role="tablist">
          {tabList.map(({ ID, LABELS }) => {
            return (
              <button
                key={ID}
                className={`nav-link ${activeTabID === ID ? 'active' : ''}`}
                id={`nav-${ID}-tab`}
                data-bs-toggle="tab"
                data-bs-target={`#nav-${ID}`}
                type="button"
                role="tab"
                aria-controls="nav-home"
                aria-selected="true"
                onClick={() => setActiveTabID(ID)}
              >
                {LABELS.map((label) => (
                  <div key={label}>
                    {label} <br />
                  </div>
                ))}
              </button>
            );
          })}
        </div>
      </nav>
      <div className="tab-content" id="nav-tabContent">
        <div className={`tab-pane fade active show`} role="tabpanel">
          {renderTab()}
        </div>
      </div>
    </ul>
  );
};
export default TabPaneGrid;
