import { FormNewEquipment } from '@/data/Types';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState } from 'react';

type EquipmentContextType = {
  activeEquipment: FormNewEquipment | null;
  setActiveEquipment: (equipment: FormNewEquipment) => void;
};

const EquipmentContext = createContext<EquipmentContextType | undefined>(undefined);

export const EquipmentProvider = ({ children }: { children: React.ReactNode }) => {
  const [activeEquipment, setActiveEquipment] = useState<FormNewEquipment | null>(null);

  useEffect(() => {
    const load = async () => {
      const json = await AsyncStorage.getItem('equipment_list');
      const list: FormNewEquipment[] = json ? JSON.parse(json) : [];
      const active = list.find(e => e.active === true) || list[0] || null;
      setActiveEquipment(active);
    };
    load();
  }, []);

  return (
    <EquipmentContext.Provider value={{ activeEquipment, setActiveEquipment }}>
      {children}
    </EquipmentContext.Provider>
  );
};

export const useEquipment = () => {
  const context = useContext(EquipmentContext);
  if (!context) {
    throw new Error('useEquipment must be used within EquipmentProvider');
  }
  return context;
};
