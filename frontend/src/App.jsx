import React, { useState, useEffect } from 'react';
import { fetchPosts } from './api';
import Dashboard from './components/Dashboard';
import InputForm from './components/InputForm';
import Simulator from './components/Simulator';
import { Sparkles, PieChart, BarChart2, Table } from 'lucide-react';
function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    const data = await fetchPosts();
    setPosts(data);
    setLoading(false);
  };

  const handlePostAdded = (newPost) => {
    setPosts([newPost, ...posts]);
  };

  return (
    <div className="app-container">
      <div className="header">
        <h1 style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px' }}>
          <Sparkles color="#8b5cf6" size={40} />
          <span className="gradient-text">Excel Analytics</span> Dashboard
        </h1>
        <p>Direct live data modeling and insights from Instagram_Analytics.xlsx</p>
      </div>

      <div className="tabs">
        <button 
          className={`tab ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          <Table size={16} style={{ display: 'inline-block', marginRight: '6px', verticalAlign: 'text-bottom' }} />
          Excel Analytics
        </button>
        <button 
          className={`tab ${activeTab === 'add' ? 'active' : ''}`}
          onClick={() => setActiveTab('add')}
        >
          Add New Post
        </button>
        <button 
          className={`tab ${activeTab === 'simulator' ? 'active' : ''}`}
          onClick={() => setActiveTab('simulator')}
        >
          Virality Simulator
        </button>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', marginTop: '60px', color: '#8b5cf6', fontSize: '1.2rem' }}>Loading insights...</div>
      ) : (
        <div style={{ animation: 'fadeIn 0.5s ease' }}>
          {activeTab === 'dashboard' && <Dashboard posts={posts} />}
          {activeTab === 'add' && (
            <div style={{ maxWidth: '600px', margin: '0 auto' }} className="glass-card">
              <InputForm onPostAdded={handlePostAdded} />
            </div>
          )}
          {activeTab === 'simulator' && (
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
              <Simulator />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;

