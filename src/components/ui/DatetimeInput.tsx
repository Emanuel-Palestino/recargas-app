import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { formatDate } from "@/utils";
import { DatePickerDialog, Host } from "@expo/ui/jetpack-compose";
import { useState } from "react";
import { Platform, Pressable, StyleSheet, Text, TextStyle, View, ViewStyle } from "react-native";

// ─── Internal single-field picker ────────────────────────────────────────────

interface FieldProps {
  label?: string;
  value: Date;
  onChange: (date: Date) => void;
  style?: ViewStyle;
  inputStyle?: ViewStyle;
  inputTextStyle?: TextStyle;
  minDate?: Date;
  isOptionalOpen?: boolean;
  onOptionalClose?: () => void;
}

const PickerField = ({
  label,
  value,
  onChange,
  style,
  inputStyle,
  inputTextStyle,
  minDate,
  isOptionalOpen = false,
  onOptionalClose = () => {},
}: FieldProps) => {
  const [showAndroidPicker, setShowAndroidPicker] = useState(false);

  const colors = useTheme();

  return (
    <View style={[styles.fieldContainer, style]}>
      {label && <Text style={[{ color: colors.base100 }]}>{label}</Text>}
      {Platform.OS === "android" ? (
        <>
          <Pressable
            style={[styles.input, { backgroundColor: colors.base100 }, inputStyle]}
            onPress={() => setShowAndroidPicker(true)}
          >
            <Text style={[styles.inputText, { color: colors.primaryText }, inputTextStyle]}>
              {formatDate(value, false, true)}
            </Text>
          </Pressable>
          {(showAndroidPicker || isOptionalOpen) && (
            <Host matchContents={{ vertical: true }} style={{ width: "100%" }}>
              <DatePickerDialog
                onDateSelected={(selectedDate: Date) => {
                  const mexOffset = 6 * 60 * 60 * 1000; // 6 hours in milliseconds
                  const mexicanDate = new Date(selectedDate.getTime() + mexOffset);
                  setShowAndroidPicker(false);
                  onOptionalClose();
                  onChange(mexicanDate);
                }}
                onDismissRequest={() => {
                  setShowAndroidPicker(false);
                  onOptionalClose();
                }}
                selectableDates={{ start: minDate }}
              />
            </Host>
          )}
        </>
      ) : (
        <Text>Not supported</Text>
      )}
    </View>
  );
};

// ─── Public API ───────────────────────────────────────────────────────────────

interface SingleProps {
  mode?: "single";
  label?: string;
  value: Date;
  onChange: (date: Date) => void;
  style?: ViewStyle;
  inputStyle?: ViewStyle;
  inputTextStyle?: TextStyle;
  minDate?: Date;
  isOptionalOpen?: boolean;
  onOptionalClose?: () => void;
}

interface RangeProps {
  mode: "range";
  startLabel: string;
  endLabel: string;
  startValue: Date;
  endValue: Date;
  onStartChange: (date: Date) => void;
  onEndChange: (date: Date) => void;
  style?: ViewStyle;
  inputStyle?: ViewStyle;
  inputTextStyle?: TextStyle;
  minDate?: Date;
}

type DatetimeInputProps = SingleProps | RangeProps;

export const DatetimeInput = (props: DatetimeInputProps) => {
  if (props.mode === "range") {
    const {
      startLabel,
      endLabel,
      startValue,
      endValue,
      onStartChange,
      onEndChange,
      style,
      inputTextStyle,
      inputStyle,
      minDate,
    } = props;
    return (
      <View style={[styles.rangeContainer, style]}>
        <PickerField
          label={startLabel}
          value={startValue}
          onChange={onStartChange}
          style={styles.rangeField}
          inputStyle={inputStyle}
          inputTextStyle={inputTextStyle}
          minDate={minDate}
        />
        <PickerField
          label={endLabel}
          value={endValue}
          onChange={onEndChange}
          style={styles.rangeField}
          inputStyle={inputStyle}
          inputTextStyle={inputTextStyle}
          minDate={minDate}
        />
      </View>
    );
  }

  const {
    label,
    value,
    onChange,
    style,
    inputStyle,
    inputTextStyle,
    minDate,
    isOptionalOpen,
    onOptionalClose,
  } = props;
  return (
    <PickerField
      label={label}
      value={value}
      onChange={onChange}
      style={style}
      inputStyle={inputStyle}
      inputTextStyle={inputTextStyle}
      minDate={minDate}
      isOptionalOpen={isOptionalOpen}
      onOptionalClose={onOptionalClose}
    />
  );
};

const styles = StyleSheet.create({
  fieldContainer: {
    //gap: Spacing.one,
  },
  input: {
    height: 48,
    borderRadius: 10,
    paddingHorizontal: Spacing.three,
    justifyContent: "center",
  },
  inputText: {
    fontSize: 16,
  },
  rangeContainer: {
    flexDirection: "row",
    gap: Spacing.two,
    width: "100%",
  },
  rangeField: {
    flex: 1,
  },
});
