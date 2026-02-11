import { equipmentTypes } from '@/data/Data';
import { EquipmentType, FormNewEquipment } from '@/data/Types';
import { Picker } from '@react-native-picker/picker';
import { useState } from 'react';
import {
	ActionSheetIOS,
	Modal,
	Platform,
	Pressable,
	StyleSheet,
	TextInput,
	TouchableOpacity,
	View
} from 'react-native';
import { ThemedText } from './ThemedText';
import { ThemedView } from './ThemedView';
import { SelectIcon } from './icons/SelectIcon';

type Props = {
	form: Omit<FormNewEquipment, 'id' | 'active'>,
	onChange: (updatedForm: Omit<FormNewEquipment, 'id' | 'active'>) => void
}

export default function NewEquipmentFormComponent({ form, onChange } : Props) {
	const [equipment, setEquipment] = useState<Omit<FormNewEquipment, 'id' | 'active'>>(form);
	const [isPickerVisible, setPickerVisible] = useState(false);
	const [tempSelectedType, setTempSelectedType] = useState<EquipmentType>(equipment.type);

	const handleChange = (key: keyof Omit<FormNewEquipment, 'id'>, value: string | EquipmentType) => {
		const updated = {
			...equipment,
			[key]: value,
		};
		setEquipment(updated);
		onChange(updated);
	};

	const openTypePicker = () => {
		if (Platform.OS === 'ios') {
			ActionSheetIOS.showActionSheetWithOptions(
				{
					title: 'Equipment type',
					message: 'What kind of equipment are you adding?',
					options: [...equipmentTypes, 'Cancel'],
					cancelButtonIndex: equipmentTypes.length,
				},
				(selectedIndex) => {
					if (selectedIndex !== undefined && selectedIndex < equipmentTypes.length) {
						handleChange('type', equipmentTypes[selectedIndex]);
					}
				}
			);
		} else {
			setTempSelectedType(equipment.type);
			setPickerVisible(true);
		}
	};

	return (
		<ThemedView style={styles.container}>
			<ThemedView style={styles.field}>
				<ThemedText style={styles.label}>Equipment Type</ThemedText>
				<TouchableOpacity style={styles.select} onPress={openTypePicker}>
					<ThemedText style={styles.selectText}>
						{equipment.type || 'Select type'}
					</ThemedText>
					<ThemedView style={styles.selectIconCover}>
						<SelectIcon />
					</ThemedView>
				</TouchableOpacity>
			</ThemedView>

			<ThemedView style={styles.field}>
				<ThemedText style={styles.label}>Brand</ThemedText>
				<TextInput
					style={styles.input}
					value={equipment.brand}
					onChangeText={(text) => handleChange('brand', text)}
					placeholder="Enter brand"
				/>
			</ThemedView>

			<ThemedView style={styles.field}>
				<ThemedText style={styles.label}>Model</ThemedText>
				<TextInput
					style={styles.input}
					value={equipment.model}
					onChangeText={(text) => handleChange('model', text)}
					placeholder="Enter model"
				/>
			</ThemedView>

			<ThemedView style={styles.field}>
				<ThemedText style={styles.label}>Serial Number</ThemedText>
				<TextInput
					style={styles.input}
					value={equipment.serialNumber}
					onChangeText={(text) => handleChange('serialNumber', text)}
					placeholder="Enter serial number"
				/>
			</ThemedView>

			<ThemedView style={styles.field}>
				<ThemedText style={styles.label}>Year of Manufacture</ThemedText>
				<TextInput
					style={styles.input}
					value={equipment.yearOfManufacture}
					onChangeText={(text) => handleChange('yearOfManufacture', text)}
					placeholder="Enter year"
					keyboardType="numeric"
				/>
			</ThemedView>

			{/* ANDROID MODAL PICKER */}
			{Platform.OS === 'android' && (
				<Modal
					visible={isPickerVisible}
					transparent
					animationType="slide"
				>
					<View style={styles.modalOverlay}>
						<View style={styles.modalContent}>
							<ThemedText style={styles.modalTitle}>Select Equipment Type</ThemedText>
							<Picker
								selectedValue={tempSelectedType}
								onValueChange={(itemValue: EquipmentType) => {
									setTempSelectedType(itemValue);
								}}
							>
								{equipmentTypes.map((type) => (
									<Picker.Item label={type} value={type} key={type} />
								))}
							</Picker>
							<View style={styles.modalButtons}>
								<Pressable onPress={() => setPickerVisible(false)}>
									<ThemedText style={styles.modalCancel}>Cancel</ThemedText>
								</Pressable>
								<Pressable
									onPress={() => {
										handleChange('type', tempSelectedType);
										setPickerVisible(false);
									}}
								>
									<ThemedText style={styles.modalConfirm}>Done</ThemedText>
								</Pressable>
							</View>
						</View>
					</View>
				</Modal>
			)}
		</ThemedView>
	);
}

const styles = StyleSheet.create({
	container: {
		gap: 16,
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
});
