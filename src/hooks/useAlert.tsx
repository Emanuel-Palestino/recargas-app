import { useRef, useState } from "react";
import { Alert, Platform } from "react-native";
import { AlertDialog, TextButton, Text, Host } from "@expo/ui/jetpack-compose";

export function useAlert() {
  const [visible, setVisible] = useState(false);
  const [text, setText] = useState("");
  const [title, setTitle] = useState("");
  const onDismissRef = useRef<(() => void) | undefined>(undefined);

  const show = (alertTitle: string, alertText: string, onDismiss?: () => void) => {
    onDismissRef.current = onDismiss;

    if (Platform.OS === "android") {
      setTitle(alertTitle);
      setText(alertText);
      setVisible(true);
    } else {
      Alert.alert(alertTitle, alertText, [{ text: "Ok", onPress: () => onDismiss?.() }], {
        onDismiss: () => onDismiss?.(),
      });
    }
  };

  const hide = () => {
    setVisible(false);
    const cb = onDismissRef.current;
    onDismissRef.current = undefined;
    cb?.();
  };

  const AlertContainer = () => {
    if (!visible) return null;

    return (
      <Host matchContents>
        <AlertDialog onDismissRequest={hide} properties={{ dismissOnClickOutside: false }}>
          <AlertDialog.Title>
            <Text style={{ fontWeight: "bold", fontSize: 18 }}>{title}</Text>
          </AlertDialog.Title>
          <AlertDialog.Text>
            <Text>{text}</Text>
          </AlertDialog.Text>
          <AlertDialog.DismissButton>
            <TextButton onClick={hide}>
              <Text>Ok</Text>
            </TextButton>
          </AlertDialog.DismissButton>
        </AlertDialog>
      </Host>
    );
  };

  return {
    AlertContainer,
    showAlert: show,
  };
}
