import React, { useRef, useEffect, useState } from 'react';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement,
  ArcElement, Title, Tooltip, Legend, Filler
} from 'chart.js';
import { Pie, Bar, Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler
);

ChartJS.defaults.color = '#a1a1aa';
ChartJS.defaults.font.family = "'Space Grotesk', sans-serif";

const Charts = ({ posts }) => {
  if (!posts || posts.length === 0) {
    return <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>Not enough data to display charts. Add some posts first!</div>;
  }

  // Common styles
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { 
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(5, 5, 5, 0.9)',
        titleColor: '#fff',
        bodyColor: '#e4e4e7',
        borderColor: 'rgba(139, 92, 246, 0.4)',
        borderWidth: 1,
        padding: 12,
        cornerRadius: 8,
        displayColors: false,
      }
    },
    scales: { 
        y: { 
          beginAtZero: true, 
          grid: { color: 'rgba(255,255,255,0.03)', drawBorder: false },
          ticks: { font: { size: 11 } }
        }, 
        x: { 
          grid: { display: false },
          ticks: { font: { size: 11 } }
        } 
    },
    interaction: {
      mode: 'index',
      intersect: false,
    },
  };

  // 1. Line Chart: Virality Score by Hour
  const hourLabels = Array.from({length: 24}, (_, i) => `${i}h`);
  const hrAverages = Array(24).fill(0);
  const hrCounts = Array(24).fill(0);
  posts.forEach(p => {
      const h = p.UploadTime;
      if (h >= 0 && h < 24) {
          hrAverages[h] += p.ViralityScore;
          hrCounts[h] += 1;
      }
  });
  const hrFinal = hrAverages.map((sum, i) => hrCounts[i] > 0 ? (sum / hrCounts[i]).toFixed(0) : 0);

  const lineData = {
    labels: hourLabels,
    datasets: [{
      label: 'Avg Score',
      data: hrFinal,
      borderColor: '#0ea5e9',
      backgroundColor: (context) => {
        const ctx = context.chart.ctx;
        const gradient = ctx.createLinearGradient(0, 0, 0, 300);
        gradient.addColorStop(0, 'rgba(14, 165, 233, 0.5)');
        gradient.addColorStop(1, 'rgba(14, 165, 233, 0.01)');
        return gradient;
      },
      borderWidth: 3,
      fill: true,
      tension: 0.4,
      pointBackgroundColor: '#050505',
      pointBorderColor: '#0ea5e9',
      pointBorderWidth: 2,
      pointRadius: 4,
      pointHoverRadius: 6,
    }]
  };

  // 2. Bar Chart: Virality Score by Day of Week
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const dayScores = days.map(day => {
     const dayPosts = posts.filter(p => p.DayOfWeek === day);
     return dayPosts.length > 0 ? (dayPosts.reduce((acc, curr) => acc + curr.ViralityScore, 0) / dayPosts.length).toFixed(0) : 0;
  });

  const barDayData = {
    labels: days.map(d => d.slice(0,3)), // Sun, Mon, etc
    datasets: [{
      label: 'Score',
      data: dayScores,
      backgroundColor: (context) => {
        const ctx = context.chart.ctx;
        const gradient = ctx.createLinearGradient(0, 0, 0, 300);
        gradient.addColorStop(0, 'rgba(139, 92, 246, 0.8)');
        gradient.addColorStop(1, 'rgba(139, 92, 246, 0.1)');
        return gradient;
      },
      borderColor: '#8b5cf6',
      borderWidth: 1,
      borderRadius: 6,
      borderSkipped: false,
    }]
  };

  // 3. Heatmap Data Processing
  const heatmapGrid = Array(7).fill(0).map(() => Array(4).fill(0).map(() => ({ sum: 0, count: 0, avg: 0 })));
  posts.forEach(p => {
     const dayIdx = days.indexOf(p.DayOfWeek);
     if (dayIdx === -1) return;
     let timeBlock = 0;
     if (p.UploadTime >= 6 && p.UploadTime < 12) timeBlock = 1;
     else if (p.UploadTime >= 12 && p.UploadTime < 18) timeBlock = 2;
     else if (p.UploadTime >= 18) timeBlock = 3;

     heatmapGrid[dayIdx][timeBlock].sum += p.ViralityScore;
     heatmapGrid[dayIdx][timeBlock].count += 1;
  });

  let maxHeat = 0;
  heatmapGrid.forEach(day => day.forEach(block => {
      if (block.count > 0) {
          block.avg = block.sum / block.count;
          if(block.avg > maxHeat) maxHeat = block.avg;
      }
  }));

  const timeBlockLabels = ['Night (0-6h)', 'Morning (6-12h)', 'Afternoon (12-18h)', 'Evening (18-24h)'];

  // 4. Bar Chart: Average Virality Score by Post Type
  const postTypes = ['Reel', 'Photo', 'Video', 'Carousel'];
  const avgScores = postTypes.map(type => {
    const typePosts = posts.filter(p => p.PostType === type);
    return typePosts.length > 0 ? typePosts.reduce((acc, curr) => acc + curr.ViralityScore, 0) / typePosts.length : 0;
  });

  const barTypeData = {
    labels: postTypes,
    datasets: [{
      label: 'Score',
      data: avgScores,
      backgroundColor: (context) => {
        const ctx = context.chart.ctx;
        const gradient = ctx.createLinearGradient(0, 0, 0, 300);
        gradient.addColorStop(0, 'rgba(236, 72, 153, 0.8)');
        gradient.addColorStop(1, 'rgba(236, 72, 153, 0.1)');
        return gradient;
      },
      borderColor: '#ec4899',
      borderWidth: 1,
      borderRadius: 6,
      borderSkipped: false,
    }]
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      
      {/* Top row: Heatmap + Line Chart */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '32px' }}>
        
        {/* CSS Heatmap */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column' }}>
           <h3 style={{ marginBottom: '24px', textAlign: 'center', color: '#fff' }}>Best Time Heatmap</h3>
           <div style={{ display: 'grid', gridTemplateColumns: '60px repeat(4, 1fr)', gap: '6px', flex: 1 }}>
              <div style={{gridColumn: '2 / -1', display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#a1a1aa', marginBottom: '8px'}}>
                 {timeBlockLabels.map((l, i) => <span key={i} style={{flex: 1, textAlign: 'center'}}>{l.split(' ')[0]}</span>)}
              </div>
              
              {days.map((day, dIdx) => (
                  <React.Fragment key={day}>
                      <div style={{ display: 'flex', alignItems: 'center', fontSize: '0.9rem', color: '#a1a1aa', fontWeight: '500' }}>{day.slice(0,3)}</div>
                      {heatmapGrid[dIdx].map((block, bIdx) => {
                          const intensity = maxHeat > 0 ? (block.avg / maxHeat) : 0;
                          return (
                              <div 
                                key={bIdx}
                                title={`${day} ${timeBlockLabels[bIdx]}: ${block.avg.toFixed(0)} avg score`}
                                style={{
                                  background: intensity > 0 ? `linear-gradient(135deg, rgba(16, 185, 129, ${0.2 + (intensity * 0.8)}), rgba(4, 120, 87, ${0.1 + (intensity * 0.9)}))` : 'rgba(255,255,255,0.02)',
                                  borderRadius: '8px',
                                  height: '45px',
                                  border: '1px solid rgba(255,255,255,0.05)',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  fontSize: '0.85rem',
                                  fontWeight: '700',
                                  color: intensity > 0.4 ? '#fff' : 'rgba(255,255,255,0.3)',
                                  transition: 'transform 0.2s',
                                  cursor: 'pointer'
                                }}
                                onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                                onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                              >
                                  {block.avg > 0 ? block.avg.toFixed(0) : ''}
                              </div>
                          )
                      })}
                  </React.Fragment>
              ))}
           </div>
        </div>

        {/* Line Chart */}
        <div className="glass-card" style={{ height: '380px', position: 'relative' }}>
          <h3 style={{ textAlign: 'center', marginBottom: '16px', color: '#fff' }}>Virality Score by Hour</h3>
          <div style={{ height: 'calc(100% - 40px)' }}>
             <Line data={lineData} options={chartOptions} />
          </div>
        </div>
      </div>

      {/* Bottom row: Bar charts */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
        <div className="glass-card" style={{ height: '340px' }}>
          <h3 style={{ textAlign: 'center', marginBottom: '16px', color: '#fff' }}>Score by Day</h3>
          <div style={{ height: 'calc(100% - 40px)' }}>
             <Bar data={barDayData} options={chartOptions} />
          </div>
        </div>
        <div className="glass-card" style={{ height: '340px' }}>
          <h3 style={{ textAlign: 'center', marginBottom: '16px', color: '#fff' }}>Score by Post Type</h3>
          <div style={{ height: 'calc(100% - 40px)' }}>
             <Bar data={barTypeData} options={chartOptions} />
          </div>
        </div>
      </div>

    </div>
  );
};

export default Charts;
