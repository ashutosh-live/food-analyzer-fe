import { useEffect, useState } from 'react';
import ImageLoader from '../ImageLoader';
import { Link } from 'react-router-dom';
import _ from 'underscore';
import { InventoryData, InventoryType } from '../../utils/types';
type InventoryInfoProps = {
  inventory?: InventoryType;
  updateFunc: (inventoryObj: InventoryType) => void;
};

const InventoryForm = (props: InventoryInfoProps) => {
  const emptyObj: InventoryType = {
    inventoryData: [
      {
        price: 0,
        priceUnit: 'INR',
        quantity: 0,
        quantityUnit: 'ml',
        orderDate: 0,
        totalQuantity: 0,
      },
    ],
    totalQuantity: 0,
  };
  const [inventoryObj, setInventoryObj] = useState<InventoryType>(emptyObj);
  const [localInventoryObj, setLocalInventoryObj] =
    useState<InventoryType>(emptyObj);

  useEffect(() => {
    if (_.isEqual(inventoryObj, emptyObj)) setInventoryObj(props.inventory);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (_.isEqual(inventoryObj, emptyObj)) setInventoryObj(props.inventory);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props]);

  useEffect(() => {
    props.updateFunc(inventoryObj);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inventoryObj]);

  //click on the Add plus
  const handleAdd = () => {
    setLocalInventoryObj({
      ...localInventoryObj,
      ['inventoryData']: [
        ...localInventoryObj.inventoryData,
        {
          price: 0,
          priceUnit: 'INR',
          quantity: 0,
          quantityUnit: 'ml',
          orderDate: 0,
          totalQuantity: 0,
        },
      ],
    });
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
        {localInventoryObj.inventoryData.map((inventoryDt: InventoryData) => {
          return (
            <>
              <div className="inventoryTable">
                
                <ul className="tabsListing tabsInventory">
                  <li>
                    <label htmlFor="price">Price</label>
                    <span>
                      <input
                        name="price"
                        type="number"
                        value={inventoryDt.price}
                      />
                    </span>
                  </li>
                  <li>
                    <label htmlFor="priceUnit">Price Unit</label>
                    <span>
                      <select></select>
                    </span>
                  </li>

                  <li>
                    <label htmlFor="quantity">Quantity</label>
                    <span>
                      <input
                        name="quantity"
                        type="text"
                        value={inventoryDt.quantity}
                      />
                    </span>
                  </li>
                  <li>
                    <label htmlFor="quantityUnit">Quantity Unit:</label>
                    <span>
                      <input
                        name="quantityUnit"
                        type="text"
                        value={inventoryDt.quantityUnit}
                      />
                    </span>
                  </li>
                  <li>
                    <label htmlFor="orderDate">Order date</label>
                    <span>
                      <input
                        name="orderDate"
                        type="text"
                        value={inventoryDt.orderDate}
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
                      />
                    </span>
                  </li>
                  <li>
                    <div className="delIcon">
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
        })}        
      </div>
    </div>
  );
};

export default InventoryForm;
