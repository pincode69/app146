import { fuelTypes } from '@/data/Data';
import { FuelType, TechnicalSpecifications } from '@/data/Types';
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
	View,
} from 'react-native';
import { ThemedText } from './ThemedText';
import { ThemedView } from './ThemedView';

export default function NewTechnicalSpecificationsFormComponent({ form, onChange }: {
	form: Omit<TechnicalSpecifications, 'id' | 'equipmentID'>;
	onChange: (updated: Omit<TechnicalSpecifications, 'id' | 'equipmentID'>) => void;
}) {
	const [isFuelPickerVisible, setFuelPickerVisible] = useState(false);
	const [tempFuelType, setTempFuelType] = useState<FuelType>(form.fuelType);

	const handleChange = (key: keyof Omit<TechnicalSpecifications, 'id' | 'equipmentID'>, value: string | FuelType) => {
		const updated = {
			...form,
			[key]: value,
		};
		onChange(updated);
	};

	const openFuelPicker = () => {
		if (Platform.OS === 'ios') {
			ActionSheetIOS.showActionSheetWithOptions(
				{
					title: 'Fuel Type',
					message: 'Select fuel type',
					options: [...fuelTypes, 'Cancel'],
					cancelButtonIndex: fuelTypes.length,
				},
				(selectedIndex) => {
					if (selectedIndex !== undefined && selectedIndex < fuelTypes.length) {
						handleChange('fuelType', fuelTypes[selectedIndex]);
					}
				}
			);
		} else {
			setTempFuelType(form.fuelType);
			setFuelPickerVisible(true);
		}
	};

	return (
		<ThemedView style={styles.container}>
			{/* Fuel Type Picker */}
			<ThemedView style={styles.field}>
				<ThemedText style={styles.label}>Fuel Type</ThemedText>
				<TouchableOpacity style={styles.select} onPress={openFuelPicker}>
					<ThemedText style={styles.selectText}>
						{form.fuelType || 'Select fuel type'}
					</ThemedText>
				</TouchableOpacity>
			</ThemedView>

			{/* Other Fields */}
			<ThemedView style={styles.field}>
				<ThemedText style={styles.label}>Mileage</ThemedText>
				<TextInput
					style={styles.input}
					value={String(form.mileage || 0)}
					onChangeText={(text) => handleChange('mileage', text)}
					placeholder="Enter mileage"
					keyboardType="numeric"
				/>
			</ThemedView>

			<ThemedView style={styles.field}>
				<ThemedText style={styles.label}>Engine Displacement</ThemedText>
				<TextInput
					style={styles.input}
					value={form.engineDisplacement}
					onChangeText={(text) => handleChange('engineDisplacement', text)}
					placeholder="Enter engine displacement"
				/>
			</ThemedView>

			<ThemedView style={styles.field}>
				<ThemedText style={styles.label}>Engine Type</ThemedText>
				<TextInput
					style={styles.input}
					value={form.engineType}
					onChangeText={(text) => handleChange('engineType', text)}
					placeholder="Enter engine type"
				/>
			</ThemedView>

			<ThemedView style={styles.field}>
				<ThemedText style={styles.label}>Fuel Consumption</ThemedText>
				<TextInput
					style={styles.input}
					value={form.fuelConsumption}
					onChangeText={(text) => handleChange('fuelConsumption', text)}
					placeholder="Enter fuel consumption"
				/>
			</ThemedView>

			<ThemedView style={styles.field}>
				<ThemedText style={styles.label}>Registration Number</ThemedText>
				<TextInput
					style={styles.input}
					value={form.registrationNumber}
					onChangeText={(text) => handleChange('registrationNumber', text)}
					placeholder="Enter registration number"
				/>
			</ThemedView>

			{/* Android Fuel Picker Modal */}
			{Platform.OS === 'android' && (
				<Modal
					visible={isFuelPickerVisible}
					transparent
					animationType="slide"
				>
					<View style={styles.modalOverlay}>
						<View style={styles.modalContent}>
							<ThemedText style={styles.modalTitle}>Select Fuel Type</ThemedText>
							<Picker
								selectedValue={tempFuelType}
								onValueChange={(itemValue: FuelType) => setTempFuelType(itemValue)}
							>
								{fuelTypes.map((type) => (
									<Picker.Item label={type} value={type} key={type} />
								))}
							</Picker>
							<View style={styles.modalButtons}>
								<Pressable onPress={() => setFuelPickerVisible(false)}>
									<ThemedText style={styles.modalCancel}>Cancel</ThemedText>
								</Pressable>
								<Pressable
									onPress={() => {
										handleChange('fuelType', tempFuelType);
										setFuelPickerVisible(false);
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
		fontWeight: '500',
		fontFamily: 'SuseMedium',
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
	},
	selectText: {
		fontSize: 16,
		color: 'rgba(34, 34, 34, 1)',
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
