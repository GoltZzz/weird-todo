import { View, StyleSheet } from "react-native";
import { IconButton, Text, Card, useTheme } from "react-native-paper";
import { OnboardingProps } from "./onboardngProps";

export default function ThirdOnboardingRoute({ onDone }: OnboardingProps) {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Card style={styles.container}>
        <Card.Content>
          <Text style={styles.title}>Make Every Task Memorable</Text>
          <Text style={styles.text}>
            Forget ordinary lists! Our app adds a unique spark to every to-do.
            With playful reminders and weirdness baked in, you’ll never overlook
            your daily goals—because each task is an experience, not just a
            checkbox.
          </Text>
        </Card.Content>
      </Card>
      <IconButton
        icon={"arrow-right"}
        size={32}
        onPress={onDone}
        mode="contained"
        style={styles.btn}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 30,
  },
  card: {
    width: "100%",
    elevation: 4,
    borderRadius: 16,
    paddingVertical: 24,
    paddingHorizontal: 16,
  },
  title: { fontSize: 30, marginBottom: 20, fontFamily: "Mogra" },
  text: { fontSize: 18, marginBottom: 40, fontFamily: "Mogra" },
  btn: {
    height: 100,
    width: 100,
    padding: 10,
    borderRadius: 100,
  },
});
