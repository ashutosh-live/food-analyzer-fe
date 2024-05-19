import { Link } from 'react-router-dom';
import Select from 'react-select';
import DatePicker from 'react-datepicker';
import { subDays, format, addDays } from 'date-fns';
import * as FileSaver from 'file-saver';
import XLSX from 'sheetjs-style';
import _ from 'lodash';
import ImageLoader from '../ImageLoader';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { useEffect, useState } from 'react';
import {
  getReportTypeLookUp,
  runReport,
  setReportGridData,
} from '../../slices/report';
import {
  REPORT_DEFAULT_DATE_FORMAT,
  DEFAULT_DATE_FORMAT,
} from '../../utils/constants';
import { GridCell, GridRow, LookUp, ReportTypeFilter } from '../../utils/types';
import DataGrid from '../DataGrid';

import {
  ADDITIVE_ASSIGNMENT_STATUS_CHANGE,
  ADDITIVE_STATUS_CHANGE,
  DAILY_FORMULATION_GRID_SETTINGS,
  DAILY_REPORT_GRID_SETTINGS,
  ENERGY_DRINK_REPORT,
  ADMIN_REPORT,
  FORMULATION_REPORT,
  LOG_REPORT,
  QUALITY_REVIEW_TO_REWORK_PENDING,
  QUALITY_REVIEW_TO_REWORK_PENDING_GRID_SETTINGS,
  RESEARCH_PENDING_TO_QUALITY_REVIEW_PENDING,
  RESEARCH_PENDING_TO_QUALITY_REVIEW_PENDING_GRID_SETTINGS,
  REWORK_PENDING_TO_QUALITY_REVIEW,
  REWORK_PENDING_TO_QUALITY_REVIEW_GRID_SETTINGS,
  ADDITIVE_ASSIGNMENT_GRID_SETTINGS,
  WEEKLY_ENERGY_DRINK_GRID_SETTINGS,
  ADMIN_REPORT_GRID_SETTINGS,
} from '../../utils/reportConstant';
import { hideOverlay, showOverlay } from '../../slices/Overlay';
import { getAdditiveStages } from '../../slices/additive';

const getJson = (reportFuncRow: Record<string, GridCell> | undefined = {}) =>
  Object.keys(reportFuncRow).reduce(
    (acc, rowCellKey) => ({
      ...acc,
      [_.startCase(rowCellKey)]:
        reportFuncRow[rowCellKey].label || reportFuncRow[rowCellKey].value,
    }),
    {}
  );

