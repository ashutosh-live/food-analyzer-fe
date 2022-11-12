import { useEffect, useState } from "react";

const densityForm = () => {
    const [w, setW] = useState<number>(-1);
    const [v, setV] = useState<number>(-1);
    const [density, setDensity] = useState<number>(-1);
    const [balance, setBalance] = useState('');

    useEffect(() => {
        console.log("calculating dsg...");
        calculateDensity();
    }, [w, v])

    const calculateDensity = () => {
        try {
            if (w >= 0 && v >= 0) {
                let _density = 1000 * w / v;
                setDensity(_density);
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
                    <label>Volume (ml)</label>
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
                    <label>Density (g/l)</label>
                    <span>
                        <input
                            type="number"
                            value={density > -1 ? density : ''}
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

            </ul>
        </div>
    </div>
}

export default densityForm;