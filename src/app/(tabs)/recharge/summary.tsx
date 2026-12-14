import { formatPhoneNumber } from "@/utils";
import { DISPLAYED_CARRIER, DISPLAYED_PRODUCT_TYPE } from "@/constants/displayedStrings";
import { Button } from "@/components/ui/Button";
import { recharge, scheduleRecharge } from "@/services/recharge";
import { useRechargeStore } from "@/store/rechargeStore";
import { InvalidUsernameError, UsernameNotFoundError } from "@/types/errors";
import { useFocusEffect, usePreventRemove, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { Keyboard, StyleSheet, Text } from "react-native";
import { RechargeRequest } from "@/types/Transaction";
import { ScheduledTransactionType } from "@/types/ScheduledTransaction";
import { useTheme } from "@/hooks/useTheme";
import { useAlert } from "@/hooks/useAlert";
import StepScreen from "./_step-screen";
import { ProductDetails, PRODUCTS } from "@/constants/products";
import { Spacing } from "@/constants/theme";
import { ListItem } from "@/components/ui/ListItem";

export default function RechargeSummary() {
  const {
    carrier,
    phoneNumber,
    amount,
    recargaType,
    isScheduledRecharge,
    setIsScheduledRecharge,
    targetDateTs,
    resetState,
  } = useRechargeStore();
  const router = useRouter();
  const [loading, setLoading] = useState<boolean>(false);
  const colors = useTheme();
  const { AlertContainer, showAlert } = useAlert();

  usePreventRemove(loading, () => {
    // Preventing navigation while loading, but allowing it when not loading
  });

  useFocusEffect(
    useCallback(() => {
      setIsScheduledRecharge(false);
    }, []),
  );

  const recargar = async () => {
    setLoading(true);
    Keyboard.dismiss();

    try {
      const request: RechargeRequest = {
        phone: phoneNumber,
        amount: amount,
        carrier: carrier,
        productType: recargaType,
      };

      let response;
      if (isScheduledRecharge) {
        response = await scheduleRecharge({
          type: ScheduledTransactionType.ONE_TIME,
          rechargePayload: request,
          nextExecutionDateIso: new Date(targetDateTs).toISOString(),
        });
      } else {
        response = await recharge(request);
      }

      if (response.code === 1) {
        router.navigate(
          `/recharge/success?phoneNumber=${phoneNumber}&carrier=${carrier}&amount=${amount}&rechargeType=${recargaType}`,
        );
        resetState();
      } else if (response.code === 2) {
        showAlert("Error", "Número de celular inválido");
      } else {
        showAlert("Error", response.message);
      }
    } catch (err) {
      if (err instanceof UsernameNotFoundError) {
        showAlert(
          "Error",
          "No se encontró el nombre de usuario. Por favor, ingrese su nombre de usuario en la pantalla de ajustes.",
        );
      } else if (err instanceof InvalidUsernameError) {
        showAlert(
          "Error",
          "Nombre de usuario inválido. Por favor, ingrese un nombre de usuario válido en la pantalla de ajustes.",
        );
      } else {
        console.log(err);
        showAlert("Error", "Error al procesar la recarga");
      }
    } finally {
      setLoading(false);
    }
  };

  const productDetails = (
    PRODUCTS[carrier].products as Record<string, Record<number, ProductDetails>>
  )[recargaType][amount];

  if (!productDetails) {
    return null;
  }

  return (
    <StepScreen
      footer={
        <>
          <Button text="Recargar ahora" onClick={recargar} loading={loading} disabled={loading} />
          <Button
            text="Programar esta recarga"
            color="secondary"
            onClick={() => {
              setIsScheduledRecharge(true);
              router.navigate("/recharge/date-picker");
            }}
            disabled={loading}
          />
        </>
      }
    >
      <Text
        style={[
          {
            fontSize: 42,
            fontWeight: "bold",
            color: colors.primaryText,
            marginTop: Spacing.two,
            marginBottom: Spacing.two,
          },
        ]}
      >
        ${amount}
      </Text>

      <Text
        style={{
          fontSize: 18,
          fontWeight: "bold",
          color: colors.primaryText,
        }}
      >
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
      <Text
        style={{
          fontSize: 16,
          color: colors.secondaryText,
          marginBottom: Spacing.five,
        }}
      >
        {productDetails.extraDetails}
      </Text>

      <ListItem justifyContent="space-between">
        <Text style={[styles.label, { color: colors.secondaryText }]}>Número</Text>
        <Text style={[styles.value, { color: colors.primaryText }]}>
          {formatPhoneNumber(phoneNumber)}
        </Text>
      </ListItem>

      <ListItem justifyContent="space-between">
        <Text style={[styles.label, { color: colors.secondaryText }]}>Compañía</Text>
        <Text style={[styles.value, { color: colors.primaryText }]}>
          {DISPLAYED_CARRIER[carrier]}
        </Text>
      </ListItem>

      <ListItem justifyContent="space-between" isLastItem>
        <Text style={[styles.label, { color: colors.secondaryText }]}>Tipo</Text>
        <Text style={[styles.value, { color: colors.primaryText }]}>
          {DISPLAYED_PRODUCT_TYPE[recargaType]}
        </Text>
      </ListItem>

      <AlertContainer />
    </StepScreen>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: 16,
  },
  value: {
    fontSize: 18,
    fontWeight: "bold",
  },
});
