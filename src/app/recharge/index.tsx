import { Button } from "@/components/ui/Button";
import { useRechargeStore } from "@/store/rechargeStore";
import { useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { StyleSheet, Text, TouchableHighlight, View } from "react-native";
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

const mainCarries: { value: Carrier; image: any }[] = [
  {
    value: Carrier.TELCEL,
    image: require("@/assets/images/carrier_logos/telcel.png"),
  },
  {
    value: Carrier.ATT,
    image: require("@/assets/images/carrier_logos/att.png"),
  },
  {
    value: Carrier.BAIT,
    image: require("@/assets/images/carrier_logos/bait.png"),
  },
];

export default function RechargeIndex() {
  const { phoneNumber, setPhoneNumber, resetState, setIsScheduledRecharge, carrier, setCarrier } =
    useRechargeStore();
  const router = useRouter();
  const { scheduled } = useLocalSearchParams<{ scheduled?: string }>();
  const colors = useTheme();
  const { AlertContainer, showAlert } = useAlert();
  const { selectContact } = useContacts();
  const [isCarrierSelectionSheetOpen, setIsCarrierSelectionSheetOpen] = useState<boolean>(false);

  useFocusEffect(
    useCallback(() => {
      resetState();
      setIsScheduledRecharge(scheduled === "true");
    }, [scheduled]),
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
    router.navigate("/recharge/carrier-selection");
  };

  return (
    <>
      <View style={styles.container}>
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
          {/* <Button
          text="Buscar cliente"
          onClick={() => console.log('Buscar cliente')}
          color="secondary"
          size="sm"
        /> */}

          <Button
            text="Seleccionar desde contactos"
            onClick={handleContactSelection}
            color="secondary"
          />
        </View>

        <Text style={[styles.label, { color: colors.primaryText }]}>Compañía:</Text>
        <Text style={{ fontSize: 18, marginBottom: Spacing.two, color: colors.primaryText }}>
          Seleccionada: <Text style={{ fontWeight: "bold" }}>{DISPLAYED_CARRIER[carrier]}</Text>
        </Text>

        <View style={styles.carriersContainer}>
          {mainCarries.map((carr) => (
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
          text="Ver todas"
          size="sm"
          onClick={() => {
            setIsCarrierSelectionSheetOpen(true);
          }}
          color="secondary"
        />

        <AlertContainer />

        <CarrierSelectionSheet
          isOpen={isCarrierSelectionSheetOpen}
          onClose={() => setIsCarrierSelectionSheetOpen(false)}
        />
      </View>

      <View style={styles.stepperActionsContainer}>
        <Button text="Siguiente" onClick={handleNextStep} />

        {/* Empty container to maintain spacing */}
        {/* <View style={{ height: 45 }} /> */}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
  },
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
    gap: Spacing.two,
    marginBottom: Spacing.two,
  },
  stepperActionsContainer: {
    rowGap: 10,
    width: "100%",
  },
});
