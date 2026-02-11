
import { useRouter } from "expo-router";
import {
	StyleSheet,
	TouchableOpacity
} from "react-native";
import { ArrowBackIcon } from "./icons/ArrowBackIcon";
import { PlusIcon } from "./icons/PlusIcon";
import { ThemedText } from "./ThemedText";
import { ThemedView } from './ThemedView';

type HeaderTaskDetailsProps = {
  onAddNotePress: () => void;
};

export default function HeaderTaskDetailsComponent({ onAddNotePress }: HeaderTaskDetailsProps) {
	const router = useRouter();
		
	return (
		<ThemedView style={styles.container}>
			<TouchableOpacity style={styles.icon} onPress={() => {router.push('/(tabs)/checklist')}}>
				<ArrowBackIcon></ArrowBackIcon>
			</TouchableOpacity>
			
			<ThemedText type="defaultSemiBold" style={styles.text}>Details</ThemedText>

			<TouchableOpacity onPress={onAddNotePress} style={styles.noteBtn}>
				<PlusIcon></PlusIcon>
				<ThemedText style={styles.noteText}>Note</ThemedText>
			</TouchableOpacity>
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
		position: 'relative',
		height: 44
    },
	icon: {
		position: 'absolute',
		left: 16,
		top: 8,
		zIndex: 10
	},
	text: {
		flex: 1,
		textAlign: 'center',
		lineHeight: 20
	},
	noteBtn: {
		position: 'absolute',
		right: 16,
		top: 12,
		flexDirection: 'row',
		gap: 4,
		alignItems: 'center'
	},
	noteText: {
		lineHeight: 20
	}
})
