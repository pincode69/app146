import { EquipmentType, FuelType } from "./Types";

export const months = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export const distanceOptions: string[] = ['kilometers (KM)', 'Miles (M)'];

export const volumeOptions: string[] = ['Liters (L)', 'Gallons (g)'];

export const equipmentTypes: EquipmentType[] = [
  'Passenger car',
  'Airplane',
  'Helicopter',
  'Other equipment',
];

export const fuelTypes: FuelType[] = [
    'Jet',
    'Petrol (Gasoline)',
    'Diesel / Jet-D',
    'Electric',
    'Hybrid',
    'Hydrogen',
];
