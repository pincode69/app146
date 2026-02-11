import HeaderExpensesComponent from "@/components/HeaderExpensesComponent";
import { ThemedText } from "@/components/ThemedText";
import { useEquipment } from "@/context/EquipmentContext";
import { months } from "@/data/Data";
import { Expense } from "@/data/Types";
import { getExpensesOfMonth } from "@/utils/StorageProcess";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
    FlatList,
    StyleSheet,
    View
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function TaskDetailsComponent() {
    const router = useRouter();
    const { id } = useLocalSearchParams();
    const activeEq = useEquipment();
    const [filteredExpenses, setFilteredExpenses] = useState<Expense[]>([]);

    useEffect(() => {
        const load = async () => {
        if (!activeEq.activeEquipment?.id || !id) return;

        const allExpenses = await getExpensesOfMonth(activeEq.activeEquipment.id, Number(id));
        
        const filtered = allExpenses.filter((exp: Expense) => {
            const parts = exp.date.split('.');
            if (parts.length !== 3) return false;

            const month = parts[1];
            return month === String(id).padStart(2, '0'); 
        });

        setFilteredExpenses(filtered);
        };

        load();
    }, [id, activeEq.activeEquipment]);

    return (
        <SafeAreaProvider style={styles.container}>
            <SafeAreaView style={styles.safeContainer}>
                <HeaderExpensesComponent title={months[Number(id) - 1]}></HeaderExpensesComponent>

                <FlatList
                    data={filteredExpenses}
                    keyExtractor={(item: Expense) => item.id.toString()}
                    contentContainerStyle={{ gap: 8, padding: 16 }}
                    ListEmptyComponent={
                    <ThemedText>No expenses for this month</ThemedText>
                    }
                    renderItem={({ item }: {item: Expense}) => (
                    <View style={styles.row}>
                        <View style={styles.itemInfo}>
                            <ThemedText style={styles.expTitle}>{item.title}</ThemedText>
                            <ThemedText style={styles.date}>{item.date}</ThemedText>
                        </View>
                        
                        <ThemedText type="defaultSemiBold" style={styles.sum}>${item.price.toFixed(2)}</ThemedText>
                        
                    </View>
                    )}
                />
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
    	flexDirection: 'column'
    },
    titleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },

    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(204, 199, 194, 1)',
    },
    itemInfo: {
        gap: 2
    },
    expTitle: {
        
    },
    sum: {
        fontSize: 14,
    },
    date: {
        fontSize: 10,
        lineHeight: 13,
        color: 'rgba(132, 132, 132, 1)',
    },
})
