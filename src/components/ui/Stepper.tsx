import { FC } from "react";
import { View, Text, StyleSheet } from "react-native";
import { ThemedView } from "../ThemedView";
import { useTheme } from "@/hooks/useTheme";
import { Spacing } from "@/constants/theme";

interface StepperProps {
  steps: { name: string }[];
  currentStep: number;
}

export const Stepper: FC<StepperProps> = ({ steps, currentStep }) => {
  const colors = useTheme();

  const totalSteps = steps.length;

  return (
    <ThemedView style={styles.container}>
      <Text style={[styles.stepsInfoText, { color: colors.neutralText }]}>
        Paso {currentStep + 1} de {totalSteps}
      </Text>

      <View style={{ width: "100%", flexDirection: "row", gap: 6 }}>
        {steps.map((step, index) => (
          <View
            key={`step-${index}`}
            style={{
              flex: 1,
              height: 10,
              borderRadius: 20,
              backgroundColor: currentStep >= index ? colors.primary : colors.border100,
            }}
          />
        ))}
      </View>

      <View style={{ width: "100%" }}>
        <Text style={styles.stepNameText}>{steps[currentStep].name}</Text>
      </View>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "column",
    gap: Spacing.one,
    width: "100%",
  },
  stepsInfoText: {
    fontSize: 16,
    fontWeight: "bold",
  },
  stepNameText: {
    fontSize: 32,
    fontWeight: "bold",
  },
});
