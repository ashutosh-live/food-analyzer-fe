import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import { useAppSelector, useAppDispatch } from '../../hooks';

import DataGrid from '../DataGrid';

import { getGeneIdsData } from '../../slices/protein';
import { GENE_IDS_GRID_SETTINGS } from '../../utils/gene';

const ProteinDashboard = () => {
  const geneIdsGridData = useAppSelector(
    (state) => state.protein.geneIdsGridData
  );
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(getGeneIdsData('LPAAT2'));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleRowClick = (rowItem: { id: any }) => {
    navigate(`/plants/${rowItem.id}`);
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
                  <input type="text" placeholder="Search..." value="" />
                  <button className="btn-search">Search</button>
                </div>
              </div>  
            </div>
          </div>
          <DataGrid
            dataGridSettings={{
              ...GENE_IDS_GRID_SETTINGS,
            }}
            gridData={{
              ...geneIdsGridData,
            }}
            onRowClick={handleRowClick}
            onIconView={handleRowClick}
          />
        </div>
      </section>
    </>
  );
};

export default ProteinDashboard;
