import { useEffect, useState } from 'react';
import FileSaver from 'file-saver';
import ImageLoader from '../ImageLoader';
import { Link } from 'react-router-dom';
import Select from 'react-select';
import DatePicker from 'react-datepicker';
import { InventoryData, InventoryType } from '../../utils/types';
import addDays from 'date-fns/addDays';
import { DEFAULT_DATE_FORMAT } from '../../utils/constants';
import _ from 'underscore';
import getTime from 'date-fns/getTime';
import { validateProperty } from '../../utils/validation';
import { toastNotifyError } from '../../slices/toast';
import { useAppDispatch } from '../../hooks';
import { priceUnitLookUp, quantityUnitLookUp } from '../../utils/labValidation';
type InventoryInfoProps = {
  inventory: InventoryType;
  updateFunc: (inventoryObj: InventoryType) => void;
  inventoryDocuments: FormData;
  setInventoryDocuments: (formData: FormData) => void;
};

const InventoryForm = (props: InventoryInfoProps) => {
  const dispatch = useAppDispatch();
  const emptyObj: InventoryType = {
    inventoryData: [
      {
        dataId: 'dt-1',
        price: '',
        priceUnit: 'INR',
        quantity: '',
        quantityUnit: 'ml',
        sampleOriginalDocument: '',
        sampleDocument: '',
        savedInDb: false,
        orderDate: new Date().getTime(),
        forumationId: '',
        description: '',
        inventoryFlag: 'credit',
      },
    ],
    totalQuantity: 0,
  };
  const [inventoryObj, setInventoryObj] = useState<InventoryType>(emptyObj);

  useEffect(() => {
    if (!_.isEmpty(props.inventory)) {
      setInventoryObj(props.inventory);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    props.updateFunc(inventoryObj);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inventoryObj]);

  //click on the Add plus
  const handleAdd = () => {
    let previousDataId =
      inventoryObj.inventoryData.length > 0
        ? inventoryObj.inventoryData[inventoryObj.inventoryData.length - 1]
            .dataId
        : 1;

    if (previousDataId && previousDataId.toString().indexOf('dt-') > -1) {
      const previousDataIdArr = previousDataId.toString().split('-');
      previousDataId = +previousDataIdArr[1] + 1;
    } else {
      previousDataId = 1;
    }
    const dataId = 'dt-' + previousDataId;
    setInventoryObj({
      ...inventoryObj,
      ['inventoryData']: [
        ...inventoryObj.inventoryData,
        {
          dataId: dataId,
          price: '',
          priceUnit: 'INR',
          quantity: '',
          quantityUnit: 'ml',
          sampleOriginalDocument: '',
          sampleDocument: '',
          savedInDb: false,
          orderDate: new Date().getTime(),
          forumationId: '',
          description: '',
          inventoryFlag: 'credit',
        },
      ],
    });
  };
  //handle click on the delete icon
  const handleRemove = (inventoryData: InventoryData) => {
    const filteredArray = inventoryObj.inventoryData.filter(
      (item) => item.dataId !== inventoryData.dataId
    );
    setInventoryObj({
      ...inventoryObj,
      ['inventoryData']: filteredArray,
    });
    if (inventoryData.sampleOriginalDocument) {
      props.inventoryDocuments.delete(inventoryData.dataId.toString());
      props.setInventoryDocuments(props.inventoryDocuments);
    }
  };
  const handleFormChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    updatedInventoryRow: InventoryData
  ) => {
    //check if data is number or not
    if (!validateProperty(event.currentTarget.value, 'decimal')) {
      dispatch(toastNotifyError('Please enter the decimal upto 2 places'));
    } else {
      const filteredArray = [...inventoryObj.inventoryData];
      const index = _.findIndex(filteredArray, {
        dataId: updatedInventoryRow.dataId,
      });

      const updateobj: InventoryData = { ...updatedInventoryRow };
      updateobj[event.currentTarget.name] = event.currentTarget.value;
      filteredArray[index] = updateobj;
      // if (event.currentTarget.name == 'quantity') {
      //   const stockQuantity = filteredArray.reduce(
      //     (sum, item, currentIndex) => {
      //       if (currentIndex <= index && item.inventoryFlag == 'credit') {
      //         return parseFloat((sum + +item.quantity).toFixed(2));
      //       }
      //       if (currentIndex <= index && item.inventoryFlag == 'debit') {
      //         return parseFloat((sum - +item.quantity).toFixed(2));
      //       }
      //       return parseFloat(sum.toFixed(2));
      //     },
      //     0
      //   );
      //   console.log(stockQuantity);
      //   updateobj['stockQuantity'] = stockQuantity;
      //   filteredArray[index] = updateobj;
      // }
      setInventoryObj({
        ...inventoryObj,
        ['inventoryData']: filteredArray,
      });
    }
    //
  };

  const handleSelectChange = (
    selectID: string,
    selectedOption: { value: number; label: string },
    inventoryData: InventoryData
  ) => {
    const index = _.findIndex(inventoryObj.inventoryData, {
      dataId: inventoryData.dataId,
    });
    const filteredArray = [...inventoryObj.inventoryData];

    const updateobj: InventoryData = { ...inventoryData };
    updateobj[selectID] = selectedOption.value;
    filteredArray[index] = updateobj;

    setInventoryObj({
      ...inventoryObj,
      ['inventoryData']: filteredArray,
    });
  };

  const handleDateChange = (date: any, inventoryData: InventoryData) => {
    const index = _.findIndex(inventoryObj.inventoryData, {
      dataId: inventoryData.dataId,
    });
    const filteredArray = [...inventoryObj.inventoryData];
    const updateobj: InventoryData = { ...inventoryData };
    updateobj['orderDate'] = getTime(date);
    filteredArray[index] = updateobj;
    setInventoryObj({
      ...inventoryObj,
      ['inventoryData']: filteredArray,
    });
  };
  //Function to upload sample sheet
  const uploadInventoryDocument = (
    event: React.ChangeEvent<HTMLInputElement>,
    inventoryData: InventoryData
  ) => {
    [...event.currentTarget.files].forEach((file) => {
      //add default on first image upload
      props.inventoryDocuments.append('uploadedDocument', 'yes');
      props.inventoryDocuments.append(
        inventoryData.dataId.toString(),
        file,
        file.name
      );
      const index = _.findIndex(inventoryObj.inventoryData, {
        dataId: inventoryData.dataId,
      });
      const filteredArray = [...inventoryObj.inventoryData];
      const updateobj: InventoryData = { ...inventoryData };
      updateobj['sampleOriginalDocument'] = file.name;
      updateobj['sampleDocument'] = '';
      filteredArray[index] = updateobj;
      setInventoryObj({
        ...inventoryObj,
        ['inventoryData']: filteredArray,
      });
    });
    props.setInventoryDocuments(props.inventoryDocuments);
  };
  const saveInventoryDocument = (inventoryData: InventoryData) => {
    if (inventoryData.sampleDocument != '') {
      FileSaver.saveAs(
        `${process.env.S3_BASE_URL}/${inventoryData.sampleDocument}`,
        inventoryData.sampleOriginalDocument
      );
    }
  };
  return (
    <div className="tabsDetail-container inventory-full-section">
      <div className="inventory-container">
        <div className="addRow">
          <Link to="" onClick={handleAdd}>
            <span>Add Inventory</span>
            <ImageLoader name="plus-icon.svg" className="imgFirst img-fluid" />
          </Link>
        </div>
        {inventoryObj &&
          inventoryObj.inventoryData &&
          inventoryObj.inventoryData.map(
            (inventoryDt: InventoryData, index: number) => {
              return (
                <>
                  <div className="inventoryTable" key={index}>
                    <ul
                      className="tabsListing tabsInventory"
                      key={inventoryDt.dataId}
                    >
                      <li>
                        <label htmlFor="price">Price</label>
                        <span>
                          <input
                            name="price"
                            type="number"
                            value={inventoryDt.price}
                            onChange={(e) => handleFormChange(e, inventoryDt)}
                          />
                        </span>
                      </li>
                      <li>
                        <label htmlFor="priceUnit">Price Unit</label>
                        <strong>
                          <Select
                            name="priceUnit"
                            options={priceUnitLookUp}
                            onChange={(selectedOption) =>
                              handleSelectChange(
                                'priceUnit',
                                selectedOption,
                                inventoryDt
                              )
                            }
                            value={
                              priceUnitLookUp &&
                              priceUnitLookUp.filter(
                                (obj) => obj.value === inventoryDt.priceUnit
                              )
                            }
                          />
                        </strong>
                      </li>

                      <li>
                        <label htmlFor="quantity">Order Quantity</label>
                        <span>
                          <input
                            name="quantity"
                            type="text"
                            value={inventoryDt.quantity}
                            onChange={(e) => handleFormChange(e, inventoryDt)}
                          />
                        </span>
                      </li>
                      <li>
                        <label htmlFor="quantityUnit">Quantity Unit:</label>
                        <span>
                          <Select
                            name="quantityUnit"
                            options={quantityUnitLookUp}
                            onChange={(selectedOption) =>
                              handleSelectChange(
                                'quantityUnit',
                                selectedOption,
                                inventoryDt
                              )
                            }
                            value={
                              quantityUnitLookUp &&
                              quantityUnitLookUp.filter(
                                (obj) => obj.value === inventoryDt.quantityUnit
                              )
                            }
                          />
                        </span>
                      </li>
                      <li>
                        <label htmlFor="orderDate">Date</label>
                        <span>
                          <DatePicker
                            maxDate={addDays(new Date(), 6)}
                            onChange={(dates) =>
                              handleDateChange(dates, inventoryDt)
                            }
                            onChangeRaw={(e) => e.preventDefault()}
                            placeholderText="Select Order Date"
                            isClearable={false}
                            dateFormat={DEFAULT_DATE_FORMAT}
                            selected={
                              inventoryDt.orderDate
                                ? new Date(inventoryDt.orderDate)
                                : new Date()
                            }
                          />
                        </span>
                      </li>
                      <li>
                        <label htmlFor="totaQuantity">Stock Quantity</label>
                        <span>
                          <input
                            className="disabledInput"
                            name="totaQuantity"
                            type="text"
                            value={inventoryObj.inventoryData.reduce(
                              (sum, item, currentIndex) => {
                                if (
                                  currentIndex <= index &&
                                  item.inventoryFlag == 'credit'
                                ) {
                                  return parseFloat(
                                    (sum + +item.quantity).toFixed(2)
                                  );
                                }
                                if (
                                  currentIndex <= index &&
                                  item.inventoryFlag == 'debit'
                                ) {
                                  return parseFloat(
                                    (sum - +item.quantity).toFixed(2)
                                  );
                                }
                                return parseFloat(sum.toFixed(2));
                              },
                              0
                            )}
                            readOnly
                          />
                        </span>
                      </li>
                      <li>
                        <label htmlFor="inventoryFlag">Inventory Flag</label>
                        <span>
                          <input
                            className="disabledInput"
                            name="inventoryFlag"
                            type="text"
                            value={inventoryDt.inventoryFlag}
                            readOnly
                          />
                        </span>
                      </li>
                      <li className="upload-doc">
                        <label
                          htmlFor={`sampleDocument_${inventoryDt.dataId}`}
                          aria-hidden
                        >
                          Sample Document - ( Click To upload )
                        </label>
                        <span>
                          <strong>{inventoryDt.sampleOriginalDocument} </strong>
                          {inventoryDt.sampleDocument && (
                            <div
                              className="icons"
                              aria-hidden
                              onClick={() => saveInventoryDocument(inventoryDt)}
                            >
                              <ImageLoader
                                className="imgFirst img-fluid"
                                name="download-icon.png"
                              />
                              <ImageLoader
                                className="imghover img-fluid"
                                name="download-icon-hover.png"
                              />
                            </div>
                          )}
                        </span>
                        <strong className="download-btn">
                          <input
                            type="file"
                            id={`sampleDocument_${inventoryDt.dataId}`}
                            style={{ display: 'none' }}
                            onChange={(e) =>
                              uploadInventoryDocument(e, inventoryDt)
                            }
                            accept="application/pdf, "
                          />
                        </strong>
                      </li>
                      {!inventoryDt.savedInDb && (
                        <li className="delete-icon">
                          <div
                            className="delIcon"
                            aria-hidden
                            onClick={() => handleRemove(inventoryDt)}
                          >
                            <ImageLoader
                              name="del-icon.png"
                              className="imgFirst img-fluid"
                            />
                            <ImageLoader
                              name="del-icon-hover.png"
                              className="imghover img-fluid"
                            />
                          </div>
                        </li>
                      )}
                    </ul>
                  </div>
                </>
              );
            }
          )}
      </div>
    </div>
  );
};

export default InventoryForm;
