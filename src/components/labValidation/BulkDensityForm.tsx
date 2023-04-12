import { useEffect, useState } from 'react';
import _ from 'underscore';
import { BulkDensityType } from '../../utils/types';

type BulkDensityInfoProps = {
  bd: BulkDensityType;
  updateFunc: (bdObj: BulkDensityType) => void;
};

const BulkDensityForm = (props: BulkDensityInfoProps) => {
  const emptyObj: BulkDensityType = {
    weight: -1,
    volume: -1,
    bd: -1,
    balance: '',
  };

  const [bulkDensityObj, setBulkDensityObj] = useState(emptyObj);

  useEffect(() => {
    if (_.isEqual(bulkDensityObj, emptyObj)) setBulkDensityObj(props.bd);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (_.isEqual(bulkDensityObj, emptyObj)) setBulkDensityObj(props.bd);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props]);

  useEffect(() => {
    calculateDensity();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bulkDensityObj.weight, bulkDensityObj.volume]);

  useEffect(() => {
    props.updateFunc(bulkDensityObj);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bulkDensityObj]);

  const handleFormChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    let value: any = parseFloat(event.currentTarget.value);

    if (isNaN(value)) {
      value = event.currentTarget.value;
    }

    setBulkDensityObj({
      ...bulkDensityObj,
      [event.currentTarget.name]: value,
    });
  };

  const calculateDensity = () => {
    try {
      if (bulkDensityObj.weight >= 0 && bulkDensityObj.volume >= 0) {
        bulkDensityObj.bd =
          (1000 * bulkDensityObj.weight) / bulkDensityObj.volume;
        setBulkDensityObj(bulkDensityObj);
      }
    } catch (error) {}
  };

  return (
    <div>
      <div className="tabsDetail-container">
        <ul className="tabsListing">
          <li>
            <h5>Observation</h5>
          </li>
          <li></li>
          <li>
            <label htmlFor="weight">Sample Weight (g)</label>
            <span>
              <input
                name="weight"
                type="number"
                value={bulkDensityObj.weight > -1 ? bulkDensityObj.weight : ''}
                onChange={handleFormChange}
                onBlur={() => () => {}}
                readOnly={false}
              ></input>
            </span>
          </li>
          <li>
            <label htmlFor="volume">Volume (ml)</label>
            <span>
              <input
                name="volume"
                type="number"
                value={bulkDensityObj.volume > -1 ? bulkDensityObj.volume : ''}
                onChange={handleFormChange}
                onBlur={() => () => {}}
                readOnly={false}
              ></input>
            </span>
          </li>
          <li>
            <label htmlFor="density">Density (g/l)</label>
            <span>
              <input
                name="density"
                type="number"
                value={bulkDensityObj.bd > -1 ? bulkDensityObj.bd : ''}
                readOnly={true}
              ></input>
            </span>
          </li>
          <li></li>
          <li>
            <h5>Equipment Info</h5>
          </li>
          <li></li>
          <li>
            <label htmlFor="balance">Balance</label>
            <span>
              <input
                name="balance"
                type="text"
                value={bulkDensityObj.balance || 'TLGC-IN-EQ-001'}
                onChange={handleFormChange}
                onBlur={() => () => {}}
                readOnly={true}
              ></input>
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default BulkDensityForm;
