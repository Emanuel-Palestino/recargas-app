import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { StyleSheet, Text, TextInput, TextInputProps, View, ViewStyle } from "react-native";

interface InputProps extends Omit<TextInputProps, "style" | "keyboardType"> {
  label: string;
  type?: "text" | "number";
  size?: "md" | "lg";
  containerStyle?: ViewStyle;
}

export const Input = ({
  label,
  type = "text",
  size = "md",
  containerStyle,
  ...rest
}: InputProps) => {
  const colors = useTheme();

  return (
    <View style={[styles.container, containerStyle]}>
      <Text style={[styles.label, { color: colors.primaryText }]}>{label}</Text>
      <TextInput
        {...rest}
        keyboardType={type === "number" ? "numeric" : "default"}
        style={[
          size === "md" ? styles.input : styles.largeInput,
          {
            backgroundColor: colors.base100,
            color: colors.primaryText,
            borderColor: colors.border200,
          },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: Spacing.one,
    marginBottom: Spacing.three,
  },
  label: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: Spacing.half,
  },
  input: {
    height: 52,
    borderRadius: 16,
    paddingHorizontal: Spacing.three - Spacing.one,
    fontSize: 20,
    fontWeight: "normal",
    borderWidth: 2,
  },
  largeInput: {
    height: 64,
    borderRadius: 16,
    paddingHorizontal: Spacing.three,
    fontSize: 30,
    fontWeight: "bold",
    borderWidth: 2,
  },
});
