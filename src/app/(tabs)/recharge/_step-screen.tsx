import { ReactNode } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Spacing } from "@/constants/theme";

interface StepScreenProps {
  children: ReactNode;
  footer: ReactNode;
}

export default function StepScreen({ children, footer }: StepScreenProps) {
  return (
    <View style={styles.root}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>

      <View style={styles.footer}>{footer}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingTop: Spacing.one,
    paddingBottom: Spacing.two,
  },
  footer: {
    rowGap: 10,
    width: "100%",
    paddingTop: Spacing.two,
  },
});
