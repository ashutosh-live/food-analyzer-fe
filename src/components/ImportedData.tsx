import { useLocation } from 'react-router-dom';
import { IMPORT_GRID_SETTINGS, IMPORT_PLANT_HEADER } from '../utils/constants';
import DataGrid from './DataGrid';

const ImportedData = () => {
  const { state } = useLocation();
  const { file, csvHeader, csvRows } = state;

  const checkHeader = () => {
    csvHeader.map((header: string, index: number) => {
      if (header != IMPORT_PLANT_HEADER[index]) {
        console.log(IMPORT_PLANT_HEADER[index] + ' not same header ' + header);
      }
    });
  };
  checkHeader();
  const mapRowData = () => {
    const arr = [];
    csvRows.map((item: string, index: number) => {
      const rowData = item.split(',');
      const rowObj = {
        id: index + 1,
        data: {
          commonName: {
            label: rowData[0],
          },
          scientificName: {
            label: rowData[1],
          },
          family: {
            label: rowData[2],
          },
          edibleUses: {
            label: rowData[3],
          },
          edibleParts: {
            label: rowData[4],
          },
          remarks: {
            label: rowData[5],
          },
          comment: {
            label: rowData[6],
          },
        },
      };
      arr.push(rowObj);
    });
    return arr;
  };

  const importGridData = {
    page: 0,
    totalResultCount: csvRows.length,
    rowList: mapRowData(),
  };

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
          <DataGrid
            dataGridSettings={{
              ...IMPORT_GRID_SETTINGS,
            }}
            gridData={{
              ...importGridData,
              totalResultCount: importGridData.totalResultCount,
              page: importGridData.page - 1,
            }}
          />
        </div>
      </section>
      <div>
        {/* <table>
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
                    <td style={{ borderWidth: '1px' }} key={val}>
                      {val}
                    </td>
                  ))}
                </tr>
              );
              return list;
            })}
          </tbody>
        </table> */}
      </div>
    </>
  );
};

export default ImportedData;
