import { ThemedView } from "@/components/ThemedView";
import { ListItem } from "@/components/ui/ListItem";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import RightArrowIcon from "@/icons/RightArrow";
import ScheduledRechargesIcon from "@/icons/ScheduledRechargesIcon";
import SettingsIcon from "@/icons/SettingsIcon";
import { Href, useRouter } from "expo-router";
import { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type FeatureItem = {
  title: string;
  icon: ReactNode;
  route: Href;
};

export default function Index() {
  const router = useRouter();
  const colors = useTheme();

  const FEATURES_LIST: FeatureItem[] = [
    {
      title: "Recargas programadas",
      icon: <ScheduledRechargesIcon width={26} height={26} fill={colors.primary} />,
      route: "/extra/scheduled-recharges",
    },
    {
      title: "Ajustes",
      icon: <SettingsIcon width={26} height={26} fill={colors.primary} />,
      route: "/extra/settings",
    },
  ];

  return (
    <ThemedView style={[styles.container, { backgroundColor: colors.base200 }]}>
      <SafeAreaView style={styles.safeArea}>
        <Text style={{ fontSize: 28, fontWeight: "bold", marginBottom: Spacing.three }}>
          Más opciones
        </Text>
        {FEATURES_LIST.map((feature, index) => (
          <ListItem
            key={index}
            onPress={() => router.navigate(feature.route)}
            justifyContent="space-between"
            isLastItem={index === FEATURES_LIST.length - 1}
          >
            <View style={{ flexDirection: "row", alignItems: "center", gap: Spacing.three }}>
              <View
                style={{
                  backgroundColor: colors.successSurface,
                  padding: Spacing.three,
                  borderRadius: 100,
                }}
              >
                {feature.icon}
              </View>
              <Text
                style={[
                  {
                    fontWeight: "bold",
                    fontSize: 18,
                  },
                ]}
              >
                {feature.title}
              </Text>
            </View>
            <RightArrowIcon width={24} height={24} fill={colors.border200} />
          </ListItem>
        ))}
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    justifyContent: "center",
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
  },
});
