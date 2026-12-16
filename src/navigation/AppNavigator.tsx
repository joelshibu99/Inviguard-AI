import React from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
  Platform,
} from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useAuth } from '../context/AuthContext';
import { LoginScreen } from '../screens/LoginScreen';
import { DashboardScreen } from '../screens/DashboardScreen';
import CandidateDetailsScreen from '../screens/CandidateDetailsScreen';
import { SessionsScreen } from '../screens/SessionsScreen';
import { ReportsScreen } from '../screens/ReportsScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { colors } from '../theme/colors';
import Ionicons from 'react-native-vector-icons/Ionicons';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function TabIcon({
  name,
  focused,
  label,
}: {
  name: string;
  focused: boolean;
  label: string;
}) {
  return (
    <View style={styles.tabItemContainer}>
      {focused && <View style={styles.activeIndicator} />}

      <Ionicons
        name={focused ? name : `${name}-outline`}
        size={22}
        color={focused ? colors.primaryLight : colors.textMuted}
        style={{ marginBottom: 4 }}
      />

      <Text
        numberOfLines={1}
        style={[
          styles.tabLabelText,
          { color: focused ? colors.primaryLight : colors.textMuted },
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: true,
        tabBarShowLabel: false,
        tabBarStyle: styles.tabBar,
        headerStyle: styles.header,
        headerTitleStyle: styles.headerTitle,
        headerShadowVisible: false,
        headerTitleAlign: 'center',
      }}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon name="home" label="Dashboard" focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Sessions"
        component={SessionsScreen}
        options={{
          title: 'Sessions',
          tabBarIcon: ({ focused }) => (
            <TabIcon name="calendar" label="Sessions" focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Reports"
        component={ReportsScreen}
        options={{
          title: 'Reports',
          tabBarIcon: ({ focused }) => (
            <TabIcon name="document-text" label="Reports" focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused }) => (
            <TabIcon name="person" label="Profile" focused={focused} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export function AppNavigator() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.background },
        headerTitleStyle: {
          fontWeight: '800',
          fontSize: 17,
          color: colors.textPrimary,
        },
        headerTintColor: colors.primary,
        headerShadowVisible: false,
      }}
    >
      {!isAuthenticated ? (
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />
      ) : (
        <>
          <Stack.Screen
            name="Main"
            component={MainTabs}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="CandidateDetails"
            component={CandidateDetailsScreen}
            options={{ title: 'Candidate Details' }}
          />
        </>
      )}
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.surface,
  },
  tabBar: {
    backgroundColor: colors.surface,
    height: Platform.OS === 'ios' ? 90 : 72,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingBottom: Platform.OS === 'ios' ? 30 : 12,
    paddingTop: 8,
    elevation: 10,
  },
  tabItemContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 65,
  },
  tabLabelText: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.2,
    textAlign: 'center',
  },
  activeIndicator: {
    position: 'absolute',
    top: -8,
    width: 22,
    height: 3,
    backgroundColor: colors.primary,
    borderRadius: 10,
  },
  header: { backgroundColor: colors.surface },
  headerTitle: {
    fontWeight: '900',
    fontSize: 19,
    color: colors.textPrimary,
    letterSpacing: -0.5,
  },
});
