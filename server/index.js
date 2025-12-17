require('dotenv').config();
const express = require('express');
const cors = require('cors');
const OpenAI = require('openai');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;
const MODEL_ID = process.env.MODEL_ID || 'openai/gpt-4o';
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;

if (!GITHUB_TOKEN) {
  console.warn('Missing GITHUB_TOKEN. Set it in your server environment.');
}

const client = new OpenAI({
  baseURL: 'https://models.github.ai/inference',
  apiKey: GITHUB_TOKEN,
});

app.post('/api/menu', async (req, res) => {
  try {
    const ingredients = Array.isArray(req.body.ingredients) ? req.body.ingredients : [];
    const preferences = req.body.preferences || {};
    if (!ingredients.length) {
      return res.status(400).json({ error: 'ingredients array is required' });
    }

    const { diet, allergens, servings, cuisines } = preferences;

    const prompt = `
You are a master chef. Based on the following ingredients, create a 5-course menu (appetizer, soup, main course, dessert, drink).
Ingredients: ${ingredients.join(', ')}

Preferences (apply if helpful):
- Diet: ${diet || 'None specified'}
- Allergens to avoid: ${(allergens && allergens.length) ? allergens.join(', ') : 'None specified'}
- Default servings: ${servings || 'Use your judgment'}
- Preferred cuisines: ${(cuisines && cuisines.length) ? cuisines.join(', ') : 'Any'}

For each course, provide a recipe in the following JSON format.
Do not include any text outside of the JSON response.

The JSON response should be a single JSON object with the keys "appetizer", "soup", "main", "dessert", and "drink".
Each key should have a value of a recipe object with the following structure:
{
  "id": "a-unique-id-for-the-recipe",
  "name": "Recipe Name",
  "category": "appetizer" | "soup" | "main" | "dessert" | "drink",
  "description": "A short description of the recipe.",
  "ingredients": ["ingredient1-id", "ingredient2-id"],
  "ingredientDetails": ["1 cup of ingredient 1", "2 tbsp of ingredient 2"],
  "instructions": ["Step 1", "Step 2", "Step 3"],
  "cookTime": "X min",
  "servings": "Y"
}

- The "ingredients" array should only contain the ids of the ingredients you used from the provided list.
- If you cannot create a recipe for a course with the given ingredients, you can omit the key for that course in the JSON response.
    `;

    const response = await client.chat.completions.create({
      model: MODEL_ID,
      messages: [
        { role: 'system', content: 'You are a helpful culinary assistant that returns JSON only.' },
        { role: 'user', content: prompt },
      ],
      temperature: 0.7,
    });

    const text = response.choices?.[0]?.message?.content ?? '';
    const cleanedText = text.replace(/```json/g, '').replace(/```/g, '');

    try {
      const menu = JSON.parse(cleanedText);
      return res.json(menu);
    } catch (e) {
      console.error('Failed to parse model JSON:', e);
      console.log('Raw text:', cleanedText);
      return res.status(500).json({ error: 'Failed to parse model JSON', raw: cleanedText });
    }
  } catch (error) {
    console.error('LLM error:', error?.response?.data || error.message || error);
    const status = error?.response?.status || 500;
    return res.status(status).json({ error: 'LLM request failed', detail: error?.response?.data || error.message });
  }
});

app.post('/api/ingredient', async (req, res) => {
  try {
    const { ingredientName } = req.body;
    if (!ingredientName) {
      return res.status(400).json({ error: 'ingredientName is required' });
    }

    const prompt = `
You are an expert food categorizer. For the ingredient "${ingredientName}", first determine if it is a real food ingredient.

If it is a real food ingredient, determine the most appropriate category from the following list:
- Protein
- Vegetables
- Grains & Pasta
- Dairy
- Fruits
- Pantry
- Spices
- Other

Also, provide a single, representative emoji for this ingredient.

Respond with a JSON object containing three keys: "isValidIngredient", "category", and "emoji".
- "isValidIngredient" should be a boolean (true or false).

For example, for the ingredient "Avocado", the response should be:
{
  "isValidIngredient": true,
  "category": "Fruits",
  "emoji": "🥑"
}

If the ingredient is not a real food item (e.g., "computer"), the response should be:
{
  "isValidIngredient": false,
  "category": "Other",
  "emoji": "🤷"
}

Do not include any other text or explanation in your response.
    `;

    const response = await client.chat.completions.create({
      model: MODEL_ID,
      messages: [
        { role: 'system', content: 'You are a helpful culinary assistant that returns JSON only.' },
        { role: 'user', content: prompt },
      ],
      temperature: 0.2, // Lower temperature for more deterministic results
    });

    const text = response.choices?.[0]?.message?.content ?? '';
    const cleanedText = text.replace(/```json/g, '').replace(/```/g, '');

    try {
      const result = JSON.parse(cleanedText);
      return res.json(result);
    } catch (e) {
      console.error('Failed to parse model JSON for ingredient:', e);
      console.log('Raw text:', cleanedText);
      return res.status(500).json({ error: 'Failed to parse model JSON', raw: cleanedText });
    }
  } catch (error) {
    console.error('LLM error (ingredient):', error?.response?.data || error.message || error);
    const status = error?.response?.status || 500;
    return res.status(status).json({ error: 'LLM request failed', detail: error?.response?.data || error.message });
  }
});

app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

