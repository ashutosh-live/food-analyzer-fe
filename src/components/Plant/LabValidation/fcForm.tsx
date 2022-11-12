import { useState, useEffect } from "react";

const fcForm = () => {
    const [v0, setV0] = useState<number>(-1);
    const [v1, setV1] = useState<number>(-1);
    const [fc, setFC] = useState<number>(-1);
    const [v0_2, setV0_2] = useState<number>(-1);
    const [v1_2, setV1_2] = useState<number>(-1);
    const [fc_2, setFC_2] = useState<number>(-1);
    const [average_fc, setAverage_FC] = useState<number>(-1);
    const [balance, setBalance] = useState('');
    const [equipment, setEquipment] = useState('');

    useEffect(() => {
        console.log("calculating FC...", v0, v1, v0_2, v1_2, fc, fc_2);
        calculateFC();
    }, [v0, v1, v0_2, v1_2, fc, fc_2])

    const calculateFC = () => {
        try {
            if (v0 >= 0 && v1 >= 0) {
                let _fc = 100 * (v0 - v1) / v1;
                setFC(_fc);
                console.log(_fc);
            }
            if (v0_2 >= 0 && v1_2 >= 0) {
                let _fc = 100 * (v0_2 - v1_2) / v1_2;
                setFC_2(_fc);
                console.log(_fc);
            }

            let fc_avg = (fc > -1) ? (fc_2 > -1) ? (fc + fc_2) / 2 : fc : -1;
            setAverage_FC(fc_avg);
        } catch (error) {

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
                            type="number"
                            value={v0 > -1 ? v0 : ''}
                            onChange={(e) => setV0(parseFloat(e.target.value))}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li key=''>
                    <label>Volume before Wipping (ml)</label>
                    <span>
                        <input
                            type="number"
                            value={v1 > -1 ? v1 : ''}
                            onChange={(e) => setV1(parseFloat(e.target.value))}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li key=''>
                    <label>FC(%)</label>
                    <span>
                        <input
                            type="number"
                            value={fc > -1 ? fc : ''}
                            readOnly={true}
                        ></input>
                    </span>
                </li>
                <li></li>
                <li><h5>Observation #2</h5></li>
                <li></li>
                <li key=''>
                    <label>Volume after Wipping (ml)</label>
                    <span>
                        <input
                            type="number"
                            value={v0_2 > -1 ? v0_2 : ''}
                            onChange={(e) => setV0_2(parseFloat(e.target.value))}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li key=''>
                    <label>Volume before Wipping (ml)</label>
                    <span>
                        <input
                            type="number"
                            value={v1_2 > -1 ? v1_2 : ''}
                            onChange={(e) => setV1_2(parseFloat(e.target.value))}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li key=''>
                    <label>FC(%)</label>
                    <span>
                        <input
                            type="number"
                            value={fc_2 > -1 ? fc_2 : ''}
                            onBlur={() => () => { }}
                            readOnly={true}
                        ></input>
                    </span>
                </li>
                <li></li>
                <li key=''>
                    <label>Average FC(%)</label>
                    <span>
                        <input
                            type="number"
                            value={average_fc > -1 ? average_fc : ''}
                            onBlur={() => () => { }}
                            readOnly={true}
                        ></input>
                    </span>
                </li>
                <li></li>
                <li><h5>Equipment Info</h5></li>
                <li></li>
                <li key=''>
                    <label>Balance</label>
                    <span>
                        <input
                            type="text"
                            value={balance}
                            onChange={(e) => setBalance(e.target.value)}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li key=''>
                    <label>Equipment</label>
                    <span>
                        <input
                            type="text"
                            value={equipment}
                            onChange={(e) => setEquipment(e.target.value)}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
            </ul>
        </div>
    </div>
}

export default fcForm;