import React, { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useAuth } from '../context/AuthContext';
import { colors } from '../theme/colors';
import type { Role } from '../types';

const ROLES: { value: Role; label: string; icon: string }[] = [
  { value: 'invigilator', label: 'Invigilator', icon: 'eye-outline' },
  { value: 'admin', label: 'Admin', icon: 'settings-outline' },
];

const DEMO_ACCOUNTS: { id: string; role: Role; label: string }[] = [
  { id: 'INV001', role: 'invigilator', label: 'Invigilator' },
  { id: 'ADM001', role: 'admin', label: 'Admin' },
];

export function LoginScreen() {
  const { login } = useAuth();
  const [role, setRole] = useState<Role>('invigilator');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [focused, setFocused] = useState<'id' | 'password' | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Demo IDs carry their role in the prefix, so keep the toggle in sync.
  const handleUsernameChange = (text: string) => {
    const id = text.toUpperCase();
    setUsername(id);
    setError('');
    if (id.startsWith('INV')) setRole('invigilator');
    else if (id.startsWith('ADM')) setRole('admin');
  };

  const fillDemo = (id: string, demoRole: Role) => {
    setUsername(id);
    setPassword('demo123');
    setRole(demoRole);
    setError('');
  };

  const handleLogin = async () => {
    setError('');
    setLoading(true);
    try {
      const res = await login(username, password, role);
      if (!res.ok && res.error) {
        setError(res.error);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.glowTop} pointerEvents="none" />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.brand}>
            <View style={styles.emblemOuter}>
              <View style={styles.emblemInner}>
                <Ionicons
                  name="shield-checkmark"
                  size={34}
                  color={colors.white}
                />
              </View>
            </View>
            <Text style={styles.title}>
              Inviguard <Text style={styles.titleAccent}>AI</Text>
            </Text>
            <Text style={styles.subtitle}>
              Intelligent exam-hall proctoring
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Sign in</Text>
            <Text style={styles.cardSubtitle}>
              Use your faculty credentials to continue
            </Text>

            <View style={styles.segmentRow}>
              {ROLES.map(item => {
                const active = role === item.value;
                return (
                  <TouchableOpacity
                    key={item.value}
                    style={[
                      styles.segmentBtn,
                      active && styles.segmentBtnActive,
                    ]}
                    onPress={() => setRole(item.value)}
                    disabled={loading}
                    activeOpacity={0.8}
                  >
                    <Ionicons
                      name={item.icon}
                      size={16}
                      color={active ? colors.white : colors.textSecondary}
                    />
                    <Text
                      style={[
                        styles.segmentText,
                        active && styles.segmentTextActive,
                      ]}
                    >
                      {item.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <Text style={styles.fieldLabel}>Faculty ID</Text>
            <View
              style={[
                styles.inputRow,
                focused === 'id' && styles.inputRowFocused,
              ]}
            >
              <Ionicons
                name="person-outline"
                size={18}
                color={
                  focused === 'id' ? colors.primaryLight : colors.textMuted
                }
              />
              <TextInput
                style={styles.input}
                placeholder="e.g. INV001"
                placeholderTextColor={colors.textMuted}
                value={username}
                onChangeText={handleUsernameChange}
                onFocus={() => setFocused('id')}
                onBlur={() => setFocused(null)}
                autoCapitalize="characters"
                autoCorrect={false}
                editable={!loading}
              />
            </View>

            <Text style={styles.fieldLabel}>Password</Text>
            <View
              style={[
                styles.inputRow,
                focused === 'password' && styles.inputRowFocused,
              ]}
            >
              <Ionicons
                name="lock-closed-outline"
                size={18}
                color={
                  focused === 'password'
                    ? colors.primaryLight
                    : colors.textMuted
                }
              />
              <TextInput
                style={styles.input}
                placeholder="Enter password"
                placeholderTextColor={colors.textMuted}
                value={password}
                onChangeText={t => {
                  setPassword(t);
                  setError('');
                }}
                onFocus={() => setFocused('password')}
                onBlur={() => setFocused(null)}
                secureTextEntry={!showPassword}
                editable={!loading}
                onSubmitEditing={handleLogin}
              />
              <TouchableOpacity
                onPress={() => setShowPassword(prev => !prev)}
                disabled={loading}
                hitSlop={10}
              >
                <Ionicons
                  name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                  size={20}
                  color={colors.textMuted}
                />
              </TouchableOpacity>
            </View>

            {error ? (
              <View style={styles.errorBox}>
                <Ionicons name="alert-circle" size={16} color={colors.danger} />
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}

            <TouchableOpacity
              style={[styles.button, loading && styles.buttonDisabled]}
              onPress={handleLogin}
              disabled={loading}
              activeOpacity={0.85}
            >
              {loading ? (
                <ActivityIndicator color={colors.white} />
              ) : (
                <>
                  <Text style={styles.buttonText}>Sign In</Text>
                  <Ionicons
                    name="arrow-forward"
                    size={18}
                    color={colors.white}
                  />
                </>
              )}
            </TouchableOpacity>

            <View style={styles.dividerRow}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>DEMO ACCOUNTS</Text>
              <View style={styles.dividerLine} />
            </View>

            <View style={styles.demoRow}>
              {DEMO_ACCOUNTS.map(account => (
                <TouchableOpacity
                  key={account.id}
                  style={styles.demoChip}
                  onPress={() => fillDemo(account.id, account.role)}
                  disabled={loading}
                  activeOpacity={0.75}
                >
                  <Text style={styles.demoId}>{account.id}</Text>
                  <Text style={styles.demoRole}>{account.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.footer}>
            <Ionicons
              name="cloud-offline-outline"
              size={14}
              color={colors.textMuted}
            />
            <Text style={styles.footerText}>
              Works offline · Data stays on this device
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  glowTop: {
    position: 'absolute',
    top: -180,
    alignSelf: 'center',
    width: 420,
    height: 420,
    borderRadius: 210,
    backgroundColor: colors.primary,
    opacity: 0.12,
  },
  scrollContent: { flexGrow: 1, justifyContent: 'center', padding: 22 },

  brand: { alignItems: 'center', marginBottom: 26 },
  emblemOuter: {
    width: 84,
    height: 84,
    borderRadius: 26,
    padding: 6,
    backgroundColor: `${colors.primary}22`,
    borderWidth: 1,
    borderColor: `${colors.primary}55`,
    marginBottom: 16,
  },
  emblemInner: {
    flex: 1,
    borderRadius: 20,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOpacity: 0.6,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 0 },
    elevation: 12,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: colors.textPrimary,
    letterSpacing: -0.6,
  },
  titleAccent: { color: colors.primaryLight },
  subtitle: { fontSize: 14, color: colors.textSecondary, marginTop: 4 },

  card: {
    backgroundColor: colors.surface,
    borderRadius: 22,
    padding: 22,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardTitle: { fontSize: 20, fontWeight: '800', color: colors.textPrimary },
  cardSubtitle: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 4,
    marginBottom: 18,
  },

  segmentRow: {
    flexDirection: 'row',
    backgroundColor: colors.background,
    borderRadius: 14,
    padding: 4,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: colors.border,
  },
  segmentBtn: {
    flex: 1,
    flexDirection: 'row',
    gap: 6,
    paddingVertical: 11,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentBtnActive: { backgroundColor: colors.primary },
  segmentText: { color: colors.textSecondary, fontWeight: '700', fontSize: 14 },
  segmentTextActive: { color: colors.white },

  fieldLabel: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.3,
    marginBottom: 8,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    marginBottom: 16,
  },
  inputRowFocused: {
    borderColor: colors.primary,
    backgroundColor: colors.surfaceAlt,
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 16,
    color: colors.textPrimary,
  },

  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: `${colors.danger}14`,
    borderWidth: 1,
    borderColor: `${colors.danger}40`,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 14,
  },
  errorText: { color: colors.danger, fontSize: 13, fontWeight: '600', flex: 1 },

  button: {
    flexDirection: 'row',
    gap: 8,
    backgroundColor: colors.primary,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOpacity: 0.5,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },
  buttonDisabled: { opacity: 0.7 },
  buttonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.2,
  },

  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 22,
    marginBottom: 14,
  },
  dividerLine: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.borderStrong,
  },
  dividerText: {
    color: colors.textMuted,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  demoRow: { flexDirection: 'row', gap: 10 },
  demoChip: {
    flex: 1,
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: 'center',
  },
  demoId: {
    color: colors.textPrimary,
    fontSize: 13,
    fontWeight: '800',
    fontFamily: 'monospace',
  },
  demoRole: {
    color: colors.textMuted,
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },

  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 22,
  },
  footerText: { color: colors.textMuted, fontSize: 12 },
});
