import { Stack } from "expo-router";

export default function RechargeStack() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="recharge/success" />
      <Stack.Screen name="extra" />
    </Stack>
  );
}
