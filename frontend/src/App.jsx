import React, { useState } from 'react';
import './index.css';
import ExtractorTab from './components/ExtractorTab';
import HistoryTab from './components/HistoryTab';

function App() {
  const [activeTab, setActiveTab] = useState('extract');

  return (
    <div className="container">
      <header>
        <h1>Smart Recipe Studio</h1>
        <p style={{color: '#94a3b8'}}>Extract, Transform, and Plan your meals with AI</p>
      </header>

      <div className="tabs">
        <button 
          className={`tab-btn ${activeTab === 'extract' ? 'active' : ''}`}
          onClick={() => setActiveTab('extract')}
        >
          Extract Recipe
        </button>
        <button 
          className={`tab-btn ${activeTab === 'history' ? 'active' : ''}`}
          onClick={() => setActiveTab('history')}
        >
          Saved Recipes
        </button>
      </div>

      <main>
        {activeTab === 'extract' ? <ExtractorTab /> : <HistoryTab />}
      </main>
    </div>
  );
}

export default App;
