import { useState, useEffect } from "react";
import _ from "underscore";
import { LgcType } from "../types/types";

type LgcInfoProps = {
    lgc: LgcType,
    updateFunc: (lgcObj: LgcType) => void
};

const LgcForm = (props: LgcInfoProps) => {

    const emptyObj: LgcType = {
        weight: -1,
        volumeMakeUp: -1,
        lgc: -1,
        balance: "",
        waterbath: ""
    };

    const [lgcObj, setLgcObj] = useState<LgcType>(emptyObj);

    useEffect(() => {
        if (_.isEqual(lgcObj, emptyObj))
            setLgcObj(props.lgc);
    }, []);

    useEffect(() => {
        if (_.isEqual(lgcObj, emptyObj))
            setLgcObj(props.lgc);
    }, [props]);

    useEffect(() => {
        calculateLGC();
    }, [lgcObj.weight, lgcObj.volumeMakeUp])



    useEffect(() => {
        props.updateFunc(lgcObj);
    }, [lgcObj])

    const handleFormChange = (
        event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        let value: any = parseFloat(event.currentTarget.value);

        if (isNaN(value)) {
            value = event.currentTarget.value
        }

        setLgcObj({
            ...lgcObj,
            [event.currentTarget.name]: value,
        });
    };

    const calculateLGC = () => {
        try {
            if (lgcObj.weight >= 0 && lgcObj.volumeMakeUp >= 0) {
                lgcObj.lgc = 100 * lgcObj.weight / lgcObj.volumeMakeUp;
                setLgcObj(lgcObj);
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
                            value={lgcObj.weight > -1 ? lgcObj.weight : ''}
                            onChange={handleFormChange}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li>
                    <label>Volume make up (ml)</label>
                    <span>
                        <input
                            name="volumeMakeUp"
                            type="number"
                            value={lgcObj.volumeMakeUp > -1 ? lgcObj.volumeMakeUp : ''}
                            onChange={handleFormChange}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li>
                    <label>LGC (%)</label>
                    <span>
                        <input
                            name="lgc"
                            type="number"
                            value={lgcObj.lgc > -1 ? lgcObj.lgc : ''}
                            readOnly={true}
                        ></input>
                    </span>
                </li>
                <li></li>
                <li><h5>Equipment</h5></li>
                <li></li>
                <li>
                    <label>Balance</label>
                    <span>
                        <input
                            name="balance"
                            type="text"
                            value={lgcObj.balance || 'TLGC-IN-EQ-001'}
                            onChange={handleFormChange}
                            onBlur={() => () => { }}
                            readOnly={true}
                        ></input>
                    </span>
                </li>
                <li>
                    <label>Waterbath</label>
                    <span>
                        <input
                            name="waterbath"
                            type="text"
                            value={lgcObj.waterbath || 'TLGC-IN-EQ-010'}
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

export default LgcForm;