import { useEffect, useState } from "react";
import _ from "underscore";
import { BulkDensityType } from "../../utils/labValidationTypes";

type BulkDensityInfoProps = {
    bd: BulkDensityType,
    updateFunc: (bdObj: BulkDensityType) => void
};

const BulkDensityForm = (props: BulkDensityInfoProps) => {
    const emptyObj: BulkDensityType = {
        weight: -1,
        volume: -1,
        bd: -1,
        balance: ""
    }

    const [bulkDensityObj, setBulkDensityObj] = useState(emptyObj);

    useEffect(() => {
        if (_.isEqual(bulkDensityObj, emptyObj))
            setBulkDensityObj(props.bd);
    }, []);

    useEffect(() => {
        if (_.isEqual(bulkDensityObj, emptyObj))
            setBulkDensityObj(props.bd);
    }, [props]);

    useEffect(() => {
        calculateDensity();
    }, [bulkDensityObj.weight, bulkDensityObj.volume]);

    useEffect(() => {
        props.updateFunc(bulkDensityObj);
    }, [bulkDensityObj]);

    const handleFormChange = (
        event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        let value: any = parseFloat(event.currentTarget.value);

        if (isNaN(value)) {
            value = event.currentTarget.value
        }

        setBulkDensityObj({
            ...bulkDensityObj,
            [event.currentTarget.name]: value,
        });
    };

    const calculateDensity = () => {
        try {
            if (bulkDensityObj.weight >= 0 && bulkDensityObj.volume >= 0) {
                bulkDensityObj.bd = 1000 * bulkDensityObj.weight / bulkDensityObj.volume;
                setBulkDensityObj(bulkDensityObj);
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
                    <label>Sample Weight (g)</label>
                    <span>
                        <input
                            name="weight"
                            type="number"
                            value={bulkDensityObj.weight > -1 ? bulkDensityObj.weight : ''}
                            onChange={handleFormChange}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li>
                    <label>Volume (ml)</label>
                    <span>
                        <input
                            name="volume"
                            type="number"
                            value={bulkDensityObj.volume > -1 ? bulkDensityObj.volume : ''}
                            onChange={handleFormChange}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li>
                    <label>Density (g/l)</label>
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
                <li><h5>Equipment Info</h5></li>
                <li></li>
                <li>
                    <label>Balance</label>
                    <span>
                        <input
                            name="balance"
                            type="text"
                            value={bulkDensityObj.balance || 'TLGC-IN-EQ-001'}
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

export default BulkDensityForm;