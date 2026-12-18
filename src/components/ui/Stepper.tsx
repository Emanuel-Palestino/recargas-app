import { FC } from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { ThemedView } from "../ThemedView";
import { useTheme } from "@/hooks/useTheme";
import { Spacing } from "@/constants/theme";
import { StepperStep } from "@/types/Stepper";
import BackIcon from "@/icons/BackIncon";
import { useCanGoBack, useRouter } from "expo-router";

interface StepperProps {
  steps: StepperStep[];
  currentStepIndex: number;
}

export const Stepper: FC<StepperProps> = ({ steps, currentStepIndex }) => {
  const colors = useTheme();
  const router = useRouter();

  return (
    <ThemedView style={styles.container}>
      <View style={{ width: "100%", flexDirection: "row", gap: 8 }}>
        {steps.map((step, index) => (
          <View
            key={`step-${index}`}
            style={{
              flex: 1,
              height: 8,
              borderRadius: 20,
              backgroundColor: currentStepIndex >= index ? colors.primary : colors.border100,
            }}
          />
        ))}
      </View>

      <View
        style={{
          width: "100%",
          flexDirection: "row",
          columnGap: 6,
          justifyContent: "flex-start",
          alignItems: "center",
        }}
      >
        {currentStepIndex > 0 && (
          <Pressable
            style={{
              borderRadius: "100%",
              borderWidth: 0,
              borderColor: colors.primary,
              padding: 2,
              marginTop: Spacing.half,
            }}
            onPress={() => {
              router.back();
            }}
          >
            <BackIcon width={36} height={36} fill={colors.primary} />
          </Pressable>
        )}
        <Text style={[styles.stepNameText, { color: colors.primaryText }]}>
          {steps[currentStepIndex]?.label}
        </Text>
      </View>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "column",
    gap: Spacing.two,
    width: "100%",
  },
  stepsInfoText: {
    fontSize: 16,
    fontWeight: "bold",
  },
  stepNameText: {
    fontSize: 28,
    fontWeight: "bold",
  },
});
