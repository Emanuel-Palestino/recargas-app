import { Colors, Spacing } from "@/constants/theme";
import { Stepper } from "@/components/ui/Stepper";
import { useRechargeStore } from "@/store/rechargeStore";
import { Slot, usePathname } from "expo-router";
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "@/hooks/useTheme";
import { ThemedView } from "@/components/ThemedView";

const normalSteps = [
  { name: "¿A qué número?" },
  { name: "Tipo de recarga" },
  { name: "¿Cuánto quieres recargar?" },
  { name: "Revisa tu recarga" },
];

const scheduledSteps = [
  { name: "Número celular" },
  { name: "Compañía telefónica" },
  { name: "Monto de recarga" },
  { name: "Fecha de recarga" },
  { name: "Resumen" },
];

const normalRouteOrder = [
  "/recharge",
  "/recharge/carrier-selection",
  "/recharge/amount-selection",
  "/recharge/summary",
];

const scheduledRouteOrder = [
  "/recharge",
  "/recharge/carrier-selection",
  "/recharge/amount-selection",
  "/recharge/date-picker",
  "/recharge/summary",
];

export default function RechargeLayout() {
  const safeAreaInsets = useSafeAreaInsets();
  const contentContainerStyle = Platform.select({
    android: {
      paddingTop: safeAreaInsets.top,
      paddingLeft: safeAreaInsets.left,
      paddingRight: safeAreaInsets.right,
    },
  });

  const theme = useTheme();
  const pathname = usePathname();
  const { isScheduledRecharge } = useRechargeStore();

  const routeOrder = isScheduledRecharge ? scheduledRouteOrder : normalRouteOrder;
  const steps = isScheduledRecharge ? scheduledSteps : normalSteps;
  const currentStep = Math.max(0, routeOrder.indexOf(pathname));

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
      <ScrollView
        style={{ flex: 1, backgroundColor: theme.base200 }}
        contentContainerStyle={[{ flexGrow: 1 }, contentContainerStyle]}
        keyboardShouldPersistTaps="handled"
        contentInset={safeAreaInsets}
      >
        <ThemedView style={[styles.container]}>
          <Stepper steps={steps} currentStep={currentStep} />

          <Slot />
        </ThemedView>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    rowGap: Spacing.five,
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.half,
    paddingBottom: Spacing.three,
    justifyContent: "space-between",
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
