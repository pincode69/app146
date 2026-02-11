export type EquipmentType = 'Passenger car' | 'Airplane' | 'Helicopter' | 'Other equipment';

export type FuelType = 'Jet' | 'Petrol (Gasoline)' | 'Diesel / Jet-D' | 'Electric' | 'Hybrid' | 'Hydrogen';

export type Status = 'to do' | 'done';

export type Priority = 'low' | 'middle' | 'high';

export type DistanceType = 'KM' | 'M';

export type VolumeType =  'L' | 'g';

export type TechnicalSpecifications = {
    id: number;
    mileage: number;
    fuelType: FuelType;
    engineDisplacement: string;
    registrationNumber: string;
    fuelConsumption: string;
    engineType: string;
    equipmentID: number;
    mileageUpdatedAt?: string;
}

export type FormNewEquipment = {
    id: number;
    type: EquipmentType;
    brand: string;
    model: string;
    serialNumber: string;
    yearOfManufacture: string;
    active: boolean;
    distanceType?: DistanceType;
    volumeType?: VolumeType;
}

export type Note = {
    id: number;
    date: string;
    text: string;
    taskID: number;
}

export type Task = {
    id: number;
    title: string;
    desc: string;
    startDate: string;
    endDate: string;
    doneDate: string;
    priority: Priority;
    status: Status;
    notes: Note[];
    equipmentID: number;
}

export type Expense = {
    id: number;
    equipmentID: number;
    title: string;
    price: number;
    date: string;
}

export type GroupedExpenses = {
  [month: number]: {
    sum: number;
    list: Expense[];
  };
};
