import { useTheme } from "@/hooks/useTheme";
import { useRef } from "react";
import { Animated, Pressable, StyleSheet, Text } from "react-native";

interface ButtonProps {
  text: string;
  onClick: () => void;
  loading?: boolean;
  disabled?: boolean;
  color?: "primary" | "secondary";
  size?: "md" | "sm";
}

export const Button = ({
  text,
  onClick,
  loading = false,
  disabled = false,
  color = "primary",
  size = "md",
}: ButtonProps) => {
  const theme = useTheme();
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.96,
      useNativeDriver: true,
      speed: 40,
      bounciness: 10,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 40,
      bounciness: 10,
    }).start();
  };

  return (
    <Animated.View
      style={{
        transform: [{ scale }],
        overflow: "hidden",
        borderRadius:
          size === "md"
            ? styles.buttonContainer.borderRadius
            : styles.smallButtonContainer.borderRadius,
      }}
    >
      <Pressable
        android_ripple={{
          color: color === "primary" ? theme.secondary : theme.primary,
          alpha: 0.2,
        }}
        onPress={onClick}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled}
        style={[
          { width: size === "md" ? "100%" : "auto" },
          styles.buttonContainer,
          size === "sm" && styles.smallButtonContainer,
          { backgroundColor: color === "primary" ? theme.primary : theme.base200 },
          { borderWidth: 2, borderColor: theme.primary },
          disabled
            ? {
                backgroundColor: theme.neutralSurface,
                borderColor: theme.neutralSurface,
              }
            : {},
        ]}
      >
        <Text
          style={[
            styles.buttonText,
            size === "sm" && styles.smallButtonText,
            { color: color === "primary" ? theme.onSurfaceText : theme.primary },
            disabled ? { color: theme.neutralText } : {},
          ]}
        >
          {loading ? "Cargando..." : text}
        </Text>
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  buttonContainer: {
    justifyContent: "center",
    alignItems: "center",
    minWidth: 120,
    height: 50,
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 16,
  },
  smallButtonContainer: {
    minWidth: 80,
    height: "auto",
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 12,
  },
  buttonText: {
    fontSize: 16,
    textAlign: "center",
    fontWeight: "bold",
  },
  smallButtonText: {
    fontSize: 14,
    textAlign: "center",
    fontWeight: "bold",
  },
});
