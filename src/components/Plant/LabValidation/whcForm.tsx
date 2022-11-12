import { useEffect, useState } from "react";

const whcForm = () => {
    const [w0, setW0] = useState<number>(-1);
    const [w1, setW1] = useState<number>(-1);
    const [w2, setW2] = useState<number>(-1);
    const [whc, setWHC] = useState<number>(-1);
    const [w0_2, setW0_2] = useState<number>(-1);
    const [w1_2, setW1_2] = useState<number>(-1);
    const [w2_2, setW2_2] = useState<number>(-1);
    const [whc_2, setWHC_2] = useState<number>(-1);
    const [average_whc, setAverage_WHC] = useState<number>(-1);
    const [balance, setBalance] = useState('');
    const [centrifuge, setCentrifuge] = useState('');

    useEffect(() => {
        console.log("calculating whc...");
        calculateWHC();
    }, [w0, w0_2, w1, w1_2, w2, w2_2, whc, whc_2])

    const calculateWHC = () => {
        try {
            if (w0 >= 0 && w1 >= 0 && w2 >= 0) {
                let w0_w1 = w0 + w1;
                let w2_w0_w1 = w2 - w0_w1;
                let _ohc = 100 * w2_w0_w1 / w0;
                setWHC(_ohc);
                console.log(_ohc);
            }
            if (w0_2 >= 0 && w1_2 >= 0 && w2_2 >= 0) {
                let w0_w1_2 = w0_2 + w1_2;
                let w2_w0_w1_2 = w2_2 - w0_w1_2;
                let _ohc = 100 * w2_w0_w1_2 / w0_2;
                setWHC_2(_ohc);
                console.log(_ohc);
            }

            let ohc_avg = (whc > -1) ? (whc_2 > -1) ? (whc + whc_2) / 2 : whc : -1;
            setAverage_WHC(ohc_avg);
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
                    <label>OHC %</label>
                    <span>
                        <input
                            type="number"
                            value={whc > -1 ? whc : ''}
                            readOnly={true}
                        ></input>
                    </span>
                </li>
                <li><h5>Observation #2</h5></li>
                <li></li>
                <li key=''>
                    <label>Sample Weight (W0)</label>
                    <span>
                        <input
                            type="number"
                            value={w0_2 > -1 ? w0_2 : ''}
                            onChange={(e) => setW0_2(parseFloat(e.target.value))}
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
                            value={w1_2 > -1 ? w1_2 : ''}
                            onChange={(e) => setW1_2(parseFloat(e.target.value))}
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
                            value={w2_2 > -1 ? w2_2 : ''}
                            onChange={(e) => setW2_2(parseFloat(e.target.value))}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li key=''>
                    <label>OHC %</label>
                    <span>
                        <input
                            type="number"
                            value={whc_2 > -1 ? whc_2 : ''}
                            onBlur={() => () => { }}
                            readOnly={true}
                        ></input>
                    </span>
                </li>
                <li key=''>
                    <label>Average OHC %</label>
                    <span>
                        <input
                            type="number"
                            value={average_whc > -1 ? average_whc : ''}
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
                    <label>Centrifuge</label>
                    <span>
                        <input
                            type="text"
                            value={centrifuge}
                            onChange={(e) => setCentrifuge(e.target.value)}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
            </ul>
        </div>
    </div>
}

export default whcForm;