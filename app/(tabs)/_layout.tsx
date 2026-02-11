import CustomTabBar from '@/components/CustomTabBar';
import { EquipmentProvider } from '@/context/EquipmentContext';
import { Tabs } from 'expo-router';
import React from 'react';

export default function TabLayout() {
	return (
		<EquipmentProvider>
			<Tabs
				tabBar={props => <CustomTabBar {...props} />}
				screenOptions={{
					headerShown: false,
				}}
			>
				<Tabs.Screen name="checklist" options={{ title: 'Checklist' }} />
				<Tabs.Screen name="expenses" options={{ title: 'Expenses' }} />
				<Tabs.Screen name="review" options={{ title: 'Review' }} />
				<Tabs.Screen name="settings" options={{ title: 'Settings' }} />
			</Tabs>
		</EquipmentProvider>
	);
}
