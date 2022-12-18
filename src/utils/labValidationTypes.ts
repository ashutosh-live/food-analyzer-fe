import { FC } from "react";

export type LabSampleType = {
    labSampleId: number | string;
    sampleNo: number | string;
    plantPart: number;
    plantForm: number;
    plantSubPart: number;
    preparation: string;
    supplierId: number;
    plantId: number | string;
};

export type AddLabSampleType = {
    sampleNo: number | string;
    plantPart: number;
    plantForm: number;
    plantSubPart: number;
    preparation: string;
    supplierId: number;
    plantId: number | string;
};

export type UpdateLabSampleType = {
    labSampleId: number | string;
    sampleNo: number | string;
    plantPart: number;
    plantForm: number;
    plantSubPart: number;
    preparation: string;
    supplierId: number;
    labValidation: LabValidationUpdateType;
};

export type PhType = {
    concentration: number;
    sampleWeight: number;
    volumeMakeUp: number;
    pH: number;
    phMeter: string;
};

export type DsgType = {
    w0: number;
    w1: number;
    w2: number;
    dsg: number;
    balance: string;
};

export type BulkDensityType = {
    weight: number;
    volume: number;
    bd: number;
    balance: string;
};

export type WhcType = {
    w0_1: number;
    w1_1: number;
    w2_1: number;
    whc_1: number;
    w0_2: number;
    w1_2: number;
    w2_2: number;
    whc_2: number;
    whc: number;
    balance: string;
    centrifuge: string;
};

export type OhcType = {
    w0_1: number;
    w1_1: number;
    w2_1: number;
    ohc_1: number;
    w0_2: number;
    w1_2: number;
    w2_2: number;
    ohc_2: number;
    ohc: number;
    balance: string;
    centrifuge: string;
};

export type FcType = {
    v0_1: number;
    v1_1: number;
    fc_1: number;
    v0_2: number;
    v1_2: number;
    fc_2: number;
    fc: number;
    balance: string;
    equipment: string;
};

export type FsType = {
    v0_1: number;
    v1_1: number;
    v2_1: number;
    fs_1: number;
    v0_2: number;
    v1_2: number;
    v2_2: number;
    fs_2: number;
    fs: number;
    balance: string;
    equipment: string;
};

export type LgcType = {
    weight: number;
    volumeMakeUp: number;
    lgc: number;
    balance: string;
    waterbath: string;
};

export type MoistureType = {
    e0: number;
    e1: number;
    e2: number;
    moisture: number;
    balance: string;
    Oven: string;
};

export type ValidationInfoModalDataType = {
    labValidationId: number;
    labSample: LabSampleType;
    observationInputs: {
        ph: PhType;
        ohc: OhcType;
        fc: FcType;
        fs: FsType;
        lgc: LgcType;
        dsg: DsgType;
        bd: BulkDensityType;
        moisture: MoistureType;
        whc: WhcType;
    }
}

export type LabValidationResponseType = {
    id: number;
    ph: number;
    ohc: number;
    dsg: number;
    whc: number;
    bd: number;
    fc: number;
    fs: number;
    lgc: number;
    moisture: number;
    analysis_status: number;
    disposal_status: number;
    created_at: string | undefined;
    created_by: number | undefined;
    updated_at: string | undefined;
    updated_by: number | undefined;
    observation_inputs: {
        ph: PhType;
        ohc: OhcType;
        fc: FcType;
        fs: FsType;
        lgc: LgcType;
        dsg: DsgType;
        bd: BulkDensityType;
        moisture: MoistureType;
        whc: WhcType;
    }
}

export type LabValidationUpdateType = {
    id: number;
    ph: number;
    ohc: number;
    dsg: number;
    whc: number;
    bd: number;
    fc: number;
    fs: number;
    lgc: number;
    moisture: number;
    analysis_status: number;
    disposal_status: number;
    observation_inputs: {
        ph: PhType;
        ohc: OhcType;
        fc: FcType;
        fs: FsType;
        lgc: LgcType;
        dsg: DsgType;
        bd: BulkDensityType;
        moisture: MoistureType;
        whc: WhcType;
    }
}

export type LabSampleValidationApiResponseType = {
    id: number;
    data: {
        labSampleInfo: AddLabSampleType;
        labValidation: LabValidationResponseType;
        ph: any;
        ohc: any;
        fc: any;
        fs: any;
        lgc: any;
        dsg: any;
        bd: any;
        moisture: any;
        whc: any;
        sampleNo: any;
        plantPart: any;
        plantForm: any;
        plantSubPart: any;
        preparation: any;
        supplier: any;
    };
}


