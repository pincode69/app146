import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useEquipment } from '@/context/EquipmentContext';
import { months } from '@/data/Data';
import { getGroupedExpenses } from '@/utils/StorageProcess';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { BarChart } from 'react-native-gifted-charts';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function ExpensesScreen() {
  const activeEq = useEquipment();
  const [grouped, setGrouped] = useState<Record<number, { sum: number }>>({});
  const router = useRouter();
  const allSum = Object.values(grouped).reduce((acc, cur) => acc + cur.sum, 0);

  useFocusEffect(
    useCallback(() => {
      const load = async () => {
        if (!activeEq.activeEquipment?.id) return;
        const result = await getGroupedExpenses(activeEq.activeEquipment.id);
        setGrouped(result);
      };
      load();
    }, [activeEq.activeEquipment?.id])
  );

  return (
    <SafeAreaProvider style={styles.container}>
      <SafeAreaView style={styles.safeContainer}>
        <ThemedView style={styles.titleContainer}>
          <ThemedText type="title">EXPENSES</ThemedText>
        </ThemedView>
        <ThemedView style={styles.chartCover}>
          <ThemedText style={styles.allSum} type="defaultSemiBold">${allSum.toFixed(2)}</ThemedText>
          <BarChart
            barWidth={14}
            initialSpacing={10}
            spacing={8}
            noOfSections={4}
            barBorderTopLeftRadius={2}
            barBorderTopRightRadius={2}
            dashWidth={5}
            dashGap={3}
            rulesColor='rgba(159, 164, 188, 0.1)'
            frontColor="rgba(255, 255, 255, 1)"
            data={Array.from({ length: 12 }, (_, index) => {
              const monthIndex = index + 1;
              const item = grouped[monthIndex];

              return {
                value: item?.sum || 0,
                label: months[index].slice(0, 2),
              };
            })}
            yAxisTextStyle={{ fontSize: 12, lineHeight: 15, color: 'rgba(132, 132, 132, 1)' }}
            xAxisLabelTextStyle={{ fontSize: 12, lineHeight: 15, color: 'rgba(132, 132, 132, 1)' }}
            xAxisColor={'transparent'}
            yAxisThickness={0}
            xAxisThickness={1}            
          />
        </ThemedView>
        <FlatList
            data={months.map((m, i) => ({ month: m, index: i + 1 }))}
            keyExtractor={(item) => item.index.toString()}
            contentContainerStyle={{ gap: 8, padding: 16 }}
            renderItem={({ item }) => (
              <TouchableOpacity style={styles.row} onPress={() => (router.push(`/(tabs)/expenses/${item.index}`))}>
                <ThemedText style={styles.month}>{item.month}</ThemedText>
                <ThemedText style={styles.sum}>
                  ${grouped[item.index]?.sum?.toFixed(2) || '0.00'}
                </ThemedText>
              </TouchableOpacity>
            )}
          />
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
    	flexDirection: 'column'
	},
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: 'rgba(204, 199, 194, 1)',
    borderRadius: 8,
    backgroundColor: 'rgba(245, 237, 228, 1)'
  },
  month: {
    fontSize: 16,
  },
  sum: {
    fontSize: 16,
    fontWeight: '600',
  },

  chartCover: {
    marginTop: 20,
    backgroundColor: 'rgba(34, 34, 34, 1)',
    marginHorizontal: 16,
    borderRadius: 14,
    padding: 16
  },
  allSum: {
    color: 'rgba(255, 255, 255, 1)',
    fontSize: 20,
    lineHeight: 25,
    marginBottom: 12
  }
});
