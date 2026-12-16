module.exports = {
  preset: 'react-native',
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?|@react-navigation|react-navigation|react-native-vector-icons|react-native-safe-area-context|react-native-screens|react-native-reanimated)/)',
  ],
  setupFiles: ['./jest.setup.js'],
};
