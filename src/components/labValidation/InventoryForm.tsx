import { useEffect, useState } from 'react';
import ImageLoader from '../ImageLoader';
import { Link } from 'react-router-dom';
import Select from 'react-select';
import DatePicker from 'react-datepicker';
import { InventoryData, InventoryType, LookUp } from '../../utils/types';
import addDays from 'date-fns/addDays';
import { DEFAULT_DATE_FORMAT } from '../../utils/constants';
import _ from 'underscore';
import getTime from 'date-fns/getTime';
import { validateProperty } from '../../utils/validation';
import { toast } from 'react-toastify';
import { toastNotifyError } from '../../slices/toast';
import { useAppDispatch } from '../../hooks';
type InventoryInfoProps = {
  inventory: InventoryType;
  updateFunc: (inventoryObj: InventoryType) => void;
};

const InventoryForm = (props: InventoryInfoProps) => {
  const dispatch = useAppDispatch();
  const emptyObj: InventoryType = {
    inventoryData: [
      {
        dataId: 1,
        price: '',
        priceUnit: 'INR',
        quantity: '',
        quantityUnit: 'ml/litre',
        totalQuantity: '',
      },
    ],
    totalQuantity: 0,
  };
  const [inventoryObj, setInventoryObj] = useState<InventoryType>(emptyObj);
  const priceUnitLookUp: LookUp[] = [
    { value: 'INR', label: 'INR' },
    { value: 'USD', label: 'USD' },
  ];
  const quantityUnitLookUp: LookUp[] = [
    { value: 'ml/litre', label: 'ml/litre' },
    { value: 'g/kg', label: 'g/kg' },
  ];
  useEffect(() => {
    if (!_.isEmpty(props.inventory)) {
      setInventoryObj(props.inventory);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // useEffect(() => {
  //   if (_.isEqual(inventoryObj, emptyObj)) setInventoryObj(props.inventory);
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [props]);

  useEffect(() => {
    props.updateFunc(inventoryObj);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inventoryObj]);

  //click on the Add plus
  const handleAdd = () => {
    setInventoryObj({
      ...inventoryObj,
      ['inventoryData']: [
        ...inventoryObj.inventoryData,
        {
          dataId: inventoryObj.inventoryData.length + 1,
          price: '',
          priceUnit: 'INR',
          quantity: '',
          quantityUnit: 'ml/litre',
          totalQuantity: '',
        },
      ],
    });
  };
  //handle click on the delete icon
  const handleRemove = (inventoryData: InventoryData) => {
    const rowQuantity = +inventoryData.quantity;

    const filteredArray = inventoryObj.inventoryData.filter(
      (item) => item.dataId !== inventoryData.dataId
    );
    setInventoryObj({
      ...inventoryObj,
      ['inventoryData']: filteredArray,
      ['totalQuantity']: inventoryObj.totalQuantity - rowQuantity,
    });
  };
  const handleFormChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    inventoryData: InventoryData
  ) => {
    //check if data is number or not
    if (!validateProperty(event.currentTarget.value, 'decimal')) {
      dispatch(toastNotifyError('Please enter the decimal upto 2 places'));
    } else {
      const filteredArray = [...inventoryObj.inventoryData];
      const index = _.findIndex(filteredArray, {
        dataId: inventoryData.dataId,
      });

      const updateobj: InventoryData = { ...inventoryData };
      updateobj[event.currentTarget.name] = event.currentTarget.value;
      filteredArray[index] = updateobj;

      let totalQuantity = 0;
      const previousQuantity =
        index > 0 ? filteredArray[index - 1].totalQuantity : 0;
      if (
        event.currentTarget.name == 'quantity' &&
        event.currentTarget.value != ''
      ) {
        totalQuantity = +event.currentTarget.value;
        updateobj['totalQuantity'] = +previousQuantity + totalQuantity;
      } else {
        updateobj['totalQuantity'] = '';
      }

      setInventoryObj({
        ...inventoryObj,
        ['inventoryData']: filteredArray,
        ['totalQuantity']:
          inventoryObj.totalQuantity + +updateobj['totalQuantity'],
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
  console.log(inventoryObj);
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
            (inventoryDt: InventoryData, key: number) => {
              return (
                <>
                  <div className="inventoryTable" key={key}>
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
                        <span>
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
                        </span>
                      </li>

                      <li>
                        <label htmlFor="quantity">Quantity</label>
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
                        <label htmlFor="orderDate">Order date</label>
                        <span>
                          <DatePicker
                            maxDate={addDays(new Date(), 6)}
                            onChange={(dates) =>
                              handleDateChange(dates, inventoryDt)
                            }
                            onChangeRaw={(e) => e.preventDefault()}
                            placeholderText="Select Order Date"
                            isClearable={true}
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
                        <label htmlFor="totaQuantity">Total Quantity</label>
                        <span>
                          <input
                            className="disabledInput"
                            name="totaQuantity"
                            type="text"
                            value={inventoryDt.totalQuantity}
                            readOnly
                          />
                        </span>
                      </li>

                      <li>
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
                    </ul>
                  </div>
                </>
              );
            }
          )}
        {inventoryObj && inventoryObj.totalQuantity && (
          <span>Total = {inventoryObj.totalQuantity}</span>
        )}
      </div>
    </div>
  );
};

export default InventoryForm;
