import { useState, useEffect } from "react";

const fsForm = () => {
    const [v0, setV0] = useState<number>(-1);
    const [v1, setV1] = useState<number>(-1);
    const [v2, setV2] = useState<number>(-1);
    const [fs, setFS] = useState<number>(-1);
    const [v0_2, setV0_2] = useState<number>(-1);
    const [v1_2, setV1_2] = useState<number>(-1);
    const [v2_2, setV2_2] = useState<number>(-1);
    const [fs_2, setFS_2] = useState<number>(-1);
    const [average_fs, setAverage_FS] = useState<number>(-1);
    const [balance, setBalance] = useState('');
    const [equipment, setEquipment] = useState('');

    useEffect(() => {
        console.log("calculating Fd...", v0, v1, v2, v0_2, v1_2, v2_2, fs, fs_2);
        calculateFS();
    }, [v0, v1, v2, v0_2, v1_2, v2_2, fs, fs_2]);

    const calculateFS = () => {
        try {
            if (v0 >= 0 && v1 >= 0 && v2 >= 0) {
                let _fs = 100 * (v2 - v1) / (v0 - v1);
                setFS(_fs);
                console.log(_fs);
            }
            if (v0_2 >= 0 && v1_2 >= 0) {
                let _fs = 100 * (v2_2 - v1_2) / (v0_2 - v1_2);
                setFS_2(_fs);
                console.log(_fs);
            }

            let fc_avg = (fs > -1) ? (fs_2 > -1) ? (fs + fs_2) / 2 : fs : -1;
            setAverage_FS(fc_avg);
        } catch (error) {

        }
    }

    return <div>
        <div className="tabsDetail-container">
            <ul className="tabsListing">
                <li><h5>Observation #1</h5></li>
                <li></li>
                <li>
                    <label>Volume after standing (ml)</label>
                    <span>
                        <input
                            type="number"
                            value={v2 > -1 ? v2 : ''}
                            onChange={(e) => setV2(parseFloat(e.target.value))}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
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
                            value={fs > -1 ? fs : ''}
                            readOnly={true}
                        ></input>
                    </span>
                </li>
                <li><h5>Observation #2</h5></li>
                <li></li>
                <li>
                    <label>Volume after standing (ml)</label>
                    <span>
                        <input
                            type="number"
                            value={v2_2 > -1 ? v2_2 : ''}
                            onChange={(e) => setV2_2(parseFloat(e.target.value))}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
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
                            value={fs_2 > -1 ? fs_2 : ''}
                            onBlur={() => () => { }}
                            readOnly={true}
                        ></input>
                    </span>
                </li>
                <li key=''>
                    <label>Average FC(%)</label>
                    <span>
                        <input
                            type="number"
                            value={average_fs > -1 ? average_fs : ''}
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

export default fsForm;