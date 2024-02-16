import { useEffect, useState } from 'react';
import _ from 'underscore';
import { GeneralType } from '../../utils/types';
import { validateProperty } from '../../utils/validation';

type GeneralPhInfoProps = {
  general: GeneralType;
  updateFunc: (labSample: GeneralType) => void;
};
const GeneralPhForm = (props: GeneralPhInfoProps) => {
  const emptyObj: GeneralType = {
    solubility: -1,
    grixValue: -1,
    color: -1,
    titratableAcidity: -1,
    waterActivity: -1,
    COA: false,
  };
  const [generalObject, setGeneralObject] = useState<GeneralType>(emptyObj);

  useEffect(() => {
    if (!_.isEmpty(props.general)) {
      setGeneralObject(props.general);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    props.updateFunc(generalObject);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [generalObject]);

  const handleFormChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    validateProperty(event.currentTarget.value, 'decimal3') &&
      setGeneralObject({
        ...generalObject,
        [event.currentTarget.name]: event.currentTarget.value,
      });
  };

  const onChange = () => {
    setGeneralObject({
      ...generalObject,
      ['COA']: !generalObject['COA'],
    });
  };
  return (
    <div>
      <div className="tabsDetail-container">
        <ul className="tabsListing">
          <li>
            <label htmlFor="solubility">Solubility</label>
            <span>
              <input
                name="solubility"
                type="number"
                value={
                  generalObject.solubility == -1
                    ? ''
                    : +generalObject.solubility
                }
                onChange={handleFormChange}
              ></input>
            </span>
          </li>
          <li>
            <label htmlFor="grixValue">Grix Value</label>
            <span>
              <input
                name="grixValue"
                type="number"
                value={
                  generalObject.grixValue == -1 ? '' : generalObject.grixValue
                }
                onChange={handleFormChange}
              ></input>
            </span>
          </li>
          <li>
            <label htmlFor="color">Color</label>
            <span>
              <input
                name="color"
                type="number"
                value={generalObject.color == -1 ? '' : generalObject.color}
                onChange={handleFormChange}
              ></input>
            </span>
          </li>
          <li>
            <label htmlFor="titratableAcidity">Titratable Acidity</label>
            <span>
              <input
                name="titratableAcidity"
                type="number"
                value={
                  generalObject.titratableAcidity == -1
                    ? ''
                    : generalObject.titratableAcidity
                }
                onChange={handleFormChange}
              ></input>
            </span>
          </li>
          <li>
            <label htmlFor="waterActivity">Water Activity</label>
            <span>
              <input
                name="waterActivity"
                type="number"
                value={
                  generalObject.waterActivity == -1
                    ? ''
                    : generalObject.waterActivity
                }
                onChange={handleFormChange}
              ></input>
            </span>
          </li>
          <li>
            <label htmlFor="COA">COA</label>
            <div className="checkbox">
              <input
                id="COAcheckbox"
                type="checkbox"
                checked={generalObject.COA}
                onChange={() => onChange()}
              />
              <label htmlFor="COAcheckbox"></label>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default GeneralPhForm;
