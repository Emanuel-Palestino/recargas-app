import { Colors } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { useRef } from "react";
import { Animated, Pressable, StyleSheet, Text } from "react-native";

interface ButtonProps {
  text: string;
  onClick: () => void;
  loading?: boolean;
  disabled?: boolean;
  color?: "primary" | "secondary";
}

export const Button = ({
  text,
  onClick,
  loading = false,
  disabled = false,
  color = "primary",
}: ButtonProps) => {
  const theme = useTheme();
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.98,
      useNativeDriver: true,
      speed: 20,
      bounciness: 10,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 20,
      bounciness: 10,
    }).start();
  };

  return (
    <Pressable
      onPress={onClick}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled}
      style={{ width: "100%" }}
    >
      <Animated.View
        style={[
          styles.buttonContainer,
          { transform: [{ scale }] },
          disabled && styles.buttonDisabledContainer,
          { backgroundColor: color === "primary" ? theme.primary : theme.base200 },
          { borderWidth: 2, borderColor: theme.primary },
        ]}
      >
        <Text
          style={[
            styles.buttonText,
            { color: color === "primary" ? theme.onSurfaceText : theme.primary },
          ]}
        >
          {loading ? "Cargando..." : text}
        </Text>
      </Animated.View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  buttonContainer: {
    justifyContent: "center",
    alignItems: "center",
    minWidth: 120,
    height: 50,
    backgroundColor: Colors.light.primary,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 16,
  },
  buttonText: {
    fontSize: 16,
    textAlign: "center",
  },
  buttonDisabledContainer: {
    opacity: 0.5,
  },
  buttonSmContainer: {
    minWidth: 80,
    height: "auto",
  },
  buttonSmText: {
    fontSize: 14,
  },
  buttonLgContainer: {
    minWidth: 150,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  buttonLgText: {
    fontSize: 18,
  },
  buttonSecondaryContainer: {
    backgroundColor: Colors.light.secondary,
  },
});
