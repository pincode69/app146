
import HeaderFormComponent from "@/components/HeaderFormComponent";
import { SelectIcon } from "@/components/icons/SelectIcon";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useEquipment } from "@/context/EquipmentContext";
import { Task } from "@/data/Types";
import { saveNewTask } from "@/utils/StorageProcess";
import DateTimePicker from '@react-native-community/datetimepicker';
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    Platform,
    StyleSheet,
    TextInput,
    TouchableOpacity
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const startTask: Omit<Task, 'id' | 'notes' | 'equipmentID' | 'startDate'> = {
    title: '',
    desc: '',
    endDate: '',
    doneDate: '',
    priority: 'high',
    status: 'to do'
}

export default function NewTaskComponent() {
    const [task, setTask] = useState<Omit<Task, 'id' | 'notes' | 'equipmentID' | 'startDate'>>(startTask);
    const [showPicker, setShowPicker] = useState(false);
    const activeEq = useEquipment();
    const router = useRouter();

    const handleDateChange = (event: any, selectedDate?: Date) => {
    
        setShowPicker(false);
        if (selectedDate) {
            const day = String(selectedDate.getDate()).padStart(2, '0');
            const month = String(selectedDate.getMonth() + 1).padStart(2, '0');
            const year = String(selectedDate.getFullYear()).slice(2);
            const formattedDate = `${day}.${month}.${year}`;
            setTask(prev => ({
                ...prev,
                endDate: formattedDate
            }));
        }
    };

    const handleCreate = async () => {
        try {
            if (!task.title.trim()) {
                alert("Task name is required");
                return;
            }

            const equipmentID = activeEq.activeEquipment?.id;

            if (!equipmentID) {
                return console.error('❌ Failed to save task')
            }
            
            await saveNewTask({...task, equipmentID: equipmentID});
            alert('✅ Task saved successfully!');
            setTask(startTask);
        } catch (error) {
            console.error('❌ Failed to save task:', error);
            alert('❌ Failed to save task');
        }

        router.back();
    };

	return (
		<SafeAreaProvider style={styles.container}>
            <SafeAreaView style={styles.safeContainer}>
                <HeaderFormComponent title='Technical Tasks'></HeaderFormComponent>
                <ThemedView style={styles.body}>
                    <ThemedView style={styles.field}>
                        <ThemedText style={styles.label}>Task Name</ThemedText>
                        <TextInput
                            style={styles.input}
                            value={task.title}
                            onChangeText={(text) => setTask({...task, title: text})}
                            placeholder="Enter task"
                        />
                    </ThemedView>

                    <ThemedView style={styles.field}>
                        <ThemedText style={styles.label}>Description</ThemedText>
                        <TextInput
                            style={styles.input}
                            value={task.desc}
                            onChangeText={(text) => setTask({...task, desc: text})}
                            placeholder="Enter task"
                        />
                    </ThemedView>

                    <ThemedView style={styles.field}>
                        <ThemedText style={styles.label}>Priority</ThemedText>
                        <ThemedView style={styles.btns}>
                            <ThemedView style={styles.btnCover}>
                                <TouchableOpacity
                                    style={[styles.btn, task.priority === 'high' && styles.btnActive]}
                                    onPress={() => setTask({...task, priority: 'high'})}
                                >
                                    <ThemedText style={[styles.btnText, task.priority === 'high' && styles.btnTextActive]}>HIGH</ThemedText>
                                </TouchableOpacity>
                            </ThemedView>
                            
                            <ThemedView style={styles.btnCover}>
                                <TouchableOpacity
                                    style={[styles.btn, task.priority === 'low' && styles.btnActive]}
                                    onPress={() => setTask({...task, priority: 'low'})}
                                >
                                    <ThemedText style={[styles.btnText, task.priority === 'low' && styles.btnTextActive]}>LOW</ThemedText>
                                </TouchableOpacity>
                            </ThemedView>

                            <ThemedView style={styles.btnCover}>
                                <TouchableOpacity
                                    style={[styles.btn, task.priority === 'middle' && styles.btnActive]}
                                    onPress={() => setTask({...task, priority: 'middle'})}
                                >
                                    <ThemedText style={[styles.btnText, task.priority === 'middle' && styles.btnTextActive]}>MIDDLE</ThemedText>
                                </TouchableOpacity>
                            </ThemedView>
                        </ThemedView>
                    </ThemedView>

                    <ThemedView style={styles.field}>
                        <ThemedText style={styles.label}>End Date</ThemedText>
                        <TouchableOpacity style={styles.select} onPress={() => setShowPicker(true)}>
                            <ThemedText style={styles.selectText}>
                                {task.endDate || 'Select date'}
                            </ThemedText>
                            <ThemedView style={styles.selectIconCover}>
                                <SelectIcon />
                            </ThemedView>
                        </TouchableOpacity>
                        <ThemedText style={styles.optional}>Optional</ThemedText>
                        {showPicker && (
                            <DateTimePicker
                                value={task.endDate ? new Date(task.endDate) : new Date()}
                                mode="date"
                                display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                                onChange={handleDateChange}
                            />
                        )}
                    </ThemedView>

                </ThemedView>
                <TouchableOpacity style={styles.actionBtn} onPress={handleCreate}>
                    <ThemedText type="defaultSemiBold" style={styles.actionBtnText}>
                        CREATE
                    </ThemedText>
                </TouchableOpacity>
            </SafeAreaView>
        </SafeAreaProvider>
	)
}

