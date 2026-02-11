import { Expense, FormNewEquipment, GroupedExpenses, Note, Task, TechnicalSpecifications } from '@/data/Types';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const EQUIPMENT_KEY = 'equipment_list';
const TECH_SPECS_KEY = 'tech_specs_list';

const TASKS_KEY = 'task_list';
const MILEAGE_KEY = 'mileage_list';
const EXPENSES_KEY = 'expenses_list';

export const getTodayFormateDate = (): string => {
	const now = new Date();
	const day = String(now.getDate()).padStart(2, '0');
	const month = String(now.getMonth() + 1).padStart(2, '0');
	const year = String(now.getFullYear()).slice(2);
	const formattedDate = `${day}.${month}.${year}`;
	
	return formattedDate;
};

// export const saveNewEquipment = async (
//   equipment: Omit<FormNewEquipment, 'id' | 'active'>,
//   techSpec: Omit<TechnicalSpecifications, 'id' | 'equipmentID'>
// ): Promise<void> => {
//   try {
//     const existingEquipmentJson = await AsyncStorage.getItem(EQUIPMENT_KEY);
//     const existingTechSpecsJson = await AsyncStorage.getItem(TECH_SPECS_KEY);

//     const equipmentList: FormNewEquipment[] = existingEquipmentJson ? JSON.parse(existingEquipmentJson) : [];
//     const techSpecsList: TechnicalSpecifications[] = existingTechSpecsJson ? JSON.parse(existingTechSpecsJson) : [];

//     const newTechSpecID = Date.now();
//     const newEquipmentID = newTechSpecID + 1;

//     const newTechSpec: TechnicalSpecifications = {
//       id: newTechSpecID,
//       equipmentID: newEquipmentID,
//       ...techSpec,
//     };

//     const isFirst = equipmentList.length === 0;

//     const newEquipment: FormNewEquipment = {
//       id: newEquipmentID,
//       active: isFirst,
//       ...equipment,
//     };

//     const updatedEquipment = [newEquipment, ...equipmentList];
//     const updatedTechSpecs = [newTechSpec, ...techSpecsList];

//     await AsyncStorage.setItem(EQUIPMENT_KEY, JSON.stringify(updatedEquipment));
//     await AsyncStorage.setItem(TECH_SPECS_KEY, JSON.stringify(updatedTechSpecs));
//   } catch (error) {
//     console.error('❌ Error saving new equipment:', error);
//   }
// };

export const saveNewEquipment = async (
  equipment: Omit<FormNewEquipment, 'id' | 'active'>,
  techSpec: Omit<TechnicalSpecifications, 'id' | 'equipmentID'>
): Promise<void> => {
  try {
    const existingEquipmentJson = await AsyncStorage.getItem(EQUIPMENT_KEY);
    const existingTechSpecsJson = await AsyncStorage.getItem(TECH_SPECS_KEY);

    const equipmentList: FormNewEquipment[] = existingEquipmentJson ? JSON.parse(existingEquipmentJson) : [];
    const techSpecsList: TechnicalSpecifications[] = existingTechSpecsJson ? JSON.parse(existingTechSpecsJson) : [];

    const newEquipmentID = Date.now();
    const newTechSpecID = newEquipmentID + 1;

    const newEquipment: FormNewEquipment = {
      id: newEquipmentID,
      active: equipmentList.length === 0,
      ...equipment,
    };

    const newTechSpec: TechnicalSpecifications = {
      id: newTechSpecID,
      equipmentID: newEquipmentID,
      ...techSpec,
    };

    const updatedEquipment = [newEquipment, ...equipmentList];
    const updatedTechSpecs = [newTechSpec, ...techSpecsList];

    await AsyncStorage.setItem(EQUIPMENT_KEY, JSON.stringify(updatedEquipment));
    await AsyncStorage.setItem(TECH_SPECS_KEY, JSON.stringify(updatedTechSpecs));
  } catch (error) {
    console.error('❌ Error saving new equipment:', error);
  }
};


export const updateTechnicalSpecifications = async (
  equipmentID: number,
  updatedFields: Partial<Omit<TechnicalSpecifications, 'id' | 'equipmentID'>>
): Promise<void> => {
  try {
    const json = await AsyncStorage.getItem(TECH_SPECS_KEY);
    const techSpecsList: TechnicalSpecifications[] = json ? JSON.parse(json) : [];

    const updatedTechSpecs = techSpecsList.map(spec => {
      if (spec.equipmentID === equipmentID) {
        return {
          ...spec,
          ...updatedFields,
        };
      }
      return spec;
    });

    await AsyncStorage.setItem(TECH_SPECS_KEY, JSON.stringify(updatedTechSpecs));
  } catch (error) {
    console.error('❌ Error updating TechnicalSpecifications:', error);
    throw error;
  }
};

