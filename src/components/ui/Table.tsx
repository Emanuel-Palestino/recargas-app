import React, { ReactNode, useMemo } from "react";
import { FlatList, RefreshControlProps, StyleSheet, Text, View } from "react-native";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";

export type Column<T> = {
  key: string;
  header: string;
  render: (item: T) => ReactNode;
  flex?: number;
  minWidth?: number;
};

export type FooterCell = {
  key: string;
  value: string;
};

type TableProps<T> = {
  data: T[];
  columns: Column<T>[];
  keyExtractor: (item: T) => string;
  footer?: FooterCell[];
  emptyText?: string;
  refreshControl?: React.ReactElement<RefreshControlProps>;
};

export function Table<T>({
  data,
  columns,
  keyExtractor,
  footer,
  emptyText = "Sin resultados",
  refreshControl,
}: TableProps<T>) {
  const theme = useTheme();

  const isTextNode = (value: ReactNode): value is string | number | boolean =>
    typeof value === "string" || typeof value === "number" || typeof value === "boolean";

  const flexValues = useMemo(() => {
    return columns.map((col) => {
      if (col.flex !== undefined) {
        return col.flex;
      }

      const maxDataLen = data.reduce((max, item) => {
        const value = col.render(item);

        if (!isTextNode(value)) {
          return max;
        }

        return Math.max(max, String(value).length);
      }, 0);

      return Math.max(1, col.header.length, maxDataLen);
    });
  }, [columns, data]);

  const styles = useMemo(
    () =>
      StyleSheet.create({
        row: {
          flexDirection: "row",
          paddingVertical: 12,
          alignItems: "center",
        },
        bandedRow: {
          backgroundColor: theme.base200,
        },
        cell: {
          color: theme.baseContent,
          paddingHorizontal: Spacing.two,
          alignItems: "center",
          justifyContent: "center",
        },
        cellText: {
          textAlign: "center",
          color: theme.baseContent,
        },
        stripe: {
          flexDirection: "row",
          paddingVertical: 6,
          backgroundColor: theme.base300,
        },
        stripeText: {
          fontWeight: "bold",
          textAlign: "center",
          color: theme.baseContent,
          paddingHorizontal: Spacing.two,
        },
        empty: {
          paddingVertical: Spacing.four,
          textAlign: "center",
          color: theme.baseContent,
        },
      }),
    [theme]
  );

  const renderItem = ({ item, index }: { item: T; index: number }) => (
    <View style={[styles.row, index % 2 !== 0 && styles.bandedRow]}>
      {columns.map((col, i) => (
        <View key={col.key} style={[styles.cell, { flex: flexValues[i], minWidth: col.minWidth }]}>
          {(() => {
            const value = col.render(item);

            if (isTextNode(value)) {
              return <Text style={styles.cellText}>{String(value)}</Text>;
            }

            return value;
          })()}
        </View>
      ))}
    </View>
  );

  const renderHeader = () => (
    <View style={styles.stripe}>
      {columns.map((col, i) => (
        <Text key={col.key} style={[styles.stripeText, { flex: flexValues[i], minWidth: col.minWidth }]}>
          {col.header}
        </Text>
      ))}
    </View>
  );

  const renderFooter = () => footer && footer.length > 0 ? (
    <View style={styles.stripe}>
      {columns.map((col, i) => {
        const cell = footer.find((f) => f.key === col.key);
        return (
          <Text key={col.key} style={[styles.stripeText, { flex: flexValues[i], minWidth: col.minWidth }]}>
            {cell?.value ?? ""}
          </Text>
        );
      })}
    </View>
  ) : null;

  const renderEmpty = () => (
    <Text style={styles.empty}>{emptyText}</Text>
  );

  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      ListHeaderComponent={renderHeader}
      ListFooterComponent={renderFooter}
      ListEmptyComponent={renderEmpty}
      refreshControl={refreshControl}
    />
  );
}
