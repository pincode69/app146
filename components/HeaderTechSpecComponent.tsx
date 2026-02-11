
import {
	StyleSheet
} from "react-native";
import { ArrowBackIcon } from "./icons/ArrowBackIcon";
import { ThemedText } from "./ThemedText";
import { ThemedView } from './ThemedView';

export default function HeaderTechSpecComponent() {
	return (
		<ThemedView style={styles.container}>
			<ThemedView style={styles.icon}>
				<ArrowBackIcon></ArrowBackIcon>
			</ThemedView>
			
			<ThemedText style={styles.text}>Add Equipment</ThemedText>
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
