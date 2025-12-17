import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';
import { Recipe } from '../services/ai';
import { useTheme } from '@react-navigation/native';

interface RecipeCardProps {
  recipe: Recipe;
  selectedIngredients: string[];
}

export default function RecipeCard({ recipe, selectedIngredients }: RecipeCardProps) {
  const [showInstructions, setShowInstructions] = useState(false);
  const { colors, dark } = useTheme();

  const getIngredientStatus = (ingredientId: string) => {
    return selectedIngredients.includes(ingredientId);
  };

  const matchPercentage = Math.round(
    (recipe.ingredients.filter(ing => selectedIngredients.includes(ing)).length /
      recipe.ingredients.length) *
      100
  );

  const matchedCount = recipe.ingredients.filter(ing => selectedIngredients.includes(ing)).length;
  const missingCount = recipe.ingredients.length - matchedCount;

  const styles = StyleSheet.create({
    card: {
        backgroundColor: colors.card,
        borderRadius: 24,
        overflow: 'hidden',
    },
    header: {
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 16,
    },
    headerText: {
        flex: 1,
    },
    recipeName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.text,
        marginBottom: 4,
    },
    recipeDescription: {
        fontSize: 14,
        color: colors.text,
        lineHeight: 20,
    },
    statsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        paddingHorizontal: 20,
        paddingBottom: 12,
    },
    stat: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    statText: {
        fontSize: 14,
        color: colors.text,
    },
    badge: {
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 8,
    },
    badgeSuccess: {
        backgroundColor: '#D1FAE5',
        borderColor: '#A7F3D0',
        borderWidth: 1,
    },
    badgeWarning: {
        backgroundColor: '#FEF3C7',
        borderColor: '#FDE68A',
        borderWidth: 1,
    },
    badgeText: {
        fontSize: 12,
        fontWeight: '500',
    },
    badgeTextSuccess: {
        color: '#065F46',
    },
    badgeTextWarning: {
        color: '#92400E',
    },
    missingIngredientsContainer: {
        marginHorizontal: 20,
        marginTop: 16,
        padding: 12,
        backgroundColor: dark ? '#372B1A' : '#FEFCE8',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: dark ? '#78350F' : '#FEF08A',
    },
    missingIngredientsText: {
        fontSize: 12,
        color: dark ? '#F59E0B' : '#854D0E',
    },
    ingredientsSection: {
        paddingHorizontal: 20,
        paddingTop: 16,
    },
    ingredientsHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 12,
    },
    ingredientsTitle: {
        fontSize: 14,
        color: colors.text,
    },
    ingredientsList: {
        gap: 8,
    },
    ingredientItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderRadius: 12,
    },
    ingredientItemSuccess: {
        backgroundColor: dark ? '#103A21' : '#F0FDF4',
    },
    ingredientItemGray: {
        backgroundColor: colors.background,
    },
    ingredientText: {
        fontSize: 14,
        color: colors.text,
    },
    instructionsToggleContainer: {
        padding: 20,
    },
    instructionsToggleButton: {
        width: '100%',
        paddingVertical: 12,
        paddingHorizontal: 16,
        backgroundColor: colors.background,
        borderRadius: 12,
        alignItems: 'center',
    },
    instructionsToggleButtonText: {
        fontSize: 14,
        color: colors.text,
    },
    instructionsContainer: {
        marginTop: 16,
        gap: 12,
    },
    instructionItem: {
        flexDirection: 'row',
        gap: 12,
    },
    instructionNumber: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: '#FFEDD5',
        justifyContent: 'center',
        alignItems: 'center',
    },
    instructionNumberText: {
        fontSize: 12,
        color: '#9A3412',
    },
    instructionText: {
        flex: 1,
        fontSize: 14,
        color: colors.text,
        lineHeight: 20,
    },
  });

  return (
    <View style={styles.card}>
      {/* Recipe Header */}
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text style={styles.recipeName}>{recipe.name}</Text>
          <Text style={styles.recipeDescription}>{recipe.description}</Text>
        </View>
      </View>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.stat}>
          <MaterialCommunityIcons name="clock-outline" size={16} color={Colors.primary} />
          <Text style={styles.statText}>{recipe.cookTime}</Text>
        </View>
        <View style={styles.stat}>
          <MaterialCommunityIcons name="account-group-outline" size={16} color={Colors.primary} />
          <Text style={styles.statText}>{recipe.servings}</Text>
        </View>
        <View style={{flex: 1}} />
        <View style={[styles.badge, matchPercentage === 100 ? styles.badgeSuccess : styles.badgeWarning]}>
            <Text style={[styles.badgeText, matchPercentage === 100 ? styles.badgeTextSuccess : styles.badgeTextWarning]}>{matchPercentage}% Match</Text>
        </View>
      </View>

      {/* Match Summary */}
      {missingCount > 0 && (
        <View style={styles.missingIngredientsContainer}>
          <Text style={styles.missingIngredientsText}>
            <Text style={{fontWeight: 'bold'}}>⚠️ Missing {missingCount} ingredient{missingCount > 1 ? 's' : ''}</Text>
            <Text> — Consider shopping for these items</Text>
          </Text>
        </View>
      )}

      {/* Ingredients Section */}
      <View style={styles.ingredientsSection}>
        <View style={styles.ingredientsHeader}>
          <MaterialCommunityIcons name="chef-hat" size={16} color="#9CA3AF" />
          <Text style={styles.ingredientsTitle}>Ingredients</Text>
        </View>
        <View style={styles.ingredientsList}>
          {recipe.ingredientDetails.map((ingredient, index) => {
            const hasIngredient = getIngredientStatus(recipe.ingredients[index]);
            return (
              <View
                key={index}
                style={[
                  styles.ingredientItem,
                  hasIngredient ? styles.ingredientItemSuccess : styles.ingredientItemGray,
                ]}
              >
                <MaterialCommunityIcons
                  name={hasIngredient ? 'checkbox-marked-circle-outline' : 'checkbox-blank-circle-outline'}
                  size={18}
                  color={hasIngredient ? Colors.primary : '#9CA3AF'}
                />
                <Text style={[styles.ingredientText, !hasIngredient && { color: '#6B7280' }]}>
                  {ingredient}
                </Text>
              </View>
            );
          })}
        </View>
      </View>

      {/* Instructions Toggle */}
      <View style={styles.instructionsToggleContainer}>
        <TouchableOpacity
          onPress={() => setShowInstructions(!showInstructions)}
          style={styles.instructionsToggleButton}
        >
          <Text style={styles.instructionsToggleButtonText}>
            {showInstructions ? '▲ Hide Instructions' : '▼ Show Instructions'}
          </Text>
        </TouchableOpacity>

        {showInstructions && (
          <View style={styles.instructionsContainer}>
            {recipe.instructions.map((instruction, index) => (
              <View key={index} style={styles.instructionItem}>
                <View style={styles.instructionNumber}>
                  <Text style={styles.instructionNumberText}>{index + 1}</Text>
                </View>
                <Text style={styles.instructionText}>
                  {instruction}
                </Text>
              </View>
            ))}
          </View>
        )}
      </View>
    </View>
  );
}