const styles = StyleSheet.create({
    container: {
		backgroundColor: '#e5ddd5',
		flex: 1,
	},
	safeContainer: {
		flex: 1,
        flexDirection: 'column',
	},
    body: {
        paddingHorizontal: 16,
        paddingTop: 16,
        gap: 16,
        flex: 1
    },

    field: {
		gap: 6,
	},
	label: {
		lineHeight: 16,
		fontSize: 16,
		color: '#333',
		fontWeight: 500,
		fontFamily: 'SuseMedium'
	},
	input: {
		height: 44,
		borderColor: 'rgba(204, 199, 194, 1)',
		borderWidth: 1,
		borderRadius: 6,
		padding: 12,
		fontSize: 16,
		lineHeight: 20,
		backgroundColor: 'rgba(245, 237, 228, 1)',
	},
    btns: {
        flexDirection: 'row',
        gap: 6
    },
    btnCover: {
        flex: 1,
    },
    btn: {
        
        backgroundColor: 'rgba(132, 132, 132, 0.2)',
        borderWidth: 1,
        borderColor: 'rgba(132, 132, 132, 1)',
        borderRadius: 8,
        paddingVertical: 12,
    },
    btnActive: {
        backgroundColor: 'rgba(34, 34, 34, 1)',
        borderWidth: 1,
        borderColor: 'rgba(34, 34, 34, 1)',
    },
    btnText: {
        color: 'rgba(132, 132, 132, 1)',
        textAlign: 'center'
    },
    btnTextActive: {
        color: 'rgba(255, 255, 255, 1)'
    },

    select: {
		height: 44,
		borderColor: 'rgba(204, 199, 194, 1)',
		borderWidth: 1,
		borderRadius: 6,
		padding: 12,
		fontSize: 16,
		lineHeight: 20,
		justifyContent: 'center',
		backgroundColor: 'rgba(245, 237, 228, 1)',
        position: 'relative'
	},
	selectText: {
		fontSize: 16,
		color: 'rgba(34, 34, 34, 1)',
	},
    selectIconCover: {
        backgroundColor: 'transparent',
        position: 'absolute',
        right: 12
    },
    optional: {
        fontSize: 13,
        lineHeight: 16,
        paddingTop: 6,
        color: 'rgba(105, 100, 96, 1)'
    },

    actionBtn: {
		paddingVertical: 14.5,
		backgroundColor: 'rgba(34, 34, 34, 1)',
		borderRadius: 6,
		marginHorizontal: 16,
		marginTop: 40
	},
	actionBtnText: {
		fontSize: 18,
		lineHeight: 23,
		fontWeight: 600,
		textAlign: 'center',
		color: '#FFF'
	},
})
