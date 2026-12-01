import { DISPLAYED_CARRIER } from "@/constants/displayedStrings";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { useRechargeStore } from "@/store/rechargeStore";
import { Carrier } from "@/types/Carriers";
import { BottomSheet, RNHostView } from "@expo/ui";
import { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableHighlight, View } from "react-native";
import { Button } from "./ui/Button";

export function CarrierSelectionSheet({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const colors = useTheme();
  const { carrier, setCarrier } = useRechargeStore();
  const [tempCarrier, setTempCarrier] = useState<Carrier>(carrier);

  useEffect(() => {
    if (isOpen) {
      setTempCarrier(carrier);
    }
  }, [isOpen]);

  const carrierEntries = Object.entries(DISPLAYED_CARRIER) as [Carrier, string][];

  return (
    <BottomSheet isPresented={isOpen} onDismiss={onClose} containerColor={colors.base200}>
      <RNHostView matchContents={{ vertical: true }}>
        <View style={{ flexDirection: "column", rowGap: Spacing.three }}>
          <Text style={{ fontSize: 28, fontWeight: "bold", color: colors.primaryText }}>
            Cambiar compañía
          </Text>
          <Text style={{ fontSize: 16, color: colors.primaryText }}>
            Selecciona una de las compañías telefónicas disponibles.
          </Text>

          <View>
            {carrierEntries.map(([key, value], index) => {
              const isSelected = key === tempCarrier;

              return (
                <TouchableHighlight
                  key={key}
                  activeOpacity={0.9}
                  underlayColor={colors.successSurface}
                  style={{
                    padding: 3,
                    borderBottomWidth: 0.5,
                    borderBottomColor:
                      index < carrierEntries.length - 1 ? colors.border200 : colors.base200,
                  }}
                  onPress={() => setTempCarrier(key)}
                >
                  <View
                    style={{
                      flexDirection: "row",
                      columnGap: Spacing.two,
                      alignItems: "center",
                      paddingHorizontal: Spacing.three - Spacing.one,
                      paddingVertical: 10,
                      borderRadius: Spacing.three,
                      borderWidth: 2.5,
                      borderColor: isSelected ? colors.primary : "transparent",
                      backgroundColor: isSelected ? colors.successSurface : "transparent",
                    }}
                  >
                    <View style={[styles.outer, { borderColor: colors.primary }]}>
                      {isSelected && (
                        <View style={[styles.inner, { backgroundColor: colors.primary }]} />
                      )}
                    </View>

                    <Text style={{ fontSize: 18, fontWeight: "bold", color: colors.primaryText }}>
                      {value}
                    </Text>
                  </View>
                </TouchableHighlight>
              );
            })}
          </View>

          <Button
            text="Seleccionar"
            onClick={() => {
              console.log("Cerrando");
              setCarrier(tempCarrier);
              onClose();
            }}
          />
        </View>
      </RNHostView>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  outer: {
    height: 24,
    width: 24,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  inner: {
    height: 12,
    width: 12,
    borderRadius: 6,
  },
});
