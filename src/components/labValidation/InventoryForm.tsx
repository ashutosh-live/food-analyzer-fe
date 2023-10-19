import { useEffect, useState } from 'react';
import _ from 'underscore';
import { InventoryType } from '../../utils/types';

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

  return <div>I am here</div>;
};

export default InventoryForm;
