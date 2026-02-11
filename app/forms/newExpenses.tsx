
import HeaderFormComponent from "@/components/HeaderFormComponent";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useEquipment } from "@/context/EquipmentContext";
import { Expense } from "@/data/Types";
import { saveNewExpense } from "@/utils/StorageProcess";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    StyleSheet,
    TextInput,
    TouchableOpacity
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const startMileage: Omit<Expense, 'id' | 'equipmentID' | 'date'> = {
    title: '',
    price: 0
}

export default function NewExpensesComponent() {
    const [task, setTask] = useState<Omit<Expense, 'id' | 'equipmentID' | 'date'>>(startMileage);
    const activeEq = useEquipment();
    const router = useRouter();

    const handleCreate = async () => {
		try {
			if (!task.title.trim() || task.price <= 0) {
				alert("Please enter valid item and price.");
				return;
			}

            const equipmentID = activeEq.activeEquipment?.id;

            if (!equipmentID) {
                return console.error('❌ Failed to save task')
            }

			await saveNewExpense(task, equipmentID);
			alert("✅ Expense saved.");
			setTask(startMileage);
		} catch (error) {
			console.error("❌ Error saving expense:", error);
			alert("❌ Failed to save expense.");
		}

        router.back();
	};

	return (
		<SafeAreaProvider style={styles.container}>
            <SafeAreaView style={styles.safeContainer}>
                <HeaderFormComponent title='Current mileage'></HeaderFormComponent>
                <ThemedView style={styles.body}>
                    <ThemedView style={styles.field}>
                        <ThemedText style={styles.label}>Item</ThemedText>
                        <TextInput
                            style={styles.input}
                            value={task.title}
                            onChangeText={(text) => setTask({...task, title: text})}
                            placeholder="Enter task"
                        />
                    </ThemedView>

                    <ThemedView style={styles.field}>
                        <ThemedText style={styles.label}>Price</ThemedText>
                        <TextInput
                            style={styles.input}
                            value={String(task.price)}
                            onChangeText={(text) => setTask({...task, price: Number(text)})}
                            placeholder="Enter task"
                        />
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
