import { DISPLAYED_CARRIER } from "@/constants/displayedStrings";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { useRechargeStore } from "@/store/rechargeStore";
import { Carrier } from "@/types/Carriers";
import { BottomSheet, RNHostView } from "@expo/ui";
import { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { Button } from "./ui/Button";
import { ListItem } from "./ui/ListItem";
import { RadioButton } from "./ui/RadioButton";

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
              const isLastItem = index === carrierEntries.length - 1;

              return (
                <ListItem
                  key={key}
                  onPress={() => setTempCarrier(key)}
                  isSelected={isSelected}
                  isLastItem={isLastItem}
                >
                  <RadioButton isSelected={isSelected} />

                  <Text style={{ fontSize: 18, fontWeight: "bold", color: colors.primaryText }}>
                    {value}
                  </Text>
                </ListItem>
              );
            })}
          </View>

          <Button
            text="Seleccionar"
            onClick={() => {
              setCarrier(tempCarrier);
              onClose();
            }}
          />
        </View>
      </RNHostView>
    </BottomSheet>
  );
}
