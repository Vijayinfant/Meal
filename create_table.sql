CREATE TABLE IF NOT EXISTS recipes (
    id SERIAL PRIMARY KEY,
    url VARCHAR UNIQUE,
    title VARCHAR,
    cuisine VARCHAR,
    prep_time VARCHAR,
    cook_time VARCHAR,
    total_time VARCHAR,
    servings INTEGER,
    difficulty VARCHAR,
    ingredients JSON,
    instructions JSON,
    nutrition_estimate JSON,
    substitutions JSON,
    shopping_list JSON,
    related_recipes JSON,
    created_at TIMESTAMP DEFAULT now()
);
