import React, { useState } from 'react';
import KPICards from './KPICards';
import Charts from './Charts';
import Recommendations from './Recommendations';

const Dashboard = ({ posts }) => {
  const [filterType, setFilterType] = useState('All');
  const [filterViral, setFilterViral] = useState('All');

  // Filter Logic
  const filteredPosts = posts.filter(post => {
    const matchType = filterType === 'All' || post.PostType === filterType;
    const matchViral = filterViral === 'All' || post.ViralStatus === filterViral;
    return matchType && matchViral;
  });

  return (
    <div style={{ animation: 'fadeIn 0.5s ease' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
        <h2 style={{ margin: 0, color: '#fff' }}>Performance Overview</h2>
        <div style={{ display: 'flex', gap: '16px' }}>
          <select value={filterType} onChange={(e) => setFilterType(e.target.value)} style={{ padding: '10px 16px', minWidth: '150px' }}>
            <option value="All">All Types</option>
            <option value="Reel">Reel</option>
            <option value="Photo">Photo</option>
            <option value="Video">Video</option>
            <option value="Carousel">Carousel</option>
          </select>
          <select value={filterViral} onChange={(e) => setFilterViral(e.target.value)} style={{ padding: '10px 16px', minWidth: '150px' }}>
            <option value="All">All Statuses</option>
            <option value="Viral">Viral</option>
            <option value="Not Viral">Not Viral</option>
          </select>
        </div>
      </div>
      
      <KPICards posts={filteredPosts} />
      
      {/* Smart Insights Component at the top level */}
      <Recommendations posts={posts} />

      <Charts posts={filteredPosts} />
    </div>
  );
};

export default Dashboard;
