
import { useRouter } from "expo-router";
import {
	StyleSheet,
	TouchableOpacity
} from "react-native";
import { ArrowBackIcon } from "./icons/ArrowBackIcon";
import { ThemedText } from "./ThemedText";
import { ThemedView } from './ThemedView';

export default function HeaderExpensesComponent({title}: {title: string}) {
	const router = useRouter();

	return (
		<ThemedView style={styles.container}>
			<TouchableOpacity style={styles.icon} onPress={() => router.push('/(tabs)/expenses')}>
				<ArrowBackIcon></ArrowBackIcon>
			</TouchableOpacity>
			
			<ThemedText style={styles.text}>{title}</ThemedText>
		</ThemedView>
	)
}

const styles = StyleSheet.create({
    container: {
		flexDirection: 'row',
		paddingHorizontal: 16,
		paddingVertical: 12,
		borderBottomWidth: 1,
		borderBottomColor: 'rgba(204, 199, 194, 1)',
		position: 'relative'
    },
	icon: {
		position: 'absolute',
		left: 16,
		top: 8,
		zIndex: 10
	},
	text: {
		flex: 1,
		textAlign: 'center'
	}
})
