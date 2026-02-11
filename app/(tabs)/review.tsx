import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useEquipment } from '@/context/EquipmentContext';
import { FormNewEquipment, TechnicalSpecifications } from '@/data/Types';
import { getAllEquipment, getAllTechSpecs } from '@/utils/StorageProcess';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function ReviewScreen() {
  const [equipment, setEquipment] = useState<FormNewEquipment | null>(null);
  const [techSpecs, setTechSpecs] = useState<TechnicalSpecifications | null>(null);
  const activeEq = useEquipment();

  useEffect(() => {
    const fetchData = async () => {
      if (!activeEq.activeEquipment?.id) return;

      const allEquipments = await getAllEquipment();
      const allTechSpecs = await getAllTechSpecs();

      const foundEquipment = allEquipments.find(
        eq => eq.id === activeEq.activeEquipment!.id
      );
      const foundTechSpec = allTechSpecs.find(
        spec => spec.equipmentID === activeEq.activeEquipment!.id
      );

      setEquipment(foundEquipment ?? null);
      setTechSpecs(foundTechSpec ?? null);
    };

    fetchData();
  }, [activeEq.activeEquipment]);

  return (
    <SafeAreaProvider style={styles.container}>
      <SafeAreaView style={styles.safeContainer}>
        <ThemedText type="title">REVIEW</ThemedText>

        {equipment && techSpecs ? (
          <ScrollView
            style={styles.list}
            contentContainerStyle={{gap: 8, marginTop: 16}}
            showsVerticalScrollIndicator={false}
          >
            {equipment.brand ? (
              <ThemedView style={styles.field}>
                <ThemedText style={styles.label}>Brand</ThemedText>
                <ThemedText style={styles.value} type="subtitle">
                  {equipment.brand}
                </ThemedText>
              </ThemedView>
            ) : null}

            {equipment.model ? (
              <ThemedView style={styles.field}>
                <ThemedText style={styles.label}>Model</ThemedText>
                <ThemedText style={styles.value} type="subtitle">
                  {equipment.model}
                </ThemedText>
              </ThemedView>
            ) : null}

            {techSpecs.mileage !== undefined ? (
              <ThemedView style={styles.field}>
                <ThemedText style={styles.label}>Vehicle mileage</ThemedText>
                <ThemedView style={styles.miles}>
                  <ThemedText style={styles.value} type="subtitle">
                    {techSpecs.mileage} {activeEq.activeEquipment?.distanceType ?? 'Km'}
                  </ThemedText>
                  {Boolean(techSpecs.mileageUpdatedAt) ? (<ThemedText style={styles.milesDates}>{techSpecs.mileageUpdatedAt}</ThemedText>) : null}
                </ThemedView>
                
              </ThemedView>
            ) : null}


            {(equipment.yearOfManufacture || techSpecs.registrationNumber) && (
              <ThemedView style={styles.row}>
                {equipment.yearOfManufacture ? (
                  <ThemedView style={styles.halfField}>
                    <ThemedText style={styles.label}>Year of manufacture</ThemedText>
                    <ThemedText style={styles.value} type="subtitle">
                      {equipment.yearOfManufacture}
                    </ThemedText>
                  </ThemedView>
                ) : null}

                {techSpecs.registrationNumber ? (
                  <ThemedView style={styles.halfField}>
                    <ThemedText style={styles.label}>Registration number</ThemedText>
                    <ThemedText style={styles.value} type="subtitle">
                      {techSpecs.registrationNumber}
                    </ThemedText>
                  </ThemedView>
                ) : null}
              </ThemedView>
            )}
            

            {(techSpecs.fuelType || techSpecs.fuelConsumption) && (
              <ThemedView style={styles.row}>
                {techSpecs.fuelType ? (
                  <ThemedView style={styles.halfField}>
                    <ThemedText style={styles.label}>Fuel type</ThemedText>
                    <ThemedText style={styles.value} type="subtitle">
                      {techSpecs.fuelType}
                    </ThemedText>
                  </ThemedView>
                ) : null}

                {techSpecs.fuelConsumption ? (
                  <ThemedView style={styles.halfField}>
                    <ThemedText style={styles.label}>Fuel consumption</ThemedText>
                    <ThemedText style={styles.value} type="subtitle">
                      {techSpecs.fuelConsumption}
                    </ThemedText>
                  </ThemedView>
                ) : null}
              </ThemedView>
            )}
            

            {techSpecs.engineDisplacement ? (
              <ThemedView style={styles.field}>
                <ThemedText style={styles.label}>Engine displacement</ThemedText>
                <ThemedText style={styles.value} type="subtitle">
                  {techSpecs.engineDisplacement}
                </ThemedText>
              </ThemedView>
            ) : null}

            {techSpecs.engineType ? (
              <ThemedView style={styles.field}>
                <ThemedText style={styles.label}>Engine type</ThemedText>
                <ThemedText style={styles.value} type="subtitle">
                  {techSpecs.engineType}
                </ThemedText>
              </ThemedView>
            ) : null}

            {equipment.serialNumber ? (
              <ThemedView style={styles.field}>
                <ThemedText style={styles.label}>Serial number</ThemedText>
                <ThemedText style={styles.value} type="subtitle">
                  {equipment.serialNumber}
                </ThemedText>
              </ThemedView>
            ) : null}
          </ScrollView>
        ) : (
          <ThemedText style={{ marginTop: 24 }}>No active equipment found.</ThemedText>
        )}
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
    paddingHorizontal: 16
	},
  list: {
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  field: {
    backgroundColor: '#2c2c2c',
    borderRadius: 10,
    padding: 16,
    gap: 8
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  halfField: {
    flex: 1,
    backgroundColor: '#2c2c2c',
    borderRadius: 10,
    padding: 12,
  },
  label: {
    color: 'rgba(132, 132, 132, 1)',
  },
  value: {
    color: '#fff',
    lineHeight: 25
  },

  miles: {
    flexDirection: 'row',
    backgroundColor: 'transparent',
    justifyContent: 'space-between'
  },
  milesDates: {
    fontSize: 10,
    lineHeight: 13,
    color: 'rgba(132, 132, 132, 1)',
    paddingVertical: 4,
    paddingHorizontal: 6,
    borderWidth: 1,
    borderColor: 'rgba(132, 132, 132, 1)',
    borderRadius: 2
  }
});
