import React, { useState } from 'react';
import { extractRecipe } from '../api';
import RecipeDetails from './RecipeDetails';

export default function ExtractorTab() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [recipe, setRecipe] = useState(null);

  const handleExtract = async () => {
    if (!url) return;
    setLoading(true);
    setError(null);
    try {
      const data = await extractRecipe(url);
      setRecipe(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="tab-content">
      <div className="card">
        <div className="input-group">
          <input 
            type="url" 
            placeholder="Inter a recipe blog URL..." 
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          <button 
            className="btn-primary" 
            onClick={handleExtract}
            disabled={loading}
          >
            {loading ? 'Processing...' : 'Extract Recipe'}
          </button>
        </div>

        {error && <div style={{color: '#f87171', marginBottom: '1rem', textAlign: 'center'}}>{error}</div>}

        {loading && <div className="loading-spinner"></div>}

        {recipe && !loading && (
          <div style={{marginTop: '2rem'}}>
             <RecipeDetails recipe={recipe} />
          </div>
        )}
      </div>
    </div>
  );
}
