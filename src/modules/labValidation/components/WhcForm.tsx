import { useEffect, useState } from "react";
import _ from "underscore";
import { WhcType } from "../types/types";

type WhcInfoProps = {
    whc: WhcType,
    updateFunc: (whcObj: WhcType) => void
};

const WhcForm = (props: WhcInfoProps) => {

    const emptyObj: WhcType = {
        w0_1: -1,
        w1_1: -1,
        w2_1: -1,
        whc_1: -1,
        w0_2: -1,
        w1_2: -1,
        w2_2: -1,
        whc_2: -1,
        whc: -1,
        balance: "",
        centrifuge: ""
    }

    const [whcObj, setWhcObj] = useState(emptyObj);

    useEffect(() => {
        if (_.isEqual(whcObj, emptyObj))
            setWhcObj(props.whc);
    }, []);

    useEffect(() => {
        if (_.isEqual(whcObj, emptyObj))
            setWhcObj(props.whc);
    }, [props]);

    useEffect(() => {
        calculateWHC();
    }, [whcObj.w0_1, whcObj.w0_2, whcObj.w1_1, whcObj.w1_2, whcObj.w2_1, whcObj.w2_2, whcObj.whc_1, whcObj.whc_2])

    useEffect(() => {
        props.updateFunc(whcObj);
    }, [whcObj]);

    const handleFormChange = (
        event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        let value: any = parseFloat(event.currentTarget.value);

        if (isNaN(value)) {
            value = event.currentTarget.value
        }

        setWhcObj({
            ...whcObj,
            [event.currentTarget.name]: value,
        });
    };

    const calculateWHC = () => {
        try {
            if (whcObj.w0_1 >= 0 && whcObj.w1_1 >= 0 && whcObj.w2_1 >= 0) {
                let w0_w1 = whcObj.w0_1 + whcObj.w1_1;
                let w2_w0_w1 = whcObj.w2_1 - w0_w1;
                whcObj.whc_1 = 100 * w2_w0_w1 / whcObj.w0_1;
            }
            if (whcObj.w0_2 >= 0 && whcObj.w1_2 >= 0 && whcObj.w2_2 >= 0) {
                let w0_w1_2 = whcObj.w0_2 + whcObj.w1_2;
                let w2_w0_w1_2 = whcObj.w2_2 - w0_w1_2;
                whcObj.whc_2 = 100 * w2_w0_w1_2 / whcObj.w0_2;
            }

            whcObj.whc = (whcObj.whc_1 > -1) ? (whcObj.whc_2 > -1) ? (whcObj.whc_1 + whcObj.whc_2) / 2 : whcObj.whc_1 : -1;
            setWhcObj(whcObj);
        } catch (error) {

        }
    }

    return <div>
        <div className="tabsDetail-container">
            <ul className="tabsListing">
                <li><h5>Observation #1</h5></li>
                <li></li>
                <li>
                    <label>Sample Weight (W0)</label>
                    <span>
                        <input
                            name="w0_1"
                            type="number"
                            value={whcObj.w0_1 > -1 ? whcObj.w0_1 : ''}
                            onChange={handleFormChange}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li>
                    <label>Weight 1 (W1)</label>
                    <span>
                        <input
                            name="w1_1"
                            type="number"
                            value={whcObj.w1_1 > -1 ? whcObj.w1_1 : ''}
                            onChange={handleFormChange}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li>
                    <label>Weight 2 (W2)</label>
                    <span>
                        <input
                            name="w2_1"
                            type="number"
                            value={whcObj.w2_1 > -1 ? whcObj.w2_1 : ''}
                            onChange={handleFormChange}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li>
                    <label>WHC %</label>
                    <span>
                        <input
                            name="whc_1"
                            type="number"
                            value={whcObj.whc_1 > -1 ? whcObj.whc_1 : ''}
                            readOnly={true}
                        ></input>
                    </span>
                </li>
                <li><h5>Observation #2</h5></li>
                <li></li>
                <li>
                    <label>Sample Weight (W0)</label>
                    <span>
                        <input
                            name="w0_2"
                            type="number"
                            value={whcObj.w0_2 > -1 ? whcObj.w0_2 : ''}
                            onChange={handleFormChange}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li>
                    <label>Weight 1 (W1)</label>
                    <span>
                        <input
                            name="w1_2"
                            type="number"
                            value={whcObj.w1_2 > -1 ? whcObj.w1_2 : ''}
                            onChange={handleFormChange}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li>
                    <label>Weight 2 (W2)</label>
                    <span>
                        <input
                            name="w2_2"
                            type="number"
                            value={whcObj.w2_2 > -1 ? whcObj.w2_2 : ''}
                            onChange={handleFormChange}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li>
                    <label>WHC %</label>
                    <span>
                        <input
                            name="whc_2"
                            type="number"
                            value={whcObj.whc_2 > -1 ? whcObj.whc_2 : ''}
                            onBlur={() => () => { }}
                            readOnly={true}
                        ></input>
                    </span>
                </li>
                <li>
                    <label>Average WHC %</label>
                    <span>
                        <input
                            name="whc"
                            type="number"
                            value={whcObj.whc > -1 ? whcObj.whc : ''}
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
                            name="balance"
                            type="text"
                            value={whcObj.balance || 'TLGC-IN-EQ-001'}
                            onChange={handleFormChange}
                            onBlur={() => () => { }}
                            readOnly={true}
                        ></input>
                    </span>
                </li>
                <li>
                    <label>Centrifuge</label>
                    <span>
                        <input
                            name="centrifuge"
                            type="text"
                            value={whcObj.centrifuge || "TLGC-IN-EQ-002"}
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

export default WhcForm;