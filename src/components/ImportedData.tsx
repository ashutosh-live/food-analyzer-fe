import { ChangeEvent, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch } from '../hooks';
import { hideOverlay, showOverlay } from '../slices/Overlay';
import { bulkUploadPlant } from '../slices/plantDetail';
import ImageLoader from './ImageLoader';

const ImportedData = () => {
  const dispatch = useAppDispatch();
  const initialErrors = {
    headerError: '',
    rowError: '',
    duplicateRowError: '',
  };
  const [error, setError] = useState(initialErrors);
  const [fileError, setFileError] = useState('');
  // const [error, setError] = useState('');
  const [file, setFile] = useState<File>();
  const inputFile = useRef<HTMLInputElement | null>(null);
  const drop = useRef(null);
  const [bulkData, setBulkData] = useState('');
  const [totalResultCount, setTotalResultCount] = useState(0);

  const handleChooseFile = (e: Event) => {
    e.preventDefault();
    inputFile.current?.click();
  };
  const handleOnChange = async (e: ChangeEvent<HTMLInputElement>) => {
    setFileError('');
    const files = e.target?.files;
    if (!files) {
      setFileError('No files uploaded!');
    } else if (files.length > 1) {
      setFileError('Please select 1 file at a time.');
    } else if (files[0] && files[0].type != 'text/csv') {
      setFileError('only .CSV files are allowed');
    } else if (files && files.length == 1) {
      handleFilesUpload(files[0]);
    } else {
      setFileError('Error Uploading files');
    }
  };

  const handleFilesUpload = (inputFile: File) => {
    setFile(inputFile);
    const formData = new FormData();
    formData.append('file', inputFile, inputFile?.name);
    dispatch(showOverlay());
    dispatch(
      bulkUploadPlant(formData, (data) => {
        console.log(data);
        data && data.status && setTotalResultCount(data.data.length);
        setBulkData(data);
        dispatch(hideOverlay());
      })
    );
  };

  const handleDragOver = (e: DragEvent) => {
    console.log('inside');
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: DragEvent) => {
    console.log('droppped');
    e.preventDefault();
    e.stopPropagation();
    setFileError('');
    const files = e.dataTransfer?.files;

    if (!files) {
      setFileError('No files uploaded!');
    } else if (files && files.length > 1) {
      setFileError('Please select 1 file at a time.');
    } else if (files[0] && files[0].type != 'text/csv') {
      setFileError('only .CSV files are allowed');
    } else if (files && files.length == 1) {
      handleFilesUpload(files[0]);
    } else {
      setFileError('Error Uploading files');
    }
  };

  useEffect(() => {
    drop.current?.addEventListener('dragover', handleDragOver);
    drop.current?.addEventListener('drop', handleDrop);

    return () => {
      drop.current?.removeEventListener('dragover', handleDragOver);
      drop.current?.removeEventListener('drop', handleDrop);
    };
  }, []);

  // useEffect(() => {
  //   console.log('here');
  //   if (csvHeader.length != IMPORT_GRID_SETTINGS.headerKeyList.length) {
  //     setError((prev) => ({
  //       ...prev,
  //       headerError: `Required ${IMPORT_GRID_SETTINGS.headerKeyList.length} headers, found ${csvHeader.length} headers.`,
  //     }));
  //   }
  //   csvHeader.map((header: string, index: number) => {
  //     const headerConstKey = IMPORT_GRID_SETTINGS.headerKeyList[index];
  //     const headerConstValue =
  //       IMPORT_GRID_SETTINGS.headerKeyList.includes(header);
  //     if (!headerConstKey) {
  //       setError((prev) => ({
  //         ...prev,
  //         headerError: `Unknown Column ${header} please fix the CSV`,
  //       }));
  //     } else {
  //       const headerValue =
  //         IMPORT_GRID_SETTINGS.gridHeaderMap[headerConstKey].label;
  //       if (header != headerValue) {
  //         setError((prev) => ({
  //           ...prev,
  //           headerError: `Invalid CSV Headers are not matching.`,
  //         }));
  //         console.error(header + ' not same header as ' + headerValue);
  //       }
  //     }
  //   });
  // }, [csvHeader]);

  // const duplicateItems = csvRows
  //   .map((item: string, index: number) => {
  //     return { item: item.split(',')[0].trim(), rowId: ++index };
  //   })
  //   .filter((item: [], index: number, array) => {
  //     const arrCommonName = array
  //       .map((value: object, arrIndex: number) => {
  //         if (arrIndex != index) {
  //           return value.item;
  //         }
  //       })
  //       .filter((value: string) => typeof value != 'undefined' && value != '');
  //     return arrCommonName.includes(item.item);
  //   });

  // useEffect(() => {
  //   let rowsError = '';
  //   for (const rows in duplicateItems) {
  //     rowsError += `${duplicateItems[rows].rowId}  `;
  //   }
  //   duplicateItems.length &&
  //     setError((prev) => ({
  //       ...prev,
  //       duplicateRowError: `duplicate Items at rows ${rowsError}`,
  //     }));
  // }, [duplicateItems]);

  // console.log(duplicateItems);

  // const gridObjData = (() => {
  //   const importGridData = {
  //     page: 0,
  //     totalResultCount: 0,
  //     rowList: [],
  //   };

  //   csvRows.map((item: string, index: number) => {
  //     const rowData = item.split(',');
  //     const rowObj1 = {
  //       id: ++index,
  //       data: {},
  //     };
  //     rowData.map((value, index) => {
  //       if (value) {
  //         rowObj1.data[
  //           IMPORT_GRID_SETTINGS.headerKeyList[
  //             index
  //           ] as keyof typeof rowObj1.data
  //         ] = {
  //           label: value,
  //         };
  //       }
  //     });
  //     if (
  //       rowObj1.data['commonName' as keyof typeof rowObj1.data] != '' &&
  //       rowObj1.data['commonName' as keyof typeof rowObj1.data] != undefined
  //     ) {
  //       importGridData.rowList.push(rowObj1);
  //     }
  //   });
  //   importGridData.totalResultCount = importGridData.rowList.length;
  //   return importGridData;
  // })();
  // console.log(gridObjData);

  return (
    <>
      <section className="middle-wrapper">
        <div className="container-fluid">
          <div className="row">
            <div className="col-xs-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">
              <ul className="breadcrumb-div">
                <li>
                  <Link to="/plants">
                    <ImageLoader
                      className="imgFirst img-fluid"
                      name="home.svg"
                      alt=""
                      title=""
                    />
                  </Link>
                </li>
                <li>Plant Import</li>
                {file && file?.name && <li>{file.name}</li>}
              </ul>
            </div>
            <div className="col-xs-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">
              <div className="main-title">
                <h1>Import Bulk Data</h1>
                <div>
                  {error.headerError} {error.duplicateRowError} {error.rowError}
                </div>
                {/* <ImportCsv /> */}
                <ul className="rightOption">
                  <li className="spaceDiv">
                    <Link
                      className="downloadIcon"
                      to="#"
                      onClick={(e) => e.preventDefault()}
                    >
                      <span>
                        <ImageLoader
                          className="imgFirst img-fluid"
                          name="upload.svg"
                        />
                        <ImageLoader
                          className="imghover img-fluid"
                          name="upload-green.svg"
                        />
                      </span>
                    </Link>
                    <ol ref={drop} className="user-image-timeline">
                      <li className="centering-line"></li>
                      <li className="item-timeline">
                        <div className="inner-content">
                          <div className="imageDropper">
                            <div className="dragDrop-img">
                              <div className="drop-uploadSec">
                                <div className="drop-uploadBtn-Sec">
                                  <ul>
                                    <li>
                                      <div className="imageDropperNew">
                                        <Link to="#" onClick={handleChooseFile}>
                                          <div className="dropText">
                                            Choose File
                                          </div>
                                        </Link>
                                        <input
                                          accept=".csv"
                                          type="file"
                                          ref={inputFile}
                                          id="csvInputFile"
                                          style={{ display: 'none' }}
                                          onChange={handleOnChange}
                                        />
                                      </div>
                                    </li>
                                  </ul>
                                </div>
                                <div className="divider">
                                  <span>or</span>
                                </div>
                                <div className="drop-uploadText">
                                  Drag and drop
                                  <br /> your CSV file here.
                                </div>
                                <div className="file-error">{fileError}</div>
                              </div>
                            </div>
                            <input
                              accept="image/*"
                              type="file"
                              style={{ display: 'none' }}
                            />
                          </div>
                        </div>
                      </li>
                    </ol>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div id="import-data-grid" className="import-data-grid">
            <div className="filterContainer">
              <div className="filterSection">
                <div className="totalResults">
                  <span>{totalResultCount} Results</span>
                </div>
              </div>
              <div className="results-right-side">
                <ul className="rightOption"></ul>
              </div>
            </div>
            <div className="row">
              <div className="table-wrapper">
                <table className="table table-formating">
                  <thead>
                    <tr>
                      <th className=" ">Common Name</th>
                      <th className=" ">Scientific Name</th>
                      <th className=" ">Family</th>
                      <th className=" ">Edible Uses</th>
                      <th className=" ">Edible Parts</th>
                      <th className=" ">Remarks</th>
                      <th className=" ">Comment</th>
                      <th className=" ">Source</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bulkData &&
                      bulkData.status &&
                      bulkData.data.map((obj, i) => (
                        <tr key={i} className="Hi">
                          <td className="header-commonName">
                            <div>{obj.name}</div>
                          </td>
                          <td className="header-scientificName">
                            <div>{obj.scientific_name}</div>
                          </td>
                          <td className="">
                            <div>{obj.family}</div>
                          </td>
                          <td className="edibleUses">
                            <div>{obj.edible_uses}</div>
                          </td>
                          <td className="edibleParts">
                            <div>{obj.edible_parts}</div>
                          </td>
                          <td className="">
                            <div>{obj.remarks}</div>
                          </td>
                          <td className="">
                            <div>{obj.comment}</div>
                          </td>
                          <td className="">
                            <div>{obj.source}</div>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ImportedData;
