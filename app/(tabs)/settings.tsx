import { ArrowRightIcon } from '@/components/icons/ArrowRightIcon';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useEquipment } from '@/context/EquipmentContext';
import { distanceOptions, volumeOptions } from '@/data/Data';
import { DistanceType, FormNewEquipment, VolumeType } from '@/data/Types';
import { updateEquipmentDistanceType, updateEquipmentVolumeType } from '@/utils/EquipmentUtils';
import { getAllEquipment } from '@/utils/StorageProcess';
import { useActionSheet } from '@expo/react-native-action-sheet';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  StyleSheet,
  TouchableOpacity
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';


export default function SettingsScreen() {
  const router = useRouter();
  const activeEq = useEquipment();
  const [equipmentList, setEquipmentList] = useState<FormNewEquipment[]>([]);
  const [selectedDistance, setSelectedDistance] = useState<DistanceType>('KM');
  const [selectedVolume, setSelectedVolume] = useState<VolumeType>('L');
  const { showActionSheetWithOptions } = useActionSheet();

  useEffect(() => {
  const fetchData = async () => {
    const allEquipments = await getAllEquipment();
    setEquipmentList(allEquipments);

    if (activeEq.activeEquipment) {
      setSelectedDistance(activeEq.activeEquipment.distanceType || 'KM');
      setSelectedVolume(activeEq.activeEquipment.volumeType || 'L');
    }
  };

  fetchData();
}, [activeEq.activeEquipment]);


  const handleEquipmentChange = (equipment: FormNewEquipment) => {
    activeEq.setActiveEquipment(equipment);
  };

  const openEquipmentsPicker = () => {
    const options = equipmentList.map(eq => `${eq.brand} ${eq.model}`);
    options.push('Add Equipment');
    options.push('Cancel');

    const cancelButtonIndex = options.length - 1;
    const addEquipmentIndex = options.length - 2;

    showActionSheetWithOptions(
      {
        title: 'Change Equipment',
        message: 'Manage your equipment',
        options,
        cancelButtonIndex,
      },
      (buttonIndex) => {
        if (buttonIndex === cancelButtonIndex) return;
        if (buttonIndex === addEquipmentIndex) {
          router.push('/addEquipment');
        } else {
          if (buttonIndex !== undefined && buttonIndex < equipmentList.length) {
            const selected = equipmentList[buttonIndex];
            handleEquipmentChange(selected);
          }
        }
      }
    );
  };

  const openDistancePicker = () => {
    const options = [...distanceOptions, 'Cancel'];
    const cancelButtonIndex = options.length - 1;

    showActionSheetWithOptions(
      {
        title: 'Select Distance Unit',
        options,
        cancelButtonIndex,
      },
      (buttonIndex) => {
        if (buttonIndex !== undefined && buttonIndex < distanceOptions.length) {
          updateDistanceType(options[buttonIndex] === 'kilometers (KM)' ? 'KM' : 'M');
        }
      }
    );
  };

  const openVolumePicker = () => {
    const options = [...volumeOptions, 'Cancel'];
    const cancelButtonIndex = options.length - 1;

    showActionSheetWithOptions(
      {
        title: 'Select Volume Unit',
        options,
        cancelButtonIndex,
      },
      (buttonIndex) => {
        if (buttonIndex !== undefined && buttonIndex < volumeOptions.length) {
          updateVolumeType(options[buttonIndex] === 'Liters (L)' ? 'L' : 'g');
        }
      }
    );
  };

  const updateDistanceType = async (newDistance: DistanceType) => {
    setSelectedDistance(newDistance);

    if (!activeEq.activeEquipment) return;

    const updatedList = await updateEquipmentDistanceType(
      equipmentList,
      activeEq.activeEquipment.id,
      newDistance
    );

    setEquipmentList(updatedList);

    activeEq.setActiveEquipment({
      ...activeEq.activeEquipment,
      distanceType: newDistance,
    });
  };

  const updateVolumeType = async (newVolume: VolumeType) => {
    setSelectedVolume(newVolume);

    if (!activeEq.activeEquipment) return;

    const updatedList = await updateEquipmentVolumeType(
      equipmentList,
      activeEq.activeEquipment.id,
      newVolume
    );

    setEquipmentList(updatedList);

    activeEq.setActiveEquipment({
      ...activeEq.activeEquipment,
      volumeType: newVolume,
    });
  };

  return (
    <SafeAreaProvider style={styles.container}>
      <SafeAreaView style={styles.safeContainer}>
        <ThemedText type="title">Settings</ThemedText>

        <ThemedText style={styles.equipment}>
          {activeEq.activeEquipment?.brand} {activeEq.activeEquipment?.model}
        </ThemedText>

        <TouchableOpacity style={styles.item} onPress={openEquipmentsPicker}>
          <ThemedText>Change Equipment</ThemedText>
          <ArrowRightIcon />
        </TouchableOpacity>

        <TouchableOpacity style={styles.item} onPress={openDistancePicker}>
          <ThemedText>Distance</ThemedText>
          <ThemedView style={styles.right}>
            <ThemedText style={{textTransform: 'capitalize'}}>{selectedDistance}</ThemedText>
            <ArrowRightIcon />
          </ThemedView>
        </TouchableOpacity>

        <TouchableOpacity style={styles.item} onPress={openVolumePicker}>
          <ThemedText>Volume</ThemedText>
          <ThemedView style={styles.right}>
            <ThemedText>{selectedVolume}</ThemedText>
            <ArrowRightIcon />
          </ThemedView>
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
    paddingHorizontal: 16
	},
  equipment: {
    marginTop: 8,
    marginBottom: 16,
    color: 'rgba(105, 100, 96, 1)'
  },
  item: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(245, 237, 228, 1)',
    borderWidth: 1,
    borderColor: 'rgba(204, 199, 194, 1)',
    borderRadius: 8,
    marginBottom: 8
  },
  right: {
    flexDirection: 'row',
    gap: 8,
    backgroundColor: 'transparent'
  },

  modalOverlay: {
		flex: 1,
		justifyContent: 'flex-end',
		backgroundColor: 'rgba(0, 0, 0, 0.3)',
	},
	modalContent: {
		backgroundColor: '#fff',
		paddingTop: 16,
		paddingBottom: 32,
		borderTopLeftRadius: 16,
		borderTopRightRadius: 16,
	},
	modalTitle: {
		fontSize: 16,
		fontWeight: '500',
		textAlign: 'center',
		marginBottom: 8,
	},
	modalButtons: {
		flexDirection: 'row',
		justifyContent: 'space-around',
		marginTop: 12,
	},
	modalCancel: {
		fontSize: 16,
		color: 'red',
	},
	modalConfirm: {
		fontSize: 16,
		color: 'blue',
		fontWeight: 'bold',
	},
  equipmentItem: {

  },
  addButton: {

  },
  addText: {

  }
});
