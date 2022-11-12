import { useState, useEffect } from "react";

const lgcForm = () => {
    const [w, setW] = useState<number>(-1);
    const [v, setV] = useState<number>(-1);
    const [lgc, setLGC] = useState<number>(-1);
    const [balance, setBalance] = useState('');
    const [waterbath, setWaterbath] = useState('');

    useEffect(() => {
        console.log("calculating lgc...");
        calculateLGC();
    }, [w, v])

    const calculateLGC = () => {
        try {
            if (w >= 0 && v >= 0) {
                let _density = 100 * w / v;
                setLGC(_density);
                console.log(_density);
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
                            type="number"
                            value={w > -1 ? w : ''}
                            onChange={(e) => setW(parseFloat(e.target.value))}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li key=''>
                    <label>Volume make up (ml)</label>
                    <span>
                        <input
                            type="number"
                            value={v > -1 ? v : ''}
                            onChange={(e) => setV(parseFloat(e.target.value))}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li key=''>
                    <label>LGC (%)</label>
                    <span>
                        <input
                            type="number"
                            value={lgc > -1 ? lgc : ''}
                            readOnly={true}
                        ></input>
                    </span>
                </li>
                <li></li>
                <li><h5>Equipment</h5></li>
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
                    <label>Waterbath</label>
                    <span>
                        <input
                            type="text"
                            value={waterbath}
                            onChange={(e) => setWaterbath(e.target.value)}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
            </ul>
        </div>
    </div>
}

export default lgcForm;