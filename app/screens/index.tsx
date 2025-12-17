import { View, Text, SafeAreaView, Pressable, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import IngredientSelector from '../components/IngredientSelector';
import MenuDisplay from '../components/MenuDisplay';
import Header from '../components/Header';
import { useMenu } from '../hooks/useMenu';
import { useTheme } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../constants/colors';

export default function Index() {
  const {
    selectedIngredients,
    showMenu,
    handleGenerateMenu,
    handleBackToSelection,
  } = useMenu();
  const { colors, dark } = useTheme();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
    },
    safeArea: {
      flex: 1,
    },
    main: {
      flex: 1,
      paddingBottom: 24,
    },
    backButton: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingTop: 16,
      paddingBottom: 8,
      gap: 8,
    },
    backButtonText: {
      color: Colors.white,
      fontSize: 16,
    },
  });

  const content = (
    <SafeAreaView style={styles.safeArea}>
      <Header />
      {/* Main Content */}
      <View style={[styles.main, { paddingTop: 80 }]}>
        {!showMenu ? (
          <IngredientSelector onGenerateMenu={handleGenerateMenu} />
        ) : (
          <View style={{ flex: 1 }}>
            <Pressable
              onPress={handleBackToSelection}
              style={styles.backButton}
            >
              <MaterialCommunityIcons
                name="arrow-left"
                size={20}
                color={Colors.white}
              />
              <Text style={styles.backButtonText}>Back</Text>
            </Pressable>
            <MenuDisplay selectedIngredients={selectedIngredients} />
          </View>
        )}
      </View>
    </SafeAreaView>
  );

  if (dark) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        {content}
      </View>
    );
  }

  return (
    <LinearGradient
      colors={[Colors.primary, Colors.orange400, Colors.secondary]}
      style={styles.container}
    >
      {content}
    </LinearGradient>
  );
}