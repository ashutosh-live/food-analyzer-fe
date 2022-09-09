import {
  ChangeEvent,
  MouseEventHandler,
  useEffect,
  useRef,
  useState,
} from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAppDispatch } from '../hooks';
import {
  additiveFieldsLookup,
  bulkUploadAdditive,
  bulkUploadAdditiveJson,
} from '../slices/additiveDetail';
import { hideOverlay, showOverlay } from '../slices/Overlay';
import { bulkUploadPlant, bulkUploadPlantJson } from '../slices/plantDetail';
import {
  BULK_EXT_ALLOWED,
  IMPORT_ADDITIVE_DATA,
  IMPORT_PLANT_DATA,
} from '../utils/constants';
import ImageLoader from './ImageLoader';
import Select from 'react-select';

import plantCsvTemplate from '../assets/template/plantUploadTemplate.csv';
import addtiveCsvTemplate from '../assets/template/additiveUploadTemplate.csv';
import { GRID_COLUMN_TYPE } from '../utils/types';

const ImportedData = () => {
  const location = useLocation();
  const dispatch = useAppDispatch();
  const isPlantUpload = location.pathname.includes('/plants');
  const DATA_GRID = isPlantUpload ? IMPORT_PLANT_DATA : IMPORT_ADDITIVE_DATA;

  const [fileError, setFileError] = useState('');
  const [successMsg, setSuccesMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [additiveLookup, setAdditiveLookup] = useState([]);
  const [files, setFiles] = useState<FileList | null | undefined>(null);
  const inputFileRef = useRef<HTMLInputElement | null>(null);
  const dropRef = useRef(null);

  const initialBulkState: {
    status: string;
    rowList: Array<string | any>;
    errorList: Record<number, []>;
    lookup: object;
    message: string;
    stage: number;
    totalResultCount: number;
  } = {
    status: '',
    rowList: [],
    errorList: [],
    lookup: {},
    message: '',
    stage: 0,
    totalResultCount: 0,
  };

  const [bulkData, setBulkData] = useState(initialBulkState);

  const handleChooseFile = (e: Event) => {
    e.preventDefault();
    setSuccesMsg('');
    setErrorMsg('');
    inputFileRef.current?.click();
  };
  const handleOnChange = async (e: ChangeEvent<HTMLInputElement>) => {
    setFileError('');
    const files = e.target.files;
    setFiles(files);
  };

  const handleCancel = () => {
    setFiles(null);
    setBulkData(initialBulkState);
  };

  const handleSubmit = async () => {
    const bulkuploadList: Record<number, object> = {};
    const bulkUploadListKey = isPlantUpload
      ? 'plantBulkuploadList'
      : 'additiveBulkuploadList';
    const bulkUploadJson = isPlantUpload
      ? bulkUploadPlantJson
      : bulkUploadAdditiveJson;

    const tableRows = document.querySelectorAll(
      `#${DATA_GRID.dataGridID} tbody tr`
    );
    try {
      dispatch(showOverlay());
      for (let i = 0; i < tableRows.length; ++i) {
        const key = i + 1;
        bulkuploadList[key] = {};
        for (let j = 0; j < tableRows[i].cells.length; j++) {
          const tdData = tableRows[i].cells[j];
          const isErrorData = tdData.classList.contains('errorDanger');
          const isInputError = tdData.querySelector('.inputFields');

          const dataKeyName = tdData.dataset.keyname;

          if (isErrorData) {
            let inputData = '';
            if (isInputError) {
              inputData = tdData.querySelector('.inputFields input').value;
            } else {
              inputData = tdData.querySelector(
                '.selectFields input[type="hidden"]'
              ).value;
            }

            bulkuploadList[key][dataKeyName] = inputData.trim();
          } else {
            const innexText = tdData.querySelector('div').innerText;
            if (dataKeyName != 'remove') {
              bulkuploadList[key][dataKeyName] = innexText;
            }
          }
        }
      }

      dispatch(
        bulkUploadJson({ [bulkUploadListKey]: bulkuploadList }, (response) => {
          handleResponseData(response);
        })
      );
      dispatch(hideOverlay());
    } catch (err) {
      console.log(err);
      dispatch(hideOverlay());
    }
  };

  const handleRemove = (rowIndex: number) => {
    const rowList = [...bulkData.rowList].filter((v) => v[0] != rowIndex);
    const errorList = { ...bulkData.errorList };
    delete errorList[rowIndex];

    setBulkData((prev) => ({
      ...prev,
      rowList: rowList,
      totalResultCount: rowList.length,
      errorList: errorList,
    }));
  };

  const handleFilesUpload = async (inputFile: File) => {
    const bulkUploadCsv = isPlantUpload ? bulkUploadPlant : bulkUploadAdditive;
    const formData = new FormData();
    formData.append('file', inputFile, inputFile?.name);
    dispatch(showOverlay());
    await dispatch(
      bulkUploadCsv(formData, (response) => {
        handleResponseData(response);
        dispatch(hideOverlay());
      })
    );
  };
  const handleResponseData = (response: any) => {
    if (response && response.status) {
      setSuccesMsg(
        `${Object.values(response.data).length} Record Imported Successfully`
      );
      setBulkData(initialBulkState);
    } else if (response && !response.status) {
      if (response.data) {
        const dataList = response.data.dataList
          ? Object.entries(response.data.dataList)
          : [];
        setBulkData((prev) => ({
          ...prev,
          status: response.status,
          rowList: dataList,
          errorList: response.data.data ? response.data.data : {},
          lookup: response.data.lookup ? response.data.lookup : [],
          message: response.message ? response.message : '',
          stage: response.stage ? response.stage : null,
          totalResultCount: dataList.length,
        }));
      }
    }
    setFiles(null);
  };
  const handleDragOver = (e: DragEvent) => {
    setFiles(null);
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: DragEvent) => {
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
    } else if (files[0] && !BULK_EXT_ALLOWED.includes(files[0].type)) {
      setFileError('only .CSV, .xlsx, .xls files are allowed');
    } else if (files && files.length == 1) {
      handleFilesUpload(files[0]);
    } else {
      setFileError('Error Uploading files');
    }
  }, [files]);

  useEffect(() => {
    const dropReference = dropRef.current;
    dropReference?.addEventListener('dragover', handleDragOver);
    dropReference?.addEventListener('drop', handleDrop);

    return () => {
      dropReference?.removeEventListener('dragover', handleDragOver);
      dropReference?.removeEventListener('drop', handleDrop);
    };
  }, [bulkData.totalResultCount]);

  useEffect(() => {
    !isPlantUpload &&
      dispatch(
        additiveFieldsLookup((response) => {
          setAdditiveLookup(response);
        })
      );
  }, []);
  return (
    <>
      <section className="middle-wrapper">
        <div className="container-fluid">
          <div className="row">
            <div className="col-xs-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">
              <ul className="breadcrumb-div">
                <li>
                  <Link to={isPlantUpload ? '/plants' : '/additives'}>
                    <ImageLoader
                      className="imgFirst img-fluid"
                      name="home.svg"
                      alt=""
                      title=""
                    />
                  </Link>
                </li>
                <li>{isPlantUpload ? 'Plant Import' : 'Additive Import'}</li>
                {files && files[0]?.name && <li>{files[0].name}</li>}
              </ul>
            </div>
            <div className="col-xs-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">
              <div className="bulkUpload-header">
                <div className="upload-title">
                  <h1>
                    Import Bulk Data{' '}
                    {bulkData.totalResultCount != 0 &&
                      `(Total Records: ${bulkData.totalResultCount})`}
                  </h1>
                </div>
                {successMsg && (
                  <div className="showRecord-top successMsz">{successMsg}</div>
                )}
                {errorMsg && (
                  <div className="showRecord-top errorUploadMsz">
                    {errorMsg}
                  </div>
                )}
                <div className="upload-template">
                  <Link
                    to={isPlantUpload ? plantCsvTemplate : addtiveCsvTemplate}
                    target="_blank"
                    download={
                      isPlantUpload
                        ? 'plant_upload_template.csv'
                        : 'additive_upload_template.csv'
                    }
                  >
                    <span>
                      <ImageLoader
                        name="exclamation_icon.png"
                        className="imgFirst img-fluid"
                      />
                      <ImageLoader
                        name="exclamation_icon-green.png"
                        className="imghover img-fluid"
                      />
                    </span>
                    Bulk Upload Template
                  </Link>
                </div>
              </div>
              {bulkData.totalResultCount == 0 && (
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
                                        accept=".csv,.xls,.xlsx"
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
              )}
            </div>
          </div>
          {bulkData.totalResultCount != 0 && (
            <div id="import-data-grid" className="import-data-grid">
              <div className="uploadResult-Container">
                <div className="upload-block-left">
                  {/* <div className="upload-Results">
                    <span>{bulkData.totalResultCount} Results</span>
                  </div> */}
                  <div className="upload-btn-set">
                    <button className="btn-big" onClick={handleSubmit}>
                      Submit
                    </button>
                    <button className="btn-big" onClick={handleCancel}>
                      Cancel
                    </button>
                  </div>
                </div>
                <div className="import-total-record">
                  <div className="firstDiv">
                    {/* <span className="errorFirst">
                      Total Records: {bulkData.totalResultCount}
                    </span> */}
                    <span className="errorSecond">
                      Error Records:{' '}
                      {(bulkData.errorList &&
                        Object.entries(bulkData.errorList).length) ||
                        0}
                    </span>
                  </div>
                  <div className="secondDiv">
                    <span className="totalError">
                      Errors:{' '}
                      {bulkData.errorList &&
                        Object.values(bulkData.errorList).reduce(
                          (acc, err) => acc + Object.keys(err).length,
                          0
                        )}
                    </span>
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="table-wrapper">
                  <table
                    className="table table-formating"
                    id={DATA_GRID.dataGridID}
                  >
                    <thead>
                      <tr>
                        {DATA_GRID.headerKeyList.map((obj) => (
                          <th key={obj} className=" ">
                            {DATA_GRID.gridHeaderMap[obj].label}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {bulkData &&
                        bulkData.rowList &&
                        bulkData.rowList.map((obj) => {
                          const rowObj = obj[1];
                          const rowKey = obj[0];
                          return (
                            <tr key={rowKey} className="">
                              {DATA_GRID.headerKeyList.map((header, i) => {
                                const errorIndex = bulkData.errorList[rowKey];
                                const isErrorField =
                                  errorIndex &&
                                  typeof errorIndex[header] != 'undefined';
                                const isSelectField =
                                  DATA_GRID.gridHeaderMap[header].columnType ==
                                  GRID_COLUMN_TYPE.CUSTOM;
                                const classList = isSelectField
                                  ? 'select-error-td'
                                  : 'input-error-td';
                                return (
                                  <td
                                    key={rowObj[header] + i}
                                    className={
                                      isErrorField
                                        ? `errorDanger ${classList}`
                                        : ''
                                    }
                                    data-keyname={header}
                                  >
                                    {header == 'remove' ? (
                                      <div>
                                        <span
                                          className="closeIcon"
                                          role="button"
                                          tabIndex={-1}
                                          onKeyUp={(e) => e.preventDefault}
                                          onClick={() => handleRemove(rowKey)}
                                        >
                                          <ImageLoader
                                            className="img-fluid"
                                            name="close-icon-small.png"
                                            alt=""
                                            title=""
                                          />
                                        </span>
                                      </div>
                                    ) : isErrorField && isSelectField ? (
                                      <div className="editField selectFields">
                                        <Select
                                          name={header}
                                          id={header + rowKey}
                                          options={additiveLookup[header]}
                                          defaultValue={additiveLookup[
                                            header
                                          ].filter(
                                            (selObj: {
                                              value: string;
                                              label: string;
                                            }) => selObj.value == rowObj[header]
                                          )}
                                        />
                                        <div className="tooltipHover">
                                          {errorIndex[header]}
                                        </div>
                                      </div>
                                    ) : isErrorField ? (
                                      <div className="editField inputFields">
                                        <input
                                          type="text"
                                          name={header}
                                          defaultValue={rowObj[header]}
                                        />
                                        <div className="tooltipHover">
                                          {errorIndex[header]}
                                        </div>
                                      </div>
                                    ) : (
                                      <div>{rowObj[header]}</div>
                                    )}
                                  </td>
                                );
                              })}
                            </tr>
                          );
                        })}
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
