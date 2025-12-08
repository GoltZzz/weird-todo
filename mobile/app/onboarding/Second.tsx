import { View, StyleSheet } from "react-native";
import { IconButton, Text, Card, useTheme } from "react-native-paper";
import { OnboardingProps } from "./onboardngProps";

export default function SecondOnboardingRoute({ onDone }: OnboardingProps) {
  const { colors } = useTheme();
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.title}>Unleash Your Chaos</Text>
          <Text style={styles.text}>
            Why settle for boring? With Weird Todo, your daily tasks become a
            playground for madness and creativity. Embrace the unexpected, keep
            track of what matters (and what doesn’t!), and let every checklist
            bring a little spark of weirdness to your routine.
          </Text>
        </Card.Content>
      </Card>
      <IconButton
        icon={"arrow-right"}
        size={50}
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
    borderRadius: 100,
    marginTop: 20,
  },
});
