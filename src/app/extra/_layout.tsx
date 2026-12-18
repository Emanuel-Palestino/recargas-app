import BackIcon from "@/icons/BackIncon";
import { Spacing } from "@/constants/theme";
import { Stack, useRouter } from "expo-router";
import { Pressable } from "react-native";
import { useTheme } from "@/hooks/useTheme";

export default function ExtraLayout() {
  const colors = useTheme();
  const router = useRouter();

  return (
    <Stack
      screenOptions={{
        headerShadowVisible: false,
        headerStyle: {
          backgroundColor: colors.base200,
        },
        headerTitleStyle: {
          fontWeight: "bold",
          fontSize: 28,
        },
        headerLeft: () => (
          <Pressable
            style={{
              borderRadius: "100%",
              borderWidth: 0,
              borderColor: colors.primary,
              padding: 2,
              marginTop: Spacing.half,
              marginRight: Spacing.two,
            }}
            onPress={() => {
              router.back();
            }}
          >
            <BackIcon width={36} height={36} fill={colors.primary} />
          </Pressable>
        ),
      }}
    >
      <Stack.Screen name="scheduled-recharges" options={{ title: "Recargas Programadas" }} />
      <Stack.Screen
        name="scheduled-recharges/[id]"
        options={{ title: "Detalle de Recarga Programada" }}
      />
      <Stack.Screen
        name="settings"
        options={{
          title: "Ajustes",
        }}
      />
    </Stack>
  );
}
