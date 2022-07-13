import { useLocation } from 'react-router-dom';

const ImportedData = () => {
  const { state } = useLocation();
  const { file, csvHeader, csvRows } = state;
  //   const headerKeys = Object.keys(Object.assign({}, ...array));
  return (
    <>
      <section className="middle-wrapper">
        <div className="container-fluid">
          <div className="row">
            <div className="col-xs-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">
              <div className="main-title">
                <h1>Import Bulk Data</h1>
              </div>
            </div>
          </div>
          {/* <DataGrid
            dataGridSettings={{
              ...PLANT_GRID_SETTINGS,
              headerKeyList: computeHeaders(PLANT_GRID_SETTINGS, authRoles),
              filterList: computeFilters(PLANT_GRID_SETTINGS, authRoles),
              dataGridClass: TASK_EDIT_PERMISSION.some((v) =>
                authRoles?.includes(v)
              )
                ? 'plant-dashboard-data-grid-admin'
                : 'plant-dashboard-data-grid',
            }}
            gridData={{
              ...plantsGridData,
              totalResultCount: plantsGridData.totalResultCount,
              page: plantsGridData.page - 1,
            }}
            filterOptionsMap={plantsGridFilterOptions}
            onAttrChange={handleGridAttrChange}
            selectedRowList={selectedRowList}
            selectionType="checkbox"
            onRowsSelect={
              TASK_EDIT_PERMISSION.some((v) => authRoles?.includes(v))
                ? handleSelectedRows
                : ''
            }
            onRowClick={handleRowClick}
            customColumns={{
              assignedTo: UserDateCell,
              lastUpdatedBy: UserDateCell,
            }}
          /> */}
        </div>
      </section>
      <div>
        <table>
          <thead>
            <tr key={'header'}>
              {csvHeader.map((key) => (
                <th style={{ border: '1px solid grey' }} key={key}>
                  {key}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {csvRows.map((item) => {
              // console.log(item);
              const rowData = item.split(',');
              console.log(rowData);
              const list = (
                <tr style={{ border: '1px solid grey' }} key={rowData[0]}>
                  {rowData.map((val) => (
                    <td style={{ borderWidth: '1px' }} key={rowData[0]}>
                      {val}
                    </td>
                  ))}
                </tr>
              );
              return list;
            })}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default ImportedData;
