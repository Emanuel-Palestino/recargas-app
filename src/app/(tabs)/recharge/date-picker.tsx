import { Button } from "@/components/ui/Button";
import { useRechargeStore } from "@/store/rechargeStore";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { DatetimeInput } from "@/components/ui/DatetimeInput";
import { useTheme } from "@/hooks/useTheme";
import StepScreen from "./_step-screen";
import { Spacing } from "@/constants/theme";
import { DISPLAYED_CARRIER, DISPLAYED_PRODUCT_TYPE } from "@/constants/displayedStrings";
import { formatPhoneNumber } from "@/utils";
import { ListItem } from "@/components/ui/ListItem";
import { RadioButton } from "@/components/ui/RadioButton";
import RightArrowIcon from "@/icons/RightArrow";

export default function DatePickerScreen() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);

  const { phoneNumber, carrier, recargaType, amount, targetDateTs, setTargetDateTs } =
    useRechargeStore();

  const [isDatePickerOpen, setIsDatePickerOpen] = useState<boolean>(false);
  const router = useRouter();

  const colors = useTheme();

  useEffect(() => {
    if (targetDateTs === 0) {
      setTargetDateTs(tomorrow.getTime());
    }
  }, []);

  return (
    <StepScreen
      footer={
        <Button text="Siguiente" onClick={() => router.navigate("/recharge/scheduled-summary")} />
      }
    >
      <Text
        style={{
          fontSize: 16,
          marginBottom: Spacing.four,
          color: colors.primaryText,
        }}
      >
        Para: <Text style={{ fontWeight: "bold" }}>{formatPhoneNumber(phoneNumber)}</Text> •{" "}
        <Text style={{ fontWeight: "bold" }}>{DISPLAYED_CARRIER[carrier]}</Text> •{" "}
        <Text style={{ fontWeight: "bold" }}>{DISPLAYED_PRODUCT_TYPE[recargaType]}</Text> •{" "}
        <Text style={{ fontWeight: "bold" }}>${amount}</Text>
      </Text>

      <Text style={[styles.label, { color: colors.primaryText }]}>Frecuencia:</Text>
      <ListItem isSelected isLastItem>
        <RadioButton isSelected />
        <Text style={{ fontSize: 20, fontWeight: "bold", color: colors.primaryText }}>Una vez</Text>
      </ListItem>
      <View style={{ marginBottom: Spacing.four }} />

      <Text style={[styles.label, { color: colors.primaryText }]}>Fecha:</Text>

      <ListItem
        justifyContent="space-between"
        onPress={() => {
          setIsDatePickerOpen(!isDatePickerOpen);
        }}
        isLastItem
      >
        <Text style={{ fontSize: 18, color: colors.secondaryText }}>Día</Text>
        <View style={{ flexDirection: "row", alignItems: "center", columnGap: Spacing.two }}>
          <DatetimeInput
            value={new Date(targetDateTs)}
            onChange={(date) => setTargetDateTs(date.getTime())}
            inputStyle={{ backgroundColor: "transparent", paddingHorizontal: Spacing.one }}
            inputTextStyle={styles.inputText}
            minDate={tomorrow}
            isOptionalOpen={isDatePickerOpen}
            onOptionalClose={() => setIsDatePickerOpen(false)}
          />
          <RightArrowIcon width={20} height={20} fill={colors.secondaryText} />
        </View>
      </ListItem>
    </StepScreen>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: Spacing.half,
  },
  inputText: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
  },
});
