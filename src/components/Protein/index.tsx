import { useEffect, useState } from 'react';

import { useAppSelector, useAppDispatch } from '../../hooks';

import DataGrid from '../DataGrid';

import { getGeneIdsData, initialiseGeneIdsGridData } from '../../slices/protein';
import { GENE_IDS_GRID_SETTINGS } from '../../utils/gene';
import GeneDetails from './GeneDetails';
import { hideOverlay, showOverlay } from '../../slices/Overlay';
import { toastNotifyError } from '../../slices/toast';

const ProteinDashboard = () => {
  const geneIdsGridData = useAppSelector(
    (state) => state.protein.geneIdsGridData
  );
  const dispatch = useAppDispatch();
  const [showGeneDetails, setShowGeneDetails] = useState(false);
  const [geneId, setGeneId] = useState<number | string>();
  const [searchString, setSearchString] = useState<string>('');

  useEffect(() => {
    if (searchString == '') {
      dispatch(initialiseGeneIdsGridData());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleRowClick = (rowItem: { id: number }) => {
    setGeneId(rowItem.id);
    setShowGeneDetails(true);
  };
  const handleCancel = () => {
    setShowGeneDetails(false);
  };
  const handleSearch = () => {
    if (searchString != '') {
      (async () => {
        dispatch(showOverlay());
        await dispatch(getGeneIdsData(searchString));
        await dispatch(hideOverlay());
      })();
    } else {
      dispatch(toastNotifyError('Please enter the search string'));
    }
  };

  const handleOnChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchString(event.currentTarget.value);
  };
  return (
    <>
      <section className="middle-wrapper">
        <div className="container-fluid">
          <div className="row">
            <div className="col-xs-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">
              <div className="main-title">
                <h1>Protein Dashboard</h1>
              </div>
            </div>
            <div className="col-xs-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">
              <div className="protein-top-header">
                <div className="protein-search">
                  <input
                    type="text"
                    placeholder="Search..."
                    value={searchString}
                    name="searchString"
                    onChange={(e) => handleOnChange(e)}
                  />
                  <button className="btn-search" onClick={handleSearch}>
                    Search
                  </button>
                </div>
                {geneIdsGridData.totalResultCount > 0 && (
                  <div className="totalResults">
                    <span>{geneIdsGridData.totalResultCount} Results</span>
                  </div>
                )}
              </div>
            </div>
          </div>
          <DataGrid
            dataGridSettings={{
              ...GENE_IDS_GRID_SETTINGS,
              showResult: false,
            }}
            gridData={{
              ...geneIdsGridData,
            }}
            onIconView={handleRowClick}
          />
        </div>
      </section>
      <GeneDetails
        geneId={geneId}
        showGeneDetails={showGeneDetails}
        handleCancel={handleCancel}
      />
    </>
  );
};

export default ProteinDashboard;