const ReportsDashboard = () => {
  const dispatch = useAppDispatch();
  const stagesLookUp = useAppSelector((state) => state.additive.stagesLookUp);
  const [reportTypeFilters, setReportTypeFilters] = useState<ReportTypeFilter>({
    reportType: '',
    startDate: null,
    endDate: null,
    fromResearchStage: '',
    toResearchStage: [],
  });
  const [datepickerDate, setDatepickerDate] = useState({
    startDate: subDays(new Date(), 6),
    endDate: new Date(),
  });
  const reportTypeLookUp = useAppSelector(
    (state) => state.report.reportTypeLookUp
  );
  const reportGridData = useAppSelector((state) => state.report.reportGridData);
  const [reportFromStageSelection, setReportFromStageSelection] = useState<
    LookUp[]
  >([]);
  useEffect(() => {
    // Update the document title using the browser API
    dispatch(getReportTypeLookUp());
    dispatch(getAdditiveStages());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleReportTypeChange = (selectedOption: LookUp) => {
    dispatch(setReportGridData());
    setReportTypeFilters({
      ...reportTypeFilters,
      ['reportType']: selectedOption.value.toString(),
      ['startDate']:
        selectedOption.value.toString() != '0'
          ? format(subDays(new Date(), 6), REPORT_DEFAULT_DATE_FORMAT)
          : null,
      ['endDate']:
        selectedOption.value.toString() != '0'
          ? format(new Date(), REPORT_DEFAULT_DATE_FORMAT)
          : null,
      ['fromResearchStage']: '',
      ['toResearchStage']: [],
    });
    setDatepickerDate({
      ['startDate']: subDays(new Date(), 6),
      ['endDate']: new Date(),
    });
    setReportFromStageSelection([]);
  };
  const handleDateChange = (dates: any) => {
    if (dates) {
      const [updatedStart, updatedEnd] = dates || [null, null];
      setReportTypeFilters({
        ...reportTypeFilters,
        ['startDate']: updatedStart
          ? format(updatedStart, REPORT_DEFAULT_DATE_FORMAT)
          : updatedStart,
        ['endDate']: updatedEnd
          ? format(updatedEnd, REPORT_DEFAULT_DATE_FORMAT)
          : updatedEnd,
      });
      setDatepickerDate({
        ['startDate']: updatedStart,
        ['endDate']: updatedEnd,
      });
    }
  };
  const handleRunReport = () => {
    if (
      reportTypeFilters.reportType &&
      reportTypeFilters.reportType != ADDITIVE_ASSIGNMENT_STATUS_CHANGE &&
      reportTypeFilters.reportType != ADDITIVE_STATUS_CHANGE &&
      reportTypeFilters.startDate &&
      reportTypeFilters.endDate
    ) {
      (async () => {
        dispatch(showOverlay());
        await dispatch(runReport(reportTypeFilters));
        dispatch(hideOverlay());
      })();
    } else if (
      reportTypeFilters.reportType &&
      (reportTypeFilters.reportType === ADDITIVE_ASSIGNMENT_STATUS_CHANGE || reportTypeFilters.reportType === ADDITIVE_STATUS_CHANGE) &&
      reportTypeFilters.startDate &&
      reportTypeFilters.endDate &&
      reportTypeFilters.fromResearchStage &&
      reportTypeFilters.toResearchStage.length > 0
    ) {
      (async () => {
        dispatch(showOverlay());
        await dispatch(runReport(reportTypeFilters));
        dispatch(hideOverlay());
      })();
    }
  };

  const exportToExcel = async () => {
    const fileType =
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
    const fileExtension = '.xlsx';
    const jsonArray: any[] = [];
    reportGridData.rowList.map((rowObj) => {
      jsonArray.push(getJson(rowObj.data));
    });
    const ws = XLSX.utils.json_to_sheet(jsonArray);
    const wb = { Sheets: { data: ws }, SheetNames: ['data'] };
    const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    const data = new Blob([excelBuffer], { type: fileType });
    FileSaver.saveAs(data, reportGridData.reportSlug + fileExtension);
  };

  const handleFromStatusChange = (selectedOption: LookUp) => {
    dispatch(setReportGridData());
    setReportTypeFilters({
      ...reportTypeFilters,
      ['fromResearchStage']: +selectedOption.value,
    });
  };
  const handleToStatusChange = (selectedOption: LookUp[]) => {
    dispatch(setReportGridData());
    const fromArray: number[] = [];
    selectedOption.map((option) => {
      fromArray.push(+option.value);
    });
    setReportTypeFilters({
      ...reportTypeFilters,
      ['toResearchStage']: fromArray,
    });
    setReportFromStageSelection(selectedOption);
  };

  const handleRowClick = (rowItem: GridRow) => {
    window.open(
      `/additives/${rowItem.data.additive.value}/additive-assignments`,
      '_blank'
    );
  };
  return (
    <div className="middle-wrapper report-container">
      <div className="container-fluid">
        <div className="row">
          <div className="main-title">
            <h1>Report Dashboard</h1>
          </div>
        </div>
        <div className="row">
          <div className="report-filter-list MB10">
            <ul className="filterType">
              <li>
                <label htmlFor="reportType">Report Type</label>
                <strong>
                  <Select
                    name="reportType"
                    options={reportTypeLookUp}
                    onChange={(selectedOption) =>
                      handleReportTypeChange(selectedOption)
                    }
                    value={reportTypeLookUp.find(
                      (obj) => obj.value === reportTypeFilters.reportType
                    )}
                  />
                  {/* {langaugeError && (
                    <p className="error-msz">{ADDITIVE_MSG.SELECT_LANGUAGE}</p>
                  )} */}
                </strong>
              </li>
              {reportTypeFilters.reportType != ADMIN_REPORT && (
                    <li className="wdSmall">
                    <label htmlFor="dateRange">Date Range</label>
                    <DatePicker
                      maxDate={addDays(new Date(), 6)}
                      startDate={datepickerDate.startDate}
                      endDate={datepickerDate.endDate}
                      onChange={(dates) => handleDateChange(dates)}
                      onCalendarClose={() => handleDateChange(null)}
                      onChangeRaw={(e) => e.preventDefault()}
                      placeholderText="Select date range"
                      selectsRange
                      isClearable={true}
                      dateFormat={DEFAULT_DATE_FORMAT}
                    />
                  </li>
              )}
            
              <li className="wdRight">
                <button className="btn-run" onClick={handleRunReport}>
                  Run Report
                </button>
              </li>
            </ul>
          </div>
          <div className="report-filter-list">
            {(reportTypeFilters.reportType === ADDITIVE_ASSIGNMENT_STATUS_CHANGE || reportTypeFilters.reportType === ADDITIVE_STATUS_CHANGE) && (
              <>
                <ul className="filterType">
                  <li>
                    <label htmlFor="reportType">From Status</label>
                    <strong>
                      <Select
                        name="fromResearchStage"
                        options={stagesLookUp}
                        onChange={(selectedOption) =>
                          handleFromStatusChange(selectedOption)
                        }
                        value={stagesLookUp.find(
                          (obj) =>
                            obj.value === reportTypeFilters.fromResearchStage
                        )}
                      />
                      {/* {langaugeError && (
              <p className="error-msz">{ADDITIVE_MSG.SELECT_LANGUAGE}</p>
            )} */}
                    </strong>
                  </li>
                  <li className="wdLarge">
                    <label htmlFor="reportType">To Status</label>
                    <strong>
                      <Select
                        name="toResearchStage"
                        options={stagesLookUp}
                        isMulti
                        onChange={(selectedOption) =>
                          handleToStatusChange(selectedOption)
                        }
                        value={reportFromStageSelection}
                      />
                      {/* {langaugeError && (
              <p className="error-msz">{ADDITIVE_MSG.SELECT_LANGUAGE}</p>
            )} */}
                    </strong>
                  </li>
                </ul>
              </>
            )}
          </div>
        </div>

        {reportGridData.reportSlug && reportGridData.reportSlug!=ADMIN_REPORT && (
          <div className="subHeading download-Item">
            <h2>
              {_.startCase(reportGridData.reportSlug)} ({' '}
              
              {reportGridData.startDate && reportGridData.reportSlug !== ADMIN_REPORT && reportGridData.startDate} -{' '}
              {reportGridData.endDate && reportGridData.reportSlug !== ADMIN_REPORT && reportGridData.endDate})
            </h2>
            {reportGridData &&
              reportGridData.rowList &&
              reportGridData.rowList.length > 0 && (
                <div className="results-right-side">
                  <ul className="rightOption">
                    <li>
                      <Link
                        className="downloadIcon"
                        to="#"
                        onClick={() => exportToExcel()}
                      >
                        <span>
                          <ImageLoader
                            className="imgFirst img-fluid"
                            name="download-icon.png"
                          />
                          <ImageLoader
                            className="imghover img-fluid"
                            name="download-icon-hover.png"
                          />
                        </span>
                        Download Report
                      </Link>
                    </li>
                  </ul>
                </div>
              )}
          </div>
        )}
        {reportGridData && reportGridData.reportSlug == LOG_REPORT && (
          <DataGrid
            dataGridSettings={{
              ...DAILY_REPORT_GRID_SETTINGS,
              limit: reportGridData.totalResultCount,
              showResult: false,
            }}
            gridData={{
              ...reportGridData,
              totalResultCount: reportGridData.totalResultCount,
            }}
            onRowClick={handleRowClick}
          />
        )}
        {reportGridData && reportGridData.reportSlug == ENERGY_DRINK_REPORT && (
          <DataGrid
            dataGridSettings={{
              ...WEEKLY_ENERGY_DRINK_GRID_SETTINGS,
              limit: reportGridData.totalResultCount,
              showResult: false,
            }}
            gridData={{
              ...reportGridData,
              totalResultCount: reportGridData.totalResultCount,
            }}
            onRowClick={handleRowClick}
          />
        )}
        {reportGridData && reportGridData.reportSlug == ADMIN_REPORT && (
          
          <div className="results-left-side">
            
              <div className="subHeading">
                <h2>Plant Data Points</h2>
              </div>
              <table className="table table-formating">
                <tbody>
                    <tr>
                      <td className="">Total no. of plants</td>
                      <td className=" ">
                      <Link to="/plants" >
                        {reportGridData.dataSet?.total_no_of_plants?reportGridData.dataSet?.total_no_of_plants:"-"}
                        </Link>
                      </td>
                    </tr>
                    <tr className=" ">
                      <td className=" ">Total no. of data points across all plants</td>
                      <td className=" ">{reportGridData.dataSet.total_no_of_data_points_in_all_plants?reportGridData.dataSet.total_no_of_data_points_in_all_plants:"-"}</td>
                    </tr>
                    <tr className=" ">
                      <td className=" ">No. of plants with 10 Basic data points </td>
                      <td className=" ">{reportGridData.dataSet.total_no_of_plants_with_10_basic_data_points?reportGridData.dataSet.total_no_of_plants_with_10_basic_data_points:"-"}</td>
                    </tr>
                    <tr className=" ">
                      <td className=" ">Total no. of unique functionality across all plants</td>
                      <td className=" ">{reportGridData.dataSet.total_no_of_functionality?reportGridData.dataSet.total_no_of_functionality:"-"}</td>
                    </tr>
                    <tr className=" ">
                      <td className=" ">Total no. of preparation across all plants</td>
                      <td className=" ">{reportGridData.dataSet.total_no_of_preparation?reportGridData.dataSet.total_no_of_preparation:"-"}</td>
                    </tr>
                    <tr className=" ">
                      <td className=" ">Total no. of lab validated samples</td>
                      <td className=" "><Link to="/plants" >{reportGridData.dataSet.total_no_of_lab_validated_samples?reportGridData.dataSet.total_no_of_lab_validated_samples:"-"}</Link></td>
                    </tr>
                    <tr className=" ">
                      <td className=" ">Total no. of data points under lab-validated samples</td>
                      <td className=" ">{reportGridData.dataSet.total_no_of_data_points_lab_validated_sample?reportGridData.dataSet.total_no_of_data_points_lab_validated_sample:"-"}</td>
                    </tr>

                  </tbody>
                </table>
                <div className="subHeading">
                <h2>Additives Data Points</h2>
              </div>
              <table className="table table-formating">
                <thead>
                    <tr>
                      <td className="">Total no. of additives </td>
                      <td className=" "><Link to="/additives" >{reportGridData.dataSet.total_no_of_additives?reportGridData.dataSet.total_no_of_additives:"-"}</Link></td>
                    </tr>
                    <tr className="">
                      <td className=" ">Total no. of data points across all additive</td>
                      <td className=" ">{reportGridData.dataSet.total_no_of_data_points_in_all_additives?reportGridData.dataSet.total_no_of_data_points_in_all_additives:"-"}</td>
                    </tr>
                    <tr className="">
                      <td className=" ">Total no. of replacement mapped across all additives</td>
                      <td className=" ">{reportGridData.dataSet.total_no_of_replacement?reportGridData.dataSet.total_no_of_replacement:"-"}</td>
                    </tr>
                  </thead>
                </table>
             <div className="subHeading">
                <h2>Charaka Data Points</h2>
              </div>
              <table className="table table-formating">
                <thead>
                    <tr>
                      <td className="">No. of Products Created</td>
                      <td className=" ">{reportGridData.dataSet.total_no_of_products?reportGridData.dataSet.total_no_of_products:"-"}</td>
                    </tr>
                    <tr className="">
                      <td className="">No. of Formulations</td>
                      <td className=" ">{reportGridData.dataSet.total_no_of_formulations?reportGridData.dataSet.total_no_of_formulations:"-"}</td>
                    </tr>
                    <tr className="">
                      <td className="">Total. no. of lab validated ingredients linked to formulations</td>
                      <td className=" ">{reportGridData.dataSet.total_no_of_ingredients?reportGridData.dataSet.total_no_of_ingredients:"-"}</td>
                    </tr>
                    <tr className="">
                      <td className=" ">Total no. of replacements used in formulations</td>
                      <td className=" ">{reportGridData.dataSet.total_no_of_product_replacements?reportGridData.dataSet.total_no_of_product_replacements:"-"}</td>
                    </tr>
                  </thead>
                </table>  
              <div className="subHeading">
                <h2>Ultraprocessed Ingredients Data Points</h2>
              </div>
              <table className="table table-formating">
                <thead>
                    <tr>
                      <td className="">Total no. of ultraprocessed ingredients</td>
                      <td className=" "><Link to="/ultra-processed" >{reportGridData.dataSet.total_no_of_ultraprocessed_ingredients?reportGridData.dataSet.total_no_of_ultraprocessed_ingredients:"-"
                      }</Link></td>
                    </tr>
                    <tr className="">
                      <td className="">Total no of data points across all ultraprocessed ingredients</td>
                      <td className=" ">{reportGridData.dataSet.total_no_of_data_points_ultraprocessed_ingredients?reportGridData.dataSet.total_no_of_data_points_ultraprocessed_ingredients:"-"
                      }</td>
                    </tr>
                    <tr className="">
                      <td className="">Total no. of ultraprocessed ingredients with replacements</td>
                      <td className=" ">{reportGridData.dataSet.total_no_of_ultraprocessed_with_replacements?reportGridData.dataSet.total_no_of_ultraprocessed_with_replacements:"-"
                      }</td>
                    </tr>
                                  
                  </thead>
                </table>
                <div className="subHeading">
                <h2>Animal based Ingredients Data Points</h2>
              </div>
              <table className="table table-formating">
                <thead>
                   <tr className="">
                      <td className="">Total no. of animal based ingredients</td>
                      <td className=" "><Link to="/animal-based" >{reportGridData.dataSet.total_no_of_animal_based_ingredients?reportGridData.dataSet.total_no_of_animal_based_ingredients:"-"
                      }</Link></td>
                    </tr>
                    <tr className="">
                      <td className="">Total no of data points across all animal based ingredients</td>
                      <td className=" ">{reportGridData.dataSet.total_no_of_data_points_animal_based_ingredients?reportGridData.dataSet.total_no_of_data_points_animal_based_ingredients:"-"
                      }</td>
                    </tr>  
                    <tr className="">
                      <td className="">Total no. of animal based ingredients with replacements</td>
                      <td className=" ">{reportGridData.dataSet.total_no_of_animal_based_with_replacements?reportGridData.dataSet.total_no_of_animal_based_with_replacements:"-"
                      }</td>
                    </tr>   
                    </thead>
                </table> 
              <div className="subHeading">
                <h2>Gene and Protein Data Points</h2>
                <table className="table table-formating">
                <thead>
                   <tr className="">
                      <td className="">Total number of nucleic acid sequences (Genes)</td>
                      <td className=" "><Link to="/Gene" >{reportGridData.dataSet.total_no_of_genes?reportGridData.dataSet.total_no_of_genes:"-"
                      }</Link></td>
                    </tr>
                    <tr className="">
                      <td className="">Total number of amino acid sequences (Proteins)</td>
                      <td className=" "><Link to="/Protein" >{reportGridData.dataSet.total_no_of_proteins?reportGridData.dataSet.total_no_of_proteins:"-"
                      }</Link></td>
                    </tr>  
                    </thead>
                </table>                     
              </div>

              <div className="subHeading">
                <h2>Microbial Strains Data Points</h2>
              </div>
              <table className="table table-formating">
                <thead>
                   <tr className="">
                      <td className="">Total no. of microbial strains</td>
                      <td className=" "><Link to="/microbial-strains" >{reportGridData.dataSet.total_no_of_atcc_data?reportGridData.dataSet.total_no_of_atcc_data:"-"
                      }</Link></td>
                    </tr>
                    <tr className="">
                      <td className="">Total no. of data points across all microbial strains</td>
                      <td className=" ">{reportGridData.dataSet.total_no_of_data_points_atcc?reportGridData.dataSet.total_no_of_data_points_atcc:"-"
                      }</td>
                    </tr>  
                    </thead>
                </table>     
              <div className="subHeading">
                <h2>Vectors Data Points</h2>
              </div>
              <table className="table table-formating">
                <thead>
                   <tr className="">
                      <td className="">Total no. of Vectors</td>
                      <td className=" "><Link to="/vector" >{reportGridData.dataSet.total_no_of_addgene_data?reportGridData.dataSet.total_no_of_addgene_data:"-"
                      }</Link></td>
                    </tr>
                    <tr className="">
                      <td className="">Total no. of data points across all vectors</td>
                      <td className=" ">{reportGridData.dataSet.total_no_of_data_points_addgene?reportGridData.dataSet.total_no_of_data_points_addgene:"-"
                      }</td>
                    </tr>  
                    </thead>
                </table>                   
            </div>
            
            
        )}        
        {reportGridData && reportGridData.reportSlug == FORMULATION_REPORT && (
          <DataGrid
            dataGridSettings={{
              ...DAILY_FORMULATION_GRID_SETTINGS,
              limit: reportGridData.totalResultCount,
              showResult: false,
            }}
            gridData={{
              ...reportGridData,
              totalResultCount: reportGridData.totalResultCount,
            }}
            onRowClick={handleRowClick}
          />
        )}
        {reportGridData &&
          reportGridData.reportSlug ==
            RESEARCH_PENDING_TO_QUALITY_REVIEW_PENDING && (
            <DataGrid
              dataGridSettings={{
                ...RESEARCH_PENDING_TO_QUALITY_REVIEW_PENDING_GRID_SETTINGS,
                limit: reportGridData.totalResultCount,
                showResult: false,
              }}
              gridData={{
                ...reportGridData,
                totalResultCount: reportGridData.totalResultCount,
              }}
              onRowClick={handleRowClick}
            />
          )}
        {reportGridData &&
          (reportGridData.reportSlug == REWORK_PENDING_TO_QUALITY_REVIEW ||
            reportGridData.reportSlug == ADDITIVE_ASSIGNMENT_STATUS_CHANGE) && (
            <DataGrid
              dataGridSettings={{
                ...REWORK_PENDING_TO_QUALITY_REVIEW_GRID_SETTINGS,
                limit: reportGridData.totalResultCount,
                showResult: false,
              }}
              gridData={{
                ...reportGridData,
                totalResultCount: reportGridData.totalResultCount,
              }}
              onRowClick={handleRowClick}
            />
          )}
          {reportGridData &&
          (reportGridData.reportSlug == ADDITIVE_STATUS_CHANGE) && (
            <DataGrid
              dataGridSettings={{
                ...ADDITIVE_ASSIGNMENT_GRID_SETTINGS,
                limit: reportGridData.totalResultCount,
                showResult: false,
              }}
              gridData={{
                ...reportGridData,
                totalResultCount: reportGridData.totalResultCount,
              }}
              onRowClick={handleRowClick}
            />
          )}          
        {reportGridData &&
          reportGridData.reportSlug == QUALITY_REVIEW_TO_REWORK_PENDING && (
            <DataGrid
              dataGridSettings={{
                ...QUALITY_REVIEW_TO_REWORK_PENDING_GRID_SETTINGS,
                limit: reportGridData.totalResultCount,
                showResult: false,
              }}
              gridData={{
                ...reportGridData,
                totalResultCount: reportGridData.totalResultCount,
              }}
              onRowClick={handleRowClick}
            />
          )}
        {/* <div className="table-wrapper">
            <table className="table table-formating plant-dashboard-grid">
              <thead>
                <tr>
                  <th>
                    <button className="btnSmall">Select All</button>
                  </th>
                  <th>Character Count Onlines is and this end</th>
                  <th>Current status</th>
                  <th>Assigned to</th>
                  <th>Due date</th>
                  <th>Assigned at</th>
                  <th>Last updated by</th>
                  <th>Updated at</th>
                  <th>Character Count Onlines is and this end</th>
                  <th>Source database</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div className="checkbox">
                      <input type="checkbox" name="" id="one" value="" />
                      <label htmlFor="one"></label>
                    </div>
                  </td>
                  <td>Character Count Onlines is and this end</td>
                  <td>
                    <Link to="#" className="btn-complete">
                      Completed
                    </Link>
                  </td>
                  <td>
                    <div className="userSec">
                      <span>
                        <img src="img/profile-big.jpg" alt="" title="" />
                      </span>
                      <label>Deepthi</label>
                    </div>
                  </td>
                  <td>2022-01-25</td>
                  <td>2022-04-25</td>
                  <td>
                    <div className="userSec">
                      <span>
                        <img src="img/profile-big.jpg" alt="" title="" />
                      </span>
                      <label>Deepthi</label>
                    </div>
                  </td>
                  <td>2022-04-07</td>
                  <td>Please start plants research</td>
                  <td>Plants Usfda</td>
                </tr>
                <tr>
                  <td>
                    <div className="checkbox">
                      <input type="checkbox" name="" id="one1" value="" />
                      <label htmlFor="one1"></label>
                    </div>
                  </td>
                  <td>Hymenodium crinitus</td>
                  <td>
                    <Link to="#" className="btn-pending">
                      Pending
                    </Link>
                  </td>
                  <td>
                    <div className="userSec">
                      <span>
                        <img src="img/profile-big.jpg" alt="" title="" />
                      </span>
                      <label>Deepthi</label>
                    </div>
                  </td>
                  <td>2022-01-25</td>
                  <td>2022-04-25</td>
                  <td>
                    <div className="userSec">
                      <span>
                        <img src="img/profile-big.jpg" alt="" title="" />
                      </span>
                      <label>Deepthi</label>
                    </div>
                  </td>
                  <td>2022-04-07</td>
                  <td>Please start plants research</td>
                  <td>Plants Usfda</td>
                </tr>
              </tbody>
            </table>
            <div className="pagination-section">
              <ul className="pagination">
                <li className="active">
                  <span>1</span>
                </li>
                <li>
                  <Link to="#">2</Link>
                </li>
                <li>
                  <Link to="#">3</Link>
                </li>
                <li>
                  <Link to="#">4</Link>
                </li>
                <li>
                  <Link to="#">5</Link>
                </li>
              </ul>
              <div className="moreBtn">
                <Link to="#">Show More</Link>
              </div>
            </div>
          </div> */}
      </div>
    </div>
  );
};

export default ReportsDashboard;
