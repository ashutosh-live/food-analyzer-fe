import { useState, useEffect } from "react";
import _ from "underscore";
import { FsType } from "../types/types";

type FsInfoProps = {
    fs: FsType,
    updateFunc: (fsObj: FsType) => void
};

const FsForm = (props: FsInfoProps) => {
    const emptyObj: FsType = {
        v0_1: -1,
        v1_1: -1,
        v2_1: -1,
        fs_1: -1,
        v0_2: -1,
        v1_2: -1,
        v2_2: -1,
        fs_2: -1,
        fs: -1,
        balance: "",
        equipment: ""
    }
    const [fsObj, setFsObj] = useState<FsType>(emptyObj);

    useEffect(() => {
        if (_.isEqual(fsObj, emptyObj))
            setFsObj(props.fs);
    }, []);

    useEffect(() => {
        if (_.isEqual(fsObj, emptyObj))
            setFsObj(props.fs);
    }, [props]);

    useEffect(() => {
        calculateFS();
    }, [fsObj.v0_1, fsObj.v1_1, fsObj.v2_1, fsObj.v0_2, fsObj.v1_2, fsObj.v2_2, fsObj.fs_1, fsObj.fs_2]);

    useEffect(() => {
        props.updateFunc(fsObj);
    }, [fsObj]);

    const handleFormChange = (
        event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        let value: any = parseFloat(event.currentTarget.value);

        if (isNaN(value)) {
            value = event.currentTarget.value
        }

        setFsObj({
            ...fsObj,
            [event.currentTarget.name]: value,

        });
    };

    const calculateFS = () => {
        try {
            if (fsObj.v0_1 >= 0 && fsObj.v1_1 >= 0 && fsObj.v2_1 >= 0) {
                fsObj.fs_1 = 100 * (fsObj.v2_1 - fsObj.v1_1) / (fsObj.v0_1 - fsObj.v1_1);
            }
            if (fsObj.v0_2 >= 0 && fsObj.v1_2 >= 0) {
                fsObj.fs_2 = 100 * (fsObj.v2_2 - fsObj.v1_2) / (fsObj.v0_2 - fsObj.v1_2);
            }

            fsObj.fs = (fsObj.fs_1 > -1) ? (fsObj.fs_2 > -1) ? (fsObj.fs_1 + fsObj.fs_2) / 2 : fsObj.fs_1 : -1;
            setFsObj(fsObj);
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
                            name="v2_1"
                            type="number"
                            value={fsObj.v2_1 > -1 ? fsObj.v2_1 : ''}
                            onChange={handleFormChange}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li>
                    <label>Volume after Wipping (ml)</label>
                    <span>
                        <input
                            name="v0_1"
                            type="number"
                            value={fsObj.v0_1 > -1 ? fsObj.v0_1 : ''}
                            onChange={handleFormChange}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li>
                    <label>Volume before Wipping (ml)</label>
                    <span>
                        <input
                            name="v1_1"
                            type="number"
                            value={fsObj.v1_1 > -1 ? fsObj.v1_1 : ''}
                            onChange={handleFormChange}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li>
                    <label>FC(%)</label>
                    <span>
                        <input
                            name="fs_1"

                            type="number"
                            value={fsObj.fs_1 > -1 ? fsObj.fs_1 : ''}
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
                            name="v2_2"
                            type="number"
                            value={fsObj.v2_2 > -1 ? fsObj.v2_2 : ''}
                            onChange={handleFormChange}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li>
                    <label>Volume after Wipping (ml)</label>
                    <span>
                        <input
                            name="v0_2"
                            type="number"
                            value={fsObj.v0_2 > -1 ? fsObj.v0_2 : ''}
                            onChange={handleFormChange}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li>
                    <label>Volume before Wipping (ml)</label>
                    <span>
                        <input
                            name="v1_2"
                            type="number"
                            value={fsObj.v1_2 > -1 ? fsObj.v1_2 : ''}
                            onChange={handleFormChange}
                            onBlur={() => () => { }}
                            readOnly={false}
                        ></input>
                    </span>
                </li>
                <li>
                    <label>FC(%)</label>
                    <span>
                        <input
                            name="fs_2"
                            type="number"
                            value={fsObj.fs_2 > -1 ? fsObj.fs_2 : ''}
                            onBlur={() => () => { }}
                            readOnly={true}
                        ></input>
                    </span>
                </li>
                <li>
                    <label>Average FC(%)</label>
                    <span>
                        <input
                            name="fs"
                            type="number"
                            value={fsObj.fs > -1 ? fsObj.fs : ''}
                            onBlur={() => () => { }}
                            readOnly={true}
                        ></input>
                    </span>
                </li>
                <li></li>
                <li><h5>Equipment Info</h5></li>
                <li></li>
                <li>
                    <label>Balance</label>
                    <span>
                        <input
                            name="balance"
                            type="text"
                            value={fsObj.balance || 'TLGC-IN-EQ-001'}
                            onChange={handleFormChange}
                            onBlur={() => () => { }}
                            readOnly={true}
                        ></input>
                    </span>
                </li>
                <li>
                    <label>Equipment</label>
                    <span>
                        <input
                            name="equipment"
                            type="text"
                            value={fsObj.equipment || 'TLGC-IN-EQ-008'}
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

export default FsForm;