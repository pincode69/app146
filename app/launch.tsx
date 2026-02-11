import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { Image, StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function LaunchScreen() {
  const router = useRouter();

  const handleApp = async () => {
    await AsyncStorage.setItem("wasOnLaunch", "true");
    router.replace("/addEquipment");
  };

  return (
    <SafeAreaProvider style={styles.container}>
      <SafeAreaView style={styles.safeContainer}>
        <ThemedView style={styles.info}>
          <Image
            style={styles.logo}
            source={require("@/assets/images/content/plane.png")}
          />
          <ThemedView style={styles.header}>
            <ThemedText type="title" style={styles.black}>
              TAKE
            </ThemedText>
            <ThemedText type="title" style={styles.orange}>
              CONTROL
            </ThemedText>
          </ThemedView>
          <ThemedView style={styles.header}>
            <ThemedText type="title" style={styles.black}>
              OF YOUR
            </ThemedText>
            <ThemedText type="title" style={styles.orange}>
              EQUIPMENT
            </ThemedText>
          </ThemedView>
          <ThemedText style={styles.desc}>
            This app helps you keep track of everything related to your
            equipment — maintenance, repairs, expenses, and reminders — all in
            one place. No accounts, no cloud, no complexity. Just you and your
            equipment.
          </ThemedText>
        </ThemedView>

        <TouchableOpacity style={styles.btn} onPress={handleApp}>
          <ThemedText type="defaultSemiBold" style={styles.btnText}>
            CONTINUE
          </ThemedText>
        </TouchableOpacity>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#e5ddd5",
  },
  background: {
    flex: 1,
    width: "100%",
    position: "relative",
  },
  safeContainer: {
    flex: 1,
    flexDirection: "column",
  },
  info: {
    flex: 1,
    paddingTop: 40,
    backgroundColor: "transparent",
  },
  btn: {
    paddingVertical: 14.5,
    backgroundColor: "rgba(34, 34, 34, 1)",
    borderRadius: 6,
    marginHorizontal: 16,
  },
  btnText: {
    fontSize: 18,
    lineHeight: 23,
    fontWeight: 600,
    textAlign: "center",
    color: "#FFF",
  },
  logo: {
    marginBottom: 62,
    alignSelf: "center",
  },
  header: {
    flexDirection: "row",
    gap: 8,
    paddingHorizontal: 16,
  },
  black: {},
  orange: {
    color: "rgba(219, 146, 76, 1)",
  },
  desc: {
    marginTop: 16,
    paddingHorizontal: 16,
  },
  point: {
    color: "rgba(200, 69, 69, 1)",
    fontSize: 40,
    lineHeight: 44,
  },
});
