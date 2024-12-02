import { useEffect, useState } from 'react';

import { Tabs, Tab } from 'react-bootstrap';
import PhForm from './PhForm';
import GeneralInfo from './GeneralInfo';
import DsgForm from './DsgForm';
import BulkDensityForm from './BulkDensityForm';
import WhcForm from './WhcForm';
import OhcForm from './OhcForm';
import FcForm from './FcForm';
import FsForm from './FsForm';
import LgcForm from './LgcForm';
import MoistureForm from './MoistureForm';
import InventoryForm from './InventoryForm';
import {
  PhType,
  ValidationInfoModalDataType,
  LabSampleType,
  OhcType,
  FcType,
  FsType,
  WhcType,
  MoistureType,
  LgcType,
  BulkDensityType,
  DsgType,
  ESType,
  ECType,
  InventoryType,
  NutritionalType,
  GeneralType,
} from '../../utils/types';
import EsForm from './EsForm';
import EcForm from './EcForm';
import Overlay from '../Overlay';
import NutritionalForm from './NutritionalForm';
import { Link } from 'react-router-dom';
import GeneralPhForm from './GeneralPhForm';

interface SamplePropertiesProps {
  validationInfo: ValidationInfoModalDataType;
  callback: any;
  inventoryDocuments: FormData;
  setInventoryDocuments: (formData: FormData) => void;
}

