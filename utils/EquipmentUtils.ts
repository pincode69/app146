import { DistanceType, FormNewEquipment, VolumeType } from '@/data/Types';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { EQUIPMENT_KEY } from './StorageProcess';

export const updateEquipmentDistanceType = async (
  equipmentList: FormNewEquipment[],
  activeId: number,
  newDistance: DistanceType
): Promise<FormNewEquipment[]> => {
  const updatedList = equipmentList.map(eq =>
    eq.id === activeId ? { ...eq, distanceType: newDistance } : eq
  );

  await AsyncStorage.setItem(EQUIPMENT_KEY, JSON.stringify(updatedList));
  return updatedList;
};


export const updateEquipmentVolumeType = async (
  equipmentList: FormNewEquipment[],
  activeId: number,
  newVolume: VolumeType
): Promise<FormNewEquipment[]> => {
  const updatedList = equipmentList.map(eq =>
    eq.id === activeId ? { ...eq, volumeType: newVolume } : eq
  );

  await AsyncStorage.setItem(EQUIPMENT_KEY, JSON.stringify(updatedList));
  return updatedList;
};
