import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import React, { useState } from 'react';
import { Pressable, StyleSheet, TouchableOpacity } from 'react-native';

import { BlurView } from 'expo-blur';
import { useRouter } from 'expo-router';
import { AddEqBtnIcon } from './icons/AddEqBtnIcon';
import { ChecklistIcon } from './icons/ChecklistIcon';
import { ExpensesIcon } from './icons/ExpensesIcon';
import { ReviewIcon } from './icons/ReviewIcon';
import { SettingsIcon } from './icons/SettingsIcon';
import { ThemedText } from './ThemedText';
import { ThemedView } from './ThemedView';

export default function CustomTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
	const [menuVisible, setMenuVisible] = useState(false);
    const router = useRouter();

	const handleNavigate = (route: string) => {
		setMenuVisible(false);
        router.push(`/forms/${route}` as any)
	};

    const renderMenuItem = (name: string, index: number) => {
        const isFocused = state.index === index;

        const iconColor = isFocused ? 'rgba(219, 146, 76, 1)' : 'rgba(132, 132, 132, 1)';
        const onPress = () => navigation.navigate(name as never);

        const IconComponent =
            name === 'checklist' ? ChecklistIcon :
            name === 'expenses' ? ExpensesIcon :
            name === 'review' ? ReviewIcon :
            name === 'settings' ? SettingsIcon : null;

        return (
            <TouchableOpacity
                style={styles.tabButton}
                onPress={onPress}
            >
                {IconComponent && <IconComponent color={iconColor} />}
                <ThemedText style={[styles.text, {color: iconColor}]}>{name}</ThemedText>
            </TouchableOpacity>
        );
    }

	return (
		<>
            {menuVisible && (
                <BlurView
                    intensity={8}
                    tint="light"
                    style={styles.overlayBlur}
                >
                    <Pressable style={styles.overlay} onPress={() => setMenuVisible(false)}>
                    <ThemedView style={styles.menu}>
                            <TouchableOpacity onPress={() => handleNavigate('newTask')} style={styles.menuItem}>
                                <ThemedText style={styles.menuText}>Technical Tasks</ThemedText>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => handleNavigate('newExpenses')} style={styles.menuItem}>
                                <ThemedText style={styles.menuText}>Expenses</ThemedText>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => handleNavigate('newMileage')} style={styles.menuItem}>
                                <ThemedText style={styles.menuText}>Current Mileage</ThemedText>
                            </TouchableOpacity>
                        </ThemedView>
                    </Pressable>
                </BlurView>
			)}

			<ThemedView style={styles.tabBar}>
                <ThemedView style={[styles.tabItem, {paddingTop: 6}]}>
                    {renderMenuItem('checklist', 0)}
                </ThemedView>

                <ThemedView style={[styles.tabItem, {paddingTop: 6}]}>
                    {renderMenuItem('expenses', 1)}
                </ThemedView>

                <ThemedView style={styles.tabItem}>
                    <TouchableOpacity onPress={() => setMenuVisible(!menuVisible)} style={styles.centerButton}>
                        <AddEqBtnIcon isOpen={menuVisible} />
                    </TouchableOpacity>
                </ThemedView>

                <ThemedView style={[styles.tabItem, {paddingTop: 6}]}>
                    {renderMenuItem('review', 2)}
                </ThemedView>

                <ThemedView style={[styles.tabItem, {paddingTop: 6}]}>
                    {renderMenuItem('settings', 3)}
                </ThemedView>
			</ThemedView>
		</>
	);
}

const styles = StyleSheet.create({
	tabBar: {
		flexDirection: 'row',
		justifyContent: 'space-around',
        paddingTop: 4,
        paddingHorizontal: 16,
		height: 76,
		backgroundColor: 'rgba(34,34,34,1)',
	},

    tabItem: {
		flex: 1,
		justifyContent: 'center',
		alignItems: 'center',
        backgroundColor: 'transparent'
	},

	tabButton: {
		flex: 1,
		alignItems: 'center',
	},

    text: {
        fontSize: 10,
        textTransform: 'uppercase'
    },

	centerButton: {
        flex: 1,
        flexDirection: 'row',
	},

	overlay: {
		...StyleSheet.absoluteFillObject,
		backgroundColor: 'rgba(0,0,0,0.5)',
		justifyContent: 'flex-end',
	},
    overlayBlur: {
        ...StyleSheet.absoluteFillObject,
    },

	menu: {
        backgroundColor: 'transparent',
        gap: 4,
        paddingHorizontal: 16,
        marginBottom: 84
	},

	menuItem: {
		backgroundColor: 'rgba(34, 34, 34, 1)',
        borderWidth: 1,
        borderColor: 'rgba(56, 56, 56, 1)',
        borderRadius: 6,
        paddingVertical: 16,
		alignItems: 'center',
	},

    menuText: {
		color: '#fff',
		fontSize: 18,
	},
});
