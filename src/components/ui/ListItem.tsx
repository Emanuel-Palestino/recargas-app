import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { FC } from "react";
import { TouchableHighlight, View } from "react-native";

type ListItemProps = {
  onPress?: () => void;
  isSelected?: boolean;
  isLastItem?: boolean;
  includeTopBorder?: boolean;
  justifyContent?:
    "flex-start" | "flex-end" | "center" | "space-between" | "space-around" | "space-evenly";
  children: React.ReactNode;
};

export const ListItem: FC<ListItemProps> = ({
  isSelected = false,
  onPress,
  isLastItem = false,
  includeTopBorder = false,
  justifyContent,
  children,
}) => {
  const colors = useTheme();

  return (
    <TouchableHighlight
      activeOpacity={0.9}
      underlayColor={colors.successSurface}
      style={{
        paddingHorizontal: 0,
        paddingVertical: Spacing.half,
        borderBottomWidth: 0.5,
        borderTopWidth: includeTopBorder ? 0.5 : 0,
        borderBottomColor: !isLastItem ? colors.border200 : colors.base200,
        borderTopColor: includeTopBorder ? colors.border200 : colors.base200,
      }}
      onPress={onPress}
    >
      <View
        style={{
          flexDirection: "row",
          columnGap: Spacing.three - Spacing.one,
          alignItems: "center",
          justifyContent: justifyContent || "flex-start",
          paddingHorizontal: 10,
          paddingVertical: 12,
          paddingRight: Spacing.one,
          borderRadius: Spacing.three,
          borderWidth: 2.5,
          borderColor: isSelected ? colors.primary : "transparent",
          backgroundColor: isSelected ? colors.successSurface : "transparent",
        }}
      >
        {children}
      </View>
    </TouchableHighlight>
  );
};
