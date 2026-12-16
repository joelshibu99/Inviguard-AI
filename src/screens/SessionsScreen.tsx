import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { DEMO_SESSION, LIVE_DETECTIONS } from '../data/mockData';
import { colors } from '../theme/colors';

export function SessionsScreen() {
  const onlineCount = LIVE_DETECTIONS.length;
  const flaggedCount = LIVE_DETECTIONS.filter(item => item.flagged).length;
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.eyebrow}>TODAY'S SCHEDULE</Text>
      <Text style={styles.title}>Exam sessions</Text>
      <Text style={styles.subtitle}>Session and hall status for your shift.</Text>
      <View style={styles.card}>
        <View style={styles.row}>
          <View style={styles.icon}><Ionicons name="videocam" size={20} color={colors.primaryLight} /></View>
          <View style={styles.grow}><Text style={styles.sessionName}>{DEMO_SESSION.hallName}</Text><Text style={styles.muted}>{DEMO_SESSION.subjectName} · {DEMO_SESSION.courseCode}</Text></View>
          <View style={styles.live}><View style={styles.dot} /><Text style={styles.liveText}>LIVE</Text></View>
        </View>
        <View style={styles.divider} />
        <Info icon="time-outline" text={DEMO_SESSION.slot} />
        <Info icon="location-outline" text={`Camera ${DEMO_SESSION.cameraIp}`} />
        <View style={styles.metrics}><Metric value={String(onlineCount)} label="Students monitored" /><Metric value={`${onlineCount}/${onlineCount}`} label="Cameras online" /><Metric value={String(flaggedCount)} label="Flagged" /></View>
      </View>
      <View style={styles.note}><Ionicons name="information-circle-outline" size={18} color={colors.info} /><Text style={styles.noteText}>This demo schedule uses local sample data. Live session controls become available when a camera service is connected.</Text></View>
    </ScrollView>
  );
}
function Info({ icon, text }: { icon: string; text: string }) { return <View style={styles.info}><Ionicons name={icon} size={16} color={colors.textSecondary} /><Text style={styles.muted}>{text}</Text></View>; }
function Metric({ value, label }: { value: string; label: string }) { return <View style={styles.metric}><Text style={styles.metricValue}>{value}</Text><Text style={styles.metricLabel}>{label}</Text></View>; }
const styles = StyleSheet.create({ screen: { flex: 1, backgroundColor: colors.background }, content: { padding: 18 }, eyebrow: { color: colors.primaryLight, fontSize: 10, fontWeight: '900', letterSpacing: 1.5 }, title: { color: colors.textPrimary, fontSize: 25, fontWeight: '900', marginTop: 5 }, subtitle: { color: colors.textSecondary, fontSize: 13, marginTop: 4, marginBottom: 18 }, card: { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 16, padding: 15 }, row: { flexDirection: 'row', alignItems: 'center', gap: 11 }, grow: { flex: 1 }, icon: { width: 42, height: 42, backgroundColor: `${colors.primary}22`, borderRadius: 12, alignItems: 'center', justifyContent: 'center' }, sessionName: { color: colors.textPrimary, fontSize: 17, fontWeight: '800' }, muted: { color: colors.textSecondary, fontSize: 12, marginTop: 3 }, live: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: `${colors.success}18`, paddingHorizontal: 9, paddingVertical: 6, borderRadius: 20 }, dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.success }, liveText: { color: colors.success, fontSize: 10, fontWeight: '900' }, divider: { height: 1, backgroundColor: colors.border, marginVertical: 14 }, info: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 }, metrics: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 14, marginTop: 3, gap: 8 }, metric: { flex: 1 }, metricValue: { color: colors.textPrimary, fontSize: 17, fontWeight: '900' }, metricLabel: { color: colors.textMuted, fontSize: 10, marginTop: 3 }, note: { flexDirection: 'row', gap: 8, marginTop: 14, padding: 12, backgroundColor: colors.surface, borderRadius: 12 }, noteText: { flex: 1, color: colors.textSecondary, fontSize: 11, lineHeight: 16 } });
