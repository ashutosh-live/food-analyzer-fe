import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { IMPORT_GRID_SETTINGS } from '../utils/constants';
import DataGrid from './DataGrid';
import ImportCsv from './ImportCsv';

const ImportedData = () => {
  const { state } = useLocation();
  const { file, csvHeader, csvRows } = state;
  const initialErrors = {
    headerError: '',
    rowError: '',
    duplicateRowError: '',
  };
  const [error, setError] = useState(initialErrors);

  useEffect(() => {
    file && setError(initialErrors);
  }, [file]);

  console.log(error);
  useEffect(() => {
    console.log('here');
    if (csvHeader.length != IMPORT_GRID_SETTINGS.headerKeyList.length) {
      setError((prev) => ({
        ...prev,
        headerError: `Required ${IMPORT_GRID_SETTINGS.headerKeyList.length} headers, found ${csvHeader.length} headers.`,
      }));
    }
    csvHeader.map((header: string, index: number) => {
      const headerConstKey = IMPORT_GRID_SETTINGS.headerKeyList[index];
      const headerConstValue =
        IMPORT_GRID_SETTINGS.headerKeyList.includes(header);
      if (!headerConstKey) {
        setError((prev) => ({
          ...prev,
          headerError: `Unknown Column ${header} please fix the CSV`,
        }));
      } else {
        const headerValue =
          IMPORT_GRID_SETTINGS.gridHeaderMap[headerConstKey].label;
        if (header != headerValue) {
          setError((prev) => ({
            ...prev,
            headerError: `Invalid CSV Headers are not matching.`,
          }));
          console.error(header + ' not same header as ' + headerValue);
        }
      }
    });
  }, [csvHeader]);

  const duplicateItems = csvRows
    .map((item: string, index: number) => {
      return { item: item.split(',')[0].trim(), rowId: ++index };
    })
    .filter((item: [], index: number, array) => {
      const arrCommonName = array
        .map((value: object, arrIndex: number) => {
          if (arrIndex != index) {
            return value.item;
          }
        })
        .filter((value: string) => typeof value != 'undefined' && value != '');
      return arrCommonName.includes(item.item);
    });

  useEffect(() => {
    let rowsError = '';
    for (const rows in duplicateItems) {
      rowsError += `${duplicateItems[rows].rowId}  `;
    }
    duplicateItems.length &&
      setError((prev) => ({
        ...prev,
        duplicateRowError: `duplicate Items at rows ${rowsError}`,
      }));
  }, [duplicateItems]);

  console.log(duplicateItems);

  const gridObjData = (() => {
    const importGridData = {
      page: 0,
      totalResultCount: 0,
      rowList: [],
    };

    csvRows.map((item: string, index: number) => {
      const rowData = item.split(',');
      const rowObj1 = {
        id: ++index,
        data: {},
      };
      rowData.map((value, index) => {
        if (value) {
          rowObj1.data[
            IMPORT_GRID_SETTINGS.headerKeyList[
              index
            ] as keyof typeof rowObj1.data
          ] = {
            label: value,
          };
        }
      });
      if (
        rowObj1.data['commonName' as keyof typeof rowObj1.data] != '' &&
        rowObj1.data['commonName' as keyof typeof rowObj1.data] != undefined
      ) {
        importGridData.rowList.push(rowObj1);
      }
    });
    importGridData.totalResultCount = importGridData.rowList.length;
    return importGridData;
  })();
  console.log(gridObjData);

  return (
    <>
      <section className="middle-wrapper">
        <div className="container-fluid">
          <div className="row">
            <div className="col-xs-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">
              <div className="main-title">
                <h1>Import Bulk Data</h1>
                <div>
                  {error.headerError} {error.duplicateRowError} {error.rowError}
                </div>
                <ImportCsv />
              </div>
            </div>
          </div>
          {error && error.headerError ? (
            <div> {error.headerError} </div>
          ) : (
            <DataGrid
              dataGridSettings={{
                ...IMPORT_GRID_SETTINGS,
              }}
              gridData={{
                ...gridObjData,
                totalResultCount: gridObjData.totalResultCount,
                page: gridObjData.page - 1,
              }}
            />
          )}
        </div>
      </section>
    </>
  );
};

export default ImportedData;
