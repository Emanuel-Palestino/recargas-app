import { Button } from "@/components/ui/Button";
import { useRechargeStore } from "@/store/rechargeStore";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useTheme } from "@/hooks/useTheme";
import { useAlert } from "@/hooks/useAlert";
import { sanitizePhoneNumber } from "@/utils";
import { useContacts } from "@/hooks/useContacts";
import {
  ContactsPermissionDeniedError,
  SelectedContactHasNoPhoneNumbersError,
} from "@/types/errors";
import { Input } from "@/components/ui/Input";
import { Spacing } from "@/constants/theme";
import { Carrier } from "@/types/Carriers";
import { CarrierButton } from "@/components/CarrierButton";
import { DISPLAYED_CARRIER } from "@/constants/displayedStrings";
import { CarrierSelectionSheet } from "@/components/CarrierSelectionSheet";
import StepScreen from "./_step-screen";

const carriers: { value: Carrier; image: any; isMain: boolean }[] = [
  {
    value: Carrier.TELCEL,
    image: require("@/assets/images/carrier_logos/telcel.png"),
    isMain: true,
  },
  {
    value: Carrier.ATT,
    image: require("@/assets/images/carrier_logos/att.png"),
    isMain: true,
  },
  {
    value: Carrier.BAIT,
    image: require("@/assets/images/carrier_logos/bait.png"),
    isMain: true,
  },
  {
    value: Carrier.MOVISTAR,
    image: require("@/assets/images/carrier_logos/movistar.png"),
    isMain: false,
  },
];

export default function RechargeIndex() {
  const { phoneNumber, setPhoneNumber, resetState, carrier, setCarrier } = useRechargeStore();
  const router = useRouter();
  const colors = useTheme();
  const { AlertContainer, showAlert } = useAlert();
  const { selectContact } = useContacts();
  const [showAllCarriers, setShowAllCarriers] = useState<boolean>(false);

  useFocusEffect(
    useCallback(() => {
      resetState();
    }, []),
  );

  const handleContactSelection = async () => {
    try {
      const sanitizedNumber = await selectContact();
      setPhoneNumber(sanitizedNumber);
    } catch (err) {
      console.error("Error selecting contact:", err);
      if (err instanceof ContactsPermissionDeniedError) {
        showAlert(
          "Permiso denegado",
          "No se pudo acceder a los contactos. Para seleccionar un número de contacto, por favor otorgue permisos de acceso a contactos a la aplicación.",
        );
        return;
      } else if (err instanceof SelectedContactHasNoPhoneNumbersError) {
        showAlert("Error", "El contacto no tiene números de teléfono");
        return;
      }
    }
  };

  const handleNextStep = () => {
    const sanitizedNumber = sanitizePhoneNumber(phoneNumber);

    if (sanitizedNumber.length !== 10) {
      showAlert("Error", "El número de celular debe tener 10 dígitos");
      return;
    }

    setPhoneNumber(sanitizedNumber);
    router.navigate("/recharge/recharge-type");
  };

  return (
    <StepScreen footer={<Button text="Siguiente" onClick={handleNextStep} />}>
      <Input
        label="Número celular:"
        type="number"
        size="lg"
        value={phoneNumber}
        onChangeText={setPhoneNumber}
        containerStyle={{ marginBottom: Spacing.two }}
        placeholder="951 000 0000"
        placeholderTextColor={colors.border100}
      />

      <View style={styles.actionsContainer}>
        <Button
          size="sm"
          text="Seleccionar desde contactos"
          onClick={handleContactSelection}
          color="secondary"
        />
      </View>

      <Text style={[styles.label, { color: colors.primaryText }]}>Compañía:</Text>

      <View style={styles.carriersContainer}>
        {carriers
          .filter((carr) => showAllCarriers || carr.isMain)
          .map((carr) => (
            <CarrierButton
              key={carr.value}
              onSelect={setCarrier}
              selected={carr.value === carrier}
              image={carr.image}
              value={carr.value}
            />
          ))}
      </View>

      <Button
        text={showAllCarriers ? "Mostrar menos" : "Mostrar más"}
        size="sm"
        onClick={() => {
          setShowAllCarriers(!showAllCarriers);
        }}
        color="secondary"
      />

      <AlertContainer />
    </StepScreen>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: Spacing.half,
  },
  actionsContainer: {
    rowGap: 6,
    marginBottom: Spacing.four,
  },
  carriersContainer: {
    width: "100%",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.two,
    marginBottom: Spacing.two,
  },
  stepperActionsContainer: {
    rowGap: 10,
    width: "100%",
  },
});
