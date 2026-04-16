import React from 'react';

export default function RecipeDetails({ recipe }) {
  if (!recipe) return null;

  return (
    <div className="recipe-details-container">
      <div className="recipe-header">
        <div>
          <h2>{recipe.title}</h2>
          <p className="meta-info">
            <span>{recipe.cuisine}</span> • 
            <span className={`badge badge-${recipe.difficulty}`}>{recipe.difficulty}</span>
          </p>
          <p className="meta-info">
            Prep: {recipe.prep_time} | Cook: {recipe.cook_time} | Total: {recipe.total_time} | Servings: {recipe.servings}
          </p>
        </div>
      </div>

      <div className="recipe-grid">
        <div className="main-content">
          <section style={{marginBottom: '2rem'}}>
            <h3 className="section-title">Ingredients</h3>
            <ul style={{listStyle: 'none'}}>
              {recipe.ingredients.map((ing, i) => (
                <li key={i} className="list-item">
                  <strong>{ing.quantity} {ing.unit}</strong> {ing.item}
                </li>
              ))}
            </ul>
          </section>

          <section style={{marginBottom: '2rem'}}>
            <h3 className="section-title">Instructions</h3>
            <ol style={{paddingLeft: '1.2rem'}}>
              {recipe.instructions.map((step, i) => (
                <li key={i} className="list-item" style={{display: 'list-item'}}>
                  {step}
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h3 className="section-title">Substitution Suggestions</h3>
            <ul>
              {recipe.substitutions.map((sub, i) => (
                <li key={i} style={{marginBottom: '0.5rem', color: 'var(--text-dim)'}}>{sub}</li>
              ))}
            </ul>
          </section>
        </div>

        <div className="sidebar">
          <section className="card" style={{padding: '1.5rem', marginBottom: '1.5rem', background: 'rgba(255,255,255,0.05)'}}>
            <h3 className="section-title" style={{fontSize: '1.2rem'}}>Nutrition (Est.)</h3>
            <div>
              <div className="nutrition-pill">🔥 {recipe.nutrition_estimate.calories} kcal</div>
              <div className="nutrition-pill">🥩 {recipe.nutrition_estimate.protein}</div>
              <div className="nutrition-pill">🍞 {recipe.nutrition_estimate.carbs}</div>
              <div className="nutrition-pill">🥑 {recipe.nutrition_estimate.fat}</div>
            </div>
          </section>

          <section className="card" style={{padding: '1.5rem', marginBottom: '1.5rem', background: 'rgba(255,255,255,0.05)'}}>
            <h3 className="section-title" style={{fontSize: '1.2rem'}}>Shopping List</h3>
            {Object.entries(recipe.shopping_list).map(([cat, items]) => (
              <div key={cat} className="shopping-cat">
                <h4>{cat}</h4>
                <ul style={{fontSize: '0.9rem', color: '#94a3b8'}}>
                  {items.map((item, i) => <li key={i}>{item}</li>)}
                </ul>
              </div>
            ))}
          </section>

          <section className="card" style={{padding: '1.5rem', background: 'rgba(255,255,255,0.05)'}}>
            <h3 className="section-title" style={{fontSize: '1.2rem'}}>Pairs Well With</h3>
            <ul style={{color: '#94a3b8'}}>
              {recipe.related_recipes.map((rel, i) => <li key={i}>{rel}</li>)}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
