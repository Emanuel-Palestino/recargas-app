import { StyleSheet, Text, View } from "react-native";
import { useRechargeStore } from "@/store/rechargeStore";
import { ProductDetails, PRODUCTS } from "@/constants/products";
import { DISPLAYED_CARRIER, DISPLAYED_PRODUCT_TYPE } from "@/constants/displayedStrings";
import { useRouter } from "expo-router";
import { Button } from "@/components/ui/Button";
import { useTheme } from "@/hooks/useTheme";
import { useAlert } from "@/hooks/useAlert";
import { Spacing } from "@/constants/theme";
import { formatPhoneNumber } from "@/utils";
import { ListItem } from "@/components/ui/ListItem";
import { RadioButton } from "@/components/ui/RadioButton";
import StepScreen from "./_step-screen";

export default function AmountSelection() {
  const { phoneNumber, carrier, recargaType, amount, setAmount, isScheduledRecharge } =
    useRechargeStore();
  const router = useRouter();
  const colors = useTheme();
  const { AlertContainer, showAlert } = useAlert();

  const availableProducts = (
    PRODUCTS[carrier].products as Record<string, Record<number, ProductDetails>>
  )[recargaType];

  const handleAmountChange = (value: number) => {
    setAmount(Number(value));
  };

  const handleNextStep = () => {
    if (amount === 0) {
      showAlert("Error", "Por favor, selecciona un monto de recarga");
      return;
    }
    if (isScheduledRecharge) {
      router.navigate("/recharge/date-picker");
    } else {
      router.navigate("/recharge/summary");
    }
  };

  return (
    <StepScreen footer={<Button text="Siguiente" onClick={handleNextStep} />}>
      <Text
        style={{
          fontSize: 16,
          marginBottom: Spacing.three,
          color: colors.primaryText,
        }}
      >
        Para: <Text style={{ fontWeight: "bold" }}>{formatPhoneNumber(phoneNumber)}</Text> •{" "}
        <Text style={{ fontWeight: "bold" }}>{DISPLAYED_CARRIER[carrier]}</Text> •{" "}
        <Text style={{ fontWeight: "bold" }}>{DISPLAYED_PRODUCT_TYPE[recargaType]}</Text>{" "}
      </Text>

      {Object.entries(availableProducts).map(([productAmount, productDetails], index) => (
        <ListItem
          key={productAmount}
          onPress={() => handleAmountChange(parseInt(productAmount))}
          isSelected={parseInt(productAmount) === amount}
          isLastItem={index === Object.entries(availableProducts).length - 1}
        >
          <RadioButton isSelected={parseInt(productAmount) === amount} />
          <View style={{ flex: 1 }}>
            <Text
              style={{
                fontSize: 24,
                fontWeight: "bold",
                color: colors.primaryText,
                letterSpacing: 1,
                marginBottom: 1,
              }}
            >
              ${productAmount}
              <Text
                style={{
                  fontSize: 17,
                  letterSpacing: 0,
                  color: colors.secondaryText,
                }}
              >
                {`  •  `}
                {productDetails.durationInHours
                  ? `${productDetails.durationInHours} horas`
                  : `${productDetails.durationInDays} días`}
                {`  •  `}
                {productDetails.unlimitedFreeData
                  ? "Datos ilimitados"
                  : productDetails.freeDataInMB
                    ? `${productDetails.freeDataInMB} MB libres`
                    : `${productDetails.freeDataInGB} GB libres`}
              </Text>
            </Text>

            <Text style={{ fontSize: 14, color: colors.secondaryText }}>
              {productDetails.extraDetails}
            </Text>
          </View>
        </ListItem>
      ))}

      <AlertContainer />
    </StepScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flex: 1,
  },
  picker: {
    height: 48,
    padding: 0,
    borderRadius: 10,
    justifyContent: "center",
    marginBottom: 12,
  },
  benefits: {
    fontSize: 18,
  },
  stepperActionsContainer: {
    rowGap: 10,
    width: "100%",
  },
});
