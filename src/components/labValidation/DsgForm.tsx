import { useEffect, useState } from 'react';
import _ from 'underscore';
import { DsgType } from '../../utils/types';

type DsgInfoProps = {
  dsg: DsgType;
  updateFunc: (dsgObj: DsgType) => void;
};

const DsgForm = (props: DsgInfoProps) => {
  const emptyObj: DsgType = {
    w0: -1,
    w1: -1,
    w2: -1,
    dsg: -1,
    balance: '',
  };
  const [dsgObj, setDsgObj] = useState<DsgType>(emptyObj);

  useEffect(() => {
    if (_.isEqual(dsgObj, emptyObj)) setDsgObj(props.dsg);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (_.isEqual(dsgObj, emptyObj)) setDsgObj(props.dsg);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props]);

  useEffect(() => {
    calculateDSG();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dsgObj.w0, dsgObj.w1, dsgObj.w2]);

  useEffect(() => {
    props.updateFunc(dsgObj);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dsgObj]);

  const handleFormChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    let value: any = parseFloat(event.currentTarget.value);

    if (isNaN(value)) {
      value = event.currentTarget.value;
    }

    setDsgObj({
      ...dsgObj,
      [event.currentTarget.name]: value,
    });
  };

  const calculateDSG = () => {
    try {
      if (dsgObj.w0 >= 0 && dsgObj.w1 >= 0 && dsgObj.w2 >= 0) {
        const w2_w0 = dsgObj.w2 - dsgObj.w0;
        const w1_w0 = dsgObj.w1 - dsgObj.w0;
        const _dsg = w2_w0 / w1_w0;
        dsgObj.dsg = _dsg;
        setDsgObj(dsgObj);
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
            <label htmlFor="w0">Sample Weight (W0)</label>
            <span>
              <input
                name="w0"
                type="number"
                value={dsgObj.w0 > -1 ? dsgObj.w0 : ''}
                onChange={handleFormChange}
                onBlur={() => () => {}}
                readOnly={false}
              ></input>
            </span>
          </li>
          <li>
            <label htmlFor="w1">Weight 1 (W1)</label>
            <span>
              <input
                name="w1"
                type="number"
                value={dsgObj.w1 > -1 ? dsgObj.w1 : ''}
                onChange={handleFormChange}
                onBlur={() => () => {}}
                readOnly={false}
              ></input>
            </span>
          </li>
          <li>
            <label htmlFor="w2">Weight 2 (W2)</label>
            <span>
              <input
                name="w2"
                type="number"
                value={dsgObj.w2 > -1 ? dsgObj.w2 : ''}
                onChange={handleFormChange}
                onBlur={() => () => {}}
                readOnly={false}
              ></input>
            </span>
          </li>
          <li>
            <label htmlFor="dsg">Specific Gravity %</label>
            <span>
              <input
                name="dsg"
                type="number"
                value={dsgObj.dsg > -1 ? dsgObj.dsg : ''}
                readOnly={true}
              ></input>
            </span>
          </li>
          <li>
            <h5>Equipment Info</h5>
          </li>
          <li></li>
          <li>
            <label htmlFor="balanceP">Balance</label>
            <span>
              <input
                name="balance"
                type="text"
                value={dsgObj.balance || 'TLGC-IN-EQ-001'}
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

export default DsgForm;
