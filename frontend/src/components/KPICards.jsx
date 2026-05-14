import React from 'react';
import { Activity, TrendingUp, Zap, Hash } from 'lucide-react';

const KPICards = ({ posts }) => {
  const totalPosts = posts.length;
  
  const averageEngagement = totalPosts > 0 
    ? (posts.reduce((acc, curr) => acc + curr.EngagementRate, 0) / totalPosts).toFixed(2)
    : 0;

  const totalViral = posts.filter(p => p.ViralStatus === 'Viral').length;
  
  const maxVirality = totalPosts > 0 
    ? Math.max(...posts.map(p => p.ViralityScore)).toFixed(2)
    : 0;

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px', marginBottom: '32px' }}>
      
      <div className="glass-card" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '20px' }}>
        <div style={{ background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(139, 92, 246, 0.05))', padding: '14px', borderRadius: '50%', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
          <Hash size={28} color="#a78bfa" />
        </div>
        <div>
          <div className="kpi-title">Total Posts</div>
          <div className="kpi-value">{totalPosts}</div>
        </div>
      </div>

      <div className="glass-card" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '20px' }}>
        <div style={{ background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.2), rgba(14, 165, 233, 0.05))', padding: '14px', borderRadius: '50%', border: '1px solid rgba(14, 165, 233, 0.2)' }}>
          <Activity size={28} color="#7dd3fc" />
        </div>
        <div>
          <div className="kpi-title">Avg Engagement</div>
          <div className="kpi-value">{averageEngagement}%</div>
        </div>
      </div>

      <div className="glass-card" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '20px' }}>
        <div style={{ background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(16, 185, 129, 0.05))', padding: '14px', borderRadius: '50%', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
          <TrendingUp size={28} color="#6ee7b7" />
        </div>
        <div>
          <div className="kpi-title">Total Viral</div>
          <div className="kpi-value" style={{ color: '#6ee7b7' }}>{totalViral}</div>
        </div>
      </div>

      <div className="glass-card" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '20px' }}>
        <div style={{ background: 'linear-gradient(135deg, rgba(236, 72, 153, 0.2), rgba(236, 72, 153, 0.05))', padding: '14px', borderRadius: '50%', border: '1px solid rgba(236, 72, 153, 0.2)' }}>
          <Zap size={28} color="#f9a8d4" />
        </div>
        <div>
          <div className="kpi-title">Max Virality</div>
          <div className="kpi-value">{maxVirality}</div>
        </div>
      </div>

    </div>
  );
};

export default KPICards;
