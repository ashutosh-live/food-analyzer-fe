import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks';
import Select from 'react-select';

import DataGrid from '../DataGrid';
import ImageLoader from '../ImageLoader';
import {
  GridCell,
  GridRow,
  SERVICE_STATUS,
  LabSampleValidationApiResponseType,
  UpdateLabSampleType,
  ValidationInfoModalDataType,
} from '../../utils/types';
import {
  createLabSample,
  getLabSamplesByPlantId,
  getLatestSampleId,
  updateInventoryDocuments,
  updateLabSample,
} from '../../slices/plantDetail';
import {
  PLANT_FORM_EXCLUDE_IDS,
  PLANT_PART_EXCLUDE_IDS,
  SAMPLES_GRID_SETTINGS,
} from '../../utils/constants';
import ConfirmModal from '../ConfirmModal';
import { PLANT_MSG } from '../../utils/messages';
import Modal from 'react-bootstrap/Modal';
import { Button } from 'react-bootstrap';
import { getSuppliers } from '../../slices/suppliers';
import SamplesLabValidationModalTabs from './SamplesLabValidationModalTabs';
import { hideOverlay, showOverlay } from '../../slices/Overlay';

interface SamplesLabValidationProp {
  plantId: number;
}
const getEditLabSampleFormData = (
  plantFuncRow: Record<string, GridCell> | undefined = {}
) =>
  Object.keys(plantFuncRow).reduce(
    (acc, rowCellKey) => ({
      ...acc,
      [rowCellKey]:
        plantFuncRow[rowCellKey].value || plantFuncRow[rowCellKey].label,
    }),
    {}
  );

const getLabSampleItem = (list: Array<any>, id: number) =>
  list.filter((item) => item.id == id)[0];

