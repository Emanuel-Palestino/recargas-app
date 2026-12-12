import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { Carrier } from "@/types/Carriers";
import { useRef } from "react";
import { Animated, Image, Pressable, StyleSheet } from "react-native";

interface CarrierButtonProps {
  onSelect: (carrier: Carrier) => void;
  image: any;
  value: Carrier;
  selected?: boolean;
}

export const CarrierButton = ({ onSelect, image, value, selected = false }: CarrierButtonProps) => {
  const colors = useTheme();
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.97,
      useNativeDriver: true,
      speed: 50,
      bounciness: 10,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 50,
      bounciness: 10,
    }).start();
  };

  return (
    <Animated.View
      style={{
        transform: [{ scale }],
        flexBasis: "31.8%",
        flexShrink: 0,
      }}
    >
      <Pressable
        style={[
          styles.button,
          {
            backgroundColor: selected ? colors.secondary : colors.base100,
            outlineWidth: selected ? 3 : Spacing.half,
            outlineColor: selected ? colors.primary : colors.border200,
            opacity: selected ? 1 : 0.75,
          },
        ]}
        onPress={() => onSelect(value)}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
      >
        {/* Select image from assets folder */}
        <Image source={image} style={styles.image} />
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  button: {
    padding: 12,
    margin: 3,
    borderRadius: Spacing.three,
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: 100,
    height: 32,
    resizeMode: "contain",
  },
});
