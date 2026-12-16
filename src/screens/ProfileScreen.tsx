import React from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useAuth } from '../context/AuthContext';
import { colors } from '../theme/colors';

export function ProfileScreen() {
  const { user, logout } = useAuth();
  const initials = user?.name.split(/\s+/).map(part => part[0]).slice(0, 2).join('').toUpperCase() ?? '?';
  const confirmLogout = () => Alert.alert('Logout', 'Are you sure you want to logout?', [{ text: 'Cancel', style: 'cancel' }, { text: 'Logout', style: 'destructive', onPress: () => { void logout(); } }]);
  return <View style={styles.screen}>
    <View style={styles.profile}><View style={styles.avatar}><Text style={styles.initials}>{initials}</Text></View><Text style={styles.name}>{user?.name ?? 'User'}</Text><Text style={styles.role}>{user?.designation} · {user?.role === 'admin' ? 'Admin' : 'Invigilator'}</Text></View>
    <View style={styles.card}><Detail icon="person-outline" label="Staff ID" value={user?.username} /><Detail icon="business-outline" label="Department" value={user?.department} /><Detail icon="mail-outline" label="Email" value={user?.email} /><Detail icon="call-outline" label="Phone" value={user?.phone} last /></View>
    <TouchableOpacity accessibilityRole="button" onPress={confirmLogout} activeOpacity={0.75} style={styles.logout}><Ionicons name="log-out-outline" size={18} color={colors.danger} /><Text style={styles.logoutText}>Log out</Text></TouchableOpacity>
    <Text style={styles.version}>Inviguard AI · Offline exam monitoring</Text>
  </View>;
}
function Detail({ icon, label, value, last }: { icon: string; label: string; value?: string; last?: boolean }) { return <View style={[styles.detail, !last && styles.border]}><Ionicons name={icon} size={17} color={colors.textSecondary} /><View style={styles.copy}><Text style={styles.label}>{label}</Text><Text style={styles.value}>{value || '—'}</Text></View></View>; }
const styles = StyleSheet.create({ screen: { flex: 1, backgroundColor: colors.background, padding: 18 }, profile: { alignItems: 'center', paddingVertical: 22 }, avatar: { width: 74, height: 74, borderRadius: 24, backgroundColor: `${colors.primary}30`, borderWidth: 1, borderColor: `${colors.primary}70`, alignItems: 'center', justifyContent: 'center' }, initials: { color: colors.primaryLight, fontSize: 24, fontWeight: '900' }, name: { color: colors.textPrimary, fontSize: 20, fontWeight: '900', marginTop: 12 }, role: { color: colors.textSecondary, fontSize: 12, marginTop: 4 }, card: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: 15, paddingHorizontal: 14 }, detail: { flexDirection: 'row', gap: 12, alignItems: 'center', paddingVertical: 13 }, border: { borderBottomWidth: 1, borderBottomColor: colors.border }, copy: { flex: 1 }, label: { color: colors.textMuted, fontSize: 10, fontWeight: '700' }, value: { color: colors.textPrimary, fontSize: 13, fontWeight: '700', marginTop: 3 }, logout: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, padding: 13, borderWidth: 1, borderColor: `${colors.danger}55`, backgroundColor: `${colors.danger}12`, borderRadius: 12, marginTop: 16 }, logoutText: { color: colors.danger, fontSize: 13, fontWeight: '800' }, version: { color: colors.textMuted, fontSize: 10, textAlign: 'center', marginTop: 'auto', paddingVertical: 14 } });
