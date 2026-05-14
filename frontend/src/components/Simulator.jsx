import React, { useState } from 'react';
import { RefreshCw } from 'lucide-react';

const Simulator = () => {
  const [formData, setFormData] = useState({
    likes: 500,
    comments: 50,
    shares: 100,
    saves: 80,
    reach: 5000,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: Number(value)
    });
  };

  const { likes, comments, shares, saves, reach } = formData;
  
  // Real-time calculation
  const engagementRate = reach > 0 ? (((likes + comments + shares + saves) / reach) * 100).toFixed(2) : 0;
  const viralityScore = ((0.3 * likes) + (0.2 * comments) + (0.3 * shares) + (0.2 * saves)).toFixed(2);
  const isViral = Number(viralityScore) >= 500 || Number(engagementRate) >= 10;

  return (
    <div className="glass-card">
      <h2 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <RefreshCw size={24} color="#ec4899" /> Virality Simulator
      </h2>
      <p style={{ marginBottom: '24px' }}>Experiment with different values to instantly see prediction results.</p>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        <div>
          <div className="input-group">
            <label>Likes</label>
            <input type="range" name="likes" min="0" max="10000" value={likes} onChange={handleChange} />
            <div style={{ textAlign: 'right', fontSize: '0.875rem' }}>{likes}</div>
          </div>
          <div className="input-group">
            <label>Comments</label>
            <input type="range" name="comments" min="0" max="5000" value={comments} onChange={handleChange} />
            <div style={{ textAlign: 'right', fontSize: '0.875rem' }}>{comments}</div>
          </div>
          <div className="input-group">
            <label>Shares</label>
            <input type="range" name="shares" min="0" max="5000" value={shares} onChange={handleChange} />
            <div style={{ textAlign: 'right', fontSize: '0.875rem' }}>{shares}</div>
          </div>
          <div className="input-group">
            <label>Saves</label>
            <input type="range" name="saves" min="0" max="5000" value={saves} onChange={handleChange} />
            <div style={{ textAlign: 'right', fontSize: '0.875rem' }}>{saves}</div>
          </div>
          <div className="input-group">
            <label>Reach</label>
            <input type="range" name="reach" min="100" max="100000" step="100" value={reach} onChange={handleChange} />
            <div style={{ textAlign: 'right', fontSize: '0.875rem' }}>{reach}</div>
          </div>
        </div>
        
        <div style={{ background: 'rgba(0,0,0,0.2)', padding: '24px', borderRadius: '12px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ marginBottom: '24px', textAlign: 'center' }}>
            <div className="kpi-title">Engagement Rate</div>
            <div className="kpi-value">{engagementRate}%</div>
          </div>
          <div style={{ marginBottom: '24px', textAlign: 'center' }}>
            <div className="kpi-title">Virality Score</div>
            <div className="kpi-value">{viralityScore}</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div className="kpi-title">Prediction</div>
            <div className={`kpi-value ${isViral ? 'status-viral' : 'status-not-viral'}`}>
              {isViral ? 'VIRAL 🚀' : 'NOT VIRAL 🔻'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Simulator;
