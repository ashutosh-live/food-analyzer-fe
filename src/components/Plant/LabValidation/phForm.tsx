const phForm = () => {
    return <div>
        <div className="tabsDetail-container">
            <ul className="tabsListing">
                <li><h5>Observation</h5></li>
                <li></li>
                <li key=''>
                    <label>Conc. of solution (%)</label>
                    <span>
                        <input
                            type="number"
                            key=''
                            name=''
                            value=''
                            onChange={(e) => () => { }}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li key=''>
                    <label>Sample Weight (g)</label>
                    <span>
                        <input
                            type="number"
                            key=''
                            name=''
                            value=''
                            onChange={(e) => () => { }}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li key=''>
                    <label>Volume Make Up (ml)</label>
                    <span>
                        <input
                            type="number"
                            key=''
                            name=''
                            value=''
                            onChange={(e) => () => { }}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li key=''>
                    <label>pH</label>
                    <span>
                        <input
                            type="number"
                            key=''
                            name=''
                            value=''
                            onChange={(e) => () => { }}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li><h5>Equipment Info</h5></li>
                <li></li>
                <li key=''>
                    <label>pH meter</label>
                    <span>
                        <input
                            type="text"
                            key=''
                            name=''
                            value=''
                            onChange={(e) => () => { }}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
            </ul>
        </div>
    </div>
}

export default phForm;