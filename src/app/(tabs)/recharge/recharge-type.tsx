import { Button } from "@/components/ui/Button";
import { ListItem } from "@/components/ui/ListItem";
import { DISPLAYED_CARRIER, DISPLAYED_PRODUCT_TYPE } from "@/constants/displayedStrings";
import { PRODUCTS } from "@/constants/products";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import RightArrowIcon from "@/icons/RightArrow";
import { useRechargeStore } from "@/store/rechargeStore";
import { BaitProductType, TelcelProductType } from "@/types/Carriers";
import { formatPhoneNumber } from "@/utils";
import { useRouter } from "expo-router";
import { Text, View } from "react-native";
import StepScreen from "./_step-screen";

export default function RechargeTypeScreen() {
  const { phoneNumber, carrier, recargaType, setRecargaType } = useRechargeStore();
  const colors = useTheme();
  const router = useRouter();

  const handleSelectRechargeType = (value: TelcelProductType | BaitProductType) => {
    setRecargaType(value);
    router.navigate("/recharge/amount-selection");
  };

  const productTypesKeys = Object.keys(PRODUCTS[carrier].productTypes) as (
    TelcelProductType | BaitProductType
  )[];

  return (
    <StepScreen footer={<></>}>
      <Text
        style={{
          fontSize: 16,
          marginBottom: Spacing.three,
          color: colors.primaryText,
        }}
      >
        Para: <Text style={{ fontWeight: "bold" }}>{formatPhoneNumber(phoneNumber)}</Text> •{" "}
        <Text style={{ fontWeight: "bold" }}>{DISPLAYED_CARRIER[carrier]}</Text>{" "}
      </Text>

      {productTypesKeys.map((value, index) => (
        <ListItem
          key={value}
          onPress={() => handleSelectRechargeType(value)}
          justifyContent="space-between"
          isLastItem={index === productTypesKeys.length - 1}
        >
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 24, fontWeight: "bold", color: colors.primaryText }}>
              {DISPLAYED_PRODUCT_TYPE[value]}
            </Text>
            <Text style={{ fontSize: 15, color: colors.secondaryText }}>
              {(PRODUCTS[carrier].productTypes as Record<string, string>)[value]}
            </Text>
          </View>
          <RightArrowIcon width={24} height={24} fill={colors.primaryText} />
        </ListItem>
      ))}
    </StepScreen>
  );
}
