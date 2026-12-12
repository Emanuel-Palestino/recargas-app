import { Button } from "@/components/ui/Button";
import { ThemedView } from "@/components/ThemedView";
import { Colors, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { cancelScheduledRecharge, deleteScheduledRecharge, getScheduledRechargeById } from "@/services/recharge";
import { DISPLAYED_CARRIER, DISPLAYED_PRODUCT_TYPE } from "@/constants/displayedStrings";
import { ScheduledTransaction } from "@/types/ScheduledTransaction";
import { formatDate } from "@/utils";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { ActivityIndicator, Alert, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

const formatTimestamp = (timestamp: number) => {
  const normalizedTimestamp = timestamp < 1e12 ? timestamp * 1000 : timestamp;
  return formatDate(new Date(normalizedTimestamp), true);
};

const formatScheduledValue = (value: string | null) => {
  if (!value) {
    return "-";
  }

  return formatDate(new Date(value), true);
};

const formatBoolean = (value: boolean | null) => {
  if (value === null) {
    return "-";
  }

  return value ? "Sí" : "No";
};

export default function ScheduledRechargeDetailsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id?: string | string[] }>();
  const colors = useTheme();

  const scheduledRechargeId = useMemo(() => {
    const value = params.id;
    return Array.isArray(value) ? value[0] : value;
  }, [params.id]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [scheduledRecharge, setScheduledRecharge] = useState<ScheduledTransaction | null>(null);

  useEffect(() => {
    let active = true;

    const loadScheduledRecharge = async () => {
      if (!scheduledRechargeId) {
        setLoading(false);
        return;
      }

      try {
        const response = await getScheduledRechargeById(scheduledRechargeId);
        if (active) {
          setScheduledRecharge(response);
          setErrorMessage(null);
        }
      } catch (error) {
        console.error("Error fetching scheduled recharge details:", error);
        if (active) {
          setScheduledRecharge(null);
          setErrorMessage("No se pudo cargar la recarga programada.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadScheduledRecharge();

    return () => {
      active = false;
    };
  }, [scheduledRechargeId]);

  const refreshDetails = async () => {
    if (!scheduledRechargeId) {
      return;
    }

    setLoading(true);
    setErrorMessage(null);
    try {
      const response = await getScheduledRechargeById(scheduledRechargeId);
      setScheduledRecharge(response);
    } catch (error) {
      console.error("Error refreshing scheduled recharge details:", error);
      setErrorMessage("No se pudo actualizar la recarga programada.");
    } finally {
      setLoading(false);
    }
  };

  const confirmAction = (title: string, message: string, onConfirm: () => void) => {
    Alert.alert(title, message, [
      { text: "Cancelar", style: "cancel" },
      { text: "Aceptar", style: "destructive", onPress: onConfirm },
    ]);
  };

  const handleCancel = () => {
    if (!scheduledRechargeId || !scheduledRecharge || scheduledRecharge.finished) {
      return;
    }

    confirmAction(
      "Cancelar recarga programada",
      "Se cancelará la ejecución futura de esta recarga y se conservará el registro.",
      async () => {
        setSaving(true);
        try {
          await cancelScheduledRecharge(scheduledRechargeId);
          Alert.alert("Recarga cancelada", "La ejecución futura fue cancelada.", [
            { text: "Aceptar", onPress: () => router.back() },
          ]);
        } catch (error) {
          console.error("Error canceling scheduled recharge:", error);
          Alert.alert("Error", "No se pudo cancelar la recarga programada.");
        } finally {
          setSaving(false);
        }
      }
    );
  };

  const handleDelete = () => {
    if (!scheduledRechargeId) {
      return;
    }

    confirmAction(
      "Eliminar recarga programada",
      "La recarga se eliminará permanentemente.",
      async () => {
        setSaving(true);
        try {
          await deleteScheduledRecharge(scheduledRechargeId);
          Alert.alert("Recarga eliminada", "La recarga programada fue eliminada.", [
            { text: "Aceptar", onPress: () => router.back() },
          ]);
        } catch (error) {
          console.error("Error deleting scheduled recharge:", error);
          Alert.alert("Error", "No se pudo eliminar la recarga programada.");
        } finally {
          setSaving(false);
        }
      }
    );
  };

  if (loading) {
    return (
      <ThemedView style={[styles.container, styles.centered]}>
        <ActivityIndicator size="large" color={Colors.light.primary} />
      </ThemedView>
    );
  }

  if (!scheduledRecharge) {
    return (
      <ThemedView style={styles.container}>
        <View style={styles.card}>
          <Text style={[styles.title, { color: colors.baseContent }]}>No se pudo cargar la recarga.</Text>
          {errorMessage ? (
            <Text style={[styles.errorText, { color: Colors.light.error }]}>{errorMessage}</Text>
          ) : null}
          <View style={styles.actionsStack}>
            <Button text="Volver" onClick={() => router.back()} size="sm" color="medium" />
            <Button text="Reintentar" onClick={refreshDetails} size="sm" />
          </View>
        </View>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        style={styles.scrollContainer}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <Text style={[styles.title, { color: colors.baseContent }]}>Detalle de recarga</Text>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.baseContent }]}>General</Text>
            <DetailRow label="ID" value={scheduledRecharge.id} />
            <DetailRow label="Tipo" value={scheduledRecharge.type} />
            <DetailRow label="Programación finalizada" value={formatBoolean(scheduledRecharge.finished)} />
            <DetailRow label="Última ejecución exitosa" value={formatBoolean(scheduledRecharge.lastExecutionSuccess)} />
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.baseContent }]}>Fechas</Text>
            <DetailRow label="Siguiente ejecución" value={formatScheduledValue(scheduledRecharge.nextExecutionDateIso)} />
            <DetailRow label="Última ejecución" value={formatScheduledValue(scheduledRecharge.lastExecutionDateIso)} />
            <DetailRow label="Creada" value={formatTimestamp(scheduledRecharge.createdAtTs)} />
            <DetailRow label="Actualizada" value={formatTimestamp(scheduledRecharge.updatedAtTs)} />
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.baseContent }]}>Recarga</Text>
            <DetailRow label="Número" value={scheduledRecharge.rechargePayload.phone} />
            <DetailRow label="Monto" value={`$${scheduledRecharge.rechargePayload.amount}`} />
            <DetailRow label="Carrier" value={DISPLAYED_CARRIER[scheduledRecharge.rechargePayload.carrier]} />
            <DetailRow label="Producto" value={DISPLAYED_PRODUCT_TYPE[scheduledRecharge.rechargePayload.productType]} />
          </View>

          <View style={styles.actionsStack}>
            <Button
              text={scheduledRecharge.finished ? "Recarga finalizada" : "Cancelar"}
              onClick={handleCancel}
              size="sm"
              color="secondary"
              disabled={saving || scheduledRecharge.finished}
              loading={saving && !scheduledRecharge.finished}
            />
            <Button
              text="Eliminar"
              onClick={handleDelete}
              size="sm"
              color="accent"
              disabled={saving}
              loading={saving}
            />
            <Pressable
              onPress={() => router.back()}
              style={({ pressed }) => [styles.backButton, pressed && styles.backButtonPressed]}
            >
              <Text style={styles.backButtonText}>Volver</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.detailRow}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.three,
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    gap: Spacing.three,
    padding: Spacing.three,
    borderRadius: 24,
    backgroundColor: Colors.light.base100,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
  },
  section: {
    gap: Spacing.one,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: Spacing.one,
  },
  detailRow: {
    paddingVertical: Spacing.one,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.light.base300,
  },
  detailLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.light.mediumContent,
    marginBottom: 2,
  },
  detailValue: {
    fontSize: 15,
    color: Colors.light.baseContent,
  },
  actionsStack: {
    marginTop: 'auto',
    gap: Spacing.two,
  },
  errorText: {
    fontSize: 14,
    fontWeight: '600',
  },
  backButton: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 45,
    borderRadius: 12,
    backgroundColor: Colors.light.medium,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  backButtonPressed: {
    opacity: 0.8,
  },
  backButtonText: {
    color: Colors.light.mediumContent,
    fontSize: 16,
    fontWeight: '600',
  },
});
