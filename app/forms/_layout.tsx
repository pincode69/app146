import { EquipmentProvider } from '@/context/EquipmentContext';
import { Stack } from 'expo-router';
import React from 'react';

export default function TabLayout() {
	return (
		<EquipmentProvider>
			<Stack
				screenOptions={{
					headerShown: false,
				}}
			>
      		</Stack>
		</EquipmentProvider>
	);
}
