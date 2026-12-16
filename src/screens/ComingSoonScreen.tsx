import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../theme/colors';

// Placeholder for sections that are reserved but not part of the current demo.
export function ComingSoonScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Ionicons name="construct-outline" size={48} color={colors.primary} />
        <Text style={styles.title}>Coming Soon</Text>
        <Text style={styles.subtitle}>
          This section will be available in a future update
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: 28,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    width: '100%',
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.textPrimary,
    marginTop: 12,
  },
  subtitle: {
    color: colors.textSecondary,
    marginTop: 6,
    textAlign: 'center',
  },
});
