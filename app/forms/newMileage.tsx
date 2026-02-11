import HeaderFormComponent from "@/components/HeaderFormComponent";
import { SelectIcon } from "@/components/icons/SelectIcon";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useEquipment } from "@/context/EquipmentContext";
import { updateTechnicalSpecifications } from "@/utils/StorageProcess";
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

const startMileage = {
    value: 0,
    date: ''
};

export default function NewMileageComponent() {
    const [task, setTask] = useState(startMileage);
    const [showPicker, setShowPicker] = useState(false);
    const activeEq = useEquipment();
    const router = useRouter();
    
    const handleDateChange = (event: any, selectedDate?: Date) => {
        setShowPicker(false);
        if (selectedDate) {
            const formatted = selectedDate.toISOString().split('T')[0];
            setTask(prev => ({ ...prev, date: formatted }));
        }
    };

    const handleCreate = async () => {
        try {
            if (!task.date || !task.value) {
                alert("Please enter mileage and date.");
                return;
            }

            const equipmentID = activeEq.activeEquipment?.id;

            if (!equipmentID) {
                console.error('❌ Failed to save task');
                return;
            }

            await updateTechnicalSpecifications(equipmentID, {
                mileage: task.value,
                mileageUpdatedAt: task.date,
            });

            alert("✅ Mileage saved.");
            setTask(startMileage);
            router.back();
        } catch (error) {
            console.error("❌ Error saving mileage:", error);
            alert("❌ Failed to save mileage.");
        }
    };

    return (
        <SafeAreaProvider style={styles.container}>
            <SafeAreaView style={styles.safeContainer}>
                <HeaderFormComponent title='Current Mileage' />
                <ThemedView style={styles.body}>
                    <ThemedView style={styles.field}>
                        <ThemedText style={styles.label}>Mileage</ThemedText>
                        <TextInput
                            style={styles.input}
                            value={String(task.value)}
                            onChangeText={(text) => setTask({...task, value: Number(text)})}
                            placeholder="Enter mileage"
                            keyboardType="numeric"
                        />
                    </ThemedView>

                    <ThemedView style={styles.field}>
                        <ThemedText style={styles.label}>End Date</ThemedText>
                        <TouchableOpacity style={styles.select} onPress={() => setShowPicker(true)}>
                            <ThemedText style={styles.selectText}>
                                {task.date || 'Select date'}
                            </ThemedText>
                            <ThemedView style={styles.selectIconCover}>
                                <SelectIcon />
                            </ThemedView>
                        </TouchableOpacity>
                        <ThemedText style={styles.optional}>Optional</ThemedText>
                        {showPicker && (
                            <DateTimePicker
                                value={task.date ? new Date(task.date) : new Date()}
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
    );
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
