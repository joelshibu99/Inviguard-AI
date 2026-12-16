import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../../theme/colors';
import { pct } from './feedUtils';

interface StorageStatus {
  recording: boolean;
  lastSaved: string;
  freeGb: number;
  usedGb: number;
}

interface StorageStatusCardProps {
  storage: StorageStatus;
}

function nowStamp(): string {
  return new Date().toTimeString().slice(0, 8);
}

export function StorageStatusCard({ storage }: StorageStatusCardProps) {
  const [lastSaved, setLastSaved] = useState(storage.lastSaved);
  const totalGb = storage.usedGb + storage.freeGb;
  const usedPct = Math.round((storage.usedGb / totalGb) * 100);

  useEffect(() => {
    if (!storage.recording) return undefined;
    const timer = setInterval(() => setLastSaved(nowStamp()), 5000);
    return () => clearInterval(timer);
  }, [storage.recording]);

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View style={styles.iconWrap}>
          <Ionicons name="server-outline" size={18} color={colors.success} />
        </View>
        <View style={styles.body}>
          <Text style={styles.title}>
            {storage.recording ? 'Saving locally' : 'Paused'}
          </Text>
          <Text style={styles.sub}>Last saved {lastSaved}</Text>
        </View>
        <View style={styles.pill}>
          <Ionicons
            name="cloud-offline-outline"
            size={12}
            color={colors.success}
          />
          <Text style={styles.pillText}>Offline</Text>
        </View>
      </View>

      <View style={styles.capacityRow}>
        <Text style={styles.capacityLabel}>Storage used</Text>
        <Text style={styles.capacityValue}>
          {storage.usedGb} / {totalGb} GB
        </Text>
      </View>
      <View style={styles.bar}>
        <View style={[styles.barFill, { width: pct(usedPct) }]} />
      </View>
      <Text style={styles.note}>
        Video logs and timestamps never leave this device.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 18,
    padding: 14,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: `${colors.success}1F`,
  },
  body: { flex: 1 },
  title: { color: colors.textPrimary, fontSize: 14, fontWeight: '700' },
  sub: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 2,
    fontFamily: 'monospace',
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: `${colors.success}1A`,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  pillText: { color: colors.success, fontSize: 11, fontWeight: '800' },
  capacityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  capacityLabel: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '600',
  },
  capacityValue: { color: colors.textPrimary, fontSize: 12, fontWeight: '700' },
  bar: {
    height: 6,
    borderRadius: 999,
    backgroundColor: colors.surfaceAlt,
    marginTop: 8,
    overflow: 'hidden',
  },
  barFill: { height: 6, borderRadius: 999, backgroundColor: colors.primary },
  note: { color: colors.textMuted, fontSize: 11, marginTop: 10 },
});
