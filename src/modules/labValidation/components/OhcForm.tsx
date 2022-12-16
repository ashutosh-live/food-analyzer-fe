import { useEffect, useState } from "react";
import _ from "underscore";
import { OhcType } from "../types/types";

type OhcInfoProps = {
    ohc: OhcType,
    updateFunc: (ohcObj: OhcType) => void
};
const OhcForm = (props: OhcInfoProps) => {
    const emptyObj: OhcType = {
        w0_1: -1,
        w1_1: -1,
        w2_1: -1,
        ohc_1: -1,
        w0_2: -1,
        w1_2: -1,
        w2_2: -1,
        ohc_2: -1,
        ohc: -1,
        balance: "",
        centrifuge: ""
    }
    const [ohcObj, setOhcObj] = useState<OhcType>(emptyObj);

    useEffect(() => {
        if (_.isEqual(ohcObj, emptyObj))
            setOhcObj(props.ohc);
    }, []);

    useEffect(() => {
        if (_.isEqual(ohcObj, emptyObj))
            setOhcObj(props.ohc);
    }, [props]);

    useEffect(() => {
        calculateOHC();
    }, [ohcObj.w0_1, ohcObj.w0_2, ohcObj.w1_1, ohcObj.w1_2, ohcObj.w2_1, ohcObj.w2_2, ohcObj.ohc_1, ohcObj.ohc_2])

    useEffect(() => {
        props.updateFunc(ohcObj);
    }, [ohcObj]);

    const handleFormChange = (
        event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        let value: any = parseFloat(event.currentTarget.value);

        if (isNaN(value)) {
            value = event.currentTarget.value
        }

        setOhcObj({
            ...ohcObj,
            [event.currentTarget.name]: value,

        });
    };

    const calculateOHC = () => {
        try {
            if (ohcObj.w0_1 >= 0 && ohcObj.w1_1 >= 0 && ohcObj.w2_1 >= 0) {
                let w0_w1 = ohcObj.w0_1 + ohcObj.w1_1;
                let w2_w0_w1 = ohcObj.w2_1 - w0_w1;
                ohcObj.ohc_1 = 100 * w2_w0_w1 / ohcObj.w0_1;
            }
            if (ohcObj.w0_2 >= 0 && ohcObj.w1_2 >= 0 && ohcObj.w2_2 >= 0) {
                let w0_w1_2 = ohcObj.w0_2 + ohcObj.w1_2;
                let w2_w0_w1_2 = ohcObj.w2_2 - w0_w1_2;
                ohcObj.ohc_2 = 100 * w2_w0_w1_2 / ohcObj.w0_2;
            }

            ohcObj.ohc = (ohcObj.ohc_1 > -1) ? (ohcObj.ohc_2 > -1) ? (ohcObj.ohc_1 + ohcObj.ohc_2) / 2 : ohcObj.ohc_1 : -1;
            setOhcObj(ohcObj);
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
                            name='w0_1'
                            type="number"
                            value={ohcObj.w0_1 > -1 ? ohcObj.w0_1 : ''}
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
                            name='w1_1'
                            type="number"
                            value={ohcObj.w1_1 > -1 ? ohcObj.w1_1 : ''}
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
                            name='w2_1'
                            type="number"
                            value={ohcObj.w2_1 > -1 ? ohcObj.w2_1 : ''}
                            onChange={handleFormChange}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li>
                    <label>OHC %</label>
                    <span>
                        <input
                            name='ohc_1'
                            type="number"
                            value={ohcObj.ohc_1}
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
                            name='w0_2'
                            type="number"
                            value={ohcObj.w0_2 > -1 ? ohcObj.w0_2 : ''}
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
                            name='w1_2'
                            type="number"
                            value={ohcObj.w1_2 > -1 ? ohcObj.w1_2 : ''}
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
                            name='w2_2'
                            type="number"
                            value={ohcObj.w2_2 > -1 ? ohcObj.w2_2 : ''}
                            onChange={handleFormChange}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li>
                    <label>OHC %</label>
                    <span>
                        <input
                            name='ohc_2'
                            type="number"
                            value={ohcObj.ohc_2}
                            onBlur={() => () => { }}
                            readOnly={true}
                        ></input>
                    </span>
                </li>
                <li>
                    <label>Average OHC %</label>
                    <span>
                        <input
                            name='ohc'
                            type="number"
                            value={ohcObj.ohc}
                            onBlur={() => () => { }}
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
                            name='balance'
                            type="text"
                            value={ohcObj.balance || 'TLGC-IN-EQ-001'}
                            onChange={handleFormChange}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li>
                    <label>Centrifuge</label>
                    <span>
                        <input
                            name='centrifuge'
                            type="text"
                            value={ohcObj.centrifuge || 'TLGC-IN-EQ-002'}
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

export default OhcForm;