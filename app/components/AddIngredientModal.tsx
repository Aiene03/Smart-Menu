import { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '@react-navigation/native';
import { Colors } from '../constants/colors';
import { getIngredientInfo } from '../services/ai';

interface AddIngredientModalProps {
  visible: boolean;
  onClose: () => void;
  onAddIngredient: (ingredient: {
    name: string;
    category: string;
    emoji: string;
  }) => Promise<boolean>; // Return promise of boolean to indicate success
}

export default function AddIngredientModal({
  visible,
  onClose,
  onAddIngredient,
}: AddIngredientModalProps) {
  const { colors } = useTheme();
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [autoFilledData, setAutoFilledData] = useState<{
    isValidIngredient: boolean;
    category: string;
    emoji: string;
  } | null>(null);

  const handleSuggestion = async () => {
    if (!name.trim()) return;
    setIsLoading(true);
    setAutoFilledData(null);
    const result = await getIngredientInfo(name.trim());
    
    if (!result.isValidIngredient) {
      Alert.alert(
        'Invalid Ingredient',
        `'${name.trim()}' does not seem to be a valid food ingredient. Please try another.`,
        [{ text: 'OK' }]
      );
      setIsLoading(false);
      return;
    }

    setAutoFilledData(result);
    setIsLoading(false);
  };

  const handleAdd = async () => {
    if (name.trim() && autoFilledData?.isValidIngredient) {
      const success = await onAddIngredient({
        name: name.trim(),
        category: autoFilledData.category,
        emoji: autoFilledData.emoji,
      });

      if (success) {
        handleClose();
      }
    }
  };

  const handleClose = () => {
    resetState();
    onClose();
  };

  const resetState = () => {
    setName('');
    setIsLoading(false);
    setAutoFilledData(null);
  };

  const styles = StyleSheet.create({
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.6)',
      justifyContent: 'center',
      alignItems: 'center',
    },
    modalContainer: {
      width: '90%',
      backgroundColor: colors.card,
      borderRadius: 24,
      padding: 24,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.25,
      shadowRadius: 10,
      elevation: 10,
    },
    modalTitle: {
      fontSize: 22,
      fontWeight: 'bold',
      color: colors.text,
      marginBottom: 20,
      textAlign: 'center',
    },
    inputGroup: {
      marginBottom: 16,
    },
    label: {
      fontSize: 16,
      fontWeight: '600',
      color: colors.text,
      marginBottom: 8,
    },
    inputContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    input: {
      flex: 1,
      height: 50,
      backgroundColor: colors.background,
      borderRadius: 12,
      paddingHorizontal: 16,
      fontSize: 16,
      color: colors.text,
    },
    suggestButton: {
      height: 50,
      paddingHorizontal: 12,
      borderRadius: 12,
      backgroundColor: Colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
    },
    suggestionContainer: {
      marginTop: 16,
      padding: 12,
      backgroundColor: colors.background,
      borderRadius: 12,
    },
    suggestionRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: 8,
    },
    suggestionLabel: {
      fontSize: 16,
      fontWeight: '600',
      color: colors.text,
    },
    suggestionValue: {
      fontSize: 16,
      color: colors.text,
    },
    buttonRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 24,
    },
    button: {
      flex: 1,
      height: 50,
      borderRadius: 16,
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
    },
    addButton: {
      backgroundColor: Colors.primary,
    },
    cancelButton: {
      backgroundColor: colors.border,
      marginRight: 12,
    },
    buttonText: {
      fontSize: 16,
      fontWeight: 'bold',
    },
  });

  return (
    <Modal visible={visible} transparent animationType="fade">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.modalOverlay}
      >
        <View style={styles.modalContainer}>
          <Text style={styles.modalTitle}>Add with AI</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>New Ingredient Name</Text>
            <View style={styles.inputContainer}>
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="e.g., Avocado"
                style={styles.input}
                placeholderTextColor="#9CA3AF"
              />
              <TouchableOpacity
                onPress={handleSuggestion}
                style={styles.suggestButton}
                disabled={isLoading}
              >
                {isLoading ? (
                  <ActivityIndicator color="white" />
                ) : (
                  <MaterialCommunityIcons name="auto-fix" size={24} color="white" />
                )}
              </TouchableOpacity>
            </View>
          </View>

          {autoFilledData && autoFilledData.isValidIngredient && (
            <View style={styles.suggestionContainer}>
              <View style={styles.suggestionRow}>
                <Text style={styles.suggestionLabel}>Suggested Category</Text>
                <Text style={styles.suggestionValue}>{autoFilledData.category}</Text>
              </View>
              <View style={styles.suggestionRow}>
                <Text style={styles.suggestionLabel}>Suggested Emoji</Text>
                <Text style={styles.suggestionValue}>{autoFilledData.emoji}</Text>
              </View>
            </View>
          )}

          <View style={styles.buttonRow}>
            <TouchableOpacity onPress={handleClose} style={[styles.button, styles.cancelButton]}>
              <Text style={[styles.buttonText, { color: colors.text }]}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleAdd}
              style={[styles.button, styles.addButton]}
              disabled={!autoFilledData || !autoFilledData.isValidIngredient}
            >
              <MaterialCommunityIcons name="plus" size={22} color="white" style={{marginRight: 8}} />
              <Text style={[styles.buttonText, { color: 'white' }]}>Add</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}