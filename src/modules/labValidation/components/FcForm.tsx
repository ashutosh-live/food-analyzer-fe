import { useState, useEffect } from "react";
import _ from "underscore";
import { FcType } from "../types/types";

type FcInfoProps = {
    fc: FcType,
    updateFunc: (fcObj: FcType) => void
};

const FcForm = (props: FcInfoProps) => {
    const emptyObj: FcType = {
        v0_1: -1,
        v1_1: -1,
        fc_1: -1,
        v0_2: -1,
        v1_2: -1,
        fc_2: -1,
        fc: -1,
        balance: "",
        equipment: ""
    }
    const [fcObj, setFcObj] = useState<FcType>(emptyObj);

    useEffect(() => {
        if (_.isEqual(fcObj, emptyObj))
            setFcObj(props.fc);
    }, []);

    useEffect(() => {
        if (_.isEqual(fcObj, emptyObj))
            setFcObj(props.fc);
    }, [props]);

    useEffect(() => {
        calculateFC();
    }, [fcObj.v0_1, fcObj.v1_1, fcObj.v0_2, fcObj.v1_2, fcObj.fc])

    useEffect(() => {
        props.updateFunc(fcObj);
    }, [fcObj]);
    
    const handleFormChange = (
        event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        let value: any = parseFloat(event.currentTarget.value);

        if (isNaN(value)) {
            value = event.currentTarget.value
        }

        setFcObj({
            ...fcObj,
            [event.currentTarget.name]: value,

        });
    };

    const calculateFC = () => {

        try {
            if (fcObj.v0_1 >= 0 && fcObj.v1_1 >= 0) {
                fcObj.fc_1 = (100 * (fcObj.v0_1 - fcObj.v1_1)) / fcObj.v1_1;
            }
            if (fcObj.v0_2 >= 0 && fcObj.v1_2 >= 0) {
                fcObj.fc_2 = (100 * (fcObj.v0_2 - fcObj.v1_2)) / fcObj.v1_2;
            }

            fcObj.fc = (fcObj.fc_1 > -1) ? (fcObj.fc_2 > -1) ? (fcObj.fc_1 + fcObj.fc_2) / 2 : fcObj.fc_1 : -1;

            setFcObj({ ...fcObj });
        } catch (error) {
            console.log(error);

        }
    }

    return <div>
        <div className="tabsDetail-container">
            <ul className="tabsListing">
                <li><h5>Observation #1</h5></li>
                <li></li>
                <li>
                    <label>Volume after Wipping (ml)</label>
                    <span>
                        <input
                            name='v0_1'
                            type="number"
                            value={fcObj.v0_1 > -1 ? fcObj.v0_1 : ''}
                            onChange={handleFormChange}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li>
                    <label>Volume before Wipping (ml)</label>
                    <span>
                        <input
                            name='v1_1'
                            type="number"
                            value={fcObj.v1_1 > -1 ? fcObj.v1_1 : ''}
                            onChange={handleFormChange}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li>
                    <label>FC(%)</label>
                    <span>
                        <input
                            name='fc_1'
                            type="number"
                            value={fcObj.fc_1 > -1 ? fcObj.fc_1 : ''}
                            readOnly={true}
                        ></input>
                    </span>
                </li>
                <li></li>
                <li><h5>Observation #2</h5></li>
                <li></li>
                <li>
                    <label>Volume after Wipping (ml)</label>
                    <span>
                        <input
                            name='v0_2'
                            type="number"
                            value={fcObj.v0_2 > -1 ? fcObj.v0_2 : ''}
                            onChange={handleFormChange}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li>
                    <label>Volume before Wipping (ml)</label>
                    <span>
                        <input
                            name='v1_2'
                            type="number"
                            value={fcObj.v1_2 > -1 ? fcObj.v1_2 : ''}
                            onChange={handleFormChange}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li>
                    <label>FC(%)</label>
                    <span>
                        <input
                            name='fc_2'
                            type="number"
                            value={fcObj.fc_2 > -1 ? fcObj.fc_2 : ''}
                            onBlur={() => () => { }}
                            readOnly={true}
                        ></input>
                    </span>
                </li>
                <li></li>
                <li>
                    <label>Average FC(%)</label>
                    <span>
                        <input
                            name='fc'
                            type="number"
                            value={fcObj.fc > -1 ? fcObj.fc : ''}
                            onBlur={() => () => { }}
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
                            name='balance'
                            type="text"
                            value={fcObj.balance || 'TLGC-IN-EQ-001'}
                            onChange={handleFormChange}
                            onBlur={() => () => { }}
                            readOnly={true}
                        ></input>
                    </span>
                </li>
                <li>
                    <label>Equipment</label>
                    <span>
                        <input
                            name='equipment'
                            type="text"
                            value={fcObj.equipment || 'TLGC-IN-EQ-008'}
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

export default FcForm;