import HeaderLogoComponent from '@/components/HeaderLogoComponent';
import HeaderTechSpecComponent from '@/components/HeaderTechSpecComponent';
import NewEquipmentFormComponent from '@/components/NewEquipmentFormComponent';
import NewTechnicalSpecificationsFormComponent from '@/components/NewTechSpecificationsFormComponent';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { FormNewEquipment, TechnicalSpecifications } from '@/data/Types';
import { saveNewEquipment } from '@/utils/StorageProcess';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
	StyleSheet,
	TouchableOpacity
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function AddEquipmentScreen() {
	const router = useRouter();
	const [step, setStep] = useState<1 | 2>(1);
	const [equipmentForm, setEquipmentForm] = useState<Omit<FormNewEquipment, 'id' | 'active'>>({
		type: 'Passenger car',
		brand: '',
		model: '',
		serialNumber: '',
		yearOfManufacture: '',
	});
	const [techSpecForm, setTechSpecForm] = useState<Omit<TechnicalSpecifications, 'id' | 'equipmentID'>>({
		mileage: 0,
		fuelType: 'Petrol (Gasoline)',
		engineDisplacement: '',
		registrationNumber: '',
		fuelConsumption: '',
		engineType: '',
	});

	const handleContinue = async () => {
		if (step === 1) {
			setStep(2);
		} else {
			await saveNewEquipment(equipmentForm, techSpecForm);

			router.push('/(tabs)/checklist');
		}
	};
	
  	return (
		<SafeAreaProvider style={styles.container}>
			<SafeAreaView style={styles.safeContainer}>
				{step === 1 ? <HeaderLogoComponent /> : <HeaderTechSpecComponent />}
				
				<ThemedView style={styles.content}>
					<ThemedView style={styles.headerCover}>
						<ThemedText type='title' style={{textAlign: (step === 1 ? 'center' : 'left')}}>
							{step === 1 ? 'ADD EQUIPMENT' : 'TECHNICAL SPECIFICATIONS'}
						</ThemedText>
						{step === 1 && <ThemedText style={styles.subHeader}>Start by adding your first piece of equipment</ThemedText>}
					</ThemedView>
					
					<ThemedView style={styles.formCover}>
						{step === 1 ? (
							<NewEquipmentFormComponent
								form={equipmentForm}
  								onChange={setEquipmentForm}
							/>
						) : (
							<NewTechnicalSpecificationsFormComponent
								form={techSpecForm}
  								onChange={setTechSpecForm}
							/>
						)}
					</ThemedView>
				</ThemedView>
				<TouchableOpacity style={styles.btn} onPress={handleContinue}>
					<ThemedText type="defaultSemiBold" style={styles.btnText}>
						{step === 1 ? 'ADD' : 'CONTINUE'}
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
    	flexDirection: 'column'
	},
	content: {
		paddingTop: 28,
		paddingHorizontal: 16
	},
	headerCover: {
		gap: 8
	},
	subHeader: {
		color: 'rgba(105, 100, 96, 1)',
		textAlign: 'center'
	},

	formCover: {
		paddingTop: 27
	},

	btn: {
		paddingVertical: 14.5,
		backgroundColor: 'rgba(34, 34, 34, 1)',
		borderRadius: 6,
		marginHorizontal: 16,
		marginTop: 40
	},
	btnText: {
		fontSize: 18,
		lineHeight: 23,
		fontWeight: 600,
		textAlign: 'center',
		color: '#FFF'
	},
});
