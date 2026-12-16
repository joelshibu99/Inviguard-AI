import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../theme/colors';
import { useAuth } from '../context/AuthContext';
import {
  ALERT_LOG,
  DEMO_SESSION,
  FLAGGED_COUNT,
  LIVE_DETECTIONS,
  STORAGE_STATUS,
  TOTAL_STUDENTS,
  getCandidateIdByRollNo,
} from '../data/mockData';
import { AlertLogCard } from '../components/dashboard/AlertLogCard';
import { LiveFeedCard } from '../components/dashboard/LiveFeedCard';
import { StatsRow } from '../components/dashboard/StatsRow';
import { StorageStatusCard } from '../components/dashboard/StorageStatusCard';

const ALERT_PREVIEW_COUNT = 5;

function greeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export function DashboardScreen() {
  const navigation = useNavigation<any>();
  const { user, logout } = useAuth();
  const [showAllAlerts, setShowAllAlerts] = useState(false);
  const firstName = user?.name.split(' ')[0] ?? '';
  const roleLabel = user?.role === 'admin' ? 'Admin' : 'Invigilator';
  const visibleAlerts = showAllAlerts
    ? ALERT_LOG
    : ALERT_LOG.slice(0, ALERT_PREVIEW_COUNT);

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', style: 'destructive', onPress: () => logout() },
    ]);
  };

  const openCandidate = (id: string) =>
    navigation.navigate('CandidateDetails', { id });

  const openAlert = (alertId: string) => {
    const alert = ALERT_LOG.find(entry => entry.id === alertId);
    const candidateId = alert
      ? getCandidateIdByRollNo(alert.rollNo)
      : undefined;
    if (candidateId) openCandidate(candidateId);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topBar}>
          <View style={styles.userRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{firstName.slice(0, 1)}</Text>
            </View>
            <View>
              <Text style={styles.greeting}>{greeting()},</Text>
              <Text style={styles.userName}>
                {firstName} <Text style={styles.roleTag}>· {roleLabel}</Text>
              </Text>
            </View>
          </View>
          <TouchableOpacity
            style={styles.logoutBtn}
            onPress={handleLogout}
            accessibilityLabel="Logout"
            activeOpacity={0.7}
          >
            <Ionicons name="log-out-outline" size={20} color={colors.danger} />
          </TouchableOpacity>
        </View>

        <View style={styles.sessionCard}>
          <View style={styles.sessionTop}>
            <View style={styles.flex}>
              <Text style={styles.overline}>ACTIVE SESSION</Text>
              <Text style={styles.hallName}>{DEMO_SESSION.hallName}</Text>
              <Text style={styles.subject}>
                {DEMO_SESSION.subjectName} · {DEMO_SESSION.courseCode}
              </Text>
            </View>
            <View style={styles.hallIcon}>
              <Ionicons name="videocam" size={22} color={colors.primaryLight} />
            </View>
          </View>
          <View style={styles.sessionMeta}>
            <View style={styles.metaPill}>
              <Ionicons
                name="time-outline"
                size={13}
                color={colors.textSecondary}
              />
              <Text style={styles.metaText}>{DEMO_SESSION.slot}</Text>
            </View>
            <View style={[styles.metaPill, styles.metaPillOk]}>
              <View style={styles.okDot} />
              <Text style={[styles.metaText, { color: colors.success }]}>
                Camera online
              </Text>
            </View>
          </View>
        </View>

        <StatsRow
          students={TOTAL_STUDENTS}
          flagged={FLAGGED_COUNT}
          alerts={ALERT_LOG.length}
        />

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Live Feed</Text>
          <Text style={styles.sectionMeta}>{DEMO_SESSION.cameraIp}</Text>
        </View>
        <LiveFeedCard
          hallName={DEMO_SESSION.hallName}
          detections={LIVE_DETECTIONS}
          onSelect={openCandidate}
        />

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Alerts & Warnings</Text>
          {ALERT_LOG.length > ALERT_PREVIEW_COUNT ? (
            <TouchableOpacity
              onPress={() => setShowAllAlerts(prev => !prev)}
              hitSlop={8}
            >
              <Text style={styles.sectionLink}>
                {showAllAlerts ? 'Show less' : `View all ${ALERT_LOG.length}`}
              </Text>
            </TouchableOpacity>
          ) : null}
        </View>
        <AlertLogCard alerts={visibleAlerts} onSelect={openAlert} />

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Offline Storage</Text>
        </View>
        <StorageStatusCard storage={STORAGE_STATUS} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 18, paddingBottom: 32 },
  flex: { flex: 1 },

  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  userRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: colors.white, fontSize: 18, fontWeight: '800' },
  greeting: { color: colors.textSecondary, fontSize: 13 },
  userName: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  roleTag: { color: colors.textMuted, fontSize: 14, fontWeight: '600' },
  logoutBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: `${colors.danger}14`,
    borderWidth: 1,
    borderColor: `${colors.danger}33`,
  },

  sessionCard: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: `${colors.primary}40`,
    padding: 16,
    marginBottom: 14,
  },
  sessionTop: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  overline: {
    color: colors.primaryLight,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  hallName: {
    color: colors.textPrimary,
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.6,
    marginTop: 4,
  },
  subject: { color: colors.textSecondary, fontSize: 14, marginTop: 2 },
  hallIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: `${colors.primary}1F`,
  },
  sessionMeta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 14,
  },
  metaPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.surfaceAlt,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  metaPillOk: { backgroundColor: `${colors.success}14` },
  okDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.success,
  },
  metaText: { color: colors.textSecondary, fontSize: 12, fontWeight: '700' },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  sectionTitle: {
    color: colors.textPrimary,
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  sectionMeta: {
    color: colors.textMuted,
    fontSize: 11,
    fontFamily: 'monospace',
  },
  sectionLink: { color: colors.primaryLight, fontSize: 13, fontWeight: '700' },
});

export default DashboardScreen;
