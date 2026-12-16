import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../../theme/colors';

interface StatsRowProps {
  students: number;
  flagged: number;
  alerts: number;
}

function StatTile({
  icon,
  value,
  label,
  tint,
}: {
  icon: string;
  value: number;
  label: string;
  tint: string;
}) {
  return (
    <View style={styles.card}>
      <View style={[styles.iconWrap, { backgroundColor: `${tint}1F` }]}>
        <Ionicons name={icon} size={16} color={tint} />
      </View>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

export function StatsRow({ students, flagged, alerts }: StatsRowProps) {
  return (
    <View style={styles.row}>
      <StatTile
        icon="people"
        value={students}
        label="Students"
        tint={colors.primaryLight}
      />
      <StatTile
        icon="flag"
        value={flagged}
        label="Flagged"
        tint={colors.warning}
      />
      <StatTile
        icon="notifications"
        value={alerts}
        label="Alerts"
        tint={colors.danger}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 10, marginBottom: 22 },
  card: {
    flex: 1,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    padding: 12,
  },
  iconWrap: {
    width: 30,
    height: 30,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  value: {
    color: colors.textPrimary,
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  label: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '600',
    marginTop: 1,
  },
});
