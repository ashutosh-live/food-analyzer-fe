import { useEffect, useState } from "react";

const dsgForm = () => {
    const [w0, setW0] = useState<number>(-1);
    const [w1, setW1] = useState<number>(-1);
    const [w2, setW2] = useState<number>(-1);
    const [dsg, setDSG] = useState<number>(-1);
    const [balance, setBalance] = useState('');

    useEffect(() => {
        console.log("calculating dsg...");
        calculateDSG();
    }, [w0, w1, w2])

    const calculateDSG = () => {
        try {
            if (w0 >= 0 && w1 >= 0 && w2 >= 0) {
                let w2_w0 = w2 - w0;
                let w1_w0 = w1 - w0;
                let _dsg = w2_w0 / w1_w0;
                setDSG(_dsg);
                console.log(_dsg);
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
                    <label>Sample Weight (W0)</label>
                    <span>
                        <input
                            type="number"
                            value={w0 > -1 ? w0 : ''}
                            onChange={(e) => setW0(parseFloat(e.target.value))}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li key=''>
                    <label>Weight 1 (W1)</label>
                    <span>
                        <input
                            type="number"
                            value={w1 > -1 ? w1 : ''}
                            onChange={(e) => setW1(parseFloat(e.target.value))}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li key=''>
                    <label>Weight 2 (W2)</label>
                    <span>
                        <input
                            type="number"
                            value={w2 > -1 ? w2 : ''}
                            onChange={(e) => setW2(parseFloat(e.target.value))}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li key=''>
                    <label>Specific Gravity %</label>
                    <span>
                        <input
                            type="number"
                            value={dsg > -1 ? dsg : ''}
                            readOnly={true}
                        ></input>
                    </span>
                </li>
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

            </ul>
        </div>
    </div>
}

export default dsgForm;