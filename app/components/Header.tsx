import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors } from '../constants/colors';
import { useTheme } from '@react-navigation/native';

const Header = () => {
  const router = useRouter();
  const { colors, dark } = useTheme();

  const styles = StyleSheet.create({
    headerContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 10,
      },
      blurContainer: {
        ...Platform.select({
          ios: {
            backgroundColor: dark ? 'rgba(0,0,0,0.75)' : 'rgba(255, 255, 255, 0.75)',
          },
          android: {
            backgroundColor: dark ? 'rgba(0,0,0,0.95)' : 'rgba(255, 255, 255, 0.95)',
          },
        }),
        paddingTop: 15, // Adjust this for status bar height
        paddingBottom: 12,
        paddingHorizontal: 20,
      },
      headerContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
      },
      titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
      },
      logoBackground: {
        width: 48,
        height: 48,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 8,
      },
      headerTitle: {
        fontSize: 20,
        color: colors.text,
        fontWeight: 'bold',
      },
      headerSubtitle: {
        fontSize: 12,
        color: colors.text,
      },
      settingsButton: {
        padding: 8,
        borderRadius: 12,
        backgroundColor: dark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.03)',
      },
  });

  return (
    <View style={styles.headerContainer}>
      <View style={styles.blurContainer}>
        <View style={[styles.headerContent, { justifyContent: 'space-between' }]}>
          <View style={styles.titleRow}>
            <LinearGradient
              colors={[Colors.primary, Colors.tertiary]}
              style={styles.logoBackground}
            >
              <MaterialCommunityIcons name="chef-hat" size={28} color={Colors.white} />
            </LinearGradient>
            <View>
              <Text style={styles.headerTitle}>Smart Menu</Text>
              <Text style={styles.headerSubtitle}>AI-Powered Recipe Generator</Text>
            </View>
          </View>

          <Pressable
            accessibilityLabel="Open settings"
            onPress={() => router.push('/settings')}
            style={styles.settingsButton}
            hitSlop={12}
          >
            <MaterialCommunityIcons name="cog-outline" size={22} color={colors.text} />
          </Pressable>
        </View>
      </View>
    </View>
  );
};

export default Header;