const SamplesLabValidationModalTabs = ({
  validationInfo,
  callback,
  inventoryDocuments,
  setInventoryDocuments,
}: SamplePropertiesProps) => {
  const [activeSubTab, setActiveSubTab] = useState('pH');
  const [validationInfoFinal, setValidationInfoFinal] =
    useState(validationInfo);
  const [labSampleEntry, setlabSampleEntry] = useState<LabSampleType>();
  const [phEntry, setPhEntry] = useState<PhType>();
  const [ohcEntry, setOhcEntry] = useState<OhcType>();
  const [dsgEntry, setDsgEntry] = useState<DsgType>();
  const [fcEntry, setFcEntry] = useState<FcType>();
  const [fsEntry, setFsEntry] = useState<FsType>();
  const [whcEntry, setWhcEntry] = useState<WhcType>();
  const [moistureEntry, setMoistureEntry] = useState<MoistureType>();
  const [esEntry, setESEntry] = useState<ESType>();
  const [ecEntry, setECEntry] = useState<ECType>();
  const [lgcEntry, setLgcEntry] = useState<LgcType>();
  const [densityEntry, setDensityEntry] = useState<BulkDensityType>();
  const [inventoryEntry, setInventoryEntry] = useState<InventoryType>(
    validationInfo?.observationInputs?.inventory
  );
  const [nutritionalEntry, setNutritionalEntry] = useState<NutritionalType>(
    validationInfo?.observationInputs?.nutritional
  );
  const [generalEntry, setGeneralEntry] = useState<GeneralType>();

  useEffect(() => {
    setlabSampleEntry(validationInfo?.labSample);
    setPhEntry(validationInfo?.observationInputs?.ph);
    setDsgEntry(validationInfo?.observationInputs?.dsg);
    setOhcEntry(validationInfo?.observationInputs?.ohc);
    setFcEntry(validationInfo?.observationInputs?.fc);
    setFsEntry(validationInfo?.observationInputs?.fs);
    setDensityEntry(validationInfo?.observationInputs?.bd);
    setWhcEntry(validationInfo?.observationInputs?.whc);
    setLgcEntry(validationInfo?.observationInputs?.lgc);
    setMoistureEntry(validationInfo?.observationInputs?.moisture);
    setESEntry(validationInfo?.observationInputs?.es);
    setECEntry(validationInfo?.observationInputs?.ec);
    setInventoryEntry(validationInfo?.observationInputs?.inventory);
    setNutritionalEntry(validationInfo?.observationInputs?.nutritional);
    setGeneralEntry(validationInfo?.observationInputs?.general);
    setValidationInfoFinal(validationInfo);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [validationInfo]);

  useEffect(() => {}, [validationInfoFinal]);

  const updateGeneralInfo = (labSample: LabSampleType) => {
    validationInfoFinal.labSample = { ...labSample };
    setValidationInfoFinal(validationInfoFinal);
    callback(validationInfoFinal);
  };

  const updateGeneralPhInfo = (generalInfo: GeneralType) => {
    validationInfoFinal.observationInputs.general = { ...generalInfo };
    setValidationInfoFinal(validationInfoFinal);
    callback(validationInfoFinal);
  };

  const updatePhInfo = (phInfo: PhType) => {
    validationInfoFinal.observationInputs.ph = { ...phInfo };
    setValidationInfoFinal(validationInfoFinal);
    callback(validationInfoFinal);
  };

  const updateDsgInfo = (dsgInfo: DsgType) => {
    validationInfoFinal.observationInputs.dsg = { ...dsgInfo };
    setValidationInfoFinal(validationInfoFinal);
    callback(validationInfoFinal);
  };
  const updateOhcInfo = (ohcInfo: OhcType) => {
    validationInfoFinal.observationInputs.ohc = { ...ohcInfo };
    setValidationInfoFinal(validationInfoFinal);
    callback(validationInfoFinal);
  };

  const updateFcInfo = (fcInfo: FcType) => {
    validationInfoFinal.observationInputs.fc = { ...fcInfo };
    setValidationInfoFinal(validationInfoFinal);
    callback(validationInfoFinal);
  };

  const updateFsInfo = (fsInfo: FsType) => {
    validationInfoFinal.observationInputs.fs = { ...fsInfo };
    setValidationInfoFinal(validationInfoFinal);
    callback(validationInfoFinal);
  };

  const updateDensityInfo = (densityInfo: BulkDensityType) => {
    validationInfoFinal.observationInputs.bd = { ...densityInfo };
    setValidationInfoFinal(validationInfoFinal);
    callback(validationInfoFinal);
  };

  const updateWhcInfo = (whcInfo: WhcType) => {
    validationInfoFinal.observationInputs.whc = { ...whcInfo };
    setValidationInfoFinal(validationInfoFinal);
    callback(validationInfoFinal);
  };

  const updateLgcInfo = (lgcInfo: LgcType) => {
    validationInfoFinal.observationInputs.lgc = { ...lgcInfo };
    setValidationInfoFinal(validationInfoFinal);
    callback(validationInfoFinal);
  };

  const updateMoistureInfo = (moistureInfo: MoistureType) => {
    validationInfoFinal.observationInputs.moisture = { ...moistureInfo };
    setValidationInfoFinal(validationInfoFinal);
    callback(validationInfoFinal);
  };

  const updateESInfo = (esInfo: ESType) => {
    validationInfoFinal.observationInputs.es = { ...esInfo };
    setValidationInfoFinal(validationInfoFinal);
    callback(validationInfoFinal);
  };

  const updateECInfo = (ecInfo: ECType) => {
    validationInfoFinal.observationInputs.ec = { ...ecInfo };
    setValidationInfoFinal(validationInfoFinal);
    callback(validationInfoFinal);
  };
  const updateInventoryInfo = (inventoryInfo: InventoryType) => {
    let total = 0;
    inventoryInfo.inventoryData.map((inv) => {
      if(inv.inventoryFlag=="credit"){total = total + Number(inv.quantity);}
      else if(inv.inventoryFlag=="debit"){total = total - Number(inv.quantity);}
      
    });
    inventoryInfo.totalQuantity = parseFloat(total.toFixed(2));
    validationInfoFinal.observationInputs.inventory = { ...inventoryInfo };
    setValidationInfoFinal(validationInfoFinal);
    callback(validationInfoFinal);
  };
  const updateNutritionalInfo = (nutritionalInfo: NutritionalType) => {
    validationInfoFinal.observationInputs.nutritional = { ...nutritionalInfo };
    setValidationInfoFinal(validationInfoFinal);
    callback(validationInfoFinal);
  };
  const handlePhsiyoChemical = (clickedTab: string) => {
    setActiveSubTab(clickedTab);
  };
  return (
    <div className="plantsTabs-container" style={{ margin: 0, padding: 0 }}>
      <div className="plantsTabs plantsModal-New">
        <Tabs defaultActiveKey="general">
          <Tab eventKey="general" title="General Info">
            {labSampleEntry && (
              <GeneralInfo
                labSampleItem={labSampleEntry}
                updateFunc={updateGeneralInfo}
              />
            )}
          </Tab>

          <Tab eventKey="Physico Chemical" title="Physico Chemical">
            <div className="inner-Tabs-view">
              <ul className="tab-inner-list">
                <li>
                  <Link
                    to="#"
                    className={activeSubTab == 'pH' ? 'active' : ''}
                    onClick={() => handlePhsiyoChemical('pH')}
                  >
                    pH
                  </Link>
                </li>
                <li>
                  <Link
                    to="#"
                    className={activeSubTab == 'dsg' ? 'active' : ''}
                    onClick={() => handlePhsiyoChemical('dsg')}
                  >
                    DSG
                  </Link>
                </li>
                <li>
                  <Link
                    to="#"
                    className={activeSubTab == 'ohc' ? 'active' : ''}
                    onClick={() => handlePhsiyoChemical('ohc')}
                  >
                    OHC
                  </Link>
                </li>
                <li>
                  <Link
                    to="#"
                    className={activeSubTab == 'fc' ? 'active' : ''}
                    onClick={() => handlePhsiyoChemical('fc')}
                  >
                    FC
                  </Link>
                </li>
                <li>
                  <Link
                    to="#"
                    className={activeSubTab == 'fs' ? 'active' : ''}
                    onClick={() => handlePhsiyoChemical('fs')}
                  >
                    FS
                  </Link>
                </li>
                <li>
                  <Link
                    to="#"
                    className={activeSubTab == 'bd' ? 'active' : ''}
                    onClick={() => handlePhsiyoChemical('bd')}
                  >
                    BD
                  </Link>
                </li>
                <li>
                  <Link
                    to="#"
                    className={activeSubTab == 'whc' ? 'active' : ''}
                    onClick={() => handlePhsiyoChemical('whc')}
                  >
                    WHC
                  </Link>
                </li>
                <li>
                  <Link
                    to="#"
                    className={activeSubTab == 'lgc' ? 'active' : ''}
                    onClick={() => handlePhsiyoChemical('lgc')}
                  >
                    LGC
                  </Link>
                </li>
                <li>
                  <Link
                    to="#"
                    className={activeSubTab == 'moisture' ? 'active' : ''}
                    onClick={() => handlePhsiyoChemical('moisture')}
                  >
                    Moisture
                  </Link>
                </li>
                <li>
                  <Link
                    to="#"
                    className={activeSubTab == 'es' ? 'active' : ''}
                    onClick={() => handlePhsiyoChemical('es')}
                  >
                    ES
                  </Link>
                </li>
                <li>
                  <Link
                    to="#"
                    className={activeSubTab == 'ec' ? 'active' : ''}
                    onClick={() => handlePhsiyoChemical('ec')}
                  >
                    EC
                  </Link>
                </li>
                <li>
                  <Link
                    to="#"
                    className={activeSubTab == 'generalPh' ? 'active' : ''}
                    onClick={() => handlePhsiyoChemical('generalPh')}
                  >
                    General
                  </Link>
                </li>
              </ul>
              {activeSubTab == 'generalPh' && (
                <GeneralPhForm
                  general={generalEntry}
                  updateFunc={updateGeneralPhInfo}
                />
              )}
              {activeSubTab == 'pH' && phEntry && (
                <PhForm ph={phEntry} updateFunc={updatePhInfo} />
              )}
              {activeSubTab == 'ohc' && ohcEntry && (
                <OhcForm ohc={ohcEntry} updateFunc={updateOhcInfo} />
              )}
              {activeSubTab == 'dsg' && dsgEntry && (
                <DsgForm dsg={dsgEntry} updateFunc={updateDsgInfo} />
              )}
              {activeSubTab == 'fc' && fcEntry && (
                <FcForm fc={fcEntry} updateFunc={updateFcInfo} />
              )}
              {activeSubTab == 'fs' && fsEntry && (
                <FsForm fs={fsEntry} updateFunc={updateFsInfo} />
              )}
              {activeSubTab == 'bd' && densityEntry && (
                <BulkDensityForm
                  bd={densityEntry}
                  updateFunc={updateDensityInfo}
                />
              )}
              {activeSubTab == 'whc' && whcEntry && (
                <WhcForm whc={whcEntry} updateFunc={updateWhcInfo} />
              )}
              {activeSubTab == 'lgc' && lgcEntry && (
                <LgcForm lgc={lgcEntry} updateFunc={updateLgcInfo} />
              )}
              {activeSubTab == 'moisture' && moistureEntry && (
                <MoistureForm
                  moisture={moistureEntry}
                  updateFunc={updateMoistureInfo}
                />
              )}
              {activeSubTab == 'es' && esEntry && (
                <EsForm ES={esEntry} updateFunc={updateESInfo} />
              )}
              {activeSubTab == 'ec' && ecEntry && (
                <EcForm EC={ecEntry} updateFunc={updateECInfo} />
              )}
            </div>
          </Tab>

          <Tab eventKey="inventory" title="Inventory">
            <InventoryForm
              inventory={inventoryEntry}
              updateFunc={updateInventoryInfo}
              inventoryDocuments={inventoryDocuments}
              setInventoryDocuments={setInventoryDocuments}
            />
          </Tab>
          <Tab eventKey="nutritional" title="Nutritional">
            <NutritionalForm
              nutritional={nutritionalEntry}
              updateFunc={updateNutritionalInfo}
            />
          </Tab>
        </Tabs>
      </div>
      <Overlay />
    </div>
  );
};
export default SamplesLabValidationModalTabs;
