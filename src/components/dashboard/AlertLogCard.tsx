import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../../theme/colors';
import { formatConfidence, labelColor, labelIcon } from './feedUtils';
import type { AlertEvent } from '../../types';

interface AlertLogCardProps {
  alerts: AlertEvent[];
  onSelect: (id: string) => void;
}

export function AlertLogCard({ alerts, onSelect }: AlertLogCardProps) {
  return (
    <View style={styles.card}>
      {alerts.map((alert, index) => {
        const tint = labelColor(alert.label);
        return (
          <TouchableOpacity
            key={alert.id}
            activeOpacity={0.6}
            onPress={() => onSelect(alert.id)}
            style={[styles.row, index === alerts.length - 1 && styles.rowLast]}
          >
            <View style={[styles.iconWrap, { backgroundColor: `${tint}1F` }]}>
              <Ionicons name={labelIcon(alert.label)} size={18} color={tint} />
            </View>
            <View style={styles.middle}>
              <Text style={styles.label} numberOfLines={1}>
                {alert.label}
              </Text>
              <Text style={styles.meta} numberOfLines={1}>
                Seat {alert.seatNo} · {alert.studentName}
              </Text>
            </View>
            <View style={styles.right}>
              <Text style={[styles.confidence, { color: tint }]}>
                {formatConfidence(alert.confidence)}
              </Text>
              <Text style={styles.time}>{alert.timestamp}</Text>
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 18,
    overflow: 'hidden',
    marginBottom: 22,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
    gap: 12,
  },
  rowLast: { borderBottomWidth: 0 },
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  middle: { flex: 1 },
  label: { color: colors.textPrimary, fontSize: 14, fontWeight: '700' },
  meta: { color: colors.textSecondary, fontSize: 12, marginTop: 2 },
  right: { alignItems: 'flex-end' },
  confidence: { fontSize: 14, fontWeight: '800' },
  time: {
    color: colors.textMuted,
    fontSize: 11,
    fontFamily: 'monospace',
    marginTop: 2,
  },
});
