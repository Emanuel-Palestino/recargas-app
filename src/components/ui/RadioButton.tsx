import { useTheme } from "@/hooks/useTheme";
import { FC } from "react";
import { StyleSheet, View } from "react-native";

type RadioButtonProps = {
  isSelected: boolean;
};

export const RadioButton: FC<RadioButtonProps> = ({ isSelected }) => {
  const colors = useTheme();

  return (
    <View style={[styles.outer, { borderColor: colors.primary }]}>
      {isSelected && <View style={[styles.inner, { backgroundColor: colors.primary }]} />}
    </View>
  );
};

const styles = StyleSheet.create({
  outer: {
    height: 24,
    width: 24,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  inner: {
    height: 12,
    width: 12,
    borderRadius: 6,
  },
});
