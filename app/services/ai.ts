// Calls the backend proxy that uses GitHub Models.
// Keep secrets on the server; the Expo app only knows the proxy URL.
const API_BASE = process.env.EXPO_PUBLIC_API_BASE || 'http://localhost:4000';

export interface MenuPreferences {
  diet?: string;
  allergens?: string[];
  servings?: number;
  cuisines?: string[];
}

export interface Recipe {
    id: string;
    name: string;
    category: "appetizer" | "soup" | "main" | "dessert" | "drink";
    description: string;
    ingredients: string[];
    ingredientDetails: string[];
    instructions: string[];
    cookTime: string;
    servings: number;
}

export async function generateMenuWithAI(
  ingredients: string[],
  preferences?: MenuPreferences
): Promise<{
  appetizer?: Recipe;
  soup?: Recipe;
  main?: Recipe;
  dessert?: Recipe;
  drink?: Recipe;
}> {
  try {
    const resp = await fetch(`${API_BASE}/api/menu`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ingredients, preferences }),
    });

    if (!resp.ok) {
      const text = await resp.text();
      console.error('Menu API error:', resp.status, text);
      return {};
    }

    const menu = await resp.json();
    return menu;
  } catch (error) {
    console.error("Error calling menu API:", error);
    return {};
  }
}

export async function getIngredientInfo(
  ingredientName: string
): Promise<{ isValidIngredient: boolean; category: string; emoji: string }> {
  try {
    const resp = await fetch(`${API_BASE}/api/ingredient`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ingredientName }),
    });

    if (!resp.ok) {
      const text = await resp.text();
      console.error('Ingredient API error:', resp.status, text);
      return { isValidIngredient: false, category: 'Other', emoji: '🤷' };
    }

    const data = await resp.json();
    return data;
  } catch (error) {
    console.error('Error calling ingredient API:', error);
    return { isValidIngredient: false, category: 'Other', emoji: '🤷' };
  }
}