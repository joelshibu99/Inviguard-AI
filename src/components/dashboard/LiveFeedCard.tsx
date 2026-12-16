import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../../theme/colors';
import type { StudentDetection } from '../../types';
import { clamp, formatConfidence, labelColor } from './feedUtils';

const JITTER_MS = 2000;
const COLUMNS = 4;

function jitterConfidence(confidence: number): number {
  const delta = (Math.random() * 4 - 2) / 100;
  return clamp(Number((confidence + delta).toFixed(3)), 0.5, 0.99);
}

function formatElapsed(seconds: number): string {
  const h = String(Math.floor(seconds / 3600)).padStart(2, '0');
  const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
  const s = String(seconds % 60).padStart(2, '0');
  return `${h}:${m}:${s}`;
}

interface LiveFeedCardProps {
  hallName: string;
  detections: StudentDetection[];
  onSelect: (id: string) => void;
}

export function LiveFeedCard({
  hallName,
  detections,
  onSelect,
}: LiveFeedCardProps) {
  // Seats are ordered front-to-back so the grid reads like the hall.
  const [live, setLive] = useState<StudentDetection[]>(() =>
    [...detections].sort((a, b) => a.seatNo - b.seatNo),
  );
  const [elapsed, setElapsed] = useState(24 * 60 + 33);
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const timer = setInterval(() => {
      setLive(prev =>
        prev.map(detection =>
          detection.flagged
            ? {
                ...detection,
                confidence: jitterConfidence(detection.confidence),
              }
            : detection,
        ),
      );
    }, JITTER_MS);
    const clock = setInterval(() => setElapsed(prev => prev + 1), 1000);
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 0.25,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => {
      clearInterval(timer);
      clearInterval(clock);
      loop.stop();
    };
  }, [pulse]);

  const rows: StudentDetection[][] = [];
  for (let i = 0; i < live.length; i += COLUMNS) {
    rows.push(live.slice(i, i + COLUMNS));
  }

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.liveBadge}>
          <Animated.View style={[styles.liveDot, { opacity: pulse }]} />
          <Text style={styles.liveText}>REC</Text>
          <Text style={styles.timer}>{formatElapsed(elapsed)}</Text>
        </View>
        <Text style={styles.camLabel} numberOfLines={1}>
          CAM 01 · {hallName}
        </Text>
      </View>

      <View style={styles.stage}>
        <View style={[styles.corner, styles.cornerTL]} />
        <View style={[styles.corner, styles.cornerTR]} />
        <View style={[styles.corner, styles.cornerBL]} />
        <View style={[styles.corner, styles.cornerBR]} />

        {rows.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.seatRow}>
            {row.map(detection => {
              const tint = labelColor(detection.label);
              return (
                <TouchableOpacity
                  key={detection.id}
                  activeOpacity={detection.flagged ? 0.65 : 1}
                  disabled={!detection.flagged}
                  onPress={() => onSelect(detection.id)}
                  style={[
                    styles.box,
                    {
                      borderColor: detection.flagged ? tint : `${tint}66`,
                      backgroundColor: detection.flagged
                        ? `${tint}1F`
                        : 'transparent',
                    },
                  ]}
                >
                  <View
                    style={[
                      styles.tag,
                      {
                        backgroundColor: detection.flagged ? tint : `${tint}33`,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.tagText,
                        { color: detection.flagged ? colors.feedBg : tint },
                      ]}
                      numberOfLines={1}
                    >
                      S{detection.seatNo}
                      {detection.flagged
                        ? ` · ${formatConfidence(detection.confidence)}`
                        : ''}
                    </Text>
                  </View>
                  <Ionicons
                    name="person"
                    size={22}
                    color={
                      detection.flagged ? `${tint}CC` : `${colors.textMuted}88`
                    }
                  />
                  {detection.flagged ? (
                    <Text
                      style={[styles.boxLabel, { color: tint }]}
                      numberOfLines={1}
                    >
                      {detection.label}
                    </Text>
                  ) : null}
                </TouchableOpacity>
              );
            })}
            {Array.from({ length: COLUMNS - row.length }).map((_, i) => (
              <View key={`empty-${i}`} style={styles.boxEmpty} />
            ))}
          </View>
        ))}
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>1080p · 25 fps · AI detection on</Text>
        <Text style={styles.footerHint}>Tap a flagged seat to review</Text>
      </View>
    </View>
  );
}

const CORNER = 14;

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.feedBg,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 8,
  },
  liveBadge: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.danger,
  },
  liveText: {
    color: colors.danger,
    fontWeight: '900',
    fontSize: 11,
    letterSpacing: 1.2,
  },
  timer: {
    color: colors.textSecondary,
    fontSize: 11,
    fontWeight: '700',
    fontFamily: 'monospace',
  },
  camLabel: {
    color: colors.textSecondary,
    fontWeight: '700',
    fontSize: 11,
    flexShrink: 1,
    marginLeft: 10,
  },

  stage: { paddingHorizontal: 14, paddingVertical: 12, gap: 8 },
  corner: {
    position: 'absolute',
    width: CORNER,
    height: CORNER,
    borderColor: colors.accent,
  },
  cornerTL: { top: 2, left: 4, borderTopWidth: 2, borderLeftWidth: 2 },
  cornerTR: { top: 2, right: 4, borderTopWidth: 2, borderRightWidth: 2 },
  cornerBL: { bottom: 2, left: 4, borderBottomWidth: 2, borderLeftWidth: 2 },
  cornerBR: { bottom: 2, right: 4, borderBottomWidth: 2, borderRightWidth: 2 },

  seatRow: { flexDirection: 'row', gap: 8 },
  box: {
    flex: 1,
    height: 72,
    borderWidth: 1.5,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 12,
  },
  boxEmpty: { flex: 1 },
  tag: {
    position: 'absolute',
    top: 0,
    left: 0,
    borderTopLeftRadius: 6,
    borderBottomRightRadius: 6,
    paddingHorizontal: 5,
    paddingVertical: 1,
  },
  tagText: { fontSize: 9, fontWeight: '900', letterSpacing: 0.2 },
  boxLabel: {
    fontSize: 8,
    fontWeight: '800',
    marginTop: 2,
    paddingHorizontal: 2,
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    backgroundColor: colors.surface,
  },
  footerText: { color: colors.textMuted, fontSize: 10, fontWeight: '700' },
  footerHint: { color: colors.primaryLight, fontSize: 10, fontWeight: '700' },
});
