import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../theme/colors';
import { LIVE_DETECTIONS, getCandidateById } from '../data/mockData';
import {
  clamp,
  formatConfidence,
  labelColor,
  pct,
} from '../components/dashboard/feedUtils';
import type { Candidate, StudentDetection } from '../types';

const ZOOM = 2.8;

function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function zoomedBox(detection: StudentDetection) {
  const width = clamp(detection.box.width * ZOOM, 20, 70);
  const height = clamp(detection.box.height * ZOOM, 20, 70);
  const centerX = detection.box.left + detection.box.width / 2;
  const centerY = detection.box.top + detection.box.height / 2;
  return {
    left: clamp(centerX - width / 2, 2, 98 - width),
    top: clamp(centerY - height / 2, 2, 98 - height),
    width,
    height,
  };
}

function ZoomFrame({
  candidate,
  detection,
}: {
  candidate: Candidate;
  detection?: StudentDetection;
}) {
  const box = detection
    ? zoomedBox(detection)
    : { left: 32, top: 28, width: 36, height: 40 };
  const tint = labelColor(candidate.events[0]?.label || 'Normal');

  return (
    <View style={styles.frameCard}>
      <View style={styles.frameHeader}>
        <View style={styles.frameBadge}>
          <Ionicons name="scan-outline" size={12} color={colors.white} />
          <Text style={styles.frameBadgeText}>ZOOM {ZOOM.toFixed(1)}×</Text>
        </View>
        <Text style={styles.frameMeta}>Seat {candidate.seatNo}</Text>
      </View>

      <View style={styles.stage}>
        <View style={[styles.gridH, { top: '33%' }]} />
        <View style={[styles.gridH, { top: '66%' }]} />
        <View style={[styles.gridV, { left: '33%' }]} />
        <View style={[styles.gridV, { left: '66%' }]} />

        <View
          style={[
            styles.box,
            {
              left: pct(box.left),
              top: pct(box.top),
              width: pct(box.width),
              height: pct(box.height),
              borderColor: tint,
              backgroundColor: `${tint}1A`,
            },
          ]}
        >
          <View style={styles.boxLabel}>
            <Text style={styles.boxLabelText}>
              Seat {candidate.seatNo} · {candidate.rollNo}
            </Text>
          </View>
          <View style={styles.boxFooter}>
            <Text style={[styles.boxFooterText, { color: tint }]}>
              {candidate.events[0]?.label || 'Normal'}{' '}
              {formatConfidence(candidate.events[0]?.confidence ?? 0)}
            </Text>
          </View>
        </View>
      </View>

      <Text style={styles.frameCaption}>
        Camera 1 · feed replay from local buffer
      </Text>
    </View>
  );
}

function IdentityCard({ candidate }: { candidate: Candidate }) {
  return (
    <View style={styles.identityCard}>
      <View style={styles.identityAvatar}>
        <Text style={styles.identityInitials}>
          {initials(candidate.studentName)}
        </Text>
      </View>
      <View style={styles.identityBody}>
        <Text style={styles.identityName} numberOfLines={1}>
          {candidate.studentName}
        </Text>
        <Text style={styles.identityMeta}>
          {candidate.rollNo} · Seat {candidate.seatNo}
        </Text>
      </View>
      <View style={styles.flagChip}>
        <Text style={styles.flagCount}>{candidate.flaggedCount}</Text>
        <Text style={styles.flagLabel}>flags</Text>
      </View>
    </View>
  );
}

function TimelineRow({
  event,
  isLast,
}: {
  event: Candidate['events'][number];
  isLast: boolean;
}) {
  const tint = labelColor(event.label);
  return (
    <View style={styles.timelineRow}>
      <View style={styles.timelineRail}>
        <View style={[styles.timelineDot, { backgroundColor: tint }]} />
        {!isLast && <View style={styles.timelineLine} />}
      </View>
      <View style={styles.timelineBody}>
        <View style={styles.timelineTop}>
          <Text style={styles.timelineTime}>{event.timestamp}</Text>
          <View
            style={[
              styles.timelineChip,
              { borderColor: tint, backgroundColor: `${tint}1A` },
            ]}
          >
            <Text style={styles.timelineChipText} numberOfLines={1}>
              {event.label}
            </Text>
          </View>
          <Text style={[styles.timelineConfidence, { color: tint }]}>
            {formatConfidence(event.confidence)}
          </Text>
        </View>
        <Text style={styles.timelineNote}>{event.note}</Text>
      </View>
    </View>
  );
}

