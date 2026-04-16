import React, { useState, useEffect } from 'react';
import { getHistory } from '../api';
import RecipeDetails from './RecipeDetails';

export default function HistoryTab() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const data = await getHistory();
      setHistory(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  return (
    <div className="tab-content">
      <div className="card">
        {loading ? <div className="loading-spinner"></div> : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Cuisine</th>
                <th>Difficulty</th>
                <th>Extracted On</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {history.map(item => (
                <tr key={item.id}>
                  <td>{item.title}</td>
                  <td>{item.cuisine}</td>
                  <td><span className={`badge badge-${item.difficulty}`}>{item.difficulty}</span></td>
                  <td>{new Date(item.created_at).toLocaleDateString()}</td>
                  <td>
                    <button 
                      className="tab-btn" 
                      style={{padding: '0.4rem 0.8rem', fontSize: '0.8rem'}}
                      onClick={() => setSelectedRecipe(item)}
                    >
                      Details
                    </button>
                  </td>
                </tr>
              ))}
              {history.length === 0 && (
                <tr>
                  <td colSpan="5" style={{textAlign: 'center', color: '#94a3b8', padding: '3rem'}}>
                    No recipes processed yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>

      {selectedRecipe && (
        <div className="modal-overlay" onClick={() => setSelectedRecipe(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedRecipe(null)}>&times;</button>
            <RecipeDetails recipe={selectedRecipe} />
          </div>
        </div>
      )}
    </div>
  );
}
