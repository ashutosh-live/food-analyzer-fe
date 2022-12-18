import { useState, useEffect } from "react";
import { MoistureType } from "../types/types";

type MoistureInfoProps = {
    moisture: MoistureType,
    updateFunc: (moistureObj: MoistureType) => void
};

const MoistureForm = (props: MoistureInfoProps) => {
    const emptyObj: MoistureType = {
        e0: -1,
        e1: -1,
        e2: -1,
        moisture: -1,
        balance: "",
        Oven: ""
    };

    const [moistureObj, setMoistureObj] = useState(emptyObj);

    useEffect(() => {
        calculateMoisture();
    }, [moistureObj.e0, moistureObj.e1, moistureObj.e2, moistureObj.moisture]);

    useEffect(() => {
        props.updateFunc(moistureObj);
    }, [moistureObj]);

    const handleFormChange = (
        event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        let value: any = parseFloat(event.currentTarget.value);

        if (isNaN(value)) {
            value = event.currentTarget.value
        }

        setMoistureObj({
            ...moistureObj,
            [event.currentTarget.name]: value,
        });
    };

    const calculateMoisture = () => {
        try {
            if (moistureObj.e0 >= 0 && moistureObj.e1 >= 0 && moistureObj.e2 >= 0) {
                moistureObj.moisture = 100 * ((moistureObj.e1 + moistureObj.e0) - moistureObj.e2) / moistureObj.e1;
                setMoistureObj(moistureObj);
            }
        } catch (error) {

        }
    }

    return <div>
        <div className="tabsDetail-container">
            <ul className="tabsListing">
                <li><h5>Observation</h5></li>
                <li></li>
                <li>
                    <label>Sample Weight</label>
                    <span>
                        <input
                            name='e1'
                            type="number"
                            value={moistureObj.e1 > -1 ? moistureObj.e1 : ''}
                            onChange={handleFormChange}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li>
                    <label>Empthy Weight</label>
                    <span>
                        <input
                            name='e0'
                            key='moisture_eo'
                            type="number"
                            value={moistureObj.e0 > -1 ? moistureObj.e0 : ''}
                            onChange={handleFormChange}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li>
                    <label>Final Weight</label>
                    <span>
                        <input
                            name='e2'
                            key='moisture_e2'
                            type="number"
                            value={moistureObj.e2 > -1 ? moistureObj.e2 : ''}
                            onChange={handleFormChange}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li>
                    <label>Moisture (%)</label>
                    <span>
                        <input
                            name='moisture'
                            key='moisture_value'
                            type="number"
                            value={moistureObj.moisture > -1 ? moistureObj.moisture : ''}
                            readOnly={true}
                        ></input>
                    </span>
                </li>
                <li><h5>Equipment Info</h5></li>
                <li></li>
                <li>
                    <label>Balance</label>
                    <span>
                        <input
                            name='balance'
                            type="text"
                            value={moistureObj.balance || 'TLGC-IN-EQ-001'}
                            onChange={handleFormChange}
                            onBlur={() => () => { }}
                            readOnly={true}
                        ></input>
                    </span>
                </li>
                <li>
                    <label>Oven</label>
                    <span>
                        <input
                            name='Oven'
                            type="text"
                            value={moistureObj.Oven || 'TLGC-IN-EQ-011'}
                            onChange={handleFormChange}
                            onBlur={() => () => { }}
                            readOnly={true}
                        ></input>
                    </span>
                </li>
            </ul>
        </div>
    </div>
}

export default MoistureForm;