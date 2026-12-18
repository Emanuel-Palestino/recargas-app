import { Colors, Spacing } from "@/constants/theme";
import { Stepper } from "@/components/ui/Stepper";
import { useRechargeStore } from "@/store/rechargeStore";
import { Slot, useFocusEffect, usePathname } from "expo-router";
import { KeyboardAvoidingView, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "@/hooks/useTheme";
import { ThemedView } from "@/components/ThemedView";
import { StepperStep } from "@/types/Stepper";
import { useCallback, useState } from "react";

type RechargeProcessStep = StepperStep & {
  isScheduledStep: boolean;
};

const steps: RechargeProcessStep[] = [
  { label: "¿A qué número?", route: "/recharge", isScheduledStep: false },
  {
    label: "Tipo de recarga",
    route: "/recharge/recharge-type",
    isScheduledStep: false,
  },
  {
    label: "¿Cuánto vas a recargar?",
    route: "/recharge/amount-selection",
    isScheduledStep: false,
  },
  { label: "Revisa tu recarga", route: "/recharge/summary", isScheduledStep: false },
  { label: "¿Cada cuánto?", route: "/recharge/date-picker", isScheduledStep: true },
  { label: "Revisa tu programación", route: "/recharge/scheduled-summary", isScheduledStep: true },
];

export default function RechargeLayout() {
  const safeAreaInsets = useSafeAreaInsets();
  const theme = useTheme();

  const pathname = usePathname();
  const { isScheduledRecharge, currentStepIndex, setCurrentStepIndex } = useRechargeStore();
  const [filteredSteps, setFilteredSteps] = useState<RechargeProcessStep[]>(steps);

  useFocusEffect(
    useCallback(() => {
      setFilteredSteps(steps.filter((step) => isScheduledRecharge || !step.isScheduledStep));

      const index: number = Math.max(
        0,
        filteredSteps.findIndex((step) => step.route === pathname),
      );
      setCurrentStepIndex(index);
      return () => {};
    }, [isScheduledRecharge, pathname]),
  );

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: theme.base200 }} behavior="padding">
      <ThemedView
        style={[
          styles.container,
          {
            paddingTop: styles.container.paddingTop + safeAreaInsets.top,
            paddingBottom: styles.container.paddingBottom,
            paddingLeft: styles.container.paddingHorizontal + safeAreaInsets.left,
            paddingRight: styles.container.paddingHorizontal + safeAreaInsets.right,
          },
        ]}
      >
        <Stepper steps={filteredSteps} currentStepIndex={currentStepIndex} />

        <Slot />
      </ThemedView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    rowGap: Spacing.two,
    paddingHorizontal: Spacing.three,
    paddingTop: 0,
    paddingBottom: Spacing.three - Spacing.one,
  },
  scheduledBadge: {
    alignSelf: "center",
    backgroundColor: Colors.light.secondary,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.one,
    borderRadius: 99,
    marginTop: Spacing.two,
  },
});
