import { useState } from 'react';

import type { TabPaneSettings } from '../utils/types';

interface TabPaneGridProps {
  tabList: TabPaneSettings;
  activeTab: string;
  dataID: number;
  plantExtractionId?: number;
  readOnly?: boolean;
  data?: any;
  plantId?: number;
  functionality?: number;
  functionalityName?: string;
}

const TabPaneGrid = ({
  tabList,
  activeTab,
  dataID,
  plantExtractionId,
  readOnly,
  data,
  functionality,
  functionalityName,
}: TabPaneGridProps) => {
  const [activeTabID, setActiveTabID] = useState(activeTab);

  const renderTab = () => {
    const currentTab = tabList.find(({ ID }) => ID === activeTabID);

    if (!currentTab) <div />;

    const { COMPONENT } = currentTab || {};
    return (
      <COMPONENT
        tabID={activeTabID}
        tabProps={currentTab?.PROPERTIES}
        dataID={dataID}
        plantExtractionId={plantExtractionId}
        readOnly={readOnly}
        data={data}
        functionality={functionality}
        functionalityName={functionalityName}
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
