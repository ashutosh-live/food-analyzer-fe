import { useState, useEffect } from "react";

const moistureForm = () => {
    const [e0, setE0] = useState<number>(-1);
    const [e1, setE1] = useState<number>(-1);
    const [e2, setE2] = useState<number>(-1);
    const [moisture, setMoisture] = useState<number>(-1);
    const [balance, setBalance] = useState('');
    const [oven, setOven] = useState('');

    useEffect(() => {
        console.log("calculating FS...", e0, e1, e2, moisture);
        calculateFS();
    }, [e0, e1, e2, moisture]);

    const calculateFS = () => {
        try {
            if (e0 >= 0 && e1 >= 0 && e2 >= 0) {
                let _fs = 100 * ((e1 + e0) - e2) / e1;
                setMoisture(_fs);
                console.log(_fs);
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
                            type="number"
                            value={e1 > -1 ? e1 : ''}
                            onChange={(e) => setE1(parseFloat(e.target.value))}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li>
                    <label>Empthy Weight</label>
                    <span>
                        <input
                            type="number"
                            value={e0 > -1 ? e0 : ''}
                            onChange={(e) => setE0(parseFloat(e.target.value))}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li key=''>
                    <label>Final Weight</label>
                    <span>
                        <input
                            type="number"
                            value={e2 > -1 ? e2 : ''}
                            onChange={(e) => setE2(parseFloat(e.target.value))}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li key=''>
                    <label>Moisture (%)</label>
                    <span>
                        <input
                            type="number"
                            value={moisture > -1 ? moisture : ''}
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
                <li key=''>
                    <label>Oven</label>
                    <span>
                        <input
                            type="text"
                            value={oven}
                            onChange={(e) => setOven(e.target.value)}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
            </ul>
        </div>
    </div>
}

export default moistureForm;