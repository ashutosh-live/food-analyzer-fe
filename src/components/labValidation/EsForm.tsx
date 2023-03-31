import { useState, useEffect } from 'react';
import _ from 'underscore';
import { ESType } from '../../utils/types';

type ESInfoProps = {
  ES: ESType;
  updateFunc: (ESObj: ESType) => void;
};

const EsForm = (props: ESInfoProps) => {
  const emptyObj: ESType = {
    totalVolume: -1,
    oilLayerVolume: -1,
    waterLayerVolume: -1,
    emulsionVolume: -1,
    ES: -1,
    balance: '',
    mixer: '',
  };

  const [ESObj, setESObj] = useState(_.isEmpty(props.ES) ? emptyObj : props.ES);

  useEffect(() => {
    calculateES();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ESObj.totalVolume, ESObj.waterLayerVolume, ESObj.oilLayerVolume]);

  useEffect(() => {
    props.updateFunc(ESObj);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ESObj]);

  const handleFormChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    let value: any = parseFloat(event.currentTarget.value);

    if (isNaN(value)) {
      value = event.currentTarget.value;
    }

    setESObj({
      ...ESObj,
      [event.currentTarget.name]: value,
    });
  };

  const calculateES = () => {
    try {
      if (
        ESObj.totalVolume >= 0 &&
        ESObj.waterLayerVolume >= 0 &&
        ESObj.oilLayerVolume >= 0
      ) {
        ESObj.emulsionVolume =
          ESObj.totalVolume - (ESObj.waterLayerVolume + ESObj.oilLayerVolume);
        ESObj.ES = (100 * ESObj.emulsionVolume) / ESObj.totalVolume;
        setESObj(ESObj);
      } else if (
        ESObj.totalVolume >= 0 &&
        ESObj.waterLayerVolume == -1 &&
        ESObj.oilLayerVolume == -1
      ) {
        ESObj.emulsionVolume = ESObj.totalVolume;
        ESObj.ES = (100 * ESObj.emulsionVolume) / ESObj.totalVolume;
        setESObj(ESObj);
      } else if (
        ESObj.totalVolume >= 0 &&
        ESObj.waterLayerVolume >= 0 &&
        ESObj.oilLayerVolume == -1
      ) {
        ESObj.emulsionVolume = ESObj.totalVolume - ESObj.waterLayerVolume;
        ESObj.ES = (100 * ESObj.emulsionVolume) / ESObj.totalVolume;
        setESObj(ESObj);
      } else if (
        ESObj.totalVolume >= 0 &&
        ESObj.waterLayerVolume == -1 &&
        ESObj.oilLayerVolume >= 0
      ) {
        ESObj.emulsionVolume = ESObj.totalVolume - ESObj.oilLayerVolume;
        ESObj.ES = (100 * ESObj.emulsionVolume) / ESObj.totalVolume;
        setESObj(ESObj);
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
                value={ESObj.totalVolume > -1 ? ESObj.totalVolume : ''}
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
                  ESObj.waterLayerVolume > -1 ? ESObj.waterLayerVolume : ''
                }
                onChange={handleFormChange}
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
                value={ESObj.oilLayerVolume > -1 ? ESObj.oilLayerVolume : ''}
                onChange={handleFormChange}
                readOnly={false}
              ></input>
            </span>
          </li>
          <li>
            <label htmlFor="emulsionVolume">Emulsion Volume</label>
            <span>
              <input
                name="emulsionVolume"
                key="ES_eo"
                type="number"
                value={ESObj.emulsionVolume > -1 ? ESObj.emulsionVolume : ''}
                readOnly={true}
              ></input>
            </span>
          </li>
          <li>
            <label htmlFor="ES">ES (%)</label>
            <span>
              <input
                name="ES"
                key="ES_value"
                type="number"
                value={ESObj.ES > -1 ? ESObj.ES : ''}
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
                value={ESObj.balance || 'TLGC-IN-EQ-001'}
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
                value={ESObj.mixer || 'Mixer'}
                readOnly={true}
              ></input>
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default EsForm;
