import { ScrollView, StyleSheet, Text, View, Pressable, Alert } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSettings } from './context/SettingsContext';
import { useAuth } from './context/AuthContext';
import { useTheme } from '@react-navigation/native';
import { Colors } from './constants/colors';

const SPACING = {
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
};

const DIET_OPTIONS = ['None', 'Vegetarian', 'Vegan', 'Gluten-Free', 'Pescatarian'];
const ALLERGENS = ['Dairy', 'Eggs', 'Fish', 'Shellfish', 'Peanuts', 'Tree Nuts', 'Soy', 'Wheat'];
const CUISINES = ['Filipino', 'Mexican', 'Italian', 'American', 'Japanese', 'Thai', 'Indian'];

export default function SettingsScreen() {
  const router = useRouter();
  const { settings, setSettings } = useSettings();
  const { user, logout } = useAuth();
  const { colors } = useTheme();
  const { theme, diet, allergens, servings, cuisines } = settings;

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await logout();
            router.replace('/');
          },
        },
      ]
    );
  };

  const toggleSelection = (list: string[], value: string, setter: (v: string[]) => void) => {
    setter(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      paddingTop: 48,
      paddingHorizontal: SPACING.lg,
      paddingBottom: SPACING.md,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center', // Center title
      backgroundColor: Colors.primary,
      borderBottomLeftRadius: 28,
      borderBottomRightRadius: 28,
    },
    backBtn: {
      position: 'absolute',
      left: SPACING.lg,
      top: 48,
      flexDirection: 'row',
      alignItems: 'center',
      gap: SPACING.xs,
    },
    backText: {
      color: 'white',
      fontSize: 16,
      fontWeight: '600',
    },
    screenTitle: {
      color: 'white',
      fontSize: 20,
      fontWeight: '700',
    },
    contentCard: {
      flex: 1,
      paddingTop: SPACING.md,
    },
    section: {
      marginHorizontal: SPACING.lg,
      marginBottom: SPACING.lg,
      backgroundColor: colors.card,
      borderRadius: 16,
      padding: SPACING.md,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 3,
    },
    sectionHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: SPACING.sm,
      marginBottom: SPACING.md,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: '700',
      color: colors.text,
    },
    sectionSubtitle: {
      fontSize: 15,
      fontWeight: '600',
      color: colors.text,
      marginBottom: SPACING.sm,
    },
    rowChips: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: SPACING.sm,
    },
    chip: {
      paddingHorizontal: SPACING.md,
      paddingVertical: SPACING.xs,
      borderRadius: 999,
      borderWidth: 2,
      borderColor: colors.border,
      backgroundColor: 'transparent',
    },
    chipText: {
      fontSize: 14,
      fontWeight: '500',
      color: colors.text,
    },
  });

  const renderChip = (label: string, selected: boolean, onPress: () => void) => (
    <Pressable
      key={label}
      onPress={onPress}
      style={[
        styles.chip,
        selected && { backgroundColor: Colors.primary, borderColor: Colors.primary },
      ]}
    >
      <Text style={[styles.chipText, selected && { color: 'white', fontWeight: '700' }]}>
        {label}
      </Text>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={12} style={styles.backBtn}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="white" />
          <Text style={styles.backText}>Back</Text>
        </Pressable>
        <Text style={styles.screenTitle}>Settings</Text>
      </View>

      <ScrollView style={styles.contentCard}>
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="theme-light-dark" size={24} color={colors.text} />
            <Text style={styles.sectionTitle}>Theme</Text>
          </View>
          <View style={styles.rowChips}>
            {(['light', 'dark'] as const).map((mode) =>
              renderChip(
                mode[0].toUpperCase() + mode.slice(1),
                theme === mode,
                () => setSettings({ theme: mode })
              )
            )}
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="food-croissant" size={24} color={colors.text} />
            <Text style={styles.sectionTitle}>Dietary Profile</Text>
          </View>
          <Text style={styles.sectionSubtitle}>Diet</Text>
          <View style={styles.rowChips}>
            {DIET_OPTIONS.map((opt) =>
              renderChip(opt, diet === opt, () => setSettings({ diet: opt }))
            )}
          </View>

          <Text style={[styles.sectionSubtitle, { marginTop: SPACING.md }]}>Allergens</Text>
          <View style={styles.rowChips}>
            {ALLERGENS.map((a) =>
              renderChip(a, allergens.includes(a), () =>
                toggleSelection(allergens, a, (next) => setSettings({ allergens: next }))
              )
            )}
          </View>

          <Text style={[styles.sectionSubtitle, { marginTop: SPACING.md }]}>Default Servings</Text>
          <View style={styles.rowChips}>
            {[2, 4, 6, 8].map((n) =>
              renderChip(`${n} servings`, servings === n, () => setSettings({ servings: n }))
            )}
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="earth" size={24} color={colors.text} />
            <Text style={styles.sectionTitle}>Preferred Cuisines</Text>
          </View>
          <View style={styles.rowChips}>
            {CUISINES.map((c) =>
              renderChip(c, cuisines.includes(c), () =>
                toggleSelection(cuisines, c, (next) => setSettings({ cuisines: next }))
              )
            )}
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="account" size={24} color={colors.text} />
            <Text style={styles.sectionTitle}>Account</Text>
          </View>
          {user && (
            <Text style={{ color: colors.text, marginBottom: SPACING.md }}>
              Logged in as: {user}
            </Text>
          )}
          <Pressable
            onPress={handleLogout}
            style={{
              backgroundColor: '#dc2626',
              paddingVertical: SPACING.sm,
              paddingHorizontal: SPACING.md,
              borderRadius: 12,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: SPACING.xs,
            }}
          >
            <MaterialCommunityIcons name="logout" size={20} color="white" />
            <Text style={{ color: 'white', fontWeight: '600', fontSize: 16 }}>Logout</Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}
