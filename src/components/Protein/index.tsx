import { useEffect, useState } from 'react';

import { useAppSelector, useAppDispatch } from '../../hooks';

import DataGrid from '../DataGrid';

import { getProteinIdsData, initialiseProteinIdsGridData } from '../../slices/protein';
import { PROTEIN_IDS_GRID_SETTINGS } from '../../utils/gene';
import ProteinDetails from './ProteinDetails';
import { hideOverlay, showOverlay } from '../../slices/Overlay';
import { toastNotifyError } from '../../slices/toast';

const ProteinDashboard = () => {
  const proteinIdsGridData = useAppSelector((state) => state.protein.proteinIdsGridData);
  const dispatch = useAppDispatch();
  const [searchString, setSearchString] = useState<string>('');

  useEffect(() => {
    if (searchString == '') {
      dispatch(initialiseProteinIdsGridData());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = () => {
    if (searchString != '') {
      (async () => {
        dispatch(showOverlay());
        await dispatch(getProteinIdsData(searchString));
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
                { proteinIdsGridData.totalResultCount > 0 && (
                  <div className="totalResults">
                    <span>{proteinIdsGridData.totalResultCount} Results</span>
                  </div>
                )}
              </div>
            </div>
          </div>
          <DataGrid
            dataGridSettings={{
              ...PROTEIN_IDS_GRID_SETTINGS,
              showResult: false,
            }}
            gridData={{
              ...proteinIdsGridData,
            }}
          />
        </div>
      </section>
    </>
  );
};

export default ProteinDashboard;
