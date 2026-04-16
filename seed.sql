INSERT INTO recipes (url, title, cuisine, prep_time, cook_time, total_time, servings, difficulty, ingredients, instructions, nutrition_estimate, substitutions, shopping_list, related_recipes, created_at) 
VALUES (
    'https://www.allrecipes.com/recipe/23891/grilled-cheese-sandwich/', 
    'Classic Grilled Cheese Sandwich', 
    'American', 
    '5 mins', 
    '10 mins', 
    '15 mins', 
    2, 
    'easy', 
    '[{"quantity": "4", "unit": "slices", "item": "white bread"}, {"quantity": "2", "unit": "slices", "item": "cheddar cheese"}, {"quantity": "2", "unit": "tbsp", "item": "butter"}]', 
    '["Butter one side of each bread slice.", "Place cheese between two slices, butter side facing out.", "Heat a skillet over medium heat.", "Cook sandwich 3–4 minutes per side until golden brown and cheese is melted.", "Slice and serve hot."]', 
    '{"calories": 350, "protein": "12g", "carbs": "30g", "fat": "20g"}', 
    '["Replace butter with olive oil for a dairy-free option.", "Use whole wheat bread instead of white bread for more fiber.", "Swap cheddar with mozzarella for a milder, stretchier cheese."]', 
    '{"dairy": ["cheddar cheese", "butter"], "bakery": ["white bread"]}', 
    '["Tomato Soup", "French Onion Grilled Cheese", "Caprese Sandwich"]',
    now()
);
