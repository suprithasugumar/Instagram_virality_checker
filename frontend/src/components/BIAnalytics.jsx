import React from 'react';
import { BarChart2, PieChart, ExternalLink } from 'lucide-react';

const BIAnalytics = () => {
  return (
    <div className="glass-card" style={{ marginBottom: '24px', padding: '24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
        <BarChart2 color="#8b5cf6" size={28} />
        <h2 style={{ margin: 0, color: '#f3f4f6' }}>External BI Analytics</h2>
      </div>
      
      <p style={{ color: '#9ca3af', marginBottom: '24px', fontSize: '1rem' }}>
        Data successfully synced with Excel backend. Explore deeper insights using our external BI tools.
      </p>
      
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
        <a 
          href="https://app.powerbi.com" 
          target="_blank" 
          rel="noopener noreferrer"
          style={{ textDecoration: 'none' }}
        >
          <button style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '8px', 
            background: 'rgba(245, 158, 11, 0.2)', 
            borderColor: '#f59e0b',
            color: '#fcd34d',
            padding: '12px 24px',
            fontSize: '1rem',
            cursor: 'pointer',
            borderRadius: '8px',
            border: '1px solid #f59e0b',
            transition: 'all 0.2s ease-in-out'
          }}
          onMouseOver={(e) => e.currentTarget.style.background = 'rgba(245, 158, 11, 0.4)'}
          onMouseOut={(e) => e.currentTarget.style.background = 'rgba(245, 158, 11, 0.2)'}
          >
            <PieChart size={20} />
            Open Power BI Dashboard
            <ExternalLink size={16} />
          </button>
        </a>

        <a 
          href="https://public.tableau.com/en-us/s/" 
          target="_blank" 
          rel="noopener noreferrer"
          style={{ textDecoration: 'none' }}
        >
          <button style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '8px', 
            background: 'rgba(56, 189, 248, 0.2)', 
            borderColor: '#38bdf8',
            color: '#7dd3fc',
            padding: '12px 24px',
            fontSize: '1rem',
            cursor: 'pointer',
            borderRadius: '8px',
            border: '1px solid #38bdf8',
            transition: 'all 0.2s ease-in-out'
          }}
          onMouseOver={(e) => e.currentTarget.style.background = 'rgba(56, 189, 248, 0.4)'}
          onMouseOut={(e) => e.currentTarget.style.background = 'rgba(56, 189, 248, 0.2)'}
          >
            <BarChart2 size={20} />
            Open Tableau Dashboard
            <ExternalLink size={16} />
          </button>
        </a>
      </div>
    </div>
  );
};

export default BIAnalytics;
