import { useState, useEffect } from 'react';
import _ from 'underscore';
import { ECType } from '../../utils/types';

type ECInfoProps = {
  EC: ECType;
  updateFunc: (ECObj: ECType) => void;
};

const EcForm = (props: ECInfoProps) => {
  const emptyObj: ECType = {
    totalVolume: -1,
    oilLayerVolume: -1,
    waterLayerVolume: -1,
    emulsionVolume: -1,
    EC: -1,
    balance: '',
    mixer: '',
  };

  const [ECObj, setECObj] = useState(_.isEmpty(props.EC) ? emptyObj : props.EC);

  useEffect(() => {
    calculateEC();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    ECObj.totalVolume,
    ECObj.waterLayerVolume,
    ECObj.oilLayerVolume,
    ECObj.emulsionVolume,
  ]);

  useEffect(() => {
    props.updateFunc(ECObj);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ECObj]);

  const handleFormChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    let value: any = parseFloat(event.currentTarget.value);

    if (isNaN(value)) {
      value = event.currentTarget.value;
    }

    setECObj({
      ...ECObj,
      [event.currentTarget.name]: value,
    });
  };

  const calculateEC = () => {
    try {
      if (
        ECObj.totalVolume &&
        ECObj.totalVolume >= 0 &&
        ECObj.waterLayerVolume &&
        ECObj.waterLayerVolume >= 0 &&
        ECObj.oilLayerVolume &&
        ECObj.oilLayerVolume >= 0
      ) {
        ECObj.emulsionVolume =
          ECObj.totalVolume - (ECObj.waterLayerVolume + ECObj.oilLayerVolume);
        ECObj.EC = (100 * ECObj.emulsionVolume) / ECObj.totalVolume;
        setECObj(ECObj);
      } else if (
        ECObj.totalVolume &&
        ECObj.totalVolume >= 0 &&
        ECObj.waterLayerVolume &&
        ECObj.waterLayerVolume == -1 &&
        ECObj.oilLayerVolume &&
        ECObj.oilLayerVolume == -1
      ) {
        ECObj.emulsionVolume = ECObj.totalVolume;
        ECObj.EC = (100 * ECObj.emulsionVolume) / ECObj.totalVolume;
        setECObj(ECObj);
      } else if (
        ECObj.totalVolume &&
        ECObj.totalVolume >= 0 &&
        ECObj.waterLayerVolume &&
        ECObj.waterLayerVolume >= 0 &&
        ECObj.oilLayerVolume &&
        ECObj.oilLayerVolume == -1
      ) {
        ECObj.emulsionVolume = ECObj.totalVolume - ECObj.waterLayerVolume;
        ECObj.EC = (100 * ECObj.emulsionVolume) / ECObj.totalVolume;
        setECObj(ECObj);
      } else if (
        ECObj.totalVolume &&
        ECObj.totalVolume >= 0 &&
        ECObj.waterLayerVolume &&
        ECObj.waterLayerVolume == -1 &&
        ECObj.oilLayerVolume &&
        ECObj.oilLayerVolume >= 0
      ) {
        ECObj.emulsionVolume = ECObj.totalVolume - ECObj.oilLayerVolume;
        ECObj.EC = (100 * ECObj.emulsionVolume) / ECObj.totalVolume;
        setECObj(ECObj);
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
            <label htmlFor="totalVolume">Total Volume (ml)</label>
            <span>
              <input
                name="totalVolume"
                type="number"
                value={ECObj.totalVolume > -1 ? ECObj.totalVolume : ''}
                onChange={handleFormChange}
                onBlur={() => () => {}}
                readOnly={false}
              ></input>
            </span>
          </li>
          <li>
            <label htmlFor="waterLayerVolume">Volume of water layer (ml)</label>
            <span>
              <input
                name="waterLayerVolume"
                type="number"
                value={
                  ECObj.waterLayerVolume > -1 ? ECObj.waterLayerVolume : ''
                }
                onChange={handleFormChange}
                onBlur={() => () => {}}
                readOnly={false}
              ></input>
            </span>
          </li>
          <li>
            <label htmlFor="oilLayerVolume">Volume of oil layer (ml)</label>
            <span>
              <input
                name="oilLayerVolume"
                type="number"
                value={ECObj.oilLayerVolume > -1 ? ECObj.oilLayerVolume : ''}
                onChange={handleFormChange}
                onBlur={() => () => {}}
                readOnly={false}
              ></input>
            </span>
          </li>
          <li>
            <label htmlFor="emulsionVolume">Emulsion Volume</label>
            <span>
              <input
                name="emulsionVolume"
                key="EC_eo"
                type="number"
                value={ECObj.emulsionVolume > -1 ? ECObj.emulsionVolume : ''}
                readOnly={true}
              ></input>
            </span>
          </li>
          <li>
            <label htmlFor="EC">EC (%)</label>
            <span>
              <input
                name="EC"
                key="EC_value"
                type="number"
                value={ECObj.EC > -1 ? ECObj.EC : ''}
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
                value={ECObj.balance || 'TLGC-IN-EQ-001'}
                onChange={handleFormChange}
                onBlur={() => () => {}}
                readOnly={true}
              ></input>
            </span>
          </li>
          <li>
            <label htmlFor="mixer">Equipment (Mixer)</label>
            <span>
              <input
                name="mixer"
                type="text"
                value={ECObj.mixer || 'Mixer'}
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

export default EcForm;
