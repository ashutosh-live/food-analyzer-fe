import { useEffect, useState } from 'react';
import _ from 'underscore';
import { InventoryType } from '../../utils/types';
import ImageLoader from '../ImageLoader';
import { Link } from 'react-router-dom';

type InventoryInfoProps = {
  inventory?: InventoryType;
  updateFunc: (inventoryObj: InventoryType) => void;
};

const InventoryForm = (props: InventoryInfoProps) => {
  const emptyObj: InventoryType = {
    w0: -1,
    w1: -1,
    w2: -1,
    dsg: -1,
    balance: '',
  };
  const [inventoryObj, setInventoryObj] = useState<InventoryType>(emptyObj);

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

  return (
    <div className="tabsDetail-container">
      <ul className="tabsListing tabsInventory">
        <li>
          <label htmlFor="price">Price</label>
          <span>
            <input name="price" type="number" value="" />
          </span>
        </li>
        <li>
          <label htmlFor="priceUnit">Price Unit</label>
          <span>
            <select name="priceUnit">
              <option value="INR" selected>
                INR
              </option>
              <option value="USD">USD</option>
            </select>
          </span>
        </li>

        <li>
          <label>Quantity</label>
          <span>
            <input name="totalVolume" type="number" value="" />
          </span>
        </li>
        <li>
          <label>Quantity Unit:</label>
          <span>
            <select name="quantityUnit">
              <option value="INR" selected>
                INR
              </option>
              <option value="USD">USD</option>
            </select>
          </span>
        </li>
        <li>
          <label>Order date</label>
          <span>
            <input name="totalVolume" type="number" value="" />
          </span>
        </li>
        <li>
          <label>Total Quantity</label>
          <span>$5000</span>
          <Link />
        </li>
      </ul>
    </div>
  );
};

export default InventoryForm;
