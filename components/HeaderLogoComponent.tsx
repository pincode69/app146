
import {
	Image,
	StyleSheet
} from "react-native";
import { ThemedView } from './ThemedView';

export default function HeaderLogoComponent() {
	return (
		<ThemedView style={styles.container}>
			<Image source={require('@/assets/images/content/logo.png')}/>
		</ThemedView>
	)
}

const styles = StyleSheet.create({
    container: {
		alignItems: 'center',
		paddingVertical: 8.5,
		borderBottomWidth: 1,
		borderBottomColor: 'rgba(204, 199, 194, 1)',
    },
})
