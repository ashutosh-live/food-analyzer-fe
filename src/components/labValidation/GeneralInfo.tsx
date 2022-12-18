import { useEffect, useState } from "react";
import { useAppSelector } from "../../hooks";
import { GridCell, LookUp } from "../../utils/types";
import Select from 'react-select';
import { PLANT_MSG } from "../../utils/messages";
import { LabSampleType, UpdateLabSampleType } from "../../utils/labValidationTypes";
import _ from "underscore";

type GeneralInfoProps = {
    labSampleItem: LabSampleType,
    updateFunc: (labSample: LabSampleType) => void
};
const GeneralInfo = (props: GeneralInfoProps) => {

    const { plantPartsLookUp } = useAppSelector((state) => state.plantDetail);
    const [plantFormLookUp, setPlantFormLookUp] = useState([]);
    const [plantSubPartsLookUp, setPlantSubPartsLookUp] = useState(Array<LookUp>);
    const [plantFormError, setPlantFormError] = useState(false);
    const [plantPartError, setPlantPartError] = useState(false);
    const [preparationError, setPreparationError] = useState(false);
    const [supplierError, setSupplierError] = useState(false);
    const [sampleNoError, setSampleNoError] = useState(false);

    const emptyObj: LabSampleType = {
        labSampleId: "",
        sampleNo: "",
        plantPart: -1,
        plantForm: -1,
        plantSubPart: -1,
        preparation: "",
        supplierId: -1,
        plantId: ""
    };
    const [labSampleObj, setLabSampleObj] = useState<LabSampleType>(emptyObj);

    const {
        suppliers
    } = useAppSelector((state) => state.suppliers);

    useEffect(() => {
        if (_.isEqual(labSampleObj, emptyObj))
            setLabSampleObj(props.labSampleItem);
    }, [])

    useEffect(() => {
        if (_.isEqual(labSampleObj, emptyObj))
            setLabSampleObj(props.labSampleItem);
    }, [props])

    useEffect(() => {
        props.updateFunc(labSampleObj);
    }, [labSampleObj])


    const handleSelectChange = (
        selectID: string,
        selectedOption: { value: number; label: string; forms: []; subParts: [] }
    ) => {
        if (selectID === 'plantPart') {
            setPlantPartError(false);
            setPlantFormLookUp(selectedOption.forms);
            setPlantSubPartsLookUp(selectedOption.subParts);
            setLabSampleObj({
                ...labSampleObj,
                [selectID]: selectedOption.value,
                ['plantForm']: '',
                ['plantSubPart']: '',
            });
        } else if (selectID === 'plantSubPart') {
            setLabSampleObj({
                ...labSampleObj,
                [selectID]: selectedOption.value,
            });
        } else if (selectID === 'plantForm') {
            setLabSampleObj({
                ...labSampleObj,
                [selectID]: selectedOption.value,
            });
            setPlantFormError(false);
        } else if (selectID === "supplierId") {
            setLabSampleObj({
                ...labSampleObj,
                [selectID]: selectedOption.value,
            });

            if (selectedOption.value < 1)
                setSupplierError(true);
            else
                setSupplierError(false);
        }
    };

    const handleFormChange = (
        event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {

        (event.currentTarget.name === 'sampleNo' && event.currentTarget.value === '')
            ? setSampleNoError(true)
            : setSampleNoError(false);

        (event.currentTarget.name === 'preparation' && event.currentTarget.value === '')
            ? setPreparationError(true)
            : setPreparationError(false);

        setLabSampleObj({
            ...labSampleObj,
            [event.currentTarget.name]: event.currentTarget.value,
        });
    };

    return <div>
        <div className="tabsDetail-container">
            <ul className="tabsListing">
                <li><h5>General Info</h5></li>
                <li></li>
                <li>
                    <label htmlFor="sampleNo">Sample No *</label>
                    <strong>
                        <input
                            type="text"
                            name="sampleNo"
                            onChange={handleFormChange}
                            value={labSampleObj?.sampleNo || ''}
                        />
                        {sampleNoError && (
                            <p className="error-msz">
                                Enter Sample No
                            </p>
                        )}
                    </strong>
                </li>
                <li>
                    <label htmlFor="plantPart">Plant Part *</label>
                    <strong>
                        <Select
                            name="plantPart"
                            options={plantPartsLookUp}
                            onChange={(selectedOption) =>
                                handleSelectChange('plantPart', selectedOption)
                            }
                            value={plantPartsLookUp.filter(
                                (obj) => obj.value === labSampleObj?.plantPart
                            )}
                        />
                        {plantPartError && (
                            <p className="error-msz">{PLANT_MSG.SELECT_PART}</p>
                        )}
                    </strong>
                </li>

                <li>
                    <label htmlFor="plantSubPart">Plant Sub Part</label>
                    <strong>
                        <Select
                            name="plantSubPart"
                            options={plantSubPartsLookUp}
                            onChange={(selectedOption) =>
                                handleSelectChange('plantSubPart', selectedOption)
                            }
                            value={plantSubPartsLookUp.filter(
                                (obj) =>
                                    obj.value === labSampleObj?.plantSubPart
                            )}
                        />
                    </strong>
                </li>

                <li>
                    <label htmlFor="plantForm">Plant Form *</label>
                    <strong>
                        <Select
                            name="plantForm"
                            options={plantFormLookUp}
                            onChange={(selectedOption) =>
                                handleSelectChange('plantForm', selectedOption)
                            }
                            value={
                                plantFormLookUp &&
                                plantFormLookUp.filter(
                                    (obj) =>
                                        obj?.value === labSampleObj?.plantForm
                                )
                            }
                        />
                        {plantFormError && (
                            <p className="error-msz">{PLANT_MSG.SELECT_FORM}</p>
                        )}
                    </strong>
                </li>

                <li>
                    <label htmlFor="supplierId">Supplier *</label>
                    <strong>
                        <Select
                            name="supplierId"
                            options={suppliers}
                            onChange={(selectedOption) =>
                                handleSelectChange('supplierId', selectedOption)
                            }
                            value={suppliers.filter((obj) => obj.value === labSampleObj?.supplierId)}
                        />
                        {supplierError && (
                            <p className="error-msz">Select a supplier</p>
                        )}
                    </strong>
                </li>
                <li className="fullCol topAlign">
                    <label htmlFor="preparation">Preparation *</label>
                    <strong>
                        <textarea
                            name="preparation"
                            onChange={handleFormChange}
                            value={labSampleObj?.preparation || ''}
                        ></textarea>
                        {preparationError && (
                            <p className="error-msz">
                                {PLANT_MSG.ENTER_PREPARATION}
                            </p>
                        )}
                    </strong>
                </li>
                <li></li>
            </ul>
        </div>
    </div>
}

export default GeneralInfo;