import { ChangeEvent, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch } from '../hooks';
import { hideOverlay, showOverlay } from '../slices/Overlay';
import { bulkUploadPlant } from '../slices/plantDetail';
import { IMPORT_PLANT_DATA } from '../utils/constants';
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
  const [files, setFiles] = useState<FileList>();
  const inputFileRef = useRef<HTMLInputElement | null>(null);
  const dropRef = useRef(null);
  const [bulkData, setBulkData] = useState({
    status: '',
    rowList: [],
    errorList: [],
    message: '',
    stage: 0,
    totalResultCount: 0,
  });

  console.log(bulkData);
  const handleChooseFile = (e: Event) => {
    e.preventDefault();
    inputFileRef.current?.click();
  };
  const handleOnChange = async (e: ChangeEvent<HTMLInputElement>) => {
    setFileError('');
    const files = e.target?.files;
    setFiles(files);
  };

  const handleFilesUpload = (inputFile: File) => {
    const formData = new FormData();
    formData.append('file', inputFile, inputFile?.name);
    dispatch(showOverlay());
    dispatch(
      bulkUploadPlant(formData, (response) => {
        console.log(response);
        if (response && response.status) {
          setBulkData((prev) => ({
            ...prev,
            status: response.status,
            rowList: response.data,
            errorList: [],
            message: response.message,
            stage: 0,
            totalResultCount: response.data.length,
          }));
        } else if (response && !response.status && response.stage == 3) {
          setBulkData((prev) => ({
            ...prev,
            status: response.status,
            rowList: Object.values(response.data.plantList),
            errorList: response.data.data,
            message: response.message,
            stage: 3,
            totalResultCount: Object.values(response.data.plantList).length,
          }));
        }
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
    setFiles(e.dataTransfer?.files);
  };
  useEffect(() => {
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
  }, [files]);

  useEffect(() => {
    dropRef.current?.addEventListener('dragover', handleDragOver);
    dropRef.current?.addEventListener('drop', handleDrop);

    return () => {
      dropRef.current?.removeEventListener('dragover', handleDragOver);
      dropRef.current?.removeEventListener('drop', handleDrop);
    };
  }, []);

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
                {files && files[0]?.name && <li>{files[0].name}</li>}
              </ul>
            </div>
            <div className="col-xs-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">
              <div className="main-title">
                <h1>Import Bulk Data</h1>
                <div>
                  {error.headerError} {error.duplicateRowError} {error.rowError}
                </div>
              </div>
              <div className="upload-container-block">
                <ul ref={dropRef} className="user-image-timeline">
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
                                      ref={inputFileRef}
                                      id="csvInputFile"
                                      style={{ display: 'none' }}
                                      onChange={handleOnChange}
                                      onClick={(event) => {
                                        event.target.value = null;
                                      }}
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
                </ul>
              </div>
            </div>
          </div>
          {bulkData.totalResultCount != 0 && (
            <div id="import-data-grid" className="import-data-grid">
              <div className="filterContainer">
                <div className="filterSection">
                  <div className="totalResults">
                    <span>{bulkData.totalResultCount} Results</span>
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
                        {IMPORT_PLANT_DATA.headerKeyList.map((obj) => (
                          <th key={obj} className=" ">
                            {IMPORT_PLANT_DATA.gridHeaderMap[obj].label}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {bulkData &&
                        bulkData.rowList &&
                        bulkData.rowList.map((obj, rowIndex) => (
                          <tr key={rowIndex} className="">
                            {IMPORT_PLANT_DATA.headerKeyList.map(
                              (header, i) => {
                                const errorIndex =
                                  bulkData.errorList[rowIndex + 1];
                                const isError =
                                  errorIndex &&
                                  errorIndex['commonName'] &&
                                  header == 'name';
                                return (
                                  <td
                                    key={obj[header] + i}
                                    className={isError ? 'errorDanger' : ''}
                                  >
                                    {isError ? (
                                      <div className="editField">
                                        <input
                                          type="text"
                                          name=""
                                          defaultValue={obj[header]}
                                        />
                                      </div>
                                    ) : (
                                      <div>{obj[header]}</div>
                                    )}
                                  </td>
                                );
                              }
                            )}
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default ImportedData;