export default function CandidateDetailsScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const candidate = getCandidateById(route.params?.id);

  if (!candidate) {
    return (
      <View style={styles.emptyState}>
        <Ionicons
          name="person-remove-outline"
          size={44}
          color={colors.textMuted}
        />
        <Text style={styles.emptyTitle}>Candidate not found</Text>
        <Text style={styles.emptySub}>
          This detection is no longer in the local buffer.
        </Text>
        <TouchableOpacity
          style={styles.emptyButton}
          activeOpacity={0.8}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.emptyButtonText}>Go back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const detection = LIVE_DETECTIONS.find(entry => entry.id === candidate.id);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <ZoomFrame candidate={candidate} detection={detection} />
      <IdentityCard candidate={candidate} />

      <Text style={styles.sectionTitle}>Behavior history</Text>
      <View style={styles.timelineCard}>
        {candidate.events.map((event, index) => (
          <TimelineRow
            key={event.id}
            event={event}
            isLast={index === candidate.events.length - 1}
          />
        ))}
      </View>

      <View style={styles.footerNote}>
        <Ionicons name="lock-closed-outline" size={14} color={colors.success} />
        <Text style={styles.footerText}>
          Evidence stored offline on this device
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, paddingBottom: 28 },
  frameCard: {
    backgroundColor: colors.feedBg,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#1E293B',
    overflow: 'hidden',
    marginBottom: 14,
  },
  frameHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  frameBadge: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  frameBadgeText: {
    color: colors.white,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1,
  },
  frameMeta: { color: '#CBD5E1', fontSize: 11, fontWeight: '800' },
  stage: { aspectRatio: 16 / 9, backgroundColor: colors.feedBg },
  gridH: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#1E293B',
  },
  gridV: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: StyleSheet.hairlineWidth,
    backgroundColor: '#1E293B',
  },
  box: {
    position: 'absolute',
    borderWidth: 2,
    borderRadius: 6,
    justifyContent: 'space-between',
  },
  boxLabel: {
    alignSelf: 'flex-start',
    backgroundColor: '#0B1220CC',
    borderBottomRightRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
  boxLabelText: { color: colors.white, fontSize: 9, fontWeight: '900' },
  boxFooter: {
    alignSelf: 'flex-start',
    paddingHorizontal: 6,
    paddingBottom: 4,
  },
  boxFooterText: { fontSize: 9, fontWeight: '900' },
  frameCaption: {
    color: colors.textMuted,
    fontSize: 10,
    fontWeight: '700',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  identityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 12,
    marginBottom: 18,
  },
  identityAvatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: `${colors.warning}22`,
  },
  identityInitials: {
    color: colors.textPrimary,
    fontSize: 15,
    fontWeight: '900',
  },
  identityBody: { flex: 1 },
  identityName: { color: colors.textPrimary, fontSize: 16, fontWeight: '900' },
  identityMeta: {
    color: colors.textSecondary,
    fontSize: 11,
    fontWeight: '700',
    marginTop: 2,
  },
  flagChip: {
    alignItems: 'center',
    backgroundColor: `${colors.danger}14`,
    borderWidth: 1,
    borderColor: `${colors.danger}44`,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  flagCount: { color: colors.danger, fontSize: 16, fontWeight: '900' },
  flagLabel: { color: colors.textSecondary, fontSize: 9, fontWeight: '800' },
  sectionTitle: {
    color: colors.textPrimary,
    fontSize: 15,
    fontWeight: '900',
    marginBottom: 8,
  },
  timelineCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  timelineRow: { flexDirection: 'row', gap: 10 },
  timelineRail: { width: 10, alignItems: 'center' },
  timelineDot: { width: 8, height: 8, borderRadius: 4, marginTop: 5 },
  timelineLine: {
    flex: 1,
    width: 2,
    backgroundColor: colors.border,
    marginTop: 4,
  },
  timelineBody: { flex: 1, paddingBottom: 14 },
  timelineTop: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  timelineTime: {
    color: colors.textMuted,
    fontSize: 11,
    fontWeight: '800',
    fontFamily: 'monospace',
  },
  timelineChip: {
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 1,
    maxWidth: 110,
  },
  timelineChipText: {
    color: colors.textPrimary,
    fontSize: 10,
    fontWeight: '800',
  },
  timelineConfidence: { fontSize: 11, fontWeight: '900', marginLeft: 'auto' },
  timelineNote: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
    lineHeight: 17,
  },
  footerNote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
  },
  footerText: { color: colors.textSecondary, fontSize: 11, fontWeight: '800' },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
    padding: 24,
  },
  emptyTitle: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '900',
    marginTop: 12,
  },
  emptySub: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
    textAlign: 'center',
  },
  emptyButton: {
    marginTop: 16,
    backgroundColor: colors.primary,
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  emptyButtonText: { color: colors.white, fontWeight: '900', fontSize: 13 },
});
