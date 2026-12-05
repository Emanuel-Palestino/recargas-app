import { ThemedView } from "@/components/ThemedView";
import { Button } from "@/components/ui/Button";
import { ListItem } from "@/components/ui/ListItem";
import { DISPLAYED_CARRIER, DISPLAYED_PRODUCT_TYPE } from "@/constants/displayedStrings";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import CheckIcon from "@/icons/CheckIcon";
import { BaitProductType, Carrier, TelcelProductType } from "@/types/Carriers";
import { formatDate, formatPhoneNumber } from "@/utils";
import { useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import { BackHandler, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SuccessScreen() {
  const router = useRouter();
  const colors = useTheme();
  const { phoneNumber, amount, carrier, rechargeType } = useLocalSearchParams<{
    phoneNumber: string;
    amount: string;
    carrier: Carrier;
    rechargeType: TelcelProductType | BaitProductType;
  }>();

  useFocusEffect(() => {
    const sub = BackHandler.addEventListener("hardwareBackPress", () => {
      router.dismissTo("/recharge");
      return true;
    });

    return () => sub.remove();
  });

  return (
    <SafeAreaView style={{ backgroundColor: colors.base200 }}>
      <ThemedView style={styles.container}>
        <View>
          <View
            style={{
              alignItems: "center",
              justifyContent: "center",
              marginBottom: Spacing.five + Spacing.three,
            }}
          >
            <View style={[styles.checkContainer, { backgroundColor: colors.secondary }]}>
              <CheckIcon
                width={48}
                height={48}
                fill={colors.primary}
                style={{ marginTop: -Spacing.one }}
              />
            </View>
            <Text style={[styles.headerText, { color: colors.primaryText }]}>
              ¡Recarga exitosa!
            </Text>
            <Text style={[styles.subHeaderText, { color: colors.secondaryText }]}>
              Enviamos ${amount} al número {formatPhoneNumber(phoneNumber)}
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
              {DISPLAYED_PRODUCT_TYPE[rechargeType]}
            </Text>
          </ListItem>

          <ListItem justifyContent="space-between">
            <Text style={[styles.label, { color: colors.secondaryText }]}>Monto</Text>
            <Text style={[styles.value, { color: colors.primaryText }]}>${amount}</Text>
          </ListItem>

          <ListItem justifyContent="space-between" isLastItem>
            <Text style={[styles.label, { color: colors.secondaryText }]}>Fecha</Text>
            <Text style={[styles.value, { color: colors.primaryText }]}>
              {formatDate(new Date(), true, true)}
            </Text>
          </ListItem>
        </View>

        <View>
          <Button text="Regresar" onClick={() => router.dismissTo("/recharge")} />
          <View style={{ marginBottom: Spacing.two }} />
          <Button
            text="Guardar cliente"
            color="secondary"
            onClick={() => console.log("guardar cliente")}
          />
        </View>
      </ThemedView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.three,
    flexDirection: "column",
    justifyContent: "space-between",
    height: "100%",
  },
  checkContainer: {
    width: 90,
    height: 90,
    borderRadius: 100,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
  },
  headerText: {
    fontSize: 32,
    fontWeight: "bold",
  },
  subHeaderText: {
    fontSize: 20,
  },
  label: {
    fontSize: 16,
  },
  value: {
    fontSize: 18,
    fontWeight: "bold",
  },
});