export const getAllEquipment = async (): Promise<FormNewEquipment[]> => {
  const json = await AsyncStorage.getItem(EQUIPMENT_KEY);
  return json ? JSON.parse(json) : [];
};

export const getAllTechSpecs = async (): Promise<TechnicalSpecifications[]> => {
  const json = await AsyncStorage.getItem(TECH_SPECS_KEY);
  return json ? JSON.parse(json) : [];
};

export const getAllTasksOfEquipment = async (equipmentID: number): Promise<Task[]> => {
	try {
		const json = await AsyncStorage.getItem(TASKS_KEY);
		const allTasks: Task[] = json ? JSON.parse(json) : [];

		return allTasks.filter(task => task.equipmentID === equipmentID);
	} catch (error) {
		console.error('❌ Error getting tasks:', error);
		return [];
	}
};

export const saveNewTask = async (
	task: Omit<Task, 'id' | 'notes' | 'startDate'>
): Promise<void> => {
	try {
		const existingJson = await AsyncStorage.getItem(TASKS_KEY);
		const existing: Task[] = existingJson ? JSON.parse(existingJson) : [];

		const newTask: Task = {
			id: Date.now(),
			startDate: getTodayFormateDate(),
			notes: [],
			...task
		};

		const updated = [newTask, ...existing];
		await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(updated));
	} catch (error) {
		console.error('❌ Error saving task:', error);
	}
};

export const updateTaskStatus = async (taskId: number, newStatus: string): Promise<void> => {
  try {
    const json = await AsyncStorage.getItem(TASKS_KEY);
    const tasks: Task[] = json ? JSON.parse(json) : [];

    const updated = tasks.map(task =>
      task.id === taskId ? { ...task, status: newStatus, doneDate: getTodayFormateDate() } : task
    );

    await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('❌ Failed to update task status:', error);
  }
};

export const saveNewExpense = async (
  expense: Omit<Expense, 'id' | 'equipmentID' | 'date'>,
  equipmentID: number
): Promise<void> => {
  try {
    const existingJson = await AsyncStorage.getItem(EXPENSES_KEY);
    const existing: Expense[] = existingJson ? JSON.parse(existingJson) : [];

    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = String(now.getFullYear()).slice(2);

    const newExpense: Expense = {
      id: Date.now(),
      equipmentID,
      date: `${day}.${month}.${year}`,
      ...expense,
    };

    const updated = [newExpense, ...existing];
    await AsyncStorage.setItem(EXPENSES_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('❌ Error saving expense:', error);
  }
};


export const updateTaskNotes = async (
  taskId: number,
  newNote: string
): Promise<Task[] | null> => {
  try {
    const json = await AsyncStorage.getItem(TASKS_KEY);
    const allTasks: Task[] = json ? JSON.parse(json) : [];

    const newNoteObj: Note = {
      id: Date.now(),
      date: getTodayFormateDate(),
      text: newNote.trim(),
      taskID: taskId,
    };

    const updatedTasks = allTasks.map(t =>
      t.id === taskId
        ? { ...t, notes: [newNoteObj, ...t.notes] }
        : t
    );

    await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(updatedTasks));
    return updatedTasks;
  } catch (error) {
    console.error('❌ Failed to update task notes:', error);
    return null;
  }
};

export const getGroupedExpenses = async (
  equipmentID: number
): Promise<GroupedExpenses> => {
  try {
    const json = await AsyncStorage.getItem(EXPENSES_KEY);
    const all: Expense[] = json ? JSON.parse(json) : [];
    const filtered = all.filter(e => e.equipmentID === equipmentID);

    const grouped: GroupedExpenses = {};

    for (const exp of filtered) {
      const [, mm] = exp.date.split('.');
      const month = Number(mm);
      if (!grouped[month]) grouped[month] = { sum: 0, list: [] };
      grouped[month].sum += exp.price;
      grouped[month].list.push(exp);
    }

    return grouped;
  } catch (error) {
    console.error('❌ Failed to get grouped expenses:', error);
    return {};
  }
};

export const getExpensesOfMonth = async (
  equipmentID: number,
  monthIndex: number
): Promise<Expense[]> => {
  try {
    const json = await AsyncStorage.getItem(EXPENSES_KEY);
    const allExpenses: Expense[] = json ? JSON.parse(json) : [];

    return allExpenses.filter(exp => {
      if (exp.equipmentID !== equipmentID) return false;

      const [, mm] = exp.date.split('.');
      return Number(mm) === monthIndex;
    });
  } catch (error) {
    console.error('❌ Error getting monthly expenses:', error);
    return [];
  }
};