const SamplesLabValidation = ({ plantId }: SamplesLabValidationProp) => {
  const dispatch = useAppDispatch();
  const progressStatus = useAppSelector((state) => state.plantDetail.status);
  const extractRef = useRef<HTMLDivElement>(null);
  const {
    labSamples,
    latestSampleId,
    plantPartsLookUp,
    plantFormsLookUp,
    plantSubPartsLookUp,
    geoAreaLookUp,
  } = useAppSelector((state) => state.plantDetail);

  const [labSampleFormData, setLabSampleFormData] = useState(
    getEditLabSampleFormData()
  );
  const [showAddLabSample, setShowAddLabSample] = useState(false);

  const emptyLabSampleValidationApiResponseObj: LabSampleValidationApiResponseType =
    {
      id: -1,
      data: {
        labSampleInfo: {
          sampleNo: '',
          plantPart: -1,
          plantForm: -1,
          plantSubPart: -1,
          preparation: '',
          supplierId: -1,
          plantId: '',
          geographicalArea: -1,
        },
        labValidation: {
          id: -1,
          ph: -1,
          ohc: -1,
          dsg: -1,
          whc: -1,
          bd: -1,
          fc: -1,
          fs: -1,
          lgc: -1,
          moisture: -1,
          es: -1,
          ec: -1,
          totalQuantity: 0,
          analysis_status: -1,
          disposal_status: -1,
          created_at: undefined,
          created_by: undefined,
          updated_at: undefined,
          updated_by: undefined,
          observation_inputs: {
            general: {
              solubility: -1,
              grixValue: -1,
              color: -1,
              titratableAcidity: -1,
              waterActivity: -1,
              COA: false,
            },
            ph: {
              concentration: -1,
              sampleWeight: -1,
              volumeMakeUp: -1,
              pH: -1,
              phMeter: '',
            },
            ohc: {
              w0_1: -1,
              w1_1: -1,
              w2_1: -1,
              ohc_1: -1,
              w0_2: -1,
              w1_2: -1,
              w2_2: -1,
              ohc_2: -1,
              ohc: -1,
              balance: '',
              centrifuge: '',
            },
            fc: {
              v0_1: -1,
              v1_1: -1,
              fc_1: -1,
              v0_2: -1,
              v1_2: -1,
              fc_2: -1,
              fc: -1,
              balance: '',
              equipment: '',
            },
            fs: {
              v0_1: -1,
              v1_1: -1,
              v2_1: -1,
              fs_1: -1,
              v0_2: -1,
              v1_2: -1,
              v2_2: -1,
              fs_2: -1,
              fs: -1,
              balance: '',
              equipment: '',
            },
            lgc: {
              weight: -1,
              volumeMakeUp: -1,
              lgc: -1,
              balance: '',
              waterbath: '',
            },
            dsg: {
              w0: -1,
              w1: -1,
              w2: -1,
              dsg: -1,
              balance: '',
            },
            bd: {
              weight: -1,
              volume: -1,
              bd: -1,
              balance: '',
            },
            moisture: {
              e0: -1,
              e1: -1,
              e2: -1,
              moisture: -1,
              balance: '',
              Oven: '',
            },
            whc: {
              w0_1: -1,
              w1_1: -1,
              w2_1: -1,
              whc_1: -1,
              w0_2: -1,
              w1_2: -1,
              w2_2: -1,
              whc_2: -1,
              whc: -1,
              balance: '',
              centrifuge: '',
            },
            es: {
              totalVolume: -1,
              waterLayerVolume: -1,
              oilLayerVolume: -1,
              emulsionVolume: -1,
              ES: 0,
              balance: '',
              mixer: '',
            },
            ec: {
              totalVolume: -1,
              waterLayerVolume: -1,
              oilLayerVolume: -1,
              emulsionVolume: -1,
              EC: 0,
              balance: '',
              mixer: '',
            },
            inventory: {
              inventoryData: [
                {
                  dataId: 0,
                  price: '',
                  priceUnit: 'INR',
                  quantity: '',
                  quantityUnit: 'ml/litre',
                  orderDate: '',
                },
              ],
              totalQuantity: 0,
            },
            nutritional: {
              calories: -1,
              proteins: -1,
              carbohydrates: -1,
              fiber: -1,
              sodium: -1,
              saturatedFats: -1,
              transFats: -1,
              sugar: -1,
              calcium: -1,
              iron: -1,
              potassium: -1,
              vitaminA: -1,
              vitaminC: -1,
              thiamin: -1,
              riboflavin: -1,
              niacin: -1,
              vitaminD: -1,
              vitaminB12: -1,
              totalFat: -1,
              nutritionalSource: -1,
              monounsaturatedFats: -1,
              polyunsaturatedFats: -1,
              cholesterol: -1,
              sugarAlcohols: -1,
              netCarbohydrates: -1,
              addedSugars: -1,
              nutriSourceLink: '',
            },
          },
        },
        ph: undefined,
        ohc: undefined,
        fc: undefined,
        fs: undefined,
        lgc: undefined,
        dsg: undefined,
        bd: undefined,
        moisture: undefined,
        es: undefined,
        ec: undefined,
        whc: undefined,
        totalQuantity: undefined,
        sampleNo: undefined,
        plantPart: undefined,
        plantForm: undefined,
        plantSubPart: undefined,
        preparation: undefined,
        supplier: undefined,
      },
    };
  const [selectedLabSampleData, setSelectedLabSampleData] =
    useState<LabSampleValidationApiResponseType>(
      emptyLabSampleValidationApiResponseObj
    );
  const [plantFormError, setPlantFormError] = useState(false);
  const [plantPartError, setPlantPartError] = useState(false);
  const [preparationError, setPreparationError] = useState(false);
  const [supplierError, setSupplierError] = useState(false);

  const [isExtractButton, setExtractButton] = useState(false);
  const [isShowConfirmModel, setShowConfirmModel] = useState(false);
  const [valueChange, setValueChange] = useState(false);

  const [showSampleModel, setShowSampleModel] = useState(false);
  const emptyValidationObj: ValidationInfoModalDataType = {
    labValidationId: -1,
    labSample: {
      labSampleId: '',
      sampleNo: '',
      plantPart: -1,
      plantForm: -1,
      plantSubPart: -1,
      preparation: '',
      supplierId: -1,
      plantId: '',
      geographicalArea: -1,
      sampleSheet: '',
      sampleSheetPath: '',
    },
    observationInputs: {
      general: {
        solubility: -1,
        grixValue: -1,
        color: -1,
        titratableAcidity: -1,
        waterActivity: -1,
        COA: false,
      },
      ph: {
        concentration: -1,
        sampleWeight: -1,
        volumeMakeUp: -1,
        pH: -1,
        phMeter: '',
      },
      ohc: {
        w0_1: -1,
        w1_1: -1,
        w2_1: -1,
        ohc_1: -1,
        w0_2: -1,
        w1_2: -1,
        w2_2: -1,
        ohc_2: -1,
        ohc: -1,
        balance: '',
        centrifuge: '',
      },
      fc: {
        v0_1: -1,
        v1_1: -1,
        fc_1: -1,
        v0_2: -1,
        v1_2: -1,
        fc_2: -1,
        fc: -1,
        balance: '',
        equipment: '',
      },
      fs: {
        v0_1: -1,
        v1_1: -1,
        v2_1: -1,
        fs_1: -1,
        v0_2: -1,
        v1_2: -1,
        v2_2: -1,
        fs_2: -1,
        fs: -1,
        balance: '',
        equipment: '',
      },
      lgc: {
        weight: -1,
        volumeMakeUp: -1,
        lgc: -1,
        balance: '',
        waterbath: '',
      },
      dsg: {
        w0: -1,
        w1: -1,
        w2: -1,
        dsg: -1,
        balance: '',
      },
      bd: {
        weight: -1,
        volume: -1,
        bd: -1,
        balance: '',
      },
      moisture: {
        e0: -1,
        e1: -1,
        e2: -1,
        moisture: -1,
        balance: '',
        Oven: '',
      },
      whc: {
        w0_1: -1,
        w1_1: -1,
        w2_1: -1,
        whc_1: -1,
        w0_2: -1,
        w1_2: -1,
        w2_2: -1,
        whc_2: -1,
        whc: -1,
        balance: '',
        centrifuge: '',
      },
      es: {
        totalVolume: -1,
        waterLayerVolume: -1,
        oilLayerVolume: -1,
        emulsionVolume: -1,
        ES: 0,
        balance: '',
        mixer: '',
      },
      ec: {
        totalVolume: -1,
        waterLayerVolume: -1,
        oilLayerVolume: -1,
        emulsionVolume: -1,
        EC: 0,
        balance: '',
        mixer: '',
      },
      inventory: {
        inventoryData: [
          {
            dataId: 1,
            price: 0,
            priceUnit: 'INR',
            quantity: 0,
            quantityUnit: 'ml/litre',
            orderDate: 0,
          },
        ],
        totalQuantity: 0,
      },
      nutritional: {
        calories: -1,
        proteins: -1,
        carbohydrates: -1,
        fiber: -1,
        sodium: -1,
        saturatedFats: -1,
        transFats: -1,
        sugar: -1,
        calcium: -1,
        iron: -1,
        potassium: -1,
        vitaminA: -1,
        vitaminC: -1,
        thiamin: -1,
        riboflavin: -1,
        niacin: -1,
        vitaminD: -1,
        vitaminB12: -1,
        totalFat: -1,
        nutritionalSource: -1,
        monounsaturatedFats: -1,
        polyunsaturatedFats: -1,
        cholesterol: -1,
        sugarAlcohols: -1,
        netCarbohydrates: -1,
        addedSugars: -1,        
        nutriSourceLink: '',
      },
    },
  };
  const [validationInfoModalData, setValidationInfoModalData] =
    useState<ValidationInfoModalDataType>(emptyValidationObj);
  const [validationInfoModalDataFinal, setValidationInfoModalDataFinal] =
    useState<ValidationInfoModalDataType>(emptyValidationObj);

  const { suppliers } = useAppSelector((state) => state.suppliers);
  const [inventoryDocuments, setInventoryDocuments] = useState(new FormData());

  useEffect(() => {
    dispatch(getSuppliers());
    dispatch(getLabSamplesByPlantId(plantId));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plantId]);

  useEffect(() => {
    const validationInfoModalDat: ValidationInfoModalDataType =
      emptyValidationObj;
    validationInfoModalDat.labSample = {
      ...selectedLabSampleData?.data?.labSampleInfo,
      labSampleId: selectedLabSampleData?.id,
    };
    validationInfoModalDat.labValidationId =
      selectedLabSampleData?.data?.labValidation?.id;

    validationInfoModalDat.observationInputs.bd = {
      ...selectedLabSampleData?.data?.labValidation?.observation_inputs?.bd,
    };
    validationInfoModalDat.observationInputs.dsg = {
      ...selectedLabSampleData?.data?.labValidation?.observation_inputs?.dsg,
    };
    validationInfoModalDat.observationInputs.fc = {
      ...selectedLabSampleData?.data?.labValidation?.observation_inputs?.fc,
    };
    validationInfoModalDat.observationInputs.fs = {
      ...selectedLabSampleData?.data?.labValidation?.observation_inputs?.fs,
    };
    validationInfoModalDat.observationInputs.lgc = {
      ...selectedLabSampleData?.data?.labValidation?.observation_inputs?.lgc,
    };
    validationInfoModalDat.observationInputs.moisture = {
      ...selectedLabSampleData?.data?.labValidation?.observation_inputs
        ?.moisture,
    };
    validationInfoModalDat.observationInputs.ohc = {
      ...selectedLabSampleData?.data?.labValidation?.observation_inputs?.ohc,
    };
    validationInfoModalDat.observationInputs.ph = {
      ...selectedLabSampleData?.data?.labValidation?.observation_inputs?.ph,
    };
    validationInfoModalDat.observationInputs.whc = {
      ...selectedLabSampleData?.data?.labValidation?.observation_inputs?.whc,
    };
    validationInfoModalDat.observationInputs.es = {
      ...selectedLabSampleData?.data?.labValidation?.observation_inputs?.es,
    };

    validationInfoModalDat.observationInputs.ec = {
      ...selectedLabSampleData?.data?.labValidation?.observation_inputs?.ec,
    };

    validationInfoModalDat.observationInputs.inventory = {
      ...selectedLabSampleData?.data?.labValidation?.observation_inputs
        ?.inventory,
    };

    validationInfoModalDat.observationInputs.nutritional = {
      ...selectedLabSampleData?.data?.labValidation?.observation_inputs
        ?.nutritional,
    };

    validationInfoModalDat.observationInputs.general = {
      ...selectedLabSampleData?.data?.labValidation?.observation_inputs
        ?.general,
    };
    setValidationInfoModalData(validationInfoModalDat);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedLabSampleData]);

  const updateValidationInfo = (
    validationInfoFinalObj: ValidationInfoModalDataType
  ) => {
    setValidationInfoModalDataFinal({ ...validationInfoFinalObj });
  };

  const updateValidationInfoModalData = (
    labSampleData: LabSampleValidationApiResponseType
  ) => {
    validationInfoModalData.labSample = {
      ...labSampleData?.data?.labSampleInfo,
      labSampleId: labSampleData?.id,
    };
    validationInfoModalData.labValidationId =
      labSampleData?.data?.labValidation?.id;
    validationInfoModalData.observationInputs.bd = {
      ...labSampleData?.data?.labValidation?.observation_inputs?.bd,
    };
    validationInfoModalData.observationInputs.dsg = {
      ...labSampleData?.data?.labValidation?.observation_inputs?.dsg,
    };
    validationInfoModalData.observationInputs.fc = {
      ...labSampleData?.data?.labValidation?.observation_inputs?.fc,
    };
    validationInfoModalData.observationInputs.fs = {
      ...labSampleData?.data?.labValidation?.observation_inputs?.fs,
    };
    validationInfoModalData.observationInputs.lgc = {
      ...labSampleData?.data?.labValidation?.observation_inputs?.lgc,
    };
    validationInfoModalData.observationInputs.moisture = {
      ...labSampleData?.data?.labValidation?.observation_inputs?.moisture,
    };
    validationInfoModalData.observationInputs.ohc = {
      ...labSampleData?.data?.labValidation?.observation_inputs?.ohc,
    };
    validationInfoModalData.observationInputs.ph = {
      ...labSampleData?.data?.labValidation?.observation_inputs?.ph,
    };
    validationInfoModalData.observationInputs.whc = {
      ...labSampleData?.data?.labValidation?.observation_inputs?.whc,
    };
    validationInfoModalData.observationInputs.es = {
      ...labSampleData?.data?.labValidation?.observation_inputs?.es,
    };
    validationInfoModalData.observationInputs.ec = {
      ...labSampleData?.data?.labValidation?.observation_inputs?.ec,
    };

    validationInfoModalData.observationInputs.inventory = {
      ...labSampleData?.data?.labValidation?.observation_inputs?.inventory,
    };

    validationInfoModalData.observationInputs.nutritional = {
      ...labSampleData?.data?.labValidation?.observation_inputs?.nutritional,
    };
    validationInfoModalData.observationInputs.general = {
      ...labSampleData?.data?.labValidation?.observation_inputs?.general,
    };

    setValidationInfoModalData(validationInfoModalData);
  };

  const handleConfirmModal = () => {
    handleToggle();
  };
  const handleCancelModal = () => {
    setShowConfirmModel(false);
  };
  const handleToggle = () => {
    dispatch(
      getLatestSampleId(() => {
        setShowAddLabSample(!showAddLabSample);
        setLabSampleFormData({});
        setPlantFormError(false);
        setPlantPartError(false);
        setPreparationError(false);
        setShowConfirmModel(false);
        setValueChange(false);
      })
    );
  };

  const handleOpenSampleModel = (rowItem: GridRow) => {
    const selectedData = getLabSampleItem(
      labSamples.rowList,
      Number(rowItem.id)
    );
    setSelectedLabSampleData(selectedData);
    updateValidationInfoModalData(selectedData);
    setPlantFormError(false);
    setPlantPartError(false);
    setPreparationError(false);
    setValueChange(false);
    extractRef.current !== null &&
      extractRef.current.scrollIntoView({ behavior: 'smooth' });

    setShowSampleModel(true);
    setInventoryDocuments(new FormData());
  };

  const handleSelectChange = (
    selectID: string,
    selectedOption: { value: number; label: string; forms: []; subParts: [] }
  ) => {
    if (selectID === 'plantPart') {
      setPlantPartError(false);
      setLabSampleFormData({
        ...labSampleFormData,
        [selectID]: selectedOption.value,
      });
      setValueChange(true);
    } else if (selectID === 'plantSubPart') {
      setLabSampleFormData({
        ...labSampleFormData,
        [selectID]: selectedOption.value,
      });
      setValueChange(true);
    } else if (selectID === 'plantForm') {
      setLabSampleFormData({
        ...labSampleFormData,
        [selectID]: selectedOption.value,
      });
      setValueChange(true);
      setPlantFormError(false);
    } else if (selectID === 'supplierId') {
      setLabSampleFormData({
        ...labSampleFormData,
        [selectID]: selectedOption.value,
      });
      selectedOption.value < 1
        ? setSupplierError(true)
        : setSupplierError(false);

      setValueChange(true);
    } else if (selectID === 'geographicalArea') {
      setLabSampleFormData({
        ...labSampleFormData,
        [selectID]: selectedOption.value,
      });
      setValueChange(true);
    }
  };

  const handleFormChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    event.currentTarget.value === ''
      ? setPreparationError(true)
      : setPreparationError(false);
    setLabSampleFormData({
      ...labSampleFormData,
      [event.currentTarget.name]: event.currentTarget.value,
    });
    setValueChange(true);
  };

  // Save-lab validations
  const modifyLabSample = () => {
    const updateLabSampleData: UpdateLabSampleType = {
      labSampleId: validationInfoModalDataFinal?.labSample?.labSampleId,
      sampleNo: validationInfoModalDataFinal.labSample?.sampleNo,
      plantPart: validationInfoModalDataFinal.labSample?.plantPart,
      plantForm: validationInfoModalDataFinal?.labSample?.plantForm,
      plantSubPart: validationInfoModalDataFinal?.labSample?.plantSubPart,
      preparation: validationInfoModalDataFinal?.labSample?.preparation,
      supplierId: validationInfoModalDataFinal?.labSample?.supplierId,
      geographicalArea:
        validationInfoModalDataFinal?.labSample?.geographicalArea,
      labValidation: {
        id: validationInfoModalDataFinal?.labValidationId,
        ph: validationInfoModalDataFinal?.observationInputs?.ph?.pH,
        ohc: validationInfoModalDataFinal?.observationInputs?.ohc?.ohc,
        dsg: validationInfoModalDataFinal?.observationInputs?.dsg?.dsg,
        whc: validationInfoModalDataFinal?.observationInputs?.whc?.whc,
        bd: validationInfoModalDataFinal?.observationInputs?.bd?.bd,
        fc: validationInfoModalDataFinal?.observationInputs?.fc?.fc,
        fs: validationInfoModalDataFinal?.observationInputs?.fs?.fs,
        lgc: validationInfoModalDataFinal?.observationInputs?.lgc?.lgc,
        moisture:
          validationInfoModalDataFinal?.observationInputs?.moisture?.moisture,
        es: validationInfoModalDataFinal?.observationInputs?.es?.ES,
        ec: validationInfoModalDataFinal?.observationInputs?.ec?.EC,
        totalQuantity:
          validationInfoModalDataFinal?.observationInputs?.inventory
            ?.totalQuantity,
        analysis_status: 1,
        disposal_status: 1,
        observation_inputs: {
          general: {
            ...validationInfoModalDataFinal?.observationInputs?.general,
          },
          ph: { ...validationInfoModalDataFinal?.observationInputs?.ph },
          ohc: { ...validationInfoModalDataFinal?.observationInputs?.ohc },
          fc: { ...validationInfoModalDataFinal?.observationInputs?.fc },
          fs: { ...validationInfoModalDataFinal?.observationInputs?.fs },
          lgc: { ...validationInfoModalDataFinal?.observationInputs?.lgc },
          dsg: { ...validationInfoModalDataFinal?.observationInputs?.dsg },
          bd: { ...validationInfoModalDataFinal?.observationInputs?.bd },
          moisture: {
            ...validationInfoModalDataFinal?.observationInputs?.moisture,
          },
          whc: { ...validationInfoModalDataFinal?.observationInputs?.whc },
          es: { ...validationInfoModalDataFinal?.observationInputs?.es },
          ec: { ...validationInfoModalDataFinal?.observationInputs?.ec },
          inventory: {
            ...validationInfoModalDataFinal?.observationInputs?.inventory,
          },
          nutritional: {
            ...validationInfoModalDataFinal?.observationInputs?.nutritional,
          },
        },
      },
    };
    (async () => {
      dispatch(showOverlay());
      await dispatch(
        updateLabSample(updateLabSampleData, (resp) => {
          resp.inventory &&
            inventoryDocuments.append(
              'inventory',
              JSON.stringify(resp.inventory)
            );
          // inventoryDocuments.forEach((file: any, key: string) => {
          //   const searchFile =
          //     resp.inventory &&
          //     resp.inventory.filter(
          //       (res: { dataId: string; dbId: number }) => res.dataId == key
          //     );
          //   searchFile &&
          //     searchFile.length > 0 &&
          //     inventoryDocuments.append(searchFile[0].dbId, file, file.name);
          // });
        })
      );
      inventoryDocuments.get('uploadedDocument') == 'yes' &&
        (await dispatch(
          updateInventoryDocuments(
            inventoryDocuments,
            +updateLabSampleData.labSampleId,
            () => {
              setInventoryDocuments(new FormData());
            }
          )
        ));
      await dispatch(getLabSamplesByPlantId(plantId));
      await setShowSampleModel(false);
      dispatch(hideOverlay());
    })();
  };

  const saveLabSample = () => {
    setLabSampleFormData({
      ...labSampleFormData,
      ['sampleNo']: latestSampleId,
    });
    dispatch(
      createLabSample(labSampleFormData, plantId, () => {
        dispatch(getLabSamplesByPlantId(plantId));
        handleToggle();
        setPlantFormError(false);
        setPlantPartError(false);
        setPreparationError(false);
      })
    );
  };

  const validateLabSample = () => {
    const updatedPlantPartStatus = !!(
      !labSampleFormData ||
      !labSampleFormData.plantPart ||
      PLANT_PART_EXCLUDE_IDS.includes(labSampleFormData.plantPart)
    );
    const updatedPlantFormStatus =
      !labSampleFormData ||
      !labSampleFormData.plantForm ||
      PLANT_FORM_EXCLUDE_IDS.includes(labSampleFormData.plantForm);

    const updatedPreparationStatus = !!(
      !labSampleFormData || !labSampleFormData.preparation
    );

    setPlantFormError(updatedPlantFormStatus);
    setPlantPartError(updatedPlantPartStatus);
    setPreparationError(updatedPreparationStatus);

    const updatedSuppierStatus = !(
      labSampleFormData?.supplierId && labSampleFormData?.supplierId > 0
    );
    setSupplierError(updatedSuppierStatus);

    if (
      !updatedPlantFormStatus &&
      !updatedPlantPartStatus &&
      !updatedPreparationStatus &&
      !updatedSuppierStatus
    ) {
      setExtractButton(true);
      //selectedLabSampleId ? updateLabSample() :
      saveLabSample();
    }
  };
  //Cancel Click
  const handleOnCancel = () => {
    valueChange && setShowConfirmModel(true);
    !valueChange && handleToggle();
  };
  return (
    <>
      <div className="row" ref={extractRef}>
        <div className="plantsParts-container">
          <div className="add-functionalities">
            <div className="small-title">
              <h2>Lab Validation Samples</h2>
              {!showAddLabSample && (
                <Link to="#" className="addBtn" onClick={handleToggle}>
                  <span>
                    <ImageLoader
                      className="imgFirst img-fluid"
                      name="plus.svg"
                    />
                    <ImageLoader
                      className="imghover img-fluid"
                      name="plus-green.svg"
                    />
                  </span>
                </Link>
              )}
            </div>
            {showAddLabSample && (
              <div className="formListing-block">
                <div className="formSection-New">
                  <ul className="formListing">
                    <li>
                      <label htmlFor="sampleNo">Sample No</label>
                      <strong>
                        <input
                          type="text"
                          name="sampleNo"
                          value={latestSampleId}
                          readOnly={true}
                        />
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
                            (obj) => obj.value === labSampleFormData.plantPart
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
                              obj.value === labSampleFormData.plantSubPart
                          )}
                        />
                      </strong>
                    </li>
                    <li>
                      <label htmlFor="plantForm">Plant Form *</label>
                      <strong>
                        <Select
                          name="plantForm"
                          options={plantFormsLookUp}
                          onChange={(selectedOption) =>
                            handleSelectChange('plantForm', selectedOption)
                          }
                          value={
                            plantFormsLookUp &&
                            plantFormsLookUp.filter(
                              (obj) => obj.value === labSampleFormData.plantForm
                            )
                          }
                        />
                        {plantFormError && (
                          <p className="error-msz">{PLANT_MSG.SELECT_FORM}</p>
                        )}
                      </strong>
                    </li>
                    <li>
                      <label htmlFor="supplier">Supplier *</label>
                      <strong>
                        <Select
                          name="supplier"
                          options={suppliers}
                          onChange={(selectedOption) =>
                            handleSelectChange('supplierId', selectedOption)
                          }
                          value={suppliers.filter(
                            (obj) => obj.value === labSampleFormData?.supplierId
                          )}
                        />
                        {supplierError && (
                          <p className="error-msz">Select a supplier</p>
                        )}
                      </strong>
                    </li>
                    <li>
                      <label htmlFor="supplierId">Geographical Area *</label>
                      <strong>
                        <Select
                          name="geographicalArea"
                          options={geoAreaLookUp}
                          onChange={(selectedOption) =>
                            handleSelectChange(
                              'geographicalArea',
                              selectedOption
                            )
                          }
                          value={geoAreaLookUp.filter(
                            (obj) =>
                              obj.value === labSampleFormData.geographicalArea
                          )}
                        />
                      </strong>
                    </li>
                    <li className="fullCol topAlign">
                      <label htmlFor="preparation">Sample Name *</label>
                      <strong>
                        <textarea
                          name="preparation"
                          onChange={handleFormChange}
                          value={labSampleFormData?.preparation || ''}
                        ></textarea>
                        {preparationError && (
                          <p className="error-msz">
                            {PLANT_MSG.ENTER_PREPARATION}
                          </p>
                        )}
                      </strong>
                    </li>
                  </ul>
                </div>
                <ul className="action-btn">
                  <li>
                    <button className="btn btnNormal" onClick={handleOnCancel}>
                      Cancel
                    </button>
                  </li>
                  <li>
                    <button
                      className="active btn btnNormal"
                      onClick={validateLabSample}
                      disabled={
                        progressStatus === SERVICE_STATUS.INPROGRESS &&
                        isExtractButton
                      }
                    >
                      Add Sample
                    </button>
                  </li>
                </ul>
              </div>
            )}

            <DataGrid
              key="samplesGrid"
              dataGridSettings={{
                ...SAMPLES_GRID_SETTINGS,
                limit: labSamples?.totalResultCount,
                showResult: false,
              }}
              gridData={{
                ...labSamples,
                totalResultCount: labSamples?.totalResultCount,
              }}
              //onRowEdit={handleEditClick}
              onRowClick={handleOpenSampleModel}
            />
          </div>
        </div>
      </div>
      {isShowConfirmModel && (
        <ConfirmModal
          isShowModal={true}
          handleCancel={handleCancelModal}
          handleConfirm={handleConfirmModal}
          message={PLANT_MSG.LEAVE_UNSAVED}
        />
      )}

      <Modal
        show={showSampleModel}
        dialogClassName="modal-95w"
        backdrop="static"
        keyboard={false}
        onHide={() => {
          setShowSampleModel(false);
        }}
      >
        <Modal.Header closeButton>
          <Modal.Title>
            {selectedLabSampleData?.data?.preparation?.label}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ margin: 0, padding: 0 }}>
          <SamplesLabValidationModalTabs
            callback={updateValidationInfo}
            validationInfo={validationInfoModalData}
            inventoryDocuments={inventoryDocuments}
            setInventoryDocuments={setInventoryDocuments}
          />
        </Modal.Body>
        <Modal.Footer>
          <Button
            style={{
              color: '#7FB541',
              background: 'transparent',
              borderColor: 'transparent',
            }}
            onClick={() => {
              setShowSampleModel(false);
            }}
          >
            Close
          </Button>
          <Button
            style={{
              backgroundColor: '#7FB541',
              color: '#fffff',
              borderRadius: '4px',
              borderColor: '#7FB541',
            }}
            onClick={modifyLabSample}
          >
            Save
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};
export default SamplesLabValidation;
