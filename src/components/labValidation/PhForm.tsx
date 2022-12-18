import { useEffect, useState } from "react";
import _ from "underscore";
import { PhType } from "../types/types";

type PhInfoProps = {
    ph: PhType,
    updateFunc: (labSample: PhType) => void
};
const PhForm = (props: PhInfoProps) => {

    let emptyObj: PhType = { concentration: -1, phMeter: '', pH: -1, sampleWeight: -1, volumeMakeUp: -1 }
    const [phObject, setPhObject] = useState<PhType>(emptyObj);

    useEffect(() => {
        if (_.isEqual(phObject, emptyObj))
            setPhObject(props.ph);
    }, []);

    useEffect(() => {
        if (_.isEqual(phObject, emptyObj))
            setPhObject(props.ph);
    }, [props]);

    useEffect(() => {
        props.updateFunc(phObject);
    }, [phObject])

    const handleFormChange = (
        event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setPhObject({
            ...phObject,
            [event.currentTarget.name]: event.currentTarget.value,

        });
    };
    //console.log('phObject', phObject);

    return <div>
        <div className="tabsDetail-container">
            <ul className="tabsListing">
                <li><h5>Observation</h5></li>
                <li></li>
                <li>
                    <label>Conc. of solution (%)</label>
                    <span>
                        <input
                            name='concentration'
                            type="number"
                            value={(phObject.concentration < 0) ? '' : phObject.concentration}
                            onChange={handleFormChange}
                            onBlur={() => () => { }}
                            readOnly={false}
                            max={100}
                        ></input>
                    </span>
                </li>
                <li>
                    <label>Sample Weight (g)</label>
                    <span>
                        <input
                            name='sampleWeight'
                            type="number"
                            value={(phObject.sampleWeight < 0) ? '' : phObject.sampleWeight}
                            onChange={handleFormChange}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li>
                    <label>Volume Make Up (ml)</label>
                    <span>
                        <input
                            name='volumeMakeUp'
                            type="number"
                            value={(phObject.volumeMakeUp < 0) ? '' : phObject.volumeMakeUp}
                            onChange={handleFormChange}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li>
                    <label>pH</label>
                    <span>
                        <input
                            name='pH'
                            type="number"
                            value={(phObject.pH < 0) ? '' : phObject.pH}
                            onChange={handleFormChange}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li><h5>Equipment Info</h5></li>
                <li></li>
                <li>
                    <label>pH meter</label>
                    <span>
                        <input
                            name='phMeter'
                            type="text"
                            value={phObject.phMeter||"TLGC-IN-EQ-005"}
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

export default PhForm;