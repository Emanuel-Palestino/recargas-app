import { formatDate, formatPhoneNumber } from "@/utils";
import { DISPLAYED_CARRIER, DISPLAYED_PRODUCT_TYPE } from "@/constants/displayedStrings";
import { Button } from "@/components/ui/Button";
import { scheduleRecharge } from "@/services/recharge";
import { useRechargeStore } from "@/store/rechargeStore";
import { InvalidUsernameError, UsernameNotFoundError } from "@/types/errors";
import { usePreventRemove, useRouter } from "expo-router";
import { useState } from "react";
import { Keyboard, StyleSheet, Text, View } from "react-native";
import { RechargeRequest } from "@/types/Transaction";
import { ScheduledTransactionType } from "@/types/ScheduledTransaction";
import { useTheme } from "@/hooks/useTheme";
import { useAlert } from "@/hooks/useAlert";
import StepScreen from "./_step-screen";
import { ProductDetails, PRODUCTS } from "@/constants/products";
import { Spacing } from "@/constants/theme";
import { ListItem } from "@/components/ui/ListItem";
import ClockIcon from "@/icons/ClockIcon";

export default function ScheduledRechargeSummaryScreen() {
  const { carrier, phoneNumber, amount, recargaType, targetDateTs, resetState } =
    useRechargeStore();
  const router = useRouter();
  const [loading, setLoading] = useState<boolean>(false);
  const colors = useTheme();
  const { AlertContainer, showAlert } = useAlert();

  usePreventRemove(loading, () => {
    // Preventing navigation while loading, but allowing it when not loading
  });

  const handleAlertDismiss = () => {
    resetState();
    router.dismissTo("/recharge");
  };

  const schedule = async () => {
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

      response = await scheduleRecharge({
        type: ScheduledTransactionType.ONE_TIME,
        rechargePayload: request,
        nextExecutionDateIso: new Date(targetDateTs).toISOString(),
      });

      if (response.code === 1) {
        showAlert(
          "Recarga programada exitosamente!",
          "Puedes ver los detalles desde la sección de recargas programadas",
          handleAlertDismiss,
        );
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

  const formatedDay = formatDate(new Date(targetDateTs), false, true);

  return (
    <StepScreen
      footer={
        <Button
          text="Guardar programación"
          onClick={schedule}
          loading={loading}
          disabled={loading}
        />
      }
    >
      <View
        style={[
          styles.summaryContainer,
          {
            backgroundColor: colors.successSurface,
          },
        ]}
      >
        <ClockIcon height={32} width={32} fill={colors.primary} />
        <Text style={{ fontSize: 20, flex: 1 }}>
          Se recargará <Text style={{ fontWeight: "bold" }}>${amount}</Text> al{" "}
          <Text style={{ fontWeight: "bold" }}>{formatPhoneNumber(phoneNumber)}</Text> el día{" "}
          <Text style={{ fontWeight: "bold" }}>{formatedDay}</Text> a las 12:05 a.m.
        </Text>
      </View>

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

      <ListItem justifyContent="space-between">
        <Text style={[styles.label, { color: colors.secondaryText }]}>Tipo</Text>
        <Text style={[styles.value, { color: colors.primaryText }]}>
          {DISPLAYED_PRODUCT_TYPE[recargaType]}
        </Text>
      </ListItem>

      <ListItem justifyContent="space-between">
        <Text style={[styles.label, { color: colors.secondaryText }]}>Recarga</Text>
        <Text style={[styles.value, { color: colors.primaryText }]}>
          ${amount} •{" "}
          {productDetails.unlimitedFreeData
            ? "Datos ilimitados"
            : productDetails.freeDataInMB
              ? `${productDetails.freeDataInMB} MB`
              : `${productDetails.freeDataInGB} GB`}{" "}
          •{" "}
          {productDetails.durationInHours
            ? `${productDetails.durationInHours} horas`
            : `${productDetails.durationInDays} días`}
        </Text>
      </ListItem>

      <ListItem justifyContent="space-between" isLastItem>
        <Text style={[styles.label, { color: colors.secondaryText }]}>Fecha de recarga</Text>
        <Text style={[styles.value, { color: colors.primaryText }]}>{formatedDay}</Text>
      </ListItem>

      <AlertContainer />
    </StepScreen>
  );
}

const styles = StyleSheet.create({
  summaryContainer: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "flex-start",
    gap: Spacing.three,
    padding: Spacing.three,
    borderRadius: Spacing.three,
    marginBottom: Spacing.three,
  },
  label: {
    fontSize: 16,
  },
  value: {
    fontSize: 18,
    fontWeight: "bold",
  },
});
