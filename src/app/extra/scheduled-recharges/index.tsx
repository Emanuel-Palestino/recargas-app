import { Colors, Spacing } from "@/constants/theme";
import { getScheduledRecharges } from "@/services/recharge";
import { ScheduledTransaction } from "@/types/ScheduledTransaction";
import { useCallback, useMemo, useRef, useState } from "react";
import { ActivityIndicator, Pressable, RefreshControl, StyleSheet, Text, View } from "react-native";
import { formatDate } from "@/utils";
import { Column, Table } from "@/components/ui/Table";
import { ThemedView } from "@/components/ThemedView";
import { useFocusEffect } from "@react-navigation/native";
import { useRouter } from "expo-router";

export default function ScheduledRecharges() {
  const router = useRouter();
  const hasLoadedOnce = useRef(false);

  const [data, setData] = useState<ScheduledTransaction[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [refreshing, setRefreshing] = useState<boolean>(false)

  const fetchScheduledRecharges = useCallback(async () => {
    const scheduledRecharges = await getScheduledRecharges()
    const filteredRecharges = scheduledRecharges.filter(recharge => !recharge.finished)
    setData(filteredRecharges)
  }, [])

  const onRefreshHandler = () => {
    setRefreshing(true);
    fetchScheduledRecharges()
      .then(() => setRefreshing(false))
      .catch(() => setRefreshing(false));
  }

  const columns = useMemo<Column<ScheduledTransaction>[]>(() => [
    {
      key: "phone",
      header: "Número celular",
      render: (item) => item.rechargePayload.phone,
    },
    {
      key: "amount",
      header: "Monto",
      render: (item) => `$${item.rechargePayload.amount}`,
      minWidth: 30,
    },
    {
      key: "date",
      header: "Fecha Programada",
      render: (item) => formatDate(new Date(item.nextExecutionDateIso)),
    },
    {
      key: "actions",
      header: "Acciones",
      flex: 1,
      minWidth: 90,
      render: (item) => (
        <Pressable
          onPress={() => router.push(`/extra/scheduled-recharges/${item.id}`)}
          style={({ pressed }) => [
            styles.detailsButton,
            pressed && styles.detailsButtonPressed,
          ]}
        >
          <Text style={styles.detailsButtonText}>Detalles</Text>
        </Pressable>
      ),
    },
  ], [router])

  useFocusEffect(
    useCallback(() => {
      let active = true;
      const isInitialLoad = !hasLoadedOnce.current;

      const load = async () => {
        try {
          if (isInitialLoad) {
            setLoading(true);
          } else {
            setRefreshing(true);
          }

          await fetchScheduledRecharges();
        } catch (error) {
          console.error('Error fetching scheduled recharges:', error);
        } finally {
          if (active) {
            setLoading(false);
            setRefreshing(false);
            hasLoadedOnce.current = true;
          }
        }
      };

      load();

      return () => {
        active = false;
      };
    }, [fetchScheduledRecharges])
  )

  if (loading) {
    return (
      <View style={[styles.container, styles.loadingContainer]}>
        <ActivityIndicator size="large" color={Colors.light.primary} />
      </View>
    )
  }

  return (
    <ThemedView style={styles.container}>
      <Table
        data={data}
        columns={columns}
        keyExtractor={(item) => String(item.id)}
        emptyText="No hay recargas programadas."
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefreshHandler} />
        }
      />
    </ThemedView>
  )

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
  },
  loadingContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  detailsButton: {
    alignSelf: 'center',
    backgroundColor: Colors.light.secondary,
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.one,
    borderRadius: 999,
  },
  detailsButtonPressed: {
    opacity: 0.8,
  },
  detailsButtonText: {
    color: Colors.light.secondaryContent,
    fontSize: 12,
    fontWeight: '700',
  },